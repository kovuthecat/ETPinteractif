/**
 * Synthèse du carnet de suivi patient (S5, `plans/recette-outils-2026-08/`, gate G-carnet) : le
 * carnet promettait « repérer vos moments à risque » sans aucune agrégation — juste une liste
 * chronologique brute (constat recette 2026-08-06). Trois agrégats, et rien de plus :
 * répartition par tranche horaire, contextes les plus fréquents, total sur 7 jours glissants.
 *
 * Jamais de courbe de progrès, d'objectif ni de comparaison entre semaines — le carnet observe,
 * il ne note pas (contrainte du plan). Les nombres affichés ici sont des faits sur les propres
 * saisies du patient (pas des seuils cliniques comme dans les modules cardio/diabète) : les
 * montrer n'est pas contraire à l'invariant « jamais de chiffre à l'écran » de ces modules, qui
 * vise à éviter une fausse précision pédagogique, pas à cacher au patient ses propres données.
 */

export interface CarnetEntry {
  id: string;
  /** Format `datetime-local` (`YYYY-MM-DDTHH:mm`), toujours en heure locale du patient. */
  dateHeure: string;
  contexte: string;
  ressenti: string;
  /**
   * Le moment touché sur « C'était plutôt… » (P18/S5, planche 5) : un identifiant de `MOMENTS_CARNET`.
   * Facultatif : une entrée plus ancienne n'en a pas, un identifiant inconnu est écarté à la lecture
   * (`lireCarnet`).
   */
  moment?: string;
  /**
   * Ce que la personne écrit sous « autre chose » (P23/S6). Facultatif : présent seulement si le moment est
   * `autre` et le texte non vide (`texteMomentLibre`).
   */
  momentLibre?: string;
  /**
   * La pensée juste avant la cigarette (P21/S3) : facultative, absente si vide. Gardée sur la cigarette
   * pour la relire avec le soignant ; une copie part dans « Mes pensées-pièges » (`penseeACopier`), les
   * deux vivent ensuite séparément.
   */
  pensee?: string;
}

/**
 * Ce qu'il faut copier dans « Mes pensées-pièges » quand une cigarette est notée ou modifiée : le texte
 * de la pensée si elle n'est pas vide et diffère de l'ancienne, sinon `null`. À l'ajout, `avant` est absent.
 * Ne rien copier quand la pensée n'a pas changé évite qu'une pensée retirée de l'outil y revienne à chaque
 * enregistrement de la cigarette.
 */
export function penseeACopier(avant: string | undefined, apres: string | undefined): string | null {
  const nouvelle = (apres ?? '').trim();
  if (nouvelle === '') return null;
  if (nouvelle === (avant ?? '').trim()) return null;
  return nouvelle;
}

/**
 * Les sept moments à toucher en notant une cigarette (P18/S5, planche 5), un par phrase de
 * « Qu'est-ce qui se passe ? » : l'identifiant est celui de la phrase (`situations/phrases.ts`, un test
 * vérifie qu'ils coïncident), le libellé est celui de la pastille — « C'était plutôt… le stress ». Dans
 * l'ordre de la maquette. Mots de la planche 5, mot pour mot.
 */
export const MOMENTS: readonly { id: string; libelle: string }[] = [
  { id: 'manque', libelle: 'le manque' },
  { id: 'habitude', libelle: "un moment d'habitude" },
  { id: 'stress', libelle: 'le stress' },
  { id: 'ennui', libelle: "l'ennui" },
  { id: 'autres', libelle: "avec d'autres" },
  { id: 'plaisir', libelle: 'un plaisir' },
  { id: 'sommeil', libelle: 'fatigue, faim' },
];

/** « Autre chose » : le seul moment qui s'accompagne d'un texte libre (P23/S6). */
export const MOMENT_AUTRE = 'autre';

/**
 * Les pastilles d'une cigarette : les sept moments, puis l'alcool et « autre chose » (P23/S6,
 * `docs/patient/textes-p23.md`, point 11). `MOMENTS` reste à sept, liée aux sept phrases.
 */
export const MOMENTS_CARNET: readonly { id: string; libelle: string }[] = [
  ...MOMENTS,
  { id: 'alcool', libelle: "avec de l'alcool" },
  { id: MOMENT_AUTRE, libelle: 'autre chose' },
];

/** Un identifiant de moment connu ? */
export function estMoment(x: unknown): x is string {
  return typeof x === 'string' && MOMENTS_CARNET.some((m) => m.id === x);
}

/** Le libellé de la pastille d'un moment, ou `undefined` si l'identifiant est inconnu. */
export function libelleMoment(id: string): string | undefined {
  return MOMENTS_CARNET.find((m) => m.id === id)?.libelle;
}

/** Le texte libre d'« autre chose », rogné ; `undefined` sous un autre moment, vide ou non textuel. */
export function texteMomentLibre(moment: unknown, texte: unknown): string | undefined {
  if (moment !== MOMENT_AUTRE || typeof texte !== 'string') return undefined;
  const rogne = texte.trim();
  return rogne === '' ? undefined : rogne;
}

export type TrancheHoraire = 'matin' | 'midi' | 'apres-midi' | 'soir';

export const TRANCHE_ORDER: TrancheHoraire[] = ['matin', 'midi', 'apres-midi', 'soir'];

export const TRANCHE_LABELS: Record<TrancheHoraire, string> = {
  matin: 'Matin',
  midi: 'Midi',
  'apres-midi': 'Après-midi',
  soir: 'Soir',
};

/** Sous ce nombre de saisies (sur 7 jours), pas de synthèse affichée : avec 1-2 entrées, un
 *  agrégat donnerait l'illusion d'un motif là où il n'y en a pas encore (contrainte du plan). */
export const VOLUME_MIN_SYNTHESE = 5;

export interface ContexteFrequent {
  /** Libellé tel que saisi la première fois (regroupement insensible à la casse/aux espaces). */
  libelle: string;
  count: number;
}

export interface SyntheseCarnet {
  total7Jours: number;
  parTranche: Record<TrancheHoraire, number>;
  /** Jusqu'à 3 contextes, du plus fréquent au moins fréquent. Vide si aucun contexte saisi. */
  topContextes: ContexteFrequent[];
}

/** Bandes horaires simples, la nuit tombant dans « soir » (18h-4h59, pas de 5ᵉ tranche « nuit »
 *  pour rester lisible — un fumeur nocturne se reconnaît déjà dans « soir »). */
function trancheDeHeure(heure: number): TrancheHoraire {
  if (heure >= 5 && heure <= 11) return 'matin';
  if (heure >= 12 && heure <= 13) return 'midi';
  if (heure >= 14 && heure <= 17) return 'apres-midi';
  return 'soir';
}

/** Regroupement tolérant (S4/S5 du plan) : espaces superflus et casse ignorés, sans quoi « Café »,
 *  « café » et « café  » compteraient comme 3 contextes distincts et le top 3 serait illisible. */
function normaliserContexte(contexte: string): string {
  return contexte.trim().toLowerCase().replace(/\s+/g, ' ');
}

/** Entrées dont `dateHeure` tombe dans les 7 jours glissants se terminant à `maintenant`
 *  (bornes incluses). `maintenant` est un paramètre (pas `new Date()` implicite) pour que les
 *  tests restent déterministes. */
export function entreesSur7Jours(entries: CarnetEntry[], maintenant: Date): CarnetEntry[] {
  const fin = maintenant.getTime();
  const debut = fin - 7 * 24 * 60 * 60 * 1000;
  return entries.filter((entry) => {
    const t = new Date(entry.dateHeure).getTime();
    return !Number.isNaN(t) && t >= debut && t <= fin;
  });
}

/** Sous ce nombre d'entrées avec un moment (sur 7 jours), le carnet ne dit pas « le plus souvent ». */
export const ENTREES_AVEC_MOMENT_MIN = 2;

export interface MomentFrequent {
  /** Identifiant du moment (`MOMENTS_CARNET`). */
  id: string;
  libelle: string;
  /** Nombre d'entrées des 7 derniers jours qui portent ce moment. */
  count: number;
}

/**
 * Le moment le plus fréquent des 7 derniers jours (P18/S5), à partir de `ENTREES_AVEC_MOMENT_MIN`
 * entrées qui en portent un — indépendant du volume minimal de `syntheseCarnet` : deux entrées
 * suffisent à le dire. `null` s'il y en a moins, ou si deux moments sont à égalité en tête (rien ne se
 * détache : le carnet ne tranche pas). Les entrées sans moment, au moment inconnu ou « autre chose »
 * (il ne dit rien, P23/S6) ne comptent ni au total ni au classement.
 */
export function momentFrequent(entries: CarnetEntry[], maintenant: Date = new Date()): MomentFrequent | null {
  const comptes = new Map<string, number>();
  let avecMoment = 0;
  for (const entry of entreesSur7Jours(entries, maintenant)) {
    if (!estMoment(entry.moment) || entry.moment === MOMENT_AUTRE) continue;
    avecMoment += 1;
    comptes.set(entry.moment, (comptes.get(entry.moment) ?? 0) + 1);
  }
  if (avecMoment < ENTREES_AVEC_MOMENT_MIN) return null;
  const classes = MOMENTS_CARNET.map((m) => ({ id: m.id, libelle: m.libelle, count: comptes.get(m.id) ?? 0 }))
    .filter((m) => m.count > 0)
    .sort((a, b) => b.count - a.count);
  if (classes.length === 0) return null;
  if (classes.length > 1 && classes[1].count === classes[0].count) return null;
  return classes[0];
}

/** `null` tant que le volume de saisies (sur 7 jours) n'atteint pas `VOLUME_MIN_SYNTHESE`. */
export function syntheseCarnet(entries: CarnetEntry[], maintenant: Date = new Date()): SyntheseCarnet | null {
  const recentes = entreesSur7Jours(entries, maintenant);
  if (recentes.length < VOLUME_MIN_SYNTHESE) return null;

  const parTranche: Record<TrancheHoraire, number> = { matin: 0, midi: 0, 'apres-midi': 0, soir: 0 };
  const contextes = new Map<string, ContexteFrequent>();

  for (const entry of recentes) {
    const d = new Date(entry.dateHeure);
    if (!Number.isNaN(d.getTime())) {
      parTranche[trancheDeHeure(d.getHours())] += 1;
    }
    const brut = entry.contexte.trim();
    if (!brut) continue;
    const cle = normaliserContexte(brut);
    const existant = contextes.get(cle);
    if (existant) existant.count += 1;
    else contextes.set(cle, { libelle: brut, count: 1 });
  }

  const topContextes = Array.from(contextes.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return { total7Jours: recentes.length, parTranche, topContextes };
}
