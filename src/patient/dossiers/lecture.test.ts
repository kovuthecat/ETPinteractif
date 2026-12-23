import { describe, expect, it } from 'vitest';
import type { Dossier, EcranDossier } from '../../content/tabac/dossiers/types';
import {
  aUnQuiz,
  avancer,
  debutLecture,
  ecranCourant,
  ecransMontres,
  estDernierEcran,
  lienMontre,
  peutRevenir,
  pleinEcran,
  positionEcran,
  type ActionLecture,
  type EtatLecture,
  type ObjectifLecture,
} from './lecture';

const ecran = (id: string, extra: Partial<EcranDossier> = {}): EcranDossier => ({
  id,
  titre: `Écran ${id}`,
  texte: [`Texte ${id}.`],
  ...extra,
});

/** Trois écrans pour tous, dont F0 (« je diminue » seulement) en tête et un lien réservé à « j'ai arrêté ». */
const DOSSIER: Dossier = {
  id: 'essai',
  titre: 'Essai',
  vignette: 'v',
  ecrans: [
    ecran('f0', { pourObjectifs: ['diminue'] }),
    ecran('e1', { lien: { cible: 'securite' } }),
    ecran('e2'),
    ecran('e3', { lien: { cible: 'frise', pourObjectifs: ['arrete'] } }),
  ],
  quiz: [
    {
      id: 'q1',
      enonce: 'Question ?',
      choix: [
        { id: 'a', texte: 'A', juste: true, retour: 'Oui : A.' },
        { id: 'b', texte: 'B', juste: false, retour: 'Pas tout à fait : B.' },
      ],
    },
  ],
};

const SANS_QUIZ: Dossier = { ...DOSSIER, quiz: [] };

/** Rejoue une suite d'actions depuis le début. */
function jouer(dossier: Dossier, objectif: ObjectifLecture, actions: ActionLecture[]): EtatLecture {
  return actions.reduce((e, a) => avancer(dossier, objectif, e, a), debutLecture(dossier, objectif));
}

describe('les écrans montrés selon l’objectif', () => {
  it('F0 n’est montré qu’à « je diminue »', () => {
    expect(ecransMontres(DOSSIER, 'diminue').map((e) => e.id)).toEqual(['f0', 'e1', 'e2', 'e3']);
    expect(ecransMontres(DOSSIER, 'prepare').map((e) => e.id)).toEqual(['e1', 'e2', 'e3']);
    expect(ecransMontres(DOSSIER, 'arrete').map((e) => e.id)).toEqual(['e1', 'e2', 'e3']);
  });

  it('objectif non déclaré : ni F0, ni rien de restreint', () => {
    expect(ecransMontres(DOSSIER, null).map((e) => e.id)).toEqual(['e1', 'e2', 'e3']);
  });

  it('le lien de D5 n’est montré qu’à « j’ai arrêté » ; le lien sans restriction l’est à tous', () => {
    const d5 = DOSSIER.ecrans[3];
    expect(lienMontre(d5, 'arrete')).toBe('frise');
    expect(lienMontre(d5, 'prepare')).toBeNull();
    expect(lienMontre(d5, 'diminue')).toBeNull();
    expect(lienMontre(d5, null)).toBeNull();
    const a3 = DOSSIER.ecrans[1];
    for (const o of ['prepare', 'diminue', 'arrete', null] as const) expect(lienMontre(a3, o)).toBe('securite');
  });

  it('un écran sans lien n’en montre aucun', () => {
    expect(lienMontre(DOSSIER.ecrans[2], 'arrete')).toBeNull();
  });
});

describe('les écrans : bornes', () => {
  it('commence au premier écran montré, sans « Précédent »', () => {
    const e = debutLecture(DOSSIER, 'prepare');
    expect(e).toEqual({ phase: 'ecran', ecran: 0 });
    expect(ecranCourant(DOSSIER, 'prepare', e)?.id).toBe('e1');
    expect(peutRevenir(DOSSIER, 'prepare', e)).toBe(false);
    expect(avancer(DOSSIER, 'prepare', e, 'precedent')).toBe(e);
  });

  it('« Précédent » au premier écran ne sort pas des bornes, même après avoir avancé puis reculé', () => {
    const e = jouer(DOSSIER, 'prepare', ['suivant', 'precedent', 'precedent', 'precedent']);
    expect(e).toEqual({ phase: 'ecran', ecran: 0 });
  });

  it('avance et recule écran par écran', () => {
    const e = jouer(DOSSIER, 'prepare', ['suivant']);
    expect(ecranCourant(DOSSIER, 'prepare', e)?.id).toBe('e2');
    expect(peutRevenir(DOSSIER, 'prepare', e)).toBe(true);
    expect(ecranCourant(DOSSIER, 'prepare', avancer(DOSSIER, 'prepare', e, 'precedent'))?.id).toBe('e1');
  });

  it('le compteur ne compte que les écrans montrés', () => {
    expect(positionEcran(DOSSIER, 'diminue', debutLecture(DOSSIER, 'diminue'))).toEqual({ numero: 1, sur: 4 });
    expect(positionEcran(DOSSIER, 'prepare', debutLecture(DOSSIER, 'prepare'))).toEqual({ numero: 1, sur: 3 });
    expect(positionEcran(DOSSIER, 'prepare', jouer(DOSSIER, 'prepare', ['suivant', 'suivant']))).toEqual({
      numero: 3,
      sur: 3,
    });
  });

  it('le dernier écran est reconnu (« Terminer », marque « Lu ») et lui seul', () => {
    expect(estDernierEcran(DOSSIER, 'prepare', debutLecture(DOSSIER, 'prepare'))).toBe(false);
    expect(estDernierEcran(DOSSIER, 'prepare', jouer(DOSSIER, 'prepare', ['suivant']))).toBe(false);
    expect(estDernierEcran(DOSSIER, 'prepare', jouer(DOSSIER, 'prepare', ['suivant', 'suivant']))).toBe(true);
    // Pas au-delà des écrans : la proposition n'est pas un « dernier écran ».
    expect(estDernierEcran(DOSSIER, 'prepare', jouer(DOSSIER, 'prepare', ['suivant', 'suivant', 'suivant']))).toBe(
      false,
    );
  });

  it('un seul écran montré : il est à la fois le premier et le dernier', () => {
    const un: Dossier = { ...DOSSIER, ecrans: [ecran('seul')] };
    const e = debutLecture(un, 'arrete');
    expect(estDernierEcran(un, 'arrete', e)).toBe(true);
    expect(peutRevenir(un, 'arrete', e)).toBe(false);
    expect(avancer(un, 'arrete', e, 'suivant').phase).toBe('proposition');
  });

  it('un index hors bornes (l’objectif a changé) est ramené dans les bornes', () => {
    const e: EtatLecture = { phase: 'ecran', ecran: 9 };
    expect(ecranCourant(DOSSIER, 'prepare', e)?.id).toBe('e3');
    expect(positionEcran(DOSSIER, 'prepare', e)).toEqual({ numero: 3, sur: 3 });
    expect(ecranCourant(DOSSIER, 'prepare', { phase: 'ecran', ecran: -4 })?.id).toBe('e1');
  });

  it('plus aucun écran montré : « Suivant » mène à la suite sans rester coincé', () => {
    const f0: Dossier = { ...DOSSIER, ecrans: [ecran('f0', { pourObjectifs: ['diminue'] })] };
    expect(debutLecture(f0, 'prepare').phase).toBe('proposition');
    expect(avancer(f0, 'prepare', { phase: 'ecran', ecran: 0 }, 'suivant').phase).toBe('proposition');
  });
});

describe('le passage au quiz', () => {
  it('le dernier écran mène à la proposition, qui n’est ni un écran ni la fin', () => {
    const e = jouer(DOSSIER, 'prepare', ['suivant', 'suivant', 'suivant']);
    expect(e.phase).toBe('proposition');
    expect(ecranCourant(DOSSIER, 'prepare', e)).toBeNull();
    expect(positionEcran(DOSSIER, 'prepare', e)).toBeNull();
  });

  it('« Commencer » ouvre le quiz ; la fin du quiz mène à la fin du dossier', () => {
    const q = jouer(DOSSIER, 'prepare', ['suivant', 'suivant', 'suivant', 'commencer']);
    expect(q.phase).toBe('quiz');
    expect(avancer(DOSSIER, 'prepare', q, 'quiz-termine').phase).toBe('fin');
  });

  it('« Plus tard » mène directement à la fin du dossier', () => {
    const e = jouer(DOSSIER, 'prepare', ['suivant', 'suivant', 'suivant', 'plus-tard']);
    expect(e.phase).toBe('fin');
  });

  it('« Faire le quiz » ou « Refaire le quiz » rouvre le quiz depuis la fin, que le quiz ait été fait ou non', () => {
    const fait = jouer(DOSSIER, 'prepare', ['suivant', 'suivant', 'suivant', 'commencer', 'quiz-termine', 'refaire']);
    expect(fait.phase).toBe('quiz');
    const plusTard = jouer(DOSSIER, 'prepare', ['suivant', 'suivant', 'suivant', 'plus-tard', 'refaire']);
    expect(plusTard.phase).toBe('quiz');
  });

  it('un dossier sans quiz passe du dernier écran à la fin, et n’a rien à refaire', () => {
    expect(aUnQuiz(SANS_QUIZ)).toBe(false);
    expect(aUnQuiz(DOSSIER)).toBe(true);
    const fin = jouer(SANS_QUIZ, 'prepare', ['suivant', 'suivant', 'suivant']);
    expect(fin.phase).toBe('fin');
    expect(avancer(SANS_QUIZ, 'prepare', fin, 'refaire')).toBe(fin);
    expect(avancer(SANS_QUIZ, 'prepare', fin, 'commencer')).toBe(fin);
  });

  it('une action hors de sa phase ne change rien (même référence)', () => {
    const debut = debutLecture(DOSSIER, 'prepare');
    for (const a of ['commencer', 'plus-tard', 'quiz-termine', 'refaire'] as const) {
      expect(avancer(DOSSIER, 'prepare', debut, a)).toBe(debut);
    }
    const prop: EtatLecture = { phase: 'proposition', ecran: 0 };
    for (const a of ['suivant', 'precedent', 'quiz-termine', 'refaire'] as const) {
      expect(avancer(DOSSIER, 'prepare', prop, a)).toBe(prop);
    }
    const fin: EtatLecture = { phase: 'fin', ecran: 0 };
    for (const a of ['suivant', 'precedent', 'commencer', 'plus-tard', 'quiz-termine'] as const) {
      expect(avancer(DOSSIER, 'prepare', fin, a)).toBe(fin);
    }
  });
});

describe('plein écran', () => {
  it('la barre des espaces disparaît pendant le dossier et son quiz, revient à la fin', () => {
    expect(pleinEcran({ phase: 'ecran', ecran: 0 })).toBe(true);
    expect(pleinEcran({ phase: 'proposition', ecran: 0 })).toBe(true);
    expect(pleinEcran({ phase: 'quiz', ecran: 0 })).toBe(true);
    expect(pleinEcran({ phase: 'fin', ecran: 0 })).toBe(false);
  });
});
