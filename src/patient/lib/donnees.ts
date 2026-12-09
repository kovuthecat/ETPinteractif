/**
 * Magasin de données de l'app patient : version, migrations, profil, sauvegarde/restauration.
 *
 * Tout passe par `storage.ts` (une seule porte vers `localStorage`). Jamais de réseau.
 * Version 1 = l'état historique des clés `etp.*` : clé de version absente = version 1,
 * aucune donnée n'est réécrite au passage en v1.
 */
import {
  PREFIXE_DONNEES_PATIENT,
  ecrireBrut,
  lireBrut,
  listerClesDonnees,
  notifierChangementDonnees,
  readJSON,
  supprimerBrut,
} from './storage';

export const CLE_VERSION = 'etp.patient.version';
export const CLE_PROFIL = 'etp.patient.profil';
export const VERSION_COURANTE = 1;

/** Une migration fait passer les données de la version `i+1` à `i+2` (`i` = son indice). */
export type Migration = (
  lire: (cle: string) => string | null,
  ecrire: (cle: string, valeur: string) => void,
  supprimer: (cle: string) => void,
) => void;

/** Vide en L0 : le mécanisme existe et est testé avec une migration injectée. */
export const MIGRATIONS: Migration[] = [];

export type EtatDonnees =
  | { etat: 'ok'; version: number }
  | { etat: 'donnees-plus-recentes' }
  | { etat: 'indisponible' };

function versionStockee(): number {
  const brut = lireBrut(CLE_VERSION);
  if (brut === null) return 1;
  const n = Number(brut);
  return Number.isInteger(n) && n >= 1 ? n : 1;
}

/**
 * Lit la version (absente → 1), applique les migrations manquantes dans l'ordre, écrit la
 * version courante. Idempotente ; ne lève jamais. Version stockée supérieure à la courante :
 * ne touche à rien. `options` sert aux tests (migrations et version injectées).
 */
export function initialiserDonnees(
  options: { migrations?: Migration[]; versionCourante?: number } = {},
): EtatDonnees {
  const migrations = options.migrations ?? MIGRATIONS;
  const courante = options.versionCourante ?? VERSION_COURANTE;
  try {
    const version = versionStockee();
    if (version > courante) return { etat: 'donnees-plus-recentes' };
    for (let v = version; v < courante; v++) {
      migrations[v - 1](lireBrut, ecrireBrut, supprimerBrut);
    }
    if (lireBrut(CLE_VERSION) !== String(courante)) ecrireBrut(CLE_VERSION, String(courante));
    return { etat: 'ok', version: courante };
  } catch {
    return { etat: 'indisponible' };
  }
}

/** Profil du patient (L1 l'étendra). Aucun écran ne l'utilise en L0. */
export type Profil = { tests: Record<string, never> };

export function lireProfil(): Profil {
  return readJSON<Profil>(CLE_PROFIL, { tests: {} });
}

// ---------------------------------------------------------------------------------------
// Sauvegarde / restauration
// ---------------------------------------------------------------------------------------

export type Sauvegarde = {
  app: 'etp-patient';
  version: number;
  exporteLe: string;
  /** Toutes les clés `etp.*` sauf la clé de version ; valeurs brutes (chaînes stockées). */
  donnees: Record<string, string>;
};

export type ResultatImport =
  | { ok: true }
  | { ok: false; motif: 'format' | 'version-trop-recente' | 'stockage' };

/** Exporte toutes les données locales ; stockage indisponible → sauvegarde vide. */
export function exporterDonnees(): Sauvegarde {
  const donnees: Record<string, string> = {};
  let version = VERSION_COURANTE;
  try {
    version = versionStockee();
    for (const cle of listerClesDonnees()) {
      if (cle === CLE_VERSION) continue;
      const valeur = lireBrut(cle);
      if (valeur !== null) donnees[cle] = valeur;
    }
  } catch {
    // Stockage indisponible : on exporte ce qu'on a (rien).
  }
  return { app: 'etp-patient', version, exporteLe: new Date().toISOString(), donnees };
}

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function validerSauvegarde(brut: unknown): Sauvegarde | null {
  if (!estObjet(brut) || brut.app !== 'etp-patient') return null;
  const { version, donnees, exporteLe } = brut;
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) return null;
  if (!estObjet(donnees)) return null;
  for (const [cle, valeur] of Object.entries(donnees)) {
    if (!cle.startsWith(PREFIXE_DONNEES_PATIENT) || typeof valeur !== 'string') return null;
  }
  return {
    app: 'etp-patient',
    version,
    exporteLe: typeof exporteLe === 'string' ? exporteLe : '',
    donnees: donnees as Record<string, string>,
  };
}

/**
 * Restaure une sauvegarde par REMPLACEMENT (les clés `etp.*` absentes du fichier sont
 * supprimées). Tout ou rien : à la moindre erreur d'écriture, l'état d'avant est rétabli.
 */
export function importerDonnees(brut: unknown): ResultatImport {
  const sauvegarde = validerSauvegarde(brut);
  if (sauvegarde === null) return { ok: false, motif: 'format' };
  if (sauvegarde.version > VERSION_COURANTE) return { ok: false, motif: 'version-trop-recente' };

  const instantane: Record<string, string> = {};
  try {
    for (const cle of listerClesDonnees()) {
      const valeur = lireBrut(cle);
      if (valeur !== null) instantane[cle] = valeur;
    }
  } catch {
    return { ok: false, motif: 'stockage' };
  }

  try {
    for (const cle of Object.keys(instantane)) supprimerBrut(cle);
    for (const [cle, valeur] of Object.entries(sauvegarde.donnees)) ecrireBrut(cle, valeur);
    ecrireBrut(CLE_VERSION, String(sauvegarde.version));
  } catch {
    // Rétablit l'instantané : supprime ce qui a été écrit, réécrit l'ancien contenu.
    try {
      for (const cle of listerClesDonnees()) supprimerBrut(cle);
      for (const [cle, valeur] of Object.entries(instantane)) ecrireBrut(cle, valeur);
    } catch {
      // Restauration impossible : rien de plus à faire côté disque.
    }
    return { ok: false, motif: 'stockage' };
  }

  initialiserDonnees(); // migre si le fichier est plus ancien
  notifierChangementDonnees();
  return { ok: true };
}
