/**
 * « Faire le quiz » tant qu'il n'a pas été mené au bout, « Refaire le quiz » ensuite (P23/S4, T1 ;
 * décision 2026-12-23, n° 16). Aucun DOM ici : le test part du geste que l'écran reçoit (« Plus
 * tard » de la proposition, « Terminer » du quiz), suit la position que le lecteur demande, puis rend
 * la fin du dossier à cette position.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DOSSIERS, type Dossier } from '../../content/tabac/dossiers';
import { effacerDonneesPatient, notifierChangementDonnees } from '../lib/storage';
import LecteurDossier from './LecteurDossier';
import type { EtatLecture } from './lecture';
import { FAIRE_LE_QUIZ, REFAIRE_LE_QUIZ } from './textes';

/** Les gestes que le lecteur passe à ses deux écrans de quiz, relevés au rendu. */
const gestes = vi.hoisted(() => ({ plusTard: () => {}, terminer: () => {} }));

vi.mock('./QuizDossier', () => ({
  PropositionQuiz: (props: { onPlusTard: () => void }) => {
    gestes.plusTard = props.onPlusTard;
    return null;
  },
  default: (props: { onTermine: () => void }) => {
    gestes.terminer = props.onTermine;
    return null;
  },
}));

let stockage: Map<string, string>;
beforeEach(() => {
  stockage = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => stockage.get(k) ?? null,
    setItem: (k: string, v: string) => void stockage.set(k, v),
    removeItem: (k: string) => void stockage.delete(k),
    key: (i: number) => [...stockage.keys()][i] ?? null,
    get length() {
      return stockage.size;
    },
  };
});
afterEach(() => {
  notifierChangementDonnees(); // la mémoire de séance est vide pour le test suivant
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

const [premier, second] = DOSSIERS.filter((d) => d.quiz.length > 0);

/** Rend le lecteur à cette position ; renvoie le HTML et la position demandée par le dernier geste. */
function lecteur(dossier: Dossier, etat: EtatLecture): { html: string; demande: () => EtatLecture } {
  let demandee: EtatLecture = etat;
  const html = renderToStaticMarkup(
    createElement(LecteurDossier, {
      dossier,
      etat,
      objectif: null,
      onAller: (e: EtatLecture) => {
        demandee = e;
      },
      onPrecedent: () => {},
      onQuitter: () => {},
      onOuvrirLien: () => {},
      onOuvrirDossier: () => {},
    }),
  );
  return { html, demande: () => demandee };
}

const fin = (dossier: Dossier) => lecteur(dossier, { phase: 'fin', ecran: 0 }).html;

function parPlusTard(dossier: Dossier): EtatLecture {
  const proposition = lecteur(dossier, { phase: 'proposition', ecran: 0 });
  gestes.plusTard();
  return proposition.demande();
}

function parTerminer(dossier: Dossier): EtatLecture {
  const quiz = lecteur(dossier, { phase: 'quiz', ecran: 0 });
  gestes.terminer();
  return quiz.demande();
}

describe('la fin d’un dossier selon le quiz', () => {
  it('« Plus tard » : la fin propose « Faire le quiz »', () => {
    const etat = parPlusTard(premier);
    expect(etat.phase).toBe('fin');
    const { html } = lecteur(premier, etat);
    expect(html).toContain(FAIRE_LE_QUIZ);
    expect(html).not.toContain(REFAIRE_LE_QUIZ);
  });

  it('« Terminer » : la fin propose « Refaire le quiz », pour ce dossier seulement, et le reste ensuite', () => {
    const etat = parTerminer(premier);
    expect(etat.phase).toBe('fin');
    expect(lecteur(premier, etat).html).toContain(REFAIRE_LE_QUIZ);
    expect(fin(second)).toContain(FAIRE_LE_QUIZ);
    // Refaire puis s'en aller avant la fin ne l'efface pas.
    parPlusTard(premier);
    expect(fin(premier)).toContain(REFAIRE_LE_QUIZ);
  });

  it('rien n’est écrit sur l’appareil', () => {
    parTerminer(premier);
    parPlusTard(second);
    expect([...stockage.keys()]).toEqual([]);
  });

  it('« Tout effacer » l’oublie aussi', () => {
    parTerminer(premier);
    effacerDonneesPatient();
    expect(fin(premier)).toContain(FAIRE_LE_QUIZ);
  });
});
