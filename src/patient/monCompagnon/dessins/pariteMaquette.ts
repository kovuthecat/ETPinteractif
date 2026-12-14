/**
 * Outils de TEST, jamais importés par l'app : la source de la maquette évaluée telle quelle, et la
 * normalisation qui compare un rendu React à ses chaînes SVG. Partagés par `generes.test.tsx` (P14/S1 :
 * les fichiers générés égalent la source) et `DessinCompagnon.test.tsx` (P14/S2 : le composant égale
 * `composer`), pour qu'une seule normalisation fasse foi.
 *
 * La normalisation RÉORDONNE sans rien retirer (espaces entre balises, ordre des attributs, `<x/>`
 * contre `<x></x>`, forme du `style`, noms de classes du module ramenés à ceux de la source) : toute
 * balise, tout attribut et toute valeur restent comparés.
 *
 * Lecture par `?raw`, sans `node:fs` ; la source est évaluée par `new Function`.
 */
import sourceMaquette from '../../../../design/maquettes/compagnon-v2-dessins.cjs?raw';
import type { SourceDessins } from '../../../../scripts/compagnons/convertir.mjs';
import mouvements from './mouvements.module.css';

export const DESSINS = new Function(`${sourceMaquette}; return DESSINS;`)() as SourceDessins;

/** Les vingt-quatre compagnons de la source, avec leur famille, dans l'ordre de la maquette. */
export const COMPAGNONS_SOURCE = DESSINS.FAMILLES.flatMap((f) => f.compagnons.map((cp) => ({ ...cp, famille: f.id })));

/** Toutes les chaînes SVG de la source (stades, accessoires, décors). */
const TOUTES_LES_SOURCES = [
  ...COMPAGNONS_SOURCE.flatMap((cp) => [1, 2, 3, 4, 5].map((st) => cp.dessin(st))),
  ...Object.values(DESSINS.SERIES).flatMap((serie) => serie.map((a) => a[1])),
  ...Object.values(DESSINS.DECORS).flatMap((d) => d.map((x) => x[1])),
];

/** Les classes de la source (`m-*`, `tige`), et le nom que le module CSS leur donne. */
export const CLASSES_SOURCE = [
  ...new Set(TOUTES_LES_SOURCES.flatMap((svg) => [...svg.matchAll(/class="([^"]+)"/g)].map((m) => m[1]))),
];
const VERS_SOURCE = new Map(CLASSES_SOURCE.map((c) => [mouvements[c], c]));

function classeSource(valeur: string): string {
  return valeur
    .split(/\s+/)
    .filter(Boolean)
    .map((c) => VERS_SOURCE.get(c) ?? c)
    .join(' ');
}

/** `a: b ;c:d;` → `a:b;c:d` (ordre des déclarations conservé). */
function styleNormalise(valeur: string): string {
  return valeur
    .split(';')
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const k = d.indexOf(':');
      return `${d.slice(0, k).trim()}:${d.slice(k + 1).trim()}`;
    })
    .join(';');
}

const BALISE = /<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g;

/**
 * Forme canonique d'un fragment SVG/HTML. Réordonne, ne retire rien : du texte hors balise ou une
 * balise illisible font échouer, au lieu d'être ignorés.
 */
export function canonique(html: string): string {
  let sortie = '';
  let fin = 0;
  for (const m of html.matchAll(BALISE)) {
    const entre = html.slice(fin, m.index);
    if (entre.trim()) throw new Error(`texte hors balise : « ${entre} »`);
    fin = m.index + m[0].length;
    const [, fermante, balise, brut, autoFermante] = m;
    if (fermante) {
      sortie += `</${balise}>`;
      continue;
    }
    const attributs = [...brut.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, nom, valeur]): [string, string] => [
      nom,
      nom === 'style' ? styleNormalise(valeur) : nom === 'class' ? classeSource(valeur) : valeur,
    ]);
    attributs.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
    sortie += `<${balise}${attributs.map(([n, v]) => ` ${n}="${v}"`).join('')}>${autoFermante ? `</${balise}>` : ''}`;
  }
  if (html.slice(fin).trim()) throw new Error(`texte hors balise : « ${html.slice(fin)} »`);
  return sortie;
}

/** `var(--c<n>)` → la teinte de la palette ; une variable absente de la palette fait échouer. */
export function resoudre(html: string, palette: Readonly<Record<string, string>>): string {
  return html.replace(/var\((--c\d+)\)/g, (_, nom: string) => {
    const valeur = palette[nom];
    if (valeur === undefined) throw new Error(`variable ${nom} absente de la palette`);
    return valeur;
  });
}
