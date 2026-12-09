/**
 * Magasin des réponses aux tests (L1) : le SEUL module qui lit et écrit les réponses, les
 * passations et les questions passées. Garantit « une réponse par item, d'où qu'elle vienne ».
 *
 * Trois clés `localStorage`, toutes sous le préfixe `etp.` (donc couvertes telles quelles par
 * l'export, l'import et l'effacement de « Mes données ») :
 *  - `etp.patient.reponses`        : par item, la valeur brute et sa date ;
 *  - `etp.patient.passations`      : par test, la dernière passation en entier (date, valeurs, et pour
 *                                    le CDS la réponse à la question de conditions) ;
 *  - `etp.patient.questionsPassees`: par item, la date du dernier « passer ».
 *
 * Tout passe par `readJSON` / `writeJSON` de `storage.ts` : stockage indisponible → les lectures
 * rendent vide, les écritures n'échouent pas bruyamment. Jamais de réseau.
 *
 * Aucune restitution ici : pas de score, pas de recodage (voir `moteur.ts`).
 */
import { readJSON, stockageDisponible, writeJSON } from '../lib/storage';
import { itemsDuTest, trouverItem, type Item, type TestId, type Valeurs } from './banque';
import { itemsManquants, valeurValide } from './moteur';

export const CLE_REPONSES = 'etp.patient.reponses';
export const CLE_PASSATIONS = 'etp.patient.passations';
export const CLE_QUESTIONS_PASSEES = 'etp.patient.questionsPassees';

export interface Reponse {
  /** Réponse brute : nombre saisi, ou indice du choix. */
  valeur: number;
  /** Date ISO de l'enregistrement. */
  date: string;
}

export interface Passation {
  date: string;
  /** Réponses brutes de tous les items du test, passées d'un seul tenant. */
  valeurs: Record<string, number>;
  /** CDS seulement : réponse à la question de conditions de validité. */
  conditions?: boolean;
}

export interface EtatReponses {
  reponses: Record<string, Reponse>;
  passations: Partial<Record<TestId, Passation>>;
  /** Item → date ISO du dernier « passer ». */
  questionsPassees: Record<string, string>;
}

export const ETAT_VIDE: EtatReponses = { reponses: {}, passations: {}, questionsPassees: {} };

export type ResultatEcriture =
  | { ok: true; etat: EtatReponses }
  | { ok: false; motif: 'item-inconnu' | 'valeur-invalide' | 'incomplet'; manquants?: string[] };

// ---------------------------------------------------------------------------------------
// Lecture défensive
// ---------------------------------------------------------------------------------------

function estObjet(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

function estDate(x: unknown): x is string {
  return typeof x === 'string' && x.length > 0;
}

function lireReponses(brut: unknown): Record<string, Reponse> {
  const sortie: Record<string, Reponse> = {};
  if (!estObjet(brut)) return sortie;
  for (const [id, r] of Object.entries(brut)) {
    const item = trouverItem(id);
    if (item === undefined || !estObjet(r) || !valeurValide(item, r.valeur) || !estDate(r.date)) continue;
    sortie[id] = { valeur: r.valeur, date: r.date };
  }
  return sortie;
}

function lirePassations(brut: unknown): Partial<Record<TestId, Passation>> {
  const sortie: Partial<Record<TestId, Passation>> = {};
  if (!estObjet(brut)) return sortie;
  for (const test of ['cds', 'horn', 'qmat'] as const) {
    const p = brut[test];
    if (!estObjet(p) || !estDate(p.date) || !estObjet(p.valeurs)) continue;
    const valeurs: Record<string, number> = {};
    for (const item of itemsDuTest(test)) {
      const v = p.valeurs[item.id];
      if (valeurValide(item, v)) valeurs[item.id] = v;
    }
    // Une passation à qui il manque un item n'est pas une passation : on l'ignore (jamais de score partiel).
    if (itemsManquants(test, valeurs).length > 0) continue;
    sortie[test] = {
      date: p.date,
      valeurs,
      ...(typeof p.conditions === 'boolean' ? { conditions: p.conditions } : {}),
    };
  }
  return sortie;
}

function lireQuestionsPassees(brut: unknown): Record<string, string> {
  const sortie: Record<string, string> = {};
  if (!estObjet(brut)) return sortie;
  for (const [id, date] of Object.entries(brut)) {
    if (trouverItem(id) !== undefined && estDate(date)) sortie[id] = date;
  }
  return sortie;
}

/** Relit le disque. Forme inattendue → vide pour la partie concernée ; stockage indisponible → tout vide. */
export function lireEtat(): EtatReponses {
  return {
    reponses: lireReponses(readJSON<unknown>(CLE_REPONSES, null)),
    passations: lirePassations(readJSON<unknown>(CLE_PASSATIONS, null)),
    questionsPassees: lireQuestionsPassees(readJSON<unknown>(CLE_QUESTIONS_PASSEES, null)),
  };
}

function ecrireEtat(etat: EtatReponses): void {
  writeJSON(CLE_REPONSES, etat.reponses);
  writeJSON(CLE_PASSATIONS, etat.passations);
  writeJSON(CLE_QUESTIONS_PASSEES, etat.questionsPassees);
}

/** Réponses brutes par item, dans la forme que consomme le moteur. */
export function valeursDe(etat: EtatReponses): Valeurs {
  return Object.fromEntries(Object.entries(etat.reponses).map(([id, r]) => [id, r.valeur]));
}

// ---------------------------------------------------------------------------------------
// Écriture
// ---------------------------------------------------------------------------------------

/**
 * Point de départ d'une écriture : le disque (autre instance du hook, autre écran), ou, si le
 * stockage est indisponible, l'état en mémoire de l'appelant (l'outil reste utilisable).
 */
function base(repli: EtatReponses | undefined): EtatReponses {
  return stockageDisponible() ? lireEtat() : (repli ?? ETAT_VIDE);
}

function sansCle<T>(table: Record<string, T>, cles: readonly string[]): Record<string, T> {
  const copie = { ...table };
  for (const c of cles) delete copie[c];
  return copie;
}

/**
 * Enregistre la réponse à un item (une seconde réponse au même item remplace la première) et
 * retire l'item des questions passées. `repli` : état courant en mémoire, utilisé seulement si le
 * stockage est indisponible.
 */
export function enregistrerReponse(
  item: Item | string,
  valeur: number,
  repli?: EtatReponses,
): ResultatEcriture {
  const trouve = typeof item === 'string' ? trouverItem(item) : trouverItem(item.id);
  if (trouve === undefined) return { ok: false, motif: 'item-inconnu' };
  if (!valeurValide(trouve, valeur)) return { ok: false, motif: 'valeur-invalide' };
  const courant = base(repli);
  const etat: EtatReponses = {
    ...courant,
    reponses: { ...courant.reponses, [trouve.id]: { valeur, date: new Date().toISOString() } },
    questionsPassees: sansCle(courant.questionsPassees, [trouve.id]),
  };
  ecrireEtat(etat);
  return { ok: true, etat };
}

/**
 * Enregistre une passation EN ENTIER, ou rien : si un item du test manque (ou porte une réponse
 * inadmissible), refuse sans rien écrire. Sinon écrit la passation (qui remplace la précédente du
 * même test) et recopie chaque valeur dans les réponses. `conditions` : CDS seulement.
 */
export function enregistrerPassation(
  test: TestId,
  valeurs: Valeurs,
  conditions?: boolean,
  repli?: EtatReponses,
): ResultatEcriture {
  const manquants = itemsManquants(test, valeurs);
  if (manquants.length > 0) return { ok: false, motif: 'incomplet', manquants };

  const date = new Date().toISOString();
  const ids = itemsDuTest(test).map((i) => i.id);
  const valeursPassation = Object.fromEntries(ids.map((id) => [id, valeurs[id] as number]));
  const courant = base(repli);
  const etat: EtatReponses = {
    reponses: {
      ...courant.reponses,
      ...Object.fromEntries(ids.map((id) => [id, { valeur: valeursPassation[id], date }])),
    },
    passations: {
      ...courant.passations,
      [test]: {
        date,
        valeurs: valeursPassation,
        ...(test === 'cds' && conditions !== undefined ? { conditions } : {}),
      },
    },
    questionsPassees: sansCle(courant.questionsPassees, ids),
  };
  ecrireEtat(etat);
  return { ok: true, etat };
}

/** Marque une question comme « passée » (le patient ne veut pas y répondre maintenant). */
export function passerQuestion(item: Item | string, repli?: EtatReponses): ResultatEcriture {
  const trouve = typeof item === 'string' ? trouverItem(item) : trouverItem(item.id);
  if (trouve === undefined) return { ok: false, motif: 'item-inconnu' };
  const courant = base(repli);
  const etat: EtatReponses = {
    ...courant,
    questionsPassees: { ...courant.questionsPassees, [trouve.id]: new Date().toISOString() },
  };
  ecrireEtat(etat);
  return { ok: true, etat };
}
