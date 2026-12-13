import { useCallback, useEffect, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import { cigarettesEnMoinsEstimees, nombreJourneesSansTabac } from '../objectif/regles';
import { useObjectif } from '../objectif/useObjectif';
import {
  compterJourneesSansTabac,
  ecrireProgression,
  jourLocal,
  lireProgression,
  surEcritureProgression,
  type EtatProgression,
  type ResultatEcriture,
} from './gestes';
import type { ContexteVictoires } from './victoires';

/**
 * Accès React partagé au registre des gestes (`gestes.ts`), sur le modèle de
 * `objectif/useObjectif.ts` : lecture, écriture, rafraîchissement entre écrans montés en même
 * temps. Il joint au registre ce que les victoires et les points lisent de l'objectif (S6), pour
 * que `victoires.ts` n'importe rien de `src/patient/objectif/`.
 *
 * - Toute écriture d'un écran de S14 passe par `modifier(transformation)` (fonction pure de
 *   `gestes.ts`). Les gestes enregistrés ailleurs (défi, envie, point du jour) passent par
 *   `ecrireProgression` : tous les écrans montés sont prévenus (`surEcritureProgression`).
 * - **Écriture impossible** (stockage indisponible ou plein) : l'état suit en mémoire pour la
 *   session (repli de l'invariant n° 1) ; `ecritureImpossible` le dit à l'écran.
 * - Effacement ou restauration depuis « Mes données » : la mémoire est oubliée, le disque fait foi.
 */

/** État gardé en mémoire après une écriture refusée ; `null` = le disque fait foi. */
let enMemoire: EtatProgression | null = null;

// Toute écriture du registre, d'où qu'elle vienne, tient la mémoire à jour.
surEcritureProgression((etat, resultat) => {
  enMemoire = resultat.ok ? null : etat;
});

function lireCourant(): EtatProgression {
  return enMemoire ?? lireProgression();
}

/**
 * Ce que les victoires et les points lisent de l'objectif. Aucun chiffre n'est inventé :
 *  - journées sans tabac : celles déclarées, quel que soit l'objectif courant (changer d'objectif
 *    ne retire aucun point) ;
 *  - cigarettes en moins : l'estimation de S6, depuis les seuls chiffres donnés par la personne
 *    (rien pour « je diminue » / « je prépare » si le chiffre n'a pas baissé) ;
 *  - somme visée : **aucune**. La tirelire ne garde pas de montant à atteindre — ses données sont
 *    les cigarettes par jour, le prix et le contenu du paquet (pré-remplis par des valeurs par
 *    défaut) et une récompense en texte libre (`Tirelire.tsx`, clé `etp.tabac.outil-recompense.params`).
 *    Lire un montant dans ce texte, ou partir des valeurs par défaut, ferait annoncer « Ma
 *    récompense est à portée » pour une somme que la personne n'a jamais fixée (P7/S14, T2, « Si
 *    bloqué » critère 2) : la victoire reste au catalogue, jamais proposée ni obtenue.
 */
export function contexteVictoires(objectif: EtatObjectif, jour: Jour): ContexteVictoires {
  return {
    objectif: objectif.objectif,
    suiviActive: objectif.suiviHebdo,
    journeesSansTabac: nombreJourneesSansTabac(objectif),
    cigarettesEnMoins: cigarettesEnMoinsEstimees(objectif, jour) ?? null,
    sommeVisee: null,
  };
}

export function useProgression() {
  const { etat: objectif, jour } = useObjectif();
  const [etat, setEtat] = useState<EtatProgression>(lireCourant);
  const [ecritureImpossible, setEcritureImpossible] = useState(() => enMemoire !== null);

  useEffect(() => {
    const desabonnerEcriture = surEcritureProgression((suivant, resultat) => {
      setEtat(suivant);
      setEcritureImpossible(!resultat.ok);
    });
    const desabonnerDonnees = surChangementDonnees(() => {
      enMemoire = null;
      setEcritureImpossible(false);
      setEtat(lireProgression());
    });
    // Un effet d'un écran enfant (le défi « Choisir ma date d'arrêt » compté fait à l'arrivée sur Mon
    // parcours) s'exécute AVANT cet abonnement, celui du parent : son écriture n'a prévenu personne et
    // la carte du niveau gardait l'état d'avant (« 0 point » jusqu'au rechargement ; mesuré au
    // navigateur, P12/S18). On relit donc l'état courant une fois abonné.
    setEtat(lireCourant());
    setEcritureImpossible(enMemoire !== null);
    return () => {
      desabonnerEcriture();
      desabonnerDonnees();
    };
  }, []);

  /** Applique une transformation pure au registre courant, l'écrit, prévient les écrans montés. */
  const modifier = useCallback(
    (transformation: (etat: EtatProgression, jour: string) => EtatProgression): ResultatEcriture => {
      const courant = lireCourant();
      const suivant = transformation(courant, jourLocal(new Date()));
      if (suivant === courant) return { ok: true };
      return ecrireProgression(suivant);
    },
    [],
  );

  const contexte = contexteVictoires(objectif, jour);

  // Plancher des points : le plus grand nombre de journées sans tabac vu est gardé au registre,
  // pour qu'un magasin de l'objectif abîmé ne retire aucun point (`points.ts`, `totalPoints`).
  const journees = contexte.journeesSansTabac;
  useEffect(() => {
    if (journees > etat.journeesSansTabacComptees) modifier((e) => compterJourneesSansTabac(e, journees));
  }, [journees, etat.journeesSansTabacComptees, modifier]);

  return { etat, contexte, ecritureImpossible, modifier };
}
