/**
 * Textes de la présentation de l'app (P12/S14/T1) — autorité : `docs/patient/premier-lancement.md`,
 * §A (phrases validées en gate G1 le 2026-12-13, recopiées mot pour mot) et §G.1 (forme arrêtée).
 * Aucun mot n'est écrit ici qui ne soit dans le doc ; le test `rendu.test.tsx` vérifie chaque phrase
 * contre le doc lui-même et contre `controleTextes.ts`.
 *
 * L'écran 6 (« Où en êtes-vous ? ») n'a pas de texte à lui : c'est la carte de l'objectif, avec ses
 * textes actuels (`src/patient/objectif/textes.ts`).
 */
import { lignesAide, NUMEROS_AIDE, type SegmentAide } from '../pointDuJour/etatPointDuJour';

// Le nom en tête de chaque écran (§G.1) est `NOM_APP` (`../identite`), écrit à ce seul endroit.

/** Titre du premier écran (choix de Thibault, 2026-12-14 : « Bienvenue », sans le nom de l'app). */
export const TITRE_BIENVENUE = 'Bienvenue';

// Mots d'interface (§A, « Les mots d'interface ») : ceux des dossiers de Comprendre, et « Fermer »
// pour la présentation rouverte depuis « À propos » (En attente n° 2, réponse (2-i) du 2026-12-13).
export const PRECEDENT = 'Précédent';
export const SUIVANT = 'Suivant';
export const FERMER = 'Fermer';
/** Lien en bas d'« À propos » (§A, sous-question de la planche 1, « oui »). */
export const REVOIR_LA_PRESENTATION = 'Revoir la présentation';

/** « 2 sur 6 » (forme de la maquette ; rouverte, la présentation compte cinq écrans). */
export function compteurPresentation(numero: number, sur: number): string {
  return `${numero} sur ${sur}`;
}

// --- Les phrases validées (§A, « Les phrases de la présentation ») ------------------------------

export const P1 =
  'Cette application réunit des informations et des outils pour qui veut arrêter de fumer ou fumer moins, à votre rythme.';
export const P2 = 'Elle ne donne ni dose ni avis médical, et ne remplace pas un professionnel de santé.';
export const P3 =
  "Ce qui a fait ses preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un professionnel.";
export const E2_NOM = 'Comprendre';
export const E2 = 'Les substituts, des fiches et de courts dossiers pour comprendre ce qui se passe.';
export const E4_NOM = 'Mon parcours';
export const E4 = 'Votre objectif, votre carnet de suivi, et le chemin déjà fait.';
export const D_A = "Ce que vous notez et ce que vous répondez reste sur l'appareil : rien n'est envoyé.";
export const D_B = 'Vous pouvez tout effacer quand vous voulez, dans Mon parcours, « Mes données ».';
export const H3 = 'Ces numéros restent dans Mon parcours, « À propos ».';

/** Écran 2 : les deux gestes dessinés, puis leurs deux phrases (§A, écran 2). */
export const GESTE_ENVIE = "J'ai une envie de fumer";
export const GESTE_NOTER = 'Noter une cigarette';
export const ECRAN2_ENVIE =
  "Sur Aujourd'hui, « J'ai une envie de fumer » ouvre Mes outils : dites ce qui se passe, l'app propose quoi faire.";
export const ECRAN2_NOTER = '« Noter une cigarette » la garde dans votre carnet, sans commentaire.';

/**
 * H1 et H2 : les lignes d'aide de l'app (`lignesAide`, numéros vérifiés, liens d'appel), avec un mot
 * changé dans la présentation seule — « idées noires » au lieu d'« idées de mort » (H1, **à
 * revalider** ; portée hors de la présentation : En attente n° 3, non tranchée). Un numéro qui cesse
 * d'être vérifié disparaît, et la phrase se recompose, comme dans `lignesAide`.
 */
// à revalider (Thibault) : H1, « idées noires » (point clinique signalé, En attente n° 3)
export const H1_DEBUT_APP = 'Si vous avez des idées de mort : appelez le ';
export const H1_DEBUT = 'Si vous avez des idées noires : appelez le ';

export function lignesAidePresentation(numeros: Parameters<typeof lignesAide>[0] = NUMEROS_AIDE): SegmentAide[][] {
  return lignesAide(numeros).map((ligne) => ligne.map((segment) => (segment === H1_DEBUT_APP ? H1_DEBUT : segment)));
}

// --- Les cinq écrans (§A, « Les cinq écrans ») -----------------------------------------------------

export type IllustrationPresentation = 'p-app' | 'p-espaces' | 'p-tel' | 'p-aide';

export type EcranPresentation =
  | { id: 'bienvenue'; titre: string; illustration: IllustrationPresentation; texte: readonly string[] }
  | { id: 'gestes'; titre: string; texte: readonly string[] }
  | {
      id: 'espaces';
      titre: string;
      illustration: IllustrationPresentation;
      espaces: readonly { nom: string; texte: string }[];
    }
  | { id: 'donnees'; titre: string; illustration: IllustrationPresentation; texte: readonly string[] }
  | { id: 'aide'; titre: string; illustration: IllustrationPresentation; texte: readonly string[]; apres: string };

export const ECRANS_PRESENTATION: readonly EcranPresentation[] = [
  { id: 'bienvenue', titre: TITRE_BIENVENUE, illustration: 'p-app', texte: [P1, P2] },
  { id: 'gestes', titre: "Quand l'envie arrive", texte: [ECRAN2_ENVIE, ECRAN2_NOTER] },
  {
    id: 'espaces',
    titre: 'Comprendre, et suivre son chemin',
    illustration: 'p-espaces',
    espaces: [
      { nom: E2_NOM, texte: E2 },
      { nom: E4_NOM, texte: E4 },
    ],
  },
  { id: 'donnees', titre: 'Rien ne quitte votre téléphone', illustration: 'p-tel', texte: [D_A, D_B] },
  // P3, puis H1 et H2 (les lignes d'aide, rendues avec leurs liens d'appel), puis H3.
  { id: 'aide', titre: "Où trouver de l'aide", illustration: 'p-aide', texte: [P3], apres: H3 },
];

/** Six écrans à la première ouverture : les cinq ci-dessus, puis « Où en êtes-vous ? » (§A, §G.1). */
export const NOMBRE_ECRANS_PREMIERE = ECRANS_PRESENTATION.length + 1;
/** Rouverte depuis « À propos » : les cinq écrans, sans l'écran de l'objectif (En attente n° 2, (2-i)). */
export const NOMBRE_ECRANS_REVUE = ECRANS_PRESENTATION.length;
