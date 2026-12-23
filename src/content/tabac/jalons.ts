/**
 * Jalons de l'arrêt du tabac : contenu partagé entre la consultation (module « Ce que l'arrêt
 * répare », livret du plan d'arrêt) et l'app patient (frise de « j'ai arrêté »). Une correction
 * médicale se fait ici, une seule fois, pour les deux (P7/S5, `docs/patient/L3-tenir.md` §D).
 *
 * Ce fichier ne porte que ce qui vaut pour les deux : l'échéance affichée, le texte commun et le
 * délai depuis l'arrêt. Les zones de la silhouette et les textes par zone, propres à la
 * consultation, restent dans `src/features/tabac/benefices-arret/data.ts`, qui les rattache par
 * échéance. `src/content/` n'importe rien de `src/features/`.
 *
 * Textes : à ne pas reformuler sans repasser par le doc d'autorité (`docs/contenu-modules-tabac.md`,
 * Module 9) et sa source. Source d'origine : Tabac Info Service / OMS. Cinq jalons (24 h, 48 h,
 * 72 h, 5 ans, 10 à 15 ans) ramenés le 2026-12-11 à ce que les sources étayent (arbitrage n° 9) :
 * avant / après et sources dans `docs/patient/L3-tenir-ajouts.md` §R (E1, E2, E5 = relevé
 * `docs/evidence-tabac/2026-12-11-sources-documentaires-L3-ajouts.md` ; rapport Q2 = `…-q2.md`).
 * Relecture clinique en attente (`docs/patient/VALIDATION.md`, « Jalons corrigés »).
 */

export interface JalonArret {
  /** Échéance telle qu'elle s'affiche (« 2 semaines à 3 mois »). */
  echeance: string;
  /** Texte commun, le seul que l'app patient affiche. */
  texte: string;
  /**
   * Délai depuis l'arrêt, en minutes, pour situer le jalon dans le temps (frise, « prochain
   * repère »). Déduit de l'échéance écrite ; pour une fourchette, c'est son **début** (Thibault,
   * 2026-12-11). Conventions : 1 mois = 30 jours, 1 an = 365 jours.
   */
  delaiMinutes: number;
}

const HEURE = 60;
const JOUR = 24 * HEURE;
const MOIS = 30 * JOUR;
const AN = 365 * JOUR;

export const JALONS_ARRET: readonly JalonArret[] = [
  {
    // Corrigé 2026-12-23 (décision app patient, point 8) : la tension d'une personne hypertendue ne
    // redevient pas normale en 20 minutes ; l'OMS Europe écrit « diminuent ».
    echeance: '20 minutes',
    texte: 'La pression artérielle et la fréquence cardiaque baissent.',
    delaiMinutes: 20,
  },
  {
    echeance: '8 heures',
    texte:
      "Le monoxyde de carbone dans le sang diminue de moitié. L'oxygénation des cellules redevient normale.",
    delaiMinutes: 8 * HEURE,
  },
  {
    // Corrigé 2026-12-11 : « Le risque d'infarctus commence déjà à baisser » retiré (aucune donnée,
    // rapport Q2 §1). CO : OMS Europe E5, ameli E6 ; mucus : Tabac Info Service E2.
    echeance: '24 heures',
    texte:
      'Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée.',
    delaiMinutes: 24 * HEURE,
  },
  {
    // Corrigé 2026-12-11 : « s'améliorent » → « peu à peu », terminaisons nerveuses retirées (non
    // étayé à 48 h, rapport Q2 §1). Tabac Info Service E1 : « vous retrouvez peu à peu votre goût et
    // votre odorat ».
    echeance: '48 heures',
    texte: "Le goût et l'odorat reviennent peu à peu.",
    delaiMinutes: 48 * HEURE,
  },
  {
    // Corrigé 2026-12-11 : « l'énergie augmente » retiré (non étayé, rapport Q2 §1 ; E1 place « plus
    // d'énergie » à quelques semaines). E1 : « vous respirez mieux » ; E2 : bronches.
    echeance: '72 heures',
    texte: 'Respirer devient plus facile : les bronches se relâchent.',
    delaiMinutes: 72 * HEURE,
  },
  {
    echeance: '2 semaines à 3 mois',
    texte:
      'La circulation sanguine s’améliore, la marche et l’effort deviennent plus faciles. Le teint s’éclaircit.',
    delaiMinutes: 14 * JOUR,
  },
  {
    echeance: '1 à 9 mois',
    texte: 'La toux et la fatigue diminuent. Les cils bronchiques repoussent, le souffle revient.',
    delaiMinutes: MOIS,
  },
  {
    echeance: '1 an',
    texte: "Le risque d'infarctus du myocarde diminue de moitié.",
    delaiMinutes: AN,
  },
  {
    // à revalider (Thibault) — proposition prudente, alternative dans docs/patient/L3-tenir-ajouts.md
    // §R. Corrigé 2026-12-11 : AVC « rejoint » → « se rapproche » (OMS Europe E5 : au niveau d'un
    // non-fumeur entre 5 et 15 ans ; mot de E1) ; cancers « de moitié » retiré (rapport Q2 §1 :
    // qualitatif seulement).
    echeance: '5 ans',
    texte:
      "Le risque d'accident vasculaire cérébral se rapproche de celui d'une personne n'ayant jamais fumé. Le risque de cancers de la bouche, de la gorge et de l'œsophage diminue.",
    delaiMinutes: 5 * AN,
  },
  {
    // à revalider (Thibault) — proposition prudente, alternative dans docs/patient/L3-tenir-ajouts.md
    // §R. Corrigé 2026-12-11 : « rejoignent » → « se rapprochent » (E1 : « se rapproche » ; OMS
    // Europe E5 : cœur au niveau d'un non-fumeur à 15 ans). Poumon : E5, rapport Q2 §1.
    echeance: '10 à 15 ans',
    texte:
      "Le risque de cancer du poumon diminue de moitié. Le risque de maladie cardiaque et l'espérance de vie se rapprochent de ceux des personnes n'ayant jamais fumé.",
    delaiMinutes: 10 * AN,
  },
];
