/**
 * Les sources montrées à l'écran (plan P22, S3 ; décision du 2026-12-22, « Textes » 18 ; décision du
 * 2026-12-23, point 14 : titre, date et site) : « D'après : … » en fin de dossier et en pied de fiche,
 * et la page « Sources » ouverte depuis « À propos ».
 *
 * Tout est recopié des documents du dépôt, jamais de mémoire ; chaque document dit d'où il vient. Aucun
 * lien (l'app est hors ligne) : le site s'écrit en texte. La ligne « D'après » est **dérivée** des
 * documents : organisme ou revue, et année de son document daté le plus récent (les questions-réponses
 * de Tabac Info Service sans date ne comptent pas). Un texte sans entrée n'affiche pas de ligne.
 *
 * Sans titre au dépôt, donc en forme courte : les notices des formes orales (leurs seuls intitulés sont
 * des noms de marque, que l'app n'affiche pas). La page « Le 39 89 » de Tabac Info Service, sans titre
 * relevé, n'est pas listée.
 *
 * Aucune entrée (le document d'autorité ne leur donne ni organisme ni revue) : `fiche-situations`,
 * `fiche-confiance`.
 *
 * « L4 » = `docs/patient/L4-apprendre.md` · « L4 suite » = `docs/patient/L4-apprendre-suite.md` · « L2 » =
 * `docs/patient/L2-agir.md`. Relevés, dans `docs/evidence-tabac/` : « F » =
 * `2026-12-12-sources-documentaires-L4.md` · « S » = `2026-12-13-sources-documentaires-comprendre-suite.md`
 * · « D » = `2026-12-09-sources-francaises-L2-has-sft.md` · « E » =
 * `2026-12-11-sources-documentaires-L3-ajouts.md` · « OFF » =
 * `2026-12-22-sources-officielles-alcool-cannabis.md` · « Q1 », « Q2 » =
 * `2026-12-13-rapport-openevidence-app-patient-comprendre-suite-q1.md` et `…-q2.md`.
 */

export interface DocumentSource {
  /** Nom court de l'organisme ou de la revue : celui de la ligne « D'après ». */
  readonly organisme: string;
  /** Titre du document ; absent quand le dépôt n'en donne pas d'affichable. */
  readonly titre?: string;
  readonly date: string;
  /** Année comptée dans la ligne « D'après » ; absente d'un document non daté. */
  readonly annee?: number;
  /** Domaine où le document se retrouve, en texte. */
  readonly site: string;
  /** Ce qui distingue le document au sein de l'organisme. */
  readonly precision?: string;
}

const editeur =
  (organisme: string, site: string) =>
  (titre: string, date: string, annee?: number, precision?: string): DocumentSource => ({
    organisme,
    titre,
    date,
    annee,
    site,
    precision,
  });

const has = editeur('HAS', 'has-sante.fr');
const tis = editeur('Tabac Info Service', 'tabac-info-service.fr');
const ameli = editeur('Assurance maladie (ameli)', 'ameli.fr');
const spf = editeur('Santé publique France', 'santepubliquefrance.fr');
const inca = editeur('INCa', 'cancer.fr');

/** Une question-réponse de Tabac Info Service sans date : elle ne compte pas dans « D'après ». */
const question = (titre: string) => tis(titre, 'non datée');

const TITRE_RECOMMANDATION_HAS =
  "Arrêt de la consommation de tabac : du dépistage individuel au maintien de l'abstinence en premier recours";

export const DOCUMENTS = {
  // D, D1 (et S, S1-c : la page de la même recommandation).
  'has-recommandation': has(TITRE_RECOMMANDATION_HAS, 'octobre 2014', 2014),
  // D, D2 (« Même titre — Argumentaire scientifique »).
  'has-argumentaire': has(TITRE_RECOMMANDATION_HAS, 'octobre 2014', 2014, 'argumentaire scientifique'),
  // F, F24.
  'has-dossier-patient': has('Arrêter de fumer et ne pas rechuter', '21 janvier 2014', 2014, "dossier d'information patient"),

  // F, F1.
  'tis-dependance': tis('Je me libère de ma dépendance', 'mis à jour le 5 octobre 2026', 2026),
  // F, F3, F5, F6, F13 à F17, F25, F28.
  'tis-pourquoi-on-fume': question('Pourquoi on fume'),
  'tis-envie': question("L'envie"),
  'tis-symptomes-sevrage': question('Symptômes de sevrage tabagique'),
  'tis-composition-cigarette': question("Composition d'une cigarette"),
  'tis-contenu-cigarette': question('Que contient une cigarette'),
  'tis-composition-tabac': question('Composition du tabac'),
  'tis-effets-nicotine': question('Effets de la nicotine'),
  'tis-vapoteuse-ou-pastille': question('Cigarette électronique ou pastille de nicotine'),
  'tis-recepteurs': question('Récepteurs nicotine'),
  'tis-patch-elimination': question('Patch et élimination de la nicotine'),
  // F, F33 (et D, D17).
  'tis-traitement-adapte': tis('Je choisis un traitement adapté pour arrêter de fumer', 'mis à jour le 5 octobre 2026', 2026),
  // F, F37.
  'tis-substituts': question('Substituts nicotiniques'),
  // F, F38.
  'tis-sante': tis('Je préserve ma santé', 'mis à jour le 5 octobre 2026', 2026),
  // F, F39, F41, F44, F46, F48.
  'tis-risques': question('Risques du tabac'),
  'tis-motivation': question('Je trouve ma motivation'),
  'tis-diminuer': question('Diminuer ma consommation de tabac'),
  'tis-arreter-ou-reduire': question('Arrêter ou réduire'),
  'tis-fumer-de-temps-en-temps': question('Fumer de temps en temps'),
  // F, F50 (page de Tabac Info Service reprise par Santé.fr).
  'santefr-bienfaits': {
    organisme: 'Tabac Info Service',
    titre: "Les bienfaits de l'arrêt du tabac",
    date: 'publié le 5 octobre 2026',
    annee: 2026,
    site: 'sante.fr',
    precision: 'reprise sur Santé.fr',
  },
  // F, F52 à F58.
  'tis-une-clop': question('Une clop'),
  'tis-arret-craquage': question('Arrêt craquage'),
  'tis-craquage': question('Craquage'),
  'tis-pourquoi-craque': question("Pourquoi j'ai craqué"),
  'tis-rechute': question('Rechute'),
  'tis-j-ai-craque': question("J'ai craqué"),
  'tis-rechute-apres-arret': question('Rechute après arrêt'),
  // F, F59.
  'tis-refume': tis("J'ai refumé quelques cigarettes", 'mis à jour le 14 septembre 2022', 2022),
  // E, E24.
  'tis-seul-ou-accompagne': tis("J'arrête de fumer seul ou accompagné ?", 'mis à jour le 16 décembre 2021', 2021),
  // S, S1-a.
  'tis-craintes': tis('Je surmonte mes craintes', 'mis à jour le 19 octobre 2022', 2022),
  // S, S1-b ; OFF §1.
  'tis-difficultes': tis('Je surmonte les difficultés du quotidien', 'mis à jour le 5 octobre 2026', 2026),
  // S, S2-a.
  'tis-vapoteuse': tis('Je choisis la vapoteuse', 'mis à jour le 16 février 2026', 2026),
  // S, S3-a.
  'tis-alternatives': tis('J’essaye une méthode alternative ou “naturelle”', 'mis à jour le 9 décembre 2021', 2021),
  // D, D13.
  'tis-dosage-patch': question('Dosage patch'),
  // `docs/patient/fiches-a-relire-2026-12.md`, décision G1 sur la fiche 1 : page sans date, lue en 2026.
  'tis-sans-ordonnance': tis('Médicament sans ordonnance', 'non datée, lue en 2026', 2026),

  // F, F8, F9, F11, F51, F60, F61.
  'ameli-evaluer': ameli('Évaluer sa consommation et sa motivation', '13 juin 2025', 2025),
  'ameli-risques': ameli('Tabac : quels sont les risques pour la santé ?', '17 février 2026', 2026),
  'ameli-dependant': ameli('Suis-je dépendant au tabac ?', '14 mars 2025', 2025),
  'ameli-raisons': ameli("Les bonnes raisons d'arrêter de fumer", '27 juin 2025', 2025),
  'ameli-astuces': ameli('Astuces pour arrêter de fumer : le sevrage', '4 décembre 2025', 2025),
  'ameli-tabacologue': ameli('Tabacologue', '4 décembre 2025', 2025, 'espace diabète adulte'),
  // D, D6 (la même page que F, F35).
  'ameli-prise-en-charge': ameli(
    'Arrêt du tabac : quelle prise en charge pour les substituts nicotiniques ?',
    '4 décembre 2025',
    2025,
  ),

  // F, F12 et F21.
  'spf-traitements': spf('Sevrage tabagique : quels sont les traitements efficaces', 'mis à jour le 15 octobre 2025', 2025),
  'spf-info-tabac': spf("L'info accessible à tous : tabac", 'mis à jour le 4 octobre 2024', 2024),
  // OFF §2.
  'alcool-info-service': {
    organisme: 'Santé publique France',
    titre: "Sevrage : ce qu'il faut savoir",
    date: '14 juin 2024',
    annee: 2024,
    site: 'sante.fr',
    precision: 'Alcool Info Service, sur Santé.fr',
  },

  // F, F23 et F49.
  'inca-risque': inca('Le tabac, premier facteur de risque évitable de cancers', 'mis à jour le 22 octobre 2025', 2025),
  'inca-arreter': inca('Arrêter de fumer', 'mis à jour le 30 mars 2023', 2023),

  // `docs/patient/fiches-a-relire-2026-12.md`, fiche 1, phrase 3 (décision du 2026-12-23, point 15).
  'c2s-garanties': editeur('Complémentaire santé solidaire', 'complementaire-sante-solidaire.gouv.fr')(
    'Tableau de garanties C2S',
    'janvier 2026',
    2026,
  ),

  // D, D5.
  hcsp: editeur('HCSP', 'hcsp.fr')('Avis relatif aux bénéfices-risques de la cigarette électronique', '26 novembre 2021', 2021),
  // Q1, référence 5.
  acc: editeur('American College of Cardiology', 'jacc.org')(
    '2018 ACC Expert Consensus Decision Pathway on Tobacco Cessation Treatment: A Report of the American College of Cardiology Task Force on Clinical Expert Consensus Documents',
    '2018',
    2018,
  ),
  // Q1, référence 2 (Hu et al.).
  nejm: editeur('NEJM', 'nejm.org')('Smoking Cessation, Weight Change, Type 2 Diabetes, and Mortality', '2018', 2018),
  // Q2, référence 1 (Lindson et al.).
  cochrane: editeur('Cochrane', 'cochranelibrary.com')('Electronic cigarettes for smoking cessation', '2026', 2026),
  // E, E26.
  'splf-sft': editeur('SPLF et SFT', 'tobaccopreventioncessation.com')(
    'Joint position of the French speaking society of pulmonology (SPLF) and tabacology (SFT) on e-cigarette use as a smoking cessation tool',
    '22 octobre 2020',
    2020,
  ),
  // D, D18 : la position de la SFT n'est connue que par cet entretien.
  sft: editeur('SFT', 'francais.medscape.com')(
    'Pourquoi les AMM des substituts nicotiniques doivent enfin évoluer',
    '15 novembre 2023',
    2023,
    'entretien avec son porte-parole, Medscape',
  ),
  // `2026-12-09-sources-francaises-L2-rcp.md` : notices de la base publique. Forme courte (marques).
  'notices-formes-orales': {
    organisme: 'Notices des médicaments (ANSM)',
    date: 'mises à jour de 2025',
    annee: 2025,
    site: 'base-donnees-publique.medicaments.gouv.fr',
  },
} satisfies Record<string, DocumentSource>;

type Cle = keyof typeof DOCUMENTS;

/** Identifiant de dossier ou de fiche → ses documents ; l'ordre des organismes est celui de la ligne. */
export const SOURCES: Readonly<Record<string, readonly Cle[]>> = {
  // L4 §A, écrans A1 à A7 : D1, D2 ; F1, F3, F5, F6, F13, F16, F50 ; F8, F9, F11 ; F12.
  'pourquoi-si-dur': [
    'has-recommandation', 'has-argumentaire',
    'tis-dependance', 'tis-pourquoi-on-fume', 'tis-envie', 'tis-symptomes-sevrage', 'tis-composition-cigarette',
    'tis-effets-nicotine', 'santefr-bienfaits',
    'ameli-evaluer', 'ameli-risques', 'ameli-dependant',
    'spf-traitements',
  ],
  // L4 §B, écrans B1 à B8 : D1, F24 ; F13 à F17, F25, F28, F33, F37, F38 ; F9, F35 ; F23 ; F21.
  'nicotine-et-fumee': [
    'has-recommandation', 'has-dossier-patient',
    'tis-composition-cigarette', 'tis-contenu-cigarette', 'tis-composition-tabac', 'tis-effets-nicotine',
    'tis-vapoteuse-ou-pastille', 'tis-recepteurs', 'tis-patch-elimination', 'tis-traitement-adapte',
    'tis-substituts', 'tis-sante',
    'ameli-risques', 'ameli-prise-en-charge',
    'inca-risque',
    'spf-info-tabac',
  ],
  // L4 §D, écrans D1 à D7 : D1, F24 ; F16, F38, F41, F44, F46, F48, F50, E24 ; F9, F51 ; F23, F49.
  'ce-que-l-arret-repare': [
    'has-recommandation', 'has-dossier-patient',
    'tis-effets-nicotine', 'tis-sante', 'tis-motivation', 'tis-diminuer', 'tis-arreter-ou-reduire',
    'tis-fumer-de-temps-en-temps', 'santefr-bienfaits', 'tis-seul-ou-accompagne',
    'ameli-risques', 'ameli-raisons',
    'inca-risque', 'inca-arreter',
  ],
  // L4 §F, écrans F0 à F7 : D1, F24 ; F39, F46, F52 à F59 ; F60, F61.
  'faux-pas-et-rechute': [
    'has-recommandation', 'has-dossier-patient',
    'tis-risques', 'tis-arreter-ou-reduire', 'tis-une-clop', 'tis-arret-craquage', 'tis-craquage',
    'tis-pourquoi-craque', 'tis-rechute', 'tis-j-ai-craque', 'tis-rechute-apres-arret', 'tis-refume',
    'ameli-astuces', 'ameli-tabacologue',
  ],
  // L4 suite §A, « Ce que disent les sources » et écrans : S1-a, S1-b ; D1 p. 31 (A4) ; ACC 2018 (A5) ;
  // Hu, NEJM 2018 (A7).
  'prise-de-poids': ['has-recommandation', 'tis-craintes', 'tis-difficultes', 'acc', 'nejm'],
  // L4 suite §B : S2-a, F17 ; D1 p. 22 et 39 ; D5, avis du HCSP ; revue Cochrane 2026 (B3) ; E26, position
  // de la SPLF et de la SFT (B7).
  vapoteuse: ['has-recommandation', 'hcsp', 'tis-vapoteuse', 'tis-vapoteuse-ou-pastille', 'cochrane', 'splf-sft'],
  // L4 suite §C, écrans C1 à C7 : S3-a ; D1 p. 22 (C5) ; D6, page ameli (C7).
  'methodes-alternatives': ['has-recommandation', 'tis-alternatives', 'ameli-prise-en-charge'],
  // L2 §I, « Association de formes » (HAS : combiner des formes orales aux patchs).
  'fiche-envies-matin': ['has-recommandation'],
  // L2 §I, « Association de formes ».
  'fiche-envies-soir': ['has-recommandation'],
  // L2 §I, « Signes » (listes de la HAS p. 22, l'insomnie des deux côtés).
  'fiche-sommeil': ['has-recommandation'],
  // L2 §I, « Fumer sous substitut » (HAS).
  'fiche-apres-cigarette': ['has-recommandation'],
  // L2 §I, « Ajuster selon les signes » (HAS p. 22 : le dosage s'ajuste).
  'fiche-faire-le-point': ['has-recommandation'],
  // Les six suivantes : `docs/patient/fiches-a-relire-2026-12.md`, sources entre crochets et décisions G1.
  // Prescripteurs et remboursement : page ameli D6. Achat sans ordonnance : Tabac Info Service.
  // Complémentaire santé solidaire : son tableau de garanties.
  'fiche-obtenir-substituts': ['ameli-prise-en-charge', 'tis-sans-ordonnance', 'c2s-garanties'],
  // HAS p. 23 et 37 ; D17 et D13 (Tabac Info Service) ; D18 (SFT).
  'fiche-duree-substituts': ['has-recommandation', 'tis-traitement-adapte', 'tis-dosage-patch', 'sft'],
  // Notices de la pastille et du spray (base publique des médicaments, mises à jour de 2025).
  'fiche-gestes-formes-orales': ['notices-formes-orales'],
  // HAS p. 43 et 44, et F24 ; HCSP, recommandation n° 3 ; F51 et D6 (ameli) ; S2-a.
  'fiche-grossesse': ['has-recommandation', 'has-dossier-patient', 'hcsp', 'ameli-raisons', 'ameli-prise-en-charge', 'tis-vapoteuse'],
  // OFF §1 (Tabac Info Service) et §2 (Alcool Info Service).
  'fiche-alcool': ['tis-difficultes', 'alcool-info-service'],
  // OFF §1.
  'fiche-cannabis': ['tis-difficultes'],
};

/** Les documents d'un dossier ou d'une fiche ; vide : rien à afficher. */
export function documentsDe(id: string): DocumentSource[] {
  return (SOURCES[id] ?? []).map((cle) => DOCUMENTS[cle]);
}

/** Les sources d'un dossier ou d'une fiche en forme courte, dérivées de ses documents. */
export function sourcesDe(id: string): string[] {
  const annees = new Map<string, number>();
  for (const { organisme, annee } of documentsDe(id)) {
    annees.set(organisme, Math.max(annee ?? 0, annees.get(organisme) ?? 0));
  }
  return [...annees].map(([organisme, annee]) => (annee ? `${organisme}, ${annee}` : organisme));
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
