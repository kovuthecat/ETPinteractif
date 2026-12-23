/**
 * Texte du bloc « À propos » de Mon parcours (plans/P4/S4 ; autorité : `docs/patient/L2-agir.md`
 * §F point 4 et §I « Présentation de l'app »).
 *
 * Trois phrases : ce que l'app est, ce qu'elle ne démontre pas, où vont les données ; puis les
 * numéros d'aide (P7/S14, `NUMEROS_A_PROPOS`). L'app se dit
 * d'information et d'éducation, honnêtement, y compris sur ses limites : jamais « traitement »,
 * jamais « supprime l'envie de fumer », jamais une promesse de résultat. Contrôlé par
 * `controleTextes.ts` dans `regles.test.ts`.
 */

import { lignesAide, type SegmentAide } from '../pointDuJour/etatPointDuJour';

export const TITRE_A_PROPOS = 'À propos';

/**
 * « Qui est derrière l'app », en tête d'« À propos » (plan P23, S2 ; texte validé à la G1 du
 * 2026-12-23, recopié mot pour mot de `docs/patient/textes-p23.md` §19). Aucune date de relecture
 * médicale : elle n'a pas été renseignée, et le comité de relecture n'existe pas encore.
 */
export const TITRE_MENTIONS = "Qui est derrière l'app";

export type Mention = readonly [libelle: string, contenu: string];

export const MENTIONS: readonly Mention[] = [
  [
    'Écrite par',
    'Thibault Galland, Infirmier en Pratique Avancée, Pathologies Chroniques Stabilisées ; Prévention et Polypathologies Courantes en Soins Primaires',
  ],
  ['Relecture', 'Comité de relecture à créer au sein de la CPTS'],
  ['Financement', "Aucun pour l'instant"],
  ['Contact', 'Sera renseigné au déploiement'],
];

/** Les mentions à afficher : une ligne sans contenu ne s'affiche pas. */
export function mentionsAffichees(mentions: readonly Mention[]): Mention[] {
  return mentions.filter(([, contenu]) => contenu.trim() !== '');
}

// à revalider (Thibault)
const PRESENTATION: readonly string[] = [
  "Cette application réunit des informations et des outils pour qui veut arrêter de fumer ou fumer moins, sans remplacer un professionnel de santé.",
  "Elle n'a pas fait l'objet d'un essai : les applications utilisées seules n'ont pas d'efficacité démontrée sur l'arrêt du tabac, alors que les substituts nicotiniques et l'accompagnement par un professionnel en ont une.",
  "Rien ne quitte votre téléphone : ce que vous notez et ce que vous répondez restent sur l'appareil, sans envoi.",
];

/**
 * Les auteurs des sons de « Regarder » (P15/S8) : texte validé à la G1 du 2026-12-14, recopié mot
 * pour mot de `docs/patient/L3-regarder.md` (« Les auteurs des sons », `sons-titre` à `sons-pied`,
 * dans cet ordre ; CC0 compris, arbitrage n° 4 a). Les adresses s'écrivent en texte, sans lien : la
 * licence CC BY 4.0 l'admet, et l'app n'a besoin d'aucun réseau.
 */
export const SONS_REGARDER: readonly string[] = [
  'Les sons de « Regarder »',
  'Vagues : Luftrum, « oceanwavescrushing.wav », licence CC BY 4.0 (creativecommons.org/licenses/by/4.0), freesound.org/people/Luftrum/sounds/48412 — extrait, adapté et recompressé.',
  'Pluie : alex36917, « rain ambience », licence CC BY 4.0 (creativecommons.org/licenses/by/4.0), freesound.org/people/alex36917/sounds/524605 — extrait, adapté et recompressé.',
  'Vent : felix.blume, « Wind blowing in a field in Texas, USA », CC0, freesound.org/people/felix.blume/sounds/217506 — extrait, adapté et recompressé.',
  'Ruisseau : gluckose, « stream2.wav », CC0, freesound.org/people/gluckose/sounds/333987 — extrait, adapté et recompressé.',
  'Oiseaux : kvgarlic, « WoodThrushinMorningShawneeForestMay272012.wav », CC0, freesound.org/people/kvgarlic/sounds/156826 — extrait, adapté et recompressé.',
  'Boucles préparées par le projet libre Blanket. Les auteurs ne sont pas associés à cette application.',
];

/** Les phrases du bloc, dans l'ordre : la présentation de l'app, puis les auteurs des sons. */
export const A_PROPOS: readonly string[] = [...PRESENTATION, ...SONS_REGARDER];

/**
 * Les numéros d'aide, en permanence dans « À propos » (`L3-tenir-ajouts.md` §O point 3, réponse G1
 * n° 7, P7/S14) : les mêmes phrases et les mêmes numéros que devant « Très mal » sur le point du
 * jour, repris des constantes de `etatPointDuJour.ts` (vérifiés en P7/S5 ; un numéro non vérifié est
 * omis). Chaque numéro est un lien d'appel (`tel:`).
 */
export const NUMEROS_A_PROPOS: readonly SegmentAide[][] = lignesAide();
