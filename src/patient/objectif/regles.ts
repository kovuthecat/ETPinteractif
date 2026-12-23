/**
 * Règles de l'objectif déclaré (L3 « Tenir », P7/S6/T2) : à partir de l'état du magasin
 * (`objectif.ts`) et de la date du jour, quelle carte est due et quels nombres afficher. Les
 * écrans (S8, S9, S10) lisent ces fonctions et ne décident plus rien.
 *
 * P7/S9 ajoute les jalons atteints de la frise, les chiffres manquants des économies et le
 * « depuis le … » des journées sans tabac.
 *
 * Pièges cliniques tenus ici, une fois :
 * - **la date du jour est toujours un paramètre** (jamais `new Date()` dans une règle) ;
 * - **aucun nombre négatif ne sort**, ni zéro là où il voudrait dire « rien à montrer » : une
 *   fonction rend `undefined` plutôt qu'un montant négatif, nul, ou un compteur qui recule ;
 * - **aucun pourcentage n'est calculé nulle part** (L3 §0 n° 5) ;
 * - les chiffres viennent de la personne seule : sans prix ni cigarettes par jour donnés, aucune
 *   économie et aucune cigarette en moins — **jamais les valeurs par défaut de la tirelire**
 *   (10 cigarettes, 12 €) ;
 * - aucune de ces règles ne lit le carnet, et une cigarette notée ne fait reculer aucun compteur
 *   (G1 n° 10 : la durée depuis l'arrêt part de la date d'arrêt). Deux la prennent en compte et
 *   reçoivent ses dates de l'appelant : `jalonsEnCours` (décision du 2026-12-23, point 9) et
 *   `repriseDue` (même décision, point 20), qui pose une question et ne change aucun nombre.
 */
import { joursEntre, type EtatObjectif, type Jour } from './objectif';

// ---------------------------------------------------------------------------------------
// Seuils
// ---------------------------------------------------------------------------------------

/** La question de la semaine revient sept jours après la dernière réponse ou le dernier « Pas cette semaine ». */
export const JOURS_ENTRE_QUESTIONS = 7;
/** Rappel de l'arrêt : à partir de 3 journées sans tabac déclarées (Thibault, 2026-12-11). */
export const JOURNEES_AVANT_RAPPEL = 3;
/** Rappel de l'arrêt : 30 jours de silence après qu'il a été montré ou écarté (Thibault, 2026-12-11). */
export const JOURS_SILENCE_RAPPEL = 30;
/** Économies « par mois » : un mois compté 30 jours, comme la tirelire (`tirelireCalcul.ts`). */
export const JOURS_PAR_MOIS = 30;

/** `true` si `depuis` est absent, ou s'il s'est écoulé au moins `n` jours civils jusqu'à `jour`. */
function auMoinsNJours(depuis: Jour | undefined, jour: Jour, n: number): boolean {
  return depuis === undefined || joursEntre(depuis, jour) >= n;
}

/** Le plus récent de plusieurs jours (`AAAA-MM-JJ` se compare comme du texte). */
function plusRecent(...jours: Array<Jour | undefined>): Jour | undefined {
  return jours.filter((j): j is Jour => j !== undefined).sort().at(-1);
}

/**
 * La personne suit son chiffre hebdomadaire : « je diminue », ou « je prépare » avec le suivi
 * activé par elle (G1 n° 2). Seules ces deux situations montrent « cigarettes de moins »,
 * économies « par mois » et question de la semaine.
 */
export function suitSonChiffre(etat: EtatObjectif): boolean {
  return etat.objectif === 'diminue' || (etat.objectif === 'prepare' && etat.suiviHebdo);
}

// ---------------------------------------------------------------------------------------
// Cartes dues
// ---------------------------------------------------------------------------------------

/**
 * « Je n'y suis pas encore » : la carte « Où en êtes-vous aujourd'hui ? » revient quatorze jours
 * après la dernière fois où elle a été montrée ou répondue (P18, planche 2, « une fois tous les
 * quatorze jours »).
 */
export const JOURS_ENTRE_REVUES = 14;

/**
 * Carte « Où en êtes-vous ? » :
 * - aucun objectif, et pas de « Plus tard » aujourd'hui. Après « Plus tard », elle revient le
 *   lendemain. // à revalider (Thibault) : seuil inventé (L3 §A point 4 dit seulement « Cette
 *   question reviendra ») ;
 * - « je n'y suis pas encore » : quatorze jours au moins depuis `revueLe` (dernière fois montrée ou
 *   répondue), à défaut depuis le jour du choix. C'est alors la carte discrète « Où en êtes-vous
 *   aujourd'hui ? », sous la carte du moment (`carteDuMoment.ts`), jamais à sa place.
 * - les trois autres objectifs : jamais.
 */
export function carteObjectifDue(etat: EtatObjectif, jour: Jour): boolean {
  if (etat.objectif === null) return etat.silences.carteObjectif !== jour;
  if (etat.objectif === 'reflexion') {
    const depuis = plusRecent(etat.revueLe, etat.choisiLe);
    return auMoinsNJours(depuis, jour, JOURS_ENTRE_REVUES);
  }
  return false;
}

/**
 * Question de la semaine : la personne suit son chiffre, et sept jours au moins se sont écoulés
 * depuis la dernière réponse ou le dernier « Pas cette semaine ». Le chiffre de départ compte
 * comme une réponse (il répond à la même question, au choix de l'objectif) : la question ne
 * tombe pas le jour même où le départ vient d'être donné. Aucun chiffre du tout → due.
 */
export function questionSemaineDue(etat: EtatObjectif, jour: Jour): boolean {
  if (!suitSonChiffre(etat)) return false;
  const derniere = plusRecent(etat.depart?.date, etat.semaine?.date, etat.silences.questionSemaine);
  return auMoinsNJours(derniere, jour, JOURS_ENTRE_QUESTIONS);
}

/**
 * Carte du jour choisi : « je prépare », date prévue aujourd'hui **ou passée**. Elle reste tant
 * qu'aucun des trois boutons n'a été choisi : chacun change l'état (objectif ou date), il n'y a
 * donc pas de silence à noter (L3 §C points 4 et 5).
 */
export function carteJourJDue(etat: EtatObjectif, jour: Jour): boolean {
  return etat.objectif === 'prepare' && etat.datePrevue !== undefined && joursEntre(etat.datePrevue, jour) >= 0;
}

/**
 * Rappel de l'arrêt (L3 §B point 5, seuils du 2026-12-11) : « je diminue », au moins 3 journées
 * sans tabac déclarées, pas de rappel écarté depuis 30 jours, et pas de rappel montré depuis
 * 30 jours — sauf le jour même où il a commencé à l'être (il reste visible ce jour-là jusqu'à
 * une réponse). Au plus une fois par mois, donc.
 */
export function rappelArretDu(etat: EtatObjectif, jour: Jour): boolean {
  if (etat.objectif !== 'diminue') return false;
  if (etat.journeesSansTabac.length < JOURNEES_AVANT_RAPPEL) return false;
  if (!auMoinsNJours(etat.silences.rappelArret, jour, JOURS_SILENCE_RAPPEL)) return false;
  const montre = etat.rappelArretMontreLe;
  return montre === jour || auMoinsNJours(montre, jour, JOURS_SILENCE_RAPPEL);
}

/**
 * À appeler quand l'écran montre le rappel de l'arrêt : note le jour où il a commencé à l'être.
 * Idempotente dans la fenêtre de 30 jours (un second appel le même jour, ou plus tard dans le
 * mois, ne repousse pas la date).
 */
export function noterRappelArretMontre(etat: EtatObjectif, jour: Jour): EtatObjectif {
  if (!auMoinsNJours(etat.rappelArretMontreLe, jour, JOURS_SILENCE_RAPPEL)) return etat;
  return { ...etat, rappelArretMontreLe: jour };
}

// ---------------------------------------------------------------------------------------
// « J'ai repris » (P23/S11 ; décision du 2026-12-23, point 20)
// ---------------------------------------------------------------------------------------

/** La question se pose après des cigarettes notées trois jours différents… (seuil de bon sens, sans étude) */
export const JOURS_AVANT_REPRISE = 3;
/** … parmi les sept derniers, aujourd'hui compris. */
export const FENETRE_REPRISE = 7;
/** Après « Je continue mon arrêt » ou « Pas maintenant », elle se tait sept jours. */
export const JOURS_SILENCE_REPRISE = 7;

/**
 * Parmi les jours des écarts après l'arrêt (calculés par l'appelant, `estEcartApresArret`), ceux des
 * sept derniers jours civils, sans doublon, du plus ancien au plus récent.
 */
function joursRecents(joursEcart: readonly Jour[], jour: Jour): Jour[] {
  return [...new Set(joursEcart)]
    .filter((j) => joursEntre(j, jour) >= 0 && joursEntre(j, jour) < FENETRE_REPRISE)
    .sort();
}

/** « Où en êtes-vous ? » après des cigarettes notées : « j'ai arrêté », assez de jours, pas de réponse récente. */
export function repriseDue(etat: EtatObjectif, joursEcart: readonly Jour[], jour: Jour): boolean {
  return (
    etat.objectif === 'arrete' &&
    joursRecents(joursEcart, jour).length >= JOURS_AVANT_REPRISE &&
    auMoinsNJours(etat.silences.reprise, jour, JOURS_SILENCE_REPRISE)
  );
}

/** La fin de l'arrêt quand l'app pose la question : le premier de ces jours. Aucun → `undefined`. */
export function finDeReprise(joursEcart: readonly Jour[], jour: Jour): Jour | undefined {
  return joursRecents(joursEcart, jour)[0];
}

/** La durée de la tentative d'avant, en jours (1 au moins) ; aucune gardée → `undefined`. */
export function dureeArretPrecedent(etat: EtatObjectif): number | undefined {
  return etat.arretPrecedent && joursEntre(etat.arretPrecedent.debut, etat.arretPrecedent.fin);
}

// ---------------------------------------------------------------------------------------
// Dates par défaut
// ---------------------------------------------------------------------------------------

/**
 * Date proposée par défaut à « Depuis quand ? » en passant à « j'ai arrêté » (L3 §E) : la date
 * prévue si elle est aujourd'hui ou passée, sinon aujourd'hui.
 */
export function dateArretParDefaut(etat: EtatObjectif, jour: Jour): Jour {
  return etat.datePrevue !== undefined && joursEntre(etat.datePrevue, jour) >= 0 ? etat.datePrevue : jour;
}

// ---------------------------------------------------------------------------------------
// Nombres
// ---------------------------------------------------------------------------------------

/**
 * Durée depuis l'arrêt, en jours civils depuis la date d'arrêt (0 le jour même). Seulement pour
 * « j'ai arrêté ». Une cigarette notée au carnet ne la change pas (G1 n° 10). Date d'arrêt à
 * venir → `undefined` (jamais de durée négative).
 */
export function joursDepuisArret(etat: EtatObjectif, jour: Jour): number | undefined {
  if (etat.objectif !== 'arrete' || etat.dateArret === undefined) return undefined;
  const n = joursEntre(etat.dateArret, jour);
  return n >= 0 ? n : undefined;
}

/**
 * Temps restant avant la date prévue, en jours, jamais en heures (L3 §C point 6) : 0 le jour
 * même ; date passée ou absente → `undefined` (pas de nombre, aucun « vous deviez arrêter le… »).
 */
export function joursAvantDatePrevue(etat: EtatObjectif, jour: Jour): number | undefined {
  if (etat.objectif !== 'prepare' || etat.datePrevue === undefined) return undefined;
  const n = joursEntre(jour, etat.datePrevue);
  return n >= 0 ? n : undefined;
}

/**
 * « X cigarettes de moins par jour qu'au départ » = départ − semaine, **seulement si positif**
 * (G1 n° 7) : chiffre égal ou plus haut → `undefined`, ni zéro, ni « + 3 ».
 */
export function cigarettesDeMoinsParJour(etat: EtatObjectif): number | undefined {
  if (!suitSonChiffre(etat) || etat.depart === undefined || etat.semaine === undefined) return undefined;
  const d = etat.depart.valeur - etat.semaine.valeur;
  return d > 0 ? d : undefined;
}

/** Journées sans tabac déclarées : le nombre de dates de l'ensemble. Ne baisse jamais. */
export function nombreJourneesSansTabac(etat: EtatObjectif): number {
  return etat.journeesSansTabac.length;
}

/**
 * Prix d'une cigarette = prix du paquet ÷ cigarettes par paquet, **donnés par la personne** et
 * gardés dans le magasin de l'objectif. L'un des deux absent → `undefined`.
 */
export function prixCigarette(etat: EtatObjectif): number | undefined {
  if (etat.prixPaquet === undefined || etat.cigsParPaquet === undefined) return undefined;
  if (!(etat.prixPaquet > 0) || !(etat.cigsParPaquet > 0)) return undefined;
  return etat.prixPaquet / etat.cigsParPaquet;
}

/**
 * Cigarettes par jour d'avant l'arrêt : le chiffre de départ s'il existe, sinon celui que la
 * personne a donné pour les économies (`cigsParJourAvant`).
 */
export function cigarettesParJourAvant(etat: EtatObjectif): number | undefined {
  return etat.depart?.valeur ?? etat.cigsParJourAvant;
}

export type Economies =
  | {
      /** « je diminue », « je prépare » (suivi activé) : par mois, au rythme de la semaine. */
      mode: 'parMois';
      /** Euros, arrondis à la dizaine. */
      montant: number;
    }
  | {
      /** « j'ai arrêté » : cumul depuis la date d'arrêt. */
      mode: 'cumul';
      /** Euros, arrondis à l'euro. */
      montant: number;
    };

/**
 * Économies en euros (G1 n° 5, ajouts G1 n° 12). Mode de calcul fixé par le plan P7/S6, à
 * confirmer à l'écran par Thibault (N2, vague 4) :
 *
 * - **« je diminue » et « je prépare » (suivi activé)** : par mois, au rythme de la semaine =
 *   (départ − semaine) × prix d'une cigarette × 30, **arrondi à la dizaine d'euros**, seulement si
 *   le chiffre a baissé. Exemple du doc (L3 §B point 1) : 15 puis 9 par jour, paquet de 20 à
 *   12,50 € → 6 × 0,625 × 30 = 112,50 € → « environ 110 € ».
 * - **« j'ai arrêté »** : cumul depuis la date d'arrêt = jours × cigarettes par jour d'avant ×
 *   prix d'une cigarette, **arrondi à l'euro**. Exemple : 12 jours, 15 par jour, 0,625 € la
 *   cigarette → 112,50 € → 113 €.
 *
 * Chiffres absents (prix, cigarettes par paquet, cigarettes par jour) → `undefined` : jamais les
 * valeurs par défaut de la tirelire. Montant arrondi nul → `undefined` (aucun « 0 € »). Jamais
 * négatif.
 */
export function economies(etat: EtatObjectif, jour: Jour): Economies | undefined {
  const prix = prixCigarette(etat);
  if (prix === undefined) return undefined;

  if (etat.objectif === 'arrete') {
    const jours = joursDepuisArret(etat, jour);
    const avant = cigarettesParJourAvant(etat);
    if (jours === undefined || avant === undefined) return undefined;
    const montant = Math.round(jours * avant * prix);
    return montant > 0 ? { mode: 'cumul', montant } : undefined;
  }

  const enMoins = cigarettesDeMoinsParJour(etat);
  if (enMoins === undefined) return undefined;
  const montant = Math.round((enMoins * prix * JOURS_PAR_MOIS) / 10) * 10;
  return montant > 0 ? { mode: 'parMois', montant } : undefined;
}

/** Un chiffre que la personne doit donner pour que les économies se calculent. */
export type ChiffreEconomies = 'cigsParJourAvant' | 'prixPaquet' | 'cigsParPaquet';

/**
 * Les économies ont-elles un sens pour cet objectif, et quels chiffres manquent ? (P7/S9)
 *
 * - « j'ai arrêté » : toujours concerné ; manquent ceux des trois chiffres (cigarettes par jour
 *   d'avant, prix du paquet, cigarettes par paquet) que la personne n'a pas donnés — le chiffre de
 *   départ, s'il existe, tient lieu de cigarettes par jour d'avant ;
 * - « je diminue », « je prépare » (suivi activé) : concerné **seulement si le chiffre a baissé**
 *   (même condition que la ligne « cigarettes de moins ») ; manquent le prix et/ou le contenu du
 *   paquet ;
 * - sinon : `undefined` (rien à montrer, pas même l'invitation à donner ses chiffres).
 *
 * Liste vide = tout est donné : `economies()` dit le montant (ou rien s'il est nul).
 */
export function chiffresManquantsEconomies(etat: EtatObjectif): ChiffreEconomies[] | undefined {
  const manquePaquet: ChiffreEconomies[] = [];
  if (etat.prixPaquet === undefined) manquePaquet.push('prixPaquet');
  if (etat.cigsParPaquet === undefined) manquePaquet.push('cigsParPaquet');
  if (etat.objectif === 'arrete') {
    return cigarettesParJourAvant(etat) === undefined ? ['cigsParJourAvant', ...manquePaquet] : manquePaquet;
  }
  return cigarettesDeMoinsParJour(etat) === undefined ? undefined : manquePaquet;
}

// ---------------------------------------------------------------------------------------
// Jalons de l'arrêt (frise de « j'ai arrêté », P7/S9)
// ---------------------------------------------------------------------------------------

export const MINUTES_PAR_JOUR = 24 * 60;

/**
 * Les jalons atteints après `dureeMinutes` depuis l'arrêt, dans l'ordre reçu : un jalon est
 * atteint quand la durée atteint son délai ; pour une fourchette, ce délai est son **début**
 * (Thibault, 2026-12-11 ; `delaiMinutes` de `src/content/tabac/jalons.ts`). Durée nulle, négative
 * ou illisible → aucun. Ne lit ni le carnet ni l'horloge (G1 n° 10 : une cigarette notée ne fait
 * reculer aucun jalon).
 */
export function jalonsAtteints<T extends { delaiMinutes: number }>(dureeMinutes: number, jalons: readonly T[]): T[] {
  if (!Number.isFinite(dureeMinutes) || dureeMinutes <= 0) return [];
  return jalons.filter((j) => j.delaiMinutes <= dureeMinutes);
}

/** Les repères « des trois premiers jours » : ceux dont le délai ne dépasse pas 72 h. */
export const DELAI_MAX_REPERE_EN_COURS = 72 * 60;
/** Combien de temps une cigarette notée les laisse « En cours » : 72 h. */
export const MINUTES_EN_COURS_APRES_CIGARETTE = 72 * 60;

/**
 * Parmi les jalons **déjà atteints**, ceux qui disent « En cours » au lieu d'« Atteint » : pendant
 * 72 h après une cigarette notée, les repères des trois premiers jours (décision du 2026-12-23,
 * point 9, qui amende la G1 n° 10 de `L3-tenir.md`). Aucun compteur ne recule, et un jalon non
 * atteint reste ce qu'il était.
 *
 * `dernierEcart` : date et heure de la dernière cigarette qui est un écart après l'arrêt, calculée
 * par l'appelant (`estEcartApresArret`). Absente, illisible ou datée du futur → aucun.
 */
export function jalonsEnCours<T extends { delaiMinutes: number }>(
  atteints: readonly T[],
  dernierEcart: Date | undefined,
  maintenant: Date,
): T[] {
  if (dernierEcart === undefined) return [];
  const minutes = (maintenant.getTime() - dernierEcart.getTime()) / 60_000;
  if (!(minutes >= 0 && minutes < MINUTES_EN_COURS_APRES_CIGARETTE)) return [];
  return atteints.filter((j) => j.delaiMinutes <= DELAI_MAX_REPERE_EN_COURS);
}

/**
 * Jour depuis lequel les journées sans tabac sont comptées, pour « depuis le … » (L3 §B point 1) :
 * le jour du choix de l'objectif, ou la première journée déclarée si elle est plus ancienne
 * (changer d'objectif garde les journées : « depuis » ne doit jamais dire moins que le compteur).
 */
export function journeesCompteesDepuis(etat: EtatObjectif): Jour | undefined {
  return [etat.choisiLe, etat.journeesSansTabac[0]].filter((j): j is Jour => j !== undefined).sort()[0];
}

/**
 * **Estimation** des cigarettes en moins, en cumul (servira à l'écologie, S7 et S14). Ce n'est
 * pas une mesure : elle suppose que le rythme déclaré a tenu.
 *
 * - « j'ai arrêté » : jours depuis l'arrêt × cigarettes par jour d'avant ;
 * - « je diminue » / « je prépare » (suivi activé) : (départ − semaine) × jours depuis la date du
 *   chiffre de départ, seulement si le chiffre a baissé.
 *
 * Chiffres absents, ou résultat nul → `undefined`. Jamais négatif.
 */
export function cigarettesEnMoinsEstimees(etat: EtatObjectif, jour: Jour): number | undefined {
  if (etat.objectif === 'arrete') {
    const jours = joursDepuisArret(etat, jour);
    const avant = cigarettesParJourAvant(etat);
    if (jours === undefined || avant === undefined) return undefined;
    const n = jours * avant;
    return n > 0 ? n : undefined;
  }
  const enMoins = cigarettesDeMoinsParJour(etat);
  if (enMoins === undefined || etat.depart === undefined) return undefined;
  const jours = joursEntre(etat.depart.date, jour);
  const n = enMoins * jours;
  return n > 0 ? n : undefined;
}
