/**
 * Les sources montrées à l'écran (plan P22, S3 ; décision du 2026-12-22, « Textes » 18) : « D'après :
 * … » en fin de dossier et en pied de fiche, et la page « Sources » ouverte depuis « À propos ».
 *
 * Tout est recopié des documents du dépôt, jamais de mémoire ; chaque entrée dit d'où elle vient.
 * Forme courte : organisme ou revue, et année ; aucun lien (l'app est hors ligne). Un organisme qui a
 * plusieurs pages citées porte l'année de la plus récente des pages datées (les questions-réponses de
 * Tabac Info Service sans date ne comptent pas). Un texte sans entrée n'affiche pas de ligne.
 *
 * Aucune entrée (le document d'autorité ne leur donne ni organisme ni revue) : `fiche-situations`,
 * `fiche-confiance`.
 *
 * « L4 » = `docs/patient/L4-apprendre.md` · « L4 suite » = `docs/patient/L4-apprendre-suite.md` · « L2 » =
 * `docs/patient/L2-agir.md` · « F12 » = page numérotée de
 * `docs/evidence-tabac/2026-12-12-sources-documentaires-L4.md`, le relevé que L4 cite.
 */

type Source = readonly [nom: string, annee: number];

/** La recommandation d'octobre 2014 (« D1 » dans L2, L4 et L4 suite). */
const HAS: Source = ['HAS', 2014];
const tabacInfoService = (annee: number): Source => ['Tabac Info Service', annee];
const assuranceMaladie = (annee: number): Source => ['Assurance maladie (ameli)', annee];
const inca = (annee: number): Source => ['INCa', annee];
const santePubliqueFrance = (annee: number): Source => ['Santé publique France', annee];

/** Identifiant de dossier ou de fiche → ses sources. */
export const SOURCES: Readonly<Record<string, readonly Source[]>> = {
  // L4 §A, écrans A1 à A7 : D1 ; F1 (2026), F3, F5, F6, F13, F16, F50 ; F8, F9 (2026), F11 ; F12 (2025).
  'pourquoi-si-dur': [HAS, tabacInfoService(2026), assuranceMaladie(2026), santePubliqueFrance(2025)],
  // L4 §B, écrans B1 à B8 : D1, F24 ; F14, F15, F25, F33 (2026), F37, F38 ; F9 (2026), F35 ; F23 (2025) ;
  // F21 (2024).
  'nicotine-et-fumee': [
    HAS,
    tabacInfoService(2026),
    assuranceMaladie(2026),
    inca(2025),
    santePubliqueFrance(2024),
  ],
  // L4 §D, écrans codés D1, D3, D4, D5, D7 : D1 ; F16, F38 (2026), F41, F50 ; F9 (2026), F51 ; F23 (2025), F49.
  'ce-que-l-arret-repare': [HAS, tabacInfoService(2026), assuranceMaladie(2026), inca(2025)],
  // L4 §F, écrans F0 à F7 : D1, F24 ; F39, F46, F53, F55 à F58, F59 (2022) ; F60, F61 (2025).
  'faux-pas-et-rechute': [HAS, tabacInfoService(2022), assuranceMaladie(2025)],
  // L4 suite §A, « Ce que disent les sources » et écrans : S1-b (2026) ; D1 p. 31 (A4) ; ACC 2018 (A5) ;
  // Hu, NEJM 2018 (A7).
  'prise-de-poids': [HAS, tabacInfoService(2026), ['American College of Cardiology', 2018], ['NEJM', 2018]],
  // L4 suite §B, « Ce que disent les sources » et écrans : S2-a (2026) ; D1 p. 22 et 39 ; D5, avis du HCSP ;
  // revue Cochrane 2026 (B3) ; E26, position de la SPLF et de la SFT (B7).
  vapoteuse: [HAS, ['HCSP', 2021], tabacInfoService(2026), ['Cochrane', 2026], ['SPLF et SFT', 2020]],
  // L4 suite §C, écrans C1 à C7 : S3-a (2021) ; D1 p. 22 (C5) ; D6, page ameli (C7).
  'methodes-alternatives': [HAS, tabacInfoService(2021), assuranceMaladie(2025)],
  // L2 §I, « Association de formes » (HAS : combiner des formes orales aux patchs).
  'fiche-envies-matin': [HAS],
  // L2 §I, « Association de formes ».
  'fiche-envies-soir': [HAS],
  // L2 §I, « Signes » (listes de la HAS p. 22, l'insomnie des deux côtés).
  'fiche-sommeil': [HAS],
  // L2 §I, « Fumer sous substitut » (HAS).
  'fiche-apres-cigarette': [HAS],
  // L2 §I, « Ajuster selon les signes » (HAS p. 22 : le dosage s'ajuste).
  'fiche-faire-le-point': [HAS],
  // Les six suivantes : `docs/patient/fiches-a-relire-2026-12.md`, sources entre crochets et décisions G1.
  // Prescripteurs et remboursement : page ameli ouverte, 4 décembre 2025. Achat sans ordonnance et 39 89 :
  // pages de Tabac Info Service sans date, lues en 2026.
  'fiche-obtenir-substituts': [assuranceMaladie(2025), tabacInfoService(2026)],
  // HAS p. 23 et 37 ; Tabac Info Service, 5 octobre 2026 ; SFT, propos de son porte-parole, novembre 2023.
  'fiche-duree-substituts': [HAS, tabacInfoService(2026), ['SFT', 2023]],
  // Notices de la pastille et du spray (base publique des médicaments, mises à jour de 2025).
  'fiche-gestes-formes-orales': [['Notices des médicaments (ANSM)', 2025]],
  // HAS p. 43 et 44 ; ameli, décembre 2025 ; HCSP, recommandation n° 3 ; Tabac Info Service, février 2026.
  'fiche-grossesse': [HAS, ['HCSP', 2021], assuranceMaladie(2025), tabacInfoService(2026)],
  // Tabac Info Service, 5 octobre 2026 ; Alcool Info Service (Santé publique France), 14 juin 2024.
  'fiche-alcool': [tabacInfoService(2026), santePubliqueFrance(2024)],
  // Tabac Info Service, 5 octobre 2026.
  'fiche-cannabis': [tabacInfoService(2026)],
};

const ecrire = (nom: string, annees: readonly number[]) => `${nom}, ${annees.join(', ')}`;

/** Les sources d'un dossier ou d'une fiche, prêtes à afficher ; vide : rien à afficher. */
export function sourcesDe(id: string): string[] {
  return (SOURCES[id] ?? []).map(([nom, annee]) => ecrire(nom, [annee]));
}

/** La page « Sources » : chaque organisme ou revue une fois, avec ses années, par ordre alphabétique. */
export function listeSources(): string[] {
  const annees = new Map<string, Set<number>>();
  for (const [nom, annee] of Object.values(SOURCES).flat()) {
    annees.set(nom, (annees.get(nom) ?? new Set<number>()).add(annee));
  }
  return [...annees.keys()]
    .sort((a, b) => a.localeCompare(b, 'fr'))
    .map((nom) => ecrire(nom, [...annees.get(nom)!].sort((a, b) => a - b)));
}

// à revalider (Thibault) : textes d'écran des sources
export const PREFIXE_SOURCES = 'D’après : ';
export const LIEN_SOURCES = 'Sources';
export const TITRE_SOURCES = 'Sources';
export const INTRO_SOURCES = 'Les sources citées à la fin des dossiers et des fiches.';

/** La ligne « D'après : … » d'un dossier ou d'une fiche, ou `null` s'il n'a pas de source. */
export function ligneSources(id: string): string | null {
  const sources = sourcesDe(id);
  return sources.length === 0 ? null : `${PREFIXE_SOURCES}${sources.join(' · ')}`;
}
