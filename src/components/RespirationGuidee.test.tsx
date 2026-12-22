/**
 * Option « sortie en comptant » de `RespirationGuidee` (D24) : le bouton de fin n'apparaît qu'à la
 * fin de l'exercice, jamais à l'ouverture. Rendu en chaîne : `createPortal` est remplacé par « rendre
 * l'enfant sur place » (le rendu serveur ne connaît pas les portails), comme dans
 * `renduConsultation.test.tsx`, qui garde par ailleurs le rendu de la consultation à l'identique.
 */
import type { ReactElement, ReactNode } from 'react';
import { createElement, isValidElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import RespirationGuidee from './RespirationGuidee';
import type { RespirationGuideeProps } from './RespirationGuidee';

vi.mock('react-dom', async (importOriginal) => {
  const original = await importOriginal<typeof import('react-dom')>();
  return { ...original, createPortal: (enfant: ReactNode) => enfant };
});

// Banc d'essai des clics (aucun navigateur ici, rendu en chaîne seulement) : tant que `harnais` est nul,
// les crochets sont ceux de React (les rendus en chaîne ci-dessous n'y voient rien) ; sinon `monter`
// rejoue le composant comme une fonction, avec un état gardé entre deux rendus, pour appeler les
// `onClick` de l'arbre rendu et relire l'écran d'après. Les effets (minuteurs) ne tournent pas.
interface Harnais {
  useState: (initial: unknown) => [unknown, (valeur: unknown) => void];
  useRef: (initial: unknown) => { current: unknown };
  useId: () => string;
  /** Facultatif : garde les effets d'un rendu pour qu'un test les joue lui-même (sinon, ignorés). */
  useEffect?: (effet: () => unknown) => void;
}
let harnais: Harnais | null = null;
vi.mock('react', async (importOriginal) => {
  const reel = await importOriginal<typeof import('react')>();
  return {
    ...reel,
    useState: (initial: unknown) => (harnais ? harnais.useState(initial) : (reel.useState as (i: unknown) => unknown)(initial)),
    useRef: (initial: unknown) => (harnais ? harnais.useRef(initial) : (reel.useRef as (i: unknown) => unknown)(initial)),
    useId: () => (harnais ? harnais.useId() : reel.useId()),
    useEffect: (...args: Parameters<typeof reel.useEffect>) =>
      harnais ? harnais.useEffect?.(args[0]) : reel.useEffect(...args),
  };
});

const documentAvant = (globalThis as { document?: unknown }).document;
beforeAll(() => {
  (globalThis as { document?: unknown }).document = { body: {} };
});
afterAll(() => {
  (globalThis as { document?: unknown }).document = documentAvant;
});

describe('RespirationGuidee — bouton de fin (D24)', () => {
  it('à l\'ouverture, même avec l\'option, ni « J\'ai terminé » ni libellé fourni : on démarre d\'abord', () => {
    const html = renderToStaticMarkup(
      createElement(RespirationGuidee, { onClose: () => {}, onTerminer: () => {}, libelleTerminer: 'Fini' }),
    );
    expect(html).toContain('Démarrer l&#x27;exercice');
    expect(html).not.toContain('Fini');
    expect(html).not.toContain('J&#x27;ai terminé');
  });

  it('sans l\'option, le même rendu qu\'avec à l\'ouverture (la consultation ne voit rien)', () => {
    const sans = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {} }));
    const avec = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {}, onTerminer: () => {} }));
    expect(avec).toBe(sans);
  });
});

describe('RespirationGuidee — forme de l\'app (P12/S15)', () => {
  /** La balise du cercle guidé (le seul élément qui porte une échelle en style en ligne). */
  function cercle(html: string): string {
    const balise = /<div[^>]*style="transform:scale\([^"]*"[^>]*>/.exec(html)?.[0];
    expect(balise, 'cercle introuvable').toBeTruthy();
    return balise!;
  }

  it('sans la prop, le rendu d\'avant : courbe de la feuille (linear), aucun attribut pour l\'app', () => {
    const sans = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {} }));
    expect(renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {}, formeApp: false }))).toBe(sans);
    // Le style en ligne d'avant, à l'identique : l'échelle et la durée de la phase, rien d'autre.
    expect(cercle(sans)).toMatch(/style="transform:scale\(0\.55\);transition-duration:5s"/);
    expect(sans).not.toContain('data-respirer');
    expect(sans).not.toContain('ease-in-out');
  });

  it('avec la prop : le cercle ralentit en fin de souffle et porte l\'attribut de l\'app', () => {
    const sans = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {} }));
    const avec = renderToStaticMarkup(createElement(RespirationGuidee, { onClose: () => {}, formeApp: true }));
    expect(cercle(avec)).toContain('transform:scale(0.55);transition-duration:5s;transition-timing-function:ease-in-out');
    expect(cercle(avec)).toContain('data-respirer="cercle"');
    // Rien d'autre ne change : sans ces deux ajouts au cercle, le reste du rendu est le même.
    const ramene = avec.replace(';transition-timing-function:ease-in-out', '').replace(' data-respirer="cercle"', '');
    expect(ramene).toBe(sans);
  });
});

const BULLES = { coherence: 'Phrase du rythme égal.', '478': 'Phrase du rythme avec retenue.' } as const;
const rien = () => {};
const rendre = (props: Partial<RespirationGuideeProps>) =>
  renderToStaticMarkup(createElement(RespirationGuidee, { onClose: rien, ...props }));

describe('RespirationGuidee — sans les nouvelles props, rien ne change (P16/S6)', () => {
  let sans = '';
  beforeAll(() => {
    sans = rendre({});
  });

  it('feuille : `onRythme`, `bulles` ou `rythmeInitial` par défaut ne changent pas un octet', () => {
    expect(rendre({ onRythme: rien })).toBe(sans);
    expect(rendre({ bulles: BULLES })).toBe(sans);
    expect(rendre({ rythmeInitial: 'coherence' })).toBe(sans);
    expect(rendre({ integre: false })).toBe(sans);
  });

  it('feuille : le voile, la croix et le sélecteur à deux boutons sont toujours là', () => {
    expect(sans).toContain('role="dialog"');
    expect(sans).toContain('aria-modal="true"');
    expect(sans).toContain('aria-label="Fermer"');
    expect(sans).toContain('aria-label="Choisir un rythme"');
    expect(sans).not.toContain('Passer en');
    expect(sans).not.toContain('À propos de ce rythme');
  });
});

describe('RespirationGuidee — dans la page (`integre`, P16/S6)', () => {
  let integre = '';
  beforeAll(() => {
    integre = rendre({ integre: true });
  });

  it('ni voile, ni capture du focus, ni croix, ni sélecteur à deux boutons', () => {
    expect(integre).not.toContain('role="dialog"');
    expect(integre).not.toContain('aria-modal');
    expect(integre).not.toContain('aria-label="Fermer"');
    expect(integre).not.toContain('Choisir un rythme');
    expect(integre).not.toContain('aria-pressed');
  });

  it('le cercle, la consigne et le bouton de départ sont ceux de la feuille', () => {
    expect(integre).toContain('Démarrer l&#x27;exercice');
    expect(integre).toContain('Prêt·e ?');
    expect(integre).toContain('Un rythme égal : inspirez et expirez sur 5 secondes chacun.');
    expect(integre).toMatch(/style="transform:scale\(0\.55\);transition-duration:5s"/);
  });

  it('un seul rythme, sans bascule (P18/S4) : le 5 s / 5 s nommé, aucun 4-7-8', () => {
    expect(integre).toContain('Cohérence cardiaque — 5 s / 5 s'); // le rythme affiché
    expect(integre).not.toContain('Passer en');
    expect(integre).not.toContain('4-7-8');
    expect(integre).not.toContain('Retenez');
  });

  it('le mouvement réduit s\'applique au cercle de la forme intégrée (même attribut que l\'app)', () => {
    expect(integre).toContain('data-respirer="cercle"');
  });

  it('la fin de l\'exercice garde son signal : `onTerminer` ne paraît pas à l\'ouverture', () => {
    const avec = rendre({ integre: true, onTerminer: rien, libelleTerminer: 'Fini' });
    expect(avec).toBe(integre);
  });

  it('le rythme est celui de l\'ouverture (`rythmeInitial`), toujours sans bascule', () => {
    const html = rendre({ integre: true, rythmeInitial: '478' });
    expect(html).toContain('Inspirez 4 s, retenez 7 s, soufflez lentement sur 8 s.');
    expect(html).not.toContain('Passer en');
    expect(html).not.toContain('aria-pressed');
    expect(html).toMatch(/style="transform:scale\(0\.55\);transition-duration:4s"/);
  });

  it('`rythmeInitial: \'478\'` vaut aussi pour la feuille (consultation : le sélecteur d\'origine, le rythme choisi)', () => {
    const html = rendre({ rythmeInitial: '478' });
    expect(html).toContain('role="dialog"');
    expect(html).toContain('Inspirez 4 s, retenez 7 s, soufflez lentement sur 8 s.');
  });

  it('sans `bulles`, pas de bouton « i » ; avec, il est replié à l\'ouverture', () => {
    expect(integre).not.toContain('aria-expanded');
    expect(integre).not.toContain('À propos de ce rythme');
    const avec = rendre({ integre: true, bulles: BULLES });
    expect(avec).toContain('aria-expanded="false"');
    expect(avec).toMatch(/aria-controls="[^"]+"/);
    expect(avec).toContain('aria-label="À propos de ce rythme"');
    expect(avec).not.toContain(BULLES.coherence);
    expect(avec).not.toContain(BULLES['478']);
  });
});

/** Lecture d'un fichier du dépôt (Vitest ne rend pas le texte brut d'une feuille CSS). */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

describe('RespirationGuidee — le bouton « i » (P16/S6)', () => {
  it('fait 44 px de côté (cible tactile minimale du projet)', () => {
    const css = lireFichier('./RespirationGuidee.module.css');
    expect(css).toMatch(/\.infoBtn \{[^}]*width: var\(--target-min\);[^}]*height: var\(--target-min\);/);
  });
});

// ---------------------------------------------------------------------------------------------
// Les clics : le banc d'essai rejoue le composant comme une fonction, état gardé d'un rendu à l'autre.
// ---------------------------------------------------------------------------------------------

function monter(props: Partial<RespirationGuideeProps>, effets?: Array<() => unknown>) {
  const casiers = new Map<number, unknown>();
  let rang = 0;
  const banc: Harnais = {
    useEffect: effets ? (effet) => void effets.push(effet) : undefined,
    useState: (initial) => {
      const k = rang++;
      if (!casiers.has(k)) casiers.set(k, typeof initial === 'function' ? (initial as () => unknown)() : initial);
      return [
        casiers.get(k),
        (valeur) => {
          casiers.set(k, typeof valeur === 'function' ? (valeur as (v: unknown) => unknown)(casiers.get(k)) : valeur);
        },
      ];
    },
    useRef: (initial) => {
      const k = rang++;
      if (!casiers.has(k)) casiers.set(k, { current: initial });
      return casiers.get(k) as { current: unknown };
    },
    useId: () => {
      rang++;
      return ':banc:';
    },
  };
  return (): ReactElement => {
    rang = 0;
    harnais = banc;
    try {
      return RespirationGuidee({ onClose: rien, ...props }) as ReactElement;
    } finally {
      harnais = null;
    }
  };
}

function* elements(noeud: unknown): Generator<ReactElement<{ children?: unknown }>> {
  if (Array.isArray(noeud)) {
    for (const n of noeud) yield* elements(n);
  } else if (isValidElement<{ children?: unknown }>(noeud)) {
    yield noeud;
    yield* elements(noeud.props.children);
  }
}

function texte(noeud: unknown): string {
  if (typeof noeud === 'string' || typeof noeud === 'number') return String(noeud);
  if (Array.isArray(noeud)) return noeud.map(texte).join('');
  if (isValidElement<{ children?: unknown }>(noeud)) return texte(noeud.props.children);
  return '';
}

/** Les `<button>` de l'arbre rendu, avec leur texte ; `cliquer` appelle leur `onClick`. */
function boutons(arbre: ReactElement) {
  return [...elements(arbre)]
    .filter((e) => e.type === 'button')
    .map((e) => ({
      texte: texte(e.props.children),
      label: (e.props as { 'aria-label'?: string })['aria-label'],
      expanded: (e.props as { 'aria-expanded'?: boolean })['aria-expanded'],
      cliquer: () => (e.props as { onClick: () => void }).onClick(),
    }));
}

function bouton(arbre: ReactElement, nom: string) {
  const trouve = boutons(arbre).find((b) => b.texte.includes(nom) || b.label === nom);
  expect(trouve, `bouton « ${nom} » introuvable`).toBeTruthy();
  return trouve!;
}

/** Les phrases `<p>` de l'arbre rendu. */
const paragraphes = (arbre: ReactElement) => [...elements(arbre)].filter((e) => e.type === 'p').map((e) => texte(e.props.children));

describe('RespirationGuidee — les rythmes (P18/S4 : deux dans la consultation, un dans l\'app)', () => {
  it('la feuille de la consultation garde ses deux rythmes : 5 s / 5 s et 4-7-8, au choix', () => {
    const rendu = monter({});
    const noms = boutons(rendu()).map((b) => b.texte);
    expect(noms).toContain('Cohérence cardiaque — 5 s / 5 s');
    expect(noms).toContain('4-7-8');
    bouton(rendu(), '4-7-8').cliquer();
    expect(paragraphes(rendu())).toContain('Inspirez 4 s, retenez 7 s, soufflez lentement sur 8 s.');
  });

  it('la feuille garde son sélecteur : choisir un rythme appelle aussi `onRythme`, le même rythme non', () => {
    const onRythme = vi.fn();
    const rendu = monter({ onRythme });
    bouton(rendu(), 'Cohérence cardiaque').cliquer();
    expect(onRythme).not.toHaveBeenCalled();
    bouton(rendu(), '4-7-8').cliquer();
    expect(onRythme).toHaveBeenCalledWith('478');
  });

  it('dans la page, ni à l\'ouverture ni en cours d\'exercice, aucun bouton ne change de rythme', () => {
    const onRythme = vi.fn();
    const rendu = monter({ integre: true, onRythme });
    const avant = boutons(rendu()).map((b) => b.texte);
    expect(avant.some((t) => /4-7-8|Passer en|Cohérence/.test(t))).toBe(false);
    bouton(rendu(), 'Démarrer l\'exercice').cliquer();
    const enCours = boutons(rendu()).map((b) => b.texte);
    expect(enCours).toContain('Pause');
    expect(enCours.some((t) => /4-7-8|Passer en|Cohérence/.test(t))).toBe(false);
    expect(onRythme).not.toHaveBeenCalled();
  });
});

describe('RespirationGuidee — la bulle d\'info (P16/S6)', () => {
  it('repliée à l\'ouverture ; le « i » la déplie avec la phrase du rythme affiché', () => {
    const rendu = monter({ integre: true, bulles: BULLES });
    const ferme = rendu();
    expect(boutons(ferme).find((b) => b.label === 'À propos de ce rythme')?.expanded).toBe(false);
    expect(paragraphes(ferme)).not.toContain(BULLES.coherence);

    bouton(ferme, 'À propos de ce rythme').cliquer();
    const ouvert = rendu();
    expect(boutons(ouvert).find((b) => b.label === 'À propos de ce rythme')?.expanded).toBe(true);
    expect(paragraphes(ouvert)).toContain(BULLES.coherence);
    expect(paragraphes(ouvert)).not.toContain(BULLES['478']);

    bouton(ouvert, 'À propos de ce rythme').cliquer();
    expect(paragraphes(rendu())).not.toContain(BULLES.coherence);
  });

  it('la phrase est celle du rythme affiché ; sans phrase pour lui, pas de « i »', () => {
    const rendu = monter({ integre: true, rythmeInitial: '478', bulles: BULLES });
    bouton(rendu(), 'À propos de ce rythme').cliquer();
    expect(paragraphes(rendu())).toContain(BULLES['478']);
    expect(paragraphes(rendu())).not.toContain(BULLES.coherence);
    const sansPhrase = rendre({ integre: true, bulles: { '478': BULLES['478'] } });
    expect(sansPhrase).not.toContain('À propos de ce rythme');
  });

  it('le « i » désigne la phrase qu\'il déplie (`aria-controls` = `id`)', () => {
    const rendu = monter({ integre: true, bulles: BULLES });
    bouton(rendu(), 'À propos de ce rythme').cliquer();
    const arbre = rendu();
    const phrase = [...elements(arbre)].find((e) => e.type === 'p' && texte(e.props.children) === BULLES.coherence);
    const id = (phrase?.props as { id?: string } | undefined)?.id;
    expect(id).toBeTruthy();
    const info = [...elements(arbre)].find((e) => (e.props as { 'aria-label'?: string })['aria-label'] === 'À propos de ce rythme');
    expect((info?.props as { 'aria-controls'?: string } | undefined)?.['aria-controls']).toBe(id);
  });
});

describe('RespirationGuidee — la fin de la séance signalée (`onFin`, P16/S7)', () => {
  it('sans `onFin`, le rendu est le même (feuille et forme intégrée) : la consultation ne voit rien', () => {
    expect(rendre({ onFin: rien })).toBe(rendre({}));
    expect(rendre({ integre: true, onFin: rien })).toBe(rendre({ integre: true }));
  });

  it('`onFin` est appelé quand le minuteur arrive au bout, pas avant ; aucun bouton de fin sans `onTerminer`', () => {
    // Minuteurs du navigateur : neutres (le banc joue les effets lui-même, sans attendre).
    const fenetreAvant = (globalThis as { window?: unknown }).window;
    (globalThis as { window?: unknown }).window = {
      setTimeout: () => 1,
      clearTimeout: () => {},
      setInterval: () => 1,
      clearInterval: () => {},
    };
    try {
      const onFin = vi.fn();
      const effets: Array<() => unknown> = [];
      // Une séance de 0 s : à peine démarrée, elle est au bout.
      const rendu = monter({ integre: true, dureeSeconde: 0, onFin }, effets);
      const jouer = () => {
        const arbre = rendu();
        effets.splice(0).forEach((effet) => effet());
        return arbre;
      };
      jouer();
      expect(onFin).not.toHaveBeenCalled();
      bouton(jouer(), 'Démarrer l\'exercice').cliquer();
      jouer(); // en cours, minuteur à 0 : la séance passe à sa fin
      expect(onFin).not.toHaveBeenCalled();
      const fin = jouer();
      expect(onFin).toHaveBeenCalled();
      expect(paragraphes(fin)).toContain('Bien joué.');
      expect(boutons(fin).map((b) => b.texte)).not.toContain('J\'ai terminé');
    } finally {
      (globalThis as { window?: unknown }).window = fenetreAvant;
    }
  });
});

describe('RespirationGuidee — départ direct et reprise (P22/S5, bouton « Envie »)', () => {
  const PRET = 'Prêt·e ?';
  const DEMARRER = 'Démarrer l&#x27;exercice';

  it('absents ou neutres : le rendu d\'avant, à l\'octet près (feuille et forme intégrée)', () => {
    for (const integre of [false, true]) {
      const avant = rendre({ integre });
      expect(rendre({ integre, departDirect: false })).toBe(avant);
      expect(rendre({ integre, reprise: null, onSeance: rien })).toBe(avant);
      expect(avant).toContain(PRET);
      expect(avant).toContain(DEMARRER);
    }
  });

  it('dès le premier rendu, l\'exercice : la phase, le minuteur et « Pause », ni « Prêt·e ? » ni « Démarrer »', () => {
    const html = rendre({ integre: true, departDirect: true });
    expect(html).toContain('Inspirez…');
    expect(html).toContain('2:00');
    expect(html).toMatch(/>Pause<\/button>/);
    expect(html).not.toContain(PRET);
    expect(html).not.toContain('Démarrer');
    // Maquette, planche 1-A : la consigne est sous « Pause » (à portée sur un petit téléphone) ; au bouton, au-dessus.
    const consigne = 'Un rythme égal : inspirez et expirez sur 5 secondes chacun.';
    expect(html.indexOf('>Pause</button>')).toBeLessThan(html.indexOf(consigne));
    const auBouton = rendre({ integre: true });
    expect(auBouton.indexOf(consigne)).toBeLessThan(auBouton.indexOf(DEMARRER));
    expect(html.split(consigne)).toHaveLength(2);
  });

  it('le cercle est peint contracté au premier rendu, puis dilaté : la première inspiration se voit', () => {
    const fenetreAvant = (globalThis as { window?: unknown }).window;
    (globalThis as { window?: unknown }).window = {
      setTimeout: () => 1,
      clearTimeout: rien,
      setInterval: () => 1,
      clearInterval: rien,
    };
    try {
      const effets: Array<() => unknown> = [];
      const rendu = monter({ integre: true, departDirect: true }, effets);
      const echelle = (arbre: ReactElement) =>
        [...elements(arbre)]
          .map((e) => (e.props as { style?: { transform?: string } }).style?.transform)
          .find((t) => t !== undefined);
      expect(echelle(rendu())).toBe('scale(0.55)');
      effets.splice(0).forEach((effet) => effet());
      expect(echelle(rendu())).toBe('scale(1)');
    } finally {
      (globalThis as { window?: unknown }).window = fenetreAvant;
    }
  });

  it('« Arrêter » après un départ direct rend le bouton de départ, qui relance', () => {
    const rendu = monter({ integre: true, departDirect: true });
    bouton(rendu(), 'Arrêter').cliquer();
    expect(paragraphes(rendu())).toContain(PRET);
    bouton(rendu(), 'Démarrer l\'exercice').cliquer();
    expect(boutons(rendu()).map((b) => b.texte)).toContain('Pause');
  });

  it('une séance laissée se retrouve où elle en était ; elle passe avant le départ direct', () => {
    const avec = (reprise: RespirationGuideeProps['reprise']) => rendre({ integre: true, departDirect: true, reprise });
    const enMarche = avec({ etat: 'running', restant: 83 });
    expect(enMarche).toContain('1:23');
    expect(enMarche).toContain('Inspirez…');
    const enPause = avec({ etat: 'paused', restant: 83 });
    expect(enPause).toContain('1:23');
    expect(enPause).toContain('En pause.');
    expect(avec({ etat: 'done', restant: 0 })).toContain('Bien joué.');
    expect(avec({ etat: 'idle', restant: 120 })).toContain(DEMARRER);
  });

  it('`onSeance` donne l\'état et le temps qui reste', () => {
    const onSeance = vi.fn();
    const effets: Array<() => unknown> = [];
    monter({ integre: true, onSeance }, effets)();
    effets.splice(0).forEach((effet) => effet());
    expect(onSeance).toHaveBeenLastCalledWith({ etat: 'idle', restant: 120 });
  });
});
