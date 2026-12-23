/**
 * Moteur pur de L1 : recodage, score du CDS-12, sous-scores du Horn, ce qui ressort de chacun des
 * deux (en mots), observations tirées des réponses, outils, dossiers et fiches mis en avant, prochaine question à poser. Aucun accès au stockage ici.
 *
 * Règles de fond (docs/patient/L1-se-comprendre.md §0, §2, §F) :
 *  - un score n'existe que pour une passation COMPLÈTE d'un test ; jamais d'imputation, jamais de
 *    « 0 » compté pour une réponse manquante ;
 *  - les observations (profil, suggestions) se tirent des RÉPONSES, jamais d'un score ;
 *  - aucun total pour le Q-MAT, aucun palier, aucun seuil d'interprétation ;
 *  - aucun score n'est montré : l'écran dit ce qui ressort des réponses, en mots (décision du
 *    2026-12-22, point 17).
 */
import { DOSSIERS, type Dossier } from '../../content/tabac/dossiers';
import { OUTILS, type Outil } from '../../content/tabac/outils';
import { FICHES, type Fiche } from '../compagnon/fiches';
import {
  DIMENSIONS_HORN,
  itemsDuTest,
  trouverItem,
  type DimensionHorn,
  type Item,
  type TestId,
  type Valeurs,
} from './banque';

// ---------------------------------------------------------------------------------------
// Validité d'une réponse brute
// ---------------------------------------------------------------------------------------

/** `true` si `valeur` est une réponse brute admissible pour l'item (échelle, saisie ou indice de choix). */
export function valeurValide(item: Item, valeur: unknown): valeur is number {
  if (typeof valeur !== 'number' || !Number.isFinite(valeur)) return false;
  switch (item.mode) {
    case 'curseur':
      return valeur >= 0 && valeur <= 100;
    case 'nombre':
      return valeur >= 0;
    case 'choix':
      return Number.isInteger(valeur) && valeur >= 0 && valeur < (item.choix?.length ?? 0);
  }
}

/** Identifiants des items d'un test qui n'ont pas de réponse admissible dans `valeurs`. */
export function itemsManquants(test: TestId, valeurs: Valeurs): string[] {
  return itemsDuTest(test)
    .filter((item) => !valeurValide(item, valeurs[item.id]))
    .map((item) => item.id);
}

/** Passation complète : tous les items du test ont une réponse admissible. */
export function passationComplete(test: TestId, valeurs: Valeurs): boolean {
  return itemsManquants(test, valeurs).length === 0;
}

// ---------------------------------------------------------------------------------------
// Recodage (CDS, Horn)
// ---------------------------------------------------------------------------------------

/** Table 5 d'Etter 2003 : item 1 (0–100) → 1 à 5. */
function recoderDependancePercue(v: number): number {
  if (v < 21) return 1; // 0–20
  if (v < 41) return 2; // 21–40
  if (v < 61) return 3; // 41–60
  if (v < 81) return 4; // 61–80
  return 5; // 81–100
}

/** Item 2 (cigarettes par jour) → 1 à 5. */
function recoderCigarettes(v: number): number {
  if (v < 6) return 1; // 0–5
  if (v < 11) return 2; // 6–10
  if (v < 21) return 3; // 11–20
  if (v < 30) return 4; // 21–29
  return 5; // 30+
}

/** Item 3 (minutes avant la première cigarette) → 5 à 1 (plus c'est tôt, plus c'est haut). */
function recoderDelai(v: number): number {
  if (v < 6) return 5; // 0–5
  if (v < 16) return 4; // 6–15
  if (v < 31) return 3; // 16–30
  if (v < 61) return 2; // 31–60
  return 1; // 61+
}

/**
 * Points d'un item après recodage ; `null` si la réponse est inadmissible ou si l'item n'a pas de
 * recodage (Q-MAT : aucun point n'est saisi).
 */
export function recoder(item: Item, valeur: number | undefined): number | null {
  if (!valeurValide(item, valeur)) return null;
  if (item.test === 'cds') {
    if (item.id === 'cds-1') return recoderDependancePercue(valeur);
    if (item.id === 'cds-2') return recoderCigarettes(valeur);
    if (item.id === 'cds-3') return recoderDelai(valeur);
  }
  return item.points?.[valeur] ?? null;
}

// ---------------------------------------------------------------------------------------
// Scores
// ---------------------------------------------------------------------------------------

/**
 * Score du CDS-12 : somme des 12 items recodés (12 à 60). Rendu SEULEMENT pour une passation
 * complète dont la question de conditions vaut « oui » (`conditions === true`) ; sinon `null`.
 * Pas d'imputation, pas de CDS-5.
 *
 * La question de conditions porte sur les cigarettes, manufacturées **ou roulées**, chaque jour
 * (décision 2026-12-23, n° 16) : l'étude d'origine (Etter, 2003) recrutait des « fumeurs de
 * cigarettes » sans condition vue sur le type, et aucune donnée propre aux roulées n'est au dépôt. Le
 * calcul est le même pour les deux, et le résultat n'affirme rien de particulier sur les roulées.
 */
export function scoreCds(valeurs: Valeurs, conditions: boolean | null | undefined): number | null {
  if (conditions !== true) return null;
  let somme = 0;
  for (const item of itemsDuTest('cds')) {
    const points = recoder(item, valeurs[item.id]);
    if (points === null) return null;
    somme += points;
  }
  return somme;
}

/**
 * Sous-scores du Horn : six sommes de trois items (3 à 15). `null` si la passation n'est pas
 * complète. À n'appeler que sur une passation (jamais sur des réponses éparses).
 */
export function sousScoresHorn(valeurs: Valeurs): Record<DimensionHorn, number> | null {
  const sommes = Object.fromEntries(DIMENSIONS_HORN.map((d) => [d, 0])) as Record<DimensionHorn, number>;
  for (const item of itemsDuTest('horn')) {
    const points = recoder(item, valeurs[item.id]);
    if (points === null || item.dimension === undefined) return null;
    sommes[item.dimension] += points;
  }
  return sommes;
}

// ---------------------------------------------------------------------------------------
// Ce qui ressort, en mots
// ---------------------------------------------------------------------------------------

/**
 * Une courte formulation par item du CDS, tirée de son libellé, sans interprétation ajoutée. Elle nomme
 * un sujet, jamais un degré : elle reste vraie de « Plus ou moins d'accord » à « Tout à fait d'accord ».
 */
export const EN_MOTS_CDS: Readonly<Record<string, string>> = {
  'cds-1': 'Votre dépendance à la cigarette, telle que vous la ressentez', // à revalider (Thibault)
  'cds-2': 'Le nombre de cigarettes fumées dans une journée', // à revalider (Thibault)
  'cds-3': 'La première cigarette, peu de temps après le réveil', // à revalider (Thibault)
  'cds-4': 'L\'idée d\'arrêter pour de bon, qui vous paraît difficile', // à revalider (Thibault)
  'cds-5': 'Le besoin de fumer après quelques heures sans cigarette', // à revalider (Thibault)
  'cds-6': 'Le stress à l\'idée de manquer de cigarettes', // à revalider (Thibault)
  'cds-7': 'Vous assurer d\'avoir des cigarettes sur vous avant de sortir', // à revalider (Thibault)
  'cds-8': 'Le sentiment d\'être prisonnier(ère) des cigarettes', // à revalider (Thibault)
  'cds-9': 'Le sentiment de trop fumer', // à revalider (Thibault)
  'cds-10': 'Tout laisser tomber, parfois, pour aller chercher des cigarettes', // à revalider (Thibault)
  'cds-11': 'Le sentiment de fumer tout le temps', // à revalider (Thibault)
  'cds-12': 'Fumer malgré les risques pour votre santé', // à revalider (Thibault)
};

/** Une courte formulation par dimension du Horn, tirée de ses trois phrases ; jamais un « type de fumeur ». */
export const EN_MOTS_HORN: Readonly<Record<DimensionHorn, string>> = {
  stimulation: 'Un coup de fouet, pour rester éveillé(e) ou retrouver votre entrain', // à revalider (Thibault)
  'plaisir-du-geste': 'Le plaisir du geste : allumer une cigarette, la tenir, regarder la fumée', // à revalider (Thibault)
  relaxation: 'Un moment de détente et de plaisir', // à revalider (Thibault)
  'anxiete-soutien': 'Un soutien quand vous êtes contrarié(e), mal à l\'aise ou que vous avez le cafard', // à revalider (Thibault)
  'besoin-absolu': 'De quoi calmer le manque, quand l\'envie devient irrésistible', // à revalider (Thibault)
  'habitude-acquise': 'Une habitude, presque sans y penser', // à revalider (Thibault)
};

/**
 * Points à partir desquels une réponse du CDS va dans le sens de sa formulation (« Plus ou moins
 * d'accord », « Plutôt difficile »…). Ce n'est pas un palier : en dessous, la personne a dit le
 * contraire, et l'écran ne peut pas lui répondre que « cela pèse ».
 */
const POINTS_DANS_LE_SENS = 3;
const MAX_DOMINANTS_CDS = 3;
/** Sous-score d'une dimension du Horn dont les trois phrases ont reçu « Jamais ». */
const HORN_JAMAIS = 3;
const MAX_DOMINANTES_HORN = 2;

/** Du plus haut au plus bas ; à égalité, l'ordre reçu (tri stable). `[]` si tout est égal. */
function trierDominants<T>(points: readonly (readonly [T, number])[]): (readonly [T, number])[] {
  if (points.every(([, n]) => n === points[0][1])) return [];
  return [...points].sort((a, b) => b[1] - a[1]);
}

/**
 * CDS-12 : identifiants des items aux réponses les plus hautes (après recodage), trois au plus, ex æquo
 * départagés par l'ordre de la banque. `[]` : rien ne ressort. `null` : passation incomplète.
 */
export function dominantsCds(valeurs: Valeurs): string[] | null {
  const points: [string, number][] = [];
  for (const item of itemsDuTest('cds')) {
    const n = recoder(item, valeurs[item.id]);
    if (n === null) return null;
    points.push([item.id, n]);
  }
  return trierDominants(points)
    .filter(([, n]) => n >= POINTS_DANS_LE_SENS)
    .slice(0, MAX_DOMINANTS_CDS)
    .map(([id]) => id);
}

/**
 * Horn : les deux dimensions au sous-score le plus haut, à égalité dans l'ordre de `DIMENSIONS_HORN`.
 * `[]` : rien ne ressort. `null` : passation incomplète.
 */
export function dominantesHorn(valeurs: Valeurs): DimensionHorn[] | null {
  const sousScores = sousScoresHorn(valeurs);
  if (sousScores === null) return null;
  return trierDominants(DIMENSIONS_HORN.map((d) => [d, sousScores[d]] as const))
    .filter(([, n]) => n > HORN_JAMAIS)
    .slice(0, MAX_DOMINANTES_HORN)
    .map(([d]) => d);
}

// ---------------------------------------------------------------------------------------
// Observations
// ---------------------------------------------------------------------------------------

export interface Observation {
  /** Identifiant de la règle qui l'a produite. */
  id: string;
  texte: string;
  /** Items dont les réponses la fondent. */
  itemIds: string[];
  /** Identifiants d'outils (`OUTILS`) associés ; vide si aucune correspondance sourcée. */
  outils: string[];
  /** Identifiants de dossiers (`DOSSIERS`) mis en avant ; vide si la table du §I n'en lie aucun. */
  dossiers: string[];
  /** Identifiants de fiches (`FICHES`) mises en avant ; vide si la table du §I n'en lie aucune. */
  fiches: string[];
}

export interface Regle {
  id: string;
  /** Items consultés : la règle ne s'applique que si au moins une réponse admissible existe. */
  itemIds: string[];
  outils: string[];
  /** Une ligne de la table des suggestions (L4-apprendre.md §I) = une valeur ici ; vide par défaut. */
  dossiers: string[];
  /** Même table ; elle ne lie aujourd'hui aucune fiche à une observation. Vide par défaut. */
  fiches: string[];
  /** `null` : la règle ne s'applique pas aux réponses données. */
  appliquer: (valeurs: Valeurs) => { texte: string; itemIds: string[] } | null;
}

/** Indice de « Toujours » (0) et « Souvent » (1) dans les réponses du Horn. */
const SOUVENT_OU_TOUJOURS = 1;

function regleHorn(dimension: DimensionHorn, raison: string, outils: string[], dossiers: string[] = []): Regle {
  const items = itemsDuTest('horn').filter((i) => i.dimension === dimension);
  return {
    id: `horn-${dimension}`,
    itemIds: items.map((i) => i.id),
    outils,
    dossiers,
    fiches: [],
    appliquer: (valeurs) => {
      const concernes = items.filter((i) => {
        const v = valeurs[i.id];
        return valeurValide(i, v) && v <= SOUVENT_OU_TOUJOURS;
      });
      if (concernes.length === 0) return null;
      return {
        texte: `Vous avez répondu « souvent » ou « toujours » à au moins une phrase sur le fait de fumer ${raison}.`,
        itemIds: concernes.map((i) => i.id),
      };
    },
  };
}

function regleReponseRestituee(id: string, outils: string[], texte: (v: number) => string): Regle {
  const item = trouverItem(id)!;
  return {
    id: `restitution-${id}`,
    itemIds: [id],
    outils,
    // Miroirs « sans interprétation » : leur lier une lecture serait les interpréter (§I).
    dossiers: [],
    fiches: [],
    appliquer: (valeurs) => {
      const v = valeurs[id];
      return valeurValide(item, v) ? { texte: texte(v), itemIds: [id] } : null;
    },
  };
}

function regleQmat(id: string): Regle {
  const item = trouverItem(id)!;
  return regleReponseRestituee(id, [], (v) => `À la question « ${item.texte} », vous avez répondu : « ${item.choix?.[v]} »`);
}

/**
 * Table unique des règles réponse → observation → outils, dossiers et fiches. Les correspondances
 * Horn → outils sont celles validées en G1 (L1-se-comprendre.md §B) ; Stimulation et Relaxation
 * n'ont aucun outil sourcé. Les textes d'observation sont de nous, jamais des formulations
 * d'origine d'un test.
 *
 * Dossiers mis en avant : table du §I de `docs/patient/L4-apprendre.md` (« Lignes des dossiers —
 * validées », G1 du 2026-12-12), recopiée ici ; une ligne = une valeur dans une règle, rien d'autre.
 *
 * | #     | Déclencheur (existant)                                         | Dossier mis en avant                     |
 * | Sug-1 | `delai-premiere-cigarette` / `premiere-cigarette-tot` (≤ 30 min) | Dossier 2 — « Nicotine et fumée »        |
 * | Sug-2 | `horn-besoin-absolu`                                           | Dossier 2 — « Nicotine et fumée »        |
 * | Sug-3 | `horn-habitude-acquise` / `horn-habitude`                      | Dossier 1 — « Pourquoi c'est si dur »    |
 * | Sug-4 | `horn-plaisir-du-geste`                                        | Dossier 1 — « Pourquoi c'est si dur »    |
 * | Sug-5 | `horn-anxiete-soutien`                                         | Dossier 1 — « Pourquoi c'est si dur »    |
 * | Sug-6 | `horn-relaxation`                                              | Dossier 1 — « Pourquoi c'est si dur »    |
 * | Sug-7 | `confiance-basse` (confiance ≤ 3 sur 10)                       | Dossier 1 — « Pourquoi c'est si dur »    |
 * | Sug-8 | `ecart-apres-arret` (exception existante, mêmes entrées)       | Dossier 4 — « Un écart, et après ? »     |
 * | —     | `horn-stimulation`, `restitution-*`                            | aucun                                    |
 * | —     | aucun déclencheur                                              | Dossier 3 — « Ce que l'arrêt répare »    |
 *
 * Sug-1 à Sug-6 vivent ici (Sug-1 et Sug-3 : sur l'observation de L1, dont les règles
 * `premiere-cigarette-tot` et `horn-habitude` du compagnon reprennent la borne) ; Sug-7 et Sug-8 sont
 * des règles du compagnon (`src/patient/compagnon/regles.ts`). La table ne lie aucune fiche à une
 * observation (« Forme arrêtée » §7) : `fiches` reste vide partout.
 */
export const REGLES: readonly Regle[] = [
  // à revalider (Thibault)
  regleHorn('stimulation', 'pour vous stimuler', []),
  // à revalider (Thibault) ; Sug-4
  regleHorn('plaisir-du-geste', 'pour le plaisir du geste', ['outil-mains-bouche'], ['pourquoi-si-dur']),
  // à revalider (Thibault) ; Sug-6
  regleHorn('relaxation', 'pour vous détendre', [], ['pourquoi-si-dur']),
  // à revalider (Thibault) ; Sug-5
  regleHorn('anxiete-soutien', 'quand vous êtes tendu(e) ou contrarié(e)', ['outil-respiration'], ['pourquoi-si-dur']),
  // à revalider (Thibault) ; Sug-2
  regleHorn('besoin-absolu', 'pour ne pas être en manque', ['outil-substituts'], ['nicotine-et-fumee']),
  // à revalider (Thibault) ; Sug-3
  regleHorn('habitude-acquise', 'par habitude, presque sans y penser', ['outil-routine'], ['pourquoi-si-dur']),
  // à revalider (Thibault) : seul item isolé à porter un repère qualitatif solide (délai de la première cigarette) ; Sug-1
  {
    id: 'delai-premiere-cigarette',
    itemIds: ['cds-3'],
    outils: ['outil-substituts'],
    dossiers: ['nicotine-et-fumee'],
    fiches: [],
    appliquer: (valeurs) => {
      const v = valeurs['cds-3'];
      if (!valeurValide(trouverItem('cds-3')!, v) || v > 30) return null;
      return { texte: 'Vous fumez votre première cigarette tôt après le réveil.', itemIds: ['cds-3'] };
    },
  },
  // à revalider (Thibault) : miroir, sans interprétation
  regleReponseRestituee('cds-1', [], (v) => `Vous estimez votre dépendance aux cigarettes à ${v} sur 100.`),
  // à revalider (Thibault)
  regleReponseRestituee('cds-2', [], (v) => `Vous avez répondu fumer ${v} cigarette${v >= 2 ? 's' : ''} par jour en moyenne.`),
  // à revalider (Thibault) : les quatre items du Q-MAT, restitués tels quels, sans total
  regleQmat('qmat-1'),
  regleQmat('qmat-2'),
  regleQmat('qmat-3'),
  regleQmat('qmat-4'),
];

/** Observations tirées des réponses (éparses ou issues d'une passation), jamais d'un score. */
export function observations(valeurs: Valeurs): Observation[] {
  const resultat: Observation[] = [];
  for (const regle of REGLES) {
    const r = regle.appliquer(valeurs);
    if (r !== null) {
      resultat.push({
        id: regle.id,
        texte: r.texte,
        itemIds: r.itemIds,
        outils: regle.outils,
        dossiers: regle.dossiers,
        fiches: regle.fiches,
      });
    }
  }
  return resultat;
}

/**
 * Ordre de la table du §I pour les lignes qui vivent ici (Sug-1 à Sug-6) : là où plusieurs dossiers
 * sont mis en avant (carte, Comprendre), Sug-1 d'abord. Ce n'est pas l'ordre de `REGLES`.
 */
export const ORDRE_SUGGESTIONS: readonly string[] = [
  'delai-premiere-cigarette', // Sug-1
  'horn-besoin-absolu', // Sug-2
  'horn-habitude-acquise', // Sug-3
  'horn-plaisir-du-geste', // Sug-4
  'horn-anxiete-soutien', // Sug-5
  'horn-relaxation', // Sug-6
];

// ---------------------------------------------------------------------------------------
// Outils mis en avant
// ---------------------------------------------------------------------------------------

/**
 * Liste COMPLÈTE des outils : ceux liés à une observation en tête, les autres ensuite, chacun des
 * deux groupes dans l'ordre d'origine. Ne retire jamais un outil.
 */
export function outilsMisEnAvant(obs: readonly Observation[], outils: readonly Outil[] = OUTILS): Outil[] {
  const lies = new Set(obs.flatMap((o) => o.outils));
  return [...outils.filter((o) => lies.has(o.id)), ...outils.filter((o) => !lies.has(o.id))];
}

// ---------------------------------------------------------------------------------------
// Dossiers et fiches mis en avant
// ---------------------------------------------------------------------------------------

/**
 * Dossiers liés aux observations, SEULEMENT les liés (la liste entière reste dans Comprendre), dans
 * l'ordre de la table du §I (`ORDRE_SUGGESTIONS`, Sug-1 d'abord), sans doublon. Un identifiant
 * absent de `dossiers` est ignoré. Ne dit rien de « lu » : c'est le compagnon qui l'écarte.
 */
export function dossiersMisEnAvant(obs: readonly Observation[], dossiers: readonly Dossier[] = DOSSIERS): Dossier[] {
  const rang = (o: Observation) => {
    const i = ORDRE_SUGGESTIONS.indexOf(o.id);
    return i === -1 ? ORDRE_SUGGESTIONS.length : i;
  };
  const resultat: Dossier[] = [];
  for (const o of [...obs].sort((a, b) => rang(a) - rang(b))) {
    for (const id of o.dossiers) {
      const dossier = dossiers.find((d) => d.id === id);
      if (dossier !== undefined && !resultat.includes(dossier)) resultat.push(dossier);
    }
  }
  return resultat;
}

/** Fiches liées aux observations, SEULEMENT les liées, dans l'ordre du registre, sans doublon. */
export function fichesMisesEnAvant(obs: readonly Observation[], fiches: readonly Fiche[] = FICHES): Fiche[] {
  const liees = new Set(obs.flatMap((o) => o.fiches));
  return fiches.filter((f) => liees.has(f.id));
}

// ---------------------------------------------------------------------------------------
// Prochaine question
// ---------------------------------------------------------------------------------------

/** Ordre fixe qui alterne les trois tests : cds-1, horn-a, qmat-1, cds-2, horn-b, qmat-2, … */
export const ORDRE_QUESTIONS: readonly Item[] = (() => {
  const files = [itemsDuTest('cds'), itemsDuTest('horn'), itemsDuTest('qmat')];
  const ordre: Item[] = [];
  const longueur = Math.max(...files.map((f) => f.length));
  for (let i = 0; i < longueur; i++) {
    for (const file of files) if (i < file.length) ordre.push(file[i]);
  }
  return ordre;
})();

/**
 * Prochaine question à poser, parmi l'ordre fixe (restreint à `test` si fourni) :
 *  - le premier item sans réponse et non passé ;
 *  - sinon, si tous les items sans réponse ont été passés, le plus anciennement passé ;
 *  - sinon (tout est répondu), `null`.
 * Une question déjà répondue n'est jamais reproposée. `passees` : date ISO du dernier « passer ».
 */
export function prochaineQuestion(
  valeurs: Valeurs,
  passees: Readonly<Record<string, string>>,
  test?: TestId,
): Item | null {
  const sansReponse = ORDRE_QUESTIONS.filter(
    (item) => (test === undefined || item.test === test) && !valeurValide(item, valeurs[item.id]),
  );
  const jamaisPassee = sansReponse.find((item) => passees[item.id] === undefined);
  if (jamaisPassee !== undefined) return jamaisPassee;

  let choisi: Item | null = null;
  for (const item of sansReponse) {
    if (choisi === null || passees[item.id] < passees[choisi.id]) choisi = item;
  }
  return choisi;
}

