/**
 * Les mots de l'objectif déclaré (L3 « Tenir », P7/S8) : la carte « Où en êtes-vous ? », ses
 * questions de suite, les phrases de renvoi, le repère d'accueil et les phrases de passage d'un
 * objectif à l'autre. **Chaque phrase est recopiée du doc d'autorité**, une constante par phrase :
 *
 * - `docs/patient/L3-tenir.md` §A (la carte), §B point 4 (renvoi pour « je diminue »), §C, §E
 *   (phrases de passage) ;
 * - `docs/patient/L3-tenir-ajouts.md`, réponse G1 n° 8 (renvoi pour « je prépare » et « j'ai
 *   arrêté », qui remplace celui de §A point 7) et §N (libellés du repère d'accueil).
 *
 * Une phrase que le doc marque **[proposition]** et que la G1 n'a pas tranchée mot pour mot porte
 * `// à revalider (Thibault)`. Les écrans n'écrivent aucune phrase en dur : ils lisent ce fichier.
 * Interdits propres à L3 (testés dans `textes.test.ts`) : ni « % », ni « bravo », « rechute »,
 * « échec », « d'affilée » ; pour « je diminue » et « je prépare », ni « risque », « santé »,
 * « poumon », « cœur ».
 */
import type { Jour, Objectif } from './objectif';

// ---------------------------------------------------------------------------------------
// Dates, en toutes lettres
// ---------------------------------------------------------------------------------------

const MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
] as const;

/**
 * Un jour `AAAA-MM-JJ` en toutes lettres : « 20 décembre », « 1er mars ». L'année n'est ajoutée
 * que si elle diffère de celle de `jour` (« 3 mars 2025 »). Jour illisible → chaîne vide.
 */
export function dateEnLettres(j: Jour, jour?: Jour): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(j);
  if (!m) return '';
  const mois = MOIS[Number(m[2]) - 1];
  if (mois === undefined) return '';
  const n = Number(m[3]);
  const quantieme = n === 1 ? '1er' : String(n);
  const annee = jour !== undefined && jour.slice(0, 4) !== m[1] ? ` ${m[1]}` : '';
  return `${quantieme} ${mois}${annee}`;
}

// ---------------------------------------------------------------------------------------
// La carte « Où en êtes-vous ? » (L3 §A)
// ---------------------------------------------------------------------------------------

// à revalider (Thibault)
export const TITRE_CARTE = 'Où en êtes-vous ?';
// à revalider (Thibault)
export const SOUS_TITRE_CARTE =
  "Votre réponse change ce que l'app vous montre. Vous pourrez la changer quand vous voulez.";

/** Les trois réponses, chacune avec sa ligne d'explication (§A point 3). Ordre : `OBJECTIFS` (G1 n° 9). */
export const REPONSES: Record<Objectif, { libelle: string; explication: string }> = {
  // à revalider (Thibault) : les lignes d'explication
  prepare: { libelle: 'Je prépare un arrêt', explication: "J'ai une date en tête, ou je vais la choisir." },
  diminue: { libelle: 'Je diminue', explication: "Je fume moins, sans viser l'arrêt pour l'instant." },
  arrete: { libelle: "J'ai arrêté", explication: 'Je ne fume plus depuis une date.' },
};

/** Le bouton pour passer (§A point 4, mot préféré à celui de la maquette). */
export const PLUS_TARD = 'Plus tard';
// à revalider (Thibault)
export const PHRASE_PLUS_TARD = 'Cette question reviendra. Vous pouvez aussi répondre dans Mon parcours.';

// ---------------------------------------------------------------------------------------
// Les questions de suite (§A point 5, §E)
// ---------------------------------------------------------------------------------------

// à revalider (Thibault)
export const QUESTION_CIGARETTES = 'En ce moment, combien de cigarettes par jour, à peu près ?';
// à revalider (Thibault)
export const PRECISION_ROULEES = 'Comptez les roulées comme les autres.';
// à revalider (Thibault)
export const QUESTION_DATE_PREVUE = 'Quelle date choisissez-vous ?';
/** « J'ai arrêté → Je prépare un arrêt » (§E). */
// à revalider (Thibault)
export const QUESTION_NOUVELLE_DATE = 'Quelle nouvelle date choisissez-vous ?';
// à revalider (Thibault)
export const JE_NE_SAIS_PAS_ENCORE = 'Je ne sais pas encore';
// à revalider (Thibault)
export const QUESTION_DATE_ARRET = 'Depuis quand ?';

/** Bouton qui valide une question de suite (maquette des états, planche 5). */
export const VALIDER = 'Valider';
/** Noms, lus au lecteur d'écran, des boutons − et + du chiffre (maquette des états, planche 5). */
// à revalider (Thibault)
export const UNE_DE_MOINS = 'Une de moins';
// à revalider (Thibault)
export const UNE_DE_PLUS = 'Une de plus';

// ---------------------------------------------------------------------------------------
// Le renvoi vers un professionnel, au choix de l'objectif (§A point 7)
// ---------------------------------------------------------------------------------------

/** « Je diminue » : §B point 4, tranché G1 n° 3 (HAS, FR D1 p. 37 (B)). */
export const RENVOI_DIMINUE =
  'Diminuer avec des substituts se fait mieux accompagné : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien.';

/** « Je prépare un arrêt » et « J'ai arrêté » : `L3-tenir-ajouts.md`, réponse G1 n° 8. */
export const RENVOI_ARRET =
  'Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.';

/** La phrase de renvoi de l'objectif choisi. */
export function renvoiPour(objectif: Objectif): string {
  return objectif === 'diminue' ? RENVOI_DIMINUE : RENVOI_ARRET;
}

// ---------------------------------------------------------------------------------------
// Le repère d'accueil (`L3-tenir-ajouts.md` §N, « objectif choisi, aucun indicateur choisi »)
// ---------------------------------------------------------------------------------------

/** « J'ai arrêté » : « 12 jours depuis mon arrêt ». */
// à revalider (Thibault) : la forme du jour même (« Mon arrêt : aujourd'hui »)
export function repereArrete(jours: number): string {
  if (jours === 0) return "Mon arrêt : aujourd'hui";
  return `${jours} ${jours === 1 ? 'jour' : 'jours'} depuis mon arrêt`;
}

/** « Je diminue » : « 15 au départ · 9 cette semaine » (le second chiffre seulement s'il existe). */
// à revalider (Thibault)
export function repereDiminue(depart: number, semaine?: number): string {
  return semaine === undefined ? `${depart} au départ` : `${depart} au départ · ${semaine} cette semaine`;
}

// à revalider (Thibault)
export const PAS_ENCORE_DE_DATE = 'Pas encore de date.';

/** Où mène un appui sur le repère (nom de l'onglet). */
export const VERS_MON_PARCOURS = 'Mon parcours';

/**
 * « Je prépare un arrêt » : « Mon arrêt : le 20 décembre, dans 9 jours ». Le temps restant se dit
 * en jours, jamais en heures (§C point 6) ; date passée → la date seule, sans rien de plus (§C
 * point 5 : aucun « vous deviez arrêter le… »). Sans date : « Pas encore de date. ».
 */
// à revalider (Thibault) : « aujourd'hui » le jour même
export function reperePrepare(datePrevue: Jour | undefined, joursRestants: number | undefined, jour: Jour): string {
  if (datePrevue === undefined) return PAS_ENCORE_DE_DATE;
  const date = `Mon arrêt : le ${dateEnLettres(datePrevue, jour)}`;
  if (joursRestants === undefined) return date;
  if (joursRestants === 0) return `${date}, aujourd'hui`;
  return `${date}, dans ${joursRestants} ${joursRestants === 1 ? 'jour' : 'jours'}`;
}

// ---------------------------------------------------------------------------------------
// Les phrases de passage (§E), une par couple (de → vers)
// ---------------------------------------------------------------------------------------

/**
 * Ce que l'écran dit en passant d'un objectif à l'autre :
 * - `annonce` : dite dès que le nouvel objectif est choisi, au-dessus de sa question de suite ;
 * - `question` : la question de suite, quand le doc l'écrit dans la phrase (sinon celle de l'objectif) ;
 * - `apres` : la phrase dite une fois la réponse validée (« Vos repères comptent à partir du … »).
 *
 * `annonce` + `question` redonnent mot pour mot la phrase du tableau de §E (testé).
 */
export interface Passage {
  annonce: string;
  question?: string;
  apres?: (dateArret: Jour, jour: Jour) => string;
}

// à revalider (Thibault)
export const C_EST_NOTE = "C'est noté.";

/** « Vos repères comptent à partir du 11 décembre. » (§E). */
// à revalider (Thibault)
export function reperesAPartirDu(dateArret: Jour, jour: Jour): string {
  return `Vos repères comptent à partir du ${dateEnLettres(dateArret, jour)}.`;
}

// à revalider (Thibault) : toutes les phrases de passage (§E, jugement, aucune étude)
export const PASSAGES: Record<Objectif, Partial<Record<Objectif, Passage>>> = {
  diminue: {
    prepare: {
      annonce: "C'est noté. Vos chiffres et vos journées sans tabac restent là.",
      question: QUESTION_DATE_PREVUE,
    },
    arrete: { annonce: C_EST_NOTE, question: QUESTION_DATE_ARRET, apres: reperesAPartirDu },
  },
  prepare: {
    // « Même phrase que la ligne précédente » (§E).
    arrete: { annonce: C_EST_NOTE, question: QUESTION_DATE_ARRET, apres: reperesAPartirDu },
    diminue: { annonce: "C'est noté. Votre date est mise de côté : vous pourrez la reprendre." },
  },
  arrete: {
    diminue: {
      annonce: "C'est noté. Ce qui est fait reste fait : votre date, vos journées sans tabac et votre carnet sont gardés.",
    },
    prepare: {
      annonce: "C'est noté. Beaucoup de personnes arrêtent après plusieurs tentatives.",
      question: QUESTION_NOUVELLE_DATE,
    },
  },
};

/** La phrase de passage de `de` vers `vers` ; aucune pour le même objectif (§E, dernière ligne). */
export function passage(de: Objectif | null, vers: Objectif): Passage | undefined {
  return de === null ? undefined : PASSAGES[de][vers];
}

// ---------------------------------------------------------------------------------------
// L'écran « Mon objectif » et le lien de Mon parcours
// ---------------------------------------------------------------------------------------

export const TITRE_MON_OBJECTIF = 'Mon objectif';
/** Lien discret de Mon parcours (§B point 5), et titre de la liste des autres objectifs. */
export const CHANGER_D_OBJECTIF = "Changer d'objectif";
// à revalider (Thibault)
export const CHOISIR_MON_OBJECTIF = 'Choisir mon objectif';
// à revalider (Thibault)
export const EN_CE_MOMENT = 'En ce moment';

// ---------------------------------------------------------------------------------------
// Stockage impossible
// ---------------------------------------------------------------------------------------

/** Écriture refusée par l'appareil : la réponse vaut pour la session (invariant n° 1, repli). */
// à revalider (Thibault)
export const ECRITURE_IMPOSSIBLE =
  "Votre réponse n'a pas pu être enregistrée sur cet appareil : elle compte jusqu'à ce que vous fermiez l'app.";
