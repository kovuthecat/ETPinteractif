/**
 * Les mots de « Mes pensées-pièges » : `contenu.ts` et `textes.ts`, contrôlés contre le doc d'autorité
 * `docs/patient/pensees-pieges.md` (G1 du 2026-12-19). Chaque texte qui vient du doc y figure mot pour
 * mot, entre guillemets ; les mots d'écran que le doc ne donne pas sont listés à part, et la liste est
 * vérifiée exacte ; aucun interdit de `controleTextes.ts`, aucun mot de jugement ni de suppression.
 */
import { describe, expect, it } from 'vitest';
import { aplatirTextes, controlerTexte, controlerTextes } from '../../content/tabac/controleTextes';
import * as contenu from './contenu';
import { GROUPES, REPONSE_DIMINUE } from './contenu';
import * as textes from './textes';

const DOC_BRUT = Object.values(
  import.meta.glob<string>('/docs/patient/pensees-pieges.md', { query: '?raw', import: 'default', eager: true }),
)[0];
const SOURCE_TEXTES = Object.values(
  import.meta.glob<string>('/src/patient/pensees/textes.ts', { query: '?raw', import: 'default', eager: true }),
)[0];

/** Le doc est coupé en lignes à la main : on compare sur des espaces normalisés. */
const normaliser = (s: string) => s.replace(/\s+/g, ' ');
const DOC = normaliser(DOC_BRUT);
const entreGuillemets = (texte: string) => `« ${normaliser(texte)} »`;

/** Les mots d'écran que le doc ne donne pas (plan P19/S1, T2 : maquette, sans commentaire de Thibault). */
const A_REVALIDER_ATTENDUS = [
  'Suivant',
  'Pensée {rang} sur {total}',
  'Ajouter une pensée',
  'Et',
  "Aucune réponse n'est encore gardée. Vous pouvez en préparer depuis Outils, dans « Mes pensées-pièges ».",
  'Retour',
];
const NOMS_A_REVALIDER = [
  'SUIVANT',
  'PENSEE_SUR_TOTAL',
  'AJOUTER_UNE_PENSEE',
  'TITRE_GROUPE_AUTRE',
  'AUCUNE_REPONSE_GARDEE',
  'RETOUR',
];

/**
 * Un texte composé de textes du doc : l'introduction de « Je n'y suis pas encore », et les deux fragments sans
 * chiffre du repère « à préparer » (le doc donne « 1 pensée à préparer » et « 2 pensées à préparer » ; la sortie
 * de `penseesAPreparer` est comparée au doc plus bas).
 */
const COMPOSES = ['INTRODUCTION_REFLEXION', 'A_PREPARER_SINGULIER', 'A_PREPARER_PLURIEL'];

/** Les textes d'écran écrits dans `textes.ts` (chaînes seulement). */
const TEXTES_ECRAN = Object.entries(textes).flatMap(([nom, v]): [string, string][] => (typeof v === 'string' ? [[nom, v]] : []));
/** Ce que `contenu.ts` donne à la personne : titres de groupe, pensées, réponses. */
const TEXTES_CONTENU: [string, string][] = [
  ...GROUPES.flatMap((g): [string, string][] => [
    [`groupe ${g.id}`, g.titre],
    ...g.pensees.map((p): [string, string] => [`pensée ${p.id}`, p.texte]),
    ...g.reponses.map((r, i): [string, string] => [`réponse ${g.id} n°${i + 1}`, r.texte]),
  ]),
  ['réponse « je diminue »', REPONSE_DIMINUE],
];

describe('les textes de « Mes pensées-pièges » sont ceux du doc, et seulement eux', () => {
  it('le doc est lu', () => {
    expect(DOC).toContain('Validé en G1 par Thibault le 2026-12-19');
    expect(SOURCE_TEXTES).toContain('export const TITRE_MODULE');
  });

  it('contenu : quatre titres de groupe, neuf pensées, neuf réponses et celle de « je diminue », chacun mot pour mot dans le doc', () => {
    expect(TEXTES_CONTENU).toHaveLength(4 + 9 + 9 + 1);
    for (const [nom, texte] of TEXTES_CONTENU) {
      expect(DOC.includes(entreGuillemets(texte)), `${nom} : ${texte}`).toBe(true);
    }
  });

  it('textes d’écran : chacun (hors « à revalider ») est mot pour mot dans le doc', () => {
    const doc = TEXTES_ECRAN.filter(([nom, texte]) => !COMPOSES.includes(nom) && !A_REVALIDER_ATTENDUS.includes(texte));
    expect(doc.map(([nom]) => nom).sort()).toEqual(
      [
        'AIDE_PENSEE_CARNET',
        'AUTRE_PENSEE',
        'CONSIGNE_NOTER_PENSEE',
        'EXEMPLE_PENSEE_CARNET',
        'FERMER',
        'GARDER',
        'INTRODUCTION',
        'INTRO_FIN_REFLEXION',
        'INVITE_NOTER_PENSEE',
        'INVITE_REPONSE',
        'JE_PEUX_ME_REPONDRE',
        'MODIFIER',
        'NOTER_UNE_PENSEE',
        'PENSEE_NOTEE',
        'PREFIXE_PENSEE_CARNET',
        'QUAND_JE_ME_DIS',
        'RAPPEL_REPONSE',
        'TITRE_MES_REPONSES',
        'TITRE_MODULE',
        'TITRE_PENSEE_CARNET',
      ].sort(),
    );
    for (const [nom, texte] of doc) expect(DOC.includes(entreGuillemets(texte)), `${nom} : ${texte}`).toBe(true);
  });

  it('le repère « à préparer » : la sortie de `penseesAPreparer` est celle du doc, au singulier et au pluriel', () => {
    expect(textes.penseesAPreparer(1)).toBe('1 pensée à préparer');
    expect(textes.penseesAPreparer(2)).toBe('2 pensées à préparer');
    for (const n of [1, 2]) {
      expect(DOC.includes(entreGuillemets(textes.penseesAPreparer(n))), textes.penseesAPreparer(n)).toBe(true);
    }
    // Les deux fragments seuls ne portent aucun chiffre : le contrôle des textes les lit sans exception.
    expect(textes.A_PREPARER_SINGULIER).not.toMatch(/\d/);
    expect(textes.A_PREPARER_PLURIEL).not.toMatch(/\d/);
    // La contre-épreuve : un compte que le doc ne donne pas n'y figure pas.
    expect(DOC.includes(entreGuillemets(textes.penseesAPreparer(3)))).toBe(false);
  });

  it('les textes neufs ne sont pas « à revalider » : validés en G1 le 2026-12-20', () => {
    const neufs = [
      textes.NOTER_UNE_PENSEE,
      textes.CONSIGNE_NOTER_PENSEE,
      textes.INVITE_NOTER_PENSEE,
      textes.FERMER,
      textes.PENSEE_NOTEE,
      textes.TITRE_PENSEE_CARNET,
      textes.EXEMPLE_PENSEE_CARNET,
      textes.AIDE_PENSEE_CARNET,
      textes.PREFIXE_PENSEE_CARNET,
    ];
    for (const texte of neufs) expect(textes.A_REVALIDER, texte).not.toContain(texte);
  });

  it('l’introduction de « Je n’y suis pas encore » ne change que la dernière phrase', () => {
    const debut = textes.INTRODUCTION.slice(0, textes.INTRODUCTION.indexOf('Le but'));
    expect(debut.startsWith('Voici des pensées')).toBe(true);
    expect(textes.INTRODUCTION_REFLEXION).toBe(`${debut}${textes.INTRO_FIN_REFLEXION}`);
    expect(textes.INTRODUCTION_REFLEXION).not.toBe(textes.INTRODUCTION);
  });

  it('une pensée de la liste n’est pas dans le doc par hasard : la contre-épreuve échoue sur un texte voisin', () => {
    expect(DOC.includes(entreGuillemets('Juste une, ça ne compte pas.'))).toBe(true);
    expect(DOC.includes(entreGuillemets('Juste une, ça compte.'))).toBe(false);
    expect(DOC.includes(entreGuillemets('Quand je suis stressée, il faut que je fume.'))).toBe(false);
  });
});

describe('les mots « à revalider (Thibault) »', () => {
  it('la liste est exacte', () => {
    expect([...textes.A_REVALIDER].sort()).toEqual([...A_REVALIDER_ATTENDUS].sort());
  });

  it('chacun est déclaré avec son repère `// à revalider (Thibault)`, et lui seul', () => {
    const declarations = SOURCE_TEXTES.split(/^export /m).slice(1);
    for (const nom of NOMS_A_REVALIDER) {
      const decl = declarations.find((d) => d.startsWith(`const ${nom}`));
      expect(decl, nom).toBeDefined();
      expect(decl, nom).toContain('// à revalider (Thibault)');
    }
    const reperes = declarations.filter((d) => d.includes('// à revalider (Thibault)'));
    expect(reperes).toHaveLength(NOMS_A_REVALIDER.length);
  });
});

describe('le contrôle des mots', () => {
  const TOUS = [...aplatirTextes(contenu), ...aplatirTextes(textes)];

  it('tout est lu : au moins soixante chaînes', () => {
    expect(TOUS.length).toBeGreaterThan(60);
  });

  it('`contenu` et `textes` entiers : aucune infraction aux interdits de controleTextes.ts', () => {
    expect(controlerTextes(contenu)).toEqual([]);
    expect(controlerTextes(textes)).toEqual([]);
  });

  /** Ce que l'outil ne dit jamais (doc : « Ce qu'aucun texte ne dit »). */
  const BANNIS: [string, RegExp][] = [
    ['faux', /\bfaux\b/i],
    ['illusion', /illusion/i],
    ['irrationnel', /irrationnel/i],
    ['distorsion', /distorsion/i],
    ['excuse', /excus/i],
    ['vous vous mentez', /vous vous mentez/i],
    ['chassez', /chass(?:ez|er)/i],
    ["n'y pensez plus", /n['’]y pensez plus/i],
    ['oubliez', /oubli(?:ez|er)/i],
    ['rechute', /rechut/i],
    ['échec', /[ée]chec/i],
    ['plus jamais', /plus jamais/i],
    ['tout est perdu', /tout est perdu/i],
    ['pourcentage', /%/],
    ['chiffre', /\d/],
  ];

  it.each(BANNIS)('aucune chaîne ne contient « %s »', (_nom, motif) => {
    for (const texte of TOUS) expect(motif.test(texte), texte).toBe(false);
  });

  it('R9 : aucune chaîne ne met en regard ce que le tabac apporte', () => {
    for (const texte of TOUS) {
      for (const motif of [/m['’]apporte/i, /avantages?/i, /inconvénients?/i]) expect(motif.test(texte), texte).toBe(false);
    }
  });

  it('le garde-fou n’est pas vide : il voit un interdit et un mot banni', () => {
    expect(controlerTexte('Prenez 21 mg par jour.').length).toBeGreaterThan(0);
    expect(BANNIS.some(([, motif]) => motif.test("C'est faux, c'est une illusion."))).toBe(true);
    expect(BANNIS.some(([, motif]) => motif.test('Oubliez cette pensée, vous avez 90 % de chances.'))).toBe(true);
  });
});
