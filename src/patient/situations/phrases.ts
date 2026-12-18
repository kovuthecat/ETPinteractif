import { Activity, Coffee, Hourglass, Moon, Sparkle, Users, Wind, type LucideIcon } from 'lucide-react';
import { libellePatient, nuances } from './libellesPatient';

/**
 * Les sept phrases de la racine de Mes outils (P16/S5, T2 ; réponse (b) de Thibault, 2026-12-15,
 * `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) : phrases et regroupements VALIDÉS (G1),
 * à la première personne. Seul endroit où vivent ces mots : ils ne se retouchent pas « pour qu'ils
 * sonnent mieux » (le test les compare mot pour mot). Les vingt situations de
 * `src/content/tabac/situations.ts` (libellés jamais réécrits) se rangent chacune dans une phrase et
 * une seule.
 *
 * `ton` : la couleur de l'icône, jamais le seul signal (l'icône et la phrase suffisent). L'ambre reste
 * aux signes du manque (planche 8) ; les autres prennent la couleur de leurs pastilles d'avant : bleu de
 * navigation pour les émotions, vert pour les automatismes.
 */
export type TonPhrase = 'vigilance' | 'nav' | 'confort';

export interface PhraseSituations {
  /** Identifiant stable (clé, `aria-controls`). */
  id: string;
  phrase: string;
  /** Identifiants de `SITUATIONS`, dans l'ordre où la phrase les déplie. */
  situations: readonly string[];
  icone: LucideIcon;
  ton: TonPhrase;
}

// à revalider (Thibault) : titre de l'écran, hors des sept phrases validées ; il remplace « Agir face à une
// situation » et sa phrase d'introduction.
export const TITRE_RACINE_OUTILS = "Qu'est-ce qui se passe ?";

export const PHRASES: readonly PhraseSituations[] = [
  {
    id: 'manque',
    phrase: 'Le manque est là',
    situations: ['manque', 'irritabilite', 'nervosite', 'craving'],
    icone: Activity,
    ton: 'vigilance',
  },
  {
    id: 'stress',
    phrase: "Je stresse, je suis à cran",
    situations: ['stress', 'anxiete'],
    icone: Wind,
    ton: 'nav',
  },
  {
    id: 'ennui',
    phrase: "Je m'ennuie, ou j'ai un coup de mou",
    situations: ['ennui', 'deprime'],
    icone: Hourglass,
    ton: 'nav',
  },
  {
    id: 'habitude',
    phrase: "C'est un moment où je fume d'habitude",
    situations: ['cafe', 'repas', 'pause', 'voiture', 'telephone'],
    icone: Coffee,
    ton: 'confort',
  },
  {
    id: 'autres',
    phrase: "Je suis avec d'autres",
    situations: ['social', 'alcool'],
    icone: Users,
    ton: 'confort',
  },
  {
    id: 'plaisir',
    phrase: "J'ai envie d'un plaisir ou d'un coup de fouet",
    situations: ['plaisir', 'stimulation'],
    icone: Sparkle,
    ton: 'nav',
  },
  {
    id: 'sommeil',
    phrase: "Je dors mal, je me concentre mal, j'ai faim",
    situations: ['sommeil', 'concentration', 'fringales'],
    icone: Moon,
    ton: 'vigilance',
  },
];

/** La phrase d'un identifiant de phrase, ou `undefined`. */
export function trouverPhrase(id: string): PhraseSituations | undefined {
  return PHRASES.find((p) => p.id === id);
}

/** La phrase qui range une situation (chacune est dans une et une seule), ou `undefined`. */
export function phraseDeSituation(situationId: string): PhraseSituations | undefined {
  return PHRASES.find((p) => p.situations.includes(situationId));
}

/**
 * Le petit texte sous une phrase (P18/S3, planche 7) : ses nuances en voix patient, séparées par un
 * point médian — « L'envie est très forte · Je suis irritable · Je suis nerveux ».
 */
export function sousTitrePhrase(phrase: PhraseSituations): string {
  return nuances(phrase.situations).map(libellePatient).join(' · ');
}
