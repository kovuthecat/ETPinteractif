/**
 * Données de « Je dépasse mes craintes » (app patient) : les craintes cochées, celles que la personne
 * a écrites, et sa ligne « ce que je ferai » par crainte. Gardées sur l'appareil (`localStorage`),
 * jamais de réseau.
 *
 * - Une clé, `etp.patient.craintes`. Sous le préfixe `etp.`, elle part d'office dans la sauvegarde et
 *   dans « Tout effacer » (`lib/donnees.ts`, `lib/storage.ts`) sans rien leur ajouter.
 * - Lecture tolérante : forme abîmée → vide ; un champ abîmé n'emporte pas les autres.
 * - Décocher une crainte GARDE sa ligne (même règle que « Mes motivations ») : recocher la retrouve.
 *   Retirer une crainte écrite par la personne retire aussi sa ligne : la crainte n'existe plus.
 * - Fonctions de transition pures `(état, …) → état` ; lecture et écriture en bas de fichier.
 */
import { readJSON, writeJSON } from '../lib/storage';

export const CLE_CRAINTES = 'etp.patient.craintes';

/** Longueurs maximales des champs de saisie (reprises par l'écran). */
export const MAX_CRAINTE_LIBRE = 120;
export const MAX_LIGNE = 400;

export interface Craintes {
  /** Identifiants des craintes de la liste cochées, dans l'ordre où elles l'ont été. */
  cochees: string[];
  /** Craintes écrites par la personne, telles quelles. */
  libres: string[];
  /**
   * La ligne « ce que je ferai », par crainte : l'identifiant d'une crainte de la liste, ou
   * `cleLibre(texte)` pour une crainte écrite. Une ligne vide n'est pas gardée.
   */
  lignes: Record<string, string>;
}

export const CRAINTES_VIDES: Craintes = { cochees: [], libres: [], lignes: {} };

/** Clé de la ligne d'une crainte écrite par la personne (jamais égale à un identifiant de la liste). */
export function cleLibre(texte: string): string {
  return `libre:${texte}`;
}

function listeDeTextes(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((x): x is string => typeof x === 'string' && x.trim() !== ''))];
}

/** Lecture défensive : toute forme inattendue donne « vide » ; les champs valides sont gardés. */
export function normaliserCraintes(brut: unknown): Craintes {
  if (!brut || typeof brut !== 'object' || Array.isArray(brut)) return { cochees: [], libres: [], lignes: {} };
  const o = brut as Record<string, unknown>;
  const lignes: Record<string, string> = {};
  if (o.lignes && typeof o.lignes === 'object' && !Array.isArray(o.lignes)) {
    for (const [cle, valeur] of Object.entries(o.lignes as Record<string, unknown>)) {
      if (typeof valeur === 'string' && valeur !== '') lignes[cle] = valeur;
    }
  }
  return {
    cochees: listeDeTextes(o.cochees),
    libres: listeDeTextes(o.libres).map((t) => t.trim()),
    lignes,
  };
}

/** Coche ou décoche une crainte de la liste. Décocher garde sa ligne. */
export function basculerCrainte(c: Craintes, id: string): Craintes {
  return {
    ...c,
    cochees: c.cochees.includes(id) ? c.cochees.filter((x) => x !== id) : [...c.cochees, id],
  };
}

/** Ajoute une crainte écrite (espaces de bord retirés) ; vide ou déjà présente → inchangé. */
export function ajouterCrainteLibre(c: Craintes, texte: string): Craintes {
  const t = texte.trim();
  if (t === '' || c.libres.includes(t)) return c;
  return { ...c, libres: [...c.libres, t] };
}

/** Retire une crainte écrite, et sa ligne. */
export function retirerCrainteLibre(c: Craintes, texte: string): Craintes {
  const { [cleLibre(texte)]: _retiree, ...lignes } = c.lignes;
  return { ...c, libres: c.libres.filter((x) => x !== texte), lignes };
}

/** Écrit la ligne d'une crainte, caractère après caractère ; `''` la retire. */
export function changerLigne(c: Craintes, cle: string, texte: string): Craintes {
  if (texte === '') {
    const { [cle]: _retiree, ...lignes } = c.lignes;
    return { ...c, lignes };
  }
  return { ...c, lignes: { ...c.lignes, [cle]: texte } };
}

export function ligneDe(c: Craintes, cle: string): string {
  return c.lignes[cle] ?? '';
}

export function lireCraintes(): Craintes {
  return normaliserCraintes(readJSON<unknown>(CLE_CRAINTES, null));
}

export function ecrireCraintes(c: Craintes): void {
  writeJSON(CLE_CRAINTES, c);
}
