import { useCallback, useEffect, useMemo, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import type { Item, TestId, Valeurs } from './banque';
import {
  enregistrerPassation as ecrirePassation,
  enregistrerReponse as ecrireReponse,
  lireEtat,
  passerQuestion as ecrirePasse,
  valeursDe,
  type EtatReponses,
  type ResultatEcriture,
} from './reponses';

/**
 * Accès React au magasin des réponses (`reponses.ts`) : état initial lu du disque, écritures qui
 * passent par le module puis mettent l'état à jour.
 *
 * L'état se relit sur `surChangementDonnees` : sans cela, un effacement ou une restauration depuis
 * « Mes données » laisserait les anciennes réponses à l'écran (et la prochaine écriture les
 * réécrirait sur le disque).
 */
export function useReponses() {
  const [etat, setEtat] = useState<EtatReponses>(lireEtat);

  useEffect(() => surChangementDonnees(() => setEtat(lireEtat())), []);

  /** Applique le résultat d'une écriture : l'état suit seulement si elle a réussi. */
  const suivre = useCallback((resultat: ResultatEcriture): ResultatEcriture => {
    if (resultat.ok) setEtat(resultat.etat);
    return resultat;
  }, []);

  const enregistrerReponse = useCallback(
    (item: Item | string, valeur: number) => suivre(ecrireReponse(item, valeur, etat)),
    [etat, suivre],
  );

  const enregistrerPassation = useCallback(
    (test: TestId, valeurs: Valeurs, conditions?: boolean) =>
      suivre(ecrirePassation(test, valeurs, conditions, etat)),
    [etat, suivre],
  );

  const passerQuestion = useCallback(
    (item: Item | string) => suivre(ecrirePasse(item, etat)),
    [etat, suivre],
  );

  const valeurs = useMemo(() => valeursDe(etat), [etat]);

  return { etat, valeurs, enregistrerReponse, enregistrerPassation, passerQuestion };
}
