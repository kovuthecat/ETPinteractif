import { useCallback, useEffect, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import type { ResultatEcriture } from '../progression/gestes';
import { progression } from '../progression/points';
import { useProgression } from '../progression/useProgression';
import { ecrireCompagnon, lireCompagnon, surEcritureCompagnon, type EtatCompagnon } from './etat';
import { vueCompagnon } from './regles';

/**
 * Accès React partagé à la mémoire du compagnon (`etat.ts`), sur le modèle de
 * `progression/useProgression.ts` : lecture, écriture, rafraîchissement entre écrans montés en
 * même temps.
 *
 * - Toute écriture passe par `modifier(transformation)` (fonction pure de `etat.ts`).
 * - **Écriture impossible** (stockage indisponible ou plein) : l'état suit en mémoire pour la
 *   session (repli de l'invariant n° 1) ; `ecritureImpossible` le dit à l'écran.
 * - Effacement ou restauration depuis « Mes données » : la mémoire est oubliée, le disque fait foi.
 */

/** État gardé en mémoire après une écriture refusée ; `null` = le disque fait foi. */
let enMemoire: EtatCompagnon | null = null;

// Toute écriture, d'où qu'elle vienne, tient la mémoire à jour.
surEcritureCompagnon((etat, resultat) => {
  enMemoire = resultat.ok ? null : etat;
});

function lireCourant(): EtatCompagnon {
  return enMemoire ?? lireCompagnon();
}

export function useCompagnon() {
  const [etat, setEtat] = useState<EtatCompagnon>(lireCourant);
  const [ecritureImpossible, setEcritureImpossible] = useState(() => enMemoire !== null);

  useEffect(() => {
    const desabonnerEcriture = surEcritureCompagnon((suivant, resultat) => {
      setEtat(suivant);
      setEcritureImpossible(!resultat.ok);
    });
    const desabonnerDonnees = surChangementDonnees(() => {
      enMemoire = null;
      setEcritureImpossible(false);
      setEtat(lireCompagnon());
    });
    return () => {
      desabonnerEcriture();
      desabonnerDonnees();
    };
  }, []);

  /** Applique une transformation pure à l'état courant, l'écrit, prévient les écrans montés. */
  const modifier = useCallback((transformation: (etat: EtatCompagnon) => EtatCompagnon): ResultatEcriture => {
    const courant = lireCourant();
    const suivant = transformation(courant);
    if (suivant === courant) return { ok: true };
    return ecrireCompagnon(suivant);
  }, []);

  return { etat, ecritureImpossible, modifier };
}

/**
 * Le compagnon tel qu'un écran le montre : la mémoire (`useCompagnon`) jointe au niveau, calculé
 * depuis les points (`useProgression` + `progression`), jamais stocké ici. `afficherPoints` dit
 * seulement si l'écran peut montrer des chiffres ; la vue, elle, ne change pas (`regles.ts`).
 */
export function useVueCompagnon() {
  const compagnon = useCompagnon();
  const { etat: gestes, contexte } = useProgression();
  const { niveau } = progression(gestes, contexte.journeesSansTabac);
  return {
    ...compagnon,
    niveau,
    afficherPoints: gestes.afficherPoints,
    vue: vueCompagnon(compagnon.etat, niveau),
  };
}
