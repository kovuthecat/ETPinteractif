/**
 * Les images des substituts dans l'app patient (plan P20/S2) : les produits de « Les cinq formes »
 * (T1) et le carrousel des étapes de la fiche d'une forme (T2). Rendu en chaîne
 * (`renderToStaticMarkup`), sans navigateur : le défilement lui-même se vérifie à l'écran (N1).
 * Les légendes se comparent au fichier de décision, lu sur le disque, jamais à une copie ici.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { trouverDossier } from '../../content/tabac/dossiers';
import { FORMES_DATA, type FormeId } from '../../content/tabac/substituts';
import decision from '../../../docs/decisions/2026-12-19-app-patient-integration-illustrations.md?raw';
import PatientSubstituts from './PatientSubstituts';
import { ETAPES_SUBSTITUT } from './etapesSubstitut.ts';

const FORME_IDS = Object.keys(FORMES_DATA) as FormeId[];
const LISTEES: FormeId[] = ['patch', 'gomme', 'pastille', 'sublingual', 'spray'];
const rien = () => {};

/** Existence d'un fichier sur le disque : `getBuiltinModule`, comme les autres tests de lecture de fichiers voisins. */
function existe(cheminRelatif: string): boolean {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { existsSync: (chemin: URL) => boolean };
  return fs.existsSync(new URL(cheminRelatif, import.meta.url));
}

function rendre(props: { liste?: 'substituts' | null; forme?: string | null; onOpenDossier?: (id: string) => void }): string {
  return renderToStaticMarkup(
    createElement(PatientSubstituts, {
      liste: props.liste ?? null,
      onOpenListe: rien,
      forme: props.forme ?? null,
      onOpenForme: rien,
      onBack: rien,
      onOpenSection: rien,
      onOpenFiche: rien,
      onOpenDossier: props.onOpenDossier,
    }),
  );
}

const texte = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');

describe('« Les cinq formes » : les produits en images validées (T1)', () => {
  it('chaque forme a son image sur le disque, et la liste rend ce fichier', () => {
    const html = rendre({ liste: 'substituts' });
    for (const forme of LISTEES) {
      expect(existe(`../../../public/patient/illustrations/produits/produit-${forme}.webp`), forme).toBe(true);
      expect(html, forme).toContain(`src="${import.meta.env.BASE_URL}patient/illustrations/produits/produit-${forme}.webp"`);
    }
    expect(html).not.toContain('illustrations/tabac/');
  });

  it('le texte de remplacement du produit reste le libellé de la forme', () => {
    const html = rendre({ liste: 'substituts' });
    for (const forme of LISTEES) {
      expect(html, forme).toContain(`alt="${FORMES_DATA[forme].label}"`);
    }
  });
});

describe('la vapoteuse, à part (P23/S1)', () => {
  const produits = (html: string) => [...html.matchAll(/produits\/produit-([a-z]+)\.webp/g)].map((m) => m[1]);
  /** Libellés des boutons, « Retour » compris, dans l'ordre. */
  const boutons = (html: string) => [...html.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => texte(m[1]).trim());

  it('cinq cartes, dans l\'ordre, et la vapoteuse n\'en est pas une', () => {
    const html = rendre({ liste: 'substituts', onOpenDossier: rien });
    expect(produits(html)).toEqual(LISTEES);
    expect(boutons(html)).toEqual(['Retour', ...LISTEES.map((f) => FORMES_DATA[f].label), 'La vapoteuse']);
  });

  it('sans rappel d\'ouverture de dossier : cinq cartes, pas de ligne', () => {
    const html = rendre({ liste: 'substituts' });
    expect(boutons(html)).toEqual(['Retour', ...LISTEES.map((f) => FORMES_DATA[f].label)]);
    expect(texte(html)).not.toMatch(/vapoteuse/i);
  });

  it('la ligne ouvre le dossier « vapoteuse », qui existe', () => {
    const ouverts: string[] = [];
    const arbre = PatientSubstituts({
      liste: 'substituts',
      onOpenListe: rien,
      forme: null,
      onOpenForme: rien,
      onBack: rien,
      onOpenSection: rien,
      onOpenFiche: rien,
      onOpenDossier: (id) => ouverts.push(id),
    });
    const enfants = (arbre.props as { children: unknown[] }).children;
    const ligne = enfants.at(-1) as { type: string; props: { onClick: () => void } };
    expect(ligne.type).toBe('button');
    ligne.props.onClick();
    expect(ouverts).toEqual(['vapoteuse']);
    expect(trouverDossier('vapoteuse')).toBeDefined();
  });
});

describe('la fiche d\'une forme : le carrousel des étapes (T2)', () => {
  it('chaque forme a au moins deux étapes, et chaque fichier existe', () => {
    for (const forme of FORME_IDS) {
      const etapes = ETAPES_SUBSTITUT[forme];
      expect(etapes.length, forme).toBeGreaterThanOrEqual(2);
      etapes.forEach((etape, i) => {
        expect(etape.fichier, forme).toBe(`substitut-${forme}-${i + 1}`);
        expect(existe(`../../../public/patient/illustrations/substituts/${etape.fichier}.webp`), etape.fichier).toBe(true);
      });
    }
  });

  it('chaque légende figure mot pour mot dans la décision, sous la forme qui la porte', () => {
    const debut = decision.indexOf('## Légendes des étapes');
    expect(debut).toBeGreaterThan(-1);
    const legendes = decision.slice(debut);
    const TITRES: Record<FormeId, string> = {
      patch: '**Patch**',
      gomme: '**Gomme**',
      pastille: '**Pastille**',
      sublingual: '**Comprimé sublingual**',
      spray: '**Spray buccal**',
      vapoteuse: '**Vapoteuse**',
    };
    const places = FORME_IDS.map((f) => ({ forme: f, debut: legendes.indexOf(TITRES[f]) }));
    for (const p of places) expect(p.debut, p.forme).toBeGreaterThan(-1);
    for (const { forme, debut: d } of places) {
      // Le bloc d'une forme court jusqu'au titre suivant (ou à la fin de la section).
      const suivant = places.map((p) => p.debut).filter((x) => x > d);
      const fin = suivant.length > 0 ? Math.min(...suivant) : legendes.length;
      const bloc = legendes.slice(d, fin);
      ETAPES_SUBSTITUT[forme].forEach((etape, i) => {
        expect(bloc, etape.legende).toContain(`${i + 1}. ${etape.legende}`);
      });
    }
    // Le nombre d'étapes de chaque forme est celui de la décision : 3 + 3 + 2 + 2 + 3 + 2 = 15.
    expect(FORME_IDS.reduce((n, f) => n + ETAPES_SUBSTITUT[f].length, 0)).toBe(15);
  });

  it('la fiche du patch montre ses trois légendes, « Étape 1 / 3 » et le précédent désactivé', () => {
    const html = rendre({ forme: 'patch' });
    const t = texte(html);
    ETAPES_SUBSTITUT.patch.forEach((etape, i) => {
      expect(t).toContain(`${i + 1}. ${etape.legende}`);
      expect(html).toContain(`src="${import.meta.env.BASE_URL}patient/illustrations/substituts/${etape.fichier}.webp"`);
    });
    expect(html).toContain('aria-label="Étapes : Patch (24 h / 16 h)"');
    expect(t).toContain('Étape 1 / 3');
    expect(html).toMatch(/<button[^>]*aria-label="Étape précédente"[^>]*disabled/);
    expect(html).not.toMatch(/<button[^>]*aria-label="Étape suivante"[^>]*disabled/);
    // Les images des étapes sont décoratives : la légende est écrite dessous.
    expect(html).toMatch(/<img src="[^"]*substitut-patch-1\.webp" alt=""/);
  });

  it('l\'ancien schéma d\'une forme (PNG de la consultation) n\'est plus servi', () => {
    for (const forme of FORME_IDS) {
      expect(rendre({ forme }), forme).not.toContain('illustrations/tabac/');
    }
  });

  it('les listes « À faire » et « À éviter » sont toujours rendues, sous le carrousel', () => {
    for (const forme of FORME_IDS) {
      const html = rendre({ forme });
      const t = texte(html);
      expect(t, forme).toContain('À faire');
      expect(t, forme).toContain('À éviter');
      for (const item of FORMES_DATA[forme].bonnesPratiques) expect(t, item).toContain(item);
      expect(html.indexOf('À faire'), forme).toBeGreaterThan(html.indexOf('Étape précédente'));
    }
  });
});
