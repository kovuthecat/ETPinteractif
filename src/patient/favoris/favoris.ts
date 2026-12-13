/**
 * Les outils en favoris de Mes outils (P12/S10 ; `docs/patient/BRIEF.md`, bloc « Favoris », planche 7).
 *
 * - Une seule clé, `etp.patient.favoris` : une liste d'identifiants d'outils (`OUTILS`), dans l'ordre
 *   où ils ont été marqués, le plus récent en dernier. Sous le préfixe `etp.`, elle est exportée,
 *   restaurée et effacée par `donnees.ts` / `storage.ts` sans rien leur ajouter. Jamais de réseau.
 * - Lecture tolérante : valeur absente ou abîmée → liste vide ; un identifiant qui n'est plus celui
 *   d'un outil est gardé sur le disque (une version plus récente peut le connaître) mais n'est jamais
 *   affiché (`favorisAffichables`), sans erreur.
 * - Marquer un favori n'est PAS un outil essayé : rien ici ne touche `progression/`.
 * - Doublon avec « Pour vous » (tranché le 2026-12-13) : « Pour vous » se calcule sans lire les
 *   favoris ; « Mes favoris » montre les favoris MOINS les outils que « Pour vous » propose à ce
 *   moment, dans l'ordre où ils ont été marqués.
 * - Écriture impossible (stockage indisponible ou plein) : la liste suit en mémoire pour la session
 *   (repli de l'invariant n° 1) ; le résultat de l'écriture le dit à l'appelant.
 * - Fonctions de transition PURES `(liste, …) → liste` ; le magasin en mémoire est en bas du fichier.
 */
import { OUTILS, type Outil } from '../../content/tabac/outils';
import { ecrireBrut, readJSON, surChangementDonnees } from '../lib/storage';
import type { ResultatEcriture } from '../progression/gestes';

export const CLE_FAVORIS = 'etp.patient.favoris';

/** Un identifiant est-il celui d'un outil qui existe ? */
export function outilExiste(id: string): boolean {
  return OUTILS.some((o) => o.id === id);
}

/** Lecture défensive : autre chose qu'une liste → vide ; seuls les textes non vides sont gardés, sans doublon. */
export function normaliserFavoris(brut: unknown): string[] {
  if (!Array.isArray(brut)) return [];
  return [...new Set(brut.filter((x): x is string => typeof x === 'string' && x !== ''))];
}

/** Relit le disque ; stockage indisponible ou donnée abîmée → liste vide. */
export function lireFavoris(): string[] {
  return normaliserFavoris(readJSON<unknown>(CLE_FAVORIS, null));
}

/** Écrit la liste ; `{ ok: false }` si le stockage est indisponible ou plein (l'écran reste en mémoire). */
export function ecrireFavoris(liste: readonly string[]): ResultatEcriture {
  try {
    ecrireBrut(CLE_FAVORIS, JSON.stringify(liste));
    return { ok: true };
  } catch {
    return { ok: false, motif: 'stockage' };
  }
}

// ---------------------------------------------------------------------------------------
// Transitions pures
// ---------------------------------------------------------------------------------------

/**
 * Marque ou démarque : un favori déjà dans la liste en sort ; sinon l'outil s'ajoute en dernier. Un
 * identifiant qui n'est pas celui d'un outil ne s'ajoute pas.
 */
export function basculerFavori(liste: readonly string[], id: string): string[] {
  if (liste.includes(id)) return liste.filter((x) => x !== id);
  return outilExiste(id) ? [...liste, id] : [...liste];
}

/** Démarque un outil (sans effet s'il n'est pas dans la liste). */
export function retirerFavori(liste: readonly string[], id: string): string[] {
  return liste.filter((x) => x !== id);
}

/**
 * Les favoris à montrer dans « Mes favoris » : les outils qui existent, dans l'ordre où ils ont été
 * marqués, moins ceux que « Pour vous » propose à ce moment (`idsPourVous`).
 */
export function favorisAffichables(liste: readonly string[], idsPourVous: readonly string[] = []): Outil[] {
  return liste.flatMap((id) => {
    if (idsPourVous.includes(id)) return [];
    const outil = OUTILS.find((o) => o.id === id);
    return outil === undefined ? [] : [outil];
  });
}

// ---------------------------------------------------------------------------------------
// Magasin en mémoire (partagé entre les écrans montés en même temps)
// ---------------------------------------------------------------------------------------

/** Liste gardée en mémoire après une écriture refusée ; `null` = le disque fait foi. */
let enMemoire: string[] | null = null;
type Abonne = (liste: string[]) => void;
const abonnes = new Set<Abonne>();

/** La liste du moment : la mémoire si une écriture a été refusée, sinon le disque. */
export function favorisCourants(): string[] {
  return enMemoire ?? lireFavoris();
}

/**
 * Applique une transformation pure à la liste du moment, l'écrit, prévient les écrans montés. Rend le
 * résultat de l'écriture (`{ ok: false }` : le favori vaut pour la session seulement).
 */
export function modifierFavoris(transformation: (liste: string[]) => string[]): ResultatEcriture {
  const courant = favorisCourants();
  const suivant = transformation(courant);
  const resultat = ecrireFavoris(suivant);
  enMemoire = resultat.ok ? null : suivant;
  abonnes.forEach((rappel) => rappel(suivant));
  return resultat;
}

/** Abonne un écran aux changements de la liste ; renvoie le désabonnement. */
export function surFavoris(rappel: Abonne): () => void {
  abonnes.add(rappel);
  return () => {
    abonnes.delete(rappel);
  };
}

// « Tout effacer » ou une restauration (« Mes données ») : la mémoire est oubliée, le disque fait foi.
surChangementDonnees(() => {
  enMemoire = null;
  const liste = lireFavoris();
  abonnes.forEach((rappel) => rappel(liste));
});
