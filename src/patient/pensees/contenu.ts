/**
 * Contenu de « Mes pensées-pièges » (app patient) : les neuf pensées en quatre groupes, les réponses
 * proposées par groupe, la réponse réservée à « je diminue » et les renvois d'outil.
 *
 * Du contenu, rien que des données. Les phrases sont celles de `docs/patient/pensees-pieges.md` (validé
 * en G1 par Thibault le 2026-12-19), recopiées mot pour mot, écriture inclusive comprise. `textes.test.ts`
 * le vérifie contre le doc lui-même.
 *
 * Règles tenues : défusion, jamais contestation ; pas de balance décisionnelle (R9) ; aucun mot qui juge
 * la pensée ; aucune consigne de suppression ; aucun chiffre, aucune promesse. « De toute façon, j'ai déjà
 * craqué » n'est pas dans la liste (arbitrage 5) : elle relève de « Un écart, et après ? ».
 */
import type { Objectif } from '../objectif/objectif';

/** Un renvoi vers un outil de l'app, par identifiant ; le bouton porte le titre existant de l'outil. */
export type IdOutilRenvoi = 'outil-respiration' | 'outil-recompense';

export interface Pensee {
  /** Identifiant stable, gardé dans `etp.patient.pensees`. */
  id: string;
  texte: string;
}

export interface Reponse {
  texte: string;
  /** Bouton vers un outil, sous la réponse. */
  renvoi?: IdOutilRenvoi;
}

export interface Groupe {
  id: string;
  /** Titre en langage courant (les noms savants restent dans le doc). */
  titre: string;
  pensees: readonly Pensee[];
  /** Les réponses proposées à chaque pensée du groupe. */
  reponses: readonly Reponse[];
}

export const GROUPES: readonly Groupe[] = [
  {
    id: 'attentes',
    titre: "Ce que j'en attends",
    pensees: [
      { id: 'me-ferait-du-bien', texte: 'Une cigarette me ferait du bien.' },
      { id: 'moment-meilleur', texte: 'Avec une cigarette, ce moment sera meilleur.' },
    ],
    reponses: [
      { texte: 'Je remarque la pensée « ça me ferait du bien ». C\'est une pensée, pas un ordre.' },
      { texte: 'Ce que je cherche là, c\'est une pause. Je peux la prendre autrement.' },
    ],
  },
  {
    id: 'malaise',
    titre: 'Pour faire passer un malaise',
    pensees: [
      { id: 'stresse-il-faut-fumer', texte: 'Quand je suis stressé·e, il faut que je fume.' },
      { id: 'pas-me-calmer', texte: "Je n'arriverai pas à me calmer sans fumer." },
    ],
    reponses: [
      { texte: 'Oui, fumer me soulage sur le moment : la cigarette calme surtout la tension du manque.' },
      { texte: "Le stress et l'envie arrivent ensemble, mais l'un n'oblige pas l'autre." },
      { texte: 'Mon stress est réel. Je peux d\'abord respirer lentement, puis voir.', renvoi: 'outil-respiration' },
    ],
  },
  {
    id: 'juste-cette-fois',
    titre: 'Juste cette fois',
    pensees: [
      { id: 'juste-une', texte: 'Juste une, ça ne compte pas.' },
      { id: 'bien-meritee', texte: "Celle-là, je l'ai bien méritée." },
      { id: 'pas-le-bon-jour', texte: "Aujourd'hui, ce n'est pas le bon jour pour tenir." },
    ],
    reponses: [
      { texte: 'Je connais la pensée « juste une ». Je peux attendre un peu avant de décider.' },
      { texte: 'Je mérite une récompense. Je choisis laquelle je m\'offre.', renvoi: 'outil-recompense' },
    ],
  },
  {
    id: 'envie',
    titre: "Sur l'envie elle-même",
    pensees: [
      { id: 'ne-vais-pas-tenir', texte: 'Je ne vais pas tenir.' },
      { id: 'envie-ne-passera-pas', texte: 'Cette envie ne passera pas.' },
    ],
    reponses: [
      { texte: "L'envie monte, puis elle redescend. Je peux la regarder passer." },
      // Rédigée pour l'outil, sans appui direct dans les rapports : validée en G1 le 2026-12-19.
      { texte: "Je n'ai pas à tenir toute la journée : seulement cette envie-ci." },
    ],
  },
];

/** La seule pensée qui reçoit la réponse réservée à « je diminue » (doc : groupe « Juste cette fois »). */
export const PENSEE_JUSTE_UNE = 'juste-une';

/** Réponse proposée en plus, à « Juste une, ça ne compte pas. », pour « Je diminue » seulement. */
export const REPONSE_DIMINUE = "Est-ce celle que j'avais prévue ?";

/** Les neuf pensées de la liste, dans l'ordre. Une pensée écrite par la personne n'a que le champ libre. */
export const PENSEES: readonly Pensee[] = GROUPES.flatMap((g) => g.pensees);

export function trouverPensee(id: string): Pensee | undefined {
  return PENSEES.find((p) => p.id === id);
}

export function groupeDe(idPensee: string): Groupe | undefined {
  return GROUPES.find((g) => g.pensees.some((p) => p.id === idPensee));
}

/**
 * Les réponses proposées à une pensée de la liste : celles de son groupe, puis (« Je diminue » et « Juste
 * une, ça ne compte pas. » seulement) la question « Est-ce celle que j'avais prévue ? ».
 */
export function reponsesProposees(idPensee: string, objectif: Objectif | null): readonly Reponse[] {
  const groupe = groupeDe(idPensee);
  if (!groupe) return [];
  if (idPensee === PENSEE_JUSTE_UNE && objectif === 'diminue') return [...groupe.reponses, { texte: REPONSE_DIMINUE }];
  return groupe.reponses;
}

/** Tous les renvois du contenu, pour les tests et pour S2. */
export function tousLesRenvois(): IdOutilRenvoi[] {
  return [...new Set(GROUPES.flatMap((g) => g.reponses.flatMap((r) => (r.renvoi ? [r.renvoi] : []))))];
}
