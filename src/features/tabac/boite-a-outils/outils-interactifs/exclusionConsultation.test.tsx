/**
 * La consultation écarte un outil réservé à l'app patient (P13/S3).
 *
 * Aucun outil de `OUTILS` n'est réservé avant S6 : le test ajoute donc un outil factice
 * (`reserveApp`, transverse) à `OUTILS` par un remplacement PARTIEL du module — `outilsDeConsultation`
 * reste l'original. Il prouve que la boîte à outils et le livret appellent le filtre, pas seulement
 * que la fonction marche. S6 le prouve ensuite sur l'outil réel (« Jouer », plus bas).
 */
import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { OUTILS, outilsDeConsultation, type Outil } from '../../../../content/tabac/outils';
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

/**
 * Sur l'outil réel (P13/S6) : « Jouer » est dans `OUTILS` (le module remplacé ci-dessus en garde
 * l'original), et la consultation ne le montre nulle part. Titre, accroche et consigne sont lus
 * dans `OUTILS`, jamais écrits ici.
 */
describe('la consultation ne montre pas « Jouer », l’outil réel réservé à l’app', () => {
  const JOUER = OUTILS.find((o) => o.id === 'outil-jouer')!;
  /** Le titre comme texte d'un élément (« Jouer » seul, pas un mot dans une phrase). */
  const titreEnElement = () => new RegExp(`>\\s*${JOUER.titre}\\s*<`);

  it('l’outil réel existe, réservé à l’app', () => {
    expect(JOUER).toBeDefined();
    expect(JOUER.reserveApp).toBe(true);
  });

  it.each([
    ['sans situation', undefined],
    ['avec une situation cochée', { situations: ['craving'] }],
    ['avec plusieurs situations cochées', { situations: ['stress', 'ennui'] }],
  ])('boîte à outils %s : ni son titre, ni son accroche, ni son id', (_cas, context) => {
    const html = boite(context);
    expect(html).toContain('Laisser passer la vague'); // un transverse partagé, lui, est là
    expect(html).not.toMatch(titreEnElement());
    expect(html).not.toContain(JOUER.accroche.replace(/'/g, '&#x27;'));
    expect(html).not.toContain(JOUER.accroche);
    expect(html).not.toContain(JOUER.id);
  });

  it('livret : « Jouer » gardé dans les outils de la fiche n’affiche rien', () => {
    function LivretAvecJouer() {
      const { state } = useSelection();
      const sections = buildLivretSections({ ...state, outilsFiche: [JOUER.id, ID_PARTAGE] });
      return createElement('div', null, ...sections.map((s) => createElement('section', { key: s.id }, s.body)));
    }
    const html = sousProvider(<LivretAvecJouer />);
    expect(html).toContain('Laisser passer la vague');
    expect(html).not.toMatch(titreEnElement());
    expect(html).not.toContain(JOUER.consigneFiche.replace(/'/g, '&#x27;'));
    expect(html).not.toContain(JOUER.consigneFiche);
  });

  it('la liste que lit la consultation (boîte, fiche imprimée, livret) ne contient pas « Jouer »', () => {
    expect(outilsDeConsultation(OUTILS).map((o) => o.id)).not.toContain(JOUER.id);
  });

  it('le contrôle du titre tient : il trouve bien « Jouer » quand l’outil est rendu', () => {
    // Contre-épreuve : la même recherche attrape le titre dans un rendu qui le contient.
    expect(`<h2 class="x">${JOUER.titre}</h2>`).toMatch(titreEnElement());
  });
});

/**
 * Sur le second outil réel (P15/S8) : « Regarder », réservé à l'app comme « Jouer ». Même preuve,
 * titre, accroche et consigne lus dans `OUTILS`, jamais écrits ici.
 */
describe('la consultation ne montre pas « Regarder », le second outil réel réservé à l’app', () => {
  const REGARDER = OUTILS.find((o) => o.id === 'outil-regarder')!;
  /** Le titre comme texte d'un élément (« Regarder » seul, pas un mot dans une phrase). */
  const titreEnElement = () => new RegExp(`>\\s*${REGARDER.titre}\\s*<`);

  it('l’outil réel existe, réservé à l’app', () => {
    expect(REGARDER).toBeDefined();
    expect(REGARDER.reserveApp).toBe(true);
  });

  it.each([
    ['sans situation', undefined],
    ['avec une situation cochée', { situations: ['craving'] }],
    ['avec plusieurs situations cochées', { situations: ['stress', 'ennui'] }],
  ])('boîte à outils %s : ni son titre, ni son accroche, ni son id', (_cas, context) => {
    const html = boite(context);
    expect(html).toContain('Laisser passer la vague'); // un transverse partagé, lui, est là
    expect(html).not.toMatch(titreEnElement());
    expect(html).not.toContain(REGARDER.accroche.replace(/'/g, '&#x27;'));
    expect(html).not.toContain(REGARDER.accroche);
    expect(html).not.toContain(REGARDER.id);
  });

  it('livret : « Regarder » gardé dans les outils de la fiche n’affiche rien', () => {
    function LivretAvecRegarder() {
      const { state } = useSelection();
      const sections = buildLivretSections({ ...state, outilsFiche: [REGARDER.id, ID_PARTAGE] });
      return createElement('div', null, ...sections.map((s) => createElement('section', { key: s.id }, s.body)));
    }
    const html = sousProvider(<LivretAvecRegarder />);
    expect(html).toContain('Laisser passer la vague');
    expect(html).not.toMatch(titreEnElement());
    expect(html).not.toContain(REGARDER.consigneFiche.replace(/'/g, '&#x27;'));
    expect(html).not.toContain(REGARDER.consigneFiche);
  });

  it('la liste que lit la consultation (boîte, fiche imprimée, livret) ne contient pas « Regarder »', () => {
    expect(outilsDeConsultation(OUTILS).map((o) => o.id)).not.toContain(REGARDER.id);
  });

  it('le contrôle du titre tient : il trouve bien « Regarder » quand l’outil est rendu', () => {
    expect(`<h2 class="x">${REGARDER.titre}</h2>`).toMatch(titreEnElement());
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
