/**
 * « Comment débuter » (P12/S14/T2, R2) — autorité : `docs/patient/premier-lancement.md`, §B (les
 * trois premiers pas de chaque objectif, validés en gate G1 le 2026-12-13, recopiés mot pour mot),
 * §C (ce que l'app dit quand on revient) et §G.2 (forme arrêtée : une carte sur Aujourd'hui).
 *
 * Chaque pas : un titre (à la première personne), un texte d'une à deux phrases, un écran cible qui
 * existe déjà (vérifié par `premiersPas.test.ts`). Aucun libellé de défi n'est repris (§B, « Les pas
 * face aux défis »). Le nom affiché sous le titre est celui de l'écran cible, lu dans le code.
 */
import { trouverDossier } from '../../content/tabac/dossiers';
import { OUTILS } from '../../content/tabac/outils';
import { titreListe, type CibleComprendre } from '../navigation';
import type { EtatObjectif, Jour, Objectif } from '../objectif/objectif';
import { dateEnLettres, TITRE_MON_OBJECTIF } from '../objectif/textes';
import { titreEcranSection } from '../substituts/titresSections';

/** Titre de la carte, sur Aujourd'hui (§B, tranché n° 13 (a)). */
export const TITRE_CARTE_PREMIERS_PAS = 'Pour bien commencer';
/** La ligne qui rouvre les pas, dans Mon parcours (§C). */
export const MES_PREMIERS_PAS = 'Mes premiers pas';
/** Le lien qui range la carte (§C). */
export const RANGER = 'Ranger dans Mon parcours';
/** Juste après « Ranger » (§C). */
export const ACCUSE_RANGE = "C'est rangé : vos premiers pas restent dans Mon parcours.";

/** L'écran qu'ouvre un pas : uniquement des ouvertures qui existent dans `navigation.ts`. */
export type CiblePas =
  | { type: 'objectif'; vers: Objectif }
  | { type: 'outil'; id: string }
  | { type: 'comprendre'; cible: CibleComprendre }
  | { type: 'dossier'; id: string };

export interface PasDebut {
  titre: string;
  texte: string;
  cible: CiblePas;
}

export interface PremiersPasObjectif {
  entree: string;
  pas: readonly PasDebut[];
}

export const PREMIERS_PAS: Record<Objectif, PremiersPasObjectif> = {
  // §B1 — « Je prépare un arrêt »
  prepare: {
    entree: 'Trois premiers pas pour préparer votre arrêt, à faire à votre rythme.',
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
    ],
  },
  // §B2 — « Je diminue »
  diminue: {
    entree: 'Trois premiers pas pour fumer moins. Commencez par celui que vous vous sentez capable de réussir.',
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
    ],
  },
  // §B3 — « J'ai arrêté »
  arrete: {
    entree: 'Trois repères pour tenir, surtout dans les premières semaines.',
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
  }
}

/**
 * Les pas à montrer pour un objectif, tels qu'ils s'affichent : pour « je prépare », une date déjà
 * choisie fait de B1-1 un pas fait (§C) — le seul pas que l'app sait fait.
 */
export function pasAMontrer(objectif: Objectif, etat: Pick<EtatObjectif, 'datePrevue'>, jour?: Jour): PasDebut[] {
  return PREMIERS_PAS[objectif].pas.map((p, i) =>
    objectif === 'prepare' && i === 0 && typeof etat.datePrevue === 'string' && etat.datePrevue !== ''
      ? { ...p, titre: JOUR_CHOISI_TITRE, texte: jourChoisiTexte(etat.datePrevue, jour) }
      : p,
  );
}
