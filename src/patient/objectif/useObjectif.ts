import { useCallback, useEffect, useRef, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import {
  changerObjectif,
  ecrireObjectif,
  jourLocal,
  lireObjectif,
  noterSilence,
  type EtatObjectif,
  type Jour,
  type Objectif,
  type ResultatEcriture,
  type SaisieObjectif,
} from './objectif';

/**
 * Accès React partagé au magasin de l'objectif (`objectif.ts`), sur le modèle de
 * `tests/useReponses.ts`. Tous les écrans de L3 (S8 à S15) passent par lui : lecture, écriture,
 * rafraîchissement entre écrans montés en même temps.
 *
 * - Toute écriture passe par `modifier(transformation)` : la transformation est une fonction pure
 *   de `objectif.ts` ou `regles.ts`, appliquée à l'état courant et au jour.
 * - **Écriture impossible** (stockage indisponible ou plein) : l'état suit quand même, en mémoire,
 *   pour toute la session (repli de l'invariant n° 1) ; `ecritureImpossible` le dit à l'écran. Les
 *   écrans montés ensuite repartent de cette mémoire, pas du disque.
 * - Effacement ou restauration depuis « Mes données » (`surChangementDonnees`) : la mémoire est
 *   oubliée, l'état se relit sur le disque.
 */

/** État gardé en mémoire après une écriture refusée ; `null` = le disque fait foi. */
let enMemoire: EtatObjectif | null = null;
/** Les écrans montés, prévenus de chaque écriture. */
const abonnes = new Set<(etat: EtatObjectif) => void>();

function lireCourant(): EtatObjectif {
  return enMemoire ?? lireObjectif();
}

/** Le jour civil local, au moment de l'appel (la seule lecture de l'horloge de L3 côté écrans). */
export function aujourdhui(): Jour {
  return jourLocal(new Date());
}

export function useObjectif() {
  const [etat, setEtat] = useState<EtatObjectif>(lireCourant);
  const [ecritureImpossible, setEcritureImpossible] = useState(() => enMemoire !== null);
  const courant = useRef(etat);
  courant.current = etat;

  useEffect(() => {
    abonnes.add(setEtat);
    const desabonner = surChangementDonnees(() => {
      enMemoire = null;
      setEcritureImpossible(false);
      setEtat(lireObjectif());
    });
    return () => {
      abonnes.delete(setEtat);
      desabonner();
    };
  }, []);

  /**
   * Applique une transformation pure à l'état courant, l'écrit, prévient les autres écrans.
   * Rend le résultat de l'écriture (`{ ok: false }` : la réponse vaut pour la session).
   */
  const modifier = useCallback((transformation: (etat: EtatObjectif, jour: Jour) => EtatObjectif): ResultatEcriture => {
    const suivant = transformation(courant.current, aujourdhui());
    const resultat = ecrireObjectif(suivant);
    enMemoire = resultat.ok ? null : suivant;
    courant.current = suivant;
    setEcritureImpossible(!resultat.ok);
    abonnes.forEach((rappel) => rappel(suivant));
    return resultat;
  }, []);

  /** Choisir (ou garder en corrigeant sa saisie) un objectif. */
  const choisir = useCallback(
    (objectif: Objectif, saisie: SaisieObjectif = {}) => modifier((e, jour) => changerObjectif(e, objectif, jour, saisie)),
    [modifier],
  );

  /** « Plus tard » sur la carte « Où en êtes-vous ? » : elle revient le lendemain (règle de S6). */
  const passerCarte = useCallback(() => modifier((e, jour) => noterSilence(e, 'carteObjectif', jour)), [modifier]);

  return { etat, jour: aujourdhui(), ecritureImpossible, modifier, choisir, passerCarte };
}
