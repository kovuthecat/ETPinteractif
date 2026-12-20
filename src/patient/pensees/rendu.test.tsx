/**
 * Rendus de « Mes pensées-pièges » (plan P19, S1) : choisir, répondre (une pensée par écran),
 * récapitulatif, lecture « Mes réponses » ; ce qu'une saisie écrit sur l'appareil ; ce que fait un renvoi ;
 * l'étape pilotée de l'extérieur. Rendu en chaîne (pas de navigateur) : les écrans sont enveloppés d'un
 * espion qui garde leurs props, puis rendent l'original — le geste (un toucher, une saisie) est alors
 * rejoué en appelant le rappel que l'écran a reçu.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { effacerDonneesPatient } from '../lib/storage';
import type { Objectif } from '../objectif/objectif';
import { GROUPES, PENSEES, REPONSE_DIMINUE, reponsesProposees } from './contenu';
import * as ecrans from './ecrans';
import MesPenseesPieges, { etapeDepart, etapePrecedente, type Etape } from './MesPenseesPieges';
import {
  CLE_PENSEES,
  PENSEES_VIDES,
  ajouterPenseeLibre,
  basculerPensee,
  changerReponse,
  cleLibre,
  ecrirePensees,
  lirePensees,
  type Pensees,
} from './pensees';
import * as textes from './textes';

type NomEcran = 'Choisir' | 'Repondre' | 'Recapitulatif' | 'Lecture';
type Props<K extends NomEcran> = Parameters<(typeof ecrans)[K]>[0];
const vus = vi.hoisted(() => ({
  choisir: [] as unknown[],
  repondre: [] as unknown[],
  recap: [] as unknown[],
  lecture: [] as unknown[],
}));

vi.mock('./ecrans', async (importOriginal) => {
  const original = await importOriginal<typeof import('./ecrans')>();
  return {
    ...original,
    Choisir: (p: Props<'Choisir'>) => (vus.choisir.push(p), original.Choisir(p)),
    Repondre: (p: Props<'Repondre'>) => (vus.repondre.push(p), original.Repondre(p)),
    Recapitulatif: (p: Props<'Recapitulatif'>) => (vus.recap.push(p), original.Recapitulatif(p)),
    Lecture: (p: Props<'Lecture'>) => (vus.lecture.push(p), original.Lecture(p)),
  };
});

const dernier = <T,>(liste: unknown[]) => liste[liste.length - 1] as T;

beforeEach(() => {
  for (const liste of Object.values(vus)) liste.length = 0;
  const m = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
});
afterEach(() => {
  effacerDonneesPatient();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

/** Le texte lu dans le HTML : une espace à la place de chaque balise, apostrophes et guillemets décodés. */
function lu(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

interface Rappels {
  mode?: 'complet' | 'lecture';
  objectif?: Objectif | null;
  onOuvrirOutil?: (id: string) => void;
  onBack?: () => void;
  onEtape?: (e: Etape) => void;
}

function rendre(etape?: Etape, rappels: Rappels = {}) {
  return renderToStaticMarkup(
    createElement(MesPenseesPieges, {
      mode: rappels.mode,
      objectif: rappels.objectif,
      onOuvrirOutil: rappels.onOuvrirOutil ?? vi.fn(),
      onBack: rappels.onBack,
      etape,
      onEtape: rappels.onEtape,
    }),
  );
}

/** Un état gardé : les pensées cochées, avec ou sans réponse. */
function etat(...lignes: [id: string, reponse?: string][]): Pensees {
  let p = PENSEES_VIDES;
  for (const [id, reponse] of lignes) {
    p = basculerPensee(p, id);
    if (reponse) p = changerReponse(p, id, reponse);
  }
  return p;
}

const JUSTE_UNE = 'juste-une';
const STRESSE = 'stresse-il-faut-fumer';
const REPONSE_JUSTE_UNE = 'Je connais la pensée « juste une ». Je peux attendre un peu avant de décider.';
const REPONSE_STRESS = "Le stress et l'envie arrivent ensemble, mais l'un n'oblige pas l'autre.";

describe('choisir : l\'introduction, puis une seule liste en quatre groupes', () => {
  it('rend le titre, l\'introduction, les quatre groupes et les neuf pensées dans l\'ordre, puis « Une autre pensée »', () => {
    const t = lu(rendre({ nom: 'choisir' }));
    expect(t).toContain(textes.TITRE_MODULE);
    expect(t).toContain(textes.INTRODUCTION);
    const attendu = [
      ...GROUPES.flatMap((g) => [g.titre, ...g.pensees.map((p) => p.texte)]),
      textes.TITRE_GROUPE_AUTRE,
      textes.AUTRE_PENSEE,
    ];
    const positions = attendu.map((x) => t.indexOf(x));
    expect(positions.every((p) => p >= 0), attendu.filter((_, i) => positions[i] < 0).join(' | ')).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(PENSEES).toHaveLength(9);
  });

  it('l\'introduction de « Je n\'y suis pas encore » change la dernière phrase', () => {
    const reflexion = lu(rendre({ nom: 'choisir' }, { objectif: 'reflexion' }));
    expect(reflexion).toContain(textes.INTRODUCTION_REFLEXION);
    expect(reflexion).toContain(textes.INTRO_FIN_REFLEXION);
    expect(reflexion).not.toContain(textes.INTRODUCTION);
    for (const objectif of [null, 'prepare', 'diminue', 'arrete'] as const) {
      const t = lu(rendre({ nom: 'choisir' }, { objectif }));
      expect(t, String(objectif)).toContain(textes.INTRODUCTION);
      expect(t, String(objectif)).not.toContain(textes.INTRO_FIN_REFLEXION);
    }
  });

  it('« Suivant » n\'apparaît qu\'une fois une pensée cochée', () => {
    expect(lu(rendre({ nom: 'choisir' }))).not.toContain(textes.SUIVANT);
    ecrirePensees(etat([JUSTE_UNE]));
    expect(lu(rendre({ nom: 'choisir' }))).toContain(textes.SUIVANT);
  });

  it('quatre pensées cochées (et plus) : aucune case bloquée, aucun message de limite', () => {
    ecrirePensees(etat([JUSTE_UNE], [STRESSE], ['ne-vais-pas-tenir'], ['bien-meritee'], ['pas-me-calmer'], ['moment-meilleur']));
    const html = rendre({ nom: 'choisir' });
    expect((html.match(/checked=""/g) ?? []).length).toBe(6);
    expect(html).not.toMatch(/disabled/);
    const t = lu(html);
    expect(t).not.toMatch(/retirez-en/i);
    // La consigne « deux ou trois au plus » n'est que dans l'introduction.
    expect(t.match(/au plus/g)).toHaveLength(1);
    expect(t).toContain('deux ou trois au plus');
  });

  it('les cases cochées sont celles qui sont gardées, dans la liste', () => {
    ecrirePensees(etat([JUSTE_UNE], [STRESSE]));
    rendre({ nom: 'choisir' });
    const p = dernier<Props<'Choisir'>>(vus.choisir);
    const cochees = p.groupes.flatMap((g) => g.pensees.filter((x) => x.cochee).map((x) => x.id));
    expect(cochees.sort()).toEqual([JUSTE_UNE, STRESSE].sort());
    expect(p.peutContinuer).toBe(true);
  });

  it('cocher écrit sur l\'appareil ; décocher garde la réponse, recocher la retrouve', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    rendre({ nom: 'choisir' });
    const p = dernier<Props<'Choisir'>>(vus.choisir);
    p.onBasculer(JUSTE_UNE);
    expect(lirePensees().cochees).toEqual([]);
    expect(lirePensees().reponses[JUSTE_UNE]).toBe(REPONSE_JUSTE_UNE);
    p.onBasculer(JUSTE_UNE);
    expect(lirePensees().cochees).toEqual([JUSTE_UNE]);
    expect(lirePensees().reponses[JUSTE_UNE]).toBe(REPONSE_JUSTE_UNE);
  });

  it('« Une autre pensée » ouvre un champ sur cet écran, « Garder » désactivé tant que rien n\'est écrit', () => {
    const fermee = rendre({ nom: 'choisir' });
    expect(fermee).not.toContain('<textarea');
    const p = dernier<Props<'Choisir'>>(vus.choisir);
    expect(p.ecritureOuverte).toBe(false);
    const html = renderToStaticMarkup(createElement(ecrans.Choisir, { ...p, ecritureOuverte: true, brouillon: '' }));
    expect(html).toContain('<textarea');
    expect(html).toContain(`aria-label="${textes.AUTRE_PENSEE.replace(/'/g, '&#x27;')}"`);
    expect(html).toMatch(/<button[^>]*disabled[^>]*>\s*Garder/);
    const rempli = renderToStaticMarkup(createElement(ecrans.Choisir, { ...p, ecritureOuverte: true, brouillon: 'Mes mains' }));
    expect(rempli).not.toMatch(/disabled/);
  });

  it('une pensée écrite gardée est relue dans la liste, cochée ; la décocher la retire avec sa réponse', () => {
    ecrirePensees(changerReponse(ajouterPenseeLibre(PENSEES_VIDES, 'Mes mains'), cleLibre('Mes mains'), 'Je serre une balle.'));
    const t = lu(rendre({ nom: 'choisir' }));
    expect(t).toContain('Mes mains');
    const p = dernier<Props<'Choisir'>>(vus.choisir);
    expect(p.libres).toEqual(['Mes mains']);
    p.onRetirerLibre('Mes mains');
    expect(lirePensees()).toEqual(PENSEES_VIDES);
  });

  it('« Suivant » demande la première pensée par onEtape', () => {
    const onEtape = vi.fn();
    ecrirePensees(etat([JUSTE_UNE]));
    rendre({ nom: 'choisir' }, { onEtape });
    dernier<Props<'Choisir'>>(vus.choisir).onContinuer();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'repondre', rang: 1 });
  });
});

describe('répondre : une pensée par écran', () => {
  it.each(PENSEES.map((p) => [p.id, p] as const))('« %s » rend ses textes et les réponses de son groupe', (id, pensee) => {
    ecrirePensees(etat([id]));
    const html = rendre({ nom: 'repondre', rang: 1 });
    const t = lu(html);
    expect(t).toContain(textes.QUAND_JE_ME_DIS);
    expect(t).toContain(`« ${pensee.texte} »`);
    expect(t).toContain(textes.JE_PEUX_ME_REPONDRE);
    const groupe = GROUPES.find((g) => g.pensees.some((x) => x.id === id))!;
    for (const r of groupe.reponses) expect(t, r.texte).toContain(r.texte);
    expect(t).toContain(textes.INVITE_REPONSE);
    expect(t).toContain(textes.RAPPEL_REPONSE);
    expect(t).toContain(textes.GARDER);
    // Une seule pensée par écran : les autres pensées de la liste n'y sont pas.
    for (const autre of PENSEES.filter((x) => x.id !== id)) expect(t, autre.texte).not.toContain(autre.texte);
  });

  it('chaque écran finit sur la réponse : le rappel du champ vient après les réponses proposées, jamais après la pensée seule', () => {
    ecrirePensees(etat([JUSTE_UNE]));
    const t = lu(rendre({ nom: 'repondre', rang: 1 }));
    expect(t.indexOf(textes.JE_PEUX_ME_REPONDRE)).toBeGreaterThan(t.indexOf(PENSEES.find((p) => p.id === JUSTE_UNE)!.texte));
    expect(t.indexOf(REPONSE_JUSTE_UNE)).toBeGreaterThan(t.indexOf(textes.JE_PEUX_ME_REPONDRE));
  });

  it('« Pensée 2 sur 2 » : seulement quand il y a plusieurs pensées', () => {
    ecrirePensees(etat([JUSTE_UNE], [STRESSE]));
    expect(lu(rendre({ nom: 'repondre', rang: 2 }))).toContain('Pensée 2 sur 2');
    // La seconde pensée est celle du stress, dans l'ordre du choix.
    expect(dernier<Props<'Repondre'>>(vus.repondre).pensee).toBe('Quand je suis stressé·e, il faut que je fume.');
    expect(lu(rendre({ nom: 'repondre', rang: 1 }))).toContain('Pensée 1 sur 2');
    ecrirePensees(etat([JUSTE_UNE]));
    expect(lu(rendre({ nom: 'repondre', rang: 1 }))).not.toContain('Pensée 1 sur 1');
  });

  it('la réponse « je diminue » : pour cet objectif seulement, et pour « Juste une » seulement', () => {
    ecrirePensees(etat([JUSTE_UNE], [STRESSE]));
    expect(lu(rendre({ nom: 'repondre', rang: 1 }, { objectif: 'diminue' }))).toContain(REPONSE_DIMINUE);
    for (const objectif of [null, 'reflexion', 'prepare', 'arrete'] as const) {
      expect(lu(rendre({ nom: 'repondre', rang: 1 }, { objectif })), String(objectif)).not.toContain(REPONSE_DIMINUE);
    }
    // La pensée du stress (rang 2) ne la reçoit pas, même pour « je diminue ».
    expect(lu(rendre({ nom: 'repondre', rang: 2 }, { objectif: 'diminue' }))).not.toContain(REPONSE_DIMINUE);
    expect(reponsesProposees(STRESSE, 'diminue').map((r) => r.texte)).not.toContain(REPONSE_DIMINUE);
  });

  it('une réponse choisie est écrite sur l\'appareil, et retrouvée après démontage (cochée, puis dans les cartes)', () => {
    ecrirePensees(etat([JUSTE_UNE]));
    rendre({ nom: 'repondre', rang: 1 });
    dernier<Props<'Repondre'>>(vus.repondre).onReponse(REPONSE_JUSTE_UNE);
    expect(lirePensees().reponses[JUSTE_UNE]).toBe(REPONSE_JUSTE_UNE);
    expect(JSON.parse(localStorage.getItem(CLE_PENSEES) as string).reponses[JUSTE_UNE]).toBe(REPONSE_JUSTE_UNE);

    // Une autre instance de l'outil, qui relit l'appareil.
    const html = rendre({ nom: 'repondre', rang: 1 });
    expect(dernier<Props<'Repondre'>>(vus.repondre).reponse).toBe(REPONSE_JUSTE_UNE);
    expect((html.match(/checked=""/g) ?? []).length).toBe(1);
    expect(lu(rendre({ nom: 'recap' }))).toContain(`« ${REPONSE_JUSTE_UNE} »`);

    // Décocher la réponse la retire.
    dernier<Props<'Repondre'>>(vus.repondre).onReponse('');
    expect(lirePensees().reponses).toEqual({});
  });

  it('ce que la personne écrit est gardé à chaque saisie, relu dans le champ, et remplace la réponse cochée', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    rendre({ nom: 'repondre', rang: 1 });
    dernier<Props<'Repondre'>>(vus.repondre).onReponse('Je respire');
    dernier<Props<'Repondre'>>(vus.repondre).onReponse('Je respire trois fois.');
    expect(lirePensees().reponses[JUSTE_UNE]).toBe('Je respire trois fois.');
    const html = rendre({ nom: 'repondre', rang: 1 });
    expect(html).toContain('>Je respire trois fois.</textarea>');
    expect((html.match(/checked=""/g) ?? []).length).toBe(0);
  });

  it('une pensée écrite par la personne n\'a que le champ libre', () => {
    ecrirePensees(ajouterPenseeLibre(PENSEES_VIDES, 'Mes mains'));
    const html = rendre({ nom: 'repondre', rang: 1 });
    const t = lu(html);
    expect(t).toContain('« Mes mains »');
    expect(html).not.toContain('type="checkbox"');
    expect(html).toContain('<textarea');
    dernier<Props<'Repondre'>>(vus.repondre).onReponse('Je serre une balle.');
    expect(lirePensees().reponses[cleLibre('Mes mains')]).toBe('Je serre une balle.');
  });

  it('un renvoi appelle onOuvrirOutil avec le bon identifiant, et porte le titre de l\'outil', () => {
    const titre = (id: string) => OUTILS.find((o) => o.id === id)!.titre;
    for (const [pensee, outil] of [
      [STRESSE, 'outil-respiration'],
      [JUSTE_UNE, 'outil-recompense'],
    ] as const) {
      ecrirePensees(etat([pensee]));
      const onOuvrirOutil = vi.fn();
      const html = rendre({ nom: 'repondre', rang: 1 }, { onOuvrirOutil });
      expect(lu(html), pensee).toContain(titre(outil));
      const p = dernier<Props<'Repondre'>>(vus.repondre);
      const avecRenvoi = p.propositions.filter((x) => x.renvoi);
      expect(avecRenvoi, pensee).toHaveLength(1);
      expect(avecRenvoi[0].renvoi).toEqual({ id: outil, titre: titre(outil) });
      p.onRenvoi(avecRenvoi[0].renvoi!.id);
      expect(onOuvrirOutil).toHaveBeenCalledTimes(1);
      expect(onOuvrirOutil).toHaveBeenCalledWith(outil);
      effacerDonneesPatient();
    }
  });

  it('« Garder » passe à la pensée suivante, puis au récapitulatif', () => {
    const onEtape = vi.fn();
    ecrirePensees(etat([JUSTE_UNE], [STRESSE]));
    rendre({ nom: 'repondre', rang: 1 }, { onEtape });
    dernier<Props<'Repondre'>>(vus.repondre).onGarder();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'repondre', rang: 2 });
    rendre({ nom: 'repondre', rang: 2 }, { onEtape });
    dernier<Props<'Repondre'>>(vus.repondre).onGarder();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'recap' });
  });

  it('un rang qui ne désigne plus rien retombe sur les cartes, ou sur le choix, sans erreur', () => {
    expect(lu(rendre({ nom: 'repondre', rang: 3 }))).toContain(textes.INTRODUCTION);
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    const t = lu(rendre({ nom: 'repondre', rang: 5 }));
    expect(t).toContain(textes.MODIFIER);
    expect(t).toContain(`« ${REPONSE_JUSTE_UNE} »`);
  });
});

describe('le récapitulatif : une carte par pensée, qui finit sur la réponse', () => {
  it('rend le titre, « Modifier », « Ajouter une pensée » et les cartes dans l\'ordre du choix', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE], [STRESSE, REPONSE_STRESS]));
    const t = lu(rendre({ nom: 'recap' }));
    expect(t).toContain(textes.TITRE_MODULE);
    expect(t).toContain(textes.MODIFIER);
    expect(t).toContain(textes.AJOUTER_UNE_PENSEE);
    const carte1 = `${textes.QUAND_JE_ME_DIS} « Juste une, ça ne compte pas. » ${textes.JE_PEUX_ME_REPONDRE} « ${REPONSE_JUSTE_UNE} »`;
    const carte2 = `${textes.QUAND_JE_ME_DIS} « Quand je suis stressé·e, il faut que je fume. » ${textes.JE_PEUX_ME_REPONDRE} « ${REPONSE_STRESS} »`;
    expect(t).toContain(carte1);
    expect(t).toContain(carte2);
    expect(t.indexOf(carte1)).toBeLessThan(t.indexOf(carte2));
  });

  it('une pensée cochée sans réponse n\'a pas de carte', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE], ['ne-vais-pas-tenir']));
    const t = lu(rendre({ nom: 'recap' }));
    expect(t).toContain('Juste une, ça ne compte pas.');
    expect(t).not.toContain('Je ne vais pas tenir.');
    expect(dernier<Props<'Recapitulatif'>>(vus.recap).cartes).toHaveLength(1);
  });

  it('la pensée écrite par la personne a sa carte, après celles de la liste', () => {
    ecrirePensees(
      changerReponse(
        ajouterPenseeLibre(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]), 'Mes mains'),
        cleLibre('Mes mains'),
        'Je serre une balle.',
      ),
    );
    const t = lu(rendre({ nom: 'recap' }));
    expect(t.indexOf('« Mes mains »')).toBeGreaterThan(t.indexOf('Juste une, ça ne compte pas.'));
    expect(t).toContain('« Je serre une balle. »');
  });

  it('« Modifier » et « Ajouter une pensée » ramènent au choix', () => {
    const onEtape = vi.fn();
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    rendre({ nom: 'recap' }, { onEtape });
    const p = dernier<Props<'Recapitulatif'>>(vus.recap);
    p.onModifier();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'choisir' });
    p.onAjouter();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'choisir' });
  });

  it('l\'outil s\'ouvre sur les cartes quand des réponses sont gardées, sinon sur le choix', () => {
    expect(lu(rendre())).toContain(textes.INTRODUCTION);
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    const t = lu(rendre());
    expect(t).toContain(textes.MODIFIER);
    expect(t).not.toContain(textes.INTRODUCTION);
    expect(etapeDepart(lirePensees())).toEqual({ nom: 'recap' });
    expect(etapeDepart(PENSEES_VIDES)).toEqual({ nom: 'choisir' });
    expect(etapeDepart(etat([JUSTE_UNE]))).toEqual({ nom: 'choisir' });
  });
});

describe('le repère « à préparer » : en tête du récapitulatif, puis les pensées sans réponse une à une', () => {
  const NE_VAIS_PAS = 'ne-vais-pas-tenir';
  const PAS_ME_CALMER = 'pas-me-calmer';
  const texteDe = (id: string) => PENSEES.find((p) => p.id === id)!.texte;
  /** Deux cartes, puis deux pensées sans réponse (cochées, dans cet ordre). */
  const deuxAPreparer = () =>
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE], [STRESSE, REPONSE_STRESS], [NE_VAIS_PAS], [PAS_ME_CALMER]));
  const CLES = [NE_VAIS_PAS, PAS_ME_CALMER];

  it('« 2 pensées à préparer » est rendu avant la première carte, et aucune pensée sans réponse n’est affichée', () => {
    deuxAPreparer();
    const t = lu(rendre({ nom: 'recap' }));
    const repere = t.indexOf(textes.penseesAPreparer(2));
    expect(repere, t).toBeGreaterThan(-1);
    expect(t.indexOf(textes.penseesAPreparer(2))).toBe(t.indexOf('2 pensées à préparer'));
    // Avant la première carte (la position, pas la seule présence), mais après le titre.
    expect(repere).toBeLessThan(t.indexOf(textes.QUAND_JE_ME_DIS));
    expect(repere).toBeGreaterThan(t.indexOf(textes.TITRE_MODULE));
    expect(t).not.toContain(texteDe(NE_VAIS_PAS));
    expect(t).not.toContain(texteDe(PAS_ME_CALMER));
    // Le repère est le dernier mot de l'écran avant les cartes : une seule fois, jamais en bas.
    expect(t.match(/à préparer/g)).toHaveLength(1);
    expect(dernier<Props<'Recapitulatif'>>(vus.recap).cartes).toHaveLength(2);
  });

  it('une seule : « 1 pensée à préparer » ; aucune : pas de ligne', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE], [NE_VAIS_PAS]));
    const t = lu(rendre({ nom: 'recap' }));
    expect(t).toContain('1 pensée à préparer');
    expect(t).not.toContain('1 pensées');
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    const sans = lu(rendre({ nom: 'recap' }));
    expect(sans).not.toContain('à préparer');
    expect(dernier<Props<'Recapitulatif'>>(vus.recap).nbAPreparer).toBe(0);
  });

  it('une pensée écrite ou notée de l’extérieur, sans réponse, est comptée comme une pensée cochée', () => {
    ecrirePensees(ajouterPenseeLibre(etat([JUSTE_UNE, REPONSE_JUSTE_UNE], [NE_VAIS_PAS]), 'Mes mains'));
    const t = lu(rendre({ nom: 'recap' }));
    expect(t).toContain('2 pensées à préparer');
    expect(t).not.toContain('Mes mains');
  });

  it('toucher la ligne ouvre la première pensée, avec la liste des pensées figée', () => {
    deuxAPreparer();
    const onEtape = vi.fn();
    rendre({ nom: 'recap' }, { onEtape });
    dernier<Props<'Recapitulatif'>>(vus.recap).onPreparer();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'preparer', cles: CLES, rang: 1 });

    const html = rendre({ nom: 'preparer', cles: CLES, rang: 1 });
    const t = lu(html);
    expect(t).toContain('Pensée 1 sur 2');
    expect(t).toContain(`« ${texteDe(NE_VAIS_PAS)} »`);
    expect(t).not.toContain(texteDe(PAS_ME_CALMER));
    expect(t).toContain(textes.GARDER);
  });

  it('« Garder » à vide : la deuxième (pas de boucle) ; « Garder » sur la dernière : le récapitulatif', () => {
    deuxAPreparer();
    const onEtape = vi.fn();
    rendre({ nom: 'preparer', cles: CLES, rang: 1 }, { onEtape });
    dernier<Props<'Repondre'>>(vus.repondre).onGarder();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'preparer', cles: CLES, rang: 2 });
    // Rien n'a été écrit : la liste figée évite de retomber sur la même pensée.
    expect(lirePensees().reponses[NE_VAIS_PAS]).toBeUndefined();

    const t = lu(rendre({ nom: 'preparer', cles: CLES, rang: 2 }, { onEtape }));
    expect(t).toContain('Pensée 2 sur 2');
    expect(t).toContain(`« ${texteDe(PAS_ME_CALMER)} »`);
    dernier<Props<'Repondre'>>(vus.repondre).onGarder();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'recap' });
  });

  it('une réponse écrite à l’écran est gardée sur l’appareil, et la pensée sort du compte', () => {
    deuxAPreparer();
    rendre({ nom: 'preparer', cles: CLES, rang: 1 });
    dernier<Props<'Repondre'>>(vus.repondre).onReponse('Je respire trois fois.');
    expect(lirePensees().reponses[NE_VAIS_PAS]).toBe('Je respire trois fois.');
    const t = lu(rendre({ nom: 'recap' }));
    expect(t).toContain('1 pensée à préparer');
    expect(t).toContain('« Je respire trois fois. »');
  });

  it('« ‹ » depuis la deuxième : la première ; depuis la première : le récapitulatif', () => {
    deuxAPreparer();
    const onEtape = vi.fn();
    const onBack = vi.fn();
    rendre({ nom: 'preparer', cles: CLES, rang: 2 }, { onEtape, onBack });
    dernier<Props<'Repondre'>>(vus.repondre).onRetour?.();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'preparer', cles: CLES, rang: 1 });
    rendre({ nom: 'preparer', cles: CLES, rang: 1 }, { onEtape, onBack });
    dernier<Props<'Repondre'>>(vus.repondre).onRetour?.();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'recap' });
    expect(onBack).not.toHaveBeenCalled();
  });

  it('etapePrecedente : préparer 2 → préparer 1 → récapitulatif', () => {
    expect(etapePrecedente({ nom: 'preparer', cles: CLES, rang: 2 })).toEqual({ nom: 'preparer', cles: CLES, rang: 1 });
    expect(etapePrecedente({ nom: 'preparer', cles: CLES, rang: 1 })).toEqual({ nom: 'recap' });
  });

  it('une pensée retirée depuis le toucher est sautée ; plus aucune : le récapitulatif', () => {
    deuxAPreparer();
    const retiree = ['disparue', PAS_ME_CALMER];
    const t = lu(rendre({ nom: 'preparer', cles: retiree, rang: 1 }));
    expect(t).toContain(`« ${texteDe(PAS_ME_CALMER)} »`);
    expect(t).toContain('Pensée 2 sur 2');
    const rien = lu(rendre({ nom: 'preparer', cles: ['disparue', 'autre'], rang: 1 }));
    expect(rien).toContain(textes.MODIFIER);
    expect(rien).toContain('2 pensées à préparer');
    expect(rien).not.toContain('Pensée 1 sur');
    expect(rien).not.toContain(textes.GARDER);
  });

  it('étape à rang hors liste : retombe sur le récapitulatif sans erreur', () => {
    deuxAPreparer();
    expect(lu(rendre({ nom: 'preparer', cles: CLES, rang: 9 }))).toContain(textes.MODIFIER);
    expect(lu(rendre({ nom: 'preparer', cles: [], rang: 1 }))).toContain(textes.MODIFIER);
  });

  it('« Mes réponses » ne montre aucun repère', () => {
    deuxAPreparer();
    expect(lu(rendre(undefined, { mode: 'lecture' }))).not.toContain('à préparer');
  });

  it('l’outil, sans réponse gardée, s’ouvre toujours sur le choix, où les pensées notées sont déjà', () => {
    ecrirePensees(ajouterPenseeLibre(PENSEES_VIDES, 'Mes mains'));
    expect(etapeDepart(lirePensees())).toEqual({ nom: 'choisir' });
    const t = lu(rendre());
    expect(t).toContain(textes.INTRODUCTION);
    expect(t).toContain('Mes mains');
    expect(t).not.toContain('à préparer');
  });
});

describe('« Mes réponses » : la lecture, en pleine envie', () => {
  it('rend le titre et les cartes, sans rien à écrire', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE], [STRESSE, REPONSE_STRESS], ['ne-vais-pas-tenir']));
    const html = rendre(undefined, { mode: 'lecture' });
    const t = lu(html);
    expect(t).toContain(textes.TITRE_MES_REPONSES);
    expect(t).toContain(`« ${REPONSE_JUSTE_UNE} »`);
    expect(t).toContain(`« ${REPONSE_STRESS} »`);
    expect(t).not.toContain('Je ne vais pas tenir.'); // cochée sans réponse
    expect(t).not.toContain(textes.MODIFIER);
    expect(t).not.toContain(textes.AJOUTER_UNE_PENSEE);
    expect(t).not.toContain(textes.AUCUNE_REPONSE_GARDEE);
    expect(html).not.toContain('<textarea');
    expect(html).not.toContain('<input');
    expect(html).not.toContain('<form');
  });

  it('l\'étape ne la déplace pas : même rendu quelle que soit l\'étape donnée', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    const attendu = lu(rendre(undefined, { mode: 'lecture' }));
    for (const etape of [{ nom: 'choisir' }, { nom: 'repondre', rang: 1 }, { nom: 'recap' }] as Etape[]) {
      expect(lu(rendre(etape, { mode: 'lecture' }))).toBe(attendu);
    }
  });

  it('aucune réponse gardée : l\'état vide, sans carte', () => {
    ecrirePensees(etat([JUSTE_UNE]));
    const t = lu(rendre(undefined, { mode: 'lecture' }));
    expect(t).toContain(textes.TITRE_MES_REPONSES);
    expect(t).toContain(textes.AUCUNE_REPONSE_GARDEE);
    expect(t).not.toContain(textes.QUAND_JE_ME_DIS);
    expect(dernier<Props<'Lecture'>>(vus.lecture).cartes).toEqual([]);
    effacerDonneesPatient();
    expect(lu(rendre(undefined, { mode: 'lecture' }))).toContain(textes.AUCUNE_REPONSE_GARDEE);
  });
});

describe('l\'étape se pilote de l\'extérieur', () => {
  it('etapePrecedente : répondre 2 → répondre 1 → choisir → sortir', () => {
    const e2: Etape = { nom: 'repondre', rang: 2 };
    expect(etapePrecedente(e2)).toEqual({ nom: 'repondre', rang: 1 });
    expect(etapePrecedente({ nom: 'repondre', rang: 1 })).toEqual({ nom: 'choisir' });
    expect(etapePrecedente({ nom: 'choisir' })).toBeNull();
    expect(etapePrecedente({ nom: 'recap' })).toBeNull();
  });

  it('l\'étape donnée l\'emporte sur celle de l\'outil', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    expect(lu(rendre({ nom: 'choisir' }))).toContain(textes.INTRODUCTION);
    expect(lu(rendre({ nom: 'recap' }))).toContain(textes.MODIFIER);
  });

  it('« ‹ Retour » de l\'écran suit etapePrecedente, puis sort de l\'outil', () => {
    const onEtape = vi.fn();
    const onBack = vi.fn();
    ecrirePensees(etat([JUSTE_UNE], [STRESSE]));
    rendre({ nom: 'repondre', rang: 2 }, { onEtape, onBack });
    dernier<Props<'Repondre'>>(vus.repondre).onRetour?.();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'repondre', rang: 1 });
    rendre({ nom: 'repondre', rang: 1 }, { onEtape, onBack });
    dernier<Props<'Repondre'>>(vus.repondre).onRetour?.();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'choisir' });
    expect(onBack).not.toHaveBeenCalled();
    rendre({ nom: 'choisir' }, { onEtape, onBack });
    dernier<Props<'Choisir'>>(vus.choisir).onRetour?.();
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('sans onBack, aucun « Retour » dans les écrans : c\'est la barre du cadre', () => {
    ecrirePensees(etat([JUSTE_UNE, REPONSE_JUSTE_UNE]));
    for (const etape of [{ nom: 'choisir' }, { nom: 'repondre', rang: 1 }, { nom: 'recap' }] as Etape[]) {
      expect(lu(rendre(etape)), etape.nom).not.toContain(textes.RETOUR);
    }
    expect(lu(rendre({ nom: 'choisir' }, { onBack: vi.fn() }))).toContain(textes.RETOUR);
  });
});

describe('sans stockage', () => {
  it('l\'outil s\'ouvre, et une réponse se garde en mémoire sans planter', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(lu(rendre())).toContain(textes.TITRE_MODULE);
    expect(lu(rendre(undefined, { mode: 'lecture' }))).toContain(textes.AUCUNE_REPONSE_GARDEE);
    rendre({ nom: 'repondre', rang: 1 });
    expect(() => dernier<Props<'Choisir'>>(vus.choisir).onBasculer(JUSTE_UNE)).not.toThrow();
  });
});

describe('contrôle des écrans rendus', () => {
  const BANNIS = [/\bfaux\b/i, /illusion/i, /irrationnel/i, /excus/i, /chass(?:ez|er)/i, /n['’]y pensez plus/i, /oubli(?:ez|er)/i, /rechut/i, /[ée]chec/i, /%/, /m['’]apporte/i, /avantages?/i, /inconvénients?/i];

  it('aucun écran rendu (toutes les pensées cochées, toutes les étapes, tous les objectifs) ne contient un mot banni', () => {
    let p = PENSEES_VIDES;
    for (const pensee of PENSEES) p = changerReponse(basculerPensee(p, pensee.id), pensee.id, reponsesProposees(pensee.id, 'diminue')[0].texte);
    ecrirePensees(ajouterPenseeLibre(p, 'Mes mains'));
    const etapes: Etape[] = [{ nom: 'choisir' }, { nom: 'recap' }];
    for (let rang = 1; rang <= 10; rang++) etapes.push({ nom: 'repondre', rang });
    let vues = 0;
    for (const objectif of [null, 'reflexion', 'prepare', 'diminue', 'arrete'] as const) {
      for (const etape of etapes) {
        const t = lu(rendre(etape, { objectif }));
        vues++;
        for (const motif of BANNIS) expect(motif.test(t), `${etape.nom} ${objectif} : ${motif}`).toBe(false);
      }
      const l = lu(rendre(undefined, { mode: 'lecture', objectif }));
      for (const motif of BANNIS) expect(motif.test(l), `lecture ${objectif} : ${motif}`).toBe(false);
    }
    expect(vues).toBe(60);
  });
});
