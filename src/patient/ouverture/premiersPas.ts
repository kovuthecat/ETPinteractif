/**
 * « Comment débuter » (P12/S14/T2, R2) — autorité : `docs/patient/premier-lancement.md`, §B (les
 * trois premiers pas de chaque objectif, validés en gate G1 le 2026-12-13, recopiés mot pour mot ;
 * deux pas de plus, « Écrire mes raisons » et « Répondre à ce qui m'inquiète », et les entrées sans
 * nombre, ajoutés le 2026-12-15, G1 P17), §C (ce que l'app dit quand on revient) et §G.2 (forme
 * arrêtée : une carte sur Aujourd'hui).
 *
 * Chaque pas : un titre (à la première personne), un texte d'une à deux phrases, un écran cible qui
 * existe déjà (vérifié par `premiersPas.test.ts`). Aucun libellé de défi n'est repris (§B, « Les pas
 * face aux défis »). Le nom affiché sous le titre est celui de l'écran cible, lu dans le code.
 */
import { trouverDossier } from '../../content/tabac/dossiers';
import { OUTILS } from '../../content/tabac/outils';
import { TITRE_MODULE as TITRE_CRAINTES } from '../craintes/textes';
import { TITRE_MODULE as TITRE_MOTIVATIONS } from '../motivations/textes';
import { titreListe, type CibleComprendre } from '../navigation';
import type { EtatObjectif, Jour, Objectif } from '../objectif/objectif';
import { dateEnLettres, TITRE_MON_OBJECTIF } from '../objectif/textes';
import { titreEcranSection } from '../substituts/titresSections';

/**
 * Titre de la carte, sur Aujourd'hui : un seul pas à la fois (P18, planche 3 de
 * `design/maquettes/corrections-revue.html` ; `docs/decisions/2026-12-18-app-patient-corrections-revue.md`,
 * n° 3). Remplace « Pour bien commencer » (§B, tranché n° 13 (a)).
 */
export const TITRE_CARTE_PREMIERS_PAS = 'Mon prochain pas';
/** La ligne qui rouvre les pas, dans Mon parcours (§C). */
export const MES_PREMIERS_PAS = 'Mes premiers pas';
/** Le lien qui retire la carte d'Aujourd'hui ; la liste reste dans Mon parcours (P18, planche 3, « Libellés »). */
export const RANGER = 'Ne plus afficher ici';
/** Juste après « Ne plus afficher ici » (§C). */
export const ACCUSE_RANGE = "C'est rangé : vos premiers pas restent dans Mon parcours.";
/** Sous le pas montré : déplie la liste entière, les pas faits cochés (P18, planche 3). */
export const VOIR_TOUS_MES_PREMIERS_PAS = 'Voir tous mes premiers pas';
/** Le mot d'un pas fait, pour le lecteur d'écran (la coche le montre). */
// à revalider (Thibault)
export const PAS_FAIT = 'Fait';
/** Sur un pas qui mène à une page à lire : la personne dit elle-même qu'il est fait (`docs/patient/textes-p23.md`, point 4). */
export const C_EST_FAIT = "C'est fait";
/** Le rang du pas montré : « 2 sur 5 » (P18, planche 3). */
export function rangDuPas(rang: number, total: number): string {
  return `${rang} sur ${total}`;
}

/** L'écran qu'ouvre un pas : uniquement des ouvertures qui existent dans `navigation.ts`. */
export type CiblePas =
  | { type: 'objectif'; vers: Objectif }
  | { type: 'outil'; id: string }
  | { type: 'comprendre'; cible: CibleComprendre }
  | { type: 'dossier'; id: string }
  /** « Mes motivations », dans Mes outils (P17/S7). */
  | { type: 'motivations' }
  /** « Je dépasse mes craintes », dans Mes outils (P17/S7). */
  | { type: 'craintes' };

/** §B, pas 4 (P17) : « Écrire mes raisons », dernier rang avant les craintes. */
const ECRIRE_MES_RAISONS = 'Écrire mes raisons';
/** §B, pas 5 (P17) : « Répondre à ce qui m'inquiète » (« je prépare » et « je diminue »). */
const REPONDRE_A_CE_QUI_M_INQUIETE = "Répondre à ce qui m'inquiète";

export interface PasDebut {
  titre: string;
  texte: string;
  cible: CiblePas;
}

export interface PremiersPasObjectif {
  /** Le titre de la carte, s'il n'est pas « Pour bien commencer » (`TITRE_CARTE_PREMIERS_PAS`). */
  titre?: string;
  /** La phrase d'entrée, sous le titre ; absente : aucune. */
  entree?: string;
  pas: readonly PasDebut[];
}

/** Le titre de la carte des premiers pas d'un objectif, sur Aujourd'hui. */
export function titreCartePremiersPas(objectif: Objectif): string {
  return PREMIERS_PAS[objectif].titre ?? TITRE_CARTE_PREMIERS_PAS;
}

export const PREMIERS_PAS: Record<Objectif, PremiersPasObjectif> = {
  // « Je n'y suis pas encore » (P18) — planche 2 de `design/maquettes/corrections-revue.html`, textes
  // recopiés mot pour mot (`docs/decisions/2026-12-18-app-patient-corrections-revue.md`, n° 2) ; ni
  // phrase d'entrée, ni défi. Rien ne fait lister ce que le tabac apporte (R9).
  reflexion: {
    titre: 'Pour commencer à y voir clair',
    pas: [
      {
        titre: 'Ce qui compte pour moi',
        texte: 'Ce qui pourrait vous donner envie de changer, avec vos mots. Une seule chose suffit.',
        cible: { type: 'motivations' },
      },
      {
        titre: "Ce qui m'inquiète",
        texte: "Les craintes les plus fréquentes, ce qu'on en sait et ce qui aide.",
        cible: { type: 'craintes' },
      },
      {
        titre: 'Comprendre ma dépendance',
        texte: "Pourquoi c'est si dur, sans jugement.",
        cible: { type: 'dossier', id: 'pourquoi-si-dur' },
      },
    ],
  },
  // §B1 — « Je prépare un arrêt »
  prepare: {
    entree: 'Quelques premiers pas pour préparer votre arrêt, à faire à votre rythme.',
    pas: [
      {
        titre: "Choisir le jour où j'arrête",
        texte:
          "Un jour proche donne un repère pour se préparer. Si vous vous sentez prêt dès aujourd'hui, aujourd'hui convient aussi.",
        cible: { type: 'objectif', vers: 'prepare' },
      },
      {
        titre: 'Prévoir mes aides',
        texte:
          'Les substituts nicotiniques augmentent nettement les chances de réussir, et être accompagné aussi. Un pharmacien ou un médecin vous conseille sur le choix ; Tabac Info Service répond au 39 89.',
        cible: { type: 'comprendre', cible: { liste: 'protocole' } },
      },
      {
        titre: 'Repérer mes moments difficiles',
        texte:
          "Pensez à deux ou trois moments où l'envie sera sans doute forte, et décidez à l'avance de ce que vous ferez à ce moment-là.",
        cible: { type: 'outil', id: 'outil-si-alors' },
      },
      {
        titre: ECRIRE_MES_RAISONS,
        texte:
          "Pourquoi arrêter, pour vous ? Quelques mots suffisent, les vôtres : vous pourrez les relire au moment d'une envie.",
        cible: { type: 'motivations' },
      },
      {
        titre: REPONDRE_A_CE_QUI_M_INQUIETE,
        texte:
          "Beaucoup de personnes ont des craintes avant d'arrêter. Cochez celles qui vous parlent ou écrivez la vôtre : pour chacune, ce qu'on sait et ce qui aide.",
        cible: { type: 'craintes' },
      },
    ],
  },
  // §B2 — « Je diminue »
  diminue: {
    entree: 'Quelques premiers pas pour fumer moins. Commencez par celui que vous vous sentez capable de réussir.',
    pas: [
      {
        titre: 'Un premier moment sans cigarette',
        texte:
          "Choisissez un moment où vous fumez d'habitude, le café ou la pause par exemple, et essayez de le passer sans fumer. Prenez-en un que vous êtes presque sûr de tenir.",
        cible: { type: 'outil', id: 'outil-routine' },
      },
      {
        titre: 'Parler des substituts à un pharmacien',
        texte:
          "Les substituts peuvent s'utiliser pendant qu'on fume encore, et rendent un arrêt plus probable ensuite. Un pharmacien ou un médecin vous conseille sur le choix.",
        cible: { type: 'comprendre', cible: { liste: 'protocole' } },
      },
      {
        titre: 'Un lieu sans tabac',
        texte:
          "Faire de votre maison ou de votre voiture un lieu où l'on ne fume plus. Cela protège aussi vos proches de la fumée.",
        cible: { type: 'outil', id: 'outil-place-nette' },
      },
      {
        titre: ECRIRE_MES_RAISONS,
        texte:
          "Pourquoi fumer moins, ou arrêter un jour, pour vous ? Avec vos mots : vous pourrez les relire au moment d'une envie.",
        cible: { type: 'motivations' },
      },
      {
        titre: REPONDRE_A_CE_QUI_M_INQUIETE,
        texte:
          "Fumer moins, ou penser à arrêter, peut inquiéter. Cochez ce qui vous parle ou écrivez-le : pour chaque crainte, ce qu'on sait et ce qui aide.",
        cible: { type: 'craintes' },
      },
    ],
  },
  // §B3 — « J'ai arrêté »
  arrete: {
    entree: 'Quelques repères pour tenir, surtout dans les premières semaines.',
    pas: [
      {
        titre: 'Savoir ce qui est normal au début',
        texte:
          'Nervosité, tristesse, sommeil perturbé, faim, mal à se concentrer : ce sont des signes fréquents du manque. Ils sont le plus forts les premiers jours, puis diminuent nettement au fil des semaines.',
        cible: { type: 'dossier', id: 'pourquoi-si-dur' },
      },
      {
        titre: 'Garder mes substituts assez longtemps',
        texte:
          "Si vous utilisez des substituts, ne les arrêtez pas trop tôt : un pharmacien ou un médecin vous dit combien de temps les garder. Si le manque est fort sans substitut, il n'est pas trop tard pour en parler à l'un d'eux.",
        cible: { type: 'comprendre', cible: { section: 'dans-le-temps' } },
      },
      {
        titre: 'Savoir quoi faire si je fume une cigarette',
        texte:
          "Mieux vaut éviter même une seule cigarette. Si elle arrive, ce n'est pas la fin : on repart tout de suite, et les jours tenus restent.",
        cible: { type: 'outil', id: 'outil-faux-pas' },
      },
      // Pas de pas « craintes » pour « J'ai arrêté » (décision du 2026-12-15, §3).
      {
        titre: ECRIRE_MES_RAISONS,
        texte:
          "Ce qui a compté pour arrêter, et ce que vous y gagnez depuis, avec vos mots. Vous pourrez les relire au moment d'une envie.",
        cible: { type: 'motivations' },
      },
    ],
  },
};

/** B1-1, date d'arrêt déjà choisie (§C) : le titre du pas. */
export const JOUR_CHOISI_TITRE = "Mon jour d'arrêt est choisi";
/** B1-1, date d'arrêt déjà choisie (§C) : « Le 20 décembre. Vous pouvez le déplacer… », la date en toutes lettres. */
export function jourChoisiTexte(datePrevue: Jour, jour?: Jour): string {
  return `Le ${dateEnLettres(datePrevue, jour)}. Vous pouvez le déplacer quand vous voulez, dans Mon objectif.`;
}

/** Le nom de l'écran cible, tel que l'app l'affiche ; `null` si la cible n'existe pas. */
export function nomCible(cible: CiblePas): string | null {
  switch (cible.type) {
    case 'objectif':
      return TITRE_MON_OBJECTIF;
    case 'outil':
      return OUTILS.find((o) => o.id === cible.id)?.titre ?? null;
    case 'dossier':
      return trouverDossier(cible.id)?.titre ?? null;
    case 'comprendre':
      if (cible.cible.section !== undefined) return titreEcranSection(cible.cible.section);
      if (cible.cible.liste !== undefined) return titreListe(cible.cible.liste);
      return null;
    case 'motivations':
      return TITRE_MOTIVATIONS;
    case 'craintes':
      return TITRE_CRAINTES;
  }
}

/** Une date d'arrêt est-elle choisie (« je prépare ») ? */
function dateChoisie(datePrevue: Jour | null | undefined): datePrevue is Jour {
  return typeof datePrevue === 'string' && datePrevue !== '';
}

/**
 * Les pas à montrer pour un objectif, tels qu'ils s'affichent : pour « je prépare », une date déjà
 * choisie donne à B1-1 son titre de pas fait (§C).
 */
export function pasAMontrer(objectif: Objectif, etat: Pick<EtatObjectif, 'datePrevue'>, jour?: Jour): PasDebut[] {
  return PREMIERS_PAS[objectif].pas.map((p, i) =>
    objectif === 'prepare' && i === 0 && dateChoisie(etat.datePrevue)
      ? { ...p, titre: JOUR_CHOISI_TITRE, texte: jourChoisiTexte(etat.datePrevue, jour) }
      : p,
  );
}

// ---------------------------------------------------------------------------------------
// Les pas faits (P18/S2 ; arbitrage « fait » d'un premier pas, décision du 2026-12-18)
// ---------------------------------------------------------------------------------------

/**
 * Ce que l'appareil garde déjà et qui dit qu'un pas est fait — aucune clé nouvelle : la date
 * d'arrêt choisie, les outils menés au bout (`progression.outils`), les raisons de « Mes
 * motivations », les craintes cochées ou écrites, les dossiers lus, et — P23/S9 — les outils où quelque
 * chose est enregistré. Seule chose ajoutée, dans la clé déjà existante des premiers pas
 * (`etp.patient.premiersPas`) : « C'est fait », touché par la personne sur un pas qui mène à une page à
 * lire. Ouvrir un écran ne fait aucun pas.
 */
export interface SourcesPasFaits {
  datePrevue?: Jour | null;
  /** Outils menés au bout : identifiant → nombre de fois. */
  outilsTermines: Readonly<Record<string, number>>;
  /** Outils où la personne a coché ou écrit quelque chose, d'où qu'elle vienne. */
  outilsRemplis: readonly string[];
  /** Raisons retenues dans « Mes motivations ». */
  raisons: number;
  /** Craintes cochées ou écrites dans « Je dépasse mes craintes ». */
  craintes: number;
  /** Identifiants des dossiers lus. */
  dossiersLus: readonly string[];
  /** « C'est fait » touchés (`cleFait`) ; les clés d'avant P23, posées par une simple visite, n'y valent plus rien. */
  touches: readonly string[];
}

/** Aucune source : rien n'est fait. */
export const SOURCES_PAS_VIDES: SourcesPasFaits = {
  outilsTermines: {},
  outilsRemplis: [],
  raisons: 0,
  craintes: 0,
  dossiersLus: [],
  touches: [],
};

/** La clé d'un pas : son écran cible. */
export function clePas(cible: CiblePas): string {
  switch (cible.type) {
    case 'objectif':
      return `objectif:${cible.vers}`;
    case 'outil':
      return `outil:${cible.id}`;
    case 'dossier':
      return `dossier:${cible.id}`;
    case 'comprendre':
      return `comprendre:${Object.entries(cible.cible)
        .filter(([, v]) => v !== undefined)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}=${String(v)}`)
        .join(',')}`;
    case 'motivations':
    case 'craintes':
      return cible.type;
  }
}

/**
 * La clé de « C'est fait », gardée dans `touches` : propre à l'objectif, car deux objectifs mènent à la
 * même page pour deux choses différentes (« Prévoir mes aides », « Parler des substituts à un pharmacien »).
 */
export function cleFait(objectif: Objectif, cible: CiblePas): string {
  return `fait:${objectif}:${clePas(cible)}`;
}

/** Le pas se coche-t-il par « C'est fait » ? Une page à lire : rien d'autre ne dit qu'il est fait. */
export function seCocheALaMain(pas: PasDebut): boolean {
  return pas.cible.type === 'comprendre';
}

/**
 * Un pas est-il fait ? Selon son écran : la date choisie (« Mon objectif ») ; l'outil mené au bout, ou
 * quelque chose d'enregistré dedans ; une raison écrite ; une crainte cochée ou écrite ; le dossier lu ;
 * pour un écran de Comprendre, « C'est fait » touché. Jamais une simple visite (P23/S9).
 */
export function pasFait(objectif: Objectif, pas: PasDebut, s: SourcesPasFaits): boolean {
  const cible = pas.cible;
  switch (cible.type) {
    case 'objectif':
      return dateChoisie(s.datePrevue);
    case 'outil':
      return (s.outilsTermines[cible.id] ?? 0) > 0 || s.outilsRemplis.includes(cible.id);
    case 'motivations':
      return s.raisons > 0;
    case 'craintes':
      return s.craintes > 0;
    case 'dossier':
      return s.dossiersLus.includes(cible.id);
    case 'comprendre':
      return s.touches.includes(cleFait(objectif, cible));
  }
}

/** Les pas de l'objectif, faits ou non, dans l'ordre. */
export function pasFaits(objectif: Objectif, s: SourcesPasFaits): boolean[] {
  return PREMIERS_PAS[objectif].pas.map((p) => pasFait(objectif, p, s));
}

/**
 * Le pas qui reçoit le focus quand celui de rang `index` vient d'être coché : le suivant à faire, sinon
 * le premier qui reste, sinon lui-même (tout est fait).
 */
export function pasApres(index: number, faits: readonly boolean[]): number {
  const suivant = faits.findIndex((fait, i) => i > index && !fait);
  if (suivant !== -1) return suivant;
  const premier = faits.findIndex((fait, i) => i !== index && !fait);
  return premier === -1 ? index : premier;
}

export interface ProchainPas {
  /** Sa place dans la liste (0 pour le premier). */
  index: number;
  /** Son rang affiché (« 2 » de « 2 sur 5 »). */
  rang: number;
  total: number;
}

/** Le premier pas non fait de l'objectif, avec son rang ; `null` quand tous sont faits. */
export function prochainPas(objectif: Objectif, s: SourcesPasFaits): ProchainPas | null {
  const faits = pasFaits(objectif, s);
  const index = faits.indexOf(false);
  return index === -1 ? null : { index, rang: index + 1, total: faits.length };
}

/**
 * Un premier pas fait par un geste de la personne (pour le compagnon, P18, planche 3) : la date
 * choisie ne compte pas — elle vient de la réponse à « Où en êtes-vous ? », pas d'un pas.
 */
export function pasFaitParUnGeste(objectif: Objectif, s: SourcesPasFaits): boolean {
  return PREMIERS_PAS[objectif].pas.some((p) => p.cible.type !== 'objectif' && pasFait(objectif, p, s));
}

/**
 * Un pas à la fois (« Mon prochain pas », planche 3) pour les trois objectifs d'arrêt ; « je n'y
 * suis pas encore » garde ses trois pas à la suite, sous son propre titre (planche 2).
 */
export function unPasALaFois(objectif: Objectif): boolean {
  return objectif !== 'reflexion';
}
