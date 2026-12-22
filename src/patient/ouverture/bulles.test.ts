/**
 * Les trois bulles d'explication (P22/S10). Chaque « ouverture de l'app » recharge les modules : rien
 * ne passe d'une ouverture à l'autre que ce qui est écrit sur l'appareil — une bulle gardée dans
 * l'état React seul reviendrait ici.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { bulleAMontrer, bullesVuesDe, COMPRIS, ESPACES_BULLES, marquerVue, TEXTES_BULLES, type EspaceBulle } from './bulles';

/** Un stockage simulé ; `refuser` : chaque écriture lève (mode privé strict, quota). */
function simulerStockage(contenu: Record<string, string> = {}, refuser = false) {
  const m = new Map(Object.entries(contenu));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (refuser) throw new Error('QuotaExceededError');
      m.set(k, v);
    },
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return m;
}

/** Une ouverture de l'app : modules neufs, amorçage, porte de la présentation. */
async function ouvrirApp() {
  vi.resetModules();
  const { initialiserDonnees } = await import('../lib/donnees');
  const { effacerDonneesPatient } = await import('../lib/storage');
  const etat = await import('./etat');
  const { default: Bulle } = await import('./Bulle');
  return {
    presentation: etat.presentationAMontrer(initialiserDonnees()),
    finirPresentation: etat.marquerPresentationVue,
    compris: etat.fermerBulle,
    toutEffacer: effacerDonneesPatient,
    rendu: (espace: EspaceBulle, occupe?: boolean) => renderToStaticMarkup(createElement(Bulle, { espace, occupe })),
  };
}

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
  vi.resetModules();
});

describe('Quelle bulle montrer (logique pure)', () => {
  it('jamais vue → sa phrase ; vue, ou écran occupé → rien', () => {
    for (const espace of ESPACES_BULLES) {
      expect(bulleAMontrer(espace, [])).toBe(TEXTES_BULLES[espace]);
      expect(bulleAMontrer(espace, [], true)).toBeNull();
      expect(bulleAMontrer(espace, marquerVue([], espace))).toBeNull();
    }
    expect(bulleAMontrer('parcours', marquerVue([], 'aujourdhui'))).toBe(TEXTES_BULLES.parcours);
  });

  it("marquer vue garde les autres, sans doublon ; la lecture ignore ce qu'elle ne connaît pas", () => {
    expect(marquerVue(marquerVue(['parcours'], 'aujourdhui'), 'aujourdhui')).toEqual(['aujourdhui', 'parcours']);
    expect(bullesVuesDe(['parcours', 'parcours', 'autre', 3])).toEqual(['parcours']);
    for (const illisible of [null, 'x', 3, {}]) expect(bullesVuesDe(illisible)).toBeNull();
  });

  it('les trois phrases passent `controlerTexte`', () => {
    for (const texte of [...Object.values(TEXTES_BULLES), COMPRIS]) expect(controlerTexte(texte), texte).toEqual([]);
  });
});

describe('Vues une fois, gardées sur l’appareil', () => {
  it('première arrivée → la bulle ; après « Compris », plus jamais, même l’app rouverte', async () => {
    simulerStockage();
    let app = await ouvrirApp();
    expect(app.presentation).toBe(true);
    // Tant que la présentation n'est pas finie : aucune bulle.
    for (const espace of ESPACES_BULLES) expect(app.rendu(espace)).toBe('');
    app.finirPresentation();
    for (const espace of ESPACES_BULLES) {
      expect(app.rendu(espace)).toContain(TEXTES_BULLES[espace]);
      app.compris(espace);
      expect(app.rendu(espace)).toBe('');
      app = await ouvrirApp();
      expect(app.presentation).toBe(false);
      for (const e of ESPACES_BULLES) {
        const vue = ESPACES_BULLES.indexOf(e) <= ESPACES_BULLES.indexOf(espace);
        expect(app.rendu(e) === '', `${e} après ${espace}`).toBe(vue);
      }
    }
  });

  it('non fermée, elle revient à l’ouverture suivante', async () => {
    simulerStockage();
    (await ouvrirApp()).finirPresentation();
    expect((await ouvrirApp()).rendu('aujourdhui')).toContain(TEXTES_BULLES.aujourdhui);
  });

  it('état ancien, ouverture déjà faite → aucune bulle', async () => {
    const anciens: Record<string, string>[] = [
      { 'etp.patient.version': '1', 'etp.patient.presentation': '1' },
      // Avant même la présentation : des données, sans marque.
      { 'etp.patient.version': '1', 'etp.patient.objectif': '{"objectif":"arrete"}' },
      { 'etp.patient.presentation': '1', 'etp.patient.bulles': '{illisible' },
    ];
    for (const contenu of anciens) {
      simulerStockage(contenu);
      const app = await ouvrirApp();
      expect(app.presentation).toBe(false);
      for (const espace of ESPACES_BULLES) expect(app.rendu(espace)).toBe('');
    }
  });

  it('« Tout effacer » : la présentation puis les bulles reviennent à l’ouverture suivante', async () => {
    const m = simulerStockage();
    let app = await ouvrirApp();
    app.finirPresentation();
    app.compris('aujourdhui');
    app.toutEffacer();
    expect(m.size).toBe(0);
    app = await ouvrirApp();
    expect(app.presentation).toBe(true);
    app.finirPresentation();
    expect(app.rendu('aujourdhui')).toContain(TEXTES_BULLES.aujourdhui);
  });

  it('stockage en échec (absent, ou qui refuse l’écriture) → pas d’exception ; fermée pour la séance, elle revient', async () => {
    for (const preparer of [() => undefined, () => simulerStockage({}, true)]) {
      delete (globalThis as { localStorage?: unknown }).localStorage;
      preparer();
      for (let ouverture = 0; ouverture < 2; ouverture++) {
        const app = await ouvrirApp();
        expect(app.presentation).toBe(true);
        expect(app.finirPresentation()).toBe(false);
        expect(app.rendu('comprendre')).toContain(TEXTES_BULLES.comprendre);
        app.compris('comprendre');
        expect(app.rendu('comprendre')).toBe('');
        expect(app.rendu('parcours')).toContain(TEXTES_BULLES.parcours);
      }
    }
  });
});

describe('Le rendu', () => {
  it('non modale : un statut et un bouton « Compris », ni dialogue ni prise de focus ; écran occupé → rien', async () => {
    simulerStockage();
    const app = await ouvrirApp();
    app.finirPresentation();
    const html = app.rendu('aujourdhui');
    expect(html).toContain('role="status"');
    expect(html).toMatch(new RegExp(`<button type="button"[^>]*>${COMPRIS}</button>`));
    expect(html).not.toMatch(/dialog|aria-modal|autofocus|tabindex/i);
    expect(app.rendu('aujourdhui', true)).toBe('');
  });
});
