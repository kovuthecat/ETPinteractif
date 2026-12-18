/**
 * Le cadre commun des jeux de « Jouer » (P13/S6, T2 ; `docs/patient/L3-jouer.md`, « Forme
 * arrêtée »). Sans navigateur : chaque état est rendu en chaîne (`renderToStaticMarkup`), les
 * passages d'un état à l'autre sont les fonctions pures de `etat.ts`, et les rappels (choisir un jeu,
 * fin d'une grille, « Une autre grille ») sont lus dans l'arbre rendu par les composants sans état.
 * L'écran est joué par S10.
 */
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CadrePartie from './CadrePartie';
import ChoixJeu from './ChoixJeu';
import Jouer from './Jouer';
import {
  DUREE_REPERE_MS,
  ETAT_INITIAL,
  TROIS_MINUTES_MS,
  destinationRetour,
  programmer,
  reduireJouer,
  repereVisible,
  type ActionJouer,
  type EtatJouer,
} from './etat';
import { JEUX, jeuOuvert, jeuxDisponibles } from './jeux';
import { TEXTES } from './textes';
import type { DefJeu, PartieProps } from './types';
import { lireMouvementReduit } from './useMouvementReduit';

const rien = () => {};

/** Texte visible, apostrophes et espaces normalisées. */
function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Un élément React, tel que le rend un composant sans état (sans le monter). */
interface ElementReact {
  type: unknown;
  key: string | null;
  props: { children?: unknown; [cle: string]: unknown };
}

function estElement(x: unknown): x is ElementReact {
  return typeof x === 'object' && x !== null && 'props' in x && 'type' in x;
}

function elements(x: unknown): ElementReact[] {
  if (Array.isArray(x)) return x.flatMap(elements);
  if (!estElement(x)) return [];
  return [x, ...elements(x.props.children)];
}

function texteElement(x: unknown): string {
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  if (Array.isArray(x)) return x.map(texteElement).join('');
  if (estElement(x)) return texteElement(x.props.children);
  return '';
}

/** Un jeu factice : sa partie écrit un repère reconnaissable et les props qu'elle reçoit. */
function PartieFactice({ mouvementReduit }: PartieProps) {
  return createElement('div', { 'data-factice': 'partie', 'data-reduit': String(mouvementReduit) }, 'GRILLE-FACTICE');
}
function VignetteFactice() {
  return createElement('svg', { 'data-factice': 'vignette' });
}
function jeuFactice(id: DefJeu['id'], disponible: boolean): DefJeu {
  return { id, nom: `Nom ${id}`, ligne: `Ligne ${id}`, disponible, Vignette: VignetteFactice, Partie: PartieFactice };
}

const IDS: DefJeu['id'][] = ['miroir', 'relier', 'tuiles', 'emboiter'];

function suite(etat: EtatJouer, ...actions: ActionJouer[]): EtatJouer {
  return actions.reduce(reduireJouer, etat);
}

function cadre(props: Partial<Parameters<typeof CadrePartie>[0]> = {}) {
  return {
    jeu: jeuFactice('relier', true),
    partie: 1,
    fini: false,
    repere: false,
    hasard: () => 0.5,
    mouvementReduit: false,
    surFin: rien,
    onAutreGrille: rien,
    ...props,
  };
}

describe('la liste des jeux', () => {
  it('quatre jeux, dans l\'ordre de « Forme arrêtée », chacun nommé par textes.ts', () => {
    expect(JEUX.map((j) => j.id)).toEqual(IDS);
    expect(JEUX.map((j) => j.nom)).toEqual([TEXTES['nom-miroir'], TEXTES['nom-relier'], TEXTES['nom-tuiles'], TEXTES['nom-emboiter']]);
    expect(JEUX.map((j) => j.ligne)).toEqual([
      TEXTES['ligne-miroir'],
      TEXTES['ligne-relier'],
      TEXTES['ligne-tuiles'],
      TEXTES['ligne-emboiter'],
    ]);
  });

  it('un jeu non disponible ne s\'ouvre pas, même demandé par son identifiant', () => {
    const jeux = [jeuFactice('miroir', true), jeuFactice('relier', false)];
    expect(jeuOuvert('miroir', jeux)?.id).toBe('miroir');
    expect(jeuOuvert('relier', jeux)).toBeNull();
    expect(jeuOuvert('inconnu', jeux)).toBeNull();
    expect(jeuOuvert(null, jeux)).toBeNull();
  });
});

describe('l\'écran de choix (planche 1-B)', () => {
  /** Les jeux affichés par l'écran de choix, lus dans son rendu. */
  function affiches(jeux: readonly DefJeu[]): string[] {
    const html = renderToStaticMarkup(createElement(ChoixJeu, { jeux, onChoisir: rien }));
    return [...html.matchAll(/data-jeu="([a-z]+)"/g)].map((m) => m[1]);
  }

  it('un jeu est affiché si et seulement si son drapeau est vrai — toutes les combinaisons de drapeaux', () => {
    for (let masque = 0; masque < 16; masque++) {
      const jeux = IDS.map((id, i) => jeuFactice(id, Boolean(masque & (1 << i))));
      expect(affiches(jeux), `masque ${masque}`).toEqual(jeux.filter((j) => j.disponible).map((j) => j.id));
    }
  });

  it('sur les vrais jeux : affiché si et seulement si son drapeau est vrai', () => {
    const vus = affiches(JEUX);
    for (const jeu of JEUX) expect(vus.includes(jeu.id), jeu.id).toBe(jeu.disponible);
    expect(vus).toEqual(jeuxDisponibles().map((j) => j.id));
  });

  it('le titre, la durée dessous, puis une ligne par jeu : aperçu décoratif, nom, ligne du geste', () => {
    const html = renderToStaticMarkup(
      createElement(ChoixJeu, { jeux: [jeuFactice('miroir', true), jeuFactice('tuiles', true)], onChoisir: rien }),
    );
    const t = texte(html);
    expect(html).toContain(`<h2 class="_choixTitre_`);
    expect(t.indexOf(TEXTES['choix-titre'])).toBe(0);
    expect(t.indexOf(TEXTES['choix-duree'])).toBeGreaterThan(t.indexOf(TEXTES['choix-titre']));
    expect(t).toContain('Nom miroir Ligne miroir');
    expect(t.indexOf('Nom miroir')).toBeLessThan(t.indexOf('Nom tuiles'));
    expect(html).toMatch(/<span class="_apercu_[0-9a-f]+" aria-hidden="true"><svg data-factice="vignette"><\/svg><\/span>/);
    expect(html.match(/<button type="button" class="_ligneJeu_/g)).toHaveLength(2);
  });

  it('toucher une ligne ouvre ce jeu', () => {
    const choisis: string[] = [];
    const arbre = ChoixJeu({ jeux: IDS.map((id) => jeuFactice(id, id !== 'relier')), onChoisir: (id) => choisis.push(id) });
    const boutons = elements(arbre).filter((e) => e.type === 'button');
    expect(boutons.map((b) => b.props['data-jeu'])).toEqual(['miroir', 'tuiles', 'emboiter']);
    for (const b of boutons.reverse()) (b.props.onClick as () => void)();
    expect(choisis).toEqual(['emboiter', 'tuiles', 'miroir']);
  });
});

describe('« Jouer » rendu : l\'écran de choix, ou la partie du jeu ouvert', () => {
  const jeux = [jeuFactice('miroir', true), jeuFactice('relier', true)];

  it('aucun jeu ouvert : l\'écran de choix', () => {
    const html = renderToStaticMarkup(createElement(Jouer, { jeu: null, onJeu: rien, jeux }));
    expect(html).toContain('data-jouer="choix"');
    expect(html).not.toContain('data-jouer="partie"');
  });

  it('un jeu ouvert : sa partie, dans le cadre d\'une partie, sans écran de choix ni bouton de sortie', () => {
    const html = renderToStaticMarkup(createElement(Jouer, { jeu: 'relier', onJeu: rien, jeux }));
    expect(html).toContain('data-jouer="partie"');
    expect(html).toContain('data-jeu="relier"');
    expect(html).toContain('GRILLE-FACTICE');
    expect(html).not.toContain('data-jouer="choix"');
    expect(html).not.toMatch(/Retour|terminé|Quitter|Fermer/);
    // Au départ : la consigne du jeu (P18/S6), puis la grille ; ni fin, ni phrase des trois minutes.
    expect(texte(html)).toBe('Ligne relier GRILLE-FACTICE');
  });

  it('un jeu demandé mais pas disponible : on reste sur l\'écran de choix', () => {
    const html = renderToStaticMarkup(createElement(Jouer, { jeu: 'tuiles', onJeu: rien, jeux }));
    expect(html).toContain('data-jouer="choix"');
  });

  // P18/S6 (planche 9) : un jeu s'ouvrait sans dire quoi faire ; la consigne est la ligne de l'écran de choix.
  it('chaque jeu rend sa consigne en tête, avant sa grille : la ligne de l\'écran de choix', () => {
    const consignes = [
      TEXTES['ligne-miroir'],
      TEXTES['ligne-relier'],
      TEXTES['ligne-tuiles'],
      TEXTES['ligne-emboiter'],
    ];
    expect(JEUX.map((j) => j.ligne)).toEqual(consignes);
    expect(jeuxDisponibles().length).toBeGreaterThan(0);
    for (const jeu of jeuxDisponibles()) {
      const html = renderToStaticMarkup(createElement(Jouer, { jeu: jeu.id, onJeu: rien }));
      expect(texte(html), jeu.id).toContain(jeu.ligne);
      expect(html, jeu.id).toContain('data-jouer="consigne"');
      // En tête : la consigne vient avant la zone de jeu.
      expect(html.indexOf('data-jouer="consigne"'), jeu.id).toBeLessThan(html.indexOf('_zoneJeu_'));
      // Un seul jeu à l'écran, une seule consigne : celle de ce jeu, pas celle d'un autre.
      for (const autre of JEUX) if (autre.id !== jeu.id) expect(texte(html), `${jeu.id}/${autre.id}`).not.toContain(autre.ligne);
    }
  });

  it('l\'écran de choix n\'a pas de consigne en plus (elle est dans chaque ligne de jeu)', () => {
    const html = renderToStaticMarkup(createElement(Jouer, { jeu: null, onJeu: rien }));
    expect(html).not.toContain('data-jouer="consigne"');
  });

  it('les jeux de la vraie liste qui sont disponibles s\'ouvrent', () => {
    for (const jeu of jeuxDisponibles()) {
      const html = renderToStaticMarkup(createElement(Jouer, { jeu: jeu.id, onJeu: rien }));
      expect(html, jeu.id).toContain(`data-jeu="${jeu.id}"`);
    }
  });
});

describe('la fin d\'une grille (planche 6-A) et « Une autre grille »', () => {
  it('en jeu : pas de bouton ; la grille finie : le motif reste, « Une autre grille » dessous, aucun autre mot', () => {
    const enJeu = renderToStaticMarkup(createElement(CadrePartie, cadre()));
    expect(enJeu).not.toContain(TEXTES['autre-grille']);
    const fini = renderToStaticMarkup(createElement(CadrePartie, cadre({ fini: true })));
    expect(fini).toContain('GRILLE-FACTICE');
    expect(fini.indexOf('GRILLE-FACTICE')).toBeLessThan(fini.indexOf(TEXTES['autre-grille']));
    expect(fini).toMatch(new RegExp(`<button type="button" class="btn _boutonContour_[0-9a-f]+ _autreGrille_[0-9a-f]+">${TEXTES['autre-grille']}</button>`));
    expect(texte(fini)).toBe(`Ligne relier GRILLE-FACTICE ${TEXTES['autre-grille']}`);
  });

  it('le jeu reçoit le `surFin` du cadre ; signaler la fin passe à l\'écran de fin, sans rien changer d\'autre', () => {
    const fins: number[] = [];
    const arbre = CadrePartie(cadre({ surFin: () => fins.push(1) }));
    const partie = elements(arbre).find((e) => e.type === PartieFactice)!;
    (partie.props.surFin as () => void)();
    expect(fins).toEqual([1]);

    const ouvert = suite(ETAT_INITIAL, { type: 'ouvrir' });
    const fin = reduireJouer(ouvert, { type: 'fin' });
    expect(fin).toEqual({ ...ouvert, fini: true });
    expect(reduireJouer(fin, { type: 'fin' })).toBe(fin); // une seconde fin ne change rien
  });

  it('« Une autre grille » : une partie neuve (nouvelle `key` du jeu), sans fin', () => {
    const appuis: number[] = [];
    const arbre = CadrePartie(cadre({ fini: true, partie: 4, onAutreGrille: () => appuis.push(1) }));
    const bouton = elements(arbre).find((e) => e.type === 'button' && texteElement(e) === TEXTES['autre-grille'])!;
    (bouton.props.onClick as () => void)();
    expect(appuis).toEqual([1]);

    const fin = suite(ETAT_INITIAL, { type: 'ouvrir' }, { type: 'fin' });
    const neuve = reduireJouer(fin, { type: 'autre-grille' });
    expect(neuve.partie).toBe(fin.partie + 1);
    expect(neuve.fini).toBe(false);
    const cle = (partie: number) => elements(CadrePartie(cadre({ partie }))).find((e) => e.type === PartieFactice)!.key;
    expect(cle(neuve.partie)).not.toBe(cle(fin.partie));
  });

  it('ouvrir un jeu, revenir au choix, en rouvrir un : chaque ouverture est une partie neuve, sans fin', () => {
    const e = suite(ETAT_INITIAL, { type: 'ouvrir' }, { type: 'fin' }, { type: 'quitter' }, { type: 'ouvrir' });
    expect(e.partie).toBe(2);
    expect(e.fini).toBe(false);
  });
});

describe('le repère des trois minutes (planche 7-B)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('l\'horloge (simulée) : le rappel vient à trois minutes, une seule fois ; annulé, il ne vient pas', () => {
    vi.useFakeTimers();
    const appels: number[] = [];
    programmer(() => appels.push(Date.now()), TROIS_MINUTES_MS);
    vi.advanceTimersByTime(TROIS_MINUTES_MS - 1);
    expect(appels).toHaveLength(0);
    vi.advanceTimersByTime(1);
    expect(appels).toHaveLength(1);
    vi.advanceTimersByTime(10 * TROIS_MINUTES_MS);
    expect(appels).toHaveLength(1);

    const annule: number[] = [];
    const annuler = programmer(() => annule.push(1), TROIS_MINUTES_MS);
    annuler();
    vi.advanceTimersByTime(2 * TROIS_MINUTES_MS);
    expect(annule).toEqual([]);
  });

  it('il informe sans rien interrompre : la partie et sa fin restent ce qu\'elles sont', () => {
    for (const depart of [suite(ETAT_INITIAL, { type: 'ouvrir' }), suite(ETAT_INITIAL, { type: 'ouvrir' }, { type: 'fin' })]) {
      const apres = reduireJouer(depart, { type: 'trois-minutes' });
      expect(apres.partie).toBe(depart.partie);
      expect(apres.fini).toBe(depart.fini);
      expect(apres.repere).toBe('du');
    }
  });

  it('la chronologie, sur une horloge simulée : rien avant trois minutes ; la phrase ; partie après quelques secondes ; une seule fois', () => {
    vi.useFakeTimers();
    let etat = suite(ETAT_INITIAL, { type: 'ouvrir' });
    const envoyer = (a: ActionJouer) => {
      etat = reduireJouer(etat, a);
    };
    programmer(() => envoyer({ type: 'trois-minutes' }), TROIS_MINUTES_MS);
    vi.advanceTimersByTime(TROIS_MINUTES_MS - 1);
    expect(repereVisible(etat, true)).toBe(false);
    vi.advanceTimersByTime(1);
    expect(repereVisible(etat, true)).toBe(true);
    // À l'écran (comme `Jouer` le fait), puis effacée d'elle-même.
    envoyer({ type: 'montrer' });
    programmer(() => envoyer({ type: 'effacer' }), DUREE_REPERE_MS);
    vi.advanceTimersByTime(DUREE_REPERE_MS - 1);
    expect(repereVisible(etat, true)).toBe(true);
    vi.advanceTimersByTime(1);
    expect(repereVisible(etat, true)).toBe(false);
    // Une seule fois : ni un nouveau « trois minutes », ni une nouvelle partie ne la ramènent.
    envoyer({ type: 'trois-minutes' });
    envoyer({ type: 'autre-grille' });
    envoyer({ type: 'ouvrir' });
    expect(repereVisible(etat, true)).toBe(false);
    expect(etat.repere).toBe('vu');
  });

  it('au premier toucher, la phrase s\'efface', () => {
    const montre = suite(ETAT_INITIAL, { type: 'ouvrir' }, { type: 'trois-minutes' }, { type: 'montrer' });
    expect(repereVisible(montre, true)).toBe(true);
    expect(repereVisible(reduireJouer(montre, { type: 'effacer' }), true)).toBe(false);
  });

  it('sur l\'écran de choix à trois minutes : rien ; la phrase paraît à l\'ouverture du jeu suivant', () => {
    const du = suite(ETAT_INITIAL, { type: 'trois-minutes' });
    expect(repereVisible(du, false)).toBe(false);
    expect(repereVisible(reduireJouer(du, { type: 'ouvrir' }), true)).toBe(true);
  });

  it('quitter un jeu pendant que la phrase est là : elle ne revient pas', () => {
    const e = suite(ETAT_INITIAL, { type: 'ouvrir' }, { type: 'trois-minutes' }, { type: 'montrer' }, { type: 'quitter' }, { type: 'ouvrir' });
    expect(repereVisible(e, true)).toBe(false);
  });

  it('rendue : la phrase sous le jeu, dans une zone annoncée ; absente, la zone est vide', () => {
    const avec = renderToStaticMarkup(createElement(CadrePartie, cadre({ repere: true })));
    expect(avec).toMatch(new RegExp(`<p class="_repere_[0-9a-f]+" role="status" data-jouer="repere">${TEXTES['trois-minutes']}</p>`));
    expect(avec.indexOf('GRILLE-FACTICE')).toBeLessThan(avec.indexOf(TEXTES['trois-minutes']));
    const sans = renderToStaticMarkup(createElement(CadrePartie, cadre()));
    expect(sans).toMatch(/<p class="_repere_[0-9a-f]+" role="status" data-jouer="repere"><\/p>/);
  });

  it('sa place à 360 × 640 : entre le bas du jeu le plus haut (205 px du bas) et le pied (154 px du bas)', () => {
    // Mesuré au navigateur (P13/S10) : à 166 px du bas et 62 px de haut, la phrase couvrait le bas du
    // bac d'Emboîter et la rangée de boutons de Dessin en miroir. Un rendu sans DOM ne voit pas un
    // recouvrement : on garde le contrat — 2 lignes de 15 px à 1,3 plus 2 × 5 px, soit 49 px, posés à 156 px.
    const fs = (globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }).process?.getBuiltinModule?.(
      'node:fs',
    ) as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
    const css = fs.readFileSync(new URL('./jouer.module.css', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
    const regle = css.split('\n.repere {')[1].split('}')[0];
    const bas = Number(/bottom:\s*calc\((\d+)px \+ env\(safe-area-inset-bottom\)\)/.exec(regle)?.[1]);
    const rembourrage = Number(/padding:\s*(\d+)px \d+px;/.exec(regle)?.[1]);
    const interligne = Number(/line-height:\s*([\d.]+);/.exec(regle)?.[1]);
    const police = Number(/font-size:\s*(\d+)px;/.exec(regle)?.[1]);
    const haut = 2 * police * interligne + 2 * rembourrage;
    expect(bas).toBeGreaterThanOrEqual(154);
    expect(bas + haut).toBeLessThanOrEqual(205);
  });
});

describe('« Retour » dans « Jouer » (planche 1)', () => {
  it('un jeu ouvert : retour à l\'écran de choix ; l\'écran de choix : sortie de l\'outil', () => {
    expect(destinationRetour('miroir')).toBe('choix');
    expect(destinationRetour(null)).toBe('sortir');
  });
});

describe('mouvement réduit', () => {
  it('lu dans `matchMedia`, avec repli `false` s\'il est absent ou échoue', () => {
    expect(lireMouvementReduit({ matchMedia: () => ({ matches: true }) })).toBe(true);
    expect(lireMouvementReduit({ matchMedia: () => ({ matches: false }) })).toBe(false);
    expect(lireMouvementReduit({})).toBe(false);
    expect(lireMouvementReduit(undefined)).toBe(false);
    expect(
      lireMouvementReduit({
        matchMedia: () => {
          throw new Error('non pris en charge');
        },
      }),
    ).toBe(false);
  });

  it('la requête est bien « prefers-reduced-motion: reduce »', () => {
    const requetes: string[] = [];
    lireMouvementReduit({ matchMedia: (q) => (requetes.push(q), { matches: false }) });
    expect(requetes).toEqual(['(prefers-reduced-motion: reduce)']);
  });

  it('le cadre passe le réglage au jeu', () => {
    for (const mouvementReduit of [false, true]) {
      const partie = elements(CadrePartie(cadre({ mouvementReduit }))).find((e) => e.type === PartieFactice)!;
      expect(partie.props.mouvementReduit).toBe(mouvementReduit);
      expect(renderToStaticMarkup(createElement(CadrePartie, cadre({ mouvementReduit })))).toContain(
        `data-reduit="${mouvementReduit}"`,
      );
    }
  });

  it('hors navigateur (rendu en chaîne), « Jouer » s\'affiche avec le repli', () => {
    const html = renderToStaticMarkup(createElement(Jouer, { jeu: 'miroir', onJeu: rien, jeux: [jeuFactice('miroir', true)] }));
    expect(html).toContain('data-reduit="false"');
  });
});

describe('rien n\'est gardé', () => {
  it('rendre l\'écran de choix et une partie ne touche aucun stockage', () => {
    const acces: string[] = [];
    const espion = new Proxy({}, { get: (_c, p) => (acces.push(String(p)), () => null) });
    (globalThis as { localStorage?: unknown }).localStorage = espion;
    (globalThis as { sessionStorage?: unknown }).sessionStorage = espion;
    try {
      const jeux = [jeuFactice('miroir', true)];
      const rendus: ReactElement[] = [
        createElement(Jouer, { jeu: null, onJeu: rien, jeux }),
        createElement(Jouer, { jeu: 'miroir', onJeu: rien, jeux }),
        createElement(Jouer, { jeu: null, onJeu: rien }),
        ...jeuxDisponibles().map((j) => createElement(Jouer, { jeu: j.id, onJeu: rien })),
      ];
      for (const r of rendus) renderToStaticMarkup(r);
      expect(acces).toEqual([]);
    } finally {
      delete (globalThis as { localStorage?: unknown }).localStorage;
      delete (globalThis as { sessionStorage?: unknown }).sessionStorage;
    }
  });

  it('aucune source du dossier ne lit ni n\'écrit un stockage, ni n\'importe de src/features/', () => {
    const sources = Object.entries(
      import.meta.glob<string>('/src/patient/jouer/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
    ).filter(([chemin]) => !/\.test\.tsx?$/.test(chemin));
    expect(sources.length).toBeGreaterThan(5);
    for (const [chemin, source] of sources) {
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie|usePatientStore|lib\/storage/);
      expect(source, chemin).not.toMatch(/from\s+['"][^'"]*features\//);
    }
  });
});
