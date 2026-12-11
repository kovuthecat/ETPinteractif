import { describe, expect, it } from 'vitest';
import {
  ajouterPhrase,
  compterJourneesSansTabac,
  deposerSomme,
  effacerPhrase,
  etatVide,
  marquerVictoiresAnnoncees,
  modifierPhrase,
  normaliserProgression,
  reglerAffichagePoints,
  releverDefi,
  repondrePointDuJour,
  terminerOutil,
  traverserEnvie,
  type EtatProgression,
} from './gestes';
import { niveauPour, progression, seuilDuNiveau, totalPoints } from './points';

const JOURS = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'];

/** Exemple de la maquette (planche 4-A) : 9 envies, 6 outils hors envie, 3 défis, 10 points du jour, 4 phrases. */
function exempleMaquette(): EtatProgression {
  let e = etatVide();
  // 9 envies réparties sur trois jours : aucune ne bute sur le plafond.
  for (let i = 0; i < 9; i++) e = traverserEnvie(e, JOURS[Math.floor(i / 3)]);
  for (let i = 0; i < 6; i++) e = terminerOutil(e, `outil-${i % 3}`, true);
  for (let i = 0; i < 3; i++) e = releverDefi(e);
  for (let i = 0; i < 10; i++) e = repondrePointDuJour(e);
  for (let i = 0; i < 4; i++) e = ajouterPhrase(e, `phrase ${i}`, '2026-12-03T10:00:00.000Z');
  return e;
}

describe('barème (maquette, planche 4-A)', () => {
  it('l\'exemple de la maquette : 86 points, niveau 3, prochain niveau à 175', () => {
    const p = progression(exempleMaquette(), 0);
    expect(p.points).toBe(86);
    expect(p.niveau).toBe(3);
    expect(p.seuilNiveau).toBe(75);
    expect(p.seuilSuivant).toBe(175);
  });

  it('4 envies le même jour : 15 points et 4 envies au compteur', () => {
    let e = etatVide();
    for (let i = 0; i < 4; i++) e = traverserEnvie(e, '2026-12-11');
    expect(e.enviesTraversees).toBe(4);
    expect(totalPoints(e, 0)).toBe(15);
  });

  it('chaque geste, seul', () => {
    const v = etatVide();
    expect(totalPoints(traverserEnvie(v, '2026-12-11'), 0)).toBe(5);
    expect(totalPoints(v, 1)).toBe(5); // une journée sans tabac déclarée
    expect(totalPoints(releverDefi(v), 0)).toBe(5);
    expect(totalPoints(terminerOutil(v, 'outil-surfer', true), 0)).toBe(2);
    expect(totalPoints(repondrePointDuJour(v), 0)).toBe(1);
    expect(totalPoints(ajouterPhrase(v, 'x', '2026-12-11'), 0)).toBe(1);
    expect(totalPoints(deposerSomme(v, 12), 0)).toBe(1);
  });

  it('un outil mené au bout dans le parcours d\'une envie ne rapporte rien de plus que l\'envie', () => {
    const e = terminerOutil(traverserEnvie(etatVide(), '2026-12-11'), 'outil-surfer', false);
    expect(totalPoints(e, 0)).toBe(5);
  });

  it('une phrase effacée garde son point', () => {
    const e = ajouterPhrase(etatVide(), 'x', '2026-12-11');
    expect(totalPoints(effacerPhrase(e, 'p1'), 0)).toBe(1);
  });

  it('un dépôt rapporte 1 point quel que soit le montant', () => {
    expect(totalPoints(deposerSomme(deposerSomme(etatVide(), 0.5), 300), 0)).toBe(2);
  });

  it.each([-3, 1.5, Number.NaN])('journées sans tabac invalides (%s) : aucun point', (j) => {
    expect(totalPoints(etatVide(), j)).toBe(0);
  });
});

describe('niveaux', () => {
  it.each([
    [0, 1],
    [24, 1],
    [25, 2],
    [74, 2],
    [75, 3],
    [174, 3],
    [175, 4],
    [349, 4],
    [350, 5],
    [599, 5],
    [600, 6],
    [849, 6],
    [850, 7],
    [1100, 8],
  ])('%i points → niveau %i', (points, niveau) => {
    expect(niveauPour(points)).toBe(niveau);
  });

  it('seuils : 1 à 0, 2 à 25, 3 à 75, 4 à 175, 5 à 350, 6 à 600, 7 à 850, sans limite', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8].map(seuilDuNiveau)).toEqual([0, 25, 75, 175, 350, 600, 850, 1100]);
    expect(seuilDuNiveau(40)).toBe(350 + 35 * 250);
    expect(niveauPour(seuilDuNiveau(40))).toBe(40);
  });

  it('au niveau 5, le prochain niveau est à 600 ; au niveau 6, à 850', () => {
    expect(progression(etatVide(), 70).seuilSuivant).toBe(600); // 70 journées = 350 points
    expect(progression(etatVide(), 120).seuilSuivant).toBe(850); // 600 points
  });

  it('points négatifs ou invalides : niveau 1', () => {
    expect(niveauPour(-10)).toBe(1);
    expect(niveauPour(Number.NaN)).toBe(1);
  });
});

describe('plancher des journées sans tabac (revue de P7)', () => {
  it("le nombre de journées qui redescend ne retire aucun point, ni aucun niveau", () => {
    // 8 journées comptées (40 points, niveau 2), puis le magasin de l'objectif relu vide.
    const e = compterJourneesSansTabac(etatVide(), 8);
    expect(totalPoints(e, 8)).toBe(40);
    expect(totalPoints(e, 0)).toBe(40);
    expect(totalPoints(e, 3)).toBe(40);
    expect(progression(e, 0).niveau).toBe(progression(e, 8).niveau);
  });

  it('une journée de plus que le plancher compte tout de suite', () => {
    expect(totalPoints(compterJourneesSansTabac(etatVide(), 8), 9)).toBe(45);
  });

  it('le plancher ne redescend jamais et ignore un nombre invalide', () => {
    const e = compterJourneesSansTabac(etatVide(), 8);
    for (const n of [7, 0, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(compterJourneesSansTabac(e, n)).toBe(e);
    }
    expect(compterJourneesSansTabac(e, 9).journeesSansTabacComptees).toBe(9);
  });

  it('survit à un aller-retour par le disque', () => {
    const e = compterJourneesSansTabac(etatVide(), 8);
    expect(normaliserProgression(JSON.parse(JSON.stringify(e))).journeesSansTabacComptees).toBe(8);
    expect(normaliserProgression({ journeesSansTabacComptees: -3 }).journeesSansTabacComptees).toBe(0);
  });
});

describe('propriété : ni le total de points ni le niveau ne diminuent jamais', () => {
  function aleatoire(graine: number): () => number {
    let a = graine;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const choisir = <T,>(liste: readonly T[], r: () => number): T => liste[Math.floor(r() * liste.length)];

  type Geste = (e: EtatProgression, r: () => number) => EtatProgression;
  const GESTES: Geste[] = [
    (e, r) => traverserEnvie(e, choisir(JOURS, r)),
    (e, r) => terminerOutil(e, choisir(['outil-surfer', 'outil-respiration'], r), r() < 0.5),
    (e) => releverDefi(e),
    (e) => repondrePointDuJour(e),
    (e, r) => ajouterPhrase(e, choisir(['un', ''], r), '2026-12-11T10:00:00.000Z'),
    (e, r) => (e.phrases.length ? modifierPhrase(e, choisir(e.phrases, r).id, 'autre') : e),
    (e, r) => (e.phrases.length ? effacerPhrase(e, choisir(e.phrases, r).id) : e),
    (e, r) => deposerSomme(e, choisir([4, 0, -2], r)),
    (e, r) => reglerAffichagePoints(e, r() < 0.5),
    (e) => marquerVictoiresAnnoncees(e, ['envies-1']),
    (e) => normaliserProgression(JSON.parse(JSON.stringify(e))),
  ];

  it.each([11, 12, 13, 14, 15, 16])('suite tirée n° %i (400 gestes, journées déclarées qui s\'ajoutent)', (graine) => {
    const r = aleatoire(graine);
    let e = etatVide();
    let journees = 0;
    let avant = progression(e, journees);
    for (let i = 0; i < 400; i++) {
      if (r() < 0.1) journees += 1; // une journée sans tabac déclarée (S6 n'en retire jamais)
      else e = choisir(GESTES, r)(e, r);
      const apres = progression(e, journees);
      expect(apres.points, `points après le pas ${i}`).toBeGreaterThanOrEqual(avant.points);
      expect(apres.niveau, `niveau après le pas ${i}`).toBeGreaterThanOrEqual(avant.niveau);
      expect(apres.seuilSuivant).toBeGreaterThan(apres.points);
      expect(apres.seuilNiveau).toBeLessThanOrEqual(apres.points);
      avant = apres;
    }
  });
});
