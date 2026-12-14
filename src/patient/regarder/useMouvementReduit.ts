import { useEffect, useState } from 'react';

/**
 * « Réduire les animations » (réglage du téléphone), pour les scènes de « Regarder » (P15/S8), que
 * le code peint lui-même : sous ce réglage, des images fixes (planche 6). Les transitions CSS sont
 * déjà coupées par la règle globale de `src/styles/global.css`. Propre à ce dossier : « Regarder »
 * n'importe rien de « Jouer ».
 */
const REQUETE = '(prefers-reduced-motion: reduce)';

/** Ce que l'on sait de la fenêtre : `matchMedia` peut manquer (rendu hors navigateur, vieux moteur). */
interface FenetreMedia {
  matchMedia?: (requete: string) => { matches: boolean };
}

/** Le réglage, lu une fois ; repli `false` si `matchMedia` est absent ou échoue. */
export function lireMouvementReduit(fenetre: FenetreMedia | undefined = globalThis as FenetreMedia): boolean {
  try {
    return typeof fenetre?.matchMedia === 'function' ? fenetre.matchMedia(REQUETE).matches : false;
  } catch {
    return false;
  }
}

/** Le réglage, suivi s'il change pendant que l'outil est ouvert. */
export function useMouvementReduit(): boolean {
  const [reduit, setReduit] = useState(() => lireMouvementReduit());
  useEffect(() => {
    if (typeof globalThis.matchMedia !== 'function') return;
    const media = globalThis.matchMedia(REQUETE);
    const suivre = () => setReduit(media.matches);
    suivre();
    media.addEventListener?.('change', suivre);
    return () => media.removeEventListener?.('change', suivre);
  }, []);
  return reduit;
}
