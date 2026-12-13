/**
 * Les favoris de Mes outils (P12/S10) : lecture tolérante, transitions pures, ordre, doublon avec
 * « Pour vous », magasin en mémoire (écriture refusée), effacement et restauration sans code propre.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import {
  CLE_FAVORIS,
  basculerFavori,
  favorisAffichables,
  favorisCourants,
  lireFavoris,
  modifierFavoris,
  normaliserFavoris,
  retirerFavori,
  surFavoris,
} from './favoris';

const [A, B, C] = OUTILS.map((o) => o.id);

/** Faux `localStorage` ; `plein` fait lever `setItem` (stockage refusé). */
function installerStockage() {
  const m = new Map<string, string>();
  const etat = { plein: false };
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (etat.plein) throw new Error('QuotaExceededError');
      m.set(k, v);
    },
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return { m, etat };
}

beforeEach(() => {
  installerStockage();
  effacerDonneesPatient(); // oublie la mémoire du magasin d'un test à l'autre
});
afterEach(() => {
  effacerDonneesPatient();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('lecture tolérante', () => {
  it('valeur absente → liste vide', () => {
    expect(lireFavoris()).toEqual([]);
  });

  it('valeur abîmée (JSON invalide, autre forme, éléments étrangers) → liste vide ou épurée, sans erreur', () => {
    localStorage.setItem(CLE_FAVORIS, '{pas du json');
    expect(lireFavoris()).toEqual([]);
    for (const brut of [null, 42, 'texte', { a: 1 }, true]) expect(normaliserFavoris(brut)).toEqual([]);
    expect(normaliserFavoris([A, 3, null, '', B, A, { x: 1 }])).toEqual([A, B]);
  });

  it('stockage indisponible → liste vide', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(lireFavoris()).toEqual([]);
    expect(favorisCourants()).toEqual([]);
  });

  it('un identifiant qui n\'est plus celui d\'un outil est gardé sur le disque mais jamais affiché', () => {
    localStorage.setItem(CLE_FAVORIS, JSON.stringify([A, 'outil-disparu', B]));
    expect(lireFavoris()).toEqual([A, 'outil-disparu', B]);
    expect(favorisAffichables(lireFavoris()).map((o) => o.id)).toEqual([A, B]);
  });
});

describe('transitions pures', () => {
  it('basculer ajoute en dernier, puis retire ; la liste d\'entrée n\'est jamais modifiée', () => {
    const vide: string[] = [];
    const un = basculerFavori(vide, A);
    expect(un).toEqual([A]);
    expect(vide).toEqual([]);
    const deux = basculerFavori(un, B);
    expect(deux).toEqual([A, B]); // l'ordre d'ajout : le plus récent en dernier
    expect(basculerFavori(deux, A)).toEqual([B]);
    expect(basculerFavori(basculerFavori(deux, A), A)).toEqual([B, A]); // remarqué : repasse en dernier
  });

  it('un identifiant qui n\'est pas celui d\'un outil ne s\'ajoute pas', () => {
    expect(basculerFavori([A], 'outil-inconnu')).toEqual([A]);
    expect(basculerFavori([], '')).toEqual([]);
  });

  it('retirer : sans effet si l\'outil n\'y est pas', () => {
    expect(retirerFavori([A, B], A)).toEqual([B]);
    expect(retirerFavori([A, B], C)).toEqual([A, B]);
  });
});

describe('« Mes favoris » et le doublon avec « Pour vous » (tranché le 2026-12-13)', () => {
  it('les favoris moins ceux que « Pour vous » propose, dans l\'ordre où ils ont été marqués', () => {
    expect(favorisAffichables([B, A, C], []).map((o) => o.id)).toEqual([B, A, C]);
    expect(favorisAffichables([B, A, C], [A]).map((o) => o.id)).toEqual([B, C]);
  });

  it('un favori que « Pour vous » ne propose plus reprend sa place', () => {
    const liste = [A, B];
    expect(favorisAffichables(liste, [A, B])).toEqual([]);
    expect(favorisAffichables(liste, [B]).map((o) => o.id)).toEqual([A]);
    expect(favorisAffichables(liste, []).map((o) => o.id)).toEqual([A, B]);
  });

  it('tous proposés dans « Pour vous » (ou aucun favori) : rien à montrer', () => {
    expect(favorisAffichables([A], [A])).toEqual([]);
    expect(favorisAffichables([], [A])).toEqual([]);
  });
});

describe('magasin : écriture, mémoire, abonnés', () => {
  it('écrit sur le disque, sous une clé `etp.`, et relit', () => {
    expect(modifierFavoris((l) => basculerFavori(l, A))).toEqual({ ok: true });
    expect(modifierFavoris((l) => basculerFavori(l, B))).toEqual({ ok: true });
    expect(JSON.parse(localStorage.getItem(CLE_FAVORIS)!)).toEqual([A, B]);
    expect(CLE_FAVORIS.startsWith('etp.')).toBe(true);
    expect(favorisCourants()).toEqual([A, B]);
  });

  it('prévient les écrans montés', () => {
    const vus: string[][] = [];
    const desabonner = surFavoris((l) => vus.push(l));
    modifierFavoris((l) => basculerFavori(l, A));
    desabonner();
    modifierFavoris((l) => basculerFavori(l, B));
    expect(vus).toEqual([[A]]);
  });

  it('écriture refusée : { ok: false }, la liste suit en mémoire pour la session, le disque est intact', () => {
    const { etat } = installerStockage();
    modifierFavoris((l) => basculerFavori(l, A));
    etat.plein = true;
    expect(modifierFavoris((l) => basculerFavori(l, B))).toEqual({ ok: false, motif: 'stockage' });
    expect(favorisCourants()).toEqual([A, B]);
    expect(JSON.parse(localStorage.getItem(CLE_FAVORIS)!)).toEqual([A]);
    // Une autre écriture part de la mémoire, pas du disque.
    modifierFavoris((l) => basculerFavori(l, C));
    expect(favorisCourants()).toEqual([A, B, C]);
  });

  it('stockage absent : la liste vit en mémoire, sans erreur', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(modifierFavoris((l) => basculerFavori(l, A))).toEqual({ ok: false, motif: 'stockage' });
    expect(favorisCourants()).toEqual([A]);
  });

  it('« Tout effacer » vide la liste, la mémoire comprise, et prévient les écrans', () => {
    const { etat } = installerStockage();
    modifierFavoris((l) => basculerFavori(l, A));
    etat.plein = true;
    modifierFavoris((l) => basculerFavori(l, B)); // en mémoire seulement
    const vus: string[][] = [];
    const desabonner = surFavoris((l) => vus.push(l));
    effacerDonneesPatient();
    desabonner();
    expect(favorisCourants()).toEqual([]);
    expect(localStorage.getItem(CLE_FAVORIS)).toBeNull();
    expect(vus).toEqual([[]]);
  });
});

describe('sauvegarde et restauration, sans code propre aux favoris', () => {
  it('la sauvegarde emporte la clé ; la restauration remplace la liste', () => {
    modifierFavoris((l) => basculerFavori(l, A));
    modifierFavoris((l) => basculerFavori(l, B));
    const sauvegarde = exporterDonnees();
    expect(JSON.parse(sauvegarde.donnees[CLE_FAVORIS])).toEqual([A, B]);

    modifierFavoris((l) => basculerFavori(l, C));
    expect(favorisCourants()).toEqual([A, B, C]);

    const vus: string[][] = [];
    const desabonner = surFavoris((l) => vus.push(l));
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    desabonner();
    expect(favorisCourants()).toEqual([A, B]);
    expect(vus).toEqual([[A, B]]);
  });
});
