import type { Outil } from '../../content/tabac/outils';
import { OUTILS_INTERACTIFS } from '../../features/tabac/boite-a-outils/outils-interactifs/registry';

/**
 * Outils que l'app câble elle-même, sans entrée au registre partagé avec la consultation
 * (`OUTILS_INTERACTIFS`) : « Jouer » (P13/S6) vit sous `src/patient/jouer/`, « Regarder » (P15/S8)
 * sous `src/patient/regarder/`, « Mes raisons » (P17/S7) montre la carte de `src/patient/motivations/`,
 * « Mes pensées-pièges » (P19/S2) vit sous `src/patient/pensees/` ; aucun n'entre dans le registre —
 * ils sont réservés à l'app, et le registre est partagé.
 */
export const OUTILS_CABLES_APP: ReadonlySet<string> = new Set([
  'outil-jouer',
  'outil-regarder',
  'outil-mes-raisons',
  'outil-pensees-pieges',
]);

/**
 * Un outil « se lance » dans l'app (sa carte porte « Démarrer ») : il a un composant au registre
 * partagé, ou l'app le câble elle-même. Seul endroit où l'app en décide.
 */
export function aUnDepart(outil: Outil): boolean {
  return Boolean(outil.interactif && OUTILS_INTERACTIFS[outil.interactif]) || OUTILS_CABLES_APP.has(outil.id);
}
