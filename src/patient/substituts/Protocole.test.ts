import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import textesP23 from '../../../docs/patient/textes-p23.md?raw';
import TitrationPatch, { DEFAULT_TITRATION_DOSE } from '../../components/TitrationPatch';
import { controlerTexte } from '../../content/tabac/controleTextes';
import {
  IDEES_FAUSSES,
  PHRASE_DECOUPE,
  SECTIONS_PROTOCOLE,
  SIGNES_EXCES,
  SIGNES_MANQUE,
  SIGNES_URGENCE,
} from '../../content/tabac/modulation';
import { IllustrationPatient, ILLUSTRATION_SECTION, illustrationPatientConnue } from '../illustrations';
import PatientSubstituts from './PatientSubstituts';
import Protocole, { CorpsAjuster } from './Protocole';
import {
  PHRASE_COCHER,
  PHRASE_DESSIN,
  PHRASE_PLAFOND,
  PHRASE_RAPPEL_SOIGNANT,
  PLAFOND_QUARTS,
  PROPS_TITRATION_PATIENT,
  SUIVI_VIDE,
  gesteEntre,
  rappelAtteint,
  suivreGeste,
  type Geste,
} from './titrationPatient';

// Banc d'essai des clics, sans navigateur (même principe que `situations/renduOutils.test.tsx`) : tant
// que `etatDuBanc` est nul, `useState` est celui de React ; sinon `monter` rejoue un composant comme une
// fonction, état gardé d'un rendu à l'autre.
let etatDuBanc: ((initial: unknown) => [unknown, (valeur: unknown) => void]) | null = null;
vi.mock('react', async (importOriginal) => {
  const reel = await importOriginal<typeof import('react')>();
  return {
    ...reel,
    useState: (initial: unknown) =>
      etatDuBanc ? etatDuBanc(initial) : (reel.useState as (i: unknown) => unknown)(initial),
  };
});

/** Monte un composant hors de React : `rendre(props)` rend l'arbre, état gardé d'un appel à l'autre. */
function monter<P>(Composant: (props: P) => unknown): (props: P) => unknown {
  const casiers: unknown[] = [];
  return (props) => {
    let rang = 0;
    etatDuBanc = (initial) => {
      const k = rang++;
      if (!(k in casiers)) casiers[k] = initial;
      return [
        casiers[k],
        (valeur) => {
          casiers[k] = typeof valeur === 'function' ? (valeur as (v: unknown) => unknown)(casiers[k]) : valeur;
        },
      ];
    };
    try {
      return Composant(props);
    } finally {
      etatDuBanc = null;
    }
  };
}

interface Element {
  type: unknown;
  props: Record<string, unknown> & { children?: unknown };
}

/** Tous les éléments d'un arbre, sans entrer dans les composants. */
function elements(noeud: unknown): Element[] {
  if (Array.isArray(noeud)) return noeud.flatMap(elements);
  if (noeud === null || typeof noeud !== 'object' || !('props' in noeud)) return [];
  const element = noeud as Element;
  return [element, ...elements(element.props.children)];
}

const rien = () => {};

function html(section: (typeof SECTIONS_PROTOCOLE)[number]['id']): string {
  return renderToStaticMarkup(createElement(Protocole, { section, onBack: rien, onOuvrirOutil: rien }));
}

function texte(rendu: string): string {
  return rendu
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Pour comparer sans tenir compte des espaces ni de l'apostrophe typographique. */
function compact(s: string): string {
  return s.replace(/’/g, "'").replace(/\s+/g, '');
}

describe('Protocole — une section par écran', () => {
  it.each(SECTIONS_PROTOCOLE.map((s) => [s.id, s.accroche] as const))(
    '%s : titre, accroche, bouton Retour, aucun interdit dans le texte visible',
    (id, accroche) => {
      const rendu = html(id);
      expect(rendu).toContain('<h1');
      expect(compact(texte(rendu))).toContain(compact(accroche));
      expect(texte(rendu)).toContain('Retour');
      expect(controlerTexte(texte(rendu))).toEqual([]);
    },
  );

  it('chaque texte de la section est affiché (rien n\'est perdu à l\'écran)', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      const visible = texte(html(section.id));
      for (const bloc of section.corps) {
        if (bloc.type === 'paragraphe') expect(compact(visible)).toContain(compact(bloc.texte));
        if (bloc.type === 'liste') {
          for (const item of bloc.items) expect(compact(visible)).toContain(compact(item));
        }
      }
    }
  });

  it('observer : les deux listes de signes côte à côte, dans un même conteneur', () => {
    const rendu = html('observer');
    const conteneur = /<div class="[^"]*deuxListes[^"]*">(.*?)<\/div><\/div>|<div class="[^"]*deuxListes[^"]*">(.*)/s.exec(rendu);
    expect(conteneur).not.toBeNull();
    const dedans = texte(conteneur![0]);
    expect(dedans).toContain(SIGNES_MANQUE.titre);
    expect(dedans).toContain(SIGNES_EXCES.titre);
    // pas d'alarme : ni bloc d'alerte, ni rôle alert
    expect(rendu).not.toMatch(/role="alert"/);
  });

  it('limites : la phrase du 3114 puis les signes d\'urgence, seuls dans le bloc d\'alerte', () => {
    const rendu = html('limites');
    const alertes = rendu.match(/<section[^>]*role="alert"[^>]*>.*?<\/section>/gs) ?? [];
    expect(alertes).toHaveLength(1);
    const alerte = texte(alertes[0] ?? '');
    expect(alerte).toContain(SIGNES_URGENCE.urgence.titre);
    for (const item of SIGNES_URGENCE.urgence.items) expect(alerte).toContain(item);
    expect(alerte).not.toContain(SIGNES_URGENCE.rapidement.titre);
    const phrase = compact('Idées suicidaires : appelez le 3114, gratuit, jour et nuit. En danger immédiat : le 15 ou le 112.');
    expect(compact(alerte).startsWith(phrase + compact(SIGNES_URGENCE.urgence.titre))).toBe(true);
    // Dite une seule fois sur l'écran, et ses numéros s'appellent d'un appui.
    expect(compact(texte(rendu)).split(phrase)).toHaveLength(2);
    expect(rendu.match(/suicid/gi)).toHaveLength(1);
    const ouverture = alertes[0]!.slice(0, alertes[0]!.indexOf('<h2'));
    expect([...ouverture.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map((m) => [m[1], m[2]])).toEqual([
      ['tel:3114', '3114'],
      ['tel:15', '15'],
      ['tel:112', '112'],
    ]);
  });

  it('limites : les médicaments et leur consigne, mot pour mot', () => {
    const visible = texte(html('limites')).replace(/’/g, "'");
    expect(visible).toContain('méthadone (traitement de substitution aux opiacés)');
    expect(visible).toContain('ropinirole (maladie de Parkinson)');
    expect(visible).toContain(
      "Prévenez votre médecin ou votre pharmacien avant d'arrêter, ou si vous fumez nettement moins. Ne modifiez rien vous-même. Cette liste n'est pas complète : dites-lui tout ce que vous prenez, surtout un traitement psychiatrique.",
    );
  });

  it('ajuster : les règles, puis le patch manipulable, sans autre chiffre que l\'année de la source', () => {
    const rendu = html('ajuster');
    const visible = texte(rendu);
    expect(visible).toContain('Ajuster mon patch');
    expect(visible).toContain('− ½ − ¼ + ¼ + ½');
    expect(visible).toContain('En cas de doute, voyez votre soignant.');
    expect(visible).toContain('hors de portée des enfants');
    expect(PHRASE_DECOUPE.match(/\d+/g)).toEqual(['2014']);
    expect(visible.replace(PHRASE_DECOUPE, '')).not.toMatch(/\d/);
    // l'ordre : règles, puis découpe (une seule fois), puis patch, puis précaution enfants
    expect(visible.split(PHRASE_DECOUPE)).toHaveLength(2);
    expect(visible.indexOf('Après un changement')).toBeLessThan(visible.indexOf(PHRASE_DECOUPE));
    expect(visible.indexOf(PHRASE_DECOUPE)).toBeLessThan(visible.indexOf('− ½'));
    expect(visible.indexOf('− ½')).toBeLessThan(visible.indexOf('hors de portée des enfants'));
  });

  it('ajuster : le rappel du soignant est absent à l\'arrivée, sa zone d\'annonce déjà là', () => {
    const rendu = html('ajuster');
    expect(texte(rendu)).not.toContain(PHRASE_RAPPEL_SOIGNANT);
    expect(rendu).toMatch(/<div aria-live="polite"><\/div>/);
  });

  it('dans-le-temps : le renvoi vers l\'outil « plan de secours » est un bouton', () => {
    const rendu = html('dans-le-temps');
    expect(rendu).toMatch(/<button[^>]*>.*Si j.ai un écart — le plan de secours/s);
  });

  it('idees-fausses : une entrée par idée, chacune suivie de son fait', () => {
    const rendu = html('idees-fausses');
    expect(rendu.match(/ideeTitre/g)).toHaveLength(IDEES_FAUSSES.length);
  });
});

describe('Ajuster mon patch — le rappel après trois hausses de suite', () => {
  const dose = (quartsJour: number, quartsNuit = 4, jourNuit = false) => ({ quartsJour, quartsNuit, jourNuit });

  it('la phrase validée le 2026-12-22, mot pour mot et sans interdit', () => {
    expect(PHRASE_RAPPEL_SOIGNANT).toBe(
      'Vous pouvez en parler à un soignant si vous avez besoin d’aide pour ajuster.',
    );
    expect(controlerTexte(PHRASE_RAPPEL_SOIGNANT)).toEqual([]);
  });

  it.each<[string, Geste[], boolean]>([
    ['aucun geste', [], false],
    ['deux hausses', ['hausse', 'hausse'], false],
    ['trois hausses', ['hausse', 'hausse', 'hausse'], true],
    ['quatre hausses : le rappel reste', ['hausse', 'hausse', 'hausse', 'hausse'], true],
    ['2 hausses, 1 baisse, 2 hausses', ['hausse', 'hausse', 'baisse', 'hausse', 'hausse'], false],
    ['trois hausses puis une baisse', ['hausse', 'hausse', 'hausse', 'baisse'], false],
    ['une baisse puis trois hausses', ['baisse', 'hausse', 'hausse', 'hausse'], true],
  ])('règle : %s', (_, gestes, attendu) => {
    expect(rappelAtteint(gestes)).toBe(attendu);
  });

  it('un quart ou un demi, de jour ou de nuit : un geste ; la bascule jour / nuit n\'en est pas un', () => {
    expect(gesteEntre(dose(4), dose(5))).toBe('hausse');
    expect(gesteEntre(dose(4), dose(6))).toBe('hausse');
    expect(gesteEntre(dose(4), dose(3))).toBe('baisse');
    expect(gesteEntre(dose(4), dose(2))).toBe('baisse');
    expect(gesteEntre(dose(4, 2, true), dose(4, 3, true))).toBe('hausse');
    expect(gesteEntre(dose(4, 4, true), dose(4, 2, true))).toBe('baisse');
    expect(gesteEntre(dose(4), dose(4, 4, true))).toBeNull();
  });

  it('la bascule jour / nuit entre deux hausses ne remet pas le compte à zéro', () => {
    const suivi = [dose(5), dose(6), dose(6, 4, true), dose(7, 4, true)].reduce(suivreGeste, SUIVI_VIDE);
    expect(suivi.gestes).toEqual(['hausse', 'hausse', 'hausse']);
  });

  it('le suivi part du réglage d\'arrivée du patch', () => {
    expect(SUIVI_VIDE).toEqual({ dose: DEFAULT_TITRATION_DOSE, gestes: [] });
  });

  /** L'écran et son patch, montés ensemble : on y touche les vrais boutons. */
  function ecran() {
    const rendreCorps = monter(CorpsAjuster);
    const rendrePatch = monter(TitrationPatch);
    const corps = SECTIONS_PROTOCOLE.find((s) => s.id === 'ajuster')!.corps;
    const arbre = () => elements(rendreCorps({ corps, onOuvrirOutil: rien }));
    /** Un tour de rendu des deux : le patch, puis les phrases de l'écran, comme à l'œil. */
    const patch = () => {
      const pose = arbre().find((e) => e.type === TitrationPatch)!;
      return elements(rendrePatch(pose.props as unknown as Parameters<typeof TitrationPatch>[0]));
    };
    const bouton = (nom: string) => patch().find((e) => e.type === 'button' && e.props.children === nom)!;
    // « L'envie de fumer persiste » (première case) rend les hausses possibles.
    const cocher = (rang: number, coche: boolean) =>
      (patch().filter((e) => e.type === 'input')[rang].props.onChange as (e: unknown) => void)({ target: { checked: coche } });
    cocher(0, true);
    return {
      bouton,
      cocherEnvie: (coche: boolean) => cocher(0, coche),
      cocherExces: (coche: boolean) => cocher(1, coche),
      /** Celles des phrases du « + » éteint que l'écran montre, patch compris. */
      phrases: () => {
        const visibles = [...arbre(), ...patch()].filter((e) => e.type === 'p').map((e) => e.props.children);
        return [PHRASE_COCHER, PHRASE_PLAFOND, PROPS_TITRATION_PATIENT.labels.alerte].filter((p) => visibles.includes(p));
      },
      toucher: (nom: string) => {
        expect(bouton(nom).props.disabled, `${nom} inactif`).toBe(false);
        (bouton(nom).props.onClick as () => void)();
      },
      rappel: () => {
        const zone = arbre().find((e) => e.props['aria-live'] === 'polite')!;
        return elements(zone.props.children).map((e) => e.props.children);
      },
    };
  }

  it('à l\'écran : absent jusqu\'à la deuxième hausse, présent à la troisième, boutons toujours actifs sous le plafond', () => {
    const { toucher, rappel, bouton } = ecran();
    toucher('− ½');
    toucher('+ ¼');
    toucher('+ ½');
    expect(rappel()).toEqual([]);
    toucher('+ ¼');
    expect(rappel()).toEqual([PHRASE_RAPPEL_SOIGNANT]);
    expect(bouton('+ ¼').props.disabled).toBe(false);
    expect(bouton('+ ½').props.disabled).toBe(false);
    toucher('+ ¼');
    expect(rappel()).toEqual([PHRASE_RAPPEL_SOIGNANT]);
  });

  it('à l\'écran : une baisse retire le rappel et remet le compte à zéro', () => {
    const { toucher, rappel } = ecran();
    for (const nom of ['− ½', '+ ¼', '+ ¼', '+ ¼', '− ¼']) toucher(nom);
    expect(rappel()).toEqual([]);
    toucher('+ ¼');
    toucher('+ ¼');
    expect(rappel()).toEqual([]);
    toucher('+ ¼');
    expect(rappel()).toEqual([PHRASE_RAPPEL_SOIGNANT]);
  });

  it('le plafond : un patch de plus que le départ, et ses trois phrases mot pour mot, sans interdit', () => {
    expect(PLAFOND_QUARTS).toBe(8);
    expect(PROPS_TITRATION_PATIENT.plafondQuarts).toBe(PLAFOND_QUARTS);
    expect(PHRASE_PLAFOND).toBe(
      'C’est le maximum à régler seul. Si l’envie persiste, voyez votre soignant avant d’aller plus loin.',
    );
    expect(PHRASE_COCHER).toBe('Cochez d’abord ce que vous ressentez');
    expect(compact(textesP23)).toContain(compact(PHRASE_DESSIN));
    for (const phrase of [PHRASE_PLAFOND, PHRASE_COCHER, PHRASE_DESSIN]) expect(controlerTexte(phrase)).toEqual([]);
  });

  it('au plafond : sa phrase à 8 quarts, absente à 7, et elle repart après « − ¼ »', () => {
    const { toucher, rappel, bouton } = ecran();
    for (const nom of ['+ ½', '+ ¼']) toucher(nom);
    expect(rappel()).toEqual([]);
    toucher('+ ¼');
    // Troisième hausse, mais au plafond : la phrase la plus forte, seule.
    expect(rappel()).toEqual([PHRASE_PLAFOND]);
    expect(bouton('+ ¼').props.disabled).toBe(true);
    expect(bouton('+ ½').props.disabled).toBe(true);
    toucher('− ¼');
    expect(rappel()).toEqual([]);
    expect(bouton('+ ¼').props.disabled).toBe(false);
  });

  it('« + » éteint : une seule phrase à la fois, celle de la cause', () => {
    const { toucher, phrases, rappel, cocherEnvie, cocherExces } = ecran();
    const alerte = PROPS_TITRATION_PATIENT.labels.alerte;
    expect(phrases()).toEqual([]);
    // La case n'est pas cochée.
    cocherEnvie(false);
    expect(phrases()).toEqual([PHRASE_COCHER]);
    // Des signes d'excès : l'alerte, avec ou sans l'envie cochée.
    cocherExces(true);
    expect(phrases()).toEqual([alerte]);
    cocherEnvie(true);
    expect(phrases()).toEqual([alerte]);
    cocherExces(false);
    // Le plafond, l'envie cochée ou non.
    toucher('+ ½');
    toucher('+ ½');
    expect(phrases()).toEqual([PHRASE_PLAFOND]);
    cocherEnvie(false);
    expect(phrases()).toEqual([PHRASE_PLAFOND]);
    // Le plafond ET des signes d'excès : on baisse, l'alerte parle seule.
    cocherExces(true);
    expect(phrases()).toEqual([alerte]);
    expect(rappel()).toEqual([]);
  });

  it('la phrase sur le dessin est sous le patch dès l’arrivée, une seule fois', () => {
    const visible = texte(html('ajuster'));
    expect(visible.split(PHRASE_DESSIN)).toHaveLength(2);
    expect(visible.indexOf(PHRASE_DESSIN)).toBeGreaterThan(visible.indexOf('+ ½'));
    expect(visible).toContain(PHRASE_COCHER);
    expect(visible).not.toContain(PHRASE_PLAFOND);
  });
});

describe('Protocole — les six sections illustrées (R5)', () => {
  it('chaque section de SECTIONS_PROTOCOLE a une illustration présente au registre', () => {
    expect(SECTIONS_PROTOCOLE.length).toBeGreaterThan(0);
    for (const section of SECTIONS_PROTOCOLE) {
      const id = ILLUSTRATION_SECTION[section.id];
      expect(id, `${section.id} : sans illustration`).toBeDefined();
      expect(illustrationPatientConnue(id), `${section.id} : ${id} absent du registre`).toBe(true);
    }
  });

  it('une image propre à chaque section, jamais la même pour deux', () => {
    const ids = SECTIONS_PROTOCOLE.map((s) => ILLUSTRATION_SECTION[s.id]);
    expect(new Set(ids).size).toBe(SECTIONS_PROTOCOLE.length);
    const rendus = ids.map((id) => renderToStaticMarkup(createElement(IllustrationPatient, { id })));
    expect(new Set(rendus).size).toBe(SECTIONS_PROTOCOLE.length);
  });

  it('le rendu de chaque section contient son image : décorative (alt vide), sans texte, sous le titre', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      const id = ILLUSTRATION_SECTION[section.id];
      const rendu = html(section.id);
      const cadre = rendu.match(/<div[^>]*data-illustration="([^"]+)"[^>]*>/);
      expect(cadre?.[1], section.id).toBe(id);
      expect(cadre![0], section.id).toMatch(/aria-hidden="true"/);
      expect(rendu, section.id).toMatch(
        new RegExp(`data-illustration="${id}"[^>]*><img[^>]* src="[^"]*/scenes/${id}\\.webp"[^>]* alt=""`),
      );
      // Aucun lien, sauf les numéros d'appel de l'encadré d'urgence.
      expect(rendu, section.id).not.toMatch(/<text|<image|href=(?!"tel:)/);
      if (section.id !== 'limites') expect(rendu, section.id).not.toContain('href=');
      // un seul dessin par écran, juste après le titre et avant le texte de la section
      expect(rendu.match(/data-illustration=/g), section.id).toHaveLength(1);
      expect(rendu.indexOf('data-illustration='), section.id).toBeGreaterThan(rendu.indexOf('</h1>'));
      expect(rendu.indexOf('data-illustration='), section.id).toBeLessThan(rendu.indexOf(section.accroche.slice(0, 20)));
    }
  });

  it('limites : le dessin précède le bloc d’alerte, jamais entre son titre et son texte', () => {
    const rendu = html('limites');
    const alerte = rendu.indexOf('role="alert"');
    expect(alerte).toBeGreaterThan(-1);
    expect(rendu.indexOf('data-illustration=')).toBeLessThan(alerte);
    // l'alerte est un bloc d'un seul tenant : aucun dessin dedans
    const bloc = rendu.match(/<section[^>]*role="alert"[^>]*>.*?<\/section>/s);
    expect(bloc?.[0]).not.toContain('data-illustration');
    expect(bloc?.[0]).not.toContain('<svg');
    expect(bloc?.[0]).not.toContain('<img');
  });

  it('modulation.ts ne porte aucun champ d’image : le contenu ignore sa mise en image', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      expect(Object.keys(section).sort(), section.id).toEqual(['accroche', 'corps', 'id', 'titre']);
    }
  });
});

describe('Fiche du patch — le renvoi « cf. titration » mène à « ajuster »', () => {
  it('devient un lien (bouton) dans la phrase, qui nomme l\'écran ouvert', () => {
    const rendu = renderToStaticMarkup(
      createElement(PatientSubstituts, {
        liste: null,
        onOpenListe: rien,
        forme: 'patch',
        onOpenForme: rien,
        onBack: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );
    expect(rendu).toMatch(/<button[^>]*>voir « Ajuster mon patch »<\/button>\)/);
    expect(rendu).not.toContain('titration');
    expect(compact(texte(rendu))).toContain(compact('dose de nuit plus faible, voir « Ajuster mon patch »).'));
  });

  it('les autres fiches n\'ont pas ce lien', () => {
    const rendu = renderToStaticMarkup(
      createElement(PatientSubstituts, {
        liste: null,
        onOpenListe: rien,
        forme: 'gomme',
        onOpenForme: rien,
        onBack: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );
    expect(rendu).not.toMatch(/titration|Ajuster mon patch/);
  });
});

describe('Sommaire de Comprendre', () => {
  const rendre = (liste: 'substituts' | 'protocole' | 'fiches' | null) =>
    renderToStaticMarkup(
      createElement(PatientSubstituts, {
        liste,
        onOpenListe: rien,
        forme: null,
        onOpenForme: rien,
        onBack: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );

  it('montre les trois entrées, avec les nombres calculés, et la question en bas', () => {
    const rendu = texte(rendre(null));
    expect(rendu).toContain('Les cinq formes');
    expect(rendu).toContain('Ajuster au quotidien');
    expect(rendu).toContain('Situations courantes');
    expect(rendu).toContain('Cinq formes, et comment utiliser chacune.');
    expect(rendu).toContain('Treize situations');
    // Les listes elles-mêmes ne sont plus au sommaire.
    expect(rendu).not.toContain('Patch (24 h / 16 h)');
    expect(rendu).not.toContain(SECTIONS_PROTOCOLE[0].accroche);
  });

  it('chaque entrée ouvre sa liste, avec un bouton Retour', () => {
    const substituts = texte(rendre('substituts'));
    expect(substituts).toContain('Retour');
    expect(substituts).toContain('Patch (24 h / 16 h)');
    expect(substituts).toContain('Choisissez la forme que vous utilisez.');
    const protocole = texte(rendre('protocole'));
    expect(protocole).toContain(SECTIONS_PROTOCOLE[0].titre);
    expect(protocole).toContain(SECTIONS_PROTOCOLE[0].accroche);
    expect(texte(rendre('fiches'))).toContain('Les envies du matin');
  });
});
