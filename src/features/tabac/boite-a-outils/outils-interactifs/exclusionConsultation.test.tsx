/**
 * La consultation écarte un outil réservé à l'app patient (P13/S3).
 *
 * Aucun outil de `OUTILS` n'est réservé avant S6 : le test ajoute donc un outil factice
 * (`reserveApp`, transverse) à `OUTILS` par un remplacement PARTIEL du module — `outilsDeConsultation`
 * reste l'original. Il prouve que la boîte à outils et le livret appellent le filtre, pas seulement
 * que la fonction marche. S6 le prouve ensuite sur l'outil réel.
 */
import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type { Outil } from '../../../../content/tabac/outils';
import { SelectionProvider, SelectionScope, useSelection } from '../../../../state/SelectionContext';
import BoiteAOutilsModule from '../BoiteAOutilsModule';
import { buildLivretSections } from '../../plan-arret/livretSections';
import sourceBoite from '../BoiteAOutilsModule.tsx?raw';
import sourceLivret from '../../plan-arret/livretSections.tsx?raw';

const ID_RESERVE = 'outil-factice-reserve-app';
const TITRE_RESERVE = 'Titre factice réservé à l’app XYZ';
const ID_PARTAGE = 'outil-vague-4d';

vi.mock('../../../../content/tabac/outils', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../../../content/tabac/outils')>();
  const factice: Outil = {
    id: 'outil-factice-reserve-app',
    titre: 'Titre factice réservé à l’app XYZ',
    accroche: 'Accroche factice réservée',
    situations: [],
    transverse: true,
    principe: 'principe factice',
    proposition: 'proposition factice',
    preuve: 'experts',
    consigneFiche: 'Consigne factice réservée',
    reserveApp: true,
  };
  // `OUTILS` est un tableau exporté : on en rend un nouveau, `outilsDeConsultation` reste l'original.
  return { ...original, OUTILS: [...original.OUTILS, factice] };
});

function sousProvider(enfant: ReactNode): string {
  return renderToStaticMarkup(
    <SelectionProvider>
      <SelectionScope themeId="tabac">{enfant}</SelectionScope>
    </SelectionProvider>,
  );
}

function boite(context?: unknown): string {
  return sousProvider(<BoiteAOutilsModule onNavigate={() => {}} context={context} />);
}

/** Les sections du livret, montées avec les deux ids dans « Dans ma fiche ». */
function LivretAvecFiche() {
  const { state } = useSelection();
  const sections = buildLivretSections({ ...state, outilsFiche: [ID_RESERVE, ID_PARTAGE] });
  return createElement('div', null, ...sections.map((s) => createElement('section', { key: s.id }, s.body)));
}

describe('la consultation écarte un outil réservé à l’app', () => {
  it('boîte à outils sans situation : l’outil partagé est là, le réservé non', () => {
    const html = boite();
    expect(html).toContain('Laisser passer la vague');
    expect(html).not.toContain(TITRE_RESERVE);
    expect(html).not.toContain(ID_RESERVE);
  });

  it('boîte à outils avec une situation : le transverse partagé est là, le réservé non', () => {
    const html = boite({ situations: ['stress'] });
    expect(html).toContain('Laisser passer la vague');
    expect(html).not.toContain(TITRE_RESERVE);
    expect(html).not.toContain(ID_RESERVE);
  });

  it('livret : l’id réservé gardé dans les outils de la fiche n’affiche rien', () => {
    const html = sousProvider(<LivretAvecFiche />);
    expect(html).toContain('Laisser passer la vague'); // l'outil partagé de la même fiche est repris
    expect(html).not.toContain(TITRE_RESERVE);
    expect(html).not.toContain('Consigne factice réservée');
  });
});

describe('garde-fou de source : aucun lecteur de consultation n’utilise OUTILS sans le filtre', () => {
  /** Sans commentaires, sans lignes d'import, sans l'appel au filtre : il ne doit rester aucun `OUTILS`. */
  function usagesNus(source: string): string[] {
    const sansCommentaires = source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    const sansImport = sansCommentaires.replace(/^import[\s\S]*?;\s*$/gm, '');
    const sansFiltre = sansImport.replace(/outilsDeConsultation\(\s*OUTILS\s*\)/g, '');
    return sansFiltre.split('\n').filter((ligne) => /\bOUTILS\b/.test(ligne));
  }

  it.each([
    ['BoiteAOutilsModule.tsx', sourceBoite],
    ['livretSections.tsx', sourceLivret],
  ])('%s', (_nom, source) => {
    expect(source).toMatch(/outilsDeConsultation\(\s*OUTILS\s*\)/); // le filtre est bien appelé
    expect(usagesNus(source)).toEqual([]);
  });
});
