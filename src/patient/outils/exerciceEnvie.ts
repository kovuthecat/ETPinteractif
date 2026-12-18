/**
 * L'exercice que lance « Envie » (P16/S7, T1 ; décision du 2026-12-15,
 * `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) : un toucher, et l'exercice a commencé.
 *
 * Fonctions pures : elles reçoivent la liste des favoris (lue par l'appelant au moment du toucher, dans
 * l'ordre de `etp.patient.favoris` : le plus anciennement marqué en premier) et les outils que l'app
 * connaît ; elles ne lisent ni n'écrivent rien.
 *
 * Seuls les sept outils « lancés d'office » (`LANCES_D_OFFICE`, `tempsOutils.ts`) peuvent partir seuls :
 * un favori où l'on écrit, où l'on choisit ou où l'on lit n'est jamais lancé à la place de la personne
 * — sauf « Mes raisons » (P17/S7), ses propres raisons à relire, que Thibault a voulu lançable.
 * « Occuper les mains et la bouche » n'en est plus (P18/S3, planche 8 : rangé en « Pour la prochaine
 * fois ») : ni lancé d'office, ni proposé dans « Autre chose ? ».
 */
import { LANCES_D_OFFICE, lanceDoffice } from './tempsOutils';

/** L'exercice lancé quand aucun favori ne convient : Respirer. */
export const EXERCICE_PAR_DEFAUT = 'outil-respiration';

function connu(outils: readonly { id: string }[], id: string): boolean {
  return outils.some((o) => o.id === id);
}

/**
 * Le premier favori, dans l'ordre de la liste, qui se lance d'office et que l'app connaît ; sinon
 * Respirer.
 */
export function choisirExercice(favoris: readonly string[], outils: readonly { id: string }[]): string {
  return favoris.find((id) => lanceDoffice(id) && connu(outils, id)) ?? EXERCICE_PAR_DEFAUT;
}

/**
 * Les autres exercices proposés sous « Autre chose ? » : les outils lancés d'office que l'app connaît,
 * sauf celui en cours — les favoris d'abord (dans l'ordre de la liste), puis les autres dans l'ordre de
 * `LANCES_D_OFFICE`. Rend les outils eux-mêmes, pour que l'écran ait leur titre.
 */
export function autresExercices<T extends { id: string }>(
  courant: string,
  favoris: readonly string[],
  outils: readonly T[],
): T[] {
  const ordre = [...favoris.filter((id) => lanceDoffice(id)), ...LANCES_D_OFFICE];
  const vus = new Set<string>([courant]);
  const sortie: T[] = [];
  for (const id of ordre) {
    if (vus.has(id)) continue;
    vus.add(id);
    const outil = outils.find((o) => o.id === id);
    if (outil) sortie.push(outil);
  }
  return sortie;
}
