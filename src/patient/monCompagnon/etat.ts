/**
 * Mémoire du compagnon (app patient) : quel compagnon est choisi, quels détails ont été choisis
 * pour CHAQUE compagnon, si la personne a dit « Plus tard », et pour quels compagnons le message
 * « plus de détail à choisir » a déjà été dit. Rien d'autre : le niveau n'est jamais stocké ici
 * (il se calcule depuis les points, `progression/points.ts`).
 *
 * Une seule clé, `etp.patient.compagnon` : sous le préfixe `etp.`, elle est exportée, restaurée et
 * effacée par `donnees.ts` / `storage.ts` sans rien leur ajouter. Persistance locale (invariant
 * n° 1 du CLAUDE.md, bundle patient), jamais de réseau. Même modèle que `progression/gestes.ts`.
 *
 * Les gestes sont purs : `(état, …) → nouvel état`, et rendent l'état reçu (même référence)
 * quand ils ne changent rien.
 */
import { ecrireBrut, readJSON } from '../lib/storage';
import type { ResultatEcriture } from '../progression/gestes';
import { IDS_COMPAGNONS, estIdCompagnon, estNumeroDetail, type IdCompagnon } from './catalogue';
import { detailsProposes } from './regles';

export const CLE_COMPAGNON = 'etp.patient.compagnon';

export interface EtatCompagnon {
  /** Compagnon choisi, `null` tant que la personne n'a pas choisi. */
  choisi: IdCompagnon | null;
  /** « Plus tard » : la carte de choix n'est plus proposée sur Aujourd'hui. */
  plusTard: boolean;
  /** Détails choisis (numéros 1 à 8) pour chaque compagnon, dans l'ordre de choix, sans doublon. */
  details: Partial<Record<IdCompagnon, number[]>>;
  /** Compagnons pour lesquels le message « plus de détail à choisir » a été dit. */
  epuisementDit: IdCompagnon[];
}

export function etatCompagnonVide(): EtatCompagnon {
  return { choisi: null, plusTard: false, details: {}, epuisementDit: [] };
}

// ---------------------------------------------------------------------------------------
// Lecture tolérante
// ---------------------------------------------------------------------------------------

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function lireDetails(v: unknown): Partial<Record<IdCompagnon, number[]>> {
  const sortie: Partial<Record<IdCompagnon, number[]>> = {};
  if (!estObjet(v)) return sortie;
  for (const id of IDS_COMPAGNONS) {
    const liste = v[id];
    if (!Array.isArray(liste)) continue;
    const numeros = [...new Set(liste.filter(estNumeroDetail))];
    if (numeros.length > 0) sortie[id] = numeros;
  }
  return sortie;
}

function lireIds(v: unknown): IdCompagnon[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter(estIdCompagnon))];
}

/**
 * Lecture défensive : forme inattendue → état vide ; chaque champ valide est gardé, chaque champ
 * abîmé (id inconnu, numéro hors 1-8, doublon…) retombe sur sa valeur vide sans emporter les autres.
 */
export function normaliserCompagnon(brut: unknown): EtatCompagnon {
  if (!estObjet(brut)) return etatCompagnonVide();
  return {
    choisi: estIdCompagnon(brut.choisi) ? brut.choisi : null,
    plusTard: brut.plusTard === true,
    details: lireDetails(brut.details),
    epuisementDit: lireIds(brut.epuisementDit),
  };
}

/** Relit le disque ; stockage indisponible ou donnée abîmée → état vide (ou partiel). */
export function lireCompagnon(): EtatCompagnon {
  return normaliserCompagnon(readJSON<unknown>(CLE_COMPAGNON, null));
}

/** Écrans prévenus de chaque écriture (`useCompagnon.ts`), d'où qu'elle vienne. */
const ecouteurs = new Set<(etat: EtatCompagnon, resultat: ResultatEcriture) => void>();

/** S'abonne aux écritures du compagnon ; rend la désinscription. */
export function surEcritureCompagnon(rappel: (etat: EtatCompagnon, resultat: ResultatEcriture) => void): () => void {
  ecouteurs.add(rappel);
  return () => {
    ecouteurs.delete(rappel);
  };
}

/** Écrit l'état ; `{ ok: false }` si le stockage est indisponible ou plein (l'écran reste en mémoire). */
export function ecrireCompagnon(etat: EtatCompagnon): ResultatEcriture {
  let resultat: ResultatEcriture;
  try {
    ecrireBrut(CLE_COMPAGNON, JSON.stringify(etat));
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

/** Choisit (ou change de) compagnon et efface « Plus tard ». Les détails de chaque compagnon restent. */
export function choisirCompagnon(etat: EtatCompagnon, id: IdCompagnon): EtatCompagnon {
  if (!estIdCompagnon(id)) return etat;
  if (etat.choisi === id && !etat.plusTard) return etat;
  return { ...etat, choisi: id, plusTard: false };
}

/** « Plus tard » : la carte de choix n'est plus proposée ; le choix se range dans Mon parcours. */
export function reporterChoix(etat: EtatCompagnon): EtatCompagnon {
  return etat.plusTard ? etat : { ...etat, plusTard: true };
}

/**
 * Choisit un détail pour le compagnon `id`. Refusé (état rendu inchangé) si le numéro n'est pas
 * parmi ceux proposés à ce niveau pour ce compagnon (`detailsProposes`).
 */
export function choisirDetail(etat: EtatCompagnon, id: IdCompagnon, numero: number, niveau: number): EtatCompagnon {
  if (!estIdCompagnon(id) || !estNumeroDetail(numero)) return etat;
  const choisis = etat.details[id] ?? [];
  if (!detailsProposes(niveau, choisis).includes(numero)) return etat;
  return { ...etat, details: { ...etat.details, [id]: [...choisis, numero] } };
}

/** Note que le message « plus de détail à choisir » a été dit pour ce compagnon (une seule fois). */
export function marquerEpuisementDit(etat: EtatCompagnon, id: IdCompagnon): EtatCompagnon {
  if (!estIdCompagnon(id) || etat.epuisementDit.includes(id)) return etat;
  return { ...etat, epuisementDit: [...etat.epuisementDit, id] };
}
