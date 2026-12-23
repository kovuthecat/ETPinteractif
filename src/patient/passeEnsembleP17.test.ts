/**
 * Passe d'ensemble du plan P17 (S8, T1) : ce que les sessions S5, S6 et S7 ont fait chacune dans leur
 * coin, vérifié ensemble. Les contrôles déjà tenus par un test de leur module (données anciennes,
 * sauvegarde et effacement des craintes, consultation inchangée) sont cités au bilan de
 * `plans/P17/S8.md` ; ne sont écrits ici que les trous que la passe a trouvés :
 *
 *  1. les premiers pas par objectif suivent le tableau de la décision du 2026-12-15, lu dans le doc ;
 *  2. R9 et `controlerTextes` sur les textes neufs que les tests de module ne parcouraient pas (l'outil
 *     « Mes raisons », la phrase de « Je dépasse mes craintes » dans Outils, les deux pas de départ) ;
 *  3. chaque écran des deux modules se passe (un geste de sortie, jamais une saisie exigée).
 *
 * Rendu en chaîne (pas de navigateur) ; l'enchaînement et l'écriture à chaque saisie sont dans
 * `motivations/rendu.test.tsx` et `craintes/rendu.test.tsx`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import decision from '../../docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md?raw';
import { aplatirTextes, controlerTexte, controlerTextes } from '../content/tabac/controleTextes';
import { OUTILS } from '../content/tabac/outils';
import * as contenuCraintes from './craintes/contenu';
import JeDepasseMesCraintes, { type Etape } from './craintes/JeDepasseMesCraintes';
import { basculerCrainte, CLE_CRAINTES, CRAINTES_VIDES, ecrireCraintes } from './craintes/craintes';
import * as textesCraintes from './craintes/textes';
import { DOMAINES } from './motivations/domaines';
import { CLE_MOTIVATIONS } from './motivations/motivations';
import ParcoursMotivations, { type EtapeMotivations } from './motivations/ParcoursMotivations';
import * as textesMotivations from './motivations/textes';
import { OBJECTIFS, type Objectif } from './objectif/objectif';
import { PREMIERS_PAS } from './ouverture/premiersPas';
import { SOUS_TITRE_CRAINTES } from './situations/PatientSituations';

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

/** Texte visible d'un rendu : sans balise, entités remises en caractères. */
function lu(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;| /g, ' ')
    .replace(/\s+/g, ' ');
}

// ---------------------------------------------------------------------------------------
// 1. Premiers pas : le tableau de la décision
// ---------------------------------------------------------------------------------------

describe('les premiers pas suivent le tableau de la décision du 2026-12-15 (§3)', () => {
  const ETIQUETTES: Array<[RegExp, Objectif]> = [
    [/^Je prépare un arrêt$/, 'prepare'],
    [/^Je diminue$/, 'diminue'],
    [/^J['’]ai arrêté$/, 'arrete'],
  ];

  /** Les trois lignes du tableau « Objectif déclaré | Mes motivations | Je dépasse mes craintes ». */
  const lignes = decision
    .split('\n')
    .filter((l) => l.startsWith('|'))
    .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()))
    .filter((cellules) => ETIQUETTES.some(([motif]) => motif.test(cellules[0] ?? '')));

  it('le tableau est bien lu : trois objectifs, deux colonnes de module chacun', () => {
    expect(lignes).toHaveLength(3);
    for (const cellules of lignes) expect(cellules).toHaveLength(3);
  });

  it.each(ETIQUETTES.map(([motif, objectif]) => [objectif, motif] as const))(
    '« %s » : un pas pour chaque module que le tableau dit « premier pas », aucun pour les autres',
    (objectif, motif) => {
      const [, motivations, craintes] = lignes.find((c) => motif.test(c[0]))!;
      const types = PREMIERS_PAS[objectif].pas.map((p) => p.cible.type);
      // « premier pas » d'un côté ; « pas proposé d'office » de l'autre : jamais une autre valeur.
      for (const cellule of [motivations, craintes]) expect(cellule).toMatch(/^(premier pas|pas proposé d['’]office)$/);
      expect(types.filter((t) => t === 'motivations'), 'Mes motivations').toHaveLength(motivations === 'premier pas' ? 1 : 0);
      expect(types.filter((t) => t === 'craintes'), 'Je dépasse mes craintes').toHaveLength(craintes === 'premier pas' ? 1 : 0);
    },
  );

  it('les trois objectifs du code sont ceux du tableau, ni un de plus ni un de moins', () => {
    // « Je n'y suis pas encore » (P18) est postérieure à ce tableau : ses pas sont tenus par
    // `premiersPas.test.ts` (Mes motivations, Je dépasse mes craintes, « Pourquoi c'est si dur »).
    expect(ETIQUETTES.map(([, o]) => o).sort()).toEqual(OBJECTIFS.filter((o) => o !== 'reflexion').sort());
  });
});

// ---------------------------------------------------------------------------------------
// 2. R9 et contrôle des textes, sur ce que les tests de module ne parcouraient pas
// ---------------------------------------------------------------------------------------

/** R9 : jamais ce que le tabac apporte, jamais d'avantages ni d'inconvénients mis en regard. */
const R9: Array<[string, RegExp]> = [
  ['ce que le tabac m’apporte', /m['’]apporte/i],
  ['avantages', /avantages?/i],
  ['inconvénients', /inconvénients?/i],
  ['balance, pour et contre', /balance|pour et (le )?contre/i],
];
/** Les phrases promises, que les deux modules ne disent jamais (décision, « Règles à tenir »). */
const PROMESSES: Array<[string, RegExp]> = [
  ['promesse', /vous ne grossirez pas|vous y arriverez|feront tenir|vous ne reprendrez|cette fois sera la bonne/i],
  ['injonction', /\bil faut\b|vous devez/i],
];

/** Les textes neufs de P17 hors des deux dossiers de module (S7). */
function textesDeBranchement(): Record<string, string[]> {
  const mesRaisons = OUTILS.find((o) => o.id === 'outil-mes-raisons');
  expect(mesRaisons, 'l’outil « Mes raisons » existe').toBeDefined();
  const nouveauxPas = (objectif: Objectif) =>
    PREMIERS_PAS[objectif].pas
      .filter((p) => p.cible.type === 'motivations' || p.cible.type === 'craintes')
      .flatMap((p) => [p.titre, p.texte]);
  return {
    'outil « Mes raisons »': aplatirTextes({ ...mesRaisons, preuve: undefined }),
    'phrase sous « Je dépasse mes craintes », racine de Mes outils': [SOUS_TITRE_CRAINTES],
    // « Je n'y suis pas encore » (P18) n'a pas de phrase d'entrée.
    'entrées des premiers pas': OBJECTIFS.flatMap((o) => PREMIERS_PAS[o].entree ?? []),
    'deux pas de départ, « je prépare »': nouveauxPas('prepare'),
    'deux pas de départ, « je diminue »': nouveauxPas('diminue'),
    'un pas de départ, « j’ai arrêté »': nouveauxPas('arrete'),
  };
}

describe('R9 et `controlerTextes`, sur les textes neufs hors des deux modules', () => {
  it('le relevé n’est pas vide : chaque groupe porte des textes', () => {
    for (const [groupe, textes] of Object.entries(textesDeBranchement())) {
      expect(textes.length, groupe).toBeGreaterThan(0);
      for (const t of textes) expect(t.trim(), groupe).not.toBe('');
    }
  });

  it('aucune infraction aux interdits communs (dose, durée, promesse de traitement, tournure d’observation…)', () => {
    for (const [groupe, textes] of Object.entries(textesDeBranchement())) {
      expect(controlerTextes(textes), groupe).toEqual([]);
    }
  });

  it('R9 : aucun avantage du tabac, aucune balance, aucune promesse', () => {
    for (const [groupe, textes] of Object.entries(textesDeBranchement())) {
      for (const t of textes) {
        for (const [regle, motif] of [...R9, ...PROMESSES]) expect(motif.test(t), `${groupe} — ${regle} : ${t}`).toBe(false);
      }
    }
  });

  it('le garde-fou voit une infraction (il n’est pas vide)', () => {
    expect(controlerTexte('Prenez 21 mg par jour.').length).toBeGreaterThan(0);
    expect(R9.some(([, motif]) => motif.test('Ce que le tabac m’apporte, et ses avantages.'))).toBe(true);
  });

  it('les deux dossiers de module, entiers, passent le même crible (textes, contenu, domaines)', () => {
    const tout = [textesMotivations, DOMAINES, textesCraintes, contenuCraintes];
    expect(controlerTextes(tout)).toEqual([]);
    const chaines = aplatirTextes(tout);
    expect(chaines.length).toBeGreaterThan(150);
    for (const t of chaines) for (const [regle, motif] of R9) expect(motif.test(t), `${regle} : ${t}`).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------
// 3. Chaque écran se passe
// ---------------------------------------------------------------------------------------

/** Un bouton nommé `libelle`, présent et non désactivé dans ce rendu. */
function boutonActif(html: string, libelle: string): boolean {
  const balises = [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)];
  return balises.some(([, attributs, contenu]) => lu(contenu).trim() === libelle && !/\bdisabled\b/.test(attributs));
}

describe('« Mes motivations » : chaque écran se passe', () => {
  const rien = () => {};
  const raisons = ['Ma santé', 'Mes proches', 'Le budget'];

  function rendre(etape: EtapeMotivations): string {
    (globalThis.localStorage as Storage).setItem(CLE_MOTIVATIONS, JSON.stringify({ raisons, noteImportance: '', noteConfiance: '' }));
    return renderToStaticMarkup(createElement(ParcoursMotivations, { onBack: rien, etape }));
  }

  it.each<[string, EtapeMotivations]>([
    ['explorer', { temps: 'explorer' }],
    ['préciser', { temps: 'preciser', rang: 0 }],
    ['le plus important', { temps: 'essentiel' }],
  ])('« %s » : « Passer » et « Retour » sont là et ne sont pas désactivés', (_nom, etape) => {
    const html = rendre(etape);
    expect(boutonActif(html, textesMotivations.PASSER)).toBe(true);
    expect(boutonActif(html, textesMotivations.RETOUR)).toBe(true);
  });

  it('sans raison notée, « Suivant » attend une raison mais « Passer » reste actif (le détecteur voit un bouton désactivé)', () => {
    const html = renderToStaticMarkup(createElement(ParcoursMotivations, { onBack: rien, etape: { temps: 'explorer' } }));
    expect(boutonActif(html, textesMotivations.SUIVANT)).toBe(false);
    expect(boutonActif(html, textesMotivations.PASSER)).toBe(true);
  });

  it('la carte et la vue « Modifier » se quittent par « Retour »', () => {
    for (const etape of [{ temps: 'carte' }, { temps: 'modifier' }] as EtapeMotivations[]) {
      expect(boutonActif(rendre(etape), textesMotivations.RETOUR), etape.temps).toBe(true);
    }
  });

  it('sans raison notée, la carte atteinte par « Passer » garde « Retour » et le retour aux trois temps', () => {
    const etape: EtapeMotivations = { temps: 'carte', apresParcours: true };
    const html = renderToStaticMarkup(createElement(ParcoursMotivations, { onBack: rien, etape }));
    expect(boutonActif(html, textesMotivations.RETOUR)).toBe(true);
    expect(boutonActif(html, `${textesMotivations.REPASSER} ›`)).toBe(true);
  });

  it('aucun champ n’est obligatoire : ni « required » ni « aria-required » dans aucun écran', () => {
    for (const etape of [{ temps: 'explorer' }, { temps: 'preciser', rang: 0 }, { temps: 'essentiel' }, { temps: 'carte' }] as EtapeMotivations[]) {
      expect(rendre(etape), etape.temps).not.toMatch(/\brequired\b|aria-required/);
    }
  });
});

describe('« Je dépasse mes craintes » : chaque écran se passe', () => {
  function rendre(etape: Etape): string {
    ecrireCraintes(basculerCrainte(CRAINTES_VIDES, 'poids'));
    return renderToStaticMarkup(createElement(JeDepasseMesCraintes, { onBack: () => {}, onOuvrirRenvoi: () => {}, etape }));
  }

  it.each<[string, Etape, string]>([
    ['introduction (relue comme le choix)', { nom: 'introduction' }, textesCraintes.PREFERE_PASSER],
    ['choix', { nom: 'choix' }, textesCraintes.PREFERE_PASSER],
    ['choix, l’autre sortie', { nom: 'choix' }, textesCraintes.AUCUNE_CRAINTE],
    ['une crainte ouverte', { nom: 'ouverte', cle: 'poids' }, textesCraintes.REVENIR],
    ['écrire la sienne', { nom: 'ecrire' }, textesCraintes.ANNULER],
  ])('« %s » : « Retour » et « %s » (sortie sans rien écrire) sont là', (_nom, etape, sortie) => {
    const html = rendre(etape);
    expect(boutonActif(html, textesCraintes.RETOUR)).toBe(true);
    expect(boutonActif(html, sortie)).toBe(true);
  });

  it('la liste de ses craintes se quitte par « Retour » ; « Continuer » n’est jamais exigé', () => {
    expect(boutonActif(rendre({ nom: 'liste' }), textesCraintes.RETOUR)).toBe(true);
  });

  it('une ligne « ce que je ferai » n’est pas obligatoire : « Garder » reste actif, champ vide', () => {
    const html = rendre({ nom: 'ouverte', cle: 'poids' });
    expect(boutonActif(html, textesCraintes.GARDER)).toBe(true);
    expect(html).not.toMatch(/\brequired\b|aria-required/);
  });

  it('la clé de stockage est celle qu’efface « Tout effacer » (préfixe de l’app patient)', () => {
    expect(CLE_CRAINTES.startsWith('etp.patient.')).toBe(true);
  });
});
