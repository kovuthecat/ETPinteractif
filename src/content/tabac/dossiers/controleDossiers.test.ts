import { describe, expect, it } from 'vitest';
import { controlerDossier, controlerRegistre } from './controleDossiers';
import { DOSSIERS, trouverDossier } from './index';
import type { Dossier } from './types';

/** Un dossier d'essai conforme : le contrôle ne doit rien y trouver. Les cas fautifs en dérivent. */
function propre(): Dossier {
  return {
    id: 'essai',
    titre: 'Un dossier d’essai',
    vignette: 'vignette-essai',
    ecrans: [
      {
        id: 'e1',
        titre: 'Ce n’est pas un échec',
        texte: ['Un faux pas ne défait pas le chemin déjà fait.', 'Un pharmacien peut faire le point.'],
        illustration: 'ill-1',
      },
      {
        id: 'e2',
        titre: 'Se faire aider',
        texte: ['Être accompagné augmente les chances de réussir son arrêt.'],
        lien: { cible: 'securite' },
      },
    ],
    quiz: [
      {
        id: 'q1',
        enonce: 'Sophie trouve l’arrêt difficile. Qu’est-ce qui est le plus juste ?',
        choix: [
          { id: 'c1', texte: 'La dépendance diminue avec de l’aide.', juste: true, retour: 'Oui : la dépendance diminue.' },
          { id: 'c2', texte: 'Il suffit de vouloir.', juste: false, retour: 'Pas tout à fait : la volonté ne suffit pas.' },
        ],
      },
    ],
  };
}

const regles = (d: Dossier) => controlerDossier(d).map((m) => m.regle);

describe('le registre', () => {
  it('chaque dossier de DOSSIERS est conforme (garde des dossiers à mesure qu’ils arrivent)', () => {
    expect(controlerRegistre(DOSSIERS)).toEqual([]);
  });

  it('trouverDossier rend le dossier ou undefined', () => {
    expect(trouverDossier('inexistant')).toBeUndefined();
    for (const d of DOSSIERS) expect(trouverDossier(d.id)).toBe(d);
  });
});

describe('le dossier d’essai conforme', () => {
  it('ne donne aucun manquement : les motifs étroits laissent passer « échec », « faux pas », « faire le point »', () => {
    expect(controlerDossier(propre())).toEqual([]);
    expect(controlerRegistre([propre()])).toEqual([]);
  });
});

describe('chaque règle de structure attrape son cas fautif', () => {
  it('dossier sans écran', () => {
    expect(regles({ ...propre(), ecrans: [] })).toContain('dossier sans écran');
  });

  it('identifiants en double : écrans, questions, choix, dossiers', () => {
    const d = propre();
    d.ecrans[1].id = 'e1';
    expect(regles(d)).toContain('identifiant en double');

    const q = propre();
    q.quiz.push({ ...q.quiz[0] });
    expect(controlerDossier(q).some((m) => m.regle === 'identifiant en double' && m.extrait === 'q1')).toBe(true);

    const c = propre();
    c.quiz[0].choix[1].id = 'c1';
    expect(controlerDossier(c).some((m) => m.regle === 'identifiant en double' && m.extrait === 'c1')).toBe(true);

    const reg = controlerRegistre([propre(), propre()]);
    expect(reg.some((m) => m.regle === 'identifiant en double' && m.extrait === 'essai')).toBe(true);
  });

  it('écran sans texte (aucune phrase, ou des phrases blanches)', () => {
    const vide = propre();
    vide.ecrans[0].texte = [];
    expect(regles(vide)).toContain('écran sans texte');
    const blanc = propre();
    blanc.ecrans[0].texte = ['  ', ''];
    expect(regles(blanc)).toContain('écran sans texte');
  });

  it('question sans exactement un choix juste : aucun, ou deux', () => {
    const aucun = propre();
    aucun.quiz[0].choix[0].juste = false;
    expect(regles(aucun)).toContain('question sans exactement un choix juste');
    const deux = propre();
    deux.quiz[0].choix[1].juste = true;
    expect(regles(deux)).toContain('question sans exactement un choix juste');
  });

  it('question à moins de deux choix', () => {
    const d = propre();
    d.quiz[0].choix = [d.quiz[0].choix[0]];
    expect(regles(d)).toContain('question à moins de deux choix');
  });

  it('choix sans retour : le retour manque sur le bon choix comme sur un mauvais', () => {
    const bon = propre();
    bon.quiz[0].choix[0].retour = '';
    expect(controlerDossier(bon).filter((m) => m.regle === 'choix sans retour').map((m) => m.ou)).toEqual([
      'question q1 · choix c1',
    ]);
    const mauvais = propre();
    mauvais.quiz[0].choix[1].retour = '   ';
    expect(controlerDossier(mauvais).filter((m) => m.regle === 'choix sans retour').map((m) => m.ou)).toEqual([
      'question q1 · choix c2',
    ]);
  });
});

describe('les interdits s’appliquent à TOUS les textes, retours du quiz compris', () => {
  /** Chaque endroit où un texte s'affiche : y glisser une phrase interdite doit être attrapé, et situé. */
  const endroits: Array<[string, (d: Dossier, t: string) => void]> = [
    ['titre du dossier', (d, t) => (d.titre = t)],
    ['écran e1 · titre', (d, t) => (d.ecrans[0].titre = t)],
    ['écran e1 · texte 2', (d, t) => (d.ecrans[0].texte[1] = t)],
    ['question q1 · énoncé', (d, t) => (d.quiz[0].enonce = t)],
    ['question q1 · choix c2', (d, t) => (d.quiz[0].choix[1].texte = t)],
    ['question q1 · retour du choix c1', (d, t) => (d.quiz[0].choix[0].retour = t)],
    ['question q1 · retour du choix c2', (d, t) => (d.quiz[0].choix[1].retour = t)],
  ];

  it.each(endroits)('%s : une phrase interdite est attrapée à cet endroit', (ou, poser) => {
    const d = propre();
    poser(d, 'Bravo, vous avez un taux de 30 %.');
    const manquements = controlerDossier(d);
    // Un interdit commun (pourcentage) et un interdit de L4 (mot d'examen), au bon endroit.
    expect(manquements.some((m) => m.ou === ou && m.regle === 'texte interdit : pourcentage')).toBe(true);
    expect(manquements.some((m) => m.ou === ou && m.regle === 'texte interdit : mot d’examen')).toBe(true);
  });

  /** Une phrase fautive par règle de L4 (et un interdit commun), chacune attrapée dans un retour de quiz. */
  const fautives: Array<[string, string]> = [
    ['pronostic', 'Votre risque de rechute est élevé.'],
    ['pronostic', 'Vous gagnerez des années de vie.'],
    ['pronostic', 'Vos chances de réussir sont faibles.'],
    ['catégorie de personne', 'Un gros fumeur a plus de mal.'],
    ['catégorie de personne', 'Une femme enceinte doit demander conseil.'],
    ['catégorie de personne', 'Pendant la grossesse, parlez-en.'],
    ['durée d’une envie', 'Une envie dure 3 à 5 minutes.'],
    ['durée d’une envie', 'L’envie passe en 3 minutes.'],
    ['durée fixe du manque', 'Le manque dure 6 à 12 semaines.'],
    ['durée fixe du manque', 'Après 21 jours, tout va mieux.'],
    ['mot d’examen', 'Bravo !'],
    ['mot d’examen', 'Votre score est bon.'],
    ['mot d’examen', 'Faux : ce n’est pas cela.'],
    ['mot d’examen', 'Mauvaise réponse.'],
    ['mot d’examen', '3/4 réussies.'],
    ['étiquette sur la personne', 'Ce soir, j’ai craqué.'],
    ['étiquette sur la personne', 'Karim a craqué à la fête.'],
    ['étiquette sur la personne', 'Vous avez rechuté.'],
    ['étiquette sur la personne', 'Elle a échoué une fois de plus.'],
    ['étiquette sur la personne', 'Votre échec ne compte pas.'],
    ['étiquette sur la personne', 'C’est un retour à zéro.'],
    ['étiquette sur la personne', 'Une cigarette et tout est perdu.'],
    ['étiquette sur la personne', 'Vous avez tout gâché.'],
    ['valeur en mg', 'Un patch à 21 mg.'],
    ['marque', 'La gomme Nicorette aide.'],
  ];

  it.each(fautives)('%s : « %s » est attrapée dans un retour de quiz', (regle, phrase) => {
    const d = propre();
    d.quiz[0].choix[1].retour = phrase;
    expect(controlerDossier(d).some((m) => m.regle === `texte interdit : ${regle}`)).toBe(true);
  });

  it('l’interdit sur l’étiquette reste étroit : « échec » nié ou cité en distracteur, « faux pas », « rechute » en nom passent', () => {
    const d = propre();
    d.ecrans[0].texte = [
      'Ce n’est pas un échec : elles deviennent en général moins fréquentes.',
      'Un écart — les soignants disent un « faux pas » —, c’est un moment.',
    ];
    d.quiz[0].choix[1].texte = 'Chaque échec rapproche forcément de la réussite.';
    d.quiz[0].choix[1].retour = 'Pas tout à fait : une rechute n’efface pas le chemin fait.';
    expect(controlerDossier(d)).toEqual([]);
  });

  it('la même phrase fautive est aussi attrapée dans un texte d’écran', () => {
    const d = propre();
    d.ecrans[1].texte[0] = 'Une envie dure 3 à 5 minutes.';
    expect(controlerDossier(d).map((m) => m.ou)).toContain('écran e2 · texte 1');
  });
});
