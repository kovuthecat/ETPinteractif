/**
 * Calcul pur de la tirelire (P1/S7/T1) : isolé du composant pour être testé.
 * Arrondis calendaires : mois = 30 jours, année = 365 jours (S3 « Si bloqué »).
 */

export const JOURS_PAR_SEMAINE = 7;
export const JOURS_PAR_MOIS = 30;
export const JOURS_PAR_AN = 365;

export interface Economies {
  parJour: number;
  parSemaine: number;
  parMois: number;
  parAn: number;
}

/** Économies pour `cigsParJour` cigarettes non fumées, paquet de `cigsParPaquet` à `prixPaquet` €. */
export function calculerEconomies(cigsParJour: number, prixPaquet: number, cigsParPaquet: number): Economies {
  const parJour = cigsParPaquet > 0 ? (cigsParJour / cigsParPaquet) * prixPaquet : 0;
  return {
    parJour,
    parSemaine: parJour * JOURS_PAR_SEMAINE,
    parMois: parJour * JOURS_PAR_MOIS,
    parAn: parJour * JOURS_PAR_AN,
  };
}

/** Lecture tolérante d'une saisie (virgule ou point) ; `repli` si non numérique ou négative. */
export function parseEntree(raw: string, repli: number): number {
  const n = Number(raw.replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? n : repli;
}

/** Nombre de cigarettes par paquet : ≤ 0 est ramené à 1. `corrige` signale l'ajustement (à annoncer). */
export function normaliserCigsParPaquet(valeur: number): { valeur: number; corrige: boolean } {
  return valeur > 0 ? { valeur, corrige: false } : { valeur: 1, corrige: true };
}

// ---------------------------------------------------------------------------------------
// Depuis la date d'arrêt (P18/S6, planche 9) : la somme déjà gardée, dans l'app seulement
// ---------------------------------------------------------------------------------------

const MS_PAR_JOUR = 86_400_000;

/** Numéro de jour (calendrier, insensible aux heures d'été) d'un jour `AAAA-MM-JJ` ; `null` s'il n'existe pas. */
function numeroDeJour(jour: string | undefined): number | null {
  const m = typeof jour === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(jour) : null;
  if (!m) return null;
  const [a, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const t = Date.UTC(a, mo - 1, d);
  const verif = new Date(t);
  // Rejette 2026-02-31, 2026-13-01… (`Date.UTC` les ferait glisser au mois suivant).
  if (verif.getUTCFullYear() !== a || verif.getUTCMonth() !== mo - 1 || verif.getUTCDate() !== d) return null;
  return t / MS_PAR_JOUR;
}

/** Le jour de `date` (heure locale du téléphone), au format `AAAA-MM-JJ`. */
export function jourLocal(date: Date): string {
  const deux = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${deux(date.getMonth() + 1)}-${deux(date.getDate())}`;
}

/**
 * Jours entiers écoulés depuis `dateArret` jusqu'à `aujourdhui` (les deux injectés, `AAAA-MM-JJ`) ;
 * `null` s'il n'y a rien de passé à compter : date absente ou illisible, date d'aujourd'hui ou à venir.
 */
export function joursDepuis(dateArret: string | undefined, aujourdhui: string): number | null {
  const depuis = numeroDeJour(dateArret);
  const jusqua = numeroDeJour(aujourdhui);
  if (depuis === null || jusqua === null) return null;
  const jours = jusqua - depuis;
  return jours > 0 ? jours : null;
}

export interface EconomiesDepuis {
  /** Jours écoulés depuis l'arrêt. */
  jours: number;
  /** Somme déjà gardée : les cigarettes que ces jours-là n'ont pas coûtées, au prix donné. */
  somme: number;
}

/**
 * Ce qu'a déjà gardé qui a arrêté : `jours` écoulés depuis `dateArret` × l'économie d'un jour
 * (`calculerEconomies`). `aujourdhui` est injecté — jamais lu ici — pour que le calcul se rejoue à
 * n'importe quelle date. `null` : rien de passé à compter (date absente, future ou du jour même).
 */
export function economiesDepuis(
  cigsParJour: number,
  prixPaquet: number,
  cigsParPaquet: number,
  dateArret: string | undefined,
  aujourdhui: string,
): EconomiesDepuis | null {
  const jours = joursDepuis(dateArret, aujourdhui);
  if (jours === null) return null;
  return { jours, somme: calculerEconomies(cigsParJour, prixPaquet, cigsParPaquet).parJour * jours };
}

/** « 2 décembre » (avec l'année si ce n'est pas celle d'`aujourdhui`) ; le jour tel quel s'il est illisible. */
export function dateEnToutesLettres(jour: string, aujourdhui: string): string {
  const t = numeroDeJour(jour);
  if (t === null) return jour;
  const memeAnnee = jour.slice(0, 4) === aujourdhui.slice(0, 4);
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: memeAnnee ? undefined : 'numeric',
    timeZone: 'UTC',
  }).format(new Date(t * MS_PAR_JOUR));
}
