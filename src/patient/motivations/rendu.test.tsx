/**
 * « Mes motivations » en parcours guidé et carte « Mes raisons » (P17/S5, T2). Rendu en chaîne
 * (`renderToStaticMarkup`), sans navigateur : les textes de chaque étape, l'écriture à chaque
 * saisie, la reprise après démontage, la carte en entier. Ce qui se voit (débordement à 360 px,
 * lisibilité) se juge au téléphone, à l'arrêt de la vague 5.
 *
 * Une saisie est simulée en appelant le gestionnaire que l'écran passe à son étape (aucun DOM
 * ici) ; la reprise est un **nouveau** rendu, qui relit l'appareil.
 */
import { createElement, isValidElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { controlerTextes } from '../../content/tabac/controleTextes';
import { CLE_OBJECTIF } from '../objectif/objectif';
import CarteMesRaisons from './CarteMesRaisons';
import { DOMAINES, DOMAINE_AUTRE_CHOSE } from './domaines';
import { TITRE_QUESTION } from '../questions/QuestionRepartie';
import MesMotivations, { A_REGLER } from './MesMotivations';
import { CLE_MOTIVATIONS, MOTIVATIONS_VIDES, lireMotivations, type Motivations } from './motivations';
import ParcoursMotivations, {
  etapeDEntree,
  etapePrecedente,
  etapeSuivante,
  normaliserEtape,
  type EtapeMotivations,
} from './ParcoursMotivations';
import * as TEXTES from './textes';
import {
  A_PISTES,
  A_QUESTION,
  A_QUESTION_ARRETE,
  A_TITRE,
  A_UNE_SEULE,
  B_AIDES,
  B_CHAMP,
  B_EXEMPLE,
  B_FACULTATIF,
  B_QUESTION,
  B_TITRE,
  C_AU_PLUS,
  C_CONSIGNE,
  C_FIN,
  C_NOMBRE,
  C_TITRE,
  D_MODIFIER,
  D_TITRE,
  E_AIDES,
  E_INTRO,
  PASSER,
  REPASSER,
  RETOUR,
  SUIVANT,
  TITRE_MODULE,
} from './textes';
const rien = () => {};

/** Lecture d'un fichier du dépôt (Vitest ne rend pas le texte brut d'une feuille CSS). */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8');
}

const sourceCss = lireFichier('./MesMotivations.module.css');

let stockage: Map<string, string>;
beforeEach(() => {
  stockage = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => stockage.get(k) ?? null,
    setItem: (k: string, v: string) => void stockage.set(k, v),
    removeItem: (k: string) => void stockage.delete(k),
    key: (i: number) => [...stockage.keys()][i] ?? null,
    get length() {
      return stockage.size;
    },
  };
});
afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

/** Texte visible, entités remises en caractères, espaces resserrés. */
function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;| /g, ' ')
    .replace(/\s+/g, ' ');
}

function poser(m: object) {
  stockage.set(CLE_MOTIVATIONS, JSON.stringify(m));
}

function stocke(): Motivations {
  return JSON.parse(stockage.get(CLE_MOTIVATIONS) ?? 'null') as Motivations;
}

type Props = Parameters<typeof ParcoursMotivations>[0];

function rendre(props: Partial<Props> = {}): string {
  return renderToStaticMarkup(createElement(ParcoursMotivations, { onBack: rien, ...props }));
}

/**
 * Monte l'écran une fois et garde l'arbre qu'il a rendu : ses gestionnaires sont ceux que
 * l'étape reçoit. Chaque appel est un montage neuf.
 */
function monter(props: Partial<Props> = {}): { html: string; arbre: ReactNode } {
  let arbre: ReactNode = null;
  function Capture() {
    arbre = ParcoursMotivations({ onBack: rien, ...props });
    return arbre;
  }
  const html = renderToStaticMarkup(createElement(Capture));
  return { html, arbre };
}

/** Props du premier élément de l'arbre qui reçoit le gestionnaire `nom`. */
function gestionnaire<T extends (...args: never[]) => unknown>(n: ReactNode, nom: string): T {
  const trouve = chercher(n, nom);
  if (!trouve) throw new Error(`aucun élément ne reçoit ${nom}`);
  return trouve as T;
}

function chercher(n: unknown, nom: string): unknown {
  if (Array.isArray(n)) {
    for (const x of n) {
      const t = chercher(x, nom);
      if (t) return t;
    }
    return null;
  }
  if (!isValidElement(n)) return null;
  const props = n.props as Record<string, unknown>;
  if (typeof props[nom] === 'function') return props[nom];
  return chercher(props.children, nom);
}

describe('« Mes motivations » ne pose plus la question de profil (P22/S7 : Aujourd\'hui seulement)', () => {
  it('ni les deux échelles, ni le parcours guidé, sans aucune réponse enregistrée', () => {
    const echelles = texte(renderToStaticMarkup(createElement(MesMotivations, { onBack: rien })));
    expect(echelles).toContain(A_REGLER);
    expect(echelles).not.toContain(TITRE_QUESTION);
    expect(texte(rendre())).not.toContain(TITRE_QUESTION);
  });
});

const TROIS: Motivations = {
  ...MOTIVATIONS_VIDES,
  raisons: ['Ma santé', 'Mes proches', 'Le budget'],
};

// ---------------------------------------------------------------------------------------
// Entrée du module (arbitrage 1, (a), confirmé sur maquette)
// ---------------------------------------------------------------------------------------

describe('entrée du module', () => {
  it('sans raison notée : le premier temps, « Ce qui compte pour vous », avec ses textes G1', () => {
    const t = texte(rendre());
    for (const s of [TITRE_MODULE, E_INTRO, A_TITRE, A_QUESTION, A_PISTES, A_UNE_SEULE, PASSER, SUIVANT, RETOUR]) {
      expect(t).toContain(s);
    }
    for (const d of DOMAINES) expect(t).toContain(d.nom);
    expect(t).toContain(DOMAINE_AUTRE_CHOSE);
    expect(t).not.toContain(A_QUESTION_ARRETE);
  });

  it('le champ libre vient avant les pistes (M6), « Suivant » attend une raison', () => {
    const html = rendre();
    expect(html.indexOf('placeholder="Avec mes mots…"')).toBeLessThan(html.indexOf(DOMAINES[0].nom));
    expect(html).toMatch(/<button type="button" class="btn btn--primary" disabled="">Suivant<\/button>/);
  });

  it('« Suivant » reste au-dessus de la barre du bas : le pied porte la marge basse, définie en CSS', () => {
    const html = rendre();
    expect(html).toMatch(/class="_pied_[0-9a-f]+ _piedMarge_[0-9a-f]+"/);
    expect(sourceCss).toMatch(/\.piedMarge\s*\{[^}]*margin-bottom:\s*calc\(64px \+ env\(safe-area-inset-bottom\)\)/);
  });

  it('un seul style de retour « ‹ » : aucune flèche « ← » dans le module', () => {
    expect(rendre()).not.toContain('lucide-arrow-left');
    expect(rendre()).toContain('lucide-chevron-left');
    poser({ raisons: ['Ma santé', 'Pour ma fille'], noteImportance: '', noteConfiance: '' });
    expect(rendre()).not.toContain('lucide-arrow-left');
    expect(rendre({ etape: { temps: 'modifier' } as EtapeMotivations })).not.toContain('lucide-arrow-left');
  });

  it('« J\'ai arrêté » : seule la question du premier temps change (prop, ou objectif lu sur l\'appareil)', () => {
    expect(texte(rendre({ objectif: 'arrete' }))).toContain(A_QUESTION_ARRETE);
    stockage.set(CLE_OBJECTIF, JSON.stringify({ objectif: 'arrete', journeesSansTabac: [], suiviHebdo: false, silences: {} }));
    const t = texte(rendre());
    expect(t).toContain(A_QUESTION_ARRETE);
    expect(t).not.toContain(A_QUESTION);
    expect(t).toContain(A_TITRE);
  });

  it('avec des raisons déjà notées (ancienne forme) : la carte, avec « Modifier » et « Repasser par les trois temps »', () => {
    poser({ raisons: ['Ma santé', 'Pour ma fille'], noteImportance: '', noteConfiance: '' });
    const t = texte(rendre());
    expect(t).toContain(D_TITRE);
    expect(t).toContain('Ma santé');
    expect(t).toContain('Pour ma fille');
    expect(t).toContain(D_MODIFIER);
    expect(t).toContain(REPASSER);
    // La phrase sur les aides ne paraît qu'au premier affichage après le parcours.
    expect(t).not.toContain(E_AIDES);
    expect(t).not.toContain(A_TITRE);
  });
});

// ---------------------------------------------------------------------------------------
// Chaque étape rend ses textes
// ---------------------------------------------------------------------------------------

describe('chaque étape rend ses textes (doc G1, mot pour mot)', () => {
  beforeEach(() => poser(TROIS));

  it('« Avec vos mots » : la raison telle quelle, la question, les deux pistes, l\'exemple, le champ', () => {
    const html = rendre({ etape: { temps: 'preciser', rang: 1 } });
    const t = texte(html);
    for (const s of [B_TITRE, '« Mes proches »', B_QUESTION, ...B_AIDES, B_EXEMPLE, B_FACULTATIF, PASSER, SUIVANT]) {
      expect(t).toContain(s);
    }
    expect(html).toContain(`placeholder="${B_CHAMP}"`);
    expect(t).not.toContain('« Ma santé »');
  });

  it('« Le plus important » : la consigne, le nombre, « Voir ma carte » ; l\'accusé n\'est pas là d\'office', () => {
    const t = texte(rendre({ etape: { temps: 'essentiel' } }));
    for (const s of [C_TITRE, C_CONSIGNE, C_NOMBRE, C_FIN, PASSER, 'Ma santé', 'Mes proches', 'Le budget']) {
      expect(t).toContain(s);
    }
    expect(t).not.toContain(C_AU_PLUS);
  });

  it('la carte au bout du parcours : la phrase sur ce qui a fait ses preuves, sous la carte', () => {
    const t = texte(rendre({ etape: { temps: 'carte', apresParcours: true } }));
    expect(t).toContain(E_AIDES);
    expect(t.indexOf(D_TITRE)).toBeLessThan(t.indexOf(E_AIDES));
  });

  it('« Modifier » : l\'écran d\'aujourd\'hui, inchangé (raisons, deux échelles), avec « Retour »', () => {
    const html = rendre({ etape: { temps: 'modifier' } });
    expect(html.match(/<input type="range"/g)).toHaveLength(2);
    expect(html).toContain(A_REGLER);
    expect(html).toContain('placeholder="Une autre raison…"');
    expect(texte(html)).toContain(RETOUR);
    expect(texte(html)).not.toContain('Mes outils');
  });

  it('premier temps : une pastille par domaine, fermée d\'office (aucune suggestion affichée avant un toucher)', () => {
    // Ouvrir un domaine est un état d'écran, qui demande un toucher : hors de portée d'un rendu en
    // chaîne. Les suggestions elles-mêmes sont vérifiées dans `motivations.test.ts` (domaines).
    const html = rendre({ etape: { temps: 'explorer' } });
    const t = texte(html);
    for (const d of DOMAINES) expect(t).toContain(d.nom);
    for (const s of DOMAINES.flatMap((d) => d.suggestions)) expect(t).not.toContain(s);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(DOMAINES.length);
  });
});

// ---------------------------------------------------------------------------------------
// Écriture à chaque saisie, reprise après démontage
// ---------------------------------------------------------------------------------------

describe('écriture à chaque saisie, sans aller au bout', () => {
  it('une raison cochée au premier temps est sur l\'appareil aussitôt ; rouvrir la retrouve', () => {
    const { arbre } = monter();
    gestionnaire<(r: string) => void>(arbre, 'onCocher')('Que mes proches ne respirent plus ma fumée');
    expect(stocke().raisons).toEqual(['Que mes proches ne respirent plus ma fumée']);
    // Démonté (on a quitté), puis remonté : la carte la montre.
    const t = texte(rendre());
    expect(t).toContain('Que mes proches ne respirent plus ma fumée');
    expect(t).toContain(D_TITRE);
  });

  it('une suggestion retouchée est écrite à chaque frappe, à la place de la suggestion', () => {
    const { arbre } = monter();
    gestionnaire<(r: string) => void>(arbre, 'onCocher')('Mettre de côté pour un projet');
    const renommer = gestionnaire<(a: string, n: string) => void>(arbre, 'onRenommer');
    renommer('Mettre de côté pour un projet', 'Mettre de côté pour un vélo');
    expect(stocke().raisons).toEqual(['Mettre de côté pour un vélo']);
    expect(texte(rendre())).toContain('Mettre de côté pour un vélo');
  });

  it('une précision tapée est écrite à chaque frappe, sans « Suivant » ; démonter puis remonter la retrouve', () => {
    poser(TROIS);
    const { arbre } = monter({ etape: { temps: 'preciser', rang: 1 } });
    const taper = gestionnaire<(t: string) => void>(arbre, 'onPreciser');
    taper('Rester à table');
    expect(stocke().precisions).toEqual({ 'Mes proches': 'Rester à table' });
    taper('Rester à table avec mes petits-enfants le dimanche');
    expect(stocke().precisions).toEqual({ 'Mes proches': 'Rester à table avec mes petits-enfants le dimanche' });
    // Le reste n'a pas bougé : on n'est pas allé au bout, rien n'est mis en avant.
    expect(stocke().raisons).toEqual(TROIS.raisons);
    expect(stocke().essentielles).toBeUndefined();

    // Nouveau montage, même étape : le champ est rempli.
    const html = rendre({ etape: { temps: 'preciser', rang: 1 } });
    expect(html).toMatch(/<textarea[^>]*>Rester à table avec mes petits-enfants le dimanche<\/textarea>/);
    // Nouveau montage, entrée du module : la carte montre la précision.
    expect(texte(rendre())).toContain('Rester à table avec mes petits-enfants le dimanche');
  });

  it('une raison mise en avant est écrite aussitôt ; la quatrième est refusée', () => {
    poser({ ...TROIS, raisons: ['A', 'B', 'C', 'D'] });
    for (const r of ['A', 'B', 'C', 'D']) {
      const { arbre } = monter({ etape: { temps: 'essentiel' } });
      gestionnaire<(r: string) => void>(arbre, 'onMettreEnAvant')(r);
    }
    expect(stocke().essentielles).toEqual(['A', 'B', 'C']);
    expect(lireMotivations().essentielles).toEqual(['A', 'B', 'C']);
  });

  it('sans stockage : l\'écran s\'ouvre quand même, sur le premier temps', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(texte(rendre())).toContain(A_TITRE);
  });
});

// ---------------------------------------------------------------------------------------
// Étapes pilotées de l'extérieur (S7) et enchaînement
// ---------------------------------------------------------------------------------------

describe('étapes pilotées de l\'extérieur', () => {
  it('l\'étape reçue est celle rendue ; « Suivant » demande la suivante à `onEtape`', () => {
    poser(TROIS);
    const onEtape = vi.fn();
    const { html, arbre } = monter({ etape: { temps: 'preciser', rang: 0 }, onEtape });
    expect(texte(html)).toContain('« Ma santé »');
    gestionnaire<() => void>(arbre, 'onSuivant')();
    expect(onEtape).toHaveBeenCalledWith({ temps: 'preciser', rang: 1 });
  });

  it('« Passer » au premier temps sans raison mène à la carte vide, qui se voit ; rien n\'est écrit', () => {
    const onBack = vi.fn();
    const onEtape = vi.fn();
    const { arbre } = monter({ onBack, onEtape });
    gestionnaire<() => void>(arbre, 'onSuivant')();
    expect(onBack).not.toHaveBeenCalled();
    expect(onEtape).toHaveBeenCalledWith({ temps: 'carte', apresParcours: true });

    // L'écran rendu à l'étape demandée : un contenu, et non le premier temps resté là.
    const t = texte(rendre({ etape: onEtape.mock.calls[0][0] as EtapeMotivations }));
    for (const s of [TITRE_MODULE, A_UNE_SEULE, E_AIDES, REPASSER, RETOUR]) expect(t).toContain(s);
    expect(t).not.toContain(A_TITRE);
    expect(t).not.toContain(D_TITRE);
    expect(stockage.has(CLE_MOTIVATIONS)).toBe(false);
  });

  it('carte vide : « Retour » revient au premier temps (jamais une boucle), d\'où « Retour » quitte', () => {
    const onBack = vi.fn();
    const onEtape = vi.fn();
    /** Le geste du bouton « ‹ Retour » à cette étape : le premier `onClick` de l'écran. */
    function retour(etape: EtapeMotivations) {
      const { arbre } = monter({ etape, onBack, onEtape });
      gestionnaire<() => void>(arbre, 'onClick')();
    }
    retour({ temps: 'carte', apresParcours: true });
    expect(onEtape).toHaveBeenLastCalledWith({ temps: 'explorer' });
    expect(onBack).not.toHaveBeenCalled();
    retour({ temps: 'explorer' });
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(stockage.has(CLE_MOTIVATIONS)).toBe(false);
  });

  it('avec une raison, « Passer » mène toujours à « Avec vos mots »', () => {
    poser({ raisons: ['Ma santé'] });
    const onEtape = vi.fn();
    const { arbre } = monter({ etape: { temps: 'explorer' }, onEtape });
    gestionnaire<() => void>(arbre, 'onSuivant')();
    expect(onEtape).toHaveBeenCalledWith({ temps: 'preciser', rang: 0 });
  });
});

describe('enchaînement des temps', () => {
  const avec = (n: number): Motivations => ({ ...MOTIVATIONS_VIDES, raisons: ['A', 'B', 'C', 'D'].slice(0, n) });

  function parcours(m: Motivations): Array<EtapeMotivations | null> {
    const vus: Array<EtapeMotivations | null> = [];
    let e: EtapeMotivations | null = { temps: 'explorer' };
    for (let i = 0; i < 10 && e; i++) {
      e = etapeSuivante(e, m);
      vus.push(e);
    }
    return vus;
  }

  it('une raison : explorer, préciser, puis la carte (pas de « Le plus important »)', () => {
    expect(parcours(avec(1))).toEqual([
      { temps: 'preciser', rang: 0 },
      { temps: 'carte', apresParcours: true },
      null,
    ]);
  });

  it('trois raisons : un écran « Avec vos mots » par raison, puis « Le plus important », puis la carte', () => {
    expect(parcours(avec(3))).toEqual([
      { temps: 'preciser', rang: 0 },
      { temps: 'preciser', rang: 1 },
      { temps: 'preciser', rang: 2 },
      { temps: 'essentiel' },
      { temps: 'carte', apresParcours: true },
      null,
    ]);
  });

  it('sans raison : explorer, puis la carte vide, puis la sortie', () => {
    expect(parcours(avec(0))).toEqual([{ temps: 'carte', apresParcours: true }, null]);
    expect(etapePrecedente({ temps: 'carte', apresParcours: true }, avec(0))).toEqual({ temps: 'explorer' });
  });

  it('« Retour » remonte les temps ; depuis la carte ou le premier temps sans raison, il quitte', () => {
    const m = avec(3);
    expect(etapePrecedente({ temps: 'essentiel' }, m)).toEqual({ temps: 'preciser', rang: 2 });
    expect(etapePrecedente({ temps: 'preciser', rang: 0 }, m)).toEqual({ temps: 'explorer' });
    expect(etapePrecedente({ temps: 'modifier' }, m)).toEqual({ temps: 'carte' });
    expect(etapePrecedente({ temps: 'explorer' }, m)).toEqual({ temps: 'carte' });
    expect(etapePrecedente({ temps: 'carte' }, m)).toBeNull();
    expect(etapePrecedente({ temps: 'explorer' }, avec(0))).toBeNull();
  });

  it('une étape devenue sans objet se rattrape (raisons retirées entre-temps)', () => {
    expect(normaliserEtape({ temps: 'preciser', rang: 5 }, avec(2))).toEqual({ temps: 'essentiel' });
    expect(normaliserEtape({ temps: 'essentiel' }, avec(1))).toEqual({ temps: 'carte', apresParcours: true });
    expect(normaliserEtape({ temps: 'carte' }, avec(0))).toEqual({ temps: 'explorer' });
    // L'exception ne vaut que pour la carte atteinte au bout du parcours (« Passer » sans raison).
    expect(normaliserEtape({ temps: 'carte', apresParcours: true }, avec(0))).toEqual({
      temps: 'carte',
      apresParcours: true,
    });
    expect(etapeDEntree(avec(0))).toEqual({ temps: 'explorer' });
    expect(etapeDEntree(avec(2))).toEqual({ temps: 'carte' });
  });
});

// ---------------------------------------------------------------------------------------
// La carte « Mes raisons » : toutes les essentielles, en entier
// ---------------------------------------------------------------------------------------

const LONGUE =
  "Pouvoir monter jusqu'au belvédère avec ma petite-fille cet été, sans m'arrêter tous les dix mètres pour reprendre mon souffle, et lui montrer la vallée";

const COMPLETE: Motivations = {
  ...MOTIVATIONS_VIDES,
  raisons: ['Ma santé', 'Mes proches', 'Le budget', 'Ma liberté', 'Pour ma fille'],
  essentielles: ['Le budget', 'Mes proches', 'Ma santé'],
  precisions: {
    'Le budget': 'Partir une semaine en vacances l\'été prochain',
    'Mes proches': 'Rester à table avec mes petits-enfants le dimanche',
    'Ma santé': LONGUE,
    'Ma liberté': 'Ne plus sortir du cinéma au milieu du film',
  },
};

describe('la carte « Mes raisons »', () => {
  const html = renderToStaticMarkup(createElement(CarteMesRaisons, { motivations: COMPLETE, onModifier: rien }));
  const t = texte(html);

  it('montre toutes les essentielles, chacune avec sa précision, en entier, dans leur ordre', () => {
    const tete = COMPLETE.essentielles!.map((r) => COMPLETE.precisions![r]);
    for (const p of tete) expect(t).toContain(p);
    expect(t).toContain(LONGUE);
    expect(t.indexOf(tete[0])).toBeLessThan(t.indexOf(tete[1]));
    expect(t.indexOf(tete[1])).toBeLessThan(t.indexOf(tete[2]));
  });

  it('les autres dessous, dans leurs mots ; aucune n\'est perdue', () => {
    expect(t).toContain('Ne plus sortir du cinéma au milieu du film');
    expect(t).toContain('Pour ma fille');
    expect(t.indexOf(LONGUE)).toBeLessThan(t.indexOf('Pour ma fille'));
    expect(html.match(/<li>/g)).toHaveLength(COMPLETE.raisons.length);
  });

  it('rien n\'est coupé : ni « … », ni ellipse, ni nombre de lignes limité', () => {
    expect(t).not.toContain('…');
    expect(t).not.toContain('...');
    const regles = sourceCss.slice(sourceCss.indexOf('.carte {'));
    expect(regles).not.toMatch(/text-overflow|line-clamp|-webkit-box/);
    expect(regles.slice(0, regles.indexOf('/* Mêmes marges'))).not.toMatch(/white-space:\s*nowrap/);
  });

  it('titre « Mes raisons », sans ligne dessous (choix sur maquette) ; « Modifier » seulement si demandé', () => {
    expect(t).toContain(D_TITRE);
    expect(t).toContain(D_MODIFIER);
    expect(t).not.toContain('Ce qui compte pour moi, avec mes mots.');
    const aLEnvie = texte(renderToStaticMarkup(createElement(CarteMesRaisons, { motivations: COMPLETE })));
    expect(aLEnvie).not.toContain(D_MODIFIER);
    expect(aLEnvie).toContain(LONGUE);
  });

  it('sans raison notée : aucune carte', () => {
    expect(renderToStaticMarkup(createElement(CarteMesRaisons, { motivations: MOTIVATIONS_VIDES }))).toBe('');
  });

  it('une précision dont la raison est décochée reste invisible', () => {
    const m: Motivations = { ...COMPLETE, raisons: ['Mes proches'], essentielles: [] };
    const tt = texte(renderToStaticMarkup(createElement(CarteMesRaisons, { motivations: m })));
    expect(tt).toContain('Rester à table avec mes petits-enfants le dimanche');
    expect(tt).not.toContain('Partir une semaine');
  });
});

// ---------------------------------------------------------------------------------------
// Contrôle des textes
// ---------------------------------------------------------------------------------------

/**
 * R9 (pas de balance décisionnelle) et aucune promesse : ce que le module ne dit jamais
 * (`motivations-guidees.md` §0 et §G).
 */
const INTERDITS_MODULE: Array<[string, RegExp]> = [
  ['ce que le tabac apporte', /appor(te|tent|ter)\b/i],
  ['avantages', /avantages?/i],
  ['inconvénients', /inconvénients?/i],
  ['plaisir du tabac', /plaisir/i],
  ['balance, pour et contre', /balance|pour et (le )?contre/i],
  ['promesse', /vous aider(ont|a)\b|feront tenir|vous aide\b|vous ne reprendrez/i],
  ['injonction', /\bil faut\b|vous devez/i],
  ['image de maladie', /cancer|maladie|mourir|mort\b/i],
  ['honte', /honte/i],
];

describe('contrôle des textes', () => {
  const tous = [...Object.values(TEXTES), DOMAINES];

  it('`controlerTextes` : aucune infraction, ni dans les textes ni dans les domaines', () => {
    expect(controlerTextes(tous)).toEqual([]);
  });

  it('aucun texte ne fait valoir un bénéfice du tabac (R9), aucune promesse, aucune injonction', () => {
    const chaines = JSON.stringify(tous);
    for (const [regle, motif] of INTERDITS_MODULE) expect(chaines, regle).not.toMatch(motif);
  });

  it('ni les écrans rendus (chaque étape, la carte)', () => {
    poser(COMPLETE);
    const etapes: EtapeMotivations[] = [
      { temps: 'explorer' },
      { temps: 'preciser', rang: 0 },
      { temps: 'essentiel' },
      { temps: 'carte', apresParcours: true },
    ];
    for (const etape of etapes) {
      const t = texte(rendre({ etape }));
      expect(controlerTextes(t), etape.temps).toEqual([]);
      for (const [regle, motif] of INTERDITS_MODULE) expect(t, `${etape.temps} : ${regle}`).not.toMatch(motif);
    }
  });
});
