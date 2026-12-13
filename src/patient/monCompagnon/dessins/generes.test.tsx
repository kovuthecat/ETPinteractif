/**
 * Les dessins générés (P14/S1) : à jour avec la source de la maquette, identiques à elle, et la
 * feuille des mouvements vise bien ce qu'ils dessinent.
 *
 * - « À jour » : le convertisseur (scripts/compagnons/convertir.mjs, pur) appliqué à la source donne,
 *   octet pour octet, les fichiers commités de generes/. Un fichier retouché à la main ou une source
 *   modifiée sans relancer `npm run generer:compagnons` fait rougir ce test.
 * - « Parité » : le HTML rendu par React de chaque stade, accessoire et décor égale la chaîne SVG de la
 *   source, après une normalisation qui RÉORDONNE sans rien retirer (espaces entre balises, ordre des
 *   attributs, `<x/>` contre `<x></x>`, forme du `style`, noms de classes du module ramenés à ceux de
 *   la source). Toute balise, tout attribut et toute valeur restent comparés.
 *
 * Lecture par `?raw` / `import.meta.glob`, sans `node:fs` (comme grapheImports.test.ts) ; la source
 * de la maquette est évaluée telle quelle (`new Function`), dans ./pariteMaquette.
 */
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { analyser, EN_TETE, fichiersGeneres } from '../../../../scripts/compagnons/convertir.mjs';
import { DECORS_GENERES, DESSINS_GENERES, type DessinGenere } from './generes/index';
import mouvements from './mouvements.module.css';
import { CLASSES_SOURCE, COMPAGNONS_SOURCE as COMPAGNONS, DESSINS, canonique, resoudre } from './pariteMaquette';

/**
 * Source brute de la feuille des mouvements. Vitest ne traite pas le CSS : un import `?raw` (ou
 * `import.meta.glob` en `?raw`) d'une feuille rend un objet vide (mesuré). Lecture directe, par le
 * chargeur de modules intégrés de Node, sans dépendre des types de `node:fs` (absents du tsconfig de
 * l'app) — comme `src/patient/dossiers/rendu.test.tsx`.
 */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8');
}
const feuille = lireFichier('./mouvements.module.css');

const COMMITES = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('./generes/*', { query: '?raw', import: 'default', eager: true }),
  ).map(([chemin, contenu]) => [chemin.slice('./generes/'.length), contenu]),
);

const GENERES = DESSINS_GENERES as Record<string, DessinGenere>;
const DECORS = DECORS_GENERES as Record<string, readonly ReactElement[]>;

/* La normalisation (canonique, resoudre) vit dans ./pariteMaquette : DessinCompagnon.test.tsx s'en sert aussi. */

const rendre = (element: ReactElement) => renderToStaticMarkup(element);

/* ───────── À jour ───────── */

describe('les fichiers générés sont à jour', () => {
  const attendus = fichiersGeneres(DESSINS);

  it('même liste de fichiers des deux côtés (24 compagnons, 4 décors, un index)', () => {
    expect(Object.keys(COMMITES).sort()).toEqual(Object.keys(attendus).sort());
    expect(Object.keys(attendus)).toHaveLength(29);
  });

  it('chaque fichier commité égale, octet pour octet, ce que produit le script', () => {
    for (const [nom, contenu] of Object.entries(attendus)) expect(COMMITES[nom], nom).toBe(contenu);
  });

  it("chaque fichier porte l'en-tête « GÉNÉRÉ … ne pas éditer »", () => {
    for (const [nom, contenu] of Object.entries(COMMITES)) expect(contenu.startsWith(EN_TETE), nom).toBe(true);
  });
});

/* ───────── Parité ───────── */

describe('parité avec la maquette', () => {
  const compte = { stades: 0, recolores: 0, accessoires: 0, decors: 0, palettes: 0 };

  for (const cp of COMPAGNONS) {
    it(`${cp.id} (${cp.nom}) : cinq stades, deux couleurs, trois accessoires`, () => {
      const genere = GENERES[cp.id];
      expect(genere, cp.id).toBeDefined();
      expect(genere.stades).toHaveLength(5);
      expect(genere.accessoires).toHaveLength(3);
      expect(genere.palettes).toHaveLength(3);
      compte.palettes += genere.palettes.length;

      // Palette d'origine : chaque stade égale dessin(stade).
      genere.stades.forEach((stade, i) => {
        expect(canonique(resoudre(rendre(stade), genere.palettes[0])), `${cp.id} stade ${i + 1}`).toBe(
          canonique(cp.dessin(i + 1)),
        );
        compte.stades += 1;
      });

      // Couleurs 1 et 2 : le stade 5 égale ce que `composer` recolore.
      for (const couleur of [0, 1] as const) {
        expect(canonique(resoudre(rendre(genere.stades[4]), genere.palettes[couleur + 1])), `${cp.id} couleur ${couleur + 1}`).toBe(
          canonique(DESSINS.composer(cp.id, cp.famille, cp.dessin, { couleur })),
        );
        compte.recolores += 1;
      }

      // Accessoires : même dessin, même ordre, même pose sur la tige.
      DESSINS.SERIES[cp.id].forEach(([nom, svg, surTige], i) => {
        const acc = genere.accessoires[i];
        expect(canonique(rendre(acc.element)), `${cp.id} ${nom}`).toBe(canonique(svg));
        expect(acc.surTige, `${cp.id} ${nom} sur la tige`).toBe(Boolean(surTige));
        compte.accessoires += 1;
      });

      // Tout à la fois : décors derrière, forme, accessoires devant (sur la tige s'il le faut).
      const tige = (html: string) => `<g class="${mouvements.tige}">${html}</g>`;
      const ensemble =
        DECORS[cp.famille].map(rendre).join('') +
        rendre(genere.stades[4]).replace(/var\((--c\d+)\)/g, (_, n: string) => genere.palettes[0][n]) +
        genere.accessoires.map((a) => (a.surTige ? tige(rendre(a.element)) : rendre(a.element))).join('');
      expect(canonique(ensemble), `${cp.id} ensemble`).toBe(
        canonique(DESSINS.composer(cp.id, cp.famille, cp.dessin, { acc: [0, 1, 2], decor: [0, 1, 2] })),
      );
    });
  }

  for (const famille of DESSINS.FAMILLES) {
    it(`décors de la famille ${famille.id}`, () => {
      const decors = DECORS[famille.id];
      expect(decors).toHaveLength(3);
      DESSINS.DECORS[famille.id].forEach(([nom, svg], i) => {
        expect(canonique(rendre(decors[i])), `${famille.id} ${nom}`).toBe(canonique(svg));
        compte.decors += 1;
      });
    });
  }

  it('les palettes reprennent les tables de la maquette, origine comprise', () => {
    for (const cp of COMPAGNONS) {
      const [origine, ...couleurs] = GENERES[cp.id].palettes;
      const cles = Object.values(origine);
      DESSINS.COULEURS[cp.id].forEach((table, k) => {
        expect(Object.keys(table).sort(), cp.id).toEqual([...cles].sort());
        const attendu = Object.fromEntries(cles.map((cle, n) => [`--c${n}`, table[cle]]));
        expect(couleurs[k], `${cp.id} couleur ${k + 1}`).toEqual(attendu);
      });
    }
  });

  it('a tout comparé : 120 stades, 48 recolorés, 72 accessoires, 12 décors, 72 palettes', () => {
    expect(compte).toEqual({ stades: 120, recolores: 48, accessoires: 72, decors: 12, palettes: 72 });
  });
});

/* ───────── Convertisseur ───────── */

describe('le convertisseur refuse ce qu’il ne connaît pas', () => {
  it('une balise ou un attribut inconnus le font échouer', () => {
    expect(() => analyser('<text x="1">a</text>')).toThrow();
    expect(() => analyser('<use href="#a"/>')).toThrow();
    expect(() => analyser('<path d="M0 0" filter="url(#f)"/>')).toThrow();
    expect(() => analyser('<g><path d="M0 0"/>')).toThrow();
    expect(analyser('<g transform="x"><path d="M0 0" fill="#fff" /></g>')).toHaveLength(1);
  });
});

/* ───────── Mouvements ───────── */

interface Regle {
  selecteurs: string[];
  declarations: Array<[string, string]>;
}

/** Lecteur CSS minimal : règles de premier niveau, blocs @media (règles) et @keyframes (déclarations). */
function lireFeuille(css: string) {
  const regles: Regle[] = [];
  const media: Array<{ condition: string; regles: Regle[] }> = [];
  const keyframes = new Map<string, Array<[string, string]>>();

  const declarations = (corps: string): Array<[string, string]> =>
    corps
      .split(';')
      .map((d) => d.trim())
      .filter(Boolean)
      .map((d) => {
        const k = d.indexOf(':');
        return [d.slice(0, k).trim(), d.slice(k + 1).trim()];
      });

  function blocs(texte: string): Array<{ prelude: string; corps: string }> {
    const sortie: Array<{ prelude: string; corps: string }> = [];
    let i = 0;
    while (i < texte.length) {
      const ouvre = texte.indexOf('{', i);
      if (ouvre < 0) {
        if (texte.slice(i).trim()) throw new Error(`CSS illisible : ${texte.slice(i)}`);
        break;
      }
      let profondeur = 1;
      let j = ouvre + 1;
      while (profondeur > 0) {
        if (j >= texte.length) throw new Error('accolade non refermée');
        if (texte[j] === '{') profondeur += 1;
        if (texte[j] === '}') profondeur -= 1;
        j += 1;
      }
      sortie.push({ prelude: texte.slice(i, ouvre).trim(), corps: texte.slice(ouvre + 1, j - 1) });
      i = j;
    }
    return sortie;
  }

  const regle = ({ prelude, corps }: { prelude: string; corps: string }): Regle => ({
    selecteurs: prelude.split(',').map((s) => s.trim().replace(/\s+/g, ' ')),
    declarations: declarations(corps),
  });

  for (const bloc of blocs(css.replace(/\/\*[\s\S]*?\*\//g, ''))) {
    if (bloc.prelude.startsWith('@keyframes')) {
      keyframes.set(
        bloc.prelude.slice('@keyframes'.length).trim(),
        blocs(bloc.corps).flatMap((etape) => declarations(etape.corps)),
      );
    } else if (bloc.prelude.startsWith('@media')) {
      media.push({ condition: bloc.prelude, regles: blocs(bloc.corps).map(regle) });
    } else {
      regles.push(regle(bloc));
    }
  }
  return { regles, media, keyframes };
}

describe('la feuille des mouvements', () => {
  const { regles, media, keyframes } = lireFeuille(feuille);
  const anime = (r: Regle) => r.declarations.some(([p, v]) => p === 'animation' && v !== 'none');
  const classesGenerees = [
    ...new Set(Object.values(COMMITES).flatMap((c) => [...c.matchAll(/mouvements\['([^']+)'\]/g)].map((m) => m[1]))),
  ].sort();

  it('les fichiers générés utilisent exactement les classes de la source', () => {
    expect(classesGenerees).toEqual([...CLASSES_SOURCE].sort());
    expect(classesGenerees).toContain('tige');
    expect(classesGenerees.length).toBeGreaterThan(10);
  });

  it('chaque classe m-* et tige utilisée a une règle qui l’anime', () => {
    for (const classe of classesGenerees) {
      const motif = new RegExp(`\\.${classe}(?![\\w-])`);
      const trouvee = regles.some((r) => anime(r) && r.selecteurs.some((s) => motif.test(s)));
      expect(trouvee, `.${classe} sans animation`).toBe(true);
    }
  });

  it('chaque [data-id] et [data-famille] de la feuille désigne un compagnon ou une famille générés', () => {
    const selecteurs = [...regles, ...media.flatMap((m) => m.regles)].flatMap((r) => r.selecteurs).join('\n');
    const ids = [...selecteurs.matchAll(/\[data-id="([^"]+)"\]/g)].map((m) => m[1]);
    const familles = [...selecteurs.matchAll(/\[data-famille="([^"]+)"\]/g)].map((m) => m[1]);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect(Object.keys(DESSINS_GENERES), id).toContain(id);
    for (const f of familles) expect(Object.keys(DECORS_GENERES), f).toContain(f);
  });

  it('les keyframes n’animent que transform et opacity', () => {
    expect(keyframes.size).toBeGreaterThan(10);
    for (const [nom, decls] of keyframes) {
      expect(decls.length, nom).toBeGreaterThan(0);
      for (const [propriete] of decls) expect(['transform', 'opacity'], `${nom} : ${propriete}`).toContain(propriete);
    }
  });

  it('toute règle qui pose une animation commence par .anime (rien ne bouge hors d’un svg animé)', () => {
    for (const r of regles) {
      const pose = r.declarations.some(([p, v]) => p.startsWith('animation') && v !== 'none');
      if (pose) for (const s of r.selecteurs) expect(s.startsWith('.anime'), s).toBe(true);
    }
  });

  it('« moins de mouvement » coupe chaque sélecteur animé', () => {
    const reduit = media.filter((m) => /prefers-reduced-motion:\s*reduce/.test(m.condition));
    expect(reduit).toHaveLength(1);
    const coupes = new Set(
      reduit[0].regles
        .filter((r) => r.declarations.some(([p, v]) => p === 'animation' && v === 'none'))
        .flatMap((r) => r.selecteurs),
    );
    const animes = regles.filter(anime).flatMap((r) => r.selecteurs);
    expect(animes.length).toBeGreaterThan(10);
    for (const s of animes) expect(coupes.has(s), s).toBe(true);
  });
});

/* ───────── Garde-fous ───────── */

describe('garde-fous des fichiers générés', () => {
  it('aucun <use, href, url(, <text ni <script', () => {
    for (const [nom, contenu] of Object.entries(COMMITES)) {
      for (const interdit of ['<use', 'href', 'url(', '<text', '<script', 'dangerouslySetInnerHTML']) {
        expect(contenu.includes(interdit), `${nom} contient ${interdit}`).toBe(false);
      }
    }
  });
});
