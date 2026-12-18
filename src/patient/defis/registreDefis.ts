/**
 * Les défis de Mon parcours (L3 « Tenir », P7/S12/T1) : un défi proposé, que la personne choisit
 * ou change, puis marque « Je l'ai fait ». Doc d'autorité : `docs/patient/L3-tenir.md` §F (les
 * trois listes, libellés mot pour mot) ; maquette `design/maquettes/L3-tenir.html`, planche 3,
 * variante A (un seul défi à la fois).
 *
 * - Un défi est choisi, jamais imposé, un à la fois PAR objectif. Un défi en cours d'un autre
 *   objectif est mis de côté sans un mot (il revient si la personne y revient) ; les défis faits
 *   restent tous, quel que soit l'objectif du moment.
 * - Chaque défi est rattaché à son outil par IDENTIFIANT (`outils.ts`), jamais par son titre
 *   affiché : les titres ont changé en vague 1 (P7/S4). Un test vérifie que chaque identifiant existe.
 * - Aucun défi chiffré en cigarettes, aucun défi sur une dose ou une forme de substitut (§F, « Ce
 *   qui ne s'affiche pas ») : un test le garde.
 * - Une seule clé, `etp.patient.defis` : sous le préfixe `etp.`, elle est exportée, restaurée et
 *   effacée par `donnees.ts` / `storage.ts` sans rien leur ajouter. Lecture tolérante. Jamais de
 *   réseau.
 * - « Je l'ai fait » : le défi rejoint les défis faits (une fois dans la liste, même refait) ET le
 *   geste s'enregistre dans le registre des gestes (`progression/gestes.ts`, `releverDefi`). Les
 *   points et leur affichage ne sont pas d'ici (P7/S14).
 * - Fonctions de transition PURES `(état, …) → état` ; aucune horloge.
 */
import type { CibleComprendre } from '../navigation';
import { OBJECTIFS, type Jour, type Objectif } from '../objectif/objectif';
import { releverDefi, type EtatProgression } from '../progression/gestes';
import { ecrireBrut, readJSON } from '../lib/storage';

export const CLE_DEFIS = 'etp.patient.defis';

/** Ce que le défi ouvre : un outil de Mes outils (par identifiant), un écran de Comprendre, « Mon objectif », ou rien. */
export type LienDefi =
  | { type: 'outil'; id: string }
  | { type: 'comprendre'; cible: CibleComprendre; titre: string }
  | { type: 'objectif'; vers: Objectif; titre: string };

export interface Defi {
  /** Identifiant stable : jamais réutilisé pour un autre défi, c'est lui qui est gardé sur l'appareil. */
  id: string;
  /** Libellé de `L3-tenir.md` §F, mot pour mot. */
  libelle: string;
  /** Outil existant, ou écran de Comprendre (« Protocole de L2 »), ou aucun. */
  lien: LienDefi | null;
}

/** « Protocole de L2 » : l'écran « Bien utiliser mes substituts » de Comprendre. */
const PROTOCOLE: LienDefi = { type: 'comprendre', cible: { liste: 'protocole' }, titre: 'Bien utiliser mes substituts' };

const outil = (id: string): LienDefi => ({ type: 'outil', id });

/**
 * Les trois listes de `L3-tenir.md` §F, libellés mot pour mot. À revalider (Thibault) : la place
 * et la lecture des libellés à l'écran (N2). « Prévenir l'entourage » est gardé (G1 n° 12).
 * « Je n'y suis pas encore » : aucun défi (P18, planche 2 de la maquette des corrections).
 */
export const DEFIS: Readonly<Record<Objectif, readonly Defi[]>> = {
  reflexion: [],
  diminue: [
    {
      id: 'diminue-moment',
      libelle: "Choisir un moment où je fume d'habitude, et le passer sans cigarette.",
      lien: outil('outil-routine'),
    },
    { id: 'diminue-journee', libelle: 'Passer une journée entière sans tabac.', lien: outil('outil-si-alors') },
    {
      id: 'diminue-substitut',
      libelle: 'Remplacer une cigarette par un substitut, après en avoir parlé à un pharmacien.',
      lien: PROTOCOLE,
    },
    { id: 'diminue-domicile', libelle: "Ne plus fumer à l'intérieur de chez moi.", lien: outil('outil-place-nette') },
    { id: 'diminue-voiture', libelle: 'Ne plus fumer dans la voiture.', lien: outil('outil-place-nette') },
  ],
  prepare: [
    {
      id: 'prepare-date',
      libelle: "Choisir ma date d'arrêt.",
      lien: { type: 'objectif', vers: 'prepare', titre: 'Mon objectif' },
    },
    // « Noter chaque cigarette pendant une semaine » (`prepare-observation`) est retiré (P18, planche 5
    // « Les noms » : c'est le carnet) ; un état qui le garde se relit sans lui (`normaliserDefis`).
    {
      id: 'prepare-si-alors',
      libelle: 'Écrire trois plans « si… alors… » pour mes moments difficiles.',
      lien: outil('outil-si-alors'),
    },
    {
      id: 'prepare-substituts',
      libelle: 'En parler à un pharmacien ou un médecin, et les avoir chez moi avant la date.',
      lien: PROTOCOLE,
    },
    {
      id: 'prepare-place-nette',
      libelle: 'La veille, ranger cendriers et briquets hors de vue.',
      lien: outil('outil-place-nette'),
    },
    { id: 'prepare-entourage', libelle: "Dire à un proche que j'arrête, et quand.", lien: outil('outil-refus') },
  ],
  arrete: [
    {
      id: 'arrete-attendre',
      libelle: 'Attendre cinq minutes avant de répondre à une envie.',
      lien: outil('outil-vague-4d'),
    },
    { id: 'arrete-bouger', libelle: "Marcher dix minutes quand l'envie monte.", lien: outil('outil-bouger') },
    { id: 'arrete-respirer', libelle: 'Trois respirations lentes avant le café.', lien: outil('outil-respiration') },
    { id: 'arrete-refuser', libelle: 'Dire ma phrase de refus une fois.', lien: outil('outil-refus') },
    {
      id: 'arrete-recompenser',
      libelle: "Mettre de côté l'argent des cigarettes d'une journée.",
      lien: outil('outil-recompense'),
    },
  ],
};

/** Tous les défis, dans l'ordre des listes (pour retrouver un défi fait par son identifiant). */
export function tousLesDefis(): Defi[] {
  return OBJECTIFS.flatMap((o) => [...DEFIS[o]]);
}

export function trouverDefi(id: string): Defi | undefined {
  return tousLesDefis().find((d) => d.id === id);
}

// ---------------------------------------------------------------------------------------
// État
// ---------------------------------------------------------------------------------------

export interface EtatDefis {
  /** Le défi en cours de chaque objectif (identifiant) ; au plus un par objectif. */
  enCours: Partial<Record<Objectif, string>>;
  /** Défis faits : identifiants sans doublon, dans l'ordre où ils ont été faits une première fois. */
  faits: string[];
}

export function etatDefisVide(): EtatDefis {
  return { enCours: {}, faits: [] };
}

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

/**
 * Lecture défensive : forme inattendue → état vide ; chaque champ valide est gardé, chaque champ
 * abîmé est écarté sans emporter les autres. Un défi en cours qui n'appartient pas à la liste de
 * son objectif est écarté ; un défi fait inconnu est gardé (une version plus récente de la liste
 * peut le connaître) mais n'est pas affiché (`defisFaits`).
 */
export function normaliserDefis(brut: unknown): EtatDefis {
  const vide = etatDefisVide();
  if (!estObjet(brut)) return vide;
  const enCours: EtatDefis['enCours'] = {};
  if (estObjet(brut.enCours)) {
    for (const objectif of OBJECTIFS) {
      const id = brut.enCours[objectif];
      if (typeof id === 'string' && DEFIS[objectif].some((d) => d.id === id)) enCours[objectif] = id;
    }
  }
  const faits = Array.isArray(brut.faits)
    ? [...new Set(brut.faits.filter((x): x is string => typeof x === 'string' && x !== ''))]
    : [];
  return { enCours, faits };
}

/** Relit le disque ; stockage indisponible ou donnée abîmée → état vide. */
export function lireDefis(): EtatDefis {
  return normaliserDefis(readJSON<unknown>(CLE_DEFIS, null));
}

export type ResultatEcriture = { ok: true } | { ok: false };

/** Écrit l'état ; `{ ok: false }` si le stockage est indisponible ou plein (l'écran reste en mémoire). */
export function ecrireDefis(etat: EtatDefis): ResultatEcriture {
  try {
    ecrireBrut(CLE_DEFIS, JSON.stringify(etat));
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

// ---------------------------------------------------------------------------------------
// Transitions pures
// ---------------------------------------------------------------------------------------

/** Le défi qui demande de choisir une date d'arrêt : il ne se propose plus une fois la date choisie. */
const ID_DEFI_DATE = 'prepare-date';

/** Une date d'arrêt est-elle choisie ? Elle entre en paramètre : le registre ne lit jamais le disque pour elle. */
const dateChoisie = (datePrevue: Jour | null | undefined): boolean => datePrevue !== undefined && datePrevue !== null;

/**
 * L'ordre dans lequel les défis d'un objectif sont proposés : ceux pas encore faits d'abord, dans
 * l'ordre de la liste, puis ceux déjà faits (un défi fait peut se refaire). « Choisir ma date
 * d'arrêt » n'est plus proposé (à aucun rang) dès qu'une date est choisie.
 */
export function ordreDePropositions(objectif: Objectif, etat: EtatDefis, datePrevue?: Jour | null): Defi[] {
  const liste = DEFIS[objectif].filter((d) => !(d.id === ID_DEFI_DATE && dateChoisie(datePrevue)));
  return [...liste.filter((d) => !etat.faits.includes(d.id)), ...liste.filter((d) => etat.faits.includes(d.id))];
}

/**
 * Le défi proposé au rang donné (« Un autre » passe au rang suivant, en boucle) ; `undefined` pour
 * un objectif sans défi (« je n'y suis pas encore »).
 */
export function defiPropose(objectif: Objectif, etat: EtatDefis, rang: number, datePrevue?: Jour | null): Defi | undefined {
  const ordre = ordreDePropositions(objectif, etat, datePrevue);
  if (ordre.length === 0) return undefined;
  return ordre[((rang % ordre.length) + ordre.length) % ordre.length];
}

/**
 * Le défi en cours de l'objectif, s'il y en a un. « Choisir ma date d'arrêt » n'est plus « en
 * cours » une fois la date choisie (il est alors compté fait : `compterDateChoisie`).
 */
export function defiEnCours(objectif: Objectif, etat: EtatDefis, datePrevue?: Jour | null): Defi | undefined {
  const id = etat.enCours[objectif];
  if (id === ID_DEFI_DATE && dateChoisie(datePrevue)) return undefined;
  return id === undefined ? undefined : DEFIS[objectif].find((d) => d.id === id);
}

/** « Choisir ce défi » : il devient le défi en cours de l'objectif (remplace l'éventuel précédent). */
export function choisirDefi(etat: EtatDefis, objectif: Objectif, id: string): EtatDefis {
  if (!DEFIS[objectif].some((d) => d.id === id)) return etat;
  if (etat.enCours[objectif] === id) return etat;
  return { ...etat, enCours: { ...etat.enCours, [objectif]: id } };
}

/** « Changer de défi » : le défi en cours de l'objectif est laissé de côté (rien n'est compté). */
export function changerDeDefi(etat: EtatDefis, objectif: Objectif): EtatDefis {
  if (etat.enCours[objectif] === undefined) return etat;
  const enCours = { ...etat.enCours };
  delete enCours[objectif];
  return { ...etat, enCours };
}

/**
 * « Je l'ai fait » : le défi en cours de l'objectif rejoint les défis faits (une seule fois dans la
 * liste, même refait) et le geste s'enregistre. Sans défi en cours, rien ne change : appuyer deux
 * fois de suite ne compte qu'un geste. `fait` dit si un défi vient d'être marqué.
 */
export function jeLaiFait(
  defis: EtatDefis,
  progression: EtatProgression,
  objectif: Objectif,
): { defis: EtatDefis; progression: EtatProgression; fait: boolean } {
  const id = defis.enCours[objectif];
  if (id === undefined) return { defis, progression, fait: false };
  const enCours = { ...defis.enCours };
  delete enCours[objectif];
  return {
    defis: { enCours, faits: defis.faits.includes(id) ? defis.faits : [...defis.faits, id] },
    progression: releverDefi(progression),
    fait: true,
  };
}

/**
 * La date d'arrêt vient d'être choisie alors que « Choisir ma date d'arrêt » était en cours : le défi
 * est compté fait, avec son geste, par le chemin de « Je l'ai fait » — une seule fois (une fois
 * compté, il n'est plus en cours). Sans cette situation, rien ne change.
 */
export function compterDateChoisie(
  defis: EtatDefis,
  progression: EtatProgression,
  objectif: Objectif,
  datePrevue: Jour | null | undefined,
): { defis: EtatDefis; progression: EtatProgression; fait: boolean } {
  if (objectif !== 'prepare' || !dateChoisie(datePrevue) || defis.enCours.prepare !== ID_DEFI_DATE) {
    return { defis, progression, fait: false };
  }
  return jeLaiFait(defis, progression, 'prepare');
}

/** Les défis faits à afficher : tous, quel que soit l'objectif du moment, sans doublon, dans l'ordre. */
export function defisFaits(etat: EtatDefis): Defi[] {
  return etat.faits.flatMap((id) => {
    const defi = trouverDefi(id);
    return defi === undefined ? [] : [defi];
  });
}
