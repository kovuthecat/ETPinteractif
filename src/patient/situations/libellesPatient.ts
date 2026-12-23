import { PREUVE_LABELS, type Outil } from '../../content/tabac/outils';
import { SITUATIONS, type SituationDef } from '../../content/tabac/situations';

/**
 * Les situations dites en voix patient, dans l'app seulement (P18/S3, T1 ; planche 7 de la maquette
 * `design/maquettes/corrections-revue.html`, choix « Libellés proposés, dans l'app seulement » du
 * 2026-12-18, `docs/decisions/2026-12-18-app-patient-corrections-revue.md`). La consultation garde
 * les noms de `src/content/tabac/situations.ts` (des mots de soignant, à leur place là-bas) : ce
 * fichier ne les réécrit pas, il les double pour l'app, par identifiant.
 *
 * Les libellés de la planche 7, mot pour mot. Quatre situations n'y figurent pas (« Stress »,
 * « Anxiété », « En société », « Avec l'alcool » : déjà des mots de tous les jours) : elles gardent
 * leur nom, écrit ici pour que la table dise chaque situation des sept phrases (le test le vérifie).
 */
export const LIBELLES_PATIENT: Readonly<Record<string, string>> = {
  // « Le manque est là » — « Manque » se confond avec la phrase : pas de nuance à lui (SANS_NUANCE).
  craving: "L'envie est très forte",
  irritabilite: 'Je suis irritable',
  nervosite: 'Je suis nerveux',
  // « Je stresse, je suis à cran » — hors planche 7 : le nom gardé (à revalider, Thibault).
  stress: 'Stress',
  anxiete: 'Anxiété',
  // « Je m'ennuie, ou j'ai un coup de mou »
  ennui: "Je m'ennuie",
  deprime: "J'ai le moral en baisse",
  // « C'est un moment où je fume d'habitude »
  cafe: 'Le café',
  repas: 'Après manger',
  pause: 'La pause',
  voiture: 'En voiture',
  telephone: 'Sur mon téléphone',
  // « Je suis avec d'autres » — hors planche 7 : le nom gardé (à revalider, Thibault).
  social: 'En société',
  alcool: "Avec l'alcool",
  // « J'ai envie d'un plaisir ou d'un coup de fouet »
  plaisir: 'Je veux me faire plaisir',
  stimulation: "J'ai besoin d'un coup de fouet",
  // « Je dors mal, je me concentre mal, j'ai faim »
  sommeil: 'Je dors mal',
  concentration: "J'ai du mal à me concentrer",
  fringales: "J'ai faim",
};

/**
 * Les situations qui n'ont pas de nuance (pastille) à elles : leur phrase les dit déjà. Elles restent
 * dans la phrase — ses outils sont dans « Tout » —, sans pastille ni mot sous la phrase (planche 7 :
 * « Manque » se confond avec « Le manque est là »).
 */
export const SANS_NUANCE: readonly string[] = ['manque'];

/** Le libellé d'une situation dans l'app ; sans libellé patient, son nom de la consultation. */
export function libellePatient(id: string): string {
  return LIBELLES_PATIENT[id] ?? SITUATIONS.find((s) => s.id === id)?.label ?? id;
}

/** Une situation, son nom remplacé par son libellé patient (ce que l'outil affichera, ex. le « SI »). */
export function enVoixPatient(situation: SituationDef): SituationDef {
  return { ...situation, label: libellePatient(situation.id) };
}

/** Ce que l'app dit d'un outil à la place du texte partagé ; un champ absent garde le texte partagé. */
interface TextesOutilApp {
  principe?: string;
  accroche?: string;
  /** La ligne du niveau de preuve, à la place de `PREUVE_LABELS`. */
  preuve?: string;
}

const PRINCIPE_BOUGER = "Dix minutes de marche peuvent faire baisser l'envie sur le moment.";

/**
 * Les textes d'outils propres à l'app (P23/S5 ; décision
 * `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`), par identifiant. La consultation
 * garde ceux de `src/content/tabac/outils.ts`, que ce fichier ne réécrit pas.
 */
export const TEXTES_OUTILS_APP: Readonly<Record<string, TextesOutilApp>> = {
  // L'effet montré porte sur l'envie, à court terme : ni durée promise, ni « efficacité » sur l'arrêt.
  'outil-bouger': {
    principe: PRINCIPE_BOUGER,
    accroche: PRINCIPE_BOUGER,
    preuve: "Effet montré sur l'envie, à court terme",
  },
};

/** Un outil tel que l'app le dit : principe et accroche de la table ; sans entrée, l'outil lui-même. */
export function outilPourApp(outil: Outil): Outil {
  const textes = TEXTES_OUTILS_APP[outil.id];
  if (!textes) return outil;
  return { ...outil, principe: textes.principe ?? outil.principe, accroche: textes.accroche ?? outil.accroche };
}

/** La ligne du niveau de preuve d'un outil dans l'app ; `null` si l'outil n'en porte pas. */
export function preuvePourApp(outil: Outil): string | null {
  if (!outil.preuve) return null;
  return TEXTES_OUTILS_APP[outil.id]?.preuve ?? PREUVE_LABELS[outil.preuve];
}

/** L'ordre des nuances à l'écran : celui de la table (planche 7 : « L'envie est très forte » d'abord). */
const ORDRE = Object.keys(LIBELLES_PATIENT);
const rang = (id: string) => (ORDRE.includes(id) ? ORDRE.indexOf(id) : ORDRE.length);

/**
 * Les nuances d'une liste de situations : celles qui ont une pastille, dans l'ordre de la table (les
 * phrases gardent l'ordre validé de leurs situations ; seul l'affichage suit la planche).
 */
export function nuances(situations: readonly string[]): string[] {
  return situations.filter((id) => !SANS_NUANCE.includes(id)).sort((a, b) => rang(a) - rang(b));
}
