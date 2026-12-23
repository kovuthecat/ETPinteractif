/**
 * « Mon premier jour » (P23/S9) : les quatre gestes que la personne coche le jour de son arrêt.
 * Textes : `docs/patient/textes-p23.md`, point 3, mot pour mot.
 *
 * Ce que l'app GARDE, sous `etp.patient.jourJ` : le jour, et les gestes cochés ce jour-là. Un autre
 * jour, l'état se relit vide et le premier geste coché le remplace. Rien n'est compté ailleurs : ni
 * point, ni victoire, ni phrase sur ce qui n'est pas coché.
 *
 * La clé est sous le préfixe `etp.` : sauvegardée, restaurée et effacée avec le reste, sans rien y
 * ajouter. Écriture refusée (stockage indisponible ou plein) : les gestes valent pour la séance, en
 * mémoire ; un effacement ou une restauration oublie cette mémoire.
 */
import { useEffect, useState } from 'react';
import { ecrireBrut, readJSON, surChangementDonnees } from '../lib/storage';
import type { EtatObjectif, Jour } from '../objectif/objectif';

export const CLE_JOUR_J = 'etp.patient.jourJ';

export const TITRE_PREMIER_JOUR = 'Mon premier jour';
export const ENCOURAGEMENT = "C'est parti. Une journée à la fois, et une envie à la fois.";
/** L'ordre compte : l'état garde le rang de chaque geste coché. */
export const GESTES_PREMIER_JOUR = [
  "Le patch est posé, si j'en utilise un.",
  "J'ai mes gommes ou mes pastilles sur moi, si on m'en a conseillé.",
  'Tabac, briquet et cendrier sont hors de vue.',
  "Quelqu'un sait que j'arrête aujourd'hui.",
] as const;

export interface EtatJourJ {
  jour: Jour;
  /** Rangs dans `GESTES_PREMIER_JOUR`, triés, sans doublon. */
  gestes: number[];
}

/** Est-ce le premier jour ? « J'ai arrêté », et la date d'arrêt est ce jour-là. */
export function premierJour(objectif: Pick<EtatObjectif, 'objectif' | 'dateArret'>, jour: Jour): boolean {
  return objectif.objectif === 'arrete' && objectif.dateArret === jour;
}

/** Lecture tolérante, pour un jour donné : forme inattendue ou autre jour → aucun geste coché. */
export function normaliserJourJ(brut: unknown, jour: Jour): EtatJourJ {
  if (typeof brut !== 'object' || brut === null) return { jour, gestes: [] };
  const o = brut as Record<string, unknown>;
  if (o.jour !== jour || !Array.isArray(o.gestes)) return { jour, gestes: [] };
  const lus: readonly unknown[] = o.gestes;
  return { jour, gestes: GESTES_PREMIER_JOUR.map((_, i) => i).filter((i) => lus.includes(i)) };
}

/** Coche un geste, ou le décoche. */
export function basculerGeste(etat: EtatJourJ, geste: number): EtatJourJ {
  const gestes = etat.gestes.includes(geste) ? etat.gestes.filter((g) => g !== geste) : [...etat.gestes, geste];
  return normaliserJourJ({ jour: etat.jour, gestes }, etat.jour);
}

/** L'état gardé après une écriture refusée ; `undefined` = le disque fait foi. */
let enMemoire: EtatJourJ | undefined;
surChangementDonnees(() => {
  enMemoire = undefined;
});

export function lireJourJ(jour: Jour): EtatJourJ {
  return normaliserJourJ(enMemoire ?? readJSON<unknown>(CLE_JOUR_J, null), jour);
}

/** Bascule un geste et garde le résultat. */
export function basculerEtGarder(geste: number, jour: Jour): EtatJourJ {
  const suivant = basculerGeste(lireJourJ(jour), geste);
  try {
    ecrireBrut(CLE_JOUR_J, JSON.stringify(suivant));
    enMemoire = undefined;
  } catch {
    enMemoire = suivant;
  }
  return suivant;
}

/** Accès React : les gestes cochés de ce jour ; suit l'effacement et la restauration. */
export function useJourJ(jour: Jour): { gestes: readonly number[]; basculer: (geste: number) => void } {
  const [etat, setEtat] = useState(() => lireJourJ(jour));
  useEffect(() => surChangementDonnees(() => setEtat(lireJourJ(jour))), [jour]);
  return {
    // L'app restée ouverte passé minuit : les gestes de la veille ne valent plus.
    gestes: etat.jour === jour ? etat.gestes : [],
    basculer: (geste) => setEtat(basculerEtGarder(geste, jour)),
  };
}
