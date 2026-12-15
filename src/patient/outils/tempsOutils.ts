/**
 * Le rangement des dix-sept outils en deux temps (P16/S5, T1 ; réponse (a) de Thibault, 2026-12-15,
 * `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) : ce qui aide MAINTENANT, en pleine
 * envie, et ce qui prépare LA PROCHAINE FOIS. Le rangement est une décision de contenu, donnée par
 * identifiant : il vit ici, sous `src/patient/`, jamais dans `src/content/tabac/` (partagé avec la
 * consultation).
 *
 * Trois listes fermées, dont l'ordre est celui de la décision :
 * - huit outils « Maintenant » que le bouton « Envie » peut lancer d'office, dans cet ordre (S7 lit
 *   `LANCES_D_OFFICE` : « le premier favori parmi eux, sinon Respirer »). « Mes raisons » (P17/S7)
 *   y entre par choix de Thibault (maquette P17/S4, planche 2 : « en favori, « Envie » ouvre « Mes
 *   raisons » ») : on n'y écrit pas, on y relit ses raisons ; rangée juste après Respirer, elle vient
 *   en tête de « Autre chose ? » quand Respirer est lancé ;
 * - trois outils « Maintenant » jamais lancés d'office (un favori parmi eux n'est pas lancé : il
 *   demande un choix ou une lecture) ;
 * - six outils « Pour la prochaine fois ».
 *
 * Un identifiant que ces listes ne connaissent pas (un outil d'une version future) va dans « Pour la
 * prochaine fois » et n'est jamais lancé d'office : dans le doute, rien ne se lance à la place de la
 * personne.
 */

export type TempsOutil = 'maintenant' | 'prochaine-fois';

/** Maintenant, lancés d'office par « Envie » : huit, dans cet ordre. */
export const LANCES_D_OFFICE: readonly string[] = [
  'outil-respiration',
  'outil-mes-raisons',
  'outil-vague-4d',
  'outil-bouger',
  'outil-surfer',
  'outil-mains-bouche',
  'outil-regarder',
  'outil-jouer',
];

/** Maintenant, jamais lancés d'office : trois. */
export const MAINTENANT_SANS_LANCEMENT: readonly string[] = [
  'outil-anti-ennui',
  'outil-refus',
  'outil-substituts',
];

/** Pour la prochaine fois : six. */
export const POUR_LA_PROCHAINE_FOIS: readonly string[] = [
  'outil-si-alors',
  'outil-place-nette',
  'outil-routine',
  'outil-journal',
  'outil-recompense',
  'outil-faux-pas',
];

/** Les dix-sept identifiants rangés : un outil de `OUTILS` absent d'ici n'a pas été rangé (le test le voit). */
export const OUTILS_RANGES: readonly string[] = [
  ...LANCES_D_OFFICE,
  ...MAINTENANT_SANS_LANCEMENT,
  ...POUR_LA_PROCHAINE_FOIS,
];

// à revalider (Thibault) : les deux titres de l'écran d'une situation (mots de la maquette, planche 5).
export const TITRE_MAINTENANT = 'Maintenant';
export const TITRE_PROCHAINE_FOIS = 'Pour la prochaine fois';

const MAINTENANT = new Set<string>([...LANCES_D_OFFICE, ...MAINTENANT_SANS_LANCEMENT]);
const D_OFFICE = new Set<string>(LANCES_D_OFFICE);

/** Le temps d'un outil ; un identifiant inconnu va dans « Pour la prochaine fois ». */
export function tempsDe(outilId: string): TempsOutil {
  return MAINTENANT.has(outilId) ? 'maintenant' : 'prochaine-fois';
}

/** « Envie » peut-il lancer cet outil d'office ? Jamais pour un identifiant inconnu. */
export function lanceDoffice(outilId: string): boolean {
  return D_OFFICE.has(outilId);
}

/**
 * Sépare des outils en deux temps en gardant, dans chacun, l'ordre reçu (celui que l'écran calcule
 * déjà pour la situation : les outils de la situation d'abord, puis les autres).
 */
export function rangerEnDeuxTemps<T extends { id: string }>(
  outils: readonly T[],
): { maintenant: T[]; prochaineFois: T[] } {
  const maintenant: T[] = [];
  const prochaineFois: T[] = [];
  for (const outil of outils) (tempsDe(outil.id) === 'maintenant' ? maintenant : prochaineFois).push(outil);
  return { maintenant, prochaineFois };
}
