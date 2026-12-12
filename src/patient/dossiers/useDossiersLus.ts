import { useCallback, useEffect, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import { jourLocal } from '../objectif/objectif';
import type { ResultatEcriture } from '../progression/gestes';
import { ecrireDossiers, estLu, lireDossiers, marquerLu, type EtatDossiers } from './etat';

/**
 * Accès React à « dossier lu » (`etat.ts`), pour les écrans de dossiers (S12) : la tuile qui montre
 * « Lu », le lecteur qui marque le dossier à l'affichage de son dernier écran.
 *
 * - **Stockage indisponible ou plein** : rien n'est retenu, l'écran continue et le dossier reste
 *   « non lu » (aucune mémoire de repli : ni point ni progression ne dépendent de cette marque).
 * - Effacement ou restauration depuis « Mes données » : la liste est relue sur le disque.
 * - Marquer un dossier déjà lu ne réécrit rien et ne change pas sa date.
 */
export function useDossiersLus() {
  const [etat, setEtat] = useState<EtatDossiers>(() => lireDossiers());

  useEffect(() => surChangementDonnees(() => setEtat(lireDossiers())), []);

  /** Marque le dossier lu aujourd'hui (jour local). Relit le disque avant d'écrire : jamais de date écrasée. */
  const marquer = useCallback((id: string): ResultatEcriture => {
    const courant = lireDossiers();
    const suivant = marquerLu(courant, id, jourLocal(new Date()));
    if (suivant === courant) {
      setEtat(courant);
      return { ok: true };
    }
    const resultat = ecrireDossiers(suivant);
    if (resultat.ok) setEtat(suivant);
    return resultat;
  }, []);

  const lu = useCallback((id: string): boolean => estLu(etat, id), [etat]);

  return { etat, lu, marquer };
}
