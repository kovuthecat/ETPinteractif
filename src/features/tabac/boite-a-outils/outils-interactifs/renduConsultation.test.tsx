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
import OutilChecklist from './OutilChecklist';
import Tirelire from './Tirelire';
import PlansSiAlors, { MOMENTS_APP } from './PlansSiAlors';
import {
  CHECKLISTS,
  PIOCHER_UNE_IDEE,
  TEXTES_RENOMMES,
  candidatsPioche,
  piocherIdee,
  relireLigne,
} from './data/checklists';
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

// ---------------------------------------------------------------------------------------
// P18/S6 · T2 — listes à cocher et SI…ALORS, dans la forme de l'app seulement
// ---------------------------------------------------------------------------------------

function rendreAvec(Composant: typeof OutilChecklist | typeof PlansSiAlors, cle: NonNullable<Outil['interactif']>, formeApp: boolean, saved: string[] = [], plus: Record<string, unknown> = {}): string {
  const outil = OUTILS.find((o) => o.interactif === cle)!;
  const store = { get: () => saved, setList: () => {} };
  return renderToStaticMarkup(createElement(Composant as never, { outil, store, onClose: rienFaire, formeApp, ...plus }));
}

describe('liste anti-ennui dans l\'app (P18/S6, planche 9)', () => {
  const ANCIEN = "Sortir prendre l'air 5 minutes";
  const NOUVEAU = 'Faire quelques pas là où je ne fumais pas';

  it('l\'ancien texte mémorisé est relu comme le nouveau : coché, sans ligne libre en double', () => {
    // Une valeur stockée avant le renommage (et pas un état vide, qui passerait sans la table).
    const html = rendreAvec(OutilChecklist, 'anti-ennui', true, [ANCIEN, "Appeler quelqu'un"]);
    expect(html).toContain(`<input type="checkbox" checked=""/><span>${NOUVEAU}</span>`);
    expect(html).not.toContain(ANCIEN);
    expect(html).not.toContain('(mon idée)');
    // Deux idées choisies, pas trois : l'ancien texte n'est pas compté en plus comme une ligne libre.
    expect(texteDe(html)).toContain('2 / 10 choisis');
  });

  it('sans la table, le même rendu aurait donné une ligne libre en double (la table est bien ce qui sauve la coche)', () => {
    expect(TEXTES_RENOMMES[ANCIEN]).toBe(NOUVEAU);
    expect(relireLigne(ANCIEN)).toBe(NOUVEAU);
    expect(relireLigne("Appeler quelqu'un")).toBe("Appeler quelqu'un");
    // Le rituel d'une ligne « rituel → idée » est relu de même ; le reste de la ligne est gardé.
    expect(relireLigne(`${ANCIEN} → autre chose`)).toBe(`${NOUVEAU} → autre chose`);
    expect(relireLigne('Café → Un thé')).toBe('Café → Un thé');
    // Ce qui est déjà au nouveau texte reste tel quel.
    const html = rendreAvec(OutilChecklist, 'anti-ennui', true, [NOUVEAU]);
    expect(html).toContain(`<input type="checkbox" checked=""/><span>${NOUVEAU}</span>`);
    expect(texteDe(html)).toContain('1 / 10 choisis');
  });

  it('l\'app propose le nouveau texte, la consultation garde l\'ancien', () => {
    expect(texteDe(rendreAvec(OutilChecklist, 'anti-ennui', true))).toContain(NOUVEAU);
    expect(texteDe(rendreAvec(OutilChecklist, 'anti-ennui', true))).not.toContain(ANCIEN);
    expect(texteDe(rendreAvec(OutilChecklist, 'anti-ennui', false))).toContain(ANCIEN);
    expect(texteDe(rendreAvec(OutilChecklist, 'anti-ennui', false))).not.toContain(NOUVEAU);
    expect(CHECKLISTS['anti-ennui'].itemsApp).toHaveLength(CHECKLISTS['anti-ennui'].items!.length);
  });

  it('« Piocher une idée » : le bouton est dans l\'app seulement', () => {
    expect(texteDe(rendreAvec(OutilChecklist, 'anti-ennui', true))).toContain(PIOCHER_UNE_IDEE);
    expect(PIOCHER_UNE_IDEE).toBe('Piocher une idée');
    expect(texteDe(rendreAvec(OutilChecklist, 'anti-ennui', false))).not.toContain(PIOCHER_UNE_IDEE);
    expect(texteDe(rendreAvec(OutilChecklist, 'mains-bouche', true))).not.toContain(PIOCHER_UNE_IDEE);
  });

  it('piocher tire une idée de la liste : parmi les cochées, ou toutes si rien n\'est coché', () => {
    const toutes = CHECKLISTS['anti-ennui'].itemsApp!;
    // Rien de coché : toutes les idées sont candidates, et l'idée tirée est l'une d'elles.
    const candidats = candidatsPioche(toutes, new Set(), []);
    expect(candidats).toEqual(toutes);
    for (const alea of [0, 0.5, 0.999999]) expect(toutes).toContain(piocherIdee(candidats, null, () => alea));
    // Des idées cochées (et un ajout perso) : seulement celles-là.
    const cochees = new Set([toutes[1], toutes[4]]);
    const choisies = candidatsPioche(toutes, cochees, ['Ma liste de courses']);
    expect(choisies).toEqual([toutes[1], toutes[4], 'Ma liste de courses']);
    for (const alea of [0, 0.4, 0.99]) expect(choisies).toContain(piocherIdee(choisies, null, () => alea));
    // Jamais deux fois de suite la même, quand il y a le choix.
    for (const alea of [0, 0.3, 0.6, 0.99]) expect(piocherIdee(choisies, toutes[1], () => alea)).not.toBe(toutes[1]);
    // Une seule candidate : elle revient ; aucune : rien.
    expect(piocherIdee(['seule'], 'seule', () => 0.5)).toBe('seule');
    expect(piocherIdee([], null)).toBeNull();
  });
});

describe('« Casser la routine » dans l\'app (P18/S6, planche 9)', () => {
  it('l\'app a « En voiture » et « Sur mon téléphone », avec leurs idées', () => {
    const t = texteDe(rendreAvec(OutilChecklist, 'routine', true));
    expect(t).toContain('En voiture');
    expect(t).toContain('Une musique ou un podcast dès que je démarre');
    expect(t).toContain('Sur mon téléphone');
    expect(t).toContain('Poser le téléphone dans une autre pièce quelques minutes');
    // Les trois rituels d'avant y sont toujours.
    for (const rituel of ['Café', 'Fin de repas', 'Pause']) expect(t).toContain(rituel);
  });

  it('un rituel nouveau écrit dans l\'app est relu comme sa ligne, sans ligne libre en double', () => {
    const html = rendreAvec(OutilChecklist, 'routine', true, ['En voiture → Une radio']);
    expect(html).toContain('>Une radio</textarea>');
    expect(html).not.toContain('(mon idée)');
  });

  it('la consultation garde ses trois rituels', () => {
    const t = texteDe(rendreAvec(OutilChecklist, 'routine', false));
    expect(t).not.toContain('En voiture');
    expect(t).not.toContain('Sur mon téléphone');
  });
});

describe('SI…ALORS dans l\'app (P18/S6, planche 9)', () => {
  const SITUATION_CLINIQUE = {
    id: 'craving',
    label: 'Envie irrépressible',
    themeId: 'tabac',
  } as unknown as (typeof SITUATIONS)[number];

  it('le SI propose des moments concrets, jamais le nom d\'une situation clinique pré-rempli', () => {
    const html = rendreAvec(PlansSiAlors, 'si-alors', true, [], { contexte: { situationsActives: [SITUATION_CLINIQUE] } });
    const t = texteDe(html);
    for (const moment of MOMENTS_APP) expect(t).toContain(moment);
    expect(MOMENTS_APP.length).toBeGreaterThanOrEqual(5);
    expect(t).toContain("je bois de l'alcool"); // P23/S6
    expect(t).not.toContain('Envie irrépressible');
    expect(html).not.toContain('aria-checked="true"');
    expect(html).toContain('aria-label="Choisir un moment"');
  });

  it('la consultation garde le nom de la situation cochée', () => {
    const html = rendreAvec(PlansSiAlors, 'si-alors', false, [], { contexte: { situationsActives: [SITUATION_CLINIQUE] } });
    expect(texteDe(html)).toContain('Envie irrépressible');
    expect(html).not.toContain('Choisir un moment');
  });
});

describe('Tirelire dans l\'app (P18/S6, planche 9) : la somme déjà gardée depuis l\'arrêt', () => {
  const DEPART = { cigsParJour: 10, prixPaquet: 12, cigsParPaquet: 20 };
  const rendreTirelire = (formeApp: boolean, valeursDepart: Record<string, unknown>, aujourdhui?: string) =>
    texteDe(rendreAvec(Tirelire as never, 'tirelire', formeApp, [], { valeursDepart, aujourdhui })).replace(/[\u202f\u00a0]/g, ' ');

  it('« Depuis le 2 décembre : environ 96 € de côté. » pour qui a arrêté ce jour-là', () => {
    const t = rendreTirelire(true, { ...DEPART, depuisLe: '2026-12-02' }, '2026-12-18');
    expect(t).toContain('Depuis le 2 décembre : environ 96 € de côté.');
    expect(t).not.toContain('Si vous arrêtiez');
  });

  it('la phrase suit la date du jour injectée', () => {
    expect(rendreTirelire(true, { ...DEPART, depuisLe: '2026-12-02' }, '2026-12-19')).toContain('environ 102 € de côté');
  });

  it('date d\'arrêt à venir, du jour même ou absente : aucune somme passée', () => {
    for (const depuisLe of ['2026-12-25', '2026-12-18', undefined]) {
      const t = rendreTirelire(true, { ...DEPART, depuisLe }, '2026-12-18');
      expect(t, String(depuisLe)).not.toContain('Depuis le');
      expect(t).not.toContain('de côté');
    }
  });

  it('pour qui diminue, le calcul dit « si vous arrêtiez », sans somme passée', () => {
    const t = rendreTirelire(true, { ...DEPART, siArret: true }, '2026-12-18');
    expect(t).toContain('Si vous arrêtiez');
    expect(t).not.toContain('Depuis le');
    // Sans chiffres, pas de calcul à qualifier.
    expect(rendreTirelire(true, { siArret: true }, '2026-12-18')).not.toContain('Si vous arrêtiez');
  });

  it('la consultation n\'a ni la somme passée ni « si vous arrêtiez », même si on les demande', () => {
    const t = rendreTirelire(false, { ...DEPART, depuisLe: '2026-12-02', siArret: true }, '2026-12-18');
    expect(t).not.toContain('Depuis le');
    expect(t).not.toContain('Si vous arrêtiez');
  });
});
