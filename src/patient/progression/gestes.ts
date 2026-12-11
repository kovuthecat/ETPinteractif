/**
 * Registre des gestes de la personne (L3 « Tenir », `docs/patient/L3-tenir-ajouts.md` §S) :
 * des COMPTEURS, et rien d'autre. Points, niveaux et victoires s'en déduisent
 * (`points.ts`, `victoires.ts`) : aucun total de points n'est gardé ici, pour qu'une erreur de
 * calcul ou une restauration ne puisse jamais « perdre » un point déjà gagné.
 *
 * Règles :
 *  - aucune fonction de ce module ne fait baisser un compteur cumulatif. Effacer une phrase
 *    retire son texte, pas son compte. La seule remise à zéro est « tout effacer » (Mes données),
 *    qui supprime la clé ;
 *  - seul le nombre d'envies DU JOUR ayant rapporté des points redescend, au changement de jour ;
 *    il sert au plafond de points et n'est jamais affiché ;
 *  - les journées sans tabac ne sont pas recopiées ici : leur nombre vient de l'objectif (S6),
 *    passé en paramètre aux calculs. Seul le plus grand nombre déjà compté est gardé
 *    (`journeesSansTabacComptees`), comme plancher : si le magasin de l'objectif est abîmé ou
 *    relu partiellement, les points de ces journées ne sont pas retirés ;
 *  - les deux chiffres du curseur d'envie ne sont jamais enregistrés.
 *
 * Une seule clé, `etp.patient.progression` : sous le préfixe `etp.`, elle est exportée, restaurée
 * et effacée par `donnees.ts` / `storage.ts` sans rien leur ajouter. Jamais de réseau.
 *
 * Les fonctions de geste sont pures : `(état, …) → nouvel état`. La date du jour leur est
 * passée (`jourLocal`), jamais lue dedans.
 */
import { ecrireBrut, readJSON } from '../lib/storage';

export const CLE_PROGRESSION = 'etp.patient.progression';

/** Au plus 3 envies traversées par jour rapportent des points (compléments du 2026-12-11). */
export const PLAFOND_ENVIES_PAR_JOUR = 3;

/** Au plus 3 indicateurs sur l'accueil (§N). */
export const MAX_INDICATEURS = 3;

/**
 * Indicateurs gardés au total dans le choix : ceux que l'objectif courant ne propose pas restent
 * gardés (ils reviennent avec l'objectif d'avant) et ne comptent pas dans les trois de l'accueil.
 * Borne de lecture défensive seulement : il n'y a pas plus d'indicateurs que cela.
 */
export const MAX_INDICATEURS_GARDES = 16;

export interface Phrase {
  /** Identifiant stable : jamais réutilisé, même après effacement d'une autre phrase. */
  id: string;
  texte: string;
  /** Date ISO de l'écriture. */
  date: string;
}

export interface EtatProgression {
  /** Envies déclarées traversées, en tout. */
  enviesTraversees: number;
  /** Envies traversées qui ont rapporté des points (plafond par jour appliqué), en tout. */
  enviesAyantRapporte: number;
  /** Jour (AAAA-MM-JJ, heure locale) du compteur `enviesDuJour` ; `''` si aucun. */
  jourEnvies: string;
  /** Envies du jour `jourEnvies` ayant rapporté des points (≤ plafond). Jamais affiché. */
  enviesDuJour: number;
  /** Outils menés au bout (« J'ai terminé ») : identifiant d'outil → nombre de fois. */
  outils: Record<string, number>;
  /** Outils menés au bout hors du parcours d'une envie (seuls ceux-là rapportent leurs points). */
  outilsHorsEnvie: number;
  /** Défis faits (la liste des défis appartient à S12). */
  defisFaits: number;
  /** Plus grand nombre de journées sans tabac déjà compté dans les points : un plancher, jamais affiché. */
  journeesSansTabacComptees: number;
  /** Points du jour répondus, sans dates. */
  pointsDuJour: number;
  /** Phrases « ce que j'ai remarqué » encore présentes, dans l'ordre d'écriture. */
  phrases: Phrase[];
  /** Phrases écrites en tout, y compris celles effacées depuis. */
  phrasesEcrites: number;
  /** Total déclaré des sommes mises de côté. */
  sommeMiseDeCote: number;
  /** Nombre de dépôts. */
  depots: number;
  /** Identifiants des victoires déjà annoncées. */
  victoiresAnnoncees: string[];
  /** Dernier niveau annoncé (1 = aucun passage annoncé). */
  dernierNiveauAnnonce: number;
  /** Réglage « Afficher mes points et niveaux » (vrai par défaut). */
  afficherPoints: boolean;
  /** Indicateurs choisis pour l'accueil (identifiants, trois au plus, sans doublon). */
  indicateurs: string[];
}

export function etatVide(): EtatProgression {
  return {
    enviesTraversees: 0,
    enviesAyantRapporte: 0,
    jourEnvies: '',
    enviesDuJour: 0,
    outils: {},
    outilsHorsEnvie: 0,
    defisFaits: 0,
    journeesSansTabacComptees: 0,
    pointsDuJour: 0,
    phrases: [],
    phrasesEcrites: 0,
    sommeMiseDeCote: 0,
    depots: 0,
    victoiresAnnoncees: [],
    dernierNiveauAnnonce: 1,
    afficherPoints: true,
    indicateurs: [],
  };
}

/** Jour local au format AAAA-MM-JJ (le changement de jour suit l'heure du téléphone). */
export function jourLocal(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// ---------------------------------------------------------------------------------------
// Lecture tolérante
// ---------------------------------------------------------------------------------------

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function compteur(v: unknown): number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 ? v : 0;
}

function montant(v: unknown): number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0;
}

function chaine(v: unknown): string {
  return typeof v === 'string' ? v : '';
}

function listeDeChaines(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((x): x is string => typeof x === 'string' && x !== ''))];
}

function lireOutils(v: unknown): Record<string, number> {
  const sortie: Record<string, number> = {};
  if (!estObjet(v)) return sortie;
  for (const [id, n] of Object.entries(v)) {
    if (id !== '' && compteur(n) > 0) sortie[id] = compteur(n);
  }
  return sortie;
}

function lirePhrases(v: unknown): Phrase[] {
  if (!Array.isArray(v)) return [];
  const vus = new Set<string>();
  const sortie: Phrase[] = [];
  for (const p of v) {
    if (!estObjet(p)) continue;
    const { id, texte, date } = p;
    if (typeof id !== 'string' || id === '' || vus.has(id)) continue;
    if (typeof texte !== 'string' || texte.trim() === '' || typeof date !== 'string' || date === '') continue;
    vus.add(id);
    sortie.push({ id, texte, date });
  }
  return sortie;
}

/**
 * Lecture défensive : forme inattendue → état vide ; chaque champ valide est gardé, chaque
 * champ abîmé retombe sur sa valeur vide (sans emporter les autres).
 */
export function normaliserProgression(brut: unknown): EtatProgression {
  const vide = etatVide();
  if (!estObjet(brut)) return vide;
  const enviesTraversees = compteur(brut.enviesTraversees);
  const phrases = lirePhrases(brut.phrases);
  return {
    enviesTraversees,
    enviesAyantRapporte: Math.min(compteur(brut.enviesAyantRapporte), enviesTraversees),
    jourEnvies: chaine(brut.jourEnvies),
    enviesDuJour: Math.min(compteur(brut.enviesDuJour), PLAFOND_ENVIES_PAR_JOUR),
    outils: lireOutils(brut.outils),
    outilsHorsEnvie: compteur(brut.outilsHorsEnvie),
    defisFaits: compteur(brut.defisFaits),
    journeesSansTabacComptees: compteur(brut.journeesSansTabacComptees),
    pointsDuJour: compteur(brut.pointsDuJour),
    phrases,
    // Une phrase présente a forcément été écrite : le compte ne peut pas être plus petit.
    phrasesEcrites: Math.max(compteur(brut.phrasesEcrites), phrases.length),
    sommeMiseDeCote: montant(brut.sommeMiseDeCote),
    depots: compteur(brut.depots),
    victoiresAnnoncees: listeDeChaines(brut.victoiresAnnoncees),
    dernierNiveauAnnonce: Math.max(1, compteur(brut.dernierNiveauAnnonce)),
    afficherPoints: typeof brut.afficherPoints === 'boolean' ? brut.afficherPoints : vide.afficherPoints,
    indicateurs: listeDeChaines(brut.indicateurs).slice(0, MAX_INDICATEURS_GARDES),
  };
}

/** Relit le disque ; stockage indisponible ou donnée abîmée → état vide (ou partiel). */
export function lireProgression(): EtatProgression {
  return normaliserProgression(readJSON<unknown>(CLE_PROGRESSION, null));
}

export type ResultatEcriture = { ok: true } | { ok: false; motif: 'stockage' };

/** Écrans prévenus de chaque écriture du registre (`useProgression.ts`), d'où qu'elle vienne. */
const ecouteurs = new Set<(etat: EtatProgression, resultat: ResultatEcriture) => void>();

/**
 * S'abonne aux écritures du registre : un geste enregistré par un écran (défi, envie, point du
 * jour) met à jour les autres écrans montés (niveau, compteur d'envies). Rend la désinscription.
 */
export function surEcritureProgression(rappel: (etat: EtatProgression, resultat: ResultatEcriture) => void): () => void {
  ecouteurs.add(rappel);
  return () => {
    ecouteurs.delete(rappel);
  };
}

/** Écrit l'état ; `{ ok: false }` si le stockage est indisponible ou plein (l'écran reste en mémoire). */
export function ecrireProgression(etat: EtatProgression): ResultatEcriture {
  let resultat: ResultatEcriture;
  try {
    ecrireBrut(CLE_PROGRESSION, JSON.stringify(etat));
    resultat = { ok: true };
  } catch {
    resultat = { ok: false, motif: 'stockage' };
  }
  ecouteurs.forEach((rappel) => rappel(etat, resultat));
  return resultat;
}

// ---------------------------------------------------------------------------------------
// Gestes — une fonction pure par geste
// ---------------------------------------------------------------------------------------

/**
 * Une envie traversée (« Oui » en fin de parcours, ou « J'ai laissé passer une envie »). Le total
 * gagne un ; elle rapporte des points si moins de 3 envies en ont déjà rapporté ce jour-là.
 * Pour « je diminue », elle compte même un jour où la personne a fumé : rien ne le vérifie ici.
 */
export function traverserEnvie(etat: EtatProgression, jour: string): EtatProgression {
  const memeJour = etat.jourEnvies === jour;
  const duJour = memeJour ? etat.enviesDuJour : 0;
  const rapporte = duJour < PLAFOND_ENVIES_PAR_JOUR;
  return {
    ...etat,
    enviesTraversees: etat.enviesTraversees + 1,
    enviesAyantRapporte: etat.enviesAyantRapporte + (rapporte ? 1 : 0),
    jourEnvies: jour,
    enviesDuJour: duJour + (rapporte ? 1 : 0),
  };
}

/**
 * Un outil mené au bout (la personne a appuyé sur « J'ai terminé »). `horsEnvie` : ouvert hors
 * du parcours d'une envie — seul ce cas rapporte les points de l'outil (dans le parcours, l'outil
 * est compris dans les points de l'envie).
 */
export function terminerOutil(
  etat: EtatProgression,
  outilId: string,
  horsEnvie: boolean,
): EtatProgression {
  if (outilId === '') return etat;
  return {
    ...etat,
    outils: { ...etat.outils, [outilId]: (etat.outils[outilId] ?? 0) + 1 },
    outilsHorsEnvie: etat.outilsHorsEnvie + (horsEnvie ? 1 : 0),
  };
}

/** Un défi marqué « Je l'ai fait ». */
export function releverDefi(etat: EtatProgression): EtatProgression {
  return { ...etat, defisFaits: etat.defisFaits + 1 };
}

/**
 * Note le nombre de journées sans tabac que l'objectif déclare (S6), s'il dépasse le plus grand
 * déjà compté. Un nombre plus petit, ou qui n'est pas un entier positif, ne change rien : le
 * plancher ne redescend jamais.
 */
export function compterJourneesSansTabac(etat: EtatProgression, nombre: number): EtatProgression {
  if (!Number.isInteger(nombre) || nombre <= etat.journeesSansTabacComptees) return etat;
  return { ...etat, journeesSansTabacComptees: nombre };
}

/** Un point du jour répondu (une seule fois par jour : c'est l'écran du point du jour qui le garantit). */
export function repondrePointDuJour(etat: EtatProgression): EtatProgression {
  return { ...etat, pointsDuJour: etat.pointsDuJour + 1 };
}

/** Une phrase « ce que j'ai remarqué » ; texte vide → rien. `date` : date ISO de l'écriture. */
export function ajouterPhrase(etat: EtatProgression, texte: string, date: string): EtatProgression {
  const propre = texte.trim();
  if (propre === '' || date === '') return etat;
  const ecrites = etat.phrasesEcrites + 1;
  return {
    ...etat,
    phrases: [...etat.phrases, { id: `p${ecrites}`, texte: propre, date }],
    phrasesEcrites: ecrites,
  };
}

/** Modifie le texte d'une phrase (sa date d'écriture reste) ; texte vide ou phrase absente → rien. */
export function modifierPhrase(etat: EtatProgression, id: string, texte: string): EtatProgression {
  const propre = texte.trim();
  if (propre === '' || !etat.phrases.some((p) => p.id === id)) return etat;
  return { ...etat, phrases: etat.phrases.map((p) => (p.id === id ? { ...p, texte: propre } : p)) };
}

/** Efface une phrase : le texte part, le nombre de phrases écrites reste. */
export function effacerPhrase(etat: EtatProgression, id: string): EtatProgression {
  if (!etat.phrases.some((p) => p.id === id)) return etat;
  return { ...etat, phrases: etat.phrases.filter((p) => p.id !== id) };
}

/** Une somme mise de côté (montant > 0, en euros) : le total grandit, un dépôt de plus. */
export function deposerSomme(etat: EtatProgression, somme: number): EtatProgression {
  if (!Number.isFinite(somme) || somme <= 0) return etat;
  return {
    ...etat,
    // Arrondi au centime : évite qu'une suite de dépôts n'accumule des restes binaires.
    sommeMiseDeCote: Math.round((etat.sommeMiseDeCote + somme) * 100) / 100,
    depots: etat.depots + 1,
  };
}

// ---------------------------------------------------------------------------------------
// Annonces, réglage, indicateurs
// ---------------------------------------------------------------------------------------

/** Ajoute des victoires à celles déjà annoncées (aucune n'en est jamais retirée). */
export function marquerVictoiresAnnoncees(etat: EtatProgression, ids: readonly string[]): EtatProgression {
  const nouvelles = ids.filter((id) => id !== '' && !etat.victoiresAnnoncees.includes(id));
  if (nouvelles.length === 0) return etat;
  return { ...etat, victoiresAnnoncees: [...etat.victoiresAnnoncees, ...new Set(nouvelles)] };
}

/** Note qu'un niveau a été annoncé ; le dernier niveau annoncé ne redescend jamais. */
export function marquerNiveauAnnonce(etat: EtatProgression, niveau: number): EtatProgression {
  if (!Number.isInteger(niveau) || niveau <= etat.dernierNiveauAnnonce) return etat;
  return { ...etat, dernierNiveauAnnonce: niveau };
}

/** Réglage « Afficher mes points et niveaux ». Masqués, les points continuent de s'accumuler. */
export function reglerAffichagePoints(etat: EtatProgression, afficher: boolean): EtatProgression {
  return etat.afficherPoints === afficher ? etat : { ...etat, afficherPoints: afficher };
}

/**
 * Épingle un indicateur sur l'accueil. Déjà épinglé, ou trois déjà épinglés → rien : l'app dit
 * qu'il faut en retirer un, elle ne le fait pas à la place de la personne.
 *
 * `proposes` : les indicateurs que l'objectif courant propose. Seuls ceux-là comptent dans les
 * trois (un choix gardé que l'objectif ne propose pas n'occupe pas de place à l'écran, et ne
 * s'efface jamais). Sans `proposes`, tout le choix compte.
 */
export function epinglerIndicateur(
  etat: EtatProgression,
  id: string,
  proposes?: readonly string[],
): EtatProgression {
  if (id === '' || etat.indicateurs.includes(id)) return etat;
  const visibles = proposes === undefined ? etat.indicateurs : etat.indicateurs.filter((i) => proposes.includes(i));
  if (visibles.length >= MAX_INDICATEURS || etat.indicateurs.length >= MAX_INDICATEURS_GARDES) return etat;
  return { ...etat, indicateurs: [...etat.indicateurs, id] };
}

/** Retire un indicateur de l'accueil. */
export function retirerIndicateur(etat: EtatProgression, id: string): EtatProgression {
  if (!etat.indicateurs.includes(id)) return etat;
  return { ...etat, indicateurs: etat.indicateurs.filter((i) => i !== id) };
}
