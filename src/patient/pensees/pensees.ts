/**
 * Données de « Mes pensées-pièges » (app patient) : les pensées cochées, celles que la personne a
 * écrites, et sa réponse à chacune. Gardées sur l'appareil (`localStorage`), jamais de réseau.
 *
 * - Une clé, `etp.patient.pensees`. Sous le préfixe `etp.`, elle part d'office dans la sauvegarde et
 *   dans « Tout effacer » (`lib/donnees.ts`, `lib/storage.ts`) sans rien leur ajouter.
 * - Lecture tolérante : forme abîmée → vide ; un champ abîmé n'emporte pas les autres.
 * - La réponse est gardée PAR SON TEXTE (une chaîne par pensée), jamais par un identifiant de réponse :
 *   la réponse réservée à « je diminue » (« Est-ce celle que j'avais prévue ? ») survit ainsi à un
 *   changement d'objectif, et une réponse écrite par la personne se garde comme une réponse proposée.
 * - Décocher une pensée GARDE sa réponse (même règle que les craintes) : recocher la retrouve. Retirer
 *   une pensée écrite par la personne retire aussi sa réponse : la pensée n'existe plus.
 * - Pas de limite au nombre de pensées cochées (choix de Thibault sur la maquette, 2026-12-19) : seule la
 *   consigne de l'introduction dit « deux ou trois au plus ».
 * - `cartes` est la seule source du récapitulatif, de « Mes réponses » et de la pastille de l'envie.
 * - Fonctions de transition pures `(état, …) → état` ; lecture et écriture en bas de fichier.
 */
import { readJSON, writeJSON } from '../lib/storage';
import { trouverPensee } from './contenu';

export const CLE_PENSEES = 'etp.patient.pensees';

/** Longueurs maximales des champs de saisie (reprises par l'écran). */
export const MAX_PENSEE_LIBRE = 120;
export const MAX_REPONSE = 400;

export interface Pensees {
  /** Identifiants des pensées de la liste cochées, dans l'ordre où elles l'ont été. */
  cochees: string[];
  /** Pensées écrites par la personne, telles quelles. */
  libres: string[];
  /**
   * La réponse, par pensée : l'identifiant d'une pensée de la liste, ou `cleLibre(texte)` pour une
   * pensée écrite. Le texte de la réponse tel que la personne l'a choisi ou écrit ; vide, elle n'est pas
   * gardée.
   */
  reponses: Record<string, string>;
}

export const PENSEES_VIDES: Pensees = { cochees: [], libres: [], reponses: {} };

/** Une carte du récapitulatif : la pensée, puis la réponse (la carte finit sur la réponse). */
export interface Carte {
  pensee: string;
  reponse: string;
}

/** Clé de la réponse d'une pensée écrite par la personne (jamais égale à un identifiant de la liste). */
export function cleLibre(texte: string): string {
  return `libre:${texte}`;
}

function listeDeTextes(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((x): x is string => typeof x === 'string' && x.trim() !== ''))];
}

/** Lecture défensive : toute forme inattendue donne « vide » ; les champs valides sont gardés. */
export function normaliserPensees(brut: unknown): Pensees {
  if (!brut || typeof brut !== 'object' || Array.isArray(brut)) return { cochees: [], libres: [], reponses: {} };
  const o = brut as Record<string, unknown>;
  const reponses: Record<string, string> = {};
  if (o.reponses && typeof o.reponses === 'object' && !Array.isArray(o.reponses)) {
    for (const [cle, valeur] of Object.entries(o.reponses as Record<string, unknown>)) {
      if (typeof valeur === 'string' && valeur !== '') reponses[cle] = valeur;
    }
  }
  return {
    cochees: listeDeTextes(o.cochees),
    libres: listeDeTextes(o.libres).map((t) => t.trim()),
    reponses,
  };
}

/** Coche ou décoche une pensée de la liste. Décocher garde sa réponse. */
export function basculerPensee(p: Pensees, id: string): Pensees {
  return {
    ...p,
    cochees: p.cochees.includes(id) ? p.cochees.filter((x) => x !== id) : [...p.cochees, id],
  };
}

/** Ajoute une pensée écrite (espaces de bord retirés) ; vide ou déjà présente → inchangé. */
export function ajouterPenseeLibre(p: Pensees, texte: string): Pensees {
  const t = texte.trim();
  if (t === '' || p.libres.includes(t)) return p;
  return { ...p, libres: [...p.libres, t] };
}

/** Retire une pensée écrite, et sa réponse. */
export function retirerPenseeLibre(p: Pensees, texte: string): Pensees {
  const { [cleLibre(texte)]: _retiree, ...reponses } = p.reponses;
  return { ...p, libres: p.libres.filter((x) => x !== texte), reponses };
}

/** Écrit la réponse d'une pensée, caractère après caractère ; `''` la retire. */
export function changerReponse(p: Pensees, cle: string, texte: string): Pensees {
  if (texte === '') {
    const { [cle]: _retiree, ...reponses } = p.reponses;
    return { ...p, reponses };
  }
  return { ...p, reponses: { ...p.reponses, [cle]: texte } };
}

export function reponseDe(p: Pensees, cle: string): string {
  return p.reponses[cle] ?? '';
}

/**
 * Les pensées que la personne a choisies, dans l'ordre : celles de la liste dans l'ordre où elles ont été
 * cochées (un identifiant que la liste ne connaît plus est écarté), puis celles qu'elle a écrites.
 */
export function choisies(p: Pensees): { cle: string; texte: string; libre: boolean }[] {
  return [
    ...p.cochees.flatMap((id) => {
      const pensee = trouverPensee(id);
      return pensee ? [{ cle: id, texte: pensee.texte, libre: false }] : [];
    }),
    ...p.libres.map((texte) => ({ cle: cleLibre(texte), texte, libre: true })),
  ];
}

/**
 * Les cartes : seules les pensées choisies qui ont une réponse non vide, dans l'ordre du choix. Une
 * pensée cochée sans réponse n'y figure jamais (« finir sur la réponse, jamais sur la pensée »). Source
 * unique du récapitulatif, de « Mes réponses » et de la pastille du mode envie.
 */
export function cartes(p: Pensees): Carte[] {
  return choisies(p).flatMap(({ cle, texte }) => {
    const reponse = reponseDe(p, cle).trim();
    return reponse === '' ? [] : [{ pensee: texte, reponse }];
  });
}

export function lirePensees(): Pensees {
  return normaliserPensees(readJSON<unknown>(CLE_PENSEES, null));
}

export function ecrirePensees(p: Pensees): void {
  writeJSON(CLE_PENSEES, p);
}

/**
 * Reçoit une pensée de l'extérieur de l'outil (la fenêtre du mode envie, le champ du carnet) : elle est
 * ajoutée aux pensées écrites par la personne, sans réponse, avec le dédoublonnage de `ajouterPenseeLibre`
 * (vide ou déjà présente → rien n'est écrit). Une seule porte d'écriture dans la clé, pour ces deux entrées.
 * Le texte est coupé à `MAX_PENSEE_LIBRE` par sécurité : l'écran le limite déjà. Si le stockage refuse
 * l'écriture, rien de plus que dans l'outil (`writeJSON` avale l'erreur).
 */
export function noterPensee(texte: string): void {
  const avant = lirePensees();
  const apres = ajouterPenseeLibre(avant, texte.trim().slice(0, MAX_PENSEE_LIBRE));
  if (apres !== avant) ecrirePensees(apres);
}

/**
 * Les pensées choisies qui n'ont pas de réponse non vide, dans l'ordre de `choisies` : le repère « à préparer »
 * en tête du récapitulatif. Une pensée cochée de la liste compte comme une pensée écrite : l'app ne sait pas
 * d'où vient une pensée.
 */
export function aPreparer(p: Pensees): { cle: string; texte: string; libre: boolean }[] {
  return choisies(p).filter(({ cle }) => reponseDe(p, cle).trim() === '');
}

/** Vrai si au moins une réponse est gardée sur l'appareil : la pastille « Mes réponses » (S2) en dépend. */
export function aUneReponseGardee(): boolean {
  return cartes(lirePensees()).length > 0;
}
