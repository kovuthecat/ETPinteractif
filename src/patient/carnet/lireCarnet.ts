/**
 * Lecture du carnet de suivi, sûre pour qui ne l'écrit pas (le compagnon de l'écran d'accueil).
 *
 * `PatientCarnet` écrit le carnet ; une sauvegarde ancienne ou retouchée, restaurée par « Mes
 * données », peut y avoir laissé une forme inattendue. Ici, seules les entrées bien formées sortent,
 * et rien ne lève : stockage absent, illisible ou qui n'est pas un tableau → tableau vide.
 */
import { readJSON } from '../lib/storage';
import { estMoment, texteMomentLibre, type CarnetEntry } from '../lib/carnetSynthese';

/** Clé localStorage du carnet (E7, revue-chrome-2026-07). NE JAMAIS la changer : elle viderait le
 *  carnet de tous les appareils déjà installés. */
export const CLE_CARNET = 'etp.patient.carnetConso';

/** Entrées bien formées du carnet : objet dont `dateHeure` est une chaîne. `contexte` et `ressenti`
 *  absents ou non textuels deviennent une chaîne vide ; un `id` absent est remplacé par un repère
 *  de position (jamais écrit sur le disque). */
export function lireCarnet(): CarnetEntry[] {
  const brut = readJSON<unknown>(CLE_CARNET, []);
  if (!Array.isArray(brut)) return [];
  const entrees: CarnetEntry[] = [];
  brut.forEach((candidate: unknown, index) => {
    if (typeof candidate !== 'object' || candidate === null || Array.isArray(candidate)) return;
    const o = candidate as Record<string, unknown>;
    if (typeof o.dateHeure !== 'string') return;
    const momentLibre = texteMomentLibre(o.moment, o.momentLibre);
    entrees.push({
      id: typeof o.id === 'string' ? o.id : `entree-${index}`,
      dateHeure: o.dateHeure,
      contexte: typeof o.contexte === 'string' ? o.contexte : '',
      ressenti: typeof o.ressenti === 'string' ? o.ressenti : '',
      // Le moment touché (P18/S5) : facultatif ; une entrée ancienne n'en a pas, un identifiant inconnu
      // (sauvegarde retouchée, version future) est écarté, l'entrée reste lisible.
      ...(estMoment(o.moment) ? { moment: o.moment } : {}),
      // Les mots écrits sous « autre chose » (P23/S6) : lus sous ce moment seulement.
      ...(momentLibre !== undefined ? { momentLibre } : {}),
      // La pensée d'avant la cigarette (P21/S3) : lue si c'est une chaîne non vide, sinon l'entrée reste
      // lisible sans elle.
      ...(typeof o.pensee === 'string' && o.pensee.trim() !== '' ? { pensee: o.pensee } : {}),
    });
  });
  return entrees;
}
