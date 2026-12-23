/**
 * « J'ai repris » (P23/S11) : ce que le composant montre par ses deux entrées, et l'écriture partagée
 * (`choisirApresReprise`), sur un stockage simulé et relue du disque. Les gestes à l'écran — quatre choix,
 * abandon, focus, retour dans Mon parcours — sont joués dans l'app montée (`espaces/renduAujourdhui.test.tsx`).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { carteAMontrer, CLE_PREMIERS_PAS, rangerPremiersPas } from '../ouverture/etat';
import { lireObjectif, ecrireObjectif, OBJECTIF_VIDE, type EtatObjectif } from './objectif';
import { repriseDue } from './regles';
import Reprise from './Reprise';
import { J_AI_REPRIS, JE_CHOISIS_UNE_NOUVELLE_DATE, JE_CONTINUE_MON_ARRET, PHRASE_REPRISE_PROPOSEE, TITRE_CARTE } from './textes';
import { JE_DIMINUE_POUR_L_INSTANT, PAS_MAINTENANT } from './textesCartesSuivi';
import { choisirApresReprise } from './useObjectif';

const JOUR = '2026-12-15';
const ARRETE: EtatObjectif = {
  ...OBJECTIF_VIDE,
  journeesSansTabac: [],
  silences: {},
  objectif: 'arrete',
  choisiLe: '2026-12-03',
  dateArret: '2026-12-03',
};
const TROIS = ['2026-12-11', '2026-12-13', '2026-12-15'];

let stockage: Map<string, string>;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 15, 10, 0));
  stockage = new Map();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => stockage.get(k) ?? null,
    setItem: (k: string, v: string) => void stockage.set(k, v),
    removeItem: (k: string) => void stockage.delete(k),
    key: (i: number) => [...stockage.keys()][i] ?? null,
    get length() {
      return stockage.size;
    },
  };
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function rendu(entree: 'due' | 'main', etat: EtatObjectif = ARRETE): string {
  const ok = () => ({ ok: true });
  return renderToStaticMarkup(
    <Reprise entree={entree} etat={etat} jour={JOUR} fin={TROIS[0]} ecritureImpossible={false} modifier={ok} reprendre={ok} />,
  ).replace(/&#x27;/g, "'");
}

describe('Reprise — ce qui se montre', () => {
  it('la carte : le titre, la phrase, les quatre choix dans l’ordre, tous de même poids', () => {
    const html = rendu('due');
    expect(html).toContain(TITRE_CARTE);
    expect(html).toContain(PHRASE_REPRISE_PROPOSEE);
    const boutons = [...html.matchAll(/<button([^>]*)>([^<]*)<\/button>/g)];
    expect(boutons.map((m) => m[2])).toEqual([
      JE_CONTINUE_MON_ARRET,
      JE_CHOISIS_UNE_NOUVELLE_DATE,
      JE_DIMINUE_POUR_L_INSTANT,
      PAS_MAINTENANT,
    ]);
    expect(new Set(boutons.map((m) => m[1].match(/class="([^"]*)"/)![1]))).toEqual(new Set(['btn btn--ghost']));
  });

  it('le lien, replié : lui seul', () => {
    const html = rendu('main');
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain(`aria-expanded="false">${J_AI_REPRIS}</button>`);
  });

  it('hors de « j’ai arrêté » : rien, par les deux entrées', () => {
    for (const objectif of ['reflexion', 'prepare', 'diminue', null] as const) {
      expect(rendu('due', { ...ARRETE, objectif })).toBe('');
      expect(rendu('main', { ...ARRETE, objectif })).toBe('');
    }
  });
});

describe('choisirApresReprise — écrit, puis relu du disque', () => {
  it('garde l’arrêt, change d’objectif, propose les premiers pas du nouveau ; la question ne revient pas', () => {
    ecrireObjectif(ARRETE);
    expect(repriseDue(lireObjectif(), TROIS, JOUR)).toBe(true);
    expect(choisirApresReprise('diminue', TROIS[0], { cigsParJour: 6 })).toEqual({ ok: true });
    const relu = lireObjectif();
    expect(relu).toMatchObject({ objectif: 'diminue', arretPrecedent: { debut: '2026-12-03', fin: TROIS[0] } });
    expect(repriseDue(relu, TROIS, JOUR)).toBe(false);
    expect(carteAMontrer(JSON.parse(stockage.get(CLE_PREMIERS_PAS)!), 'diminue')).toBe(true);
  });

  it('validé deux fois : une seule tentative, et les premiers pas rangés ne reviennent pas', () => {
    ecrireObjectif(ARRETE);
    choisirApresReprise('diminue', TROIS[0], { cigsParJour: 6 });
    rangerPremiersPas('diminue');
    const avant = lireObjectif();
    choisirApresReprise('diminue', TROIS[2], { cigsParJour: 9 });
    expect(lireObjectif()).toEqual(avant);
    expect(carteAMontrer(JSON.parse(stockage.get(CLE_PREMIERS_PAS)!), 'diminue')).toBe(false);
  });
});
