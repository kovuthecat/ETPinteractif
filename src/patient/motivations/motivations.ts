/**
 * Données de « Mes motivations » (app patient) : raisons d'arrêter, importance et confiance
 * (0 à 10) et la réponse libre aux relances. Gardées sur l'appareil (`localStorage`), jamais
 * de réseau. Contenu des relances repris mot pour mot du module 7 de la consultation.
 *
 * P17/S5 : la clé s'enrichit de deux champs facultatifs, sans être renommée ni vidée, sans
 * migration (`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`,
 * « Données ») — les raisons mises en avant (`essentielles`) et ce que la personne en a écrit avec
 * ses mots (`precisions`). `raisons` garde sa forme et son sens : ses lecteurs (envie, situations,
 * indicateurs, compagnon) ne changent pas.
 */
import { readJSON, writeJSON } from '../lib/storage';

export const CLE_MOTIVATIONS = 'etp.patient.motivations';

/** Raisons mises en avant au plus (choix de Thibault sur maquette, P17 vague 3 : « une, deux ou trois »). */
export const MAX_ESSENTIELLES = 3;

export interface Motivations {
  /** Raisons retenues : graines cochées et raisons libres, dans l'ordre. */
  raisons: string[];
  /**
   * Raisons mises en avant (« Le plus important »), dans l'ordre où elles ont été choisies :
   * toujours un sous-ensemble de `raisons`, `MAX_ESSENTIELLES` au plus. Absent dans l'ancienne forme.
   */
  essentielles?: string[];
  /**
   * Ce que la personne a écrit d'une raison (« Avec vos mots »), indexé par le texte de la raison.
   * Une précision survit au décochage de sa raison (invisible, elle revient au recochage) et part
   * avec « Tout effacer » (même clé). Absent dans l'ancienne forme.
   */
  precisions?: Record<string, string>;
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

function estObjet(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

/** Essentielles valides : des chaînes de `raisons`, sans doublon, `MAX_ESSENTIELLES` au plus. */
function filtrerEssentielles(brut: readonly unknown[], raisons: readonly string[]): string[] {
  const vues: string[] = [];
  for (const r of brut) {
    if (typeof r === 'string' && raisons.includes(r) && !vues.includes(r)) vues.push(r);
  }
  return vues.slice(0, MAX_ESSENTIELLES);
}

/** Précisions valides : valeurs textuelles non vides ; la clé n'a pas à être une raison cochée. */
function filtrerPrecisions(brut: Record<string, unknown>): Record<string, string> {
  const sortie: Record<string, string> = {};
  for (const [raison, valeur] of Object.entries(brut)) {
    if (raison.trim() !== '' && typeof valeur === 'string' && valeur.trim() !== '') sortie[raison] = valeur;
  }
  return sortie;
}

/**
 * Lecture défensive : toute forme inattendue donne « vide » ; les champs valides sont gardés.
 * L'ancienne forme (sans `essentielles` ni `precisions`) est rendue à l'identique : les deux champs
 * neufs n'y apparaissent pas, et se lisent vides (`essentiellesDe`, `precisionDe`).
 */
export function normaliserMotivations(brut: unknown): Motivations {
  if (!estObjet(brut)) return { ...MOTIVATIONS_VIDES, raisons: [] };
  const o = brut;
  const raisons = Array.isArray(o.raisons)
    ? o.raisons.filter((r): r is string => typeof r === 'string' && r.trim() !== '')
    : [];
  return {
    raisons,
    ...(Array.isArray(o.essentielles) ? { essentielles: filtrerEssentielles(o.essentielles, raisons) } : {}),
    ...(estObjet(o.precisions) ? { precisions: filtrerPrecisions(o.precisions) } : {}),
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

// ---------------------------------------------------------------------------------------
// Lecture des champs neufs
// ---------------------------------------------------------------------------------------

/** Raisons mises en avant, dans leur ordre ; jamais une raison qui n'est pas cochée. */
export function essentiellesDe(m: Motivations): string[] {
  return filtrerEssentielles(m.essentielles ?? [], m.raisons);
}

/** Ce que la personne a écrit d'une raison ; chaîne vide s'il n'y a rien. */
export function precisionDe(m: Motivations, raison: string): string {
  // `Object.hasOwn` : une raison libre nommée « constructor » ne doit pas lire une fonction héritée.
  const p = m.precisions && Object.hasOwn(m.precisions, raison) ? m.precisions[raison] : undefined;
  return typeof p === 'string' ? p : '';
}

/** Une raison dans les mots de la personne : sa précision si elle en a écrit une, sinon la raison telle quelle. */
export function motsDe(m: Motivations, raison: string): string {
  const p = precisionDe(m, raison);
  return p.trim() !== '' ? p : raison;
}

// ---------------------------------------------------------------------------------------
// Opérations pures (P17/S5, choix de Thibault du 2026-12-15)
// ---------------------------------------------------------------------------------------

/**
 * Coche une raison (graine, suggestion ou raison libre). Une précision déjà écrite pour ce texte
 * revient avec elle ; la raison ne redevient pas essentielle d'elle-même.
 */
export function cocher(m: Motivations, raison: string): Motivations {
  const r = raison.trim();
  if (r === '' || m.raisons.includes(r)) return m;
  return { ...m, raisons: [...m.raisons, r] };
}

/**
 * Décoche une raison : elle quitte `raisons` et `essentielles` ; sa précision reste stockée,
 * invisible, et reviendra si la raison est recochée.
 */
export function decocher(m: Motivations, raison: string): Motivations {
  if (!m.raisons.includes(raison)) return m;
  const suivant: Motivations = { ...m, raisons: m.raisons.filter((r) => r !== raison) };
  if (m.essentielles) suivant.essentielles = m.essentielles.filter((r) => r !== raison);
  return suivant;
}

/** `true` si la raison peut être mise en avant maintenant (cochée, pas déjà en avant, place libre). */
export function peutMettreEnAvant(m: Motivations, raison: string): boolean {
  const ess = essentiellesDe(m);
  return m.raisons.includes(raison) && !ess.includes(raison) && ess.length < MAX_ESSENTIELLES;
}

/** Met une raison en avant ; sans effet si elle n'est pas cochée, l'est déjà, ou si la place est prise. */
export function mettreEnAvant(m: Motivations, raison: string): Motivations {
  if (!peutMettreEnAvant(m, raison)) return m;
  return { ...m, essentielles: [...essentiellesDe(m), raison] };
}

/** Retire une raison de l'essentiel ; elle reste cochée, sur la carte, dessous. */
export function retirerDeLEssentiel(m: Motivations, raison: string): Motivations {
  if (!(m.essentielles ?? []).includes(raison)) return m;
  return { ...m, essentielles: essentiellesDe(m).filter((r) => r !== raison) };
}

/**
 * Écrit la précision d'une raison, telle que tapée (écriture à chaque saisie) ; un champ vidé
 * (ou fait d'espaces) retire la précision.
 */
export function preciser(m: Motivations, raison: string, precision: string): Motivations {
  const precisions = { ...(m.precisions ?? {}) };
  if (precision.trim() === '') {
    // `Object.hasOwn`, non `in` : « constructor » ou « toString » ne sont pas des précisions écrites.
    if (!Object.hasOwn(precisions, raison)) return m;
    delete precisions[raison];
  } else {
    if (precisions[raison] === precision) return m;
    precisions[raison] = precision;
  }
  return { ...m, precisions };
}

/**
 * Change le texte d'une raison cochée (une suggestion retouchée avant d'être gardée) : même place
 * dans `raisons`, même place dans `essentielles`, sa précision la suit. Sans effet si l'ancienne
 * n'est pas cochée, si la nouvelle est vide ou déjà cochée.
 */
export function renommer(m: Motivations, ancienne: string, nouvelle: string): Motivations {
  const n = nouvelle.trim();
  if (n === '' || n === ancienne || !m.raisons.includes(ancienne) || m.raisons.includes(n)) return m;
  const suivant: Motivations = { ...m, raisons: m.raisons.map((r) => (r === ancienne ? n : r)) };
  if (m.essentielles) suivant.essentielles = m.essentielles.map((r) => (r === ancienne ? n : r));
  if (m.precisions && Object.hasOwn(m.precisions, ancienne)) {
    const precisions = { ...m.precisions };
    if (!Object.hasOwn(precisions, n)) precisions[n] = precisions[ancienne];
    delete precisions[ancienne];
    suivant.precisions = precisions;
  }
  return suivant;
}

/**
 * Ce que montre la carte « Mes raisons » : les raisons mises en avant en tête, les autres dessous.
 * Sans raison mise en avant, toutes sont en tête, à égalité (rien n'est classé à la place de la
 * personne). Chaque raison est écrite dans ses mots (`motsDe`).
 */
export function raisonsDeLaCarte(m: Motivations): { enTete: string[]; autres: string[] } {
  const ess = essentiellesDe(m);
  if (ess.length === 0) return { enTete: m.raisons.map((r) => motsDe(m, r)), autres: [] };
  return {
    enTete: ess.map((r) => motsDe(m, r)),
    autres: m.raisons.filter((r) => !ess.includes(r)).map((r) => motsDe(m, r)),
  };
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
