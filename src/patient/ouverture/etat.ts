/**
 * Ce que l'ouverture garde sur l'appareil (P12/S14) : des clés sous `etp.patient.`, donc
 * sauvegardées, restaurées et effacées avec le reste (« Tout effacer » : l'appareil est comme neuf —
 * `docs/patient/premier-lancement.md` §G.1). Lecture tolérante : une valeur illisible vaut absence,
 * rien ne lève.
 *
 * 1. **La présentation vue** (`CLE_PRESENTATION`) : écrite à la fin de la présentation, jamais à son
 *    ouverture. La porte se décide **une fois, au lancement** (`presentationAMontrer`), et vit en
 *    mémoire dans `PatientApp` : ce module n'offre aucun abonnement pour elle.
 * 2. **Les premiers pas proposés** (`CLE_PREMIERS_PAS`) : l'objectif pour lequel la carte « Mon
 *    prochain pas » est proposée, s'il a été retiré d'Aujourd'hui (§C, §G.2), et les « C'est fait »
 *    touchés (`touches`, clés `cleFait`, P23/S9), seule source de « fait » des pages à lire. Aucune clé
 *    nouvelle : la même clé, donc sauvegardée et effacée avec le reste. Écrit à chaque **changement**
 *    d'objectif (`choisirObjectif`, `objectif/useObjectif.ts`), et à chaque « C'est fait »
 *    (`cocherPas`) ; ouvrir un pas n'écrit rien. Les clés posées par une visite avant P23 restent dans
 *    `touches`, ignorées.
 * 3. **Les bulles vues** (`CLE_BULLES`, P22/S10) : clé facultative, posée vide à la fin de la
 *    présentation. Absente, l'ouverture a été faite avant les bulles : elles valent toutes « vues ».
 */
import { useEffect, useState } from 'react';
import { lireCraintes } from '../craintes/craintes';
import { lireDossiers } from '../dossiers/etat';
import { CLE_VERSION, type EtatDonnees } from '../lib/donnees';
import { ecrireBrut, lireBrut, listerClesDonnees, readJSON, surChangementDonnees } from '../lib/storage';
import { lireMotivations } from '../motivations/motivations';
import { OBJECTIFS, type EtatObjectif, type Objectif } from '../objectif/objectif';
import { lireProgression } from '../progression/gestes';
import { bullesVuesDe, ESPACES_BULLES, marquerVue, type EspaceBulle } from './bulles';
import { cleFait, PREMIERS_PAS, type CiblePas, type SourcesPasFaits } from './premiersPas';

// ---------------------------------------------------------------------------------------
// La présentation vue
// ---------------------------------------------------------------------------------------

export const CLE_PRESENTATION = 'etp.patient.presentation';
export const CLE_BULLES = 'etp.patient.bulles';

/** Ce que l'ouverture écrit d'elle-même : ce n'est pas la trace d'une personne qui utilise déjà l'app. */
const CLES_SANS_USAGE: readonly string[] = [CLE_VERSION, CLE_PRESENTATION, CLE_BULLES];

/**
 * Décide, au lancement, si la présentation est à montrer :
 * - stockage indisponible (ou qui lève à la lecture) → oui : elle revient à chaque lancement, et
 *   `PatientApp`, qui garde la réponse en mémoire, ne la montre jamais deux fois dans une séance ;
 * - marque présente (quelle que soit sa valeur) → non ;
 * - sans marque, un appareil qui porte déjà des données de l'app (objectif, carnet, ou toute autre
 *   clé `etp.*` hors version) → non : une personne qui utilise déjà l'app n'est pas à sa première
 *   ouverture (passage de version, restauration d'une sauvegarde d'avant ce plan) ;
 * - sinon (appareil neuf, ou effacé par « Tout effacer ») → oui.
 *
 * La clé de version ne compte pas : `initialiserDonnees` l'écrit avant cet appel.
 */
export function presentationAMontrer(etatDonnees: EtatDonnees): boolean {
  if (etatDonnees.etat === 'indisponible') return true;
  try {
    if (lireBrut(CLE_PRESENTATION) !== null) return false;
    return !listerClesDonnees().some((cle) => !CLES_SANS_USAGE.includes(cle));
  } catch {
    return true;
  }
}

/**
 * Écrit la marque, à la fin de la présentation, et ouvre les bulles. `false` si l'écriture de la
 * marque a échoué (rien n'est affiché).
 */
export function marquerPresentationVue(): boolean {
  let marquee = true;
  try {
    ecrireBrut(CLE_PRESENTATION, '1');
  } catch {
    marquee = false;
  }
  ouvrirBulles();
  return marquee;
}

// ---------------------------------------------------------------------------------------
// Les premiers pas proposés
// ---------------------------------------------------------------------------------------

export const CLE_PREMIERS_PAS = 'etp.patient.premiersPas';

export interface EtatPremiersPas {
  /** L'objectif pour lequel les premiers pas restent proposés. */
  objectif: Objectif;
  /** « Ne plus afficher ici » : la carte a quitté Aujourd'hui (elle reste dans Mon parcours). */
  range: boolean;
  /** Les « C'est fait » touchés (`cleFait`), sans doublon ; absent tant qu'aucun ne l'est. */
  touches?: string[];
}

function estObjectif(x: unknown): x is Objectif {
  return typeof x === 'string' && (OBJECTIFS as readonly string[]).includes(x);
}

/** Les « C'est fait », lus avec tolérance : des chaînes non vides, sans doublon ; rien → champ absent. */
function lireTouches(x: unknown): Pick<EtatPremiersPas, 'touches'> {
  if (!Array.isArray(x)) return {};
  const touches = [...new Set(x.filter((t): t is string => typeof t === 'string' && t !== ''))];
  return touches.length === 0 ? {} : { touches };
}

/** Lecture tolérante du disque : absent, illisible ou d'une autre forme → `null`. */
export function lirePremiersPasStockes(): EtatPremiersPas | null {
  try {
    const brut = lireBrut(CLE_PREMIERS_PAS);
    if (brut === null) return null;
    const valeur: unknown = JSON.parse(brut);
    if (typeof valeur !== 'object' || valeur === null) return null;
    const { objectif, range, touches } = valeur as Record<string, unknown>;
    if (!estObjectif(objectif)) return null;
    return { objectif, range: range === true, ...lireTouches(touches) };
  } catch {
    return null;
  }
}

/** État gardé en mémoire après une écriture refusée ; `undefined` = le disque fait foi (modèle : `useObjectif`). */
let enMemoire: EtatPremiersPas | undefined;
const abonnes = new Set<(etat: EtatPremiersPas | null) => void>();

/** L'état courant : la mémoire de la séance si une écriture a été refusée, sinon le disque. */
export function lirePremiersPas(): EtatPremiersPas | null {
  return enMemoire ?? lirePremiersPasStockes();
}

function ecrire(etat: EtatPremiersPas): void {
  try {
    ecrireBrut(CLE_PREMIERS_PAS, JSON.stringify(etat));
    enMemoire = undefined;
  } catch {
    // Stockage indisponible ou plein : la proposition vaut pour la séance, sans erreur affichée.
    enMemoire = etat;
  }
  abonnes.forEach((rappel) => rappel(etat));
}

/** Les « C'est fait » : gardés d'un objectif à l'autre (revenir à un objectif retrouve ses pas faits). */
function touchesGardees(): Pick<EtatPremiersPas, 'touches'> {
  const touches = lirePremiersPas()?.touches;
  return touches === undefined ? {} : { touches };
}

/** Un nouvel objectif vient d'être choisi : ses premiers pas sont proposés, la carte revient. */
export function proposerPremiersPas(objectif: Objectif): void {
  ecrire({ objectif, range: false, ...touchesGardees() });
}

/** « Ne plus afficher ici » : la carte quitte Aujourd'hui, pour cet objectif. */
export function rangerPremiersPas(objectif: Objectif): void {
  ecrire({ objectif, range: true, ...touchesGardees() });
}

/**
 * « C'est fait » touché sur un pas : gardé, une fois. Sans premiers pas proposés (personne d'avant
 * P12/S14, qui les ouvre depuis Mon parcours), l'état s'écrit rangé : la carte n'apparaît pas pour
 * autant sur Aujourd'hui.
 */
export function cocherPas(objectif: Objectif, cible: CiblePas): void {
  const cle = cleFait(objectif, cible);
  const etat = lirePremiersPas();
  const touches = etat?.touches ?? [];
  if (touches.includes(cle)) return;
  ecrire({ objectif: etat?.objectif ?? objectif, range: etat?.range ?? true, touches: [...touches, cle] });
}

/** Les outils vers lesquels mènent les premiers pas. */
const OUTILS_DES_PAS: readonly string[] = [
  ...new Set(Object.values(PREMIERS_PAS).flatMap(({ pas }) => pas.flatMap((p) => (p.cible.type === 'outil' ? [p.cible.id] : [])))),
];

/**
 * Ceux où quelque chose est enregistré : chaque outil garde une liste de textes sous `etp.tabac.<id>`
 * (`situations/usePatientStore.ts`), écrite seulement par un geste, et vide quand tout est décoché. Le
 * plan de secours n'enregistre rien : seul « J'ai terminé » le fait.
 */
function lireOutilsRemplis(): string[] {
  return OUTILS_DES_PAS.filter((id) => {
    const liste = readJSON<unknown>(`etp.tabac.${id}`, null);
    return Array.isArray(liste) && liste.some((x) => typeof x === 'string' && x.trim() !== '');
  });
}

/**
 * Ce que l'appareil sait des pas faits, lu une fois (au montage de la carte ou de l'écran) : la date
 * prévue (passée par l'écran, qui a l'objectif), et le reste relu ici. Lecture tolérante : chaque
 * lecteur rend un état vide plutôt que de lever.
 */
export function lireSourcesPas(objectif: Pick<EtatObjectif, 'datePrevue'>): SourcesPasFaits {
  const craintes = lireCraintes();
  return {
    datePrevue: objectif.datePrevue,
    outilsTermines: lireProgression().outils,
    outilsRemplis: lireOutilsRemplis(),
    raisons: lireMotivations().raisons.length,
    craintes: craintes.cochees.length + craintes.libres.length,
    dossiersLus: Object.keys(lireDossiers().lus),
    touches: lirePremiersPas()?.touches ?? [],
  };
}

/** La carte « Pour bien commencer » est-elle sur Aujourd'hui ? Seulement pour l'objectif en cours, non rangée. */
export function carteAMontrer(etat: EtatPremiersPas | null, objectif: Objectif | null): boolean {
  return etat !== null && objectif !== null && etat.objectif === objectif && !etat.range;
}

/** Accès React : suit les écritures d'un autre écran monté, et l'effacement ou la restauration. */
export function usePremiersPas(): EtatPremiersPas | null {
  const [etat, setEtat] = useState<EtatPremiersPas | null>(lirePremiersPas);
  useEffect(() => {
    abonnes.add(setEtat);
    const desabonner = surChangementDonnees(() => {
      enMemoire = undefined;
      setEtat(lirePremiersPasStockes());
    });
    return () => {
      abonnes.delete(setEtat);
      desabonner();
    };
  }, []);
  return etat;
}

/** Pour les tests : oublie la mémoire de séance. */
export function oublierMemoirePremiersPas(): void {
  enMemoire = undefined;
}

// ---------------------------------------------------------------------------------------
// Les bulles vues (P22/S10)
// ---------------------------------------------------------------------------------------

/** Les bulles vues, gardées en mémoire après une écriture refusée ; `undefined` = le disque fait foi. */
let bullesEnMemoire: readonly EspaceBulle[] | undefined;
// Effacement ou restauration : le disque fait foi de nouveau.
surChangementDonnees(() => {
  bullesEnMemoire = undefined;
});

function ecrireBullesVues(vues: readonly EspaceBulle[]): void {
  try {
    ecrireBrut(CLE_BULLES, JSON.stringify(vues));
    bullesEnMemoire = undefined;
  } catch {
    // Stockage indisponible : fermée, la bulle l'est pour la séance ; elle revient à l'ouverture suivante.
    bullesEnMemoire = vues;
  }
}

/** Fin de la présentation : les bulles sont à montrer, sauf celles déjà fermées sur cet appareil. */
function ouvrirBulles(): void {
  try {
    if (lireBrut(CLE_BULLES) !== null) return;
  } catch {
    // Illisible : `ecrireBullesVues` retombe sur la mémoire.
  }
  ecrireBullesVues([]);
}

/** Les bulles déjà vues. Clé absente ou illisible : ouverture faite avant les bulles, toutes vues. */
export function lireBullesVues(): readonly EspaceBulle[] {
  if (bullesEnMemoire !== undefined) return bullesEnMemoire;
  try {
    const brut = lireBrut(CLE_BULLES);
    return (brut === null ? null : bullesVuesDe(JSON.parse(brut))) ?? ESPACES_BULLES;
  } catch {
    return ESPACES_BULLES;
  }
}

/** « Compris » : la bulle de cet espace ne revient plus. Rend les bulles vues, à jour. */
export function fermerBulle(espace: EspaceBulle): readonly EspaceBulle[] {
  const vues = marquerVue(lireBullesVues(), espace);
  ecrireBullesVues(vues);
  return vues;
}
