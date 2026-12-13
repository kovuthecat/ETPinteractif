// Cœur PUR du portage des dessins des compagnons (P14/S1) : source de la maquette → fichiers TSX.
// Aucun `node:`, aucun accès disque : le test `src/patient/monCompagnon/dessins/generes.test.tsx`
// l'appelle sous Vitest pour vérifier que les fichiers commités sont à jour. L'écriture sur disque
// est faite par `scripts/generer-compagnons.mjs`.
//
// Le SVG de la source est régulier (`path`, `circle`, `ellipse`, `rect`, `g`, attributs entre
// guillemets doubles) : le convertisseur s'écrit à la main. Une balise, un attribut, une classe ou
// une propriété de style inconnus le font ÉCHOUER — un oubli ignoré en silence se verrait comme un
// dessin amputé.

export const EN_TETE =
  '// GÉNÉRÉ par `scripts/generer-compagnons.mjs` — ne pas éditer, relancer `npm run generer:compagnons`.\n';

const BALISES = new Set(['path', 'circle', 'ellipse', 'rect', 'g']);

/** Attribut SVG de la source → nom de la prop React. `class` et `style` sont traités à part. */
const ATTRIBUTS = {
  d: 'd',
  fill: 'fill',
  'fill-opacity': 'fillOpacity',
  opacity: 'opacity',
  stroke: 'stroke',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  transform: 'transform',
  cx: 'cx',
  cy: 'cy',
  r: 'r',
  rx: 'rx',
  ry: 'ry',
  x: 'x',
  y: 'y',
  width: 'width',
  height: 'height',
};

/** Propriétés admises dans `style="…"` (posées par le helper `anim` de la source). */
const STYLES = {
  'transform-origin': 'transformOrigin',
  'animation-delay': 'animationDelay',
};

/** Classes de la source : les mouvements `m-*` et la tige des plantes. */
const CLASSE = /^(?:m-[a-z]+|tige)$/;

const BALISE = /<(\/?)([a-zA-Z][\w-]*)((?:\s+[a-zA-Z][\w:-]*="[^"]*")*)\s*(\/?)>/y;
const ATTRIBUT = /\s+([a-zA-Z][\w:-]*)="([^"]*)"/g;

function echec(message, svg, position) {
  const extrait = svg.slice(Math.max(0, position - 40), position + 60);
  throw new Error(`convertir : ${message} — près de « ${extrait} »`);
}

/**
 * Chaîne SVG → arbre `{ balise, attributs: [[nom, valeur]], enfants }[]`. Seuls des espaces sont
 * admis entre les balises ; une balise non refermée ou mal refermée fait échouer.
 */
export function analyser(svg) {
  const racine = { balise: null, attributs: [], enfants: [] };
  const pile = [racine];
  let i = 0;
  while (i < svg.length) {
    const espaces = /\s*/y;
    espaces.lastIndex = i;
    espaces.exec(svg);
    i = espaces.lastIndex;
    if (i >= svg.length) break;
    BALISE.lastIndex = i;
    const m = BALISE.exec(svg);
    if (!m) echec('texte ou balise illisible', svg, i);
    const [, fermante, balise, brut, autoFermante] = m;
    if (!BALISES.has(balise)) echec(`balise inconnue <${balise}>`, svg, i);
    if (fermante) {
      if (brut.trim() || autoFermante) echec(`balise fermante mal formée </${balise}>`, svg, i);
      const ouverte = pile.pop();
      if (pile.length === 0 || ouverte.balise !== balise) echec(`</${balise}> ne referme pas la balise ouverte`, svg, i);
    } else {
      const attributs = [];
      const vus = new Set();
      for (const [, nom, valeur] of brut.matchAll(ATTRIBUT)) {
        if (vus.has(nom)) echec(`attribut ${nom} en double`, svg, i);
        vus.add(nom);
        if (nom !== 'class' && nom !== 'style' && !(nom in ATTRIBUTS)) echec(`attribut inconnu ${nom}`, svg, i);
        attributs.push([nom, valeur]);
      }
      const noeud = { balise, attributs, enfants: [] };
      pile[pile.length - 1].enfants.push(noeud);
      if (!autoFermante) pile.push(noeud);
    }
    i = BALISE.lastIndex;
  }
  if (pile.length !== 1) echec(`<${pile[pile.length - 1].balise}> jamais refermée`, svg, svg.length);
  return racine.enfants;
}

function chaineTs(valeur) {
  if (/['\\\n]/.test(valeur)) throw new Error(`convertir : valeur non sûre dans une chaîne TS : ${valeur}`);
  return `'${valeur}'`;
}

function propStyle(valeur) {
  const paires = valeur
    .split(';')
    .map((x) => x.trim())
    .filter(Boolean)
    .map((decl) => {
      const k = decl.indexOf(':');
      if (k < 0) throw new Error(`convertir : déclaration de style illisible « ${decl} »`);
      const prop = decl.slice(0, k).trim();
      const val = decl.slice(k + 1).trim();
      if (!(prop in STYLES)) throw new Error(`convertir : propriété de style inconnue ${prop}`);
      return `${STYLES[prop]}: ${chaineTs(val)}`;
    });
  return `style={{ ${paires.join(', ')} }}`;
}

/** Arbre → lignes JSX indentées. `etat.mouvements` passe à vrai si une classe est émise. */
function jsx(noeuds, retrait, etat) {
  const lignes = [];
  for (const { balise, attributs, enfants } of noeuds) {
    const props = attributs.map(([nom, valeur]) => {
      if (nom === 'class') {
        if (!CLASSE.test(valeur)) throw new Error(`convertir : classe inconnue « ${valeur} »`);
        etat.mouvements = true;
        return `className={mouvements['${valeur}']}`;
      }
      if (nom === 'style') return propStyle(valeur);
      if (valeur.includes('"')) throw new Error(`convertir : guillemet dans ${nom}`);
      return `${ATTRIBUTS[nom]}="${valeur}"`;
    });
    const ouverture = `<${balise}${props.map((p) => ` ${p}`).join('')}`;
    if (enfants.length === 0) {
      lignes.push(`${retrait}${ouverture} />`);
    } else {
      lignes.push(`${retrait}${ouverture}>`);
      lignes.push(...jsx(enfants, `${retrait}  `, etat));
      lignes.push(`${retrait}</${balise}>`);
    }
  }
  return lignes;
}

/** Un fragment JSX `<>…</>` pour une chaîne SVG, indenté à `retrait`. */
function fragment(svg, retrait, etat) {
  const enfants = analyser(svg);
  if (enfants.length === 0) throw new Error('convertir : dessin vide');
  return [`<>`, ...jsx(enfants, `${retrait}  `, etat), `${retrait}</>`].join('\n');
}

const echapper = (texte) => texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Clés de couleur d'un compagnon : l'union des clés de ses deux tables (en minuscules, dans l'ordre
 * de la première puis de la seconde). `egales` dit si les deux tables ont les mêmes clés.
 */
export function clesDeCouleur(tables) {
  const listes = tables.map((t) => Object.keys(t).map((k) => k.toLowerCase()));
  const cles = [...new Set(listes.flat())];
  const egales = listes.every((l) => l.length === cles.length && cles.every((k) => l.includes(k)));
  return { cles, egales };
}

/** Teinte d'une table pour une clé, comparée sans casse ; la teinte d'origine si la table ne la change pas. */
function teinte(table, cle) {
  const trouvee = Object.keys(table).find((k) => k.toLowerCase() === cle);
  return trouvee === undefined ? cle : table[trouvee];
}

/** Dans un stade : chaque teinte clé devient `var(--c<n>)` (comparaison insensible à la casse). */
export function variabiliser(svg, cles) {
  return cles.reduce((acc, cle, n) => acc.replace(new RegExp(echapper(cle), 'gi'), `var(--c${n})`), svg);
}

/** Les trois palettes : origine, `COULEURS[id][0]`, `COULEURS[id][1]`. */
export function palettes(tables, cles) {
  const origine = Object.fromEntries(cles.map((k, n) => [`--c${n}`, k]));
  return [origine, ...tables.map((t) => Object.fromEntries(cles.map((k, n) => [`--c${n}`, teinte(t, k)])))];
}

const identifiant = (id) => id.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const majuscule = (mot) => mot.charAt(0).toUpperCase() + mot.slice(1);
const commentaire = (texte) => texte.replace(/\*\//g, '* /');

function enTeteModule(etat) {
  return EN_TETE + (etat.mouvements ? "import mouvements from '../mouvements.module.css';\n" : '') + '\n';
}

function fichierCompagnon(DESSINS, cp) {
  const etat = { mouvements: false };
  const tables = DESSINS.COULEURS[cp.id];
  if (!Array.isArray(tables) || tables.length !== 2) throw new Error(`convertir : COULEURS['${cp.id}'] doit avoir deux tables`);
  const { cles } = clesDeCouleur(tables);
  const serie = DESSINS.SERIES[cp.id];
  if (!Array.isArray(serie) || serie.length !== 3) throw new Error(`convertir : SERIES['${cp.id}'] doit avoir trois accessoires`);

  const stades = [1, 2, 3, 4, 5].map(
    (st) => `    // Stade ${st}\n    ${fragment(variabiliser(cp.dessin(st), cles), '    ', etat)},`,
  );
  const accessoires = serie.map(
    ([nom, svg, surTige]) =>
      `    // ${commentaire(nom)}\n    {\n      element: ${fragment(svg, '      ', etat)},\n      surTige: ${surTige ? 'true' : 'false'},\n    },`,
  );
  const lesPalettes = palettes(tables, cles).map(
    (p, n) =>
      `    // ${n === 0 ? 'Origine' : `Couleur ${n}`}\n    { ${Object.entries(p).map(([k, v]) => `${chaineTs(k)}: ${chaineTs(v)}`).join(', ')} },`,
  );
  const corps = [
    `/** ${commentaire(cp.nom)} (${cp.id}) : cinq stades, trois accessoires, trois palettes. */`,
    'export default {',
    '  stades: [',
    ...stades,
    '  ],',
    '  accessoires: [',
    ...accessoires,
    '  ],',
    '  palettes: [',
    ...lesPalettes,
    '  ],',
    '};',
    '',
  ].join('\n');
  return enTeteModule(etat) + corps;
}

function fichierDecors(DESSINS, famille) {
  const etat = { mouvements: false };
  const decors = DESSINS.DECORS[famille.id];
  if (!Array.isArray(decors) || decors.length !== 3) throw new Error(`convertir : DECORS['${famille.id}'] doit avoir trois décors`);
  const elements = decors.map(([nom, svg]) => `  // ${commentaire(nom)}\n  ${fragment(svg, '  ', etat)},`);
  const corps = [
    `/** Décors de la famille « ${commentaire(famille.nom)} » (${famille.id}), peints derrière le compagnon. */`,
    'export default [',
    ...elements,
    '];',
    '',
  ].join('\n');
  return enTeteModule(etat) + corps;
}

function fichierIndex(DESSINS) {
  const compagnons = DESSINS.FAMILLES.flatMap((f) => f.compagnons);
  const imports = [
    ...compagnons.map((cp) => `import ${identifiant(cp.id)} from './${cp.id}';`),
    ...DESSINS.FAMILLES.map((f) => `import decors${majuscule(f.id)} from './decors-${f.id}';`),
  ];
  return [
    EN_TETE + "import type { ReactElement } from 'react';",
    ...imports,
    '',
    '/** Un accessoire : son dessin, et s’il se pose sur la tige (il bouge alors avec elle). */',
    'export interface AccessoireGenere {',
    '  readonly element: ReactElement;',
    '  readonly surTige: boolean;',
    '}',
    '',
    '/**',
    ' * Un compagnon : ses cinq stades (1 à 5), dont les teintes sont des variables `--c<n>` ; ses trois',
    ' * accessoires dans l’ordre de la maquette ; ses trois palettes (origine, couleur 1, couleur 2), à',
    ' * poser en variables CSS sur le `<svg>`.',
    ' */',
    'export interface DessinGenere {',
    '  readonly stades: readonly ReactElement[];',
    '  readonly accessoires: readonly AccessoireGenere[];',
    '  readonly palettes: readonly Readonly<Record<string, string>>[];',
    '}',
    '',
    'export const DESSINS_GENERES = {',
    ...compagnons.map((cp) => `  '${cp.id}': ${identifiant(cp.id)},`),
    '} satisfies Record<string, DessinGenere>;',
    '',
    '/** Les trois décors de chaque famille, dans l’ordre de la maquette. */',
    'export const DECORS_GENERES = {',
    ...DESSINS.FAMILLES.map((f) => `  ${f.id}: decors${majuscule(f.id)},`),
    '} satisfies Record<string, readonly ReactElement[]>;',
    '',
  ].join('\n');
}

/**
 * Tous les fichiers de `src/patient/monCompagnon/dessins/generes/` : `{ [nomDeFichier]: contenu }`.
 * Sortie déterministe : l'ordre suit celui de la source.
 */
export function fichiersGeneres(DESSINS) {
  const fichiers = {};
  for (const famille of DESSINS.FAMILLES) {
    for (const cp of famille.compagnons) fichiers[`${cp.id}.tsx`] = fichierCompagnon(DESSINS, cp);
    fichiers[`decors-${famille.id}.tsx`] = fichierDecors(DESSINS, famille);
  }
  fichiers['index.ts'] = fichierIndex(DESSINS);
  return fichiers;
}
