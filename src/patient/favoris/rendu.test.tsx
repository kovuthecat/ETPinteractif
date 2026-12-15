/**
 * Le câblage des favoris dans `PatientSituations` (P12/S10) : ouvrir un favori passe par le même
 * chemin que « Pour vous » — le rappel que `PatientApp` passe, et qui GARDE le mode envie — jamais par
 * un chemin qui repart de zéro (sinon, en pleine envie, la mesure de fin d'envie serait perdue,
 * `retourFinEnvie`, `navigation.ts`). Le rendu en chaîne ne clique pas : `BlocFavoris` est enveloppé
 * d'un espion qui garde ses props, puis rend l'original.
 */
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { ouvrirSousEcran, retourFinEnvie, type Nav } from '../navigation';
import PatientSituations from '../situations/PatientSituations';
import { effacerDonneesPatient } from '../lib/storage';
import { BlocFavoris, EtoileFavori } from './AffichageFavoris';
import { CLE_FAVORIS } from './favoris';

type PropsBloc = Parameters<typeof BlocFavoris>[0];
const vus: PropsBloc[] = [];

vi.mock('./AffichageFavoris', async (importOriginal) => {
  const original = await importOriginal<typeof import('./AffichageFavoris')>();
  return {
    ...original,
    BlocFavoris: (props: PropsBloc) => {
      vus.push(props);
      return original.BlocFavoris(props);
    },
  };
});

const PLACE_NETTE = OUTILS.find((o) => o.interactif === 'place-nette')!;
const VAGUE = OUTILS.find((o) => o.interactif === 'vague4d')!;

beforeEach(() => {
  vus.length = 0;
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
  localStorage.setItem(CLE_FAVORIS, JSON.stringify([PLACE_NETTE.id, VAGUE.id]));
});
afterEach(() => {
  effacerDonneesPatient();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function rendre(envie: boolean) {
  const rappels = {
    onBack: vi.fn(),
    onNavigate: vi.fn(),
    onOpenSituation: vi.fn(),
    onOpenOutil: vi.fn(),
    onCloseOutil: vi.fn(),
    onOtherSituation: vi.fn(),
    onOpenMotivations: vi.fn(),
    onFinEnvie: vi.fn(),
  };
  renderToStaticMarkup(createElement(PatientSituations, { ...rappels, situation: null, outil: null, envie }));
  return rappels;
}

describe('ouvrir un favori hors envie', () => {
  it('appelle le rappel d\'ouverture d\'un outil — celui de « Pour vous » — avec l\'identifiant, et rien d\'autre', () => {
    const rappels = rendre(false);
    expect(vus).toHaveLength(1);
    expect(vus[0].outils.map((o) => o.id)).toEqual([PLACE_NETTE.id, VAGUE.id]);
    vus[0].onOuvrir(VAGUE.id);
    expect(rappels.onOpenOutil).toHaveBeenCalledTimes(1);
    expect(rappels.onOpenOutil).toHaveBeenCalledWith(VAGUE.id);
    for (const autre of ['onBack', 'onNavigate', 'onOpenSituation', 'onCloseOutil', 'onOtherSituation', 'onFinEnvie'] as const) {
      expect(rappels[autre], autre).not.toHaveBeenCalled();
    }
  });
});

describe('en mode envie (P16/S7)', () => {
  it('la racine (les sept phrases) ne montre pas le bloc : les favoris sont les pastilles de « Autre chose ? », sur l\'exercice', () => {
    rendre(true);
    expect(vus).toHaveLength(0);
  });
});

describe('le chemin d\'ouverture garde le mode envie (navigation)', () => {
  it('depuis la racine en mode envie, l\'outil s\'empile dans l\'envie : la fin d\'envie sait où revenir', () => {
    const racine: Nav = { espace: 'outils', envie: true, idx: 2 };
    const ouvert = ouvrirSousEcran(racine, { outil: VAGUE.id });
    expect(ouvert.envie).toBe(true);
    expect(ouvert.outil).toBe(VAGUE.id);
    expect(retourFinEnvie(ouvert)).toBeGreaterThan(0);
    // « Retour » (back(1), `onCloseOutil`) ramène à la racine de Mes outils, toujours en mode envie.
    expect(retourFinEnvie({ ...racine })).toBe(1);
  });
});

describe('composants sans état', () => {
  /** Le premier élément de l'arbre qui porte `aria-pressed`, ses props. */
  function etoile(el: ReactElement): Record<string, unknown> {
    const rendu = (el.type as (p: unknown) => ReactElement)(el.props);
    return rendu.props as Record<string, unknown>;
  }

  it('l\'étoile est un bouton à bascule : `aria-pressed`, libellé selon l\'état avec le nom, un appui appelle le rappel', () => {
    const onBasculer = vi.fn();
    const vide = etoile(createElement(EtoileFavori, { titre: 'Faire place nette', favori: false, onBasculer }));
    expect(vide['aria-pressed']).toBe(false);
    expect(vide['aria-label']).toBe('Ajouter aux favoris : Faire place nette');
    const pleine = etoile(createElement(EtoileFavori, { titre: 'Faire place nette', favori: true, onBasculer }));
    expect(pleine['aria-pressed']).toBe(true);
    expect(pleine['aria-label']).toBe('Retirer des favoris : Faire place nette');
    (pleine.onClick as () => void)();
    expect(onBasculer).toHaveBeenCalledTimes(1);
  });

  it('le bloc : « Retirer » d\'une ligne appelle onRetirer avec l\'outil ; sans outil, il ne rend rien', () => {
    expect(BlocFavoris({ outils: [], onOuvrir: vi.fn(), onRetirer: vi.fn() })).toBeNull();
    const onRetirer = vi.fn();
    const bloc = BlocFavoris({ outils: [PLACE_NETTE], onOuvrir: vi.fn(), onRetirer }) as ReactElement<{ children: ReactElement[] }>;
    const liste = bloc.props.children[1] as ReactElement<{ children: ReactElement[] }>;
    const ligne = liste.props.children[0] as ReactElement<{ children: ReactElement[] }>;
    const etoileElement = ligne.props.children[1] as ReactElement<{ onBasculer: () => void; favori: boolean }>;
    expect(etoileElement.props.favori).toBe(true);
    etoileElement.props.onBasculer();
    expect(onRetirer).toHaveBeenCalledWith(PLACE_NETTE);
  });
});
