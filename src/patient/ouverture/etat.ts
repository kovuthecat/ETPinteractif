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
 *    prochain pas » est proposée, s'il a été retiré d'Aujourd'hui (§C, §G.2), et — P18/S2 — les pas
 *    **touchés** depuis la carte (`touches`, clés `clePas`), seule source de « fait » des pas qui
 *    n'en ont pas d'autre. Aucune clé nouvelle : la même clé, donc sauvegardée et effacée avec le
 *    reste. Écrit à chaque **changement** d'objectif (`choisirObjectif`, `objectif/useObjectif.ts`),
 *    et à chaque pas touché (`toucherPas`).
 */
import { useEffect, useState } from 'react';
import { lireCraintes } from '../craintes/craintes';
import { lireDossiers } from '../dossiers/etat';
import { CLE_VERSION, type EtatDonnees } from '../lib/donnees';
import { ecrireBrut, lireBrut, listerClesDonnees, surChangementDonnees } from '../lib/storage';
import { lireMotivations } from '../motivations/motivations';
import { OBJECTIFS, type EtatObjectif, type Objectif } from '../objectif/objectif';
import { lireProgression } from '../progression/gestes';
import type { SourcesPasFaits } from './premiersPas';

// ---------------------------------------------------------------------------------------
// La présentation vue
// ---------------------------------------------------------------------------------------

export const CLE_PRESENTATION = 'etp.patient.presentation';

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
    return !listerClesDonnees().some((cle) => cle !== CLE_VERSION && cle !== CLE_PRESENTATION);
  } catch {
    return true;
  }
}

/** Écrit la marque, à la fin de la présentation. `false` si l'écriture a échoué (rien n'est affiché). */
export function marquerPresentationVue(): boolean {
  try {
    ecrireBrut(CLE_PRESENTATION, '1');
    return true;
  } catch {
    return false;
  }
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
  /** Les pas touchés depuis la carte (`clePas`), sans doublon ; absent tant qu'aucun ne l'est. */
  touches?: string[];
}

function estObjectif(x: unknown): x is Objectif {
  return typeof x === 'string' && (OBJECTIFS as readonly string[]).includes(x);
}

/** Les pas touchés, lus avec tolérance : des chaînes non vides, sans doublon ; rien → champ absent. */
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

/** Les pas déjà touchés : ils le restent d'un objectif à l'autre (un écran vu reste vu). */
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
 * Un pas touché depuis la carte (son écran va s'ouvrir) : sa clé est gardée, une fois. Sans
 * premiers pas proposés (personne d'avant P12/S14, qui les ouvre depuis Mon parcours), l'état
 * s'écrit rangé : la carte n'apparaît pas pour autant sur Aujourd'hui.
 */
export function toucherPas(cle: string, objectif: Objectif): void {
  const etat = lirePremiersPas();
  const touches = etat?.touches ?? [];
  if (cle === '' || touches.includes(cle)) return;
  ecrire({ objectif: etat?.objectif ?? objectif, range: etat?.range ?? true, touches: [...touches, cle] });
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
