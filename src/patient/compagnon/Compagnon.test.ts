import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CLE_CARNET } from '../carnet/lireCarnet';
import Aujourdhui from '../espaces/Aujourdhui';
import { changerObjectif, CLE_OBJECTIF, jourLocal, OBJECTIF_VIDE, type EtatObjectif, type Jour } from '../objectif/objectif';
import { FICHES } from './fiches';
import { FICHE_ECART } from './regles';

/**
 * Le câblage du compagnon sur l'accueil (revue de P7) : `regles.test.ts` prouve la règle
 * `ecart-apres-arret`, ce fichier prouve que l'ÉCRAN lui passe l'objectif et la date d'arrêt. Sans
 * eux la règle reste muette et aucun test de règle ne le voit.
 */

const rien = () => {};
const TITRE_ECART = FICHES.find((f) => f.id === FICHE_ECART)!.titre;

function jourDecale(n: number): Jour {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return jourLocal(d);
}

beforeEach(() => {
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
});

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

/** L'accueil d'une personne dont l'objectif est `etat`, avec une cigarette notée hier. */
function accueilAvecCigaretteHier(etat: EtatObjectif): string {
  localStorage.setItem(CLE_OBJECTIF, JSON.stringify(etat));
  localStorage.setItem(
    CLE_CARNET,
    JSON.stringify([{ id: 'a', dateHeure: `${jourDecale(-1)}T21:00`, contexte: '', ressenti: '' }]),
  );
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onEnvie: rien,
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
    }),
  );
}

const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

describe("compagnon sur l'accueil : la fiche sur l'écart", () => {
  it("remonte pour « j'ai arrêté » avec une cigarette notée après la date d'arrêt", () => {
    const etat = changerObjectif(vide(), 'arrete', jourDecale(-5), { dateArret: jourDecale(-5) });
    expect(accueilAvecCigaretteHier(etat)).toContain(TITRE_ECART.replace("'", '&#x27;'));
  });

  it('ne remonte pas pour « je diminue », avec la même cigarette', () => {
    const etat = changerObjectif(vide(), 'diminue', jourDecale(-5), { cigsParJour: 10 });
    expect(accueilAvecCigaretteHier(etat)).not.toContain(TITRE_ECART.replace("'", '&#x27;'));
  });
});
