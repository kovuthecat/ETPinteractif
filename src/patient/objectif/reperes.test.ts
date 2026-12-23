import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MonParcours from '../espaces/MonParcours';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { lireCigsParPaquet, lirePrixPaquet } from './Economies';
import { ajouterJourneeSansTabac, CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from './objectif';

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
    // Ordre de la racine allégée (P12/S9, planche 4-A) : le repère, puis l'entrée du carnet, puis le
    // niveau — le carnet n'est plus en bas.
    // P18/S2 : « Mon carnet », un seul nom ; à 0 point, plus de niveau — « À essayer » le suit.
    expect(t.indexOf('13 jours')).toBeLessThan(t.indexOf('Mon carnet'));
    expect(t.indexOf('Mes repères')).toBeLessThan(t.indexOf('Mon carnet'));
    expect(t.indexOf('Mon carnet')).toBeLessThan(t.indexOf('À essayer'));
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

  /** Les états des dix jalons, dans l'ordre de la frise. */
  const etatsFrise = (html: string) => [...html.matchAll(/data-etat="(\w+)"/g)].map((m) => m[1]);
  const cigarette = (dateHeure: string) => ({ id: dateHeure, dateHeure, contexte: '', ressenti: '' });
  const rendreAvec = (dateArret: string, carnet: unknown[]) => {
    simulerStockage(arrete(dateArret), carnet);
    return rendu();
  };

  it('cigarette notée : les repères des trois premiers jours disent « En cours », la durée ne change pas', () => {
    aujourdhui();
    const sans = rendreAvec('2026-11-28', []);
    const avec = rendreAvec('2026-11-28', [cigarette('2026-12-10T18:30'), cigarette('2026-12-11T08:00')]);
    for (const html of [sans, avec]) expect(texte(html)).toContain('13 jours depuis mon arrêt, le 28 novembre');
    expect(etatsFrise(sans).slice(0, 5)).toEqual(Array(5).fill('atteint'));
    expect(etatsFrise(avec).slice(0, 5)).toEqual(Array(5).fill('encours'));
    // Le prochain repère et ceux à venir sont les mêmes.
    expect(etatsFrise(avec).slice(5)).toEqual(etatsFrise(sans).slice(5));
    // « En cours » se voit, et remplace « Atteint », lu au lecteur d'écran.
    expect(texte(avec)).toContain('24 heures — En cours Le monoxyde de carbone est totalement éliminé.');
    expect(texte(avec)).not.toContain('Atteint');
    expect(texte(sans)).not.toContain('En cours');
  });

  it('vingt jours d\'arrêt : « 2 semaines à 3 mois » reste atteint', () => {
    aujourdhui();
    const avec = rendreAvec('2026-11-21', [cigarette('2026-12-11T08:00')]);
    expect(etatsFrise(avec).slice(0, 7)).toEqual([...Array(5).fill('encours'), 'atteint', 'prochain']);
  });

  it.each([
    ['il y a 1 h', '2026-12-11T09:00', 5],
    ['il y a 71 h', '2026-12-08T11:00', 5],
    ['il y a 73 h', '2026-12-08T09:00', 0],
    ['datée du futur', '2026-12-11T11:00', 0],
  ])('cigarette %s : %i ligne(s) « En cours »', (_, dateHeure, attendu) => {
    aujourdhui();
    expect(compter(rendreAvec('2026-11-28', [cigarette(dateHeure)]), 'data-etat="encours"')).toBe(attendu);
  });

  it('une cigarette du jour même de l\'arrêt n\'est pas un écart : aucune coche retirée', () => {
    aujourdhui();
    const avec = rendreAvec('2026-12-10', [cigarette('2026-12-10T23:00')]);
    expect(compter(avec, 'data-etat="encours"')).toBe(0);
    expect(compter(avec, 'data-etat="atteint"')).toBe(3);
  });

  it('une saisie future ne masque pas la cigarette notée avant elle', () => {
    aujourdhui();
    const avec = rendreAvec('2026-11-28', [cigarette('2026-12-20T09:00'), cigarette('2026-12-11T08:00')]);
    expect(compter(avec, 'data-etat="encours"')).toBe(5);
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

describe('Mon parcours, « je diminue » (T2)', () => {
  /** 15 au départ le 18 novembre, `semaine` le 2 décembre, paquet de 20 à 12,50 €. */
  const diminue = (semaine: number, patch: Partial<EtatObjectif> = {}) =>
    etat({
      objectif: 'diminue',
      choisiLe: '2026-11-18',
      depart: { valeur: 15, date: '2026-11-18' },
      semaine: { valeur: semaine, date: '2026-12-02' },
      prixPaquet: 12.5,
      cigsParPaquet: 20,
      ...patch,
    });

  it('chiffre plus bas : les deux chiffres datés, « 6 cigarettes de moins », « environ 110 € de moins par mois »', () => {
    aujourdhui();
    simulerStockage(diminue(9));
    const t = texte(rendu());
    expect(t).toContain('15 par jour au départ le 18 novembre');
    expect(t).toContain('9 par jour cette semaine le 2 décembre');
    expect(t).toContain("6 cigarettes de moins par jour qu'au départ");
    expect(t).toContain("Au rythme de cette semaine, environ 110 € de moins par mois qu'au départ.");
    expect(t.indexOf('par jour au départ')).toBeLessThan(t.indexOf('Mon carnet'));
    expect(t.indexOf('Mon carnet')).toBeLessThan(t.indexOf('À essayer'));
  });

  it.each([15, 18])('anti-raccourci, chiffre égal ou plus haut (%i) : rien de plus que les deux chiffres', (semaine) => {
    aujourdhui();
    simulerStockage(diminue(semaine));
    const t = texte(rendu());
    expect(t).toContain(`${semaine} par jour cette semaine`);
    expect(t).not.toContain('de moins par jour');
    expect(t).not.toContain('€');
    expect(t).not.toContain('Donner mes chiffres');
    expect(t).not.toMatch(/\+ ?\d/);
    expect(t).not.toMatch(/- ?\d+ ?€/);
  });

  it('chiffre plus bas mais aucun prix donné : l\'invitation, jamais un montant', () => {
    aujourdhui();
    simulerStockage(diminue(9, { prixPaquet: undefined, cigsParPaquet: undefined }));
    const t = texte(rendu());
    expect(t).toContain("6 cigarettes de moins par jour qu'au départ");
    expect(t).toContain("l'app a besoin du prix de votre paquet");
    expect(t).not.toContain('€ de moins');
  });

  it('journées sans tabac : le compteur, « depuis le … », la définition, le bouton ; une journée déclarée deux fois compte une fois', () => {
    aujourdhui();
    let e = diminue(9);
    e = ajouterJourneeSansTabac(e, '2026-12-10', '2026-12-11');
    e = ajouterJourneeSansTabac(e, '2026-12-10', '2026-12-11');
    e = ajouterJourneeSansTabac(e, '2026-12-11', '2026-12-11');
    simulerStockage(e);
    const t = texte(rendu());
    expect(t).toContain('2 journées sans tabac depuis le 18 novembre');
    expect(t).toContain('Une journée sans tabac : du lever au coucher, aucune cigarette.');
    expect(t).toContain('Ajouter une journée sans tabac');
  });

  it('la phrase fixe ; « Ce que montre la recherche » replié par défaut ; le bloc substituts ouvert, avec renvoi et lien', () => {
    aujourdhui();
    simulerStockage(diminue(9));
    const html = rendu();
    const t = texte(html);
    expect(t).toContain("Ces chiffres sont les vôtres : l'app compte des cigarettes, pas ce qu'elles font au corps.");
    const details = html.slice(html.indexOf('<details'), html.indexOf('</summary>'));
    expect(details).toContain('Ce que montre la recherche');
    expect(details).not.toMatch(/<details[^>]*\bopen\b/);
    expect(t).toContain("Fumer avec un patch n'est pas dangereux.");
    expect(t).toContain('Diminuer avec des substituts se fait mieux accompagné');
    expect(t).toContain('Ajuster au quotidien');
  });

  it('aucune frise, aucun jalon, aucun pourcentage', () => {
    aujourdhui();
    simulerStockage(diminue(9));
    const html = rendu();
    expect(html).not.toContain('data-etat=');
    expect(texte(html)).not.toContain('Ces repères décrivent');
    expect(texte(html)).not.toContain('%');
  });
});

describe('Mon parcours, « je prépare un arrêt » (T2)', () => {
  const prepare = (patch: Partial<EtatObjectif> = {}) => etat({ objectif: 'prepare', choisiLe: '2026-12-01', ...patch });

  it('sans date : « Pas encore de date. » et « Choisir une date », la phrase dessous', () => {
    aujourdhui();
    simulerStockage(prepare());
    const t = texte(rendu());
    expect(t).toContain('Pas encore de date.');
    expect(t).toContain('Choisir une date');
    expect(t).toContain('Choisir une date donne un repère pour se préparer.');
    expect(t).toContain("Diminuer avant la date, ou arrêter d'un coup le jour venu : les deux se font.");
    expect(t).toContain('Combien de cigarettes par jour cette semaine ?');
  });

  it('avec une date : « Mon arrêt est prévu le 20 décembre », « dans 9 jours », de quoi la déplacer', () => {
    aujourdhui();
    simulerStockage(prepare({ datePrevue: '2026-12-20' }));
    const t = texte(rendu());
    expect(t).toContain('Mon arrêt est prévu le 20 décembre dans 9 jours');
    expect(t).toContain('Déplacer la date');
    expect(t).not.toMatch(/heure|plus que/);
  });

  it('date passée : la date seule, aucun « vous deviez »', () => {
    aujourdhui();
    simulerStockage(prepare({ datePrevue: '2026-12-05' }));
    const t = texte(rendu());
    expect(t).toContain('Mon arrêt est prévu le 5 décembre');
    expect(t).not.toMatch(/dans \d+ jour|deviez/);
  });

  it('suivi non activé : ni chiffres ni euros ; suivi activé : les deux chiffres et les économies, comme pour qui diminue', () => {
    aujourdhui();
    const chiffres = {
      datePrevue: '2026-12-20',
      depart: { valeur: 15, date: '2026-12-01' },
      semaine: { valeur: 12, date: '2026-12-08' },
      prixPaquet: 12,
      cigsParPaquet: 20,
    };
    simulerStockage(prepare(chiffres));
    let t = texte(rendu());
    expect(t).not.toContain('par jour au départ');
    expect(t).not.toContain('€');
    simulerStockage(prepare({ ...chiffres, suiviHebdo: true }));
    t = texte(rendu());
    expect(t).toContain('15 par jour au départ le 1er décembre');
    expect(t).toContain('12 par jour cette semaine le 8 décembre');
    expect(t).toContain("3 cigarettes de moins par jour qu'au départ");
    expect(t).toContain('environ 50 € de moins par mois'); // 3 × 0,60 € × 30 = 54 € → arrondi à la dizaine
    expect(t).not.toContain('Combien de cigarettes par jour cette semaine ?');
  });

  it('aucune frise, aucun jalon, quel que soit l\'état', () => {
    aujourdhui();
    for (const patch of [{}, { datePrevue: '2026-12-20' }, { datePrevue: '2026-12-05' }, { suiviHebdo: true }]) {
      simulerStockage(prepare(patch));
      const html = rendu();
      expect(html).not.toContain('data-etat=');
      expect(texte(html)).not.toContain('Ces repères décrivent');
    }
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
