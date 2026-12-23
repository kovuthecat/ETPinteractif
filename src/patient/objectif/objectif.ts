/**
 * Magasin de l'objectif déclaré (L3 « Tenir », P7/S6/T1) : tout ce que la personne déclare —
 * son objectif, ses dates, ses chiffres, ses journées sans tabac — sous UNE clé
 * (`etp.patient.objectif`). Doc d'autorité : `docs/patient/L3-tenir.md` (§0, §A, §B, §C, §E) et
 * `docs/patient/L3-tenir-ajouts.md` (compléments du 2026-12-11).
 *
 * - Une seule clé `etp.*` : la sauvegarde, la restauration et « tout effacer » (`donnees.ts`,
 *   `storage.ts`) la prennent sans rien ajouter. `VERSION_COURANTE` ne bouge pas : aucune clé
 *   existante ne change.
 * - Lecture tolérante (modèle : `motivations.ts`) : une donnée abîmée ou d'une forme inconnue se
 *   lit comme « pas d'objectif » ; un champ invalide est écarté, les champs valides sont gardés.
 *   Jamais d'exception.
 * - Toutes les fonctions de transformation sont PURES `(état, …, jour) → état` : la date du jour
 *   est toujours un paramètre (jamais `new Date()` ici, sauf `jourLocal` qui la reçoit).
 * - **Changer d'objectif n'efface rien** (L3 §0 n° 6, §E) : aucune fonction de ce fichier ne
 *   supprime un champ, à une exception près, voulue par la personne : « Je ne sais pas encore »
 *   comme date prévue (`datePrevue: null`), qui est sa réponse et remplace l'ancienne date. Quand elle
 *   change de cap après avoir repris (`changerApresReprise`), son arrêt est gardé dans `arretPrecedent`.
 * - Pas d'historique des semaines : deux chiffres seulement, départ et semaine (G1 n° 4).
 * - Les journées sans tabac déclarées sont un ensemble de dates, seule source du compteur ; il
 *   ne raccourcit jamais par une action de l'app.
 * - Aucun texte affiché ici : les phrases vivent dans les docs et seront posées par les écrans.
 */
import { lireBrut, readJSON, writeJSON } from '../lib/storage';

export const CLE_OBJECTIF = 'etp.patient.objectif';

// ---------------------------------------------------------------------------------------
// Jours civils locaux
// ---------------------------------------------------------------------------------------

/**
 * Un jour civil local, `AAAA-MM-JJ`. C'est le même « jour » que celui du carnet : une saisie du
 * carnet (`dateHeure`, `AAAA-MM-JJTHH:mm` en heure locale, `carnetSynthese.ts`) tombe le jour
 * `dateHeure.slice(0, 10)`. Aucun second calcul de « jour » (pas de fuseau, pas d'UTC).
 */
export type Jour = string;

const FORME_JOUR = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Jour civil local d'une date (heure locale de l'appareil), même calcul que le carnet. */
export function jourLocal(d: Date): Jour {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Numéro de jour (jours depuis 1970-01-01) d'un `Jour` valide ; `undefined` sinon. */
function numeroJour(j: unknown): number | undefined {
  if (typeof j !== 'string') return undefined;
  const m = FORME_JOUR.exec(j);
  if (!m) return undefined;
  const a = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const t = Date.UTC(a, mo - 1, d);
  const verif = new Date(t);
  // Rejette 2026-02-31, 2026-13-01… (Date.UTC les ferait glisser au mois suivant).
  if (verif.getUTCFullYear() !== a || verif.getUTCMonth() !== mo - 1 || verif.getUTCDate() !== d) {
    return undefined;
  }
  return t / 86_400_000;
}

/** `true` si `j` est un jour civil `AAAA-MM-JJ` qui existe au calendrier. */
export function estJour(j: unknown): j is Jour {
  return numeroJour(j) !== undefined;
}

/**
 * Nombre de jours civils de `de` à `a` (positif si `a` est après `de`, 0 le même jour). Calcul
 * sur le calendrier, insensible aux changements d'heure. `NaN` si l'un des deux est invalide.
 */
export function joursEntre(de: Jour, a: Jour): number {
  const x = numeroJour(de);
  const y = numeroJour(a);
  return x === undefined || y === undefined ? Number.NaN : y - x;
}

// ---------------------------------------------------------------------------------------
// Forme de la donnée
// ---------------------------------------------------------------------------------------

/**
 * L'ordre suit la HAS et la carte « Où en êtes-vous ? » (G1 n° 9) ; « je n'y suis pas encore »
 * vient en premier, la plus ouverte (P18, décision `docs/decisions/2026-12-18-app-patient-corrections-revue.md`,
 * planche 1). Une ancienne version de l'app qui lirait `'reflexion'` la ramène à « pas d'objectif »
 * (lecture tolérante) : accepté.
 */
export const OBJECTIFS = ['reflexion', 'prepare', 'diminue', 'arrete'] as const;
/** « je n'y suis pas encore » · « je prépare un arrêt » · « je diminue » · « j'ai arrêté ». */
export type Objectif = (typeof OBJECTIFS)[number];

/** Un chiffre de cigarettes par jour, avec le jour où il a été donné. */
export interface ChiffreDate {
  valeur: number;
  date: Jour;
}

/** La dernière tentative d'arrêt, gardée quand la personne change de cap (P23/S11) : `fin` est après `debut`. */
export interface ArretPrecedent {
  debut: Jour;
  fin: Jour;
}

/** Les « passer » de L3, chacun avec le jour où il a été choisi. */
export interface Silences {
  /** Carte de l'objectif : « Plus tard ». */
  carteObjectif?: Jour;
  /** Question de la semaine : « Pas cette semaine ». */
  questionSemaine?: Jour;
  /** Rappel de l'arrêt : « Pas maintenant ». */
  rappelArret?: Jour;
  /** « J'ai repris » : « Je continue mon arrêt » ou « Pas maintenant » (P23/S11). */
  reprise?: Jour;
}

export type Silence = keyof Silences;

export interface EtatObjectif {
  /** Objectif courant ; `null` = aucun (l'app se comporte comme avant L3). */
  objectif: Objectif | null;
  /** Jour du choix de l'objectif courant. */
  choisiLe?: Jour;
  /** Date d'arrêt (« j'ai arrêté ») ; gardée quand l'objectif change. */
  dateArret?: Jour;
  /** La tentative d'avant, la dernière seulement ; gardée quel que soit l'objectif. */
  arretPrecedent?: ArretPrecedent;
  /** Date prévue (« je prépare ») ; absente = « je ne sais pas encore » ; gardée quand l'objectif change. */
  datePrevue?: Jour;
  /** Chiffre de départ (cigarettes par jour) et son jour. */
  depart?: ChiffreDate;
  /** Dernier chiffre de la semaine et son jour. Pas d'historique (G1 n° 4). */
  semaine?: ChiffreDate;
  /** Journées sans tabac déclarées : dates triées, sans doublon. Seule source du compteur. */
  journeesSansTabac: Jour[];
  /** Cigarettes par jour avant l'arrêt, demandé à qui a arrêté sans chiffre de départ (économies). */
  cigsParJourAvant?: number;
  /** Prix du paquet, en euros, donné par la personne (économies). */
  prixPaquet?: number;
  /** Cigarettes par paquet, données par la personne (économies). */
  cigsParPaquet?: number;
  /** « Je prépare » : suivi hebdomadaire activé par la personne (proposé, jamais d'office, G1 n° 2). */
  suiviHebdo: boolean;
  /** Dernier jour où le rappel de l'arrêt a commencé à être montré (règle des 30 jours). */
  rappelArretMontreLe?: Jour;
  /**
   * « Je n'y suis pas encore » : dernier jour où la carte « Où en êtes-vous aujourd'hui ? » a été
   * montrée, ou où une réponse a été donnée (même identique). Elle revient quatorze jours après
   * (`carteObjectifDue`, `regles.ts`).
   */
  revueLe?: Jour;
  silences: Silences;
}

export const OBJECTIF_VIDE: EtatObjectif = {
  objectif: null,
  journeesSansTabac: [],
  suiviHebdo: false,
  silences: {},
};

function etatVide(): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} };
}

// ---------------------------------------------------------------------------------------
// Lecture tolérante
// ---------------------------------------------------------------------------------------

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

/** Nombre de cigarettes par jour : fini, ≥ 0. */
function cigarettes(v: unknown): number | undefined {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : undefined;
}

/** Prix ou contenu d'un paquet : fini, > 0 (un paquet à 0 € ou de 0 cigarette n'a pas de sens). */
function strictementPositif(v: unknown): number | undefined {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : undefined;
}

function jourOuRien(v: unknown): Jour | undefined {
  return estJour(v) ? v : undefined;
}

function chiffreDate(v: unknown): ChiffreDate | undefined {
  if (!estObjet(v)) return undefined;
  const valeur = cigarettes(v.valeur);
  const date = jourOuRien(v.date);
  return valeur !== undefined && date !== undefined ? { valeur, date } : undefined;
}

/** Deux jours valides, la fin après le début (un arrêt de 0 jour ne se garde pas). */
function arretPrecedent(v: unknown): ArretPrecedent | undefined {
  if (!estObjet(v)) return undefined;
  const debut = jourOuRien(v.debut);
  const fin = jourOuRien(v.fin);
  return debut !== undefined && fin !== undefined && joursEntre(debut, fin) > 0 ? { debut, fin } : undefined;
}

/** Ensemble de jours : valides, sans doublon, triés. */
function ensembleDeJours(v: unknown): Jour[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter(estJour))].sort();
}

/** Copie sans les champs `undefined` (aucune clé `undefined` dans l'état stocké ni comparé). */
function sansIndefinis<T extends object>(o: T): T {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;
}

/**
 * Lecture défensive : toute forme inattendue donne l'état vide (« pas d'objectif ») ; les champs
 * valides sont gardés, les autres écartés. Ne lève jamais.
 */
export function normaliserObjectif(brut: unknown): EtatObjectif {
  if (!estObjet(brut)) return etatVide();
  const objectif = (OBJECTIFS as readonly unknown[]).includes(brut.objectif)
    ? (brut.objectif as Objectif)
    : null;
  const s = estObjet(brut.silences) ? brut.silences : {};
  return sansIndefinis({
    objectif,
    choisiLe: jourOuRien(brut.choisiLe),
    dateArret: jourOuRien(brut.dateArret),
    arretPrecedent: arretPrecedent(brut.arretPrecedent),
    datePrevue: jourOuRien(brut.datePrevue),
    depart: chiffreDate(brut.depart),
    semaine: chiffreDate(brut.semaine),
    journeesSansTabac: ensembleDeJours(brut.journeesSansTabac),
    cigsParJourAvant: cigarettes(brut.cigsParJourAvant),
    prixPaquet: strictementPositif(brut.prixPaquet),
    cigsParPaquet: strictementPositif(brut.cigsParPaquet),
    suiviHebdo: brut.suiviHebdo === true,
    rappelArretMontreLe: jourOuRien(brut.rappelArretMontreLe),
    revueLe: jourOuRien(brut.revueLe),
    silences: sansIndefinis({
      carteObjectif: jourOuRien(s.carteObjectif),
      questionSemaine: jourOuRien(s.questionSemaine),
      rappelArret: jourOuRien(s.rappelArret),
      reprise: jourOuRien(s.reprise),
    }),
  });
}

/** Lit l'objectif sur l'appareil ; stockage indisponible ou donnée abîmée → « pas d'objectif ». */
export function lireObjectif(): EtatObjectif {
  return normaliserObjectif(readJSON<unknown>(CLE_OBJECTIF, null));
}

// ---------------------------------------------------------------------------------------
// Écriture
// ---------------------------------------------------------------------------------------

export type ResultatEcriture = { ok: true } | { ok: false };

/**
 * Écrit l'état par `writeJSON` (silencieux par conception), puis relit la valeur brute pour
 * savoir si l'écriture a tenu : stockage indisponible ou plein → `{ ok: false }`, que l'écran
 * pourra lire. Dans ce cas l'état passé reste utilisable en mémoire pour la session (repli de
 * l'invariant n° 1). Ne lève jamais.
 */
export function ecrireObjectif(etat: EtatObjectif): ResultatEcriture {
  const attendu = JSON.stringify(etat);
  writeJSON(CLE_OBJECTIF, etat);
  try {
    return lireBrut(CLE_OBJECTIF) === attendu ? { ok: true } : { ok: false };
  } catch {
    return { ok: false };
  }
}

// ---------------------------------------------------------------------------------------
// Transformations pures
// ---------------------------------------------------------------------------------------

/** Ce que la personne donne en choisissant un objectif (tout est facultatif). */
export interface SaisieObjectif {
  /** « J'ai arrêté » : « Depuis quand ? ». Absente → le jour même. */
  dateArret?: Jour;
  /**
   * « Je prépare » : « Quelle date choisissez-vous ? ». Un jour = la date ; `null` = « Je ne sais
   * pas encore » (la date prévue devient absente) ; absente = l'ancienne date est gardée.
   */
  datePrevue?: Jour | null;
  /**
   * « Je diminue » : « En ce moment, combien de cigarettes par jour, à peu près ? ». Devient le
   * chiffre de départ s'il n'y en a pas encore ; sinon le départ est gardé et ce chiffre devient
   * celui de la semaine (c'est le chiffre « en ce moment »).
   */
  cigsParJour?: number;
}

/** Enregistre un chiffre « combien par jour en ce moment » : départ s'il manque, sinon semaine. */
function avecChiffre(etat: EtatObjectif, valeur: number, jour: Jour): EtatObjectif {
  const chiffre: ChiffreDate = { valeur, date: jour };
  return etat.depart === undefined ? { ...etat, depart: chiffre } : { ...etat, semaine: chiffre };
}

/**
 * Changer d'objectif : `(état, nouvel objectif, jour, saisie) → état`. Ne supprime **aucun**
 * champ : revenir à « je diminue » garde la date d'arrêt, le chiffre de départ, celui de la
 * semaine et les journées sans tabac ; passer à « je prépare » garde la date d'arrêt ; etc.
 * Seule exception, voulue par la personne : `saisie.datePrevue === null` (« je ne sais pas
 * encore »). Une saisie invalide (jour inexistant, nombre négatif) est ignorée.
 *
 * Le même objectif que l'objectif courant : le jour du choix ne bouge pas, seule la saisie
 * s'applique (L3 §E : « on ne propose pas un objectif déjà choisi »).
 */
export function changerObjectif(
  etat: EtatObjectif,
  nouvel: Objectif,
  jour: Jour,
  saisie: SaisieObjectif = {},
): EtatObjectif {
  let suivant: EtatObjectif = {
    ...etat,
    journeesSansTabac: [...etat.journeesSansTabac],
    silences: { ...etat.silences },
  };
  if (etat.objectif !== nouvel) {
    suivant.objectif = nouvel;
    suivant.choisiLe = jour;
  }

  if (nouvel === 'arrete') {
    // « Passer à j'ai arrêté demande la date (aujourd'hui par défaut) » (L3 §0 n° 6).
    // Une nouvelle date d'arrêt remplace l'ancienne (nouvel arrêt) ; rester à « j'ai arrêté »
    // sans saisie la garde.
    if (estJour(saisie.dateArret)) suivant.dateArret = saisie.dateArret;
    else if (etat.objectif !== nouvel) suivant.dateArret = jour;
  }

  if (nouvel === 'prepare') {
    if (saisie.datePrevue === null) {
      delete suivant.datePrevue;
    } else if (estJour(saisie.datePrevue)) {
      suivant.datePrevue = saisie.datePrevue;
    }
  }

  if (nouvel === 'diminue' || nouvel === 'prepare') {
    const n = cigarettes(saisie.cigsParJour);
    if (n !== undefined) suivant = avecChiffre(suivant, n, jour);
  }

  // « Je n'y suis pas encore » : aucune question de suite ; une réponse (même identique) fait
  // repartir le délai de la carte « Où en êtes-vous aujourd'hui ? ».
  if (nouvel === 'reflexion' && estJour(jour)) suivant.revueLe = jour;

  return suivant;
}

/** Les deux caps possibles après avoir repris : « Je choisis une nouvelle date », « Je diminue pour l'instant ». */
export type ObjectifApresReprise = Extract<Objectif, 'prepare' | 'diminue'>;

/**
 * Changer de cap après avoir repris (P23/S11 ; décision du 2026-12-23, point 20) : garde l'arrêt en
 * cours dans `arretPrecedent`, de la date d'arrêt à `fin` (le jour de la reprise), **et** change
 * d'objectif, d'un seul geste. S'applique à la validation de la question de suite, jamais avant : un
 * arrêt n'est pas à la fois en cours et « précédent ».
 *
 * - `fin` le jour même de l'arrêt, absente du calendrier, avant l'arrêt ou à venir : rien n'est gardé
 *   (une tentative d'avant reste), l'objectif change quand même ;
 * - « je prépare » : la date prévue d'avant est passée et rouvrirait aussitôt la carte du jour choisi.
 *   Elle est remplacée par la saisie, ou retirée ;
 * - hors de « j'ai arrêté » : rien. Une seconde validation ne garde donc pas une seconde tentative.
 */
export function changerApresReprise(
  etat: EtatObjectif,
  nouvel: ObjectifApresReprise,
  fin: Jour,
  jour: Jour,
  saisie: SaisieObjectif = {},
): EtatObjectif {
  if (etat.objectif !== 'arrete') return etat;
  const depart: EtatObjectif = { ...etat };
  const debut = etat.dateArret;
  if (debut !== undefined && joursEntre(debut, fin) > 0 && joursEntre(fin, jour) >= 0) {
    depart.arretPrecedent = { debut, fin };
  }
  if (nouvel === 'prepare') delete depart.datePrevue;
  return changerObjectif(depart, nouvel, jour, saisie);
}

/**
 * La carte « Où en êtes-vous aujourd'hui ? » vient d'être montrée (« je n'y suis pas encore ») :
 * le délai de quatorze jours repart de ce jour. Jour invalide → inchangé.
 */
export function noterRevueMontree(etat: EtatObjectif, jour: Jour): EtatObjectif {
  return estJour(jour) ? { ...etat, revueLe: jour } : etat;
}

/** « Choisir une autre date » (je prépare) : remplace la date prévue ; jour invalide → inchangé. */
export function fixerDatePrevue(etat: EtatObjectif, datePrevue: Jour): EtatObjectif {
  return estJour(datePrevue) ? { ...etat, datePrevue } : etat;
}

/**
 * Déclare une journée sans tabac. Redéclarer une date déjà notée ne change rien ; une date
 * invalide ou postérieure au jour même est ignorée (une journée se déclare une fois vécue, ou le
 * jour même). L'ensemble ne fait que grandir.
 */
export function ajouterJourneeSansTabac(etat: EtatObjectif, date: Jour, jour: Jour): EtatObjectif {
  if (!estJour(date) || !estJour(jour) || joursEntre(date, jour) < 0) return etat;
  if (etat.journeesSansTabac.includes(date)) return etat;
  return { ...etat, journeesSansTabac: [...etat.journeesSansTabac, date].sort() };
}

/**
 * Réponse à la question de la semaine (« combien par jour, à peu près ? ») : devient le chiffre
 * de la semaine, daté du jour ; s'il n'y a pas encore de chiffre de départ, il devient le départ.
 * Le chiffre précédent de la semaine est remplacé (pas d'historique, G1 n° 4). Nombre invalide
 * (négatif, non fini) → inchangé.
 */
export function enregistrerChiffreSemaine(etat: EtatObjectif, valeur: number, jour: Jour): EtatObjectif {
  const n = cigarettes(valeur);
  if (n === undefined || !estJour(jour)) return etat;
  return avecChiffre(etat, n, jour);
}

/** Les chiffres des économies, donnés par la personne. Chaque champ absent est laissé tel quel. */
export interface SaisiePrix {
  prixPaquet?: number;
  cigsParPaquet?: number;
  cigsParJourAvant?: number;
}

/** Enregistre les chiffres des économies ; une valeur invalide est ignorée, jamais remplacée par un défaut. */
export function enregistrerPrix(etat: EtatObjectif, saisie: SaisiePrix): EtatObjectif {
  return sansIndefinis({
    ...etat,
    prixPaquet: strictementPositif(saisie.prixPaquet) ?? etat.prixPaquet,
    cigsParPaquet: strictementPositif(saisie.cigsParPaquet) ?? etat.cigsParPaquet,
    cigsParJourAvant: cigarettes(saisie.cigsParJourAvant) ?? etat.cigsParJourAvant,
  });
}

// ---------------------------------------------------------------------------------------
// Pré-remplissage depuis la tirelire (P7/S6/T2)
// ---------------------------------------------------------------------------------------

/**
 * Réglages de la tirelire (outil partagé avec la consultation, `Tirelire.tsx`, via
 * `usePatientStore`) : liste de 4 chaînes `[cigarettes par jour, prix du paquet, cigarettes par
 * paquet, récompense]`. Lue seulement, jamais écrite ni reformée ici.
 */
export const CLE_TIRELIRE_PARAMS = 'etp.tabac.outil-recompense.params';

/** Valeurs proposées à la personne quand elle donne ses chiffres (l'écran les lui fait confirmer). */
export interface PreremplissagePrix {
  cigsParJour?: number;
  prixPaquet?: number;
  cigsParPaquet?: number;
}

function nombreSaisi(v: unknown): number | undefined {
  if (typeof v !== 'string') return undefined;
  const n = Number(v.replace(',', '.'));
  return v.trim() !== '' && Number.isFinite(n) ? n : undefined;
}

/**
 * Pré-remplissage tiré des réglages de la tirelire, **seulement s'ils sont présents** : la
 * tirelire ne les écrit que sur une modification de la personne (jamais au montage). Absents ou
 * d'une autre forme → `undefined`. Une valeur illisible est omise, **jamais remplacée par une
 * valeur par défaut de la tirelire** (10 cigarettes, 12 €). Revers connu : si la personne n'a
 * touché que la récompense, les trois chiffres enregistrés sont ceux affichés par défaut ; c'est
 * pourquoi ce n'est qu'un pré-remplissage, que l'écran fait confirmer, et que les règles ne lisent
 * jamais (elles ne lisent que les chiffres enregistrés dans le magasin de l'objectif).
 */
export function preremplissageDepuisTirelire(brut: unknown): PreremplissagePrix | undefined {
  if (!Array.isArray(brut) || brut.length !== 4) return undefined;
  const p = sansIndefinis<PreremplissagePrix>({
    cigsParJour: cigarettes(nombreSaisi(brut[0])),
    prixPaquet: strictementPositif(nombreSaisi(brut[1])),
    cigsParPaquet: strictementPositif(nombreSaisi(brut[2])),
  });
  return Object.keys(p).length > 0 ? p : undefined;
}

/** Lit le pré-remplissage sur l'appareil ; stockage indisponible ou réglages absents → `undefined`. */
export function lirePreremplissagePrix(): PreremplissagePrix | undefined {
  return preremplissageDepuisTirelire(readJSON<unknown>(CLE_TIRELIRE_PARAMS, null));
}

/**
 * Ce que la tirelire sait de l'objectif (P18/S6, planche 9) : la date d'arrêt de qui a arrêté (elle compte
 * la somme déjà gardée depuis ce jour), ou, pour qui n'a pas arrêté, que son calcul est une hypothèse
 * (« si vous arrêtiez »). La tirelire lit ces deux repères dans ses `valeursDepart` : ni elle ni l'objectif
 * n'écrivent rien pour cela, et `src/features/` n'importe rien de `src/patient/`. Même forme que
 * `ValeursDepartTirelire` (`depuisLe`, `siArret`). Pas d'objectif → aucun repère.
 */
export interface ReperesTirelire {
  depuisLe?: Jour;
  siArret?: boolean;
}

export function reperesTirelire(etat: EtatObjectif): ReperesTirelire {
  if (etat.objectif === null) return {};
  if (etat.objectif === 'arrete') return estJour(etat.dateArret) ? { depuisLe: etat.dateArret } : {};
  return { siArret: true };
}

/** « Suivre mes cigarettes jusqu'à la date » (je prépare) : activé ou non, par la personne. */
export function activerSuiviHebdo(etat: EtatObjectif, actif: boolean): EtatObjectif {
  return { ...etat, suiviHebdo: actif };
}

/** Enregistre un « passer » (« Plus tard », « Pas cette semaine », « Pas maintenant », « Je continue mon arrêt ») au jour donné. */
export function noterSilence(etat: EtatObjectif, silence: Silence, jour: Jour): EtatObjectif {
  if (!estJour(jour)) return etat;
  return { ...etat, silences: { ...etat.silences, [silence]: jour } };
}
