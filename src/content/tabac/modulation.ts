/**
 * Protocole de modulation des substituts nicotiniques, en voix patient
 * (plans/P4/S1.md ; autorité : `docs/patient/L2-agir.md`, §H > §I > §A à §G).
 *
 * Un fichier de données, aucun écran : S3 affiche les sections, S4 cite les fiches.
 * Règles d'écriture : vouvoiement, phrases courtes, aucune marque, aucune dose (ni mg, ni
 * dose de départ, ni dose cible, ni plafond), aucun constat sur la personne ou son
 * traitement (l'app ne les connaît pas), aucun pourcentage. Contrôlé par `controleTextes.ts`.
 *
 * Arbitrage de Thibault (§H n° 1) : l'ajustement par quart ou demi-patch est contraire aux
 * notices (découpe hors AMM), assumé. Ne pas le « corriger » ici.
 *
 * Chaque bloc de texte est marqué `// à revalider (Thibault)` : relecture à l'écran en fin
 * de vague 3 du plan P4. Sont validés : la phrase « trop de nicotine » du 2026-12-22
 * (`docs/decisions/2026-12-22-app-patient-corrections-audit.md`, « Textes » 13) ; la découpe, le 3114, les
 * médicaments et les mots de tous les jours des listes de signes, du 2026-12-23
 * (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, points 2, 4, 6 et 11).
 */

export type SectionId =
  | 'associer'
  | 'observer'
  | 'ajuster'
  | 'dans-le-temps'
  | 'limites'
  | 'idees-fausses';

/**
 * Un corps de section est une suite de blocs ; un écran sait rendre chaque type
 * de bloc sans connaître le contenu.
 */
export type Bloc =
  | { type: 'paragraphe'; texte: string }
  /** `ordonnee` : les puces se lisent dans l'ordre (règles successives). */
  | { type: 'liste'; titre?: string; items: string[]; ordonnee?: boolean }
  /** Renvoi vers un outil du registre `outils.ts` (id d'outil). */
  | { type: 'renvoi-outil'; outilId: string; libelle: string };

export interface SectionProtocole {
  id: SectionId;
  titre: string;
  /** Une ligne, pour la carte. */
  accroche: string;
  corps: Bloc[];
}

// ---------------------------------------------------------------------------
// Listes exportées à part : S2 et S3 les citent sans passer par la section.
// ---------------------------------------------------------------------------

/**
 * Signes de sous-dosage : la liste de la HAS (recommandation d'octobre 2014, p. 22, grade B) —
 * `docs/evidence-tabac/2026-12-09-sources-francaises-L2-has-sft.md`, question 2 —, dans son ordre et sans
 * rien retirer, un terme dit en mots de tous les jours : « fébrilité » → « nervosité, agitation ».
 * L'insomnie figure aussi dans la liste de surdosage.
 */
// « nervosité, agitation » : validé (Thibault, 2026-12-23) ; le reste, à revalider
export const SIGNES_MANQUE = {
  titre: "Signes d'un manque de nicotine",
  items: [
    'troubles de l’humeur',
    'insomnie',
    'irritabilité',
    'frustration',
    'colère',
    'anxiété',
    'difficultés de concentration',
    'augmentation de l’appétit',
    'nervosité, agitation',
    'persistance des pulsions à fumer, voire prise persistante de cigarettes',
  ],
};

/**
 * Signes de surdosage : la liste de la HAS (même passage, p. 22), deux termes dits en mots de tous les
 * jours : « céphalées » → « maux de tête », « lipothymies » → « impression de malaise, tête qui tourne ».
 */
// ces deux termes : validés (Thibault, 2026-12-23) ; le reste, à revalider
export const SIGNES_EXCES = {
  titre: "Signes d'un excès de nicotine",
  items: [
    'palpitations',
    'maux de tête',
    'bouche « pâteuse »',
    'diarrhée',
    'nausées',
    'impression de malaise, tête qui tourne',
    'insomnie',
  ],
};

/** Situations où l'on demande conseil avant d'ajuster seul (§E, corrigé par le §I). */
// à revalider (Thibault)
export const SITUATIONS_RENVOI = [
  {
    situation: 'Grossesse',
    message:
      'les substituts sont possibles et préférables à la cigarette. Le choix et le réglage se font avec une sage-femme ou un médecin.',
  },
  {
    situation: 'Allaitement',
    message: 'les substituts sont possibles ; demandez conseil.',
  },
  {
    situation: 'Problème cardiaque récent',
    message: 'les substituts restent souvent utiles, mais c’est le médecin qui les règle.',
  },
  {
    situation: 'Avant 18 ans',
    message: 'voyez un professionnel de santé.',
  },
  {
    situation: 'Suivi pour un trouble psychique',
    message:
      'prévenez votre psychiatre ou votre médecin : arrêter de fumer peut modifier l’effet de certains traitements.',
  },
  {
    situation: 'Épilepsie, maladie sévère des reins ou du foie',
    message: 'demandez l’avis d’un professionnel de santé avant d’ajuster seul.',
  },
];

/**
 * Médicaments dont l'effet change à l'arrêt du tabac (liste tirée des RCP, §I ; sans la warfarine,
 * absente de tous les RCP lus). Ce sont les composés de la fumée, pas la nicotine, qui en sont la
 * cause : les substituts n'empêchent pas le changement. Méthadone et ropinirole : RCP et notices
 * (`docs/evidence-tabac/2026-12-09-sources-francaises-L2-rcp.md`), revérifiés en novembre 2026.
 */
// méthadone, ropinirole et la consigne : validés (Thibault, 2026-12-23) ; le reste, à revalider
export const MEDICAMENTS_A_SIGNALER = {
  introduction:
    'Arrêter de fumer change la façon dont le corps élimine certains médicaments, avec ou sans substituts.',
  liste: [
    { nom: 'théophylline', usage: 'asthme' },
    { nom: 'clozapine', usage: 'schizophrénie' },
    { nom: 'olanzapine', usage: 'schizophrénie ou troubles de l’humeur' },
    { nom: 'insuline', usage: 'diabète' },
    { nom: 'méthadone', usage: 'traitement de substitution aux opiacés' },
    { nom: 'ropinirole', usage: 'maladie de Parkinson' },
  ],
  consigne:
    'Prévenez votre médecin ou votre pharmacien avant d’arrêter, ou si vous fumez nettement moins. Ne modifiez rien vous-même. Cette liste n’est pas complète : dites-lui tout ce que vous prenez, surtout un traitement psychiatrique.',
};

/**
 * Signes qui font consulter (§E ; enfant : notices et RCP, §I). Les idées suicidaires ont leur propre
 * phrase, en tête de l'encadré d'urgence : elles ne se rangent jamais sous « voyez rapidement ».
 */
// `suicide` : validé (Thibault, 2026-12-23) ; le reste, à revalider
export const SIGNES_URGENCE = {
  suicide: {
    texte:
      'Idées suicidaires : appelez le 3114, gratuit, jour et nuit. En danger immédiat : le 15 ou le 112.',
  },
  urgence: {
    titre: 'Appelez le 15 ou le 112',
    items: [
      'douleur dans la poitrine',
      'malaise',
      'essoufflement brutal',
      'gonflement du visage ou gêne pour respirer',
      'convulsion',
    ],
  },
  rapidement: {
    titre: 'Voyez rapidement un médecin ou un pharmacien',
    items: [
      'palpitations',
      'nausées, vomissements, vertiges',
      'éruption étendue',
      'humeur très basse',
    ],
  },
  enfant: {
    titre: 'Un enfant et un patch',
    texte:
      'Si un enfant a avalé, sucé ou s’est appliqué un patch, retirez-le et appelez le 15 ou le centre antipoison.',
  },
};

/** Idées fausses et le fait à leur opposer (§A, §I). */
// à revalider (Thibault) — sauf le `fait` de la première idée, validé à la gate G1 de L4.
export const IDEES_FAUSSES = [
  {
    idee: 'On devient dépendant aux substituts.',
    // Texte validé (G1 du 2026-12-12, n° 7 : remplacé), `docs/patient/L4-apprendre.md` §B, « La
    // phrase de `IDEES_FAUSSES` sur la forme continue ». L'ancienne fin (« une forme continue + une
    // forme ponctuelle casse ce cycle… s'apaise, et la dépendance avec lui ») était sans source ; la
    // combinaison est passée à l'écran B7 du dossier « Nicotine et fumée ».
    fait: 'Cela arrive rarement, et c’est beaucoup moins risqué que de reprendre la cigarette. Même utilisés longtemps, les substituts n’ont pas montré de danger : ils sont moins nocifs que de continuer à fumer. Ils libèrent la nicotine lentement, sans les à-coups de la cigarette, ce qui explique qu’ils accrochent beaucoup moins.',
  },
  {
    idee: 'La nicotine, c’est toxique.',
    fait: 'La nicotine est ce qui entretient la dépendance à la cigarette, mais ce n’est pas elle qui rend le tabac dangereux : ce sont la combustion et les produits de la fumée. Fumer est dangereux pour la santé ; les substituts, utilisés comme prévu, n’apportent pas ces dangers.',
  },
  {
    idee: 'Il ne faut jamais fumer avec un patch.',
    fait: 'Fumer sous substitut signale le plus souvent un manque, pas une faute. Une cigarette n’est pas une raison de retirer le patch : elle invite à regarder comment ajuster. On peut même commencer son sevrage ainsi, en associant encore quelques cigarettes aux substituts (patch et formes orales), puis les réduire progressivement.',
  },
  {
    idee: 'Il faut y arriver par la volonté, sans aide.',
    fait: 'La volonté compte, mais la dépendance est aussi physique. Les substituts et l’accompagnement d’un soignant augmentent les chances d’arrêter : demander de l’aide n’est pas un aveu de faiblesse.',
  },
  {
    idee: 'J’ai déjà rechuté, donc ça ne marchera pas.',
    fait: 'Beaucoup de personnes arrêtent après plusieurs tentatives. Chaque essai apprend quelque chose : ce qui a aidé, ce qui était difficile, ce qui a fait reprendre.',
  },
];

/**
 * La découpe du patch : l'écran « ajuster » la montre entre les règles et le patch à manipuler.
 * Source : argumentaire de la HAS, octobre 2014, p. 267, **accord d'experts** (« Il est possible de
 * fractionner les doses de patchs […] couper les patchs en deux ou plus »), absent du texte des
 * recommandations : ne jamais écrire que la HAS le recommande.
 */
// validé (Thibault, 2026-12-23)
export const PHRASE_DECOUPE =
  'Les notices ne prévoient pas de couper les patchs. Des experts réunis par la HAS l’admettent pour ajuster la dose (2014). Certains patchs ne se coupent pas : demandez à votre pharmacien.';

// ---------------------------------------------------------------------------
// Les six sections, dans l'ordre. Identifiants figés : S2 et S3 s'y réfèrent.
// ---------------------------------------------------------------------------

export const SECTIONS_PROTOCOLE: SectionProtocole[] = [
  {
    id: 'associer',
    titre: 'Associer deux formes',
    accroche: 'Un patch pour le fond, une forme orale pour l’envie du moment.',
    corps: [
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Le patch donne un fond stable de nicotine, mais il met du temps à agir. Les formes orales (gomme, pastille, comprimé, spray) agissent vite : elles répondent à l’envie qui arrive d’un coup.',
      },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte: 'Associer deux formes aide davantage de personnes à arrêter qu’une seule forme.',
      },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Cette association se prévoit avec l’avis d’un professionnel de santé : parlez-en à votre pharmacien ou à votre médecin.',
      },
    ],
  },
  {
    id: 'observer',
    titre: 'Observer',
    accroche: 'Reconnaître un manque ou un excès de nicotine.',
    corps: [
      {
        type: 'paragraphe',
        // première phrase : à revalider (Thibault) ; la suite : validée (Thibault, 2026-12-22)
        texte:
          'Manquer de nicotine est fréquent. En avoir trop est rare. Les signes sont désagréables et passent en revenant à l’étape précédente. Les signes qui demandent un avis rapide sont dans « Les limites ».',
      },
      { type: 'liste', titre: SIGNES_MANQUE.titre, items: SIGNES_MANQUE.items },
      { type: 'liste', titre: SIGNES_EXCES.titre, items: SIGNES_EXCES.items },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'L’insomnie figure dans les deux listes : elle peut venir d’un manque comme d’un excès. Un signe seul ne prouve rien. C’est l’ensemble des signes, sur plusieurs jours, qui oriente.',
      },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Le café agit plus fort à l’arrêt du tabac. Agitation ou mauvais sommeil peuvent en venir.',
      },
    ],
  },
  {
    id: 'ajuster',
    titre: 'Ajuster',
    accroche: 'Dans quel sens et à quel rythme moduler.',
    corps: [
      {
        type: 'liste',
        titre: 'Les repères, dans l’ordre',
        ordonnee: true,
        items: [
          // à revalider (Thibault)
          'Après un changement, attendez deux à trois jours avant de juger.',
          // à revalider (Thibault)
          'Si l’envie de fumer persiste, ou si vous fumez plus que vous ne le souhaitez, sans signe d’excès : augmentez d’un quart ou d’un demi-patch. Le plus souvent, cela traduit un manque.',
          // à revalider (Thibault)
          'Si des signes d’excès apparaissent : revenez à l’étape précédente.',
          // à revalider (Thibault)
          'Si le patch est mal toléré la nuit (sommeil perturbé, rêves intenses) : retirez-le au coucher, ou diminuez-le.',
          // à revalider (Thibault)
          'C’est le ressenti qui guide. En cas de doute, voyez votre soignant.',
        ],
      },
      { type: 'paragraphe', texte: PHRASE_DECOUPE },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Rangez les morceaux de patch et les patchs usagés hors de portée des enfants. Pliez un patch usagé en deux, côté collant à l’intérieur, avant de le jeter.',
      },
    ],
  },
  {
    id: 'dans-le-temps',
    titre: 'Dans le temps',
    accroche: 'Une cigarette, la durée, diminuer, reprendre.',
    corps: [
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Une cigarette fumée sous substituts n’est pas une raison de les retirer : on les garde et on continue.',
      },
      {
        type: 'renvoi-outil',
        outilId: 'outil-faux-pas',
        libelle: 'Si j’ai un écart — le plan de secours',
      },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Les substituts s’utilisent dans la durée : il n’y a jamais d’urgence à les arrêter. On prend le temps qu’il faut, et la suite se décide avec le soignant.',
      },
      {
        type: 'paragraphe',
        // première phrase validée par Thibault le 2026-12-22 ; la suite, à revalider
        texte:
          'Pour arrêter les substituts, il est conseillé de baisser peu à peu. Si l’envie de fumer, l’irritabilité ou le mauvais sommeil reviennent après une baisse, revenir à l’étape précédente n’est pas un échec.',
      },
      {
        type: 'paragraphe',
        // à revalider (Thibault)
        texte:
          'Reprendre après une rechute fait partie du parcours, et c’est un apprentissage : on a appris à utiliser des outils, ce qui était difficile, ce qui a fait reprendre. On en tire des leçons et on s’adapte pour la suite.',
      },
    ],
  },
  {
    id: 'limites',
    titre: 'Les limites',
    accroche: 'Quand demander conseil avant d’ajuster seul.',
    corps: [
      {
        type: 'liste',
        titre: 'Demandez conseil avant d’ajuster seul',
        items: SITUATIONS_RENVOI.map((s) => `${s.situation} : ${s.message}`),
      },
      { type: 'paragraphe', texte: MEDICAMENTS_A_SIGNALER.introduction },
      {
        type: 'liste',
        titre: 'Certains médicaments',
        items: MEDICAMENTS_A_SIGNALER.liste.map((m) => `${m.nom} (${m.usage})`),
      },
      { type: 'paragraphe', texte: MEDICAMENTS_A_SIGNALER.consigne },
      { type: 'paragraphe', texte: SIGNES_URGENCE.suicide.texte },
      { type: 'liste', titre: SIGNES_URGENCE.urgence.titre, items: SIGNES_URGENCE.urgence.items },
      {
        type: 'liste',
        titre: SIGNES_URGENCE.rapidement.titre,
        items: SIGNES_URGENCE.rapidement.items,
      },
      { type: 'paragraphe', texte: SIGNES_URGENCE.enfant.texte },
    ],
  },
  {
    id: 'idees-fausses',
    titre: 'Idées fausses',
    accroche: 'Cinq idées répandues, et ce que disent les sources.',
    corps: IDEES_FAUSSES.flatMap((i): Bloc[] => [
      { type: 'paragraphe', texte: `« ${i.idee} »` },
      { type: 'paragraphe', texte: i.fait },
    ]),
  },
];
