/**
 * Rendus des illustrations des fiches (plan P12, S11) : l'écran d'une fiche avec son dessin, sans
 * dessin (rendu inchangé), avec un identifiant inconnu (rien, pas d'erreur) ; la vignette dans la
 * liste « Les fiches » ; les règles du CSS (image fixe sous « réduire les animations »). Le N1 au
 * navigateur est joué par S18 (copie isolée : le navigateur intégré ne montre pas ce code).
 *
 * Les cas « sans dessin » et « identifiant inconnu » s'éprouvent sur des FICHES D'ESSAI ajoutées à
 * la table le temps d'un test, puis retirées : le rendu ne doit rien savoir d'une fiche réelle.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { FICHES, type Fiche } from '../compagnon/fiches';
import FicheEcran from '../compagnon/Fiche';
import PatientSubstituts from '../substituts/PatientSubstituts';
import { IllustrationPatient, ILLUSTRATIONS_PATIENT, illustrationPatientConnue } from '.';

const rien = () => {};

/** Lecture d'un fichier voisin (le CSS) : `?raw` ne s'applique pas aux CSS sous Vitest. */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

const cssIllustrations = lireFichier('./illustrations.module.css');

const FICHES_MODIFIABLES = FICHES as Fiche[];
const TAILLE_INITIALE = FICHES.length;

/** Ajoute une fiche d'essai à la table, le temps du test. */
function ajouterFiche(fiche: Fiche): void {
  FICHES_MODIFIABLES.push(fiche);
}

afterEach(() => {
  FICHES_MODIFIABLES.splice(TAILLE_INITIALE);
});

function ecranFiche(ficheId: string): string {
  return renderToStaticMarkup(
    createElement(FicheEcran, { ficheId, onBack: rien, onOuvrirOutil: rien, onOuvrirSection: rien }),
  );
}

function listeFiches(): string {
  return renderToStaticMarkup(
    createElement(PatientSubstituts, {
      liste: 'fiches',
      onOpenListe: rien,
      forme: null,
      onOpenForme: rien,
      onBack: rien,
      onOpenSection: rien,
      onOpenFiche: rien,
    }),
  );
}

/** Le bouton de la ligne dont le titre est `titre`, dans la liste rendue. */
function ligne(html: string, titre: string): string {
  const lignes = html.split('<li>').slice(1);
  const echappe = titre.replace(/'/g, '&#x27;');
  const trouvee = lignes.find((l) => l.includes(`>${echappe}<`));
  expect(trouvee, titre).toBeDefined();
  return trouvee!;
}

const ESSAI_SANS: Fiche = {
  id: 'fiche-essai-sans-dessin',
  titre: 'Fiche d’essai sans dessin',
  corps: 'Un corps d’essai.',
  renvois: [],
};

const ESSAI_INCONNU: Fiche = {
  id: 'fiche-essai-dessin-inconnu',
  titre: 'Fiche d’essai sans dessin',
  corps: 'Un corps d’essai.',
  renvois: [],
  illustration: 'dessin-qui-n-existe-pas' as Fiche['illustration'],
};

describe('l’écran d’une fiche', () => {
  it('avec une illustration : le dessin, décoratif et animé, entre le titre et le corps', () => {
    const fiche = FICHES.find((f) => f.illustration !== undefined);
    expect(fiche, 'au moins une fiche porte une illustration').toBeDefined();
    const html = ecranFiche(fiche!.id);
    const cadre = html.match(/<div[^>]*data-illustration="([^"]+)"[^>]*>/);
    expect(cadre?.[1]).toBe(fiche!.illustration);
    expect(cadre![0]).toMatch(/aria-hidden="true"/);
    expect(html).toMatch(/data-illustration="[^"]+"[^>]*><svg[^>]* viewBox="0 0 320 196"[^>]* aria-hidden="true"/);
    const titre = html.indexOf(`>${fiche!.titre}</h1>`);
    const dessin = html.indexOf('data-illustration=');
    const corps = html.indexOf(fiche!.corps.slice(0, 20));
    expect(titre).toBeGreaterThan(-1);
    expect(dessin).toBeGreaterThan(titre);
    expect(corps).toBeGreaterThan(dessin);
  });

  it('sans illustration : le rendu d’aujourd’hui, titre puis corps, aucun dessin', () => {
    ajouterFiche(ESSAI_SANS);
    const html = ecranFiche(ESSAI_SANS.id);
    expect(html).not.toContain('data-illustration');
    expect(html).toMatch(/<h1[^>]*>Fiche d’essai sans dessin<\/h1><p[^>]*>Un corps d’essai\.<\/p>/);
    // La seule image de l'écran est la flèche du bouton Retour.
    expect(html.match(/<svg/g)).toHaveLength(1);
  });

  it('identifiant inconnu : rien n’est dessiné, pas d’erreur, le même rendu que sans dessin', () => {
    ajouterFiche(ESSAI_SANS);
    ajouterFiche(ESSAI_INCONNU);
    expect(illustrationPatientConnue('dessin-qui-n-existe-pas')).toBe(false);
    expect(renderToStaticMarkup(createElement(IllustrationPatient, { id: 'dessin-qui-n-existe-pas' }))).toBe('');
    expect(renderToStaticMarkup(createElement(IllustrationPatient, { id: 'dessin-qui-n-existe-pas', vignette: true }))).toBe('');
    expect(renderToStaticMarkup(createElement(IllustrationPatient, { id: undefined }))).toBe('');
    expect(() => ecranFiche(ESSAI_INCONNU.id)).not.toThrow();
    expect(ecranFiche(ESSAI_INCONNU.id)).toBe(ecranFiche(ESSAI_SANS.id));
  });
});

describe('la liste « Les fiches »', () => {
  it('une vignette fixe à gauche du titre pour une fiche illustrée ; rien pour une fiche sans dessin', () => {
    ajouterFiche(ESSAI_SANS);
    const html = listeFiches();
    const illustree = FICHES.find((f) => f.illustration !== undefined)!;
    const avec = ligne(html, illustree.titre);
    const vignette = avec.match(/<span[^>]*data-illustration="([^"]+)"[^>]*>/);
    expect(vignette?.[1]).toBe(illustree.illustration);
    expect(vignette![0]).toMatch(/aria-hidden="true"/);
    // Recadrage carré, propre à la vignette ; jamais la boîte entière de l'écran.
    expect(avec).toMatch(/data-illustration="[^"]+"[^>]*><svg[^>]* viewBox="([\d.]+) ([\d.]+) ([\d.]+) \3"/);
    expect(avec.indexOf('data-illustration')).toBeLessThan(avec.indexOf(`>${illustree.titre}<`));
    const sans = ligne(html, ESSAI_SANS.titre);
    expect(sans).not.toContain('data-illustration');
    expect(sans.match(/<svg/g)).toHaveLength(1); // le chevron seul
  });

  it('la cible de chaque ligne reste d’au moins 44 px, et la vignette en fait 44', () => {
    expect(cssIllustrations).toMatch(/\.vignette \{[^}]*width: 44px;[^}]*height: 44px;/);
    expect(lireFichier('../substituts/PatientSubstituts.module.css')).toMatch(/\.sectionCard \{[^}]*min-height: var\(--target-min\);/);
    expect(lireFichier('../../styles/tokens.css')).toMatch(/--target-min: 44px;/);
  });
});

describe('les sept fiches illustrées (R5)', () => {
  it('chaque fiche de FICHES porte un identifiant présent au registre', () => {
    expect(FICHES.length).toBeGreaterThan(0);
    for (const fiche of FICHES) {
      expect(fiche.illustration, `${fiche.id} : sans illustration`).toBeDefined();
      expect(illustrationPatientConnue(fiche.illustration!), `${fiche.id} : ${fiche.illustration} absent du registre`).toBe(true);
    }
  });

  it('un dessin par fiche, jamais le même pour deux fiches', () => {
    const dessins = FICHES.map((f) => ILLUSTRATIONS_PATIENT[f.illustration!].Dessin);
    expect(new Set(dessins).size).toBe(FICHES.length);
    const rendus = FICHES.map((f) => renderToStaticMarkup(createElement(IllustrationPatient, { id: f.illustration })));
    expect(new Set(rendus).size).toBe(FICHES.length);
  });

  it('chaque écran de fiche montre son dessin, et chaque ligne de la liste sa vignette', () => {
    const liste = listeFiches();
    for (const fiche of FICHES) {
      expect(ecranFiche(fiche.id), fiche.id).toContain(`data-illustration="${fiche.illustration}"`);
      expect(ligne(liste, fiche.titre), fiche.id).toContain(`data-illustration="${fiche.illustration}"`);
    }
  });

  it('l’illustration d’essai de T1 a quitté le registre', () => {
    expect(illustrationPatientConnue('essai')).toBe(false);
  });
});

describe('la table des illustrations', () => {
  it('chaque entrée a un dessin et un recadrage carré dans la boîte de l’écran', () => {
    for (const [id, { vignette }] of Object.entries(ILLUSTRATIONS_PATIENT)) {
      const [x, y, l, h] = vignette.split(' ').map(Number);
      expect(l, id).toBe(h);
      expect(x, id).toBeGreaterThanOrEqual(0);
      expect(y, id).toBeGreaterThanOrEqual(0);
      expect(x + l, id).toBeLessThanOrEqual(320);
      expect(y + h, id).toBeLessThanOrEqual(196);
    }
  });

  it('aucun dessin n’écrit de texte, ni ne charge une image', () => {
    for (const [id] of Object.entries(ILLUSTRATIONS_PATIENT)) {
      for (const vignette of [false, true]) {
        const html = renderToStaticMarkup(createElement(IllustrationPatient, { id, vignette }));
        expect(html, id).toMatch(/<svg/);
        expect(html, id).not.toMatch(/<text|<img|<image|href=/);
      }
    }
  });
});

describe('les règles du CSS des illustrations', () => {
  function regles(css: string): Array<{ selecteur: string; corps: string }> {
    const sansCommentaires = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const sansKeyframes = sansCommentaires.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
    return [...sansKeyframes.matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map((m) => ({ selecteur: m[1].trim(), corps: m[2] }));
  }

  it('« réduire les animations » coupe tout, d’une seule règle', () => {
    expect(cssIllustrations).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.anime,\s*\.anime \* \{\s*animation: none !important;\s*\}\s*\}/,
    );
  });

  it('toute animation se pose sous `.anime` : rien ne bouge hors du cadre d’un écran (vignettes comprises)', () => {
    const animees = regles(cssIllustrations).filter(({ corps }) => /\banimation(?:-name)?\s*:\s*(?!none)/.test(corps));
    for (const { selecteur } of animees) {
      for (const partie of selecteur.split(',')) expect(partie.trim()).toMatch(/^\.anime\b/);
    }
  });
});
