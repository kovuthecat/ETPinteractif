/**
 * Rendu d'Aujourd'hui et du choix des repères de Mon parcours (P7/S15), avec un stockage simulé et
 * la date du jour fixée au 11 décembre 2026 : l'accueil composé, ses annonces, et ce que « je
 * diminue » et « je prépare » ne montrent jamais. Le N1 au navigateur le joue aussi (bilan de S15).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Aujourdhui from '../espaces/Aujourdhui';
import MonParcours from '../espaces/MonParcours';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_COMPAGNON, etatCompagnonVide } from '../monCompagnon/etat';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { CLE_PROGRESSION, etatVide, type EtatProgression } from './gestes';

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

function objectif(patch: Partial<EtatObjectif>): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

/** L'exemple de la maquette (planche 4-A) : 9 envies, 6 outils, 3 défis, 10 points du jour → niveau 3. */
const EXEMPLE: EtatProgression = {
  ...etatVide(),
  enviesTraversees: 9,
  enviesAyantRapporte: 9,
  outils: { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1 },
  outilsHorsEnvie: 6,
  defisFaits: 3,
  pointsDuJour: 10,
  phrasesEcrites: 4,
  // Toutes les victoires déjà obtenues sont annoncées : seul le niveau reste à annoncer.
  victoiresAnnoncees: ['envies-1', 'envies-5', 'outils-1', 'outils-differents-3', 'outils-differents-5', 'defis-1', 'defis-3'],
};

/**
 * Le stockage de l'accueil. « Choisir un compagnon » y est remis à plus tard : depuis P16/S1,
 * l'accueil ne montre qu'une carte du moment, et cette carte (rang 4) passerait avant l'annonce
 * (rang 5) que ce fichier observe.
 */
function simulerStockage(prog: EtatProgression | null, obj: EtatObjectif | null = null) {
  const m = new Map<string, string>([
    [CLE_CARNET, '[]'],
    [CLE_COMPAGNON, JSON.stringify({ ...etatCompagnonVide(), plusTard: true })],
  ]);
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
}

function accueil(): string {
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
      onOuvrirVictoires: rien,
    }),
  );
}

function parcours(): string {
  return renderToStaticMarkup(
    createElement(MonParcours, {
      onOuvrirMonObjectif: rien,
      onOuvrirOutil: rien,
      onOuvrirComprendre: rien,
      onOuvrirVictoires: rien,
    }),
  );
}

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[\s  ]+/g, ' ');
}

const ARRETE = objectif({
  objectif: 'arrete',
  choisiLe: '2026-11-28',
  dateArret: '2026-11-28',
  cigsParJourAvant: 15,
  prixPaquet: 12.5,
  cigsParPaquet: 20,
});

const DIMINUE = objectif({
  objectif: 'diminue',
  choisiLe: '2026-12-01',
  depart: { valeur: 15, date: '2026-12-01' },
  semaine: { valeur: 9, date: '2026-12-10' },
  prixPaquet: 12.5,
  cigsParPaquet: 20,
});

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
}

describe('Aujourd\'hui — les repères', () => {
  it('sans objectif : aucun repère, aucun lien « Choisir mes repères » (l\'accueil d\'avant)', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, indicateurs: ['envies-traversees'] });
    const t = texte(accueil());
    expect(t).not.toContain('Choisir mes repères');
    expect(t).not.toContain('Envies traversées');
  });

  it('objectif choisi, rien d\'épinglé : le seul repère par défaut, sans lien (P18/S2 : le choix vit dans Mon parcours)', () => {
    aujourdhui();
    simulerStockage(etatVide(), ARRETE);
    const t = texte(accueil());
    expect(t).toContain('13 jours depuis mon arrêt');
    expect(t).not.toContain('Choisir mes repères');
    expect(t).not.toContain('Prochain repère');
  });

  it('trois repères épinglés : une carte, les trois lignes, sans lien ; au-dessus de « Noter une cigarette » (P16/S1)', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, indicateurs: ['duree-arret', 'prochain-repere', 'euros'] }, ARRETE);
    const html = accueil();
    const t = texte(html);
    expect(t).toContain('Depuis mon arrêt 13 jours');
    expect(t).toContain('Prochain repère dans 1 jour');
    expect(t).toMatch(/Non dépensés 122 €/);
    expect(t).not.toContain('Choisir mes repères');
    expect(html.indexOf('Depuis mon arrêt')).toBeLessThan(html.indexOf('Noter une cigarette'));
    expect(html).not.toContain('envie de fumer');
  });

  it('arrêté → je diminue : les repères que « je diminue » ne propose pas disparaissent sans un mot, le reste demeure', () => {
    aujourdhui();
    const choix = { ...EXEMPLE, indicateurs: ['duree-arret', 'prochain-repere', 'envies-traversees'] };
    simulerStockage(choix, DIMINUE);
    const t = texte(accueil());
    expect(t).toContain('Envies traversées 9');
    expect(t).not.toContain('Prochain repère');
    expect(t).not.toContain('Depuis mon arrêt');
    // Et le choix gardé revient avec l'objectif d'avant.
    simulerStockage(choix, ARRETE);
    const retour = texte(accueil());
    expect(retour).toContain('Depuis mon arrêt 13 jours');
    expect(retour).toContain('Prochain repère dans 1 jour');
  });

  it('plus rien de montrable : le repère par défaut reprend sa place', () => {
    aujourdhui();
    simulerStockage({ ...etatVide(), indicateurs: ['prochain-repere'] }, DIMINUE);
    const t = texte(accueil());
    expect(t).toContain('15 au départ · 9 cette semaine');
  });

  it('« je diminue » et « je prépare » : ni %, ni jalon, ni mot de santé sur l\'accueil, repères épinglés compris', () => {
    for (const obj of [DIMINUE, objectif({ objectif: 'prepare', choisiLe: '2026-12-01', datePrevue: '2026-12-20', suiviHebdo: true, depart: { valeur: 15, date: '2026-12-01' }, semaine: { valeur: 9, date: '2026-12-10' } })]) {
      aujourdhui();
      simulerStockage(
        { ...EXEMPLE, indicateurs: ['prochain-repere', 'duree-arret', 'deux-chiffres', 'date-arret', 'euros'] },
        obj,
      );
      const t = texte(accueil()).toLowerCase();
      for (const interdit of ['%', 'prochain repère', 'depuis mon arrêt', 'santé', 'risque', 'poumon', 'cœur']) {
        expect(t).not.toContain(interdit);
      }
    }
  });
});

describe('Aujourd\'hui — les annonces', () => {
  it('un nouveau niveau s\'annonce, avec ses gestes (planche 4-A) et le lien « Mes victoires »', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE);
    const t = texte(accueil());
    expect(t).toContain('Nouveau niveau Niveau 3');
    expect(t).toContain('Gagné par vos gestes : 9 envies traversées, 6 outils essayés, 3 défis.');
    expect(t).toContain('Mes victoires');
    expect(t).toContain('OK');
  });

  it('niveau déjà annoncé : rien', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, dernierNiveauAnnonce: 3 }, ARRETE);
    expect(texte(accueil())).not.toContain('Nouveau niveau');
  });

  it('points masqués : pas d\'annonce de niveau', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, afficherPoints: false }, ARRETE);
    expect(texte(accueil())).not.toContain('Nouveau niveau');
  });

  it('une victoire obtenue et non annoncée s\'annonce : « Nouvelle victoire » et son libellé', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, dernierNiveauAnnonce: 3, victoiresAnnoncees: [] }, ARRETE);
    const t = texte(accueil());
    expect(t).toContain('Nouvelle victoire');
    expect(t).toContain('Première envie traversée');
  });

  it('l\'annonce, carte du moment (P16/S1), vient sous les repères en tête (P18/S2) ; le point du jour suit, sous « Ensuite »', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, ARRETE);
    const html = accueil();
    const t = texte(html);
    expect(t.indexOf('13 jours depuis mon arrêt')).toBeLessThan(t.indexOf('Nouveau niveau'));
    // Depuis P22/S7, « Ensuite » montre la carte suivante elle-même, sous « Noter une cigarette ».
    expect(t).toContain('Ensuite Le point du jour');
    expect(html.indexOf('Noter une cigarette')).toBeLessThan(html.indexOf('point-du-jour-titre'));
  });

  it('sans objectif, « Où en êtes-vous ? » passe avant l\'annonce, qui suit sous « Ensuite »', () => {
    aujourdhui();
    simulerStockage(EXEMPLE);
    const t = texte(accueil());
    expect(t).toContain('Où en êtes-vous ?');
    expect(t).toContain('Ensuite Nouveau niveau Niveau 3');
    expect(t.indexOf('Où en êtes-vous ?')).toBeLessThan(t.indexOf('Ensuite'));
  });
});

describe('Mon parcours — le choix des repères', () => {
  it('sans objectif : rien', () => {
    aujourdhui();
    simulerStockage(EXEMPLE);
    expect(texte(parcours())).not.toContain("Ce que je veux voir en ouvrant l'app");
  });

  it('titre et sous-titre du doc, une ligne par repère proposé, épinglé ou non', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, indicateurs: ['duree-arret'] }, ARRETE);
    const html = parcours();
    const t = texte(html);
    expect(t).toContain("Ce que je veux voir en ouvrant l'app");
    expect(t).toContain('Choisissez jusqu’à trois repères. Vous pourrez changer quand vous voulez.');
    expect(html).toContain('aria-label="Sur l&#x27;accueil : Depuis mon arrêt"');
    expect(html).toContain('aria-label="Épingler : Prochain repère"');
  });

  it('« je diminue » : la liste ne propose jamais le prochain repère de la frise', () => {
    aujourdhui();
    simulerStockage(EXEMPLE, DIMINUE);
    const html = parcours();
    expect(html).not.toContain('Prochain repère');
    expect(html).not.toContain('Depuis mon arrêt');
    expect(html).toContain('Épingler : Au départ · cette semaine');
  });

  it('« Mon niveau » n\'est proposé que si les points sont affichés', () => {
    aujourdhui();
    simulerStockage({ ...EXEMPLE, afficherPoints: false }, ARRETE);
    expect(parcours()).not.toContain('Épingler : Mon niveau');
    simulerStockage({ ...EXEMPLE, afficherPoints: true }, ARRETE);
    expect(parcours()).toContain('Épingler : Mon niveau');
  });
});
