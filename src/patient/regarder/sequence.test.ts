/**
 * La séquence de « Regarder » (P15/S8, T2 ; `docs/patient/L3-regarder.md`, « Forme arrêtée »,
 * planches 4, 5 et 6) : phrases par étape, fin dans les deux modes, une seule fin signalée, la pause.
 * Le temps vient d'une horloge réglée à la main : aucune horloge réelle.
 */
import { describe, expect, it } from 'vitest';
import { creerHorloge } from './horloge';
import {
  DUREE_SEQUENCE_MS,
  creerGardeFin,
  destinationRetour,
  etatSequence,
  finDeSequence,
  texteDePhrase,
} from './sequence';
import { etapeFixe, progressionA, progressionAffichee, type Phrase } from './types';

const D = DUREE_SEQUENCE_MS;
const PHRASES: Phrase[] = [
  { cle: 'p1', texte: 'Une.', a: 0 },
  { cle: 'p2', texte: 'Deux.', a: 0.28 },
  { cle: 'p3', texte: 'Trois.', a: 0.55, fixe: { cle: 'p3-fixe', texte: 'Trois, fixe.' } },
  { cle: 'p4', texte: 'Quatre.', a: 0.88 },
];

describe('la durée', () => {
  it('trois minutes, une constante', () => {
    expect(DUREE_SEQUENCE_MS).toBe(180_000);
  });
});

describe('etatSequence : une phrase par étape, qui reste (planche 4)', () => {
  it('la progression va de 0 à 1 et reste à 1 au-delà de la durée', () => {
    expect(etatSequence(0, D, PHRASES).progression).toBe(0);
    expect(etatSequence(D / 2, D, PHRASES).progression).toBe(0.5);
    expect(etatSequence(D, D, PHRASES).progression).toBe(1);
    expect(etatSequence(3 * D, D, PHRASES).progression).toBe(1);
  });

  it('chaque phrase paraît à son `a` et reste jusqu\'à la suivante ; la dernière, jusqu\'à la fin', () => {
    const cle = (t: number) => etatSequence(t, D, PHRASES).phrase?.cle;
    expect(cle(0)).toBe('p1');
    expect(cle(0.28 * D - 1)).toBe('p1');
    expect(cle(0.28 * D)).toBe('p2');
    expect(cle(0.55 * D - 1)).toBe('p2');
    expect(cle(0.55 * D)).toBe('p3');
    expect(cle(0.88 * D)).toBe('p4');
    expect(cle(D)).toBe('p4');
    expect(cle(5 * D)).toBe('p4');
  });

  it('l\'ordre des phrases dans la liste ne change rien', () => {
    const melangees = [PHRASES[2], PHRASES[0], PHRASES[3], PHRASES[1]];
    for (const t of [0, 0.3 * D, 0.6 * D, 0.9 * D]) {
      expect(etatSequence(t, D, melangees).phrase?.cle).toBe(etatSequence(t, D, PHRASES).phrase?.cle);
    }
  });

  it('aucune phrase : rien à afficher', () => {
    expect(etatSequence(1000, D, []).phrase).toBeNull();
  });

  it('`finie` à partir de la durée, et seulement là', () => {
    expect(etatSequence(D - 1, D, PHRASES).finie).toBe(false);
    expect(etatSequence(D, D, PHRASES).finie).toBe(true);
    expect(etatSequence(D + 60_000, D, PHRASES).finie).toBe(true);
  });

  it('mouvement réduit : la variante `…-fixe` remplace la phrase, seulement là', () => {
    expect(texteDePhrase(PHRASES[2], true)).toBe('Trois, fixe.');
    expect(texteDePhrase(PHRASES[2], false)).toBe('Trois.');
    expect(texteDePhrase(PHRASES[0], true)).toBe('Une.');
  });
});

describe('la fin de la séquence (planche 5)', () => {
  it('pendant une envie : « terminer » à la fin ; avant, rien', () => {
    expect(finDeSequence(true, false)).toBe('en-cours');
    expect(finDeSequence(true, true)).toBe('terminer');
  });

  it('hors envie : la phrase de fin, jamais « terminer »', () => {
    expect(finDeSequence(false, false)).toBe('en-cours');
    expect(finDeSequence(false, true)).toBe('phrase-de-fin');
  });

  it('la garde ne laisse passer qu\'une fin, et seulement « terminer »', () => {
    const garde = creerGardeFin();
    expect(garde('en-cours')).toBe(false);
    expect(garde('phrase-de-fin')).toBe(false);
    expect(garde('terminer')).toBe(true);
    expect(garde('terminer')).toBe(false);
    expect(garde('terminer')).toBe(false);
  });

  /** Joue une séquence pas à pas sur une horloge réglée à la main ; rend le nombre d'appels à `surTermine`. */
  function jouer(enEnvie: boolean, pas: { avancer: number; cachee?: boolean }[]): { appels: number; t: number } {
    let instant = 0;
    const horloge = creerHorloge(() => instant);
    const garde = creerGardeFin();
    let appels = 0;
    for (const { avancer, cachee } of pas) {
      if (cachee === true) horloge.pause();
      if (cachee === false) horloge.reprendre();
      instant += avancer;
      const { finie } = etatSequence(horloge.temps(), D, PHRASES);
      if (garde(finDeSequence(enEnvie, finie))) appels++;
    }
    return { appels, t: horloge.temps() };
  }

  it('pendant une envie, sur une horloge simulée : `surTermine` une seule fois, à la fin', () => {
    const avant = jouer(true, Array.from({ length: 719 }, () => ({ avancer: 250 })));
    expect(avant.t).toBe(D - 250);
    expect(avant.appels).toBe(0);
    const apres = jouer(true, Array.from({ length: 2000 }, () => ({ avancer: 250 })));
    expect(apres.appels).toBe(1);
  });

  it('hors envie, sur une horloge simulée : le temps n\'appelle jamais `surTermine`', () => {
    expect(jouer(false, Array.from({ length: 5000 }, () => ({ avancer: 250 }))).appels).toBe(0);
  });

  it('page cachée : le temps ne bouge pas, la séquence ne finit pas dans la poche', () => {
    const r = jouer(true, [{ avancer: 10_000 }, { avancer: 10 * D, cachee: true }, { avancer: 0 }]);
    expect(r.t).toBe(10_000);
    expect(r.appels).toBe(0);
    const repris = jouer(true, [{ avancer: 10_000 }, { avancer: 10 * D, cachee: true }, { avancer: D, cachee: false }]);
    expect(repris.t).toBe(10_000 + D);
    expect(repris.appels).toBe(1);
  });
});

describe('« Retour » dans « Regarder » (planche 1)', () => {
  it('une animation ouverte : retour à l\'écran de choix ; l\'écran de choix : sortie de l\'outil', () => {
    expect(destinationRetour('vague')).toBe('choix');
    expect(destinationRetour(null)).toBe('sortir');
  });
});

describe('les images fixes (planche 6)', () => {
  const vague = { bornes: [0.28, 0.55, 0.88], images: [0.14, 0.42, 0.72, 0.95] };

  it('l\'étape et l\'image montrée suivent les bornes', () => {
    expect(etapeFixe(vague, 0)).toBe(0);
    expect(etapeFixe(vague, 0.28)).toBe(1);
    expect(etapeFixe(vague, 0.9)).toBe(3);
    expect(progressionAffichee(vague, 0.1, true)).toBe(0.14);
    expect(progressionAffichee(vague, 0.5, true)).toBe(0.42);
    expect(progressionAffichee(vague, 0.7, true)).toBe(0.72);
    expect(progressionAffichee(vague, 1, true)).toBe(0.95);
  });

  it('en mouvement ordinaire, la progression telle quelle', () => {
    for (const p of [0, 0.3, 0.77, 1]) expect(progressionAffichee(vague, p, false)).toBe(p);
  });

  it('une seule image (les ronds) : toute la séquence', () => {
    const ronds = { bornes: [], images: [0.3] };
    for (const p of [0, 0.5, 1]) expect(progressionAffichee(ronds, p, true)).toBe(0.3);
  });

  it('progressionA borne entre 0 et 1', () => {
    expect(progressionA(-5, D)).toBe(0);
    expect(progressionA(2 * D, D)).toBe(1);
    expect(progressionA(10, 0)).toBe(1);
  });
});
