import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MonParcours from '../espaces/MonParcours';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { lireCigsParPaquet, lirePrixPaquet } from './Economies';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from './objectif';

/**
 * Rendus statiques de Mon parcours selon l'objectif (P7/S9) : le magasin et le carnet sont
 * simulés, la date du jour est fixée au 11 décembre 2026. Ce que N1 regarde au navigateur, vérifié
 * ici sur le HTML produit (frise, chiffres, invitation, absence de la frise hors « j'ai arrêté »).
 */

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

function etat(patch: Partial<EtatObjectif>): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

function simulerStockage(objectif: EtatObjectif | null, carnet: unknown[] = []) {
  const m = new Map<string, string>([[CLE_CARNET, JSON.stringify(carnet)]]);
  if (objectif) m.set(CLE_OBJECTIF, JSON.stringify(objectif));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
}

function rendu(): string {
  return renderToStaticMarkup(
    createElement(MonParcours, {
      onOuvrirDonnees: rien,
      onOuvrirProfil: rien,
      onOuvrirMonObjectif: rien,
      onOuvrirOutil: rien,
      onOuvrirComprendre: rien,
    }),
  );
}

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/[\s  ]+/g, ' ');
}

const compter = (html: string, motif: string) => html.split(motif).length - 1;

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
}

describe("Mon parcours, « j'ai arrêté » (T1)", () => {
  const arrete = (dateArret: string, patch: Partial<EtatObjectif> = {}) =>
    etat({ objectif: 'arrete', choisiLe: dateArret, dateArret, ...patch });

  it('13 jours : la durée, la frise (cinq jalons atteints, le prochain, quatre à venir), au-dessus du carnet', () => {
    aujourdhui();
    simulerStockage(arrete('2026-11-28'));
    const html = rendu();
    const t = texte(html);
    expect(t).toContain('13 jours depuis mon arrêt, le 28 novembre');
    expect(t).toContain('Ces repères décrivent ce qui se passe quand on ne fume plus.');
    expect(compter(html, 'data-etat="atteint"')).toBe(5);
    expect(compter(html, 'data-etat="prochain"')).toBe(1);
    expect(compter(html, 'data-etat="avenir"')).toBe(4);
    expect(t.indexOf('13 jours')).toBeLessThan(t.indexOf('Mon carnet de suivi'));
    expect(t.indexOf('Mes repères')).toBeLessThan(t.indexOf('Mon carnet de suivi'));
  });

  it("anti-raccourci, trois dates : aujourd'hui (rien d'atteint), 13 jours, 2 ans", () => {
    aujourdhui();
    const atteints = (dateArret: string) => {
      simulerStockage(arrete(dateArret));
      return compter(rendu(), 'data-etat="atteint"');
    };
    expect(atteints('2026-12-11')).toBe(0);
    expect(atteints('2026-11-28')).toBe(5);
    expect(atteints('2024-12-11')).toBe(8);
    simulerStockage(arrete('2026-12-11'));
    expect(texte(rendu())).toContain("Mon arrêt : aujourd'hui");
  });

  it('une cigarette notée au carnet ne change ni la durée ni la frise', () => {
    aujourdhui();
    simulerStockage(arrete('2026-11-28'));
    const sans = rendu();
    simulerStockage(arrete('2026-11-28'), [
      { id: 'a', dateHeure: '2026-12-10T18:30', contexte: 'Soirée', ressenti: '' },
      { id: 'b', dateHeure: '2026-12-11T08:00', contexte: '', ressenti: '' },
    ]);
    const avec = rendu();
    expect(texte(avec)).toContain('13 jours depuis mon arrêt, le 28 novembre');
    expect(compter(avec, 'data-etat="atteint"')).toBe(compter(sans, 'data-etat="atteint"'));
    const frise = (h: string) => h.slice(h.indexOf('Mes repères'), h.indexOf('</ol>'));
    expect(frise(avec)).toBe(frise(sans));
  });

  it("sans chiffres : l'invitation à les donner, jamais un montant ni les valeurs de la tirelire", () => {
    aujourdhui();
    simulerStockage(arrete('2026-11-28'));
    const t = texte(rendu());
    expect(t).toContain("Pour calculer l'argent que vous ne dépensez plus");
    expect(t).toContain('Donner mes chiffres');
    expect(t).not.toContain('€ non dépensés');
    expect(t).not.toMatch(/\d+ € /);
  });

  it('avec ses chiffres : « 156 € non dépensés » (13 jours × 20 par jour × 12 € ÷ 20)', () => {
    aujourdhui();
    simulerStockage(arrete('2026-11-28', { cigsParJourAvant: 20, prixPaquet: 12, cigsParPaquet: 20 }));
    const t = texte(rendu());
    expect(t).toContain('156 € non dépensés');
    expect(t).not.toContain('Donner mes chiffres');
  });
});

describe('sans objectif', () => {
  it('ni frise, ni chiffres, ni euros : la vague 1 plus le lien', () => {
    aujourdhui();
    simulerStockage(null);
    const html = rendu();
    const t = texte(html);
    expect(t).toContain('Choisir mon objectif');
    expect(html).not.toContain('data-etat=');
    expect(t).not.toContain('Ces repères décrivent');
    expect(t).not.toContain('€');
  });
});

describe('saisie des chiffres des économies', () => {
  it('prix du paquet : virgule ou point, deux décimales au plus, strictement positif, 200 € au plus', () => {
    expect(lirePrixPaquet('12,50')).toBe(12.5);
    expect(lirePrixPaquet(' 12.5 ')).toBe(12.5);
    expect(lirePrixPaquet('11')).toBe(11);
    for (const faux of ['', '0', '0,00', '-3', '12,505', 'douze', '250']) expect(lirePrixPaquet(faux)).toBeUndefined();
  });

  it('cigarettes par paquet : un entier de 1 à 200', () => {
    expect(lireCigsParPaquet('20')).toBe(20);
    expect(lireCigsParPaquet('45')).toBe(45);
    for (const faux of ['', '0', '2,5', '300']) expect(lireCigsParPaquet(faux)).toBeUndefined();
  });
});
