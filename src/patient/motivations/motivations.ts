/**
 * Données de « Mes motivations » (app patient) : raisons d'arrêter, importance et confiance
 * (0 à 10) et la réponse libre aux relances. Gardées sur l'appareil (`localStorage`), jamais
 * de réseau. Contenu des relances repris mot pour mot du module 7 de la consultation.
 */
import { readJSON, writeJSON } from '../lib/storage';

export const CLE_MOTIVATIONS = 'etp.patient.motivations';

export interface Motivations {
  /** Raisons retenues : graines cochées et raisons libres, dans l'ordre. */
  raisons: string[];
  /** `undefined` tant que la personne n'a pas touché l'échelle (aucun réglage par défaut). */
  importance?: number;
  confiance?: number;
  noteImportance: string;
  noteConfiance: string;
}

export const MOTIVATIONS_VIDES: Motivations = {
  raisons: [],
  noteImportance: '',
  noteConfiance: '',
};

function echelle(v: unknown): number | undefined {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 10 ? v : undefined;
}

function texte(v: unknown): string {
  return typeof v === 'string' ? v : '';
}

/** Lecture défensive : toute forme inattendue donne « vide » ; les champs valides sont gardés. */
export function normaliserMotivations(brut: unknown): Motivations {
  if (!brut || typeof brut !== 'object' || Array.isArray(brut)) return { ...MOTIVATIONS_VIDES, raisons: [] };
  const o = brut as Record<string, unknown>;
  const raisons = Array.isArray(o.raisons)
    ? o.raisons.filter((r): r is string => typeof r === 'string' && r.trim() !== '')
    : [];
  return {
    raisons,
    importance: echelle(o.importance),
    confiance: echelle(o.confiance),
    noteImportance: texte(o.noteImportance),
    noteConfiance: texte(o.noteConfiance),
  };
}

export function lireMotivations(): Motivations {
  return normaliserMotivations(readJSON<unknown>(CLE_MOTIVATIONS, null));
}

export function ecrireMotivations(m: Motivations): void {
  writeJSON(CLE_MOTIVATIONS, m);
}

/**
 * Relances d'une valeur (module 7) : « Pourquoi pas n − 1 plutôt que n ? » sauf à 0,
 * « Qu'est-ce qui aiderait à passer à n + 1 ? » sauf à 10.
 */
export function relances(valeur: number): { bas?: string; haut?: string } {
  return {
    bas: valeur > 0 ? `Pourquoi pas ${valeur - 1} plutôt que ${valeur} ?` : undefined,
    haut: valeur < 10 ? `Qu'est-ce qui aiderait à passer à ${valeur + 1} ?` : undefined,
  };
}
