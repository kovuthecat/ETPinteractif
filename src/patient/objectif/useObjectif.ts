import { useCallback, useEffect, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import { proposerPremiersPas } from '../ouverture/etat';
import {
  changerApresReprise,
  changerObjectif,
  ecrireObjectif,
  jourLocal,
  lireObjectif,
  noterSilence,
  type EtatObjectif,
  type Jour,
  type Objectif,
  type ObjectifApresReprise,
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

/**
 * Applique une transformation pure à l'état courant, l'écrit, prévient les écrans montés. Rend le
 * résultat de l'écriture (`{ ok: false }` : la réponse vaut pour la session, en mémoire). Hors de
 * tout écran : c'est la porte unique des écritures, que le hook et les gestes hors écran partagent.
 */
export function appliquerObjectif(transformation: (etat: EtatObjectif, jour: Jour) => EtatObjectif): ResultatEcriture {
  const suivant = transformation(lireCourant(), aujourdhui());
  const resultat = ecrireObjectif(suivant);
  enMemoire = resultat.ok ? null : suivant;
  abonnes.forEach((rappel) => rappel(suivant));
  return resultat;
}

/**
 * Choisir (ou garder en corrigeant sa saisie) un objectif — où que ce soit : la carte d'Aujourd'hui,
 * ses cartes de suivi, l'écran « Mon objectif », la fin de la présentation. Un **changement**
 * d'objectif (le premier choix compris) propose ses premiers pas (P12/S14, R2) ; rechoisir le même,
 * pour corriger sa date, ne les relance pas.
 */
export function choisirObjectif(objectif: Objectif, saisie: SaisieObjectif = {}): ResultatEcriture {
  const avant = lireCourant().objectif;
  const resultat = appliquerObjectif((e, jour) => changerObjectif(e, objectif, jour, saisie));
  if (objectif !== avant) proposerPremiersPas(objectif);
  return resultat;
}

/**
 * « J'ai repris », une fois la question de suite validée : l'arrêt est gardé et l'objectif change
 * (`changerApresReprise`), avec les premiers pas du nouveau. Déjà fait (double appui) : rien.
 */
export function choisirApresReprise(
  objectif: ObjectifApresReprise,
  fin: Jour,
  saisie: SaisieObjectif = {},
): ResultatEcriture {
  const avant = lireCourant().objectif;
  const resultat = appliquerObjectif((e, jour) => changerApresReprise(e, objectif, fin, jour, saisie));
  if (avant === 'arrete') proposerPremiersPas(objectif);
  return resultat;
}

/** « Plus tard » sur la question de l'objectif : elle revient le lendemain (règle de S6). */
export function passerCarteObjectif(): ResultatEcriture {
  return appliquerObjectif((e, jour) => noterSilence(e, 'carteObjectif', jour));
}

export function useObjectif() {
  const [etat, setEtat] = useState<EtatObjectif>(lireCourant);
  const [ecritureImpossible, setEcritureImpossible] = useState(() => enMemoire !== null);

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
    const resultat = appliquerObjectif(transformation);
    setEcritureImpossible(!resultat.ok);
    return resultat;
  }, []);

  /** Choisir (ou garder en corrigeant sa saisie) un objectif. */
  const choisir = useCallback(
    (objectif: Objectif, saisie: SaisieObjectif = {}) => {
      const resultat = choisirObjectif(objectif, saisie);
      setEcritureImpossible(!resultat.ok);
      return resultat;
    },
    [],
  );

  /** « J'ai repris » : garder l'arrêt et changer de cap (`choisirApresReprise`). */
  const reprendre = useCallback((objectif: ObjectifApresReprise, fin: Jour, saisie: SaisieObjectif = {}) => {
    const resultat = choisirApresReprise(objectif, fin, saisie);
    setEcritureImpossible(!resultat.ok);
    return resultat;
  }, []);

  /** « Plus tard » sur la carte « Où en êtes-vous ? » : elle revient le lendemain (règle de S6). */
  const passerCarte = useCallback(() => {
    const resultat = passerCarteObjectif();
    setEcritureImpossible(!resultat.ok);
    return resultat;
  }, []);

  return { etat, jour: aujourdhui(), ecritureImpossible, modifier, choisir, reprendre, passerCarte };
}
