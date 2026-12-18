/**
 * Rendus de Mon parcours et de « Mes victoires » (P7/S14), avec un stockage simulé et la date du
 * jour fixée au 11 décembre 2026 : ce que le N1 regarde au navigateur, vérifié sur le HTML produit.
 * (Le N1 au navigateur n'a pas pu être joué depuis la copie isolée : voir le bilan de S14.)
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MonParcours from '../espaces/MonParcours';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { CLE_PROGRESSION, etatVide, type EtatProgression } from './gestes';
import MesVictoires from './MesVictoires';

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

/** L'exemple de la maquette (planche 4-A) : 9 envies, 6 outils hors envie, 3 défis, 10 points du jour, 4 phrases. */
const EXEMPLE: EtatProgression = {
  ...etatVide(),
  enviesTraversees: 9,
  enviesAyantRapporte: 9,
  outils: { 'outil-surfer': 2, 'outil-respiration': 1, 'outil-plan-secours': 1, 'outil-phrase-refus': 1, 'outil-recompense': 1 },
  outilsHorsEnvie: 6,
  defisFaits: 3,
  pointsDuJour: 10,
  phrases: [
    { id: 'p1', texte: 'Ce qui m\'a aidé : marcher', date: '2026-12-01T09:00:00.000Z' },
    { id: 'p2', texte: 'Dans mon corps, une tension', date: '2026-12-05T09:00:00.000Z' },
    { id: 'p3', texte: 'La prochaine fois, je bois un verre d\'eau', date: '2026-12-08T09:00:00.000Z' },
    { id: 'p4', texte: 'Ce qui m\'a aidé : appeler', date: '2026-12-10T09:00:00.000Z' },
  ],
  phrasesEcrites: 4,
};

function objectif(patch: Partial<EtatObjectif>): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

function simulerStockage(prog: EtatProgression | null, obj: EtatObjectif | null = null, carnet: unknown[] = []) {
  const m = new Map<string, string>([[CLE_CARNET, JSON.stringify(carnet)]]);
  if (prog) m.set(CLE_PROGRESSION, JSON.stringify(prog));
  if (obj) m.set(CLE_OBJECTIF, JSON.stringify(obj));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return m;
}

/**
 * La racine de Mon parcours. Depuis P16/S4, niveau et points sont repliés par défaut : `deplie`
 * rend la ligne des points dépliée, comme après un toucher sur « Niveau n · afficher mes points ».
 */
function parcours(deplie = false): string {
  return renderToStaticMarkup(
    createElement(MonParcours, {
      onOuvrirMonObjectif: rien,
      onOuvrirOutil: rien,
      onOuvrirComprendre: rien,
      onOuvrirVictoires: rien,
      pointsDeplies: deplie,
    }),
  );
}

function victoires(): string {
  return renderToStaticMarkup(createElement(MesVictoires, { onBack: rien }));
}

/** Texte visible, apostrophes et espaces normalisées. */
function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[\s  ]+/g, ' ');
}

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
}

describe('T1 — niveau et envies traversées dans Mon parcours', () => {
  it("l'exemple de la maquette : Niveau 3, 86 points, prochain niveau à 175 points ; 9 envies traversées", () => {
    aujourdhui();
    simulerStockage(EXEMPLE, objectif({ objectif: 'arrete', choisiLe: '2026-11-28', dateArret: '2026-11-28' }));
    // Replié (P16/S4) : le niveau sur la ligne, ni points, ni seuil, ni réglage.
    const replie = texte(parcours());
    expect(replie).toContain('Niveau 3 · afficher mes points');
    expect(replie).not.toContain('86 points');
    expect(replie).not.toContain('Prochain niveau');
    expect(replie).not.toContain('Afficher mes points et niveaux');
    expect(replie).toContain('9 envies traversées');
    const t = texte(parcours(true));
    expect(t).toContain('Niveau 3');
    expect(t).toContain('86 points');
    expect(t).toContain('Prochain niveau à 175 points');
    expect(t).toContain('9 envies traversées');
    expect(t).toContain('Autant de fois où vous vous êtes entraîné(e) à laisser passer une envie.');
    expect(t).toContain("J'ai tenu face à une envie, sans l'app");
    expect(t).toContain('Afficher mes points et niveaux');
  });

  it('jauge : la part du chemin entre le niveau 3 (75) et le niveau 4 (175), soit 11 %', () => {
    aujourdhui();
    simulerStockage(EXEMPLE);
    expect(parcours()).not.toContain('role="progressbar"');
    const html = parcours(true);
    expect(html).toContain('aria-valuenow="86"');
    expect(html).toContain('aria-valuemin="75"');
    expect(html).toContain('aria-valuemax="175"');
    expect(html).toContain('width:11%');
  });

  it('une cigarette notée au carnet ne change aucun chiffre', () => {
    aujourdhui();
    const obj = objectif({ objectif: 'arrete', choisiLe: '2026-11-28', dateArret: '2026-11-28' });
    simulerStockage(EXEMPLE, obj, []);
    const avant = texte(parcours(true)).match(/Niveau \d+ \d+ points/)?.[0];
    simulerStockage(EXEMPLE, obj, [{ id: 'c1', dateHeure: '2026-12-11T09:30', contexte: '', ressenti: '' }]);
    const apres = texte(parcours(true));
    expect(avant).toBe('Niveau 3 86 points');
    expect(apres).toContain('Niveau 3 86 points');
    expect(apres).toContain('9 envies traversées');
  });

  it('points masqués : ni niveau ni points à l\'écran, le réglage reste ; réaffichés, les mêmes points', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, afficherPoints: false });
    const masque = texte(parcours());
    expect(masque).not.toContain('Niveau 3');
    expect(masque).not.toContain('86 points');
    expect(masque).toContain('Afficher mes points et niveaux');
    // Le compteur d'envies n'est pas un point : il reste.
    expect(masque).toContain('9 envies traversées');
    // Masqués, même la ligne dépliée ne montre ni niveau ni points (P16/S4).
    expect(texte(parcours(true))).toBe(masque);
    simulerStockage({ ...EXEMPLE, afficherPoints: true });
    expect(texte(parcours(true))).toContain('Niveau 3 86 points');
  });

  it('nouvel utilisateur (zéro geste) : ni niveau (P18/S2 : après le premier point), aucun « 0 envie », aucun « 0 victoire »', () => {
    aujourdhui();
    simulerStockage(null);
    const t = texte(parcours(true));
    expect(t).not.toContain('Niveau 1');
    expect(t).not.toContain('Prochain niveau');
    expect(t).not.toMatch(/\b0 envies?\b/);
    expect(t).not.toMatch(/\b0 victoires?\b/);
    // « Ce que j'ai fait » vide : la phrase d'attente et le bouton renommé, pas encore « Mes victoires ».
    expect(t).toContain('Vos victoires viendront ici : envies traversées, outils essayés, jours tenus.');
    expect(t).toContain("J'ai tenu face à une envie, sans l'app");
    expect(t).not.toContain('Mes victoires');
  });
});

describe('T2 — « Ce que j\'ai remarqué », somme mise de côté, « À propos »', () => {
  it('les phrases sous leur titre, la plus récente en tête, avec leur date ; chacune se modifie ou s\'efface', () => {
    aujourdhui();
    simulerStockage(EXEMPLE);
    const t = texte(parcours());
    expect(t).toContain("Ce que j'ai remarqué");
    const ordre = ["Ce qui m'a aidé : appeler", "La prochaine fois, je bois un verre d'eau", 'Dans mon corps, une tension', "Ce qui m'a aidé : marcher"].map(
      (p) => t.indexOf(p),
    );
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    expect(t).toContain('10 décembre 2026');
    expect(t.split('Modifier').length - 1).toBe(4);
    expect(t.split('Effacer').length - 1).toBe(4);
  });

  it('aucune phrase : rien ne s\'affiche (ni titre, ni liste vide)', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, phrases: [] });
    const t = texte(parcours(true));
    expect(t).not.toContain("Ce que j'ai remarqué");
    // La phrase effacée garde son point : 86 points avec 4 phrases écrites et aucune présente.
    expect(t).toContain('Niveau 3 86 points');
  });

  it('« À propos » : les numéros d\'aide, chacun en lien d\'appel', () => {
    simulerStockage(null);
    const html = parcours();
    for (const [tel, affichage] of [
      ['tel:3114', '3114'],
      ['tel:15', '15'],
      ['tel:112', '112'],
      ['tel:3989', '39 89'],
    ]) {
      expect(html).toContain(`href="${tel}">${affichage}</a>`);
    }
    const t = texte(html);
    expect(t).toContain('Si vous avez des idées noires : appelez le 3114');
    expect(t).toContain('En cas de danger immédiat : le 15 ou le 112');
    expect(t).toContain('Pour parler de votre tabac : Tabac Info Service, 39 89');
  });

  it('« Se récompenser » : le bouton de dépôt, et le total déclaré une fois un dépôt fait', () => {
    aujourdhui();
    simulerStockage(null);
    expect(texte(victoires())).toContain("J'ai mis de l'argent de côté");
    expect(texte(victoires())).not.toContain('Mis de côté en tout');
    simulerStockage({ ...etatVide(), sommeMiseDeCote: 5, depots: 1 });
    const html = victoires();
    expect(texte(html)).toContain('Mis de côté en tout : 5 €');
    expect(html).toContain('aria-label="Première somme mise de côté"');
    expect(html).not.toContain('Ma récompense est à portée');
  });

  it('une récompense écrite dans la tirelire, même chiffrée, ne fixe aucune somme : jamais « à portée »', () => {
    aujourdhui();
    const m = simulerStockage({ ...etatVide(), sommeMiseDeCote: 9000, depots: 12 });
    m.set('etp.tabac.outil-recompense.params', JSON.stringify(['10', '12', '20', 'Un vélo à 300 €']));
    expect(texte(victoires())).not.toContain('Ma récompense est à portée');
  });
});

describe('T1 — « Mes victoires », familles en rangées', () => {
  it("l'exemple : victoires obtenues en badges pleins, la prochaine en badge vide, libellés en aria-label", () => {
    aujourdhui();
    simulerStockage(EXEMPLE, objectif({ objectif: 'arrete', choisiLe: '2026-11-28', dateArret: '2026-11-28' }));
    const html = victoires();
    const t = texte(html);
    expect(t).toContain('Mes victoires');
    for (const famille of ['Envies traversées', 'Outils essayés', 'Défis relevés', 'Se récompenser']) {
      expect(t).toContain(famille);
    }
    // « J'ai arrêté » : pas de journées sans tabac proposées, aucune obtenue.
    expect(t).not.toContain('Journées sans tabac');
    expect(html).toContain('aria-label="Première envie traversée"');
    expect(html).toContain('aria-label="5 envies traversées"');
    expect(html).toContain('aria-label="10 envies traversées"');
    expect(html).toContain('aria-label="5 outils différents essayés"');
    expect(html).toContain('aria-label="3 défis relevés"');
    expect((html.match(/data-plein="true"/g) ?? []).length).toBe(2 + 3 + 2);
    expect(t).toContain('Prochaine');
  });

  it('nouvel utilisateur : seulement la prochaine victoire de chaque famille, aucun « 0 »', () => {
    aujourdhui();
    simulerStockage(null);
    const html = victoires();
    const t = texte(html);
    expect(html).not.toContain('data-plein="true"');
    expect(html).toContain('aria-label="Première envie traversée"');
    expect(t).not.toMatch(/\b0\b/);
  });

  it('« je diminue », chiffre non baissé : pas d\'écologie', () => {
    aujourdhui();
    simulerStockage(
      EXEMPLE,
      objectif({
        objectif: 'diminue',
        choisiLe: '2026-11-01',
        depart: { valeur: 10, date: '2026-11-01' },
        semaine: { valeur: 12, date: '2026-12-08' },
        prixPaquet: 12,
        cigsParPaquet: 20,
      }),
    );
    const t = texte(victoires());
    expect(t).not.toContain('Écologie');
    expect(t).not.toContain('mégot');
    expect(t).not.toContain('OMS');
    // Ses journées sans tabac, elles, se proposent.
    expect(t).toContain('Journées sans tabac');
  });

  it('« j\'ai arrêté » sans chiffres donnés : pas d\'écologie', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, objectif({ objectif: 'arrete', choisiLe: '2026-11-28', dateArret: '2026-11-28' }));
    expect(texte(victoires())).not.toContain('Écologie');
  });

  it('« j\'ai arrêté » avec ses chiffres : la victoire, les deux cumuls « environ » attribués à l\'OMS, l\'information du ministère', () => {
    aujourdhui();
    // 13 jours × 15 par jour = 195 cigarettes en moins.
    simulerStockage(
      EXEMPLE,
      objectif({ objectif: 'arrete', choisiLe: '2026-11-28', dateArret: '2026-11-28', cigsParJourAvant: 15 }),
    );
    const html = victoires();
    const t = texte(html);
    expect(t).toContain('Écologie');
    expect(html).toContain('aria-label="100 cigarettes en moins : autant de mégots en moins."');
    expect(t).toContain('environ 195 cigarettes en moins');
    expect(t).toContain("Soit environ 720 litres d'eau, d'après l'estimation de l'OMS");
    expect(t).toContain("Et environ 2,7 kg de CO2, d'après l'estimation de l'OMS");
    expect(t).toContain("Un mégot peut mettre plus de dix ans à se dégrader. (Ministère chargé de l'écologie)");
    for (const interdit of ['santé', 'poumon', '%']) expect(t.toLowerCase()).not.toContain(interdit);
  });
});
