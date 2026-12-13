import { useCallback, useEffect, useState } from 'react';
import type { ResultatEcriture } from '../progression/gestes';
import { basculerFavori, favorisCourants, modifierFavoris, surFavoris } from './favoris';

/**
 * Accès React aux favoris (`favoris.ts`), sur le modèle de `objectif/useObjectif.ts` : lecture,
 * écriture, rafraîchissement entre écrans montés en même temps, effacement et restauration suivis
 * (le magasin de `favoris.ts` s'abonne lui-même à `surChangementDonnees`).
 *
 * **Écriture impossible** (stockage indisponible ou plein) : la liste suit en mémoire pour la session
 * (repli de l'invariant n° 1) ; `basculer` rend `{ ok: false }` et l'écran le dit, une fois.
 */
export function useFavoris() {
  const [favoris, setFavoris] = useState<string[]>(favorisCourants);

  useEffect(() => {
    // Une écriture entre le premier rendu et l'abonnement ne doit pas se perdre.
    setFavoris(favorisCourants());
    return surFavoris(setFavoris);
  }, []);

  /** Marque ou démarque un outil, par identifiant. */
  const basculer = useCallback((id: string): ResultatEcriture => modifierFavoris((liste) => basculerFavori(liste, id)), []);

  return { favoris, estFavori: (id: string) => favoris.includes(id), basculer };
}
