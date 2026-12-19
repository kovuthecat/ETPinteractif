import type { ModuleId } from '../../features/types';
import type { PilierId, SituationDef } from './situations';

/**
 * Données du module « Stratégies & outils » (plans/boite-a-outils/S2.md).
 * Les 14 outils sont transcrits verbatim depuis le rapport OpenEvidence adapté —
 * ne pas reformuler `principe` / `proposition` / `consigneFiche` sans repasser par le plan.
 */

export type Preuve = 'demontree' | 'experts';

export const PREUVE_LABELS: Record<Preuve, string> = {
  demontree: 'Efficacité démontrée dans les études',
  experts: 'Recommandé par les experts en tabacologie',
};

/**
 * Champs communs à tous les outils. Un outil est soit **partagé** (consultation et app patient :
 * `OutilPartage`, niveau de preuve obligatoire), soit **réservé à l'app** (`OutilReserveApp`,
 * niveau de preuve facultatif) — P13/S6, `docs/patient/L3-jouer.md`, « Ce que le code devra
 * savoir » (arbitrage n° 1, réponse d : « Jouer » n'affiche aucune étiquette de preuve).
 */
interface OutilBase {
  /** = id d'illustration (public/illustrations/tabac/<id>.png). */
  id: string;
  titre: string;
  accroche: string; // 1 ligne, carte
  situations: string[]; // ids de situations.ts
  transverse?: boolean; // affiché quel que soit le filtre
  // Pertinence par pilier (E4, plans/revue-chrome-2026-07/S7.md) : sert au TRI, pas au
  // filtre — un outil transverse ou déjà rattaché à la situation reste affiché même sans
  // `piliers` ; ce champ ne fait que le faire remonter en tête quand il matche le pilier
  // de la situation active. Renseigné seulement quand la dominante est claire (piliers
  // uniques des `situations` liées, ou choix explicite du plan) ; laissé vide sinon pour
  // ne pas trancher une pertinence clinique ambiguë seul.
  piliers?: PilierId[];
  principe: string; // 1-2 phrases, panneau détail
  proposition: string; // « Comment le proposer » — formulation patient
  consigneFiche: string; // 1 ligne, fiche imprimée
  renvoi?: { id: ModuleId; label: string };
  // Ouvre l'outil interactif (registre `OUTILS_INTERACTIFS`, S1/OI1) au lieu d'un simple
  // détail. Valeurs posées progressivement : `vague4d`/`respiration` existent déjà ; les
  // 11 autres sont posées en OI3 (S1) au fil des sessions Vague 2 (S2-S7) qui remplissent
  // le composant correspondant — cf. plans/outils-interactifs-2026-07/index.md.
  interactif?:
    | 'vague4d'
    | 'respiration'
    | 'si-alors'
    | 'tirelire'
    | 'place-nette'
    | 'mains-bouche'
    | 'anti-ennui'
    | 'routine'
    | 'bouger'
    | 'surfer'
    | 'plan-secours'
    | 'refus'
    | 'journal';
}

/** Outil partagé entre la consultation et l'app patient : son niveau de preuve s'affiche partout. */
export interface OutilPartage extends OutilBase {
  reserveApp?: false;
  preuve: Preuve;
}

/**
 * Outil réservé à l'app patient (docs/decisions/2026-12-13-app-patient-mini-jeux-envie.md) : la
 * consultation (boîte à outils, livret remis au patient) l'écarte via `outilsDeConsultation` ;
 * l'app patient, elle, voit tous les outils. Sans `preuve`, sa carte n'affiche aucune ligne de
 * niveau de preuve.
 */
export interface OutilReserveApp extends OutilBase {
  reserveApp: true;
  preuve?: Preuve;
}

export type Outil = OutilPartage | OutilReserveApp;

export const OUTILS: Outil[] = [
  {
    id: 'outil-vague-4d',
    titre: 'Laisser passer la vague — les 4D',
    // Texte validé à la G1 du 2026-12-12 (docs/patient/L4-apprendre.md §C, en bloc) : l'outil ne
    // donne plus de durée à l'envie ni ne promet sa redescente. Garde-fou : outils.test.ts.
    accroche: "L'envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir.",
    situations: [],
    transverse: true,
    piliers: ['physique'], // envie/craving = signe physique du manque
    principe:
      "Une envie de fumer monte, atteint un pic, puis finit par redescendre, même sans fumer, même si elle peut revenir. Les 4D — Différer, Détourner l'attention, se Détendre, boire De l'eau — aident à tenir pendant ce temps.",
    proposition:
      "Quand l'envie arrive, ne luttez pas de front : choisissez un des 4D et laissez passer le pic avec lui. Si l'envie revient, recommencez, ou essayez un autre D.",
    preuve: 'experts',
    consigneFiche: "Différer · Détourner · Détendre · D'eau — l'envie monte, puis finit par redescendre.",
    interactif: 'vague4d',
  },
  {
    id: 'outil-si-alors',
    titre: 'Mes plans “SI… ALORS…”',
    accroche: "Décider sa parade à l'avance, pour ne pas avoir à décider au moment critique.",
    situations: [],
    transverse: true,
    piliers: ['psychologique', 'comportementale'], // parade préparée : utile aux déclencheurs émotionnels comme aux automatismes
    // Atténué en P18/S4 (planche 10 de `design/maquettes/corrections-revue.html`, texte et étiquette) :
    // `docs/patient/L3-tenir.md`, « Textes atténués (P18) ».
    principe:
      "Pré-programmer une réponse précise pour chaque situation à risque évite d'avoir à décider au moment où l'envie arrive. Cette technique a été étudiée pour l'arrêt du tabac.",
    proposition:
      "Formulez 3 à 5 plans précis : “SI un collègue me propose une cigarette, ALORS je réponds : non merci — et je prends un verre d'eau.” “SI l'envie monte après le repas, ALORS je sors marcher 5 minutes.” Écrivez-les, et relisez-les chaque matin les premières semaines.",
    preuve: 'experts',
    consigneFiche: "J'écris 3 à 5 plans “SI… ALORS…” et je les relis chaque matin.",
    interactif: 'si-alors',
  },
  // P19/S2 — « Mes pensées-pièges » (docs/decisions/2026-12-19-app-patient-pensees-pieges.md, points 4
  // et 5). Réservé à l'app (la consultation le filtre par `outilsDeConsultation`), sans niveau de preuve
  // ni `interactif` : l'app le câble elle-même (src/patient/pensees/). Placé ICI, juste après « Mes plans
  // “SI… ALORS…” », parce que « Pour la prochaine fois » suit l'ordre de `OUTILS` (`rangerEnDeuxTemps`).
  // Titre et accroche : docs/patient/pensees-pieges.md, « Titre et accroche », mot pour mot.
  {
    id: 'outil-pensees-pieges',
    titre: 'Mes pensées-pièges',
    accroche: 'Préparer à froid une réponse aux pensées qui poussent à fumer.',
    situations: [],
    transverse: true,
    reserveApp: true,
    piliers: ['psychologique', 'comportementale'], // ceux de « Mes plans SI… ALORS… », son voisin
    // à revalider (Thibault) : principe, proposition et consigne, repris de phrases de l'introduction
    // du doc (« Introduction »), que le doc ne donne pas pour ces champs.
    principe:
      "Ces pensées sont normales. Le but n'est pas de les faire disparaître, mais de préparer une réponse à vous dire la prochaine fois qu'elles arrivent.",
    proposition:
      'Cochez les pensées que vous reconnaissez, deux ou trois au plus, puis choisissez ou écrivez une réponse à chacune.',
    consigneFiche: 'Je prépare à froid une réponse aux pensées qui poussent à fumer.',
  },
  {
    id: 'outil-bouger',
    titre: 'Bouger 10 minutes',
    accroche: "L'effet anti-envie le plus rapide : le corps en mouvement.",
    situations: ['craving', 'stress', 'ennui', 'stimulation', 'deprime', 'fringales'],
    principe:
      "Un exercice bref — même 10 minutes de marche rapide — fait nettement baisser l'envie de fumer, avec un effet qui persiste 20 à 30 minutes après l'effort.",
    proposition:
      "Quand l'envie est forte : sortez marcher d'un bon pas 10 minutes, ou montez et descendez un escalier 3-4 fois. Si vous ne pouvez pas bouger : serrez fort les poings et les bras 10 secondes, relâchez, recommencez 5 fois.",
    preuve: 'demontree',
    consigneFiche: "Envie forte → 10 min de marche rapide, un escalier, ou 5 contractions des poings.",
    interactif: 'bouger',
  },
  {
    id: 'outil-respiration',
    titre: 'Respirer pour redescendre',
    // Accroche et consigne atténuées en P18/S4 (planche 10) : un seul rythme, le 5 s / 5 s que l'outil
    // lance ; la consultation garde son sélecteur à deux rythmes (`RespirationGuidee`).
    accroche: 'Quelques minutes de respiration lente aident à redescendre.',
    situations: ['stress', 'anxiete', 'nervosite', 'irritabilite'],
    piliers: ['psychologique'], // apaisement émotionnel (stress/anxiété) — devant en priorité sur ces situations
    principe:
      "La respiration lente active le système d'apaisement du corps. Rappel utile : la cigarette ne réduit pas le stress — elle soulage le manque qu'elle a elle-même créé ; après le sevrage, le niveau de stress de fond diminue chez la plupart des personnes.",
    proposition: 'Inspirez et expirez lentement, 5 secondes chacun, quelques minutes.',
    preuve: 'experts',
    consigneFiche: 'Inspirez et expirez lentement, 5 secondes chacun, quelques minutes.',
    renvoi: { id: 'soulagement', label: 'Pourquoi la cigarette ne détend pas vraiment' },
    interactif: 'respiration',
  },
  {
    id: 'outil-surfer',
    titre: "Surfer sur l'envie",
    accroche: "Laisser l'envie être là, sans lui obéir ni la chasser.",
    situations: ['anxiete', 'craving', 'manque'],
    principe:
      "Une envie monte, atteint un pic, puis finit par redescendre, même si elle peut revenir. La laisser être là, sans lui obéir et sans chercher à la chasser, aide à ne pas fumer.",
    proposition:
      "Quand l'envie arrive, arrêtez-vous un instant et dites-vous : “Je ressens une envie. Elle est là.” Nommez ce qui vient avec elle : de la tension, de l'ennui, de la colère, de la fatigue… Cherchez où elle se loge dans le corps — gorge serrée, mains agitées, poitrine — et laissez-la là, sans lutter et sans lui obéir. Si une pensée insiste, dites-vous : “j'ai la pensée que…”, sans discuter avec elle. Vous pouvez aussi faire autre chose pendant qu'elle est là. Chaque fois, vous vous entraînez à laisser passer une envie sans y obéir.",
    preuve: 'experts',
    consigneFiche: "Je nomme l'envie, je la sens dans le corps, je la laisse être là sans fumer.",
    interactif: 'surfer',
  },
  {
    id: 'outil-place-nette',
    titre: 'Faire place nette',
    accroche: "Ce qu'on ne voit plus déclenche moins l'envie.",
    situations: ['cafe', 'repas', 'voiture'],
    piliers: ['comportementale'], // retrait des déclencheurs = automatisme du quotidien
    principe:
      "Chaque objet ou lieu associé à la cigarette est un déclencheur. Les retirer du champ de vision désamorce l'automatisme avant qu'il ne se lance.",
    proposition:
      "Rangez cendriers et briquets hors de vue, videz la voiture (cendrier, boîte à gants) et mettez des pastilles à la menthe à la place. Le jour de l'arrêt, ne gardez plus de cigarettes à la maison. L'objectif est que la situation ne “propose” plus la cigarette.",
    preuve: 'experts',
    consigneFiche: 'Cendriers, briquets, paquets : hors de vue — maison et voiture.',
    interactif: 'place-nette',
  },
  {
    id: 'outil-routine',
    titre: 'Casser la routine',
    accroche: 'Changer un détail du rituel suffit souvent à désamorcer le geste.',
    situations: ['cafe', 'repas', 'pause', 'voiture', 'telephone'],
    piliers: ['comportementale'], // rupture de routine = automatisme du quotidien
    principe:
      "Le café, la fin du repas ou la pause déclenchent la cigarette parce qu'ils forment une séquence automatique. Modifier un élément de la séquence — lieu, ordre, boisson — casse l'enchaînement.",
    proposition:
      "Prenez votre café dans une autre pièce, debout, ou remplacez-le par un thé les 2-3 premières semaines. Dès la dernière bouchée du repas, levez-vous de table : brossage de dents, vaisselle, 5 minutes dehors. Prenez vos pauses dans un lieu où on ne peut pas fumer. Au bout de quelques jours, le café ou le repas redeviennent des plaisirs indépendants de la cigarette.",
    preuve: 'experts',
    consigneFiche: 'Je change un détail de chaque rituel : lieu, ordre, boisson.',
    interactif: 'routine',
  },
  {
    id: 'outil-mains-bouche',
    titre: 'Occuper les mains et la bouche',
    accroche: 'Un geste de remplacement, incompatible avec la cigarette.',
    situations: ['fringales', 'ennui', 'telephone', 'craving', 'cafe'],
    principe:
      "La cigarette occupe la main et la bouche : lui substituer un autre geste comble le vide sensoriel pendant que l'envie redescend.",
    proposition:
      "Gardez à portée de main : chewing-gum sans sucre, balle anti-stress, grand verre d'eau à boire par petites gorgées, un stylo à manipuler. Occupez la main qui tenait la cigarette.",
    preuve: 'experts',
    consigneFiche: "Chewing-gum, balle anti-stress, grand verre d'eau.",
    interactif: 'mains-bouche',
  },
  {
    id: 'outil-journal',
    titre: "Une semaine d'observation",
    accroche: 'Repérer ses automatismes pour préparer ses parades.',
    situations: [],
    transverse: true,
    principe:
      "Noter chaque cigarette avec son contexte fait apparaître les schémas répétitifs — c'est la première étape recommandée pour planifier des alternatives ciblées.",
    proposition:
      "Pendant une semaine, avant un arrêt ou pour fumer moins, notez chaque cigarette : l'heure, où vous êtes, ce que vous faites, ce que vous ressentez. Vous verrez vos situations à risque se dessiner — ce sont elles qu'on équipera d'une parade.",
    preuve: 'experts',
    consigneFiche: 'Une semaine : je note chaque cigarette (quand, où, avec quoi, en ressentant quoi).',
    interactif: 'journal',
  },
  {
    id: 'outil-refus',
    titre: 'Ma phrase de refus',
    accroche: 'Une réponse courte, ferme, préparée à l\'avance.',
    situations: ['social', 'alcool', 'pause'],
    piliers: ['comportementale'], // pression sociale = automatisme du quotidien
    principe:
      "La pression sociale — l'offre de cigarette, l'ambiance festive — est un déclencheur majeur. Une phrase de refus préparée évite d'avoir à improviser au moment vulnérable. Vigilance particulière avec l'alcool, qui baisse la garde : les premières semaines, mieux vaut le limiter.",
    proposition:
      "Préparez votre réponse avant la soirée : “Non merci, j'ai arrêté”, ou “non merci, je fume moins en ce moment”. Courte, ferme, sans justification. Gardez un verre non alcoolisé en main — ça occupe le geste. Si l'envie monte, éloignez-vous quelques minutes. Chaque soirée tenue affaiblit l'association.",
    preuve: 'experts',
    consigneFiche: '“Non merci.” Court, ferme, préparé à l\'avance.',
    interactif: 'refus',
  },
  {
    id: 'outil-recompense',
    titre: 'Se récompenser — la tirelire',
    accroche: 'Remplacer la récompense de la cigarette par de vraies récompenses.',
    situations: ['plaisir', 'deprime', 'stimulation'],
    piliers: ['psychologique'], // fonction de la cigarette (récompense/humeur)
    principe:
      "Le cerveau était habitué à une “récompense” nicotinique répétée. Les premières semaines, planifier des plaisirs de remplacement — et matérialiser l'argent économisé — soutient la motivation. Ce n'est pas du luxe, c'est une stratégie.",
    proposition:
      "Chaque jour, prévoyez au moins un petit plaisir : un bon repas, un bain, un épisode de votre série, un appel à un ami. Et chaque soir, mettez de côté l'argent des cigarettes du jour ; au bout d'une semaine, offrez-vous quelque chose avec. Voir la somme grandir est un moteur puissant.",
    preuve: 'experts',
    consigneFiche: "L'argent des cigarettes va dans une tirelire ; chaque semaine, un plaisir.",
    interactif: 'tirelire',
  },
  {
    id: 'outil-anti-ennui',
    titre: 'La liste anti-ennui',
    accroche: "L'envie a besoin de vide pour s'installer.",
    situations: ['ennui', 'stimulation', 'telephone'],
    principe:
      "L'ennui est un piège classique : la cigarette remplissait un vide de temps et de sensations. Une liste d'activités courtes, préparée à l'avance, évite de rester inactif face à une envie.",
    proposition:
      "Préparez une liste de 10 activités de 5 à 15 minutes : appeler quelqu'un, ranger un tiroir, arroser les plantes, s'étirer, écouter un podcast, marcher en mâchant un chewing-gum… Affichez-la sur le frigo et dans le téléphone, et piochez dedans dès que l'ennui s'installe.",
    preuve: 'experts',
    consigneFiche: 'Ma liste de 10 activités courtes, affichée sur le frigo et dans le téléphone.',
    interactif: 'anti-ennui',
  },
  {
    id: 'outil-faux-pas',
    titre: "Si j'ai un écart — le plan de secours",
    accroche: "Un faux pas n'est pas une rechute — à condition de savoir quoi faire juste après.",
    situations: [],
    transverse: true,
    principe:
      "Fumer une cigarette pendant le sevrage n'efface rien de ce qui est acquis. Ce qui transforme un écart en rechute, c'est la pensée “tout est foutu”. La plupart des ex-fumeurs ont connu des faux pas en chemin ; ce qui compte, c'est le geste d'après.",
    // Atténué en P18/S4 (planche 10).
    proposition:
      "Préparez, avant le jour J, un plan de secours en 3 gestes : 1. Je me débarrasse de ce qui reste (paquet, briquet). 2. J'appelle quelqu'un — un proche, mon soignant, le 39 89. 3. Je relis mes raisons. Si j'utilise des substituts, je les continue comme avant. Comprendre ce qui a déclenché l'écart, sans me blâmer, prépare la suite.",
    preuve: 'experts',
    consigneFiche: "Un écart n'est pas une rechute : je jette le paquet, j'appelle, je relis mes raisons.",
    interactif: 'plan-secours',
  },
  {
    id: 'outil-substituts',
    titre: 'Traiter le manque — les substituts',
    accroche: 'Les signes physiques du manque se traitent — c\'est le rôle des substituts.',
    situations: ['manque', 'irritabilite', 'nervosite', 'concentration', 'sommeil', 'fringales', 'craving'],
    piliers: ['physique'], // signes du manque = pilier physique
    principe:
      "Irritabilité, nervosité, troubles de la concentration ou du sommeil, fringales : ces signes traduisent le manque de nicotine. Bien dosés, les substituts les réduisent nettement, et les autres outils marchent mieux avec eux.",
    proposition:
      "Le patch assure un fond stable toute la journée ; une forme orale (gomme, pastille, spray) répond aux pics d'envie. Le bon dosage est celui qui fait disparaître les signes de manque — il s'ajuste, avec un professionnel.",
    preuve: 'demontree',
    consigneFiche: "Patch pour le fond + forme orale pour les pics d'envie.",
    renvoi: { id: 'substituts', label: 'Voir les substituts et la titration' },
  },
  // G1 du 2026-12-14 — texte validé, recopié mot pour mot de docs/patient/L3-jouer.md (« Le texte
  // de l'outil »). Réservé à l'app (la consultation ne le montre pas), sans niveau de preuve
  // (arbitrage n° 1, d), sans `interactif` : il n'entre pas dans le registre partagé avec la
  // consultation ; l'app le câble elle-même (src/patient/jouer/).
  {
    id: 'outil-jouer',
    titre: 'Jouer',
    accroche: "Faire autre chose pendant que l'envie est là : un petit jeu, pour les yeux et les mains.",
    situations: [],
    transverse: true,
    reserveApp: true,
    principe:
      "Quand l'envie est là, un jeu qui demande de l'attention peut rendre ce moment plus facile à traverser, et parfois rendre l'envie un peu moins forte. C'est une aide pour passer un moment difficile, pas un traitement.",
    proposition:
      "Choisissez un jeu et laissez-le occuper vos yeux et vos mains. Pas besoin de lutter contre l'envie : elle peut rester là pendant que vous jouez. Comptez environ 3 minutes ; vous pouvez arrêter quand vous voulez. Jouez quand cela vous aide, à côté d'autres façons de faire. Si l'envie reste très forte, essayez un autre outil, ou pensez aux substituts nicotiniques, qui peuvent aider.",
    consigneFiche: "Je fais un petit jeu pendant que l'envie est là, sans lutter.",
  },
  // G1 du 2026-12-14 — texte validé (le `principe` dans sa forme corrigée), recopié mot pour mot de
  // docs/patient/L3-regarder.md (« Le texte de l'outil »). Réservé à l'app, sans niveau de preuve
  // (arbitrage n° 1, d), sans `interactif` : l'app le câble elle-même (src/patient/regarder/).
  {
    id: 'outil-regarder',
    titre: 'Regarder',
    accroche: "Faire autre chose pendant que l'envie est là : regarder une scène calme.",
    situations: [],
    transverse: true,
    reserveApp: true,
    principe:
      "Les paysages de nature aident beaucoup de personnes à se détendre. C'est une aide pour traverser un moment, pas un traitement.",
    proposition:
      "Choisissez une scène et laissez vos yeux la suivre. Pas besoin de lutter contre l'envie : elle peut rester là pendant que vous regardez. Quand on est trop fatigué ou trop tendu pour faire quelque chose, regarder peut suffire à se poser. Le son est coupé au départ : vous pouvez l'allumer, avec des écouteurs si vous êtes entouré. Si l'envie reste très forte, recommencez, choisissez un autre outil, ou pensez aux substituts nicotiniques, qui peuvent aider.",
    consigneFiche: "Je regarde une scène calme pendant que l'envie est là, sans lutter.",
  },
  // P17/S7 — la carte « Mes raisons » en outil à part (choix de Thibault sur la maquette P17/S4,
  // planche 2 (b) : rangée dans « Maintenant », lancée d'office si elle est en favori). Réservé à
  // l'app, sans niveau de preuve ni `interactif` : l'app la câble elle-même
  // (src/patient/situations/PatientSituations.tsx), à partir des raisons notées dans Mes motivations.
  // Titre : D-titre validé (docs/patient/motivations-guidees.md §D) ; les quatre autres textes
  // reprennent des mots validés (§E-intro, §F1), sans effet promis.
  {
    id: 'outil-mes-raisons',
    titre: 'Mes raisons',
    // à revalider (Thibault) : accroche, principe, proposition et consigne de « Mes raisons ».
    accroche: "Ce qui compte pour vous, avec vos mots, à relire au moment d'une envie.",
    situations: [],
    transverse: true,
    reserveApp: true,
    principe: 'Les raisons notées dans Mes motivations, en entier : celles qui comptent le plus en tête, les autres dessous.',
    proposition:
      'Prenez le temps de les relire, à votre rythme. Pour en ajouter ou les changer, ouvrez Mes motivations.',
    consigneFiche: 'Je relis mes raisons, avec mes mots.',
  },
];

/**
 * Les outils que la consultation peut montrer : `OUTILS` sans ceux marqués `reserveApp`. Pure,
 * ordre conservé. Chaque lecteur de la consultation (boîte à outils, livret) lit `OUTILS` par cet
 * appel, jamais directement — et PAS dans `selectionnerOutilsPertinents`, que l'app patient appelle
 * aussi (y filtrer ferait disparaître l'outil réservé de l'app). Rend des `OutilPartage` : leur
 * niveau de preuve est toujours là pour la consultation.
 */
export function outilsDeConsultation(outils: readonly Outil[]): OutilPartage[] {
  return outils.filter((o): o is OutilPartage => !o.reserveApp);
}

/**
 * Sélection + tri partagés (E4, plans/revue-chrome-2026-07/S7.md) : consultation
 * (`BoiteAOutilsModule`) et app patient (`PatientSituations`) doivent avoir le même
 * comportement de pertinence par pilier vis-à-vis d'une ou plusieurs situations actives.
 *
 * - Filtre (inchangé) : un outil est retenu s'il est `transverse` OU si l'une de ses
 *   `situations` correspond à une situation active. Aucune situation active → tout est
 *   retenu (état « pas de filtre »).
 * - Tri : les outils dont `piliers` contient au moins un des piliers des situations
 *   actives passent en tête (dont les transverses pertinents, ex. `si-alors` sur une
 *   situation psychologique). Les autres (transverses génériques inclus, ex. 4D) suivent,
 *   dans leur ordre d'origine — tri stable, aucune situation active → ordre inchangé.
 */
export function selectionnerOutilsPertinents<T extends Outil>(
  outils: T[],
  situationsActives: SituationDef[],
): T[] {
  const ids = new Set(situationsActives.map((s) => s.id));
  const piliers = new Set(situationsActives.map((s) => s.pilier));

  const retenus =
    ids.size === 0
      ? outils
      : outils.filter((o) => o.transverse || o.situations.some((s) => ids.has(s)));

  if (piliers.size === 0) return retenus;

  const pertinent = (o: Outil) => Boolean(o.piliers?.some((p) => piliers.has(p)));
  return [...retenus].sort((a, b) => Number(pertinent(b)) - Number(pertinent(a)));
}
