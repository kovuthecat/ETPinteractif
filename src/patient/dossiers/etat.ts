/**
 * Ce que l'app retient d'un dossier : « dossier lu », rien d'autre (plan P11, S10 ;
 * `docs/patient/L4-apprendre.md`, « Forme arrêtée » §5, branche retenue sur maquette).
 *
 * Une seule clé, `etp.patient.dossiers`, de forme `{ "lus": { "<idDossier>": "AAAA-MM-JJ" } }` :
 * pour chaque dossier lu, le jour local de sa **première** lecture. Le relire ne change pas la date.
 * « Lu » = la personne est arrivée au dernier écran du dossier, quiz fait ou non.
 *
 * **Aucune réponse de quiz n'est gardée**, ni état de quiz, ni écran en cours ; ni point, ni geste,
 * ni victoire (`src/patient/progression/` ne change pas). Un dossier lu le reste : l'app ne remet
 * jamais « non lu » d'elle-même ; seules une restauration et « Tout effacer » changent la liste.
 *
 * Sous le préfixe `etp.`, la clé part dans « Mes données », est remplacée par une restauration et
 * effacée par « Tout effacer » (`donnees.ts`, `storage.ts`) sans rien leur ajouter. Clé neuve, absente
 * = aucun dossier lu : aucune migration. Persistance locale (invariant n° 1 du CLAUDE.md, bundle
 * patient), jamais de réseau. Stockage indisponible : l'app marche, rien n'est retenu.
 *
 * Les fonctions de geste sont pures et rendent l'état reçu (même référence) quand elles ne changent rien.
 */
import { DOSSIERS } from '../../content/tabac/dossiers';
import { ecrireBrut, readJSON } from '../lib/storage';
import { estJour, type Jour } from '../objectif/objectif';
import type { ResultatEcriture } from '../progression/gestes';

export const CLE_DOSSIERS = 'etp.patient.dossiers';

export interface EtatDossiers {
  /** Dossiers lus : identifiant → jour local de la première lecture. */
  lus: Record<string, Jour>;
}

export function etatDossiersVide(): EtatDossiers {
  return { lus: {} };
}

/** Identifiants des dossiers que l'app connaît (le registre `DOSSIERS`). */
export function idsDossiersConnus(): string[] {
  return DOSSIERS.map((d) => d.id);
}

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

/**
 * Lecture défensive : forme inattendue → état vide ; un identifiant inconnu, une date invalide ou
 * une valeur qui n'est pas une chaîne sont ignorés un à un, sans emporter les autres. `ids` : les
 * dossiers connus (le registre par défaut ; injectable pour les tests).
 */
export function normaliserDossiers(brut: unknown, ids: readonly string[] = idsDossiersConnus()): EtatDossiers {
  if (!estObjet(brut) || !estObjet(brut.lus)) return etatDossiersVide();
  const lus: Record<string, Jour> = {};
  for (const id of ids) {
    // Object.hasOwn : « toString » ou « __proto__ » ne passent pas pour un identifiant.
    if (!Object.hasOwn(brut.lus, id)) continue;
    const jour = brut.lus[id];
    if (estJour(jour)) lus[id] = jour;
  }
  return { lus };
}

/** Relit le disque ; stockage indisponible, absent ou abîmé → état vide (ou partiel). */
export function lireDossiers(ids: readonly string[] = idsDossiersConnus()): EtatDossiers {
  return normaliserDossiers(readJSON<unknown>(CLE_DOSSIERS, null), ids);
}

/** Écrit l'état ; `{ ok: false }` si le stockage est indisponible ou plein (rien n'est retenu, l'app continue). */
export function ecrireDossiers(etat: EtatDossiers): ResultatEcriture {
  try {
    ecrireBrut(CLE_DOSSIERS, JSON.stringify(etat));
    return { ok: true };
  } catch {
    return { ok: false, motif: 'stockage' };
  }
}

/** Le dossier est marqué « Lu ». */
export function estLu(etat: EtatDossiers, id: string): boolean {
  return Object.hasOwn(etat.lus, id);
}

/**
 * Marque un dossier lu au jour `jour` (AAAA-MM-JJ local). Sans effet — l'état est rendu à
 * l'identique, la date d'origine reste — si le dossier est déjà lu, inconnu, ou si le jour est invalide.
 */
export function marquerLu(
  etat: EtatDossiers,
  id: string,
  jour: Jour,
  ids: readonly string[] = idsDossiersConnus(),
): EtatDossiers {
  if (!ids.includes(id) || !estJour(jour) || estLu(etat, id)) return etat;
  return { lus: { ...etat.lus, [id]: jour } };
}
