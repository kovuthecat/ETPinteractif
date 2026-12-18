/**
 * Filet de la consultation (P11/S9, T1) : le rendu HTML de chaque outil interactif, tel que la
 * consultation le monte aujourd'hui, figé en instantané. Les composants d'outils sont partagés
 * avec l'app patient ; ce test échoue dès qu'un changement fait pour l'app change ce que la
 * consultation affiche.
 *
 * Règle : un instantané ne se régénère (`-u`) que pour un changement de texte validé, ou d'un
 * attribut `data-…` posé pour l'app, entrée par entrée, son diff relu et expliqué au bilan. Toute
 * autre différence est un échec à comprendre, pas à écraser.
 *
 * Props : celles de `BoiteAOutilsModule.tsx` (outil actif) — `outil`, le `store` de la
 * consultation (`useConsultationStore`, mémoire de session), `contexte` (situations cochées et
 * raisons de la séance), `onClose` — lues sous un `SelectionProvider`/`SelectionScope` comme
 * dans la consultation, séance vierge. `renderToStaticMarkup` : rendu en chaîne, sans navigateur
 * (structure et classes, pas les couleurs).
 *
 * `RespirationGuidee` se monte en portail (`createPortal(…, document.body)`) : le rendu serveur
 * ne connaît pas les portails. Le test remplace `createPortal` par « rendre l'enfant sur place »
 * et donne un `document.body` factice — le composant, lui, n'est pas touché.
 */
import type { ReactNode } from 'react';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { OUTILS, type Outil } from '../../../../content/tabac/outils';
import { SITUATIONS } from '../../../../content/tabac/situations';
import { SelectionProvider, SelectionScope, useSelection } from '../../../../state/SelectionContext';
import { OUTILS_INTERACTIFS } from './registry';
import type { OutilInteractifComponent } from './types';
import { useConsultationStore } from './useConsultationStore';
import MinuteurGuide from './MinuteurGuide';
import {
  GESTE_RELACHER,
  GESTE_SERRER,
  MINUTEURS,
  dureeGuide,
  etapeCourante,
  etapeGuidee,
  texteEtape,
} from './data/minuteurs';

vi.mock('react-dom', async (importOriginal) => {
  const original = await importOriginal<typeof import('react-dom')>();
  return { ...original, createPortal: (enfant: ReactNode) => enfant };
});

const documentAvant = (globalThis as { document?: unknown }).document;
beforeAll(() => {
  (globalThis as { document?: unknown }).document = { body: {} };
});
afterAll(() => {
  (globalThis as { document?: unknown }).document = documentAvant;
});

/** Montage de l'outil actif, recopié de `BoiteAOutilsModule.tsx` (branche `activeOutil`). */
function OutilEnConsultation({ outil, Composant }: { outil: Outil; Composant: OutilInteractifComponent }) {
  const { state } = useSelection();
  const consultationStore = useConsultationStore();
  return createElement(Composant, {
    outil,
    store: consultationStore,
    contexte: {
      situationsActives: SITUATIONS.filter((s) => state.situations.includes(s.id)),
      raisons: state.raisons,
    },
    onClose: () => {},
  });
}

function rendreEnConsultation(outil: Outil, Composant: OutilInteractifComponent): string {
  return renderToStaticMarkup(
    <SelectionProvider>
      <SelectionScope themeId="tabac">
        <OutilEnConsultation outil={outil} Composant={Composant} />
      </SelectionScope>
    </SelectionProvider>,
  );
}

const ENTREES = Object.entries(OUTILS_INTERACTIFS) as [NonNullable<Outil['interactif']>, OutilInteractifComponent][];

describe('rendu de chaque outil interactif en consultation (filet de P11)', () => {
  it('le registre a treize entrées, chacune portée par un outil de OUTILS', () => {
    expect(ENTREES).toHaveLength(13);
    for (const [cle] of ENTREES) {
      expect(OUTILS.filter((o) => o.interactif === cle), cle).toHaveLength(1);
    }
  });

  // Aucune entrée sautée : une entrée dont le rendu lève fait échouer son propre test.
  it.each(ENTREES.map(([cle, Composant]) => [cle, Composant] as const))('%s', (cle, Composant) => {
    const outil = OUTILS.find((o) => o.interactif === cle)!;
    const html = rendreEnConsultation(outil, Composant);
    // Un rendu vide ou réduit à un conteneur ne fige rien : au moins un bouton et du texte.
    expect(html).toMatch(/<button\b/);
    expect(html.replace(/<[^>]+>/g, '').trim().length).toBeGreaterThan(20);
    expect(html).toMatchSnapshot();
  });
});

// ---------------------------------------------------------------------------------------
// P18/S6 · T1 — l'intérieur de Surfer et de Bouger, dans la forme de l'app seulement
// (la consultation garde ses textes : l'instantané ci-dessus n'est pas régénéré).
// ---------------------------------------------------------------------------------------

const texteDe = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');

const rienFaire = () => {};
const magasinVide = { get: () => [] as string[], setList: () => {} };

function rendreMinuteur(cle: 'bouger' | 'surfer', plus: Record<string, unknown>): string {
  const outil = OUTILS.find((o) => o.interactif === cle)!;
  return renderToStaticMarkup(
    createElement(MinuteurGuide, { outil, store: magasinVide, onClose: rienFaire, ...plus }),
  );
}

describe('Surfer dans l\'app (P18/S6, planche 9) : la question n\'est pas reposée', () => {
  const QUESTION = "Qu'est-ce qui vient avec elle";

  it('aucune invite de la forme app ne contient la question déjà posée avant de commencer', () => {
    const etapes = MINUTEURS.surfer.etapesApp ?? [];
    expect(etapes.length).toBeGreaterThan(0);
    for (const e of etapes) {
      expect(e.texte).not.toContain(QUESTION);
      expect(e.texteSansMot ?? '').not.toContain(QUESTION);
    }
    // Le rendu de l'outil, de l'ouverture à la fin du déroulé : zéro fois la question dans l'outil.
    for (let sec = 0; sec <= MINUTEURS.surfer.dureeSec; sec += 10) {
      const e = etapeCourante(etapes, sec)!;
      expect(texteEtape(e, true, null)).not.toContain(QUESTION);
      expect(texteEtape(e, true, 'tension')).not.toContain(QUESTION);
    }
    expect(texteDe(rendreMinuteur('surfer', { formeApp: true }))).not.toContain(QUESTION);
  });

  it('à 30 s : « Gardez ce mot en tête… » avec le mot, « Gardez en tête ce qui accompagne l\'envie. » sans', () => {
    const etapes = MINUTEURS.surfer.etapesApp!;
    const a30 = etapeCourante(etapes, 30)!;
    expect(a30.aSec).toBe(30);
    expect(texteEtape(a30, true, 'tension')).toBe("Gardez ce mot en tête : c'est ce qui accompagne l'envie.");
    expect(texteEtape(a30, true, null)).toBe("Gardez en tête ce qui accompagne l'envie.");
    // Juste avant et juste après : les invites d'avant, inchangées.
    expect(etapeCourante(etapes, 29)!.texte).toContain('Je ressens une envie');
    expect(etapeCourante(etapes, 70)!.texte).toContain('Où la sentez-vous dans le corps');
  });

  it('la consultation garde ses invites d\'avant, question comprise', () => {
    const e = etapeCourante(MINUTEURS.surfer.etapes, 30)!;
    expect(texteEtape(e, false, null)).toContain(QUESTION);
    expect(texteEtape(e, false, 'tension')).toContain(QUESTION);
  });
});

describe('Bouger dans l\'app (P18/S6, planche 9) : « Je ne peux pas bouger » est un exercice guidé', () => {
  const bouger = OUTILS.find((o) => o.interactif === 'bouger')!;
  const guide = MINUTEURS.bouger.guide!;

  it('l\'écran de départ propose l\'exercice, et la phrase de repli n\'y est plus', () => {
    const t = texteDe(rendreMinuteur('bouger', { formeApp: true }));
    expect(t).toContain('Je ne peux pas bouger');
    expect(t).toContain('Démarrer · 10:00');
    expect(t).not.toContain('Si vous ne pouvez pas bouger');
    expect(t).not.toContain('serrez fort les poings');
    // Le principe de Bouger (et son « 20 à 30 minutes ») ne s\'affiche qu\'une fois.
    expect(t.split(bouger.principe).length - 1).toBe(1);
    expect(t).toContain('20 à 30 minutes');
  });

  it('lancé : « Serrez » d\'abord, le tour et les secondes comptés à l\'écran, le principe pas répété', () => {
    const t = texteDe(rendreMinuteur('bouger', { formeApp: true, departGuide: true }));
    expect(t).toContain(GESTE_SERRER);
    expect(t).toContain('Tour 1 sur 5');
    expect(t).toContain('10 s');
    expect(t).toContain('1:40');
    expect(t).not.toContain(bouger.principe);
    expect(t).not.toContain('Je ne peux pas bouger');
  });

  it('cinq tours de « Serrez » 10 s puis « Relâchez » 10 s, 100 secondes en tout', () => {
    expect(guide).toEqual({ tours: 5, serrerSec: 10, relacherSec: 10 });
    expect(dureeGuide(guide)).toBe(100);
    const vus: string[] = [];
    for (let sec = 0; sec < 100; sec++) {
      const e = etapeGuidee(guide, sec);
      const cle = `${e.tour}:${e.geste}`;
      if (vus[vus.length - 1] !== cle) vus.push(cle);
      expect(e.resteSec).toBeGreaterThan(0);
      expect(e.resteSec).toBeLessThanOrEqual(10);
    }
    expect(vus).toEqual([
      '1:serrer', '1:relacher', '2:serrer', '2:relacher', '3:serrer',
      '3:relacher', '4:serrer', '4:relacher', '5:serrer', '5:relacher',
    ]);
    expect(etapeGuidee(guide, 9)).toEqual({ tour: 1, geste: 'serrer', resteSec: 1 });
    expect(etapeGuidee(guide, 10)).toEqual({ tour: 1, geste: 'relacher', resteSec: 10 });
    expect(GESTE_RELACHER).toBe('Relâchez');
    // Hors bornes : on reste dans le dernier geste, jamais un sixième tour.
    expect(etapeGuidee(guide, 500).tour).toBe(5);
  });

  it('la consultation n\'a ni l\'exercice guidé ni son bouton, même si on le demande', () => {
    const html = rendreMinuteur('bouger', { departGuide: true });
    expect(html).not.toContain('Je ne peux pas bouger');
    expect(html).not.toContain(GESTE_SERRER);
    expect(html).not.toContain('data-outil');
  });
});
