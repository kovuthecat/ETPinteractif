/**
 * Le rangement des dix-huit outils en deux temps (P16/S5, T1 ; réponse (a) de Thibault, 2026-12-15,
 * `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) : ce qui aide MAINTENANT, en pleine
 * envie, et ce qui prépare LA PROCHAINE FOIS. Le rangement est une décision de contenu, donnée par
 * identifiant : il vit ici, sous `src/patient/`, jamais dans `src/content/tabac/` (partagé avec la
 * consultation).
 *
 * Trois listes fermées, dont l'ordre est celui de la décision :
 * - sept outils « Maintenant » que le bouton « Envie » peut lancer d'office, dans cet ordre (S7 lit
 *   `LANCES_D_OFFICE` : « le premier favori parmi eux, sinon Respirer »). « Mes raisons » (P17/S7)
 *   y entre par choix de Thibault (maquette P17/S4, planche 2 : « en favori, « Envie » ouvre « Mes
 *   raisons » ») : on n'y écrit pas, on y relit ses raisons ; rangée juste après Respirer, elle vient
 *   en tête de « Autre chose ? » quand Respirer est lancé ;
 * - trois outils « Maintenant » jamais lancés d'office (un favori parmi eux n'est pas lancé : il
 *   demande un choix ou une lecture) ;
 * - huit outils « Pour la prochaine fois » — « Occuper les mains et la bouche » y est passé (P18/S3,
 *   planche 8 : c'est une liste de ce qu'on garde sur soi ; il n'est plus lancé d'office ni proposé
 *   dans « Autre chose ? ») ; « Mes pensées-pièges » (P19/S2) y entre juste après « Mes plans “SI…
 *   ALORS…” » (il se fait à froid ; jamais lancé d'office). À l'écran, l'ordre est celui de `OUTILS`
 *   (`rangerEnDeuxTemps`) : c'est sa place dans le catalogue qui le met là.
 *
 * Un identifiant que ces listes ne connaissent pas (un outil d'une version future) va dans « Pour la
 * prochaine fois » et n'est jamais lancé d'office : dans le doute, rien ne se lance à la place de la
 * personne.
 *
 * Par-dessus, l'écran d'une phrase range ses outils selon les situations d'où l'on vient
 * (`rangerPourSituations`, P18/S3, planche 8) : ajouts propres à l'app, temps qui dépend du moment,
 * l'outil propre à la situation en tête de « Maintenant ». `src/content/tabac/outils.ts` n'est pas
 * touché : la consultation garde son rangement.
 */
import { selectionnerOutilsPertinents, type Outil } from '../../content/tabac/outils';
import type { SituationDef } from '../../content/tabac/situations';

export type TempsOutil = 'maintenant' | 'prochaine-fois';

/** Maintenant, lancés d'office par « Envie » : sept, dans cet ordre. */
export const LANCES_D_OFFICE: readonly string[] = [
  'outil-respiration',
  'outil-mes-raisons',
  'outil-vague-4d',
  'outil-bouger',
  'outil-surfer',
  'outil-regarder',
  'outil-jouer',
];

/** Maintenant, jamais lancés d'office : trois. */
export const MAINTENANT_SANS_LANCEMENT: readonly string[] = [
  'outil-anti-ennui',
  'outil-refus',
  'outil-substituts',
];

/** Pour la prochaine fois : huit. */
export const POUR_LA_PROCHAINE_FOIS: readonly string[] = [
  'outil-si-alors',
  'outil-pensees-pieges',
  'outil-place-nette',
  'outil-routine',
  'outil-mains-bouche',
  'outil-journal',
  'outil-recompense',
  'outil-faux-pas',
];

/** Les dix-huit identifiants rangés : un outil de `OUTILS` absent d'ici n'a pas été rangé (le test le voit). */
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

// ---------------------------------------------------------------------------------------------
// Le rangement selon d'où l'on vient (P18/S3, T2 ; planche 8 de `design/maquettes/corrections-revue.html`,
// six changements cochés le 2026-12-18). Couche de l'app seulement.
// ---------------------------------------------------------------------------------------------

/**
 * Outils que l'app ajoute à une situation (planche 8 : « Respirer » au manque et à l'envie
 * irrépressible — il est déjà lancé d'office par « Envie »). Ajout de l'app : `outils.ts` ne change pas.
 */
export const AJOUTS_PAR_SITUATION: Readonly<Record<string, readonly string[]>> = {
  manque: ['outil-respiration'],
  craving: ['outil-respiration'],
};

/** Les moments d'habitude (planche 8) : café, après manger, pause, voiture, téléphone. */
export const MOMENTS_HABITUDE: readonly string[] = ['cafe', 'repas', 'pause', 'voiture', 'telephone'];

/** « Casser la routine » : « Pour la prochaine fois » d'ordinaire, « Maintenant » à un moment d'habitude. */
export const ROUTINE = 'outil-routine';

/** Les 4D : quand un outil propre passe en tête, elles restent juste dessous (planche 8). */
export const VAGUE_4D = 'outil-vague-4d';

// à revalider (Thibault) : la ligne sous le titre de « Casser la routine » quand il est en « Maintenant »
// (mots de la planche 8).
export const ROUTINE_MAINTENANT = 'Changer un détail, maintenant';

const auMomentHabitude = (situations: readonly string[]) => situations.some((id) => MOMENTS_HABITUDE.includes(id));

/**
 * Le temps d'un outil selon les situations d'où l'on vient : celui du rangement (`tempsDe`), sauf
 * « Casser la routine » à un moment d'habitude, qui passe en « Maintenant ». Sans situation : `tempsDe`.
 */
export function tempsDans(outilId: string, situations: readonly string[]): TempsOutil {
  if (outilId === ROUTINE && auMomentHabitude(situations)) return 'maintenant';
  return tempsDe(outilId);
}

/** Ce qui s'écrit sous le titre d'un outil rangé en « Maintenant » d'ici, ou `null` (le titre suffit). */
export function presentationDans(outilId: string, situations: readonly string[]): string | null {
  return outilId === ROUTINE && auMomentHabitude(situations) ? ROUTINE_MAINTENANT : null;
}

/**
 * Les outils d'une ou plusieurs situations (une phrase entière, ou la nuance choisie), rangés en deux
 * temps pour l'app :
 * 1. la sélection et le tri de la consultation (`selectionnerOutilsPertinents`), avec les ajouts de
 *    l'app (`AJOUTS_PAR_SITUATION`) — chaque outil une fois ;
 * 2. le temps de chacun selon d'où l'on vient (`tempsDans`) ;
 * 3. en tête de « Maintenant », l'outil propre à la situation (lié à elle, non transverse) passe devant
 *    les 4D, qui viennent juste dessous : l'outil que l'app met en avant ici (un ajout, « Casser la
 *    routine » à un moment d'habitude), sinon le premier outil propre dans l'ordre calculé. Le reste
 *    garde cet ordre. Aucun outil propre en « Maintenant » : l'ordre calculé, tel quel.
 * « Pour la prochaine fois » garde l'ordre calculé.
 */
export function rangerPourSituations<T extends Outil>(
  outils: readonly T[],
  situations: readonly SituationDef[],
): { maintenant: T[]; prochaineFois: T[] } {
  const ids = situations.map((s) => s.id);
  const ajoutesPour = (outilId: string) => ids.filter((id) => AJOUTS_PAR_SITUATION[id]?.includes(outilId));
  // Les ajouts comptent comme des liens de l'outil à la situation, pour la sélection et pour « propre ».
  const lies = (o: T) => [...o.situations, ...ajoutesPour(o.id)];
  const augmentes = outils.map((o) => ({ ...o, situations: lies(o) }));
  const parId = new Map(outils.map((o) => [o.id, o]));
  const retenus = selectionnerOutilsPertinents(augmentes, [...situations]).map((o) => parId.get(o.id)!);

  const maintenant: T[] = [];
  const prochaineFois: T[] = [];
  for (const o of retenus) (tempsDans(o.id, ids) === 'maintenant' ? maintenant : prochaineFois).push(o);

  const misEnAvant = (o: T) => ajoutesPour(o.id).length > 0 || presentationDans(o.id, ids) !== null;
  const propre = (o: T) => !o.transverse && lies(o).some((id) => ids.includes(id));
  const tete = maintenant.find(misEnAvant) ?? maintenant.find(propre);
  if (!tete) return { maintenant, prochaineFois };
  const quatreD = maintenant.find((o) => o.id === VAGUE_4D && o !== tete);
  const dessous = quatreD ? [quatreD] : [];
  return {
    maintenant: [tete, ...dessous, ...maintenant.filter((o) => o !== tete && o !== quatreD)],
    prochaineFois,
  };
}
