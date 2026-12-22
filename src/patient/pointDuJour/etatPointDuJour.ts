/**
 * Le point du jour (L3 « Tenir », `docs/patient/L3-tenir-ajouts.md` §O, réponses n° 7 et n° 15) :
 * deux questions facultatives (humeur, confiance), une fois par jour, sans historique.
 *
 * Ce que l'app GARDE :
 *  - sous `etp.patient.pointDuJour`, la réponse du JOUR seulement : jour, humeur, confiance, et un
 *    drapeau « passé » (« Pas aujourd'hui » : la ligne ne revient pas avant demain). Le lendemain,
 *    l'état est REMPLACÉ : la réponse de la veille n'existe plus nulle part ;
 *  - par `gestes.ts`, le compteur de points du jour répondus (un par jour au plus), sans date.
 *
 * Ce que l'app ne garde PAS, et qu'aucune fonction de ce module ne sait faire : une liste de jours,
 * un jour « manqué », une courbe, une moyenne, une série. « Passer » n'écrit aucun compteur.
 *
 * La clé est sous le préfixe `etp.` : elle est exportée, restaurée et effacée par `donnees.ts` /
 * `storage.ts` sans rien leur ajouter. Jamais de réseau. Les règles sont pures : la date du jour
 * leur est passée, jamais lue dedans.
 */
import { ecrireBrut, readJSON } from '../lib/storage';
import { ecrireProgression, lireProgression, repondrePointDuJour } from '../progression/gestes';

export const CLE_POINT_DU_JOUR = 'etp.patient.pointDuJour';

// ---------------------------------------------------------------------------------------
// Textes — recopiés de `L3-tenir-ajouts.md` §O (points 1 et 3), mot pour mot
// ---------------------------------------------------------------------------------------

export const TITRE = 'Le point du jour';
export const SOUS_TITRE = 'Deux questions, si vous voulez.';

export const QUESTION_HUMEUR = "Comment vous sentez-vous aujourd'hui ?";
export const HUMEURS = ['Très mal', 'Pas très bien', 'Comme ci, comme ça', 'Bien', 'Très bien'] as const;

export const QUESTION_CONFIANCE = "Aujourd'hui, vous sentez-vous capable de faire face à vos envies ?";
export const CONFIANCES = ['Pas du tout', 'Un peu', 'Moyennement', 'Assez', 'Tout à fait'] as const;

/** Indice de « Très mal » dans `HUMEURS` : la seule réponse qui déclenche la conduite d'aide. */
export const HUMEUR_TRES_MAL = 0;

export const ACCUSE = "C'est noté.";
// à revalider (Thibault) : « Pas aujourd'hui » est dans le doc (§O point 2) ; « Valider » est écrit hors du doc
export const PASSER = "Pas aujourd'hui";
export const VALIDER = 'Valider';

/**
 * Conduite devant « Très mal » : le même texte à chaque fois, sans évaluation de la personne. Les deux
 * premières phrases : décision du 2026-12-22, « Textes » 16 (à la place de la phrase du §O point 3).
 */
export const MESSAGE_TRES_MAL =
  "Les premières semaines, l'humeur peut être plus fragile : c'est un signe de manque, et il passe. Ensuite, les personnes qui ont arrêté se sentent en général moins anxieuses et moins tristes qu'avant. Si vous vous sentez très mal, ou depuis plusieurs jours, parlez-en à votre médecin.";

export interface NumeroAide {
  /** Ce qui s'affiche. */
  affichage: string;
  /** Cible du lien d'appel (`tel:`). */
  tel: string;
  /**
   * Vérifié sur une page officielle (`docs/evidence-tabac/2026-12-11-sources-officielles-numeros-aide.md`,
   * P7/S5). Un numéro non vérifié ne s'affiche pas : `lignesAide` l'omet et la phrase se recompose.
   */
  verifie: boolean;
}

export const NUMEROS_AIDE = {
  /** 3114.fr : gratuit, 24 h/24, 7 j/7. */
  suicide: { affichage: '3114', tel: 'tel:3114', verifie: true },
  /** service-public.gouv.fr (F33954, source de repli) : Samu, gratuit, 24 h/24. */
  samu: { affichage: '15', tel: 'tel:15', verifie: true },
  /** service-public.gouv.fr (F33954, source de repli) : numéro d'urgence, gratuit, 24 h/24. */
  urgences: { affichage: '112', tel: 'tel:112', verifie: true },
  /** tabac-info-service.fr : ligne de Tabac Info Service ; ni la nuit ni le dimanche. */
  tabacInfoService: { affichage: '39 89', tel: 'tel:3989', verifie: true },
} satisfies Record<string, NumeroAide>;

export type SegmentAide = string | NumeroAide;

/**
 * Les deux paragraphes d'aide sous le message, en segments (texte ou numéro). Un numéro dont
 * `verifie` est faux est omis, et la phrase se recompose sans lui ; sans aucun numéro vérifié pour
 * une phrase, la phrase n'existe pas.
 */
export function lignesAide(numeros: Record<keyof typeof NUMEROS_AIDE, NumeroAide> = NUMEROS_AIDE): SegmentAide[][] {
  const lignes: SegmentAide[][] = [];

  const crise: SegmentAide[] = [];
  if (numeros.suicide.verifie) {
    // « idées noires » partout (P18, décision du 2026-12-18, point 4), présentation comprise.
    crise.push('Si vous avez des idées noires : appelez le ', numeros.suicide, ', gratuit, jour et nuit.');
  }
  const danger = [numeros.samu, numeros.urgences].filter((n) => n.verifie);
  if (danger.length > 0) {
    if (crise.length > 0) crise.push(' ');
    crise.push('En cas de danger immédiat : le ');
    danger.forEach((n, i) => {
      if (i > 0) crise.push(' ou le ');
      crise.push(n);
    });
    crise.push('.');
  }
  if (crise.length > 0) lignes.push(crise);

  if (numeros.tabacInfoService.verifie) {
    lignes.push(['Pour parler de votre tabac : Tabac Info Service, ', numeros.tabacInfoService, '.']);
  }
  return lignes;
}

// ---------------------------------------------------------------------------------------
// État : la réponse du jour, et rien d'autre
// ---------------------------------------------------------------------------------------

export interface EtatPointDuJour {
  /** Jour (AAAA-MM-JJ, heure locale) de cette réponse ; `''` si aucune. */
  jour: string;
  /** Indice dans `HUMEURS`, ou `null` si la question est restée sans réponse. */
  humeur: number | null;
  /** Indice dans `CONFIANCES`, ou `null`. */
  confiance: number | null;
  /** « Pas aujourd'hui » : la ligne ne revient pas avant demain. */
  passe: boolean;
}

export function etatVide(): EtatPointDuJour {
  return { jour: '', humeur: null, confiance: null, passe: false };
}

function indice(v: unknown, nb: number): number | null {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < nb ? v : null;
}

/** Lecture défensive : forme inattendue → état vide ; un champ abîmé retombe sur `null`. */
export function normaliser(brut: unknown): EtatPointDuJour {
  if (typeof brut !== 'object' || brut === null || Array.isArray(brut)) return etatVide();
  const o = brut as Record<string, unknown>;
  if (typeof o.jour !== 'string' || o.jour === '') return etatVide();
  return {
    jour: o.jour,
    humeur: indice(o.humeur, HUMEURS.length),
    confiance: indice(o.confiance, CONFIANCES.length),
    passe: o.passe === true,
  };
}

export type ResultatEcriture = { ok: true } | { ok: false; motif: 'stockage' };

/** Relit le disque ; stockage indisponible ou donnée abîmée → état vide. */
export function lirePointDuJour(): EtatPointDuJour {
  return normaliser(readJSON<unknown>(CLE_POINT_DU_JOUR, null));
}

/** Écrit l'état ; `{ ok: false }` si le stockage est indisponible ou plein (l'écran reste en mémoire). */
export function ecrirePointDuJour(etat: EtatPointDuJour): ResultatEcriture {
  try {
    ecrireBrut(CLE_POINT_DU_JOUR, JSON.stringify(etat));
    return { ok: true };
  } catch {
    return { ok: false, motif: 'stockage' };
  }
}

// ---------------------------------------------------------------------------------------
// Règles pures
// ---------------------------------------------------------------------------------------

/** La personne a répondu à au moins une des deux questions, ce jour-là. */
export function aRepondu(etat: EtatPointDuJour, jour: string): boolean {
  return etat.jour === jour && (etat.humeur !== null || etat.confiance !== null);
}

/**
 * La ligne est due : rien n'a été fait aujourd'hui (ni réponse, ni « Pas aujourd'hui »). Le
 * lendemain, l'état d'hier a un autre jour : la ligne est neuve, sans allusion à la veille.
 */
export function estDu(etat: EtatPointDuJour, jour: string): boolean {
  return etat.jour !== jour;
}

/** La conduite d'aide : « Très mal » répondu AUJOURD'HUI (jamais les jours précédents). */
export function aideAffichee(etat: EtatPointDuJour, jour: string): boolean {
  return etat.jour === jour && etat.humeur === HUMEUR_TRES_MAL;
}

/**
 * Une réponse. `compte` : elle rapporte le point du jour, une seule fois par jour (une réponse
 * déjà donnée aujourd'hui ne recompte pas). Aucune réponse du tout → rien ne change.
 */
export function repondre(
  etat: EtatPointDuJour,
  jour: string,
  humeur: number | null,
  confiance: number | null,
): { etat: EtatPointDuJour; compte: boolean } {
  const h = indice(humeur, HUMEURS.length);
  const c = indice(confiance, CONFIANCES.length);
  if (h === null && c === null) return { etat, compte: false };
  return { etat: { jour, humeur: h, confiance: c, passe: false }, compte: !aRepondu(etat, jour) };
}

/**
 * « Pas aujourd'hui » : la ligne disparaît jusqu'au lendemain. Aucun compteur n'est touché ; une
 * réponse déjà donnée aujourd'hui n'est pas effacée.
 */
export function passer(etat: EtatPointDuJour, jour: string): EtatPointDuJour {
  if (aRepondu(etat, jour)) return etat;
  return { jour, humeur: null, confiance: null, passe: true };
}

// ---------------------------------------------------------------------------------------
// Écritures (règle pure + disque)
// ---------------------------------------------------------------------------------------

/**
 * Garde la réponse du jour et, si elle compte, le point du jour dans `gestes.ts`. Le point n'est
 * écrit que si la réponse l'a été : un rechargement avec un stockage en panne ne le compte pas deux fois.
 */
export function repondreEtGarder(
  etat: EtatPointDuJour,
  jour: string,
  humeur: number | null,
  confiance: number | null,
): { etat: EtatPointDuJour; resultat: ResultatEcriture } {
  const { etat: suivant, compte } = repondre(etat, jour, humeur, confiance);
  if (suivant === etat) return { etat, resultat: { ok: true } };
  const resultat = ecrirePointDuJour(suivant);
  if (resultat.ok && compte) return { etat: suivant, resultat: ecrireProgression(repondrePointDuJour(lireProgression())) };
  return { etat: suivant, resultat };
}

/** « Pas aujourd'hui » : garde le drapeau du jour ; n'écrit aucun compteur. */
export function passerEtGarder(
  etat: EtatPointDuJour,
  jour: string,
): { etat: EtatPointDuJour; resultat: ResultatEcriture } {
  const suivant = passer(etat, jour);
  if (suivant === etat) return { etat, resultat: { ok: true } };
  return { etat: suivant, resultat: ecrirePointDuJour(suivant) };
}
