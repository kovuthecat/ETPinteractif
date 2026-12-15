import { describe, expect, it } from 'vitest';

/**
 * Le mode sombre de l'app patient (plan P16/S8) : `sombre.css` redéfinit les jetons de couleur de
 * `src/styles/tokens.css` sous `prefers-color-scheme: dark`. Ce test calcule, en sombre, le rapport
 * de contraste WCAG de chaque paire qui porte un texte (seuil 4,5) ou un signe (seuil 3), en lisant
 * les feuilles réelles : jetons, règles ciblées de `sombre.css`, et les règles des feuilles du
 * patient qui posent une couleur sur une autre. Une paire qui échoue se corrige dans `sombre.css`,
 * jamais en baissant un seuil ni en retirant la paire.
 *
 * Les couleurs semi-transparentes sont composées sur ce qu'elles recouvrent (mélange en sRGB,
 * comme le navigateur) : `--color-text-soft` n'a de contraste que posé sur un fond.
 *
 * Lecture des feuilles par le chargeur de modules intégrés de Node : `?raw` ne s'applique pas aux
 * CSS sous Vitest (même procédé que `illustrations/rendu.test.tsx`).
 */

function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

// --- couleurs : lecture, composition, luminance, contraste ---------------------------------------

type Rgb = [number, number, number]; // sRGB encodé, 0..1
interface Couleur {
  rgb: Rgb;
  alpha: number;
}

const borner = (v: number) => Math.min(1, Math.max(0, v));
const encoder = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const lineariser = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/** oklch → sRGB (formules publiques de Björn Ottosson), hors gamut ramené dans [0, 1]. */
function depuisOklch(l: number, c: number, h: number): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const l3 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m3 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s3 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
    -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
    -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3,
  ].map((v) => encoder(borner(v))) as Rgb;
}

function lireCouleur(texte: string): Couleur {
  const t = texte.trim().toLowerCase();
  if (t === 'transparent') return { rgb: [0, 0, 0], alpha: 0 };
  let m = t.match(/^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+)\s*)?\)$/);
  if (m) return { rgb: depuisOklch(Number(m[1]) / 100, Number(m[2]), Number(m[3])), alpha: m[4] === undefined ? 1 : Number(m[4]) };
  m = t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    const hex = m[1].length === 3 ? [...m[1]].map((x) => x + x).join('') : m[1];
    return { rgb: [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb, alpha: 1 };
  }
  m = t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/);
  if (m) return { rgb: [m[1], m[2], m[3]].map((v) => Number(v) / 255) as Rgb, alpha: m[4] === undefined ? 1 : Number(m[4]) };
  if (t === 'white') return { rgb: [1, 1, 1], alpha: 1 };
  throw new Error(`couleur illisible : « ${texte} »`);
}

/** Pose une couleur (éventuellement transparente) sur un fond opaque. */
function poser(dessus: Couleur, dessous: Rgb): Rgb {
  return dessus.rgb.map((v, i) => v * dessus.alpha + dessous[i] * (1 - dessus.alpha)) as Rgb;
}

/** Aplatit une pile de calques, du dessus vers le dessous ; le dernier doit être opaque. */
function aplatir(calques: string[]): Rgb {
  const fond = lireCouleur(calques[calques.length - 1]);
  if (fond.alpha !== 1) throw new Error(`le dernier calque doit être opaque : ${calques.join(' sur ')}`);
  let rgb = fond.rgb;
  for (let i = calques.length - 2; i >= 0; i--) rgb = poser(lireCouleur(calques[i]), rgb);
  return rgb;
}

/** Luminance relative WCAG 2.x. */
function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map(lineariser);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function rapport(a: Rgb, b: Rgb): number {
  const [clair, fonce] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (clair + 0.05) / (fonce + 0.05);
}

/** Contraste d'une encre posée sur une pile de fonds (du dessus vers le dessous). */
function contraste(encre: string, fonds: string[]): number {
  const fond = aplatir(fonds);
  return rapport(poser(lireCouleur(encre), fond), fond);
}

// --- feuilles : règles, variables ---------------------------------------------------------------

const sansCommentaires = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/** Contenu (entre accolades) du premier bloc ouvert par `entete`. */
function blocApres(css: string, entete: string): string {
  const debut = css.indexOf(entete);
  if (debut < 0) return '';
  const ouvre = css.indexOf('{', debut);
  let profondeur = 0;
  for (let i = ouvre; i < css.length; i++) {
    if (css[i] === '{') profondeur++;
    else if (css[i] === '}' && --profondeur === 0) return css.slice(ouvre + 1, i);
  }
  throw new Error(`accolade non fermée après ${entete}`);
}

/** La feuille privée de ses blocs @media / @supports / @keyframes. */
function horsArobases(css: string): string {
  let sortie = css;
  for (;;) {
    const debut = sortie.search(/@(media|supports|keyframes)[^{]*\{/);
    if (debut < 0) return sortie;
    let profondeur = 0;
    let fin = sortie.indexOf('{', debut);
    for (; fin < sortie.length; fin++) {
      if (sortie[fin] === '{') profondeur++;
      else if (sortie[fin] === '}' && --profondeur === 0) break;
    }
    sortie = sortie.slice(0, debut) + sortie.slice(fin + 1);
  }
}

type Declarations = Map<string, string>;
interface Regle {
  selecteur: string;
  declarations: Declarations;
}

function regles(css: string): Regle[] {
  return [...sansCommentaires(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({
    selecteur: m[1].trim().replace(/\s+/g, ' '),
    declarations: new Map(
      m[2]
        .split(';')
        .map((d) => d.trim())
        .filter((d) => d.includes(':'))
        .map((d) => [d.slice(0, d.indexOf(':')).trim(), d.slice(d.indexOf(':') + 1).trim()] as [string, string]),
    ),
  }));
}

function regle(css: string, selecteur: string): Declarations | undefined {
  return regles(css).find((r) => r.selecteur === selecteur)?.declarations;
}

const TOKENS = sansCommentaires(lireFichier('../styles/tokens.css'));
const GLOBAL = sansCommentaires(lireFichier('../styles/global.css'));
const SOMBRE = sansCommentaires(lireFichier('./sombre.css'));
const SOMBRE_MEDIA = blocApres(SOMBRE, '@media (prefers-color-scheme: dark)');
const SOMBRE_RACINE = horsArobases(SOMBRE);

const VARIABLES_CLAIR = new Map([
  ...[...(regle(TOKENS, ':root') ?? new Map())].filter(([p]) => p.startsWith('--')),
  ...[...(regle(SOMBRE_RACINE, ':root') ?? new Map())].filter(([p]) => p.startsWith('--')),
]);
const VARIABLES_NUIT = new Map([...(regle(SOMBRE_MEDIA, ':root') ?? new Map())].filter(([p]) => p.startsWith('--')));
const VARIABLES_SOMBRE = new Map([...VARIABLES_CLAIR, ...VARIABLES_NUIT]);

/** Remplace chaque `var(--x)` (ou `var(--x, repli)`) par sa valeur, récursivement. */
function resoudre(valeur: string, variables: Map<string, string> = VARIABLES_SOMBRE, locales = new Map<string, string>()): string {
  const v = valeur.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (_, nom: string, repli?: string) => {
    const trouvee = locales.get(nom) ?? variables.get(nom) ?? repli;
    if (trouvee === undefined) throw new Error(`variable non définie : ${nom}`);
    return resoudre(trouvee, variables, locales);
  });
  return v.trim();
}

/** Les jetons de couleur de tokens.css (rayons, tailles, espacements exclus). */
const JETONS_COULEUR = [...(regle(TOKENS, ':root') ?? new Map()).keys()].filter((p) => /^--(color|shadow)-/.test(p));

/** Une déclaration d'une feuille du patient (chemin depuis src/patient/), pour une règle donnée. */
function declaration(feuille: string, selecteur: string, propriete: string): string {
  const d = regle(lireFichier(`./${feuille}`), selecteur)?.get(propriete);
  if (d === undefined) throw new Error(`${feuille} : ${selecteur} n'a pas de ${propriete}`);
  return d;
}

/** En sombre, la déclaration effective d'une règle de global.css : la règle ciblée de sombre.css d'abord. */
function declarationGlobale(selecteur: string, propriete: string): string {
  const d = regle(SOMBRE_MEDIA, selecteur)?.get(propriete) ?? regle(GLOBAL, selecteur)?.get(propriete);
  if (d === undefined) throw new Error(`global.css : ${selecteur} n'a pas de ${propriete}`);
  return d;
}

// --- les paires contrôlées, en sombre ------------------------------------------------------------

const TEXTE = 4.5;
const SIGNE = 3;
const j = (nom: string) => resoudre(`var(${nom})`);

interface Paire {
  nom: string;
  encre: string;
  fonds: string[]; // du dessus vers le dessous ; le dernier est opaque
  seuil: number;
}

const FOND = j('--color-bg');
const SURFACE = j('--color-surface');
/** Les fonds où un texte se pose : fond, surface, verre sur fond, chaque teinte douce sur fond et sur surface. */
const FONDS_TEXTE: Array<[string, string[]]> = [
  ['--color-bg', [FOND]],
  ['--color-surface', [SURFACE]],
  ['--color-surface-glass sur --color-bg', [j('--color-surface-glass'), FOND]],
  ...['--color-nav-soft', '--color-confort-soft', '--color-toxique-soft', '--color-vigilance-soft'].flatMap(
    (t): Array<[string, string[]]> => [
      [`${t} sur --color-bg`, [j(t), FOND]],
      [`${t} sur --color-surface`, [j(t), SURFACE]],
    ],
  ),
];

const PAIRES_JETONS: Paire[] = [
  // texte, texte doux, texte de légende : sur chaque fond
  ...['--color-text', '--color-text-soft', '--color-text-faint'].flatMap((encre) =>
    FONDS_TEXTE.map(([nomFond, fonds]) => ({ nom: `${encre} sur ${nomFond}`, encre: j(encre), fonds, seuil: TEXTE })),
  ),
  // chaque sémantique forte sur fond et sur surface
  ...(
    [
      ['--color-nav', TEXTE],
      ['--color-confort-strong', TEXTE],
      ['--color-toxique', TEXTE],
      ['--color-vigilance', TEXTE],
      ['--color-confort', SIGNE], // filets, remplissages, contours : un signe, jamais un texte
    ] as Array<[string, number]>
  ).flatMap(([encre, seuil]) =>
    (
      [
        ['--color-bg', [FOND]],
        ['--color-surface', [SURFACE]],
      ] as Array<[string, string[]]>
    ).map(([nomFond, fonds]) => ({ nom: `${encre} sur ${nomFond}`, encre: j(encre), fonds, seuil })),
  ),
  // une sémantique sur sa propre teinte douce (pastilles, chips), posée sur la surface (le pire cas)
  { nom: '--color-nav sur --color-nav-soft', encre: j('--color-nav'), fonds: [j('--color-nav-soft'), SURFACE], seuil: TEXTE },
  { nom: '--color-confort-strong sur --color-confort-soft', encre: j('--color-confort-strong'), fonds: [j('--color-confort-soft'), SURFACE], seuil: TEXTE },
  { nom: '--color-toxique sur --color-toxique-soft', encre: j('--color-toxique'), fonds: [j('--color-toxique-soft'), SURFACE], seuil: TEXTE },
  // le « + » de « Noter une cigarette » et la pastille ambre de l'ouverture : un signe
  { nom: '--color-vigilance sur --color-vigilance-soft (signe)', encre: j('--color-vigilance'), fonds: [j('--color-vigilance-soft'), SURFACE], seuil: SIGNE },
];

/** Les paires des règles réelles : une encre (souvent écrite en dur au départ) sur un fond plein. */
const PAIRES_REGLES: Paire[] = [
  // global.css, avec la règle ciblée de sombre.css
  {
    nom: 'global.css .btn--primary : texte sur --color-nav',
    encre: resoudre(declarationGlobale('.btn--primary', 'color')),
    fonds: [resoudre(declarationGlobale('.btn--primary', 'background'))],
    seuil: TEXTE,
  },
  ...['--color-nav', '--color-confort', '--color-toxique', '--color-vigilance'].map((active) => ({
    nom: `global.css .activeDoubled::after : coche sur ${active}`,
    encre: resoudre(declarationGlobale('.activeDoubled::after', 'color')),
    fonds: [j(active)],
    seuil: SIGNE,
  })),
  {
    nom: 'global.css .chip--vigilance : texte sur --color-vigilance-soft',
    encre: resoudre(declarationGlobale('.chip--vigilance', '--chip-fg')),
    fonds: [resoudre(declarationGlobale('.chip--vigilance', '--chip-bg')), SURFACE],
    seuil: TEXTE,
  },
  // feuilles du patient : le blanc écrit en dur sur une couleur pleine
  ...(
    [
      ['espaces/BarreOnglets.module.css', '.envie', TEXTE],
      ['espaces/MesDonnees.module.css', '.btnDanger', TEXTE],
      ['carnet/PatientCarnet.module.css', '.btnDanger', TEXTE],
      ['objectif/reperes.module.css', '.jalon_atteint .rond', TEXTE],
      ['regarder/regarder.module.css', '.sonAllume', TEXTE],
      ['situations/PatientSituations.module.css', '.accuse', TEXTE],
    ] as Array<[string, string, number]>
  ).map(([feuille, selecteur, seuil]) => ({
    nom: `${feuille} ${selecteur}`,
    encre: resoudre(declaration(feuille, selecteur, 'color')),
    fonds: [resoudre(declaration(feuille, selecteur, 'background'))],
    seuil,
  })),
  // « Regarder » : le bouton du son et la phrase sur leur voile, au-dessus d'une scène peinte —
  // composés sur du noir, le pire cas d'une scène
  ...(
    [
      ['regarder/regarder.module.css', '.son'],
      ['regarder/regarder.module.css', '.phrase'],
    ] as Array<[string, string]>
  ).map(([feuille, selecteur]) => ({
    nom: `${feuille} ${selecteur} (voile sur la scène)`,
    encre: resoudre(declaration(feuille, selecteur, 'color')),
    fonds: [resoudre(declaration(feuille, selecteur, 'background')), '#000'],
    seuil: TEXTE,
  })),
  // Mon parcours : la coche de la pierre faite (couleur --color-surface) sur le vert fort
  {
    nom: 'espaces/MonParcours.module.css .marque (coche) sur la pierre faite',
    encre: resoudre(declaration('espaces/MonParcours.module.css', '.marque', 'color')),
    fonds: [resoudre(declaration('espaces/MonParcours.module.css', ".pierre[data-etat-pierre='faite'] > .marque", 'background'))],
    seuil: SIGNE,
  },
];

// --- les tests ----------------------------------------------------------------------------------

describe('le calcul du contraste', () => {
  it('noir sur blanc vaut 21, une couleur sur elle-même 1', () => {
    expect(contraste('#000', ['#fff'])).toBeCloseTo(21, 5);
    expect(contraste('#fff', ['#000'])).toBeCloseTo(21, 5);
    expect(contraste('oklch(48% 0.08 230)', ['oklch(48% 0.08 230)'])).toBeCloseTo(1, 5);
  });

  it('oklch : 0 % est le noir, 100 % le blanc ; une valeur connue retombe sur son hexadécimal', () => {
    expect(contraste('oklch(0% 0 0)', ['oklch(100% 0 0)'])).toBeCloseTo(21, 3);
    // --color-bg du clair, déjà écrit en hexadécimal dans src/patient/identite.ts (#fbf4ea)
    expect(contraste('oklch(97% 0.015 75)', ['#fbf4ea'])).toBeCloseTo(1, 2);
  });

  it('compose une couleur transparente sur son fond : texte doux sur fond + teinte verte du clair = 4,72 (tokens.css)', () => {
    const r = contraste('rgba(40, 30, 20, 0.66)', ['oklch(58% 0.09 145 / 0.16)', 'oklch(97% 0.015 75)']);
    expect(r).toBeCloseTo(4.72, 2);
    // transparent : ne change rien au fond
    expect(contraste('transparent', ['#fff'])).toBeCloseTo(1, 5);
  });
});

describe('sombre.css : chaque jeton a sa valeur de nuit', () => {
  it('les jetons de couleur de tokens.css sont bien lus (le test ne tourne pas à vide)', () => {
    expect(JETONS_COULEUR).toEqual(expect.arrayContaining(['--color-bg', '--color-text-soft', '--color-nav', '--shadow-1']));
    expect(JETONS_COULEUR.length).toBeGreaterThanOrEqual(20);
  });

  it('chaque jeton de couleur de tokens.css est redéfini sous prefers-color-scheme: dark', () => {
    const manquants = JETONS_COULEUR.filter((p) => !VARIABLES_NUIT.has(p));
    expect(manquants).toEqual([]);
  });

  it('la nuit déclare color-scheme: dark (contrôles natifs, barres de défilement)', () => {
    expect(regle(SOMBRE_MEDIA, ':root')?.get('color-scheme')).toBe('dark');
  });

  it('--color-vigilance garde sa valeur du clair (planche 8)', () => {
    expect(VARIABLES_NUIT.get('--color-vigilance')).toBe(VARIABLES_CLAIR.get('--color-vigilance'));
  });

  it('le fond est un brun très foncé, jamais le noir pur', () => {
    const fond = lireCouleur(FOND);
    expect(luminance(fond.rgb)).toBeGreaterThan(0);
    expect(luminance(fond.rgb)).toBeLessThan(0.02);
    expect(fond.rgb[0]).toBeGreaterThan(fond.rgb[2]); // plus de rouge que de bleu : brun, pas gris bleuté
  });

  it('en clair, les jetons propres au patient valent l’ancienne valeur écrite en dur', () => {
    expect(VARIABLES_CLAIR.get('--encre-sur-plein')).toBe('#fff');
    expect(VARIABLES_CLAIR.get('--encre-vigilance')).toBe('oklch(40% 0.11 70)');
    expect(resoudre('var(--encre-sur-clair)', VARIABLES_CLAIR)).toBe(VARIABLES_CLAIR.get('--color-text'));
  });

  it('patient/index.html : color-scheme et la couleur de barre de la nuit = --color-bg sombre', () => {
    const html = lireFichier('../../patient/index.html');
    expect(html).toContain('<meta name="color-scheme" content="light dark" />');
    expect(html).toMatch(/<meta name="theme-color" content="#fbf4ea" media="\(prefers-color-scheme: light\)" \/>/);
    const nuit = html.match(/<meta name="theme-color" content="(#[0-9a-f]{6})" media="\(prefers-color-scheme: dark\)" \/>/);
    expect(nuit).not.toBeNull();
    expect(contraste(nuit![1], [FOND])).toBeLessThan(1.01);
  });
});

describe('en sombre, chaque paire reste lisible', () => {
  it.each(PAIRES_JETONS.map((p) => [p.nom, p] as const))('jetons — %s', (_, p) => {
    expect(contraste(p.encre, p.fonds)).toBeGreaterThanOrEqual(p.seuil);
  });

  it.each(PAIRES_REGLES.map((p) => [p.nom, p] as const))('règles — %s', (_, p) => {
    expect(contraste(p.encre, p.fonds)).toBeGreaterThanOrEqual(p.seuil);
  });
});

describe('sombre.css reste au bundle patient', () => {
  const SOURCES = import.meta.glob<string>('/src/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true });
  const EXTENSIONS = ['', '.ts', '.tsx', '/index.ts', '/index.tsx'];
  const MOTIF_IMPORT = /(?:\bfrom|\bimport)\s*\(?\s*['"]([^'"]+)['"]/g;

  function normaliser(chemin: string): string {
    const sortie: string[] = [];
    for (const segment of chemin.split('/')) {
      if (segment === '' || segment === '.') continue;
      if (segment === '..') sortie.pop();
      else sortie.push(segment);
    }
    return `/${sortie.join('/')}`;
  }

  /** Tous les spécifieurs (résolus) des fichiers atteints depuis une entrée, CSS compris. */
  function importsAtteints(entree: string): Set<string> {
    const vus = new Set<string>([entree]);
    const specifieurs = new Set<string>();
    const aTraiter = [entree];
    while (aTraiter.length > 0) {
      const courant = aTraiter.pop()!;
      const dossier = courant.slice(0, courant.lastIndexOf('/'));
      for (const m of (SOURCES[courant] ?? '').matchAll(MOTIF_IMPORT)) {
        if (!m[1].startsWith('.')) continue;
        const base = normaliser(`${dossier}/${m[1]}`);
        specifieurs.add(base);
        const cible = EXTENSIONS.map((e) => base + e).find((c) => c in SOURCES);
        if (cible && !vus.has(cible)) {
          vus.add(cible);
          aTraiter.push(cible);
        }
      }
    }
    return specifieurs;
  }

  it('l’entrée du patient importe sombre.css, après global.css', () => {
    const source = SOURCES['/src/patient/main.tsx'];
    expect(importsAtteints('/src/patient/main.tsx').has('/src/patient/sombre.css')).toBe(true);
    expect(source.indexOf("'./sombre.css'")).toBeGreaterThan(source.indexOf("'../styles/global.css'"));
  });

  it('ni consultation.html ni l’entrée de la consultation (parcours d’imports) n’atteignent sombre.css', () => {
    const html = lireFichier('../../consultation.html');
    expect(html).toContain('src="/src/main.tsx"');
    expect(html).not.toContain('sombre');
    const atteints = [...importsAtteints('/src/main.tsx')];
    expect(atteints.length).toBeGreaterThan(30); // le parcours n'est pas vide
    expect(atteints.filter((s) => s.endsWith('/sombre.css'))).toEqual([]);
  });

  it('aucune feuille partagée n’importe sombre.css (global.css, tokens.css restent intacts)', () => {
    expect(GLOBAL).not.toContain('sombre');
    expect(TOKENS).not.toContain('sombre');
    expect(TOKENS).not.toContain('prefers-color-scheme');
    expect(GLOBAL).not.toContain('prefers-color-scheme');
  });
});
