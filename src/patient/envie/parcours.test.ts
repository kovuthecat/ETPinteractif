import { describe, expect, it } from 'vitest';
import { etatVide, type EtatProgression } from '../progression/gestes';
import { POINTS_ENVIE, POINTS_OUTIL_HORS_ENVIE, totalPoints } from '../progression/points';
import {
  appliquerGestes,
  avancer,
  fleche,
  questionVisible,
  sortirOutil,
  type ActionFin,
  type EtatFin,
  type Geste,
  type SortieOutil,
} from './parcours';

const JOUR = '2026-12-11';
const DATE = '2026-12-11T10:00:00.000Z';

/** Rejoue une sortie d'outil puis une suite d'actions ; rend l'état final, les gestes et le registre. */
function rejouer(sortie: SortieOutil, actions: ActionFin[], depart: EtatProgression = etatVide()) {
  const premier = sortirOutil(sortie);
  let etat: EtatFin = premier.etat;
  const gestes: Geste[] = [...premier.gestes];
  for (const action of actions) {
    const pas = avancer(etat, action);
    etat = pas.etat;
    gestes.push(...pas.gestes);
  }
  const prog = appliquerGestes(depart, gestes, JOUR, DATE);
  return { etat, gestes, prog, points: totalPoints(prog, 0) - totalPoints(depart, 0) };
}

const ENVIE_TERMINEE: SortieOutil = { outilId: 'outil-surfer', termine: true, envie: true, avant: 6 };
const ENVIE_RETOUR: SortieOutil = { outilId: 'outil-surfer', termine: false, envie: true, avant: 6 };

describe('hors envie : seul « J\'ai terminé » compte', () => {
  it('« J\'ai terminé » enregistre l\'outil hors envie (2 points) et ramène à la liste', () => {
    const r = rejouer({ outilId: 'outil-bouger', termine: true, envie: false, avant: null }, []);
    expect(r.etat.etape).toBe('fini');
    expect(r.gestes).toEqual([{ type: 'outil', outilId: 'outil-bouger', horsEnvie: true }]);
    expect(r.prog.outils).toEqual({ 'outil-bouger': 1 });
    expect(r.prog.outilsHorsEnvie).toBe(1);
    expect(r.points).toBe(POINTS_OUTIL_HORS_ENVIE);
    expect(r.points).toBe(2);
  });

  it('le retour : rien n\'est enregistré, zéro point, retour à la liste', () => {
    const r = rejouer({ outilId: 'outil-bouger', termine: false, envie: false, avant: null }, []);
    expect(r.etat.etape).toBe('fini');
    expect(r.gestes).toEqual([]);
    expect(r.prog).toEqual(etatVide());
    expect(r.points).toBe(0);
  });
});

describe('en mode envie : seconde échelle, envie traversée, ce que j\'ai remarqué', () => {
  it('après « J\'ai terminé » comme après le retour, le parcours commence à la seconde échelle', () => {
    expect(sortirOutil(ENVIE_TERMINEE).etat).toEqual({ etape: 'mesure', avant: 6, apres: null, reponse: null });
    expect(sortirOutil(ENVIE_RETOUR).etat.etape).toBe('mesure');
  });

  it('l\'échelle d\'après n\'a aucune valeur au départ ; la question est là d\'emblée (l\'échelle est facultative)', () => {
    const { etat } = sortirOutil(ENVIE_TERMINEE);
    expect(etat.apres).toBeNull();
    expect(questionVisible(etat)).toBe(true);
    // Répondre sans avoir touché l'échelle est possible : la réponse ouvre « Ce que j'ai remarqué ».
    expect(avancer(etat, { type: 'repondre', reponse: 'oui' }).etat.etape).toBe('remarque');
    expect(questionVisible(avancer(etat, { type: 'regler', valeur: 3 }).etat)).toBe(true);
    // Une fois la réponse donnée, la question n'est plus à l'écran.
    expect(questionVisible(avancer(etat, { type: 'repondre', reponse: 'oui' }).etat)).toBe(false);
  });

  it('une case touchée de nouveau se décoche : l\'échelle revient à « pas touchée »', () => {
    const { etat } = sortirOutil(ENVIE_TERMINEE);
    const touchee = avancer(etat, { type: 'regler', valeur: 3 }).etat;
    expect(touchee.apres).toBe(3);
    expect(avancer(touchee, { type: 'regler', valeur: null }).etat.apres).toBeNull();
    expect(fleche(avancer(touchee, { type: 'regler', valeur: null }).etat)).toBeNull();
  });

  it('les deux chiffres s\'affichent « 6 → 3 », quel que soit le sens', () => {
    const { etat } = sortirOutil(ENVIE_TERMINEE);
    expect(fleche(avancer(etat, { type: 'regler', valeur: 3 }).etat)).toBe('6 → 3');
    expect(fleche(avancer(etat, { type: 'regler', valeur: 6 }).etat)).toBe('6 → 6');
    expect(fleche(avancer(etat, { type: 'regler', valeur: 9 }).etat)).toBe('6 → 9');
    expect(fleche(avancer(etat, { type: 'regler', valeur: 0 }).etat)).toBe('6 → 0');
  });

  it('une échelle non touchée supprime la flèche (celle d\'avant comme celle d\'après)', () => {
    expect(fleche(sortirOutil(ENVIE_TERMINEE).etat)).toBeNull();
    const avantPasse = sortirOutil({ ...ENVIE_TERMINEE, avant: null }).etat;
    expect(fleche(avancer(avantPasse, { type: 'regler', valeur: 3 }).etat)).toBeNull();
  });

  it('une valeur hors échelle est ignorée', () => {
    const { etat } = sortirOutil(ENVIE_TERMINEE);
    for (const v of [-1, 11, 2.5, Number.NaN]) expect(avancer(etat, { type: 'regler', valeur: v }).etat).toEqual(etat);
    expect(sortirOutil({ ...ENVIE_TERMINEE, avant: 12 }).etat.avant).toBeNull();
  });

  it('« Oui » ajoute une envie traversée (5 points) ; l\'outil terminé dans l\'envie compte, sans ses 2 points', () => {
    const r = rejouer(ENVIE_TERMINEE, [
      { type: 'regler', valeur: 3 },
      { type: 'repondre', reponse: 'oui' },
      { type: 'pas-maintenant' },
    ]);
    expect(r.etat.etape).toBe('fini');
    expect(r.prog.enviesTraversees).toBe(1);
    expect(r.prog.outils).toEqual({ 'outil-surfer': 1 });
    expect(r.prog.outilsHorsEnvie).toBe(0);
    expect(r.points).toBe(POINTS_ENVIE);
  });

  it('« Pas cette fois » n\'ajoute ni ne retire rien', () => {
    const depart = appliquerGestes(etatVide(), [{ type: 'envie' }, { type: 'envie' }], JOUR, DATE);
    const r = rejouer(ENVIE_RETOUR, [{ type: 'repondre', reponse: 'pas-cette-fois' }, { type: 'pas-maintenant' }], depart);
    expect(r.gestes).toEqual([]);
    expect(r.prog).toEqual(depart);
    expect(r.points).toBe(0);
  });

  it('« Pas cette fois » après « J\'ai terminé » : seul l\'outil essayé compte', () => {
    const r = rejouer(ENVIE_TERMINEE, [{ type: 'repondre', reponse: 'pas-cette-fois' }, { type: 'pas-maintenant' }]);
    expect(r.prog.enviesTraversees).toBe(0);
    expect(r.prog.outils).toEqual({ 'outil-surfer': 1 });
    expect(r.points).toBe(0);
  });

  it('« Ce que j\'ai remarqué » suit les deux réponses ; « Garder » enregistre la phrase (1 point)', () => {
    for (const reponse of ['oui', 'pas-cette-fois'] as const) {
      const avantGarde = rejouer(ENVIE_RETOUR, [{ type: 'regler', valeur: 4 }, { type: 'repondre', reponse }]);
      expect(avantGarde.etat.etape).toBe('remarque');
      expect(avantGarde.etat.reponse).toBe(reponse);
    }
    const r = rejouer(ENVIE_RETOUR, [
      { type: 'repondre', reponse: 'pas-cette-fois' },
      { type: 'garder', texte: "  Ce qui m'a aidé(e) : sortir marcher  " },
    ]);
    expect(r.etat.etape).toBe('fini');
    expect(r.prog.phrases).toEqual([{ id: 'p1', texte: "Ce qui m'a aidé(e) : sortir marcher", date: DATE }]);
    expect(r.points).toBe(1);
  });

  it('« Pas maintenant », ou « Garder » sans texte : rien n\'est enregistré', () => {
    for (const fin of [{ type: 'pas-maintenant' }, { type: 'garder', texte: '   ' }] as const) {
      const r = rejouer(ENVIE_RETOUR, [{ type: 'repondre', reponse: 'pas-cette-fois' }, fin]);
      expect(r.etat.etape).toBe('fini');
      expect(r.gestes).toEqual([]);
    }
  });

  it('les chiffres du curseur ne passent jamais dans les gestes ni dans le registre', () => {
    const r = rejouer(ENVIE_TERMINEE, [
      { type: 'regler', valeur: 7 },
      { type: 'repondre', reponse: 'oui' },
      { type: 'garder', texte: 'Dans mon corps, j\'ai senti la gorge serrée' },
    ]);
    const enregistre = JSON.stringify({ gestes: r.gestes, prog: r.prog });
    expect(enregistre).not.toMatch(/"(avant|apres)"/);
    expect(Object.keys(r.prog).sort()).toEqual(Object.keys(etatVide()).sort());
  });

  it('une fois fini, plus rien ne bouge', () => {
    const r = rejouer(ENVIE_RETOUR, [{ type: 'repondre', reponse: 'oui' }, { type: 'pas-maintenant' }]);
    for (const action of [{ type: 'repondre', reponse: 'oui' }, { type: 'garder', texte: 'x' }, { type: 'regler', valeur: 2 }] as const) {
      expect(avancer(r.etat, action)).toEqual({ etat: r.etat, gestes: [] });
    }
  });
});
