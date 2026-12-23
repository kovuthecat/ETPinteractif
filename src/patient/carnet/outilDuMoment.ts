/**
 * L'outil qui va avec un moment du carnet (P18/S5, planche 5) : « Le plus souvent cette semaine : le
 * stress (3 fois) » propose le premier outil de « Maintenant » de la phrase du même nom — celui que
 * « Qu'est-ce qui se passe ? » mettrait en tête pour ce moment (`rangerPourSituations`,
 * `outils/tempsOutils.ts`, lu et non modifié). Sept moments du carnet portent les identifiants des
 * sept phrases : c'est ce qui les relie. L'alcool (P23/S6) n'a pas de phrase : il propose les plans
 * « SI… ALORS… » ; « autre chose » ne propose rien.
 */
import { OUTILS, type Outil } from '../../content/tabac/outils';
import { SITUATIONS } from '../../content/tabac/situations';
import { rangerPourSituations } from '../outils/tempsOutils';
import { trouverPhrase } from '../situations/phrases';

/** Le premier outil de « Maintenant » de la phrase d'un moment, ou `null` (moment inconnu, ou aucun outil). */
export function outilDuMoment(momentId: string): Outil | null {
  if (momentId === 'alcool') return OUTILS.find((o) => o.id === 'outil-si-alors') ?? null;
  const phrase = trouverPhrase(momentId);
  if (!phrase) return null;
  const situations = phrase.situations.flatMap((id) => SITUATIONS.filter((s) => s.id === id));
  return rangerPourSituations(OUTILS, situations).maintenant[0] ?? null;
}
