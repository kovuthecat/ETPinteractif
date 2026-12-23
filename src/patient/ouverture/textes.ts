/**
 * Textes de la présentation de l'app (P12/S14/T1) — autorité : `docs/patient/premier-lancement.md`,
 * §A (phrases validées en gate G1 le 2026-12-13, puis le 2026-12-22, recopiées mot pour mot).
 * Aucun mot n'est écrit ici qui ne soit dans le doc ; le test `rendu.test.tsx` vérifie chaque phrase
 * contre le doc lui-même et contre `controleTextes.ts`.
 *
 * Trois écrans à la première ouverture (P22/S1, décision du 2026-12-22) : bienvenue et vie privée,
 * aide, puis « Où en êtes-vous ? ». Ce dernier n'a pas de texte à lui : c'est la carte de l'objectif,
 * avec ses textes actuels (`src/patient/objectif/textes.ts`).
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

/** « 2 sur 3 » (forme de la maquette ; rouverte, la présentation compte deux écrans). */
export function compteurPresentation(numero: number, sur: number): string {
  return `${numero} sur ${sur}`;
}

// --- Les phrases validées (§A, « Les phrases de la présentation ») ------------------------------

// P23 (`docs/patient/textes-p23.md`, point 1) : la première phrase accueille aussi qui hésite.
export const P1 =
  "Que vous ayez décidé ou non d'arrêter, cette application réunit des informations et des outils, à votre rythme.";
export const P2 =
  "Elle ne fixe pas la dose : elle vous aide à l'ajuster, avec votre soignant. Elle ne remplace pas un professionnel de santé.";
export const P3 =
  "Ce qui a fait ses preuves pour arrêter, ce sont les substituts nicotiniques et l'accompagnement par un professionnel.";
export const MEDICAMENTS =
  "Il existe aussi des médicaments sur ordonnance pour arrêter de fumer. Votre médecin peut vous dire s'ils vous conviennent.";
export const D_A = "Ce que vous notez et ce que vous répondez reste sur l'appareil : rien n'est envoyé.";
// P18 (décision du 2026-12-18, point 1) : l'effacement est derrière la roue de Mon parcours, l'écran le dit.
export const D_B = 'Vous pouvez tout effacer quand vous voulez : dans Mon parcours, touchez la roue, puis « Mes données ».';
// P23 (décision du 2026-12-23, point 16) : un seul numéro précède la phrase.
export const H3 = 'Ce numéro reste dans Mon parcours, « À propos ».';

/**
 * Les lignes d'aide de la présentation (`lignesAide`, numéros vérifiés, liens d'appel) : la seule
 * ligne de Tabac Info Service. La ligne du 3114 (avec le 15 et le 112, qu'elle porte) ne s'y montre
 * pas (décision du 2026-12-22) ; elle reste dans « À propos » et après « Très mal », que
 * `lignesAide` sert sans changement. Un numéro qui cesse d'être vérifié disparaît.
 */
export function lignesAidePresentation(numeros: Parameters<typeof lignesAide>[0] = NUMEROS_AIDE): SegmentAide[][] {
  return lignesAide(numeros).filter((ligne) => ligne.includes(numeros.tabacInfoService));
}

// --- Les écrans (§A) -------------------------------------------------------------------------------

export type IllustrationPresentation = 'p-app' | 'p-aide';

export type EcranPresentation =
  | { id: 'bienvenue'; titre: string; illustration: IllustrationPresentation; texte: readonly string[] }
  | { id: 'aide'; titre: string; illustration: IllustrationPresentation; texte: readonly string[]; apres: string };

export const ECRANS_PRESENTATION: readonly EcranPresentation[] = [
  // L'accueil et la vie privée sur le même écran.
  { id: 'bienvenue', titre: TITRE_BIENVENUE, illustration: 'p-app', texte: [P1, P2, D_A, D_B] },
  // P3 et les médicaments, puis H2 (la ligne d'aide, rendue avec son lien d'appel), puis H3.
  { id: 'aide', titre: "Où trouver de l'aide", illustration: 'p-aide', texte: [P3, MEDICAMENTS], apres: H3 },
];

/** Trois écrans à la première ouverture : les deux ci-dessus, puis « Où en êtes-vous ? » (§A). */
export const NOMBRE_ECRANS_PREMIERE = ECRANS_PRESENTATION.length + 1;
/** Rouverte depuis « À propos » : les deux écrans, sans l'écran de l'objectif (En attente n° 2, (2-i)). */
export const NOMBRE_ECRANS_REVUE = ECRANS_PRESENTATION.length;
