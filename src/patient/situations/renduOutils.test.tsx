/**
 * Rendu d'un outil dans son cadre de l'app patient (P11/S9, T3 ; `docs/patient/BRIEF.md`, planches
 * 1-A et 2-A des outils ; plein écran depuis P16/S2, planche 6) : la barre (le « ‹ » nommé « Retour »
 * et le titre), le pied (« J'ai terminé », pastille puis bouton plein et ce qu'il fait), la classe de
 * portée ; puis le « 4D » dans sa forme de l'app, l'exercice lancé.
 * Rendu en chaîne (`renderToStaticMarkup`), sans navigateur : la structure et les classes, pas
 * l'aspect — l'écran est vérifié par S16. La consultation, elle, est gardée par
 * `renduConsultation.test.tsx`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OUTILS, PREUVE_LABELS, outilsDeConsultation, selectionnerOutilsPertinents } from '../../content/tabac/outils';
import { CLE_FAVORIS } from '../favoris/favoris';
import { effacerDonneesPatient } from '../lib/storage';
import { AUTRE_CHOSE, DIRE_CE_QUI_SE_PASSE, EN_FAVORI, QUESTION_ECHELLE, REPERE_MAX, REPERE_MIN } from '../envie/textes';
import { SITUATIONS } from '../../content/tabac/situations';
import MinuteurGuide from '../../features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide';
import OutilChecklist from '../../features/tabac/boite-a-outils/outils-interactifs/OutilChecklist';
import PlanSecours from '../../features/tabac/boite-a-outils/outils-interactifs/PlanSecours';
import PlansSiAlors, {
  MANQUE_MOMENT,
  MOMENTS_APP,
} from '../../features/tabac/boite-a-outils/outils-interactifs/PlansSiAlors';
import Tirelire, { type ValeursDepartTirelire } from '../../features/tabac/boite-a-outils/outils-interactifs/Tirelire';
import type { OutilStore } from '../../features/tabac/boite-a-outils/outils-interactifs/types';
import { J_AI_TERMINE } from '../envie/textes';
import { itemsDuTest } from '../tests/banque';
import { TITRE_QUESTION } from '../questions/QuestionRepartie';
import { CLE_REPONSES } from '../tests/reponses';
import MesMotivations, { A_REGLER } from '../motivations/MesMotivations';
import { LIBELLES_PATIENT, SANS_NUANCE, nuances, outilPourApp, preuvePourApp } from './libellesPatient';
import { FERMER } from '../pensees/textes';
import PatientSituations, {
  CarteOutil,
  LectureMesReponses,
  ListePhrases,
  NOM_NUANCES,
  NuancesPhrase,
  OUTIL_ECART,
  OUTIL_PLANS,
  SOUS_TITRE_ECART,
  TITRE_ECART,
  TOUS_LES_OUTILS,
  TOUT,
  TousLesOutils,
  PIED_OUTIL,
  RETOUR_OUTIL,
  SOUS_TITRE_CRAINTES,
  accuseOutil,
  signaleSaFin,
} from './PatientSituations';
import { NOTER_MES_RAISONS } from '../envie/textes';
import { autresExercices, choisirExercice } from '../outils/exerciceEnvie';
import VagueCraving from '../../features/tabac/boite-a-outils/VagueCraving';
import RespirationGuidee, { type RespirationGuideeProps } from '../../components/RespirationGuidee';
import CadreOutil, { EXEMPTES_GESTE, estUnGeste } from './CadreOutil';
import { aUnDepart } from './depart';
import FinEnvie from '../envie/FinEnvie';
import { enregistrerGestes, sortirOutil } from '../envie/parcours';
import { QUESTION_APRES } from '../envie/textes';
import { destinationRetour } from '../jouer/etat';
import { JEUX } from '../jouer/jeux';
import Jouer from '../jouer/Jouer';
import { TEXTES } from '../jouer/textes';
import { CLE_PROGRESSION } from '../progression/gestes';
import {
  AJOUTS_PAR_SITUATION,
  TITRE_MAINTENANT,
  TITRE_PROCHAINE_FOIS,
  rangerEnDeuxTemps,
  rangerPourSituations,
  tempsDans,
  tempsDe,
} from '../outils/tempsOutils';
import NommerDabord from '../envie/NommerDabord';
import { LIGNE_FORME_RAPIDE } from '../substituts/formeRapide';
import { VOIR_LE_GESTE } from './AidesEnvie';
import { PHRASES, TITRE_RACINE_OUTILS } from './phrases';
import sourceSituations from './PatientSituations.tsx?raw';
import MesPenseesPieges, { type Etape as EtapePensees } from '../pensees/MesPenseesPieges';

// Banc d'essai des clics (P18/S4 ; même principe que `RespirationGuidee.test.tsx`) : aucun navigateur
// ici. Tant que `harnais` est nul, les crochets sont ceux de React (tous les rendus en chaîne de ce
// fichier n'y voient rien) ; sinon `monter` rejoue un composant comme une fonction, avec un état gardé
// d'un rendu à l'autre, pour appeler les gestionnaires de l'arbre rendu. Les effets ne tournent pas.
interface Harnais {
  useState: (initial: unknown) => [unknown, (valeur: unknown) => void];
  useRef: (initial: unknown) => { current: unknown };
}
let harnais: Harnais | null = null;
vi.mock('react', async (importOriginal) => {
  const reel = await importOriginal<typeof import('react')>();
  return {
    ...reel,
    useState: (initial: unknown) => (harnais ? harnais.useState(initial) : (reel.useState as (i: unknown) => unknown)(initial)),
    useRef: (initial: unknown) => (harnais ? harnais.useRef(initial) : (reel.useRef as (i: unknown) => unknown)(initial)),
    useEffect: (...args: Parameters<typeof reel.useEffect>) => (harnais ? undefined : reel.useEffect(...args)),
    // Les hooks de lecture de l'app (favoris, magasin, objectif) s'appuient sur eux : sans rendu React,
    // ils rendent leur valeur telle quelle (P18/S6, correctif de revue : l'écran réel monté dans le banc).
    useCallback: (...args: Parameters<typeof reel.useCallback>) => (harnais ? args[0] : reel.useCallback(...args)),
    useMemo: (...args: Parameters<typeof reel.useMemo>) => (harnais ? args[0]() : reel.useMemo(...args)),
  };
});

/** Monte `Composant(props)` hors de React : chaque appel du résultat rend l'arbre, état gardé. */
function monter<P>(Composant: (props: P) => unknown, props: P): () => unknown {
  const casiers = new Map<number, unknown>();
  let rang = 0;
  const banc: Harnais = {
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
  };
  return () => {
    rang = 0;
    harnais = banc;
    try {
      return Composant(props);
    } finally {
      harnais = null;
    }
  };
}

/** Le bouton de l'arbre dont le texte contient `nom` (échoue s'il manque). */
function boutonNomme(arbre: unknown, nom: string): ElementReact {
  const trouve = elements(arbre).find((e) => e.type === 'button' && texteElement(e).includes(nom));
  expect(trouve, `bouton « ${nom} » introuvable`).toBeDefined();
  return trouve!;
}

const rien = () => {};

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

/** Texte visible, apostrophes et espaces normalisées (le rendu échappe `'` en `&#x27;`). */
function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

/**
 * Texte tel que le lit un lecteur d'écran : un bouton nommé par `aria-label` (le « ‹ » rond du cadre,
 * P16/S2) est lu par son nom, à sa place.
 */
function lu(html: string): string {
  return texte(html.replace(/<button [^>]*aria-label="([^"]*)"[^>]*>/g, ' $1 <button>'));
}

/** Lecture d'un fichier du dépôt (Vitest ne rend pas le texte brut d'une feuille CSS). */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8');
}

function ecran(props: { situation?: string | null; phrase?: string | null; outil?: string | null; envie?: boolean }): string {
  return renderToStaticMarkup(
    createElement(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      phrase: props.phrase ?? null,
      situation: props.situation ?? null,
      outil: props.outil ?? null,
      onOpenSituation: rien,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
      envie: props.envie,
      onFinEnvie: rien,
    }),
  );
}

const SITUATION = SITUATIONS.find((s) => s.id === 'envie-irrepressible') ?? SITUATIONS[0];
const PLACE_NETTE = OUTILS.find((o) => o.interactif === 'place-nette')!;
const VAGUE = OUTILS.find((o) => o.interactif === 'vague4d')!;

/** Premier élément ouvrant dont la classe contient `nom` (classes de module : `_nom_hash`). */
function classe(nom: string): RegExp {
  return new RegExp(`class="[^"]*\\b_${nom}_[0-9a-f]+\\b`);
}

/** Le cadre seul (P16/S2), autour d'un contenu factice : `finAtteinte` donné. */
function cadre(finAtteinte: boolean, outil = PLACE_NETTE): string {
  return renderToStaticMarkup(
    createElement(CadreOutil, {
      outil,
      favori: false,
      onBasculerFavori: rien,
      onRetour: rien,
      onTerminer: rien,
      onFermer: rien,
      finAtteinte,
      zoneFavoris: null,
      children: createElement('p', null, 'Contenu de l\'outil'),
    }),
  );
}

describe('le cadre commun d\'un outil (planche 6 de P16, plein écran)', () => {
  // Outil ouvert directement (sans situation) : le cadre est le même que depuis une situation.
  const html = ecran({ outil: PLACE_NETTE.id });
  const t = lu(html);

  it('l\'écran porte la classe de portée et celle du cadre', () => {
    expect(html).toMatch(/^<div class="[^"]*\b_screen_[0-9a-f]+ _portee_[0-9a-f]+ _cadreOutil_[0-9a-f]+"/);
  });

  it('en haut, une barre : le « ‹ » rond, nommé « Retour », puis le titre de l\'outil en titre d\'écran', () => {
    expect(html).toMatch(classe('barreOutil'));
    const barre = html.slice(html.search(classe('barreOutil')));
    // Le « ‹ » est dessiné (icône décorative) : son nom est son `aria-label`, aucun texte visible.
    expect(barre).toMatch(
      new RegExp(`<button type="button" class="_retourOutil_[0-9a-f]+" aria-label="${RETOUR_OUTIL}"><svg[^>]*aria-hidden="true"[\\s\\S]*?</svg></button>`),
    );
    expect(barre).toMatch(new RegExp(`<h1 class="_titreOutil_[0-9a-f]+">${PLACE_NETTE.titre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h1>`));
  });

  it('en bas, à l\'ouverture : « J\'ai terminé » en pastille discrète, sans la phrase du pied', () => {
    const pied = html.slice(html.search(classe('piedOutil')));
    expect(texte(pied)).toContain(J_AI_TERMINE);
    expect(pied).toMatch(/<button type="button" class="btn btn--ghost _pastille_[0-9a-f]+"/);
    expect(pied).not.toContain('btn--primary');
    expect(texte(html)).not.toContain(PIED_OUTIL);
  });

  it('à la fin de l\'exercice : le bouton plein, et ce qu\'il fait écrit dessous (même libellé, même icône)', () => {
    const plein = cadre(true);
    const pied = plein.slice(plein.search(classe('piedOutil')));
    expect(pied).toMatch(/<button type="button" class="btn btn--primary _termine_[0-9a-f]+"><svg/);
    expect(pied).not.toMatch(classe('pastille'));
    expect(texte(pied)).toContain(J_AI_TERMINE);
    expect(texte(pied).indexOf(J_AI_TERMINE)).toBeLessThan(texte(pied).indexOf(PIED_OUTIL));
    // Avant la fin, la même icône dans la pastille.
    expect(cadre(false)).toMatch(/<button type="button" class="btn btn--ghost _pastille_[0-9a-f]+"><svg/);
    // Un seul « J'ai terminé » dans les deux états.
    for (const h of [cadre(false), plein]) expect(texte(h).match(new RegExp(J_AI_TERMINE, 'g'))).toHaveLength(1);
  });

  it('deux sorties nommées, dans cet ordre : le retour en haut, « J\'ai terminé » en bas', () => {
    expect(t.indexOf(RETOUR_OUTIL)).toBeGreaterThanOrEqual(0);
    expect(t.indexOf(RETOUR_OUTIL)).toBeLessThan(t.indexOf(J_AI_TERMINE));
    // L'outil partagé est entre les deux.
    expect(t.indexOf(PLACE_NETTE.principe)).toBeGreaterThan(t.indexOf(RETOUR_OUTIL));
    expect(t.indexOf(PLACE_NETTE.principe)).toBeLessThan(t.indexOf(J_AI_TERMINE));
  });

  it('les emplacements « en tête » et « pied » restent vides : rien entre la barre et l\'outil, rien entre l\'outil et « J\'ai terminé »', () => {
    const h = cadre(false);
    const apresBarre = h.slice(h.indexOf('</h1>'));
    // Barre, puis directement le corps (la zone des favoris est passée vide ici).
    expect(apresBarre).toMatch(/^<\/h1><button[^>]*_etoile_[\s\S]*?<\/button><\/div><div class="_corpsOutil_[0-9a-f]+"><p>Contenu de l&#x27;outil<\/p><\/div><div class="_piedOutil_/);
  });

  it('plein écran : 100dvh, marges de sécurité en haut et en bas, réserve basse : le pied et 32 px d\'air (P18/S4)', () => {
    const css = lireFichier('./CadreOutil.module.css').replace(/\r\n/g, '\n');
    const bloc = (sel: string) => css.slice(css.indexOf(`${sel} {`), css.indexOf('}', css.indexOf(`${sel} {`)));
    expect(bloc('.cadreOutil')).toMatch(/min-height: 100dvh;/);
    // Pastille : 44 + 2 × 10 = 64 px de pied ; bouton plein, sa phrase et « Fermer » (P23/S5) : 128 px.
    // Plus 32 px d'air chacun.
    expect(bloc('.cadreOutil')).toMatch(/padding-bottom: calc\(96px \+ env\(safe-area-inset-bottom\)\);/);
    expect(bloc('.cadreFin')).toMatch(/padding-bottom: calc\(160px \+ env\(safe-area-inset-bottom\)\);/);
    expect(bloc('.piedOutil')).toMatch(/padding: 10px 24px calc\(10px \+ env\(safe-area-inset-bottom\)\);/);
    expect(bloc('.barreOutil')).toMatch(/env\(safe-area-inset-top\)/);
    expect(bloc('.piedOutil')).toMatch(/env\(safe-area-inset-bottom\)/);
    // Le pied ne réserve plus la barre d'onglets (64 px) sous « J'ai terminé ».
    expect(bloc('.piedOutil')).not.toMatch(/64px/);
    // La pastille garde 44 px de haut au moins.
    expect(bloc('.pastille')).toMatch(/min-height: 44px;/);
  });

  it('la sortie propre à l\'outil partagé est marquée `data-sortie-outil`, dans le cadre', () => {
    // La portée la masque (`.cadreOutil [data-sortie-outil]`, CadreOutil.module.css) : un mot
    // par effet. Le rendu en chaîne ne voit pas le CSS (vitest ne le lit pas) : l'écran, S16.
    const corps = html.slice(html.search(classe('corpsOutil')), html.search(classe('piedOutil')));
    expect(corps).toMatch(/<button type="button" class="[^"]*" data-sortie-outil="">/);
  });

  it('le même cadre pour le journal et le plan de secours (câblés à part)', () => {
    for (const cle of ['journal', 'plan-secours'] as const) {
      const outil = OUTILS.find((o) => o.interactif === cle)!;
      const h = ecran({ outil: outil.id });
      expect(h, cle).toMatch(classe('cadreOutil'));
      expect(texte(h), cle).toContain(J_AI_TERMINE);
    }
  });

  it('la racine et l\'écran d\'une situation portent la classe de portée, sans le cadre d\'un outil', () => {
    for (const h of [ecran({}), ecran({ situation: SITUATION.id })]) {
      expect(h).toMatch(classe('portee'));
      expect(h).not.toMatch(classe('cadreOutil'));
      expect(texte(h)).not.toContain(PIED_OUTIL);
      // Le titre d'arrivée peut recevoir le focus (D9), sans être un contrôle.
      expect(h).toMatch(/<h1 class="[^"]*" tabindex="-1">/);
    }
  });

  it('l\'accusé dit l\'outil par son titre', () => {
    expect(accuseOutil('Faire place nette')).toBe("C'est noté : « Faire place nette » compte dans Mon parcours.");
  });
});

describe('le cadre pendant une envie (P16/S7, planche 3)', () => {
  const RESPIRER = OUTILS.find((o) => o.interactif === 'respiration')!;

  it('Respirer : l\'échelle dans « en tête », « Autre chose ? » dans « pied » — et aucun voile ni fenêtre ne les précède', () => {
    const h = ecran({ outil: RESPIRER.id, envie: true });
    expect(h).not.toContain('role="dialog"');
    expect(h).not.toContain('aria-modal');
    expect(h).not.toMatch(classe('overlay'));
    const barre = h.indexOf('</h1>');
    const echelle = h.search(classe('echelleBloc'));
    expect(texte(h)).toContain(QUESTION_ECHELLE);
    const corps = h.search(classe('corpsOutil'));
    const autre = h.indexOf(AUTRE_CHOSE);
    const pied = h.search(classe('piedOutil'));
    // Barre, échelle, corps (Respirer), « Autre chose ? », puis « J'ai terminé ».
    expect(barre).toBeLessThan(echelle);
    expect(echelle).toBeLessThan(corps);
    expect(corps).toBeLessThan(autre);
    expect(autre).toBeLessThan(pied);
    expect(texte(h.slice(autre))).toContain(DIRE_CE_QUI_SE_PASSE);
  });

  it('les autres outils aussi : l\'échelle et « Autre chose ? », un seul « J\'ai terminé »', () => {
    for (const o of [VAGUE, outilPar('bouger'), PLACE_NETTE]) {
      const t = texte(ecran({ outil: o.id, envie: true }));
      expect(t, o.id).toContain(QUESTION_ECHELLE);
      expect(t, o.id).toContain(AUTRE_CHOSE);
      expect(t.match(new RegExp(J_AI_TERMINE, 'g')), o.id).toHaveLength(1);
    }
  });

  it('P21/S2 — l\'échelle dit ce qu\'elle mesure, sur chaque exercice en envie : la question neuve et ses deux repères', () => {
    for (const o of [RESPIRER, VAGUE, outilPar('bouger'), PLACE_NETTE]) {
      const h = ecran({ outil: o.id, envie: true });
      const t = texte(h);
      expect(t, o.id).toContain('Votre envie de fumer, en ce moment ? (facultatif)');
      expect(t, o.id).not.toContain('Votre envie, là');
      // Les deux mots, cachés au lecteur d'écran (il les entend avec la case des bouts), sous les cases.
      const bloc = /<div class="[^"]*_echelleReperes_[^"]*" aria-hidden="true"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/div>/.exec(h);
      expect(bloc, o.id).toBeTruthy();
      expect([bloc![1], bloc![2]], o.id).toEqual([REPERE_MIN, REPERE_MAX]);
      expect(h, o.id).toContain('aria-label="0 sur 10, aucune"');
      expect(h, o.id).toContain('aria-label="10 sur 10, très forte"');
    }
  });

  it('hors envie : ni échelle ni « Autre chose ? » (emplacements vides)', () => {
    for (const o of [RESPIRER, VAGUE, PLACE_NETTE]) {
      const h = ecran({ outil: o.id });
      expect(texte(h), o.id).not.toContain(QUESTION_ECHELLE);
      expect(texte(h), o.id).not.toContain(AUTRE_CHOSE);
      expect(h, o.id).not.toMatch(classe('echelleBloc'));
    }
  });

  it('P21/S2 — en envie, « Noter une pensée-piège » sous l\'échelle, avant l\'outil, sur chaque exercice ; fenêtre fermée', () => {
    const REGARDER = OUTILS.find((o) => o.id === 'outil-regarder')!;
    for (const o of [RESPIRER, VAGUE, outilPar('bouger'), PLACE_NETTE, REGARDER]) {
      const h = ecran({ outil: o.id, envie: true });
      const bouton = h.indexOf('Noter une pensée-piège</button>');
      expect(bouton, o.id).toBeGreaterThan(0);
      expect(h.match(/Noter une pensée-piège/g), o.id).toHaveLength(1);
      expect(h.search(classe('echelleReperes')), o.id).toBeLessThan(bouton);
      expect(bouton, o.id).toBeLessThan(h.search(classe('corpsOutil')));
      expect(h, o.id).toMatch(/<button type="button" class="btn btn--ghost [^"]*_noterPensee_[^"]*" aria-haspopup="dialog">/);
      // Fermée à l'ouverture de l'exercice ; aucune ligne « notée ».
      expect(h, o.id).not.toContain('role="dialog"');
      expect(texte(h), o.id).not.toContain('Pensée notée dans');
    }
  });

  it('P21/S2 — hors envie : pas de bouton « Noter une pensée-piège »', () => {
    for (const o of [RESPIRER, VAGUE, outilPar('bouger'), PLACE_NETTE]) {
      expect(texte(ecran({ outil: o.id })), o.id).not.toContain('Noter une pensée-piège');
    }
    // Ni sur la racine en envie (les sept phrases) : il vit sur un exercice.
    expect(texte(ecran({ envie: true }))).not.toContain('Noter une pensée-piège');
  });

  it('l\'échelle : 44 px de haut par case, onze cases sur une ligne ; les pastilles sur une ligne qui défile', () => {
    const css = lireFichier('../envie/envie.module.css').replace(/\r\n/g, '\n');
    const bloc = (sel: string) => css.slice(css.indexOf(`${sel} {`), css.indexOf('}', css.indexOf(`${sel} {`)));
    expect(bloc('.echelleCase')).toMatch(/min-height: var\(--target-min\);/);
    expect(bloc('.echelleCases')).toMatch(/grid-template-columns: repeat\(11, minmax\(0, 1fr\)\);/);
    expect(bloc('.autreChosePuces')).toMatch(/overflow-x: auto;/);
    expect(bloc('.puceExercice')).toMatch(/white-space: nowrap;/);
  });
});

describe('le « 4D » dans l\'app (planche 2-A)', () => {
  const html = ecran({ situation: SITUATION.id, outil: VAGUE.id });
  const t = texte(html);

  it('dans le cadre commun, avec son titre en barre', () => {
    expect(html).toMatch(classe('cadreOutil'));
    expect(html).toContain(`>${VAGUE.titre}</h1>`);
    expect(t).toContain(J_AI_TERMINE);
  });

  it('s\'ouvre sur l\'exercice lancé : ni écran de repos, ni second départ, ni retour propre', () => {
    expect(html).toContain('data-vague="app"');
    expect(html).toContain('data-vague="exercice"');
    expect(t).toContain('Laissez passer la vague');
    for (const absent of ['Une envie arrive ?', "J'ai une envie de fumer", 'Retour aux outils', 'Préparer ma carte']) {
      expect(t).not.toContain(absent);
    }
  });

  it('les quatre D en quatre boutons dans une grille, aucun ouvert au départ', () => {
    const grille = html.slice(html.indexOf('data-vague="grille"'));
    const boutons = grille.match(/<button type="button" data-vague="d"[^>]*aria-pressed="false"[^>]*>[^<]+<\/button>/g) ?? [];
    expect(boutons.map((b) => texte(b).trim())).toEqual(['Différer', "Détourner l'attention", 'Se détendre — respirez', "D'eau"]);
    expect(html).not.toContain('data-vague="carte-d"');
  });

  it('pendant l\'exercice : l\'indication sous les D, puis « Pause » ; la zone d\'annonce de la fin existe déjà', () => {
    expect(t).toContain("Touchez un D pour agir — il aide à tenir pendant le pic de l'envie");
    expect(t.indexOf('Touchez un D')).toBeLessThan(t.indexOf('Pause'));
    expect(html).toMatch(/<div data-vague="annonce" aria-live="polite"><\/div>/);
  });

  it('aucune durée d\'envie à l\'écran (texte validé, L4 §C)', () => {
    expect(t).not.toMatch(/3 à 5|2 à 3|redescend toujours|La vague est passée/);
  });
});

// ---------------------------------------------------------------------------------------
// P18/S4 · T2 — 4D : le temps passé, un geste par D (planches 9 et 10)
// ---------------------------------------------------------------------------------------

describe('le « 4D » dans l\'app : le temps passé, un geste par D (P18/S4, T2)', () => {
  const app = (plus: { onOuvrirOutil?: (id: string) => void; onFin?: () => void } = {}) =>
    monter(VagueCraving, { onBack: rien, formeApp: true, ...plus });

  it('aucun compte à rebours ni durée : le minuteur dit le temps passé, « 0:00 passées » à l\'ouverture', () => {
    for (const envie of [false, true]) {
      const h = ecran({ situation: SITUATION.id, outil: VAGUE.id, envie });
      // Le corps de l'outil seul (pendant une envie, « Autre chose ? » nomme d'autres exercices).
      const t = texte(h.slice(h.indexOf('data-vague="app"'), h.indexOf('data-vague="annonce"')));
      expect(t, `envie=${envie}`).toContain('0:00 passées');
      expect(t).not.toContain('3:00');
      expect(t).not.toMatch(/\d+\s*min|minutes?\b|dure\b/i);
    }
  });

  it('la courbe reste, sans repère de temps : ni point qui avance, ni tracé partiel', () => {
    const html = renderToStaticMarkup(createElement(VagueCraving, { onBack: rien, formeApp: true }));
    const courbe = html.slice(html.indexOf('data-vague="courbe"'), html.indexOf('</svg>', html.indexOf('data-vague="courbe"')));
    expect(courbe).toContain('<path');
    expect(courbe.match(/<path/g)).toHaveLength(1);
    expect(courbe).not.toContain('<circle');
  });

  it('l\'exercice se termine quand on veut : « Terminer l\'exercice » mène à la fin (que l\'effet sur la phase signale, `onFin`)', () => {
    const rendu = app();
    const avant = rendu();
    expect(texteElement(avant)).toContain('passées');
    boutonNomme(avant, "Terminer l'exercice").props.onClick?.();
    const apres = rendu();
    expect(texteElement(apres)).toContain("Fin de l'exercice.");
    expect(texteElement(apres)).toContain('Recommencer');
    expect(texteElement(apres)).not.toContain('passées');
    expect(elements(apres).some((e) => e.props['data-vague'] === 'fin')).toBe(true);
    // « Recommencer » repart de zéro (minuteurs du navigateur neutres : aucun ne tourne ici).
    const fenetreAvant = (globalThis as { window?: unknown }).window;
    (globalThis as { window?: unknown }).window = { setInterval: () => 1, clearInterval: () => {} };
    try {
      boutonNomme(apres, 'Recommencer').props.onClick?.();
    } finally {
      (globalThis as { window?: unknown }).window = fenetreAvant;
    }
    expect(texteElement(rendu())).toContain('0:00 passées');
  });

  it('« Se détendre » lance Respirer : l\'ouverture de `outil-respiration` est appelée, sans carte à lire', () => {
    const ouverts: string[] = [];
    const rendu = app({ onOuvrirOutil: (id) => ouverts.push(id) });
    boutonNomme(rendu(), 'Se détendre').props.onClick?.();
    expect(ouverts).toEqual(['outil-respiration']);
    expect(elements(rendu()).some((e) => e.props['data-vague'] === 'carte-d')).toBe(false);
  });

  it('« Détourner l\'attention » propose Jouer ou Regarder : chacun ouvre son outil', () => {
    const ouverts: string[] = [];
    const rendu = app({ onOuvrirOutil: (id) => ouverts.push(id) });
    boutonNomme(rendu(), "Détourner l'attention").props.onClick?.();
    const carte = rendu();
    expect(texteElement(carte)).toContain('Occupez vos mains ou votre tête quelques minutes');
    boutonNomme(carte, 'Jouer').props.onClick?.();
    boutonNomme(carte, 'Regarder').props.onClick?.();
    expect(ouverts).toEqual(['outil-jouer', 'outil-regarder']);
  });

  it('« D\'eau » dit le verre à boire ; « Différer » garde sa phrase', () => {
    const rendu = app({ onOuvrirOutil: rien });
    boutonNomme(rendu(), "D'eau").props.onClick?.();
    expect(texteElement(rendu())).toContain("Buvez un grand verre d'eau, lentement.");
    boutonNomme(rendu(), 'Différer').props.onClick?.();
    expect(texteElement(rendu())).toContain('Attendez encore un peu : une envie monte, puis finit par redescendre.');
  });

  it('sans l\'ouverture d\'outils (rappel absent), chaque D garde sa carte d\'avant', () => {
    const rendu = app();
    boutonNomme(rendu(), 'Se détendre').props.onClick?.();
    expect(elements(rendu()).some((e) => e.props['data-vague'] === 'respiration')).toBe(true);
    boutonNomme(rendu(), "Détourner l'attention").props.onClick?.();
    expect(elements(rendu()).some((e) => e.type === 'button' && texteElement(e) === 'Jouer')).toBe(false);
  });

  it('l\'écran de l\'app passe l\'ouverture d\'outils aux 4D, et un outil ouvert d\'eux s\'affiche même hors de la phrase', () => {
    expect(sourceSituations).toMatch(/<VagueCraving onBack=\{fermer\} formeApp onFin=\{signalerFin\} onOuvrirOutil=\{ouvrirOutil\} \/>/);
    // Respirer n'est pas un outil des moments d'habitude : ouvert depuis les 4D sur cette phrase, il s'affiche.
    const respirer = OUTILS.find((o) => o.id === 'outil-respiration')!;
    expect(rangerPourSituations(OUTILS, [SITUATIONS.find((s) => s.id === 'cafe')!]).maintenant.map((o) => o.id)).not.toContain(respirer.id);
    const h = ecran({ situation: 'cafe', outil: respirer.id });
    expect(h).toMatch(classe('cadreOutil'));
    expect(h).toContain(`>${respirer.titre}</h1>`);
  });

  it('la consultation ne change pas : ni temps passé, ni « Terminer l\'exercice », le décompte d\'avant', () => {
    const html = renderToStaticMarkup(createElement(VagueCraving, { onBack: rien }));
    expect(texte(html)).toContain("L'exercice dure 3 minutes.");
    expect(texte(html)).not.toContain('passées');
    expect(texte(html)).not.toContain("Terminer l'exercice");
  });
});

// ---------------------------------------------------------------------------------------
// P11/S11 · T1 — minuteurs et listes à cocher (planches 3-A et 4-A)
// ---------------------------------------------------------------------------------------

/** Magasin d'outil en mémoire : `saved` = ce que l'outil a déjà enregistré sous sa clé. */
function magasin(saved: Record<string, string[]> = {}): OutilStore {
  return { get: (cle) => saved[cle] ?? [], setList: () => {} };
}

function outilPar(cle: NonNullable<(typeof OUTILS)[number]['interactif']>) {
  return OUTILS.find((o) => o.interactif === cle)!;
}

function rendre(
  Composant: typeof MinuteurGuide | typeof OutilChecklist | typeof PlansSiAlors | typeof PlanSecours | typeof Tirelire,
  outil: ReturnType<typeof outilPar>,
  formeApp: boolean,
  saved: Record<string, string[]> = {},
  plus: Record<string, unknown> = {},
): string {
  return renderToStaticMarkup(
    createElement(Composant as never, { outil, store: magasin(saved), onClose: rien, formeApp, ...plus }),
  );
}

describe('les minuteurs guidés dans l\'app (planche 3-A)', () => {
  const bouger = outilPar('bouger');
  const surfer = outilPar('surfer');

  it('Bouger s\'ouvre sur sa consigne, puis un seul bouton « Démarrer · 10:00 », le principe dessous', () => {
    const html = rendre(MinuteurGuide, bouger, true);
    const t = texte(html);
    expect(t).toContain("Marchez d'un bon pas pendant ces 10 minutes");
    expect(t).toContain('Démarrer · 10:00');
    expect(t.indexOf("Marchez d'un bon pas")).toBeLessThan(t.indexOf('Démarrer · 10:00'));
    expect(t.indexOf('Démarrer · 10:00')).toBeLessThan(t.indexOf(bouger.principe));
    // Un seul départ : pas de second « Démarrer » nu, pas de carte de repos, pas de « Durée : » à demi transparent.
    expect(html.match(/Démarrer/g)).toHaveLength(1);
    expect(t).not.toContain('Durée :');
    expect(html).toContain('data-outil="depart"');
  });

  it('Surfer part au montage : le « Commencer » de « nommer d\'abord » est son seul départ', () => {
    const html = rendre(MinuteurGuide, surfer, true);
    const t = texte(html);
    expect(t).toContain('3:00');
    expect(t).toContain('Pause');
    expect(t).not.toContain('Démarrer');
    expect(t).toContain('Je ressens une envie');
  });

  it('en cours, « Arrêter » disparaît (D23), « Pause » reste ; « Retour aux outils » porte l\'attribut qui le masque', () => {
    for (const outil of [surfer]) {
      const html = rendre(MinuteurGuide, outil, true);
      expect(texte(html)).not.toContain('Arrêter');
      expect(texte(html)).toContain('Pause');
      expect(html).toContain('data-sortie-outil=""');
    }
  });

  it('dans l\'écran de l\'app, Bouger est dans le cadre commun, sa consigne dans le corps', () => {
    const t = lu(ecran({ outil: bouger.id }));
    expect(t).toContain('Démarrer · 10:00');
    expect(t.indexOf(RETOUR_OUTIL)).toBeLessThan(t.indexOf('Démarrer · 10:00'));
    expect(t.indexOf('Démarrer · 10:00')).toBeLessThan(t.indexOf(J_AI_TERMINE));
  });

  it('P23/S5 — la fin du minuteur de Bouger ne promet plus de durée dans l\'app ; la consultation la garde', () => {
    /** Le minuteur arrivé au bout : joué comme une fonction, sa phase de départ remplacée par la fin. */
    const fin = (outil: typeof bouger, formeApp: boolean) => {
      harnais = {
        useState: (i) => [i === 'idle' || i === 'active' ? 'done' : typeof i === 'function' ? (i as () => unknown)() : i, rien],
        useRef: (i) => ({ current: i }),
      };
      try {
        return texteElement(MinuteurGuide({ outil, store: magasin({}), onClose: rien, formeApp }) as unknown as ElementReact);
      } finally {
        harnais = null;
      }
    };
    expect(fin(bouger, true)).toContain('Bien joué.');
    expect(fin(bouger, true)).not.toContain('20 à 30 minutes');
    expect(fin(bouger, false)).toContain("L'effet anti-envie persiste encore 20 à 30 minutes.");
    // Surfer n'a pas de variante : le même texte des deux côtés.
    for (const forme of [true, false]) expect(fin(surfer, forme)).toContain('Chaque fois, vous vous entraînez');
  });

  it('la consultation garde le rendu d\'avant : « Démarrer », « Durée : », principe au-dessus, sans attribut d\'app', () => {
    const html = rendre(MinuteurGuide, bouger, false);
    expect(texte(html)).toContain('Durée : 10:00');
    expect(html).not.toContain('data-outil');
    expect(texte(html).indexOf(bouger.principe)).toBeLessThan(texte(html).indexOf('Démarrer'));
  });
});

describe('les listes à cocher dans l\'app (planche 4-A)', () => {
  const mainsBouche = outilPar('mains-bouche');
  const routine = outilPar('routine');
  const antiEnnui = outilPar('anti-ennui');
  const placeNette = outilPar('place-nette');

  it('Mains et bouche : une idée ajoutée est une case cochée « (mon idée) », juste au-dessus du champ d\'ajout', () => {
    const html = rendre(OutilChecklist, mainsBouche, true, { [mainsBouche.id]: ['Balle anti-stress', 'Cure-dent'] });
    const t = texte(html);
    expect(html).toMatch(/<input type="checkbox" checked=""[^>]*\/><span>Cure-dent <span data-liste="mienne">\(mon idée\)<\/span>/);
    expect(t.indexOf('Stylo à manipuler')).toBeLessThan(t.indexOf('Cure-dent'));
    expect(html.indexOf('data-liste="idees"')).toBeLessThan(html.indexOf('data-liste="ajout"'));
    // Plus de ligne « Retirer » sans case : l'idée se décoche pour sortir.
    expect(html).not.toContain('Retirer');
  });

  it('le champ d\'ajout et son bouton sont marqués pour passer à la ligne (D8) et tenir à 16 px (D14)', () => {
    const html = rendre(OutilChecklist, mainsBouche, true);
    expect(html).toMatch(/<form[^>]*data-liste="ajout"/);
    expect(html).toMatch(/<input[^>]*data-liste="champ"/);
  });

  it('Routine : la suggestion se lit en entier (« Idée · … »), « Reprendre cette idée », un champ vide', () => {
    const html = rendre(OutilChecklist, routine, true);
    const t = texte(html);
    expect(t).toContain('Idée · Une autre pièce / debout, ou un thé les 2-3 premières semaines');
    expect(t).toContain('Idée · Se lever de table aussitôt (dents, vaisselle, 5 min dehors)');
    expect(html.match(/Reprendre cette idée<\/button>/g)?.length).toBeGreaterThanOrEqual(2);
    // Aucune suggestion n'est écrite dans un champ : tous vides, avec leur amorce.
    // Zones de deux lignes (D28) : vides, avec leur amorce.
    const champs = (html.match(/<textarea[^>]*data-liste="champ"[^>]*>[^<]*<\/textarea>/g) ?? []).filter((c) =>
      c.includes('Ma substitution pour'),
    );
    expect(champs.length).toBeGreaterThanOrEqual(2);
    for (const champ of champs) {
      expect(champ).toMatch(/><\/textarea>$/);
      expect(champ).toContain('rows="2"');
      expect(champ).toContain('placeholder="Ce que je change…"');
    }
    expect(html).not.toMatch(/<input type="checkbox"/);
  });

  it('Routine : un rituel déjà écrit garde sa ligne, et n\'offre plus de la reprendre', () => {
    const html = rendre(OutilChecklist, routine, true, { [routine.id]: ['Café → Un thé, dans une autre pièce'] });
    expect(html).toContain('>Un thé, dans une autre pièce</textarea>');
    const cafe = html.slice(html.indexOf('Café'), html.indexOf('Fin de repas'));
    expect(cafe).not.toContain('Reprendre cette idée</button>');
  });

  it('Routine : le champ du rituel (dans une colonne) ne grandit pas à 200 px de haut ; la saisie libre des plans et du refus tient à 16 px (S16)', () => {
    const html = rendre(OutilChecklist, routine, true);
    // Le champ « Ce que je change… » est bien un enfant d'un rituel (colonne), pas de la ligne d'ajout.
    expect(html).toMatch(/data-liste="rituel"[\s\S]*?<textarea[^>]*data-liste="champ"/);
    const css = lireFichier('./PatientSituations.module.css').replace(/\r\n/g, '\n');
    // `flex: 1 1 200px` est la base de la ligne d'ajout : dans la colonne, elle ferait 200 px de haut.
    expect(css).toMatch(/\.portee \[data-liste='rituel'\] \[data-liste='champ'\] \{\s*flex: 0 0 auto;/);
    // Champs de saisie libre des plans « si… alors » et de la phrase de refus : 16 px (pas de zoom au toucher).
    expect(css).toMatch(
      /\.portee input\[type='text'\]\[aria-label\$='\(saisie libre\)'\],\s*\.portee #phrase-refus-libre \{\s*font-size: 16px;/,
    );
  });

  it('Anti-ennui : le compteur « n / 10 choisis » est marqué pour rester en haut (D37)', () => {
    const html = rendre(OutilChecklist, antiEnnui, true, { [antiEnnui.id]: ["Appeler quelqu'un"] });
    expect(html).toMatch(/<p[^>]*data-liste="compteur">1 \/ 10 choisis<\/p>/);
  });

  it('Place nette : les noms de famille sont marqués (14 px, D10)', () => {
    const html = rendre(OutilChecklist, placeNette, true);
    expect(html).toMatch(/data-liste="famille">Maison<\/span>/);
    expect(html).toMatch(/data-liste="famille">Voiture<\/span>/);
  });

  it('les quatre listes dans le cadre commun de l\'app', () => {
    for (const o of [mainsBouche, routine, antiEnnui, placeNette]) {
      const h = ecran({ outil: o.id });
      expect(h, o.id).toMatch(classe('cadreOutil'));
      expect(texte(h), o.id).toContain(J_AI_TERMINE);
    }
  });

  it('la consultation garde le rendu d\'avant : cases du rituel, suggestion dans le champ, aucun attribut d\'app', () => {
    const html = rendre(OutilChecklist, routine, false);
    expect(html).not.toContain('data-liste');
    expect(html).toContain('value="Une autre pièce / debout, ou un thé les 2-3 premières semaines"');
  });
});

// ---------------------------------------------------------------------------------------
// P11/S11 · T2 — les outils où l'on écrit, la tirelire, Mes motivations (planches 5-A et 6-A)
// ---------------------------------------------------------------------------------------

describe('les plans « si… alors » dans l\'app (planche 5-A)', () => {
  const plans = outilPar('si-alors');
  const unePlan = { [plans.id]: ['SI Café-clope, ALORS je bouge 10 minutes.'] };

  // P18/S6 (planche 9) : le « SI » ne part plus prérempli avec le nom d'une situation (« Envie
  // irrépressible », déjà affiché ailleurs) ; il se choisit parmi des moments concrets.
  it('le « SI » propose des moments concrets, et rien n\'est prérempli, même venant d\'une situation', () => {
    for (const contexte of [{ situationsActives: [] }, { situationsActives: [SITUATION] }, { situationsActives: [SITUATION, SITUATIONS[1]] }]) {
      const html = rendre(PlansSiAlors, plans, true, {}, { contexte });
      const t = texte(html);
      expect(html).not.toContain('aria-checked="true"');
      expect(html).not.toContain(`value="${SITUATION.label}"`);
      for (const situation of SITUATIONS) expect(t, situation.label).not.toContain(situation.label);
      for (const moment of MOMENTS_APP) expect(t).toContain(moment);
      expect(t).toContain('je prends mon café');
      expect(t).toContain('je suis en voiture');
      expect(t).toContain(MANQUE_MOMENT);
    }
  });

  it('l\'explication passe au-dessus du formulaire', () => {
    const t = texte(rendre(PlansSiAlors, plans, true));
    expect(t.indexOf('Composez ci-dessous 3 à 5 plans')).toBeGreaterThan(-1);
    expect(t.indexOf('Composez ci-dessous 3 à 5 plans')).toBeLessThan(t.indexOf('SI…'));
  });

  it('le bouton désactivé dit ce qui manque, et est relié à sa phrase', () => {
    const html = rendre(PlansSiAlors, plans, true, {}, { contexte: { situationsActives: [SITUATION] } });
    expect(html).toMatch(/<button type="button" class="btn btn--primary" disabled="" aria-describedby="[^"]+">Ajouter ce plan<\/button>/);
    expect(texte(html)).toContain(MANQUE_MOMENT);
    const id = html.match(/aria-describedby="([^"]+)"/)![1];
    expect(html).toContain(`<p id="${id}" data-outil="manque">`);
  });

  it('« Mes plans (n) » passe en haut, avant le formulaire', () => {
    const html = rendre(PlansSiAlors, plans, true, unePlan);
    const t = texte(html);
    expect(t).toContain('Mes plans (1)');
    expect(t.indexOf('Mes plans (1)')).toBeLessThan(t.indexOf('SI…'));
    expect(t.indexOf('SI Café-clope')).toBeLessThan(t.indexOf('Ajouter ce plan'));
  });

  it('la consultation garde le rendu d\'avant : titre, liste sous le formulaire, rien d\'ajouté', () => {
    const html = rendre(PlansSiAlors, plans, false, unePlan, { contexte: { situationsActives: [SITUATION] } });
    expect(html).not.toContain('data-outil');
    expect(html).not.toContain('aria-describedby');
    expect(texte(html)).not.toContain('Choisissez d\'abord une');
    expect(texte(html).indexOf('Ajouter ce plan')).toBeLessThan(texte(html).indexOf('SI Café-clope'));
  });

  it('dans le cadre commun de l\'app', () => {
    const h = ecran({ situation: SITUATION.id, outil: plans.id });
    expect(h).toMatch(classe('cadreOutil'));
    expect(texte(h)).toContain(J_AI_TERMINE);
  });
});

describe('le plan de secours dans l\'app (planche 5-A)', () => {
  const secours = outilPar('plan-secours');

  it('le numéro s\'appelle d\'un appui : un seul lien `tel:`, « Appeler le 39 89 » sur une ligne', () => {
    const html = rendre(PlanSecours, secours, true);
    expect(html.match(/<a [^>]*href="tel:3989"[^>]*data-appel=""[^>]*>/g)).toHaveLength(1);
    expect(texte(html)).toContain('Appeler le 39 89');
    expect(texte(html)).toContain('Tabac Info Service');
    expect(html).not.toContain('fiche-contact-numero');
  });

  it('sans raison notée : « Aucune raison notée pour l\'instant. » et le bouton vers Mes motivations', () => {
    const html = rendre(PlanSecours, secours, true, {}, { onOuvrirMotivations: rien });
    expect(texte(html)).toContain("Aucune raison notée pour l'instant.");
    expect(texte(html)).toContain('Ouvrir Mes motivations ›');
    expect(texte(html)).not.toContain('Notez vos raisons');
  });

  it('avec des raisons lues dans Mes motivations : la liste, puis le même bouton', () => {
    const html = rendre(PlanSecours, secours, true, {}, { contexte: { raisons: ['Ma santé', 'Mon fils'] }, onOuvrirMotivations: rien });
    const t = texte(html);
    expect(t).toContain('Ma santé');
    expect(t).toContain('Mon fils');
    expect(t).not.toContain('Aucune raison');
    expect(t.indexOf('Mon fils')).toBeLessThan(t.indexOf('Ouvrir Mes motivations ›'));
  });

  it('dans l\'app, les raisons viennent de Mes motivations (lues, jamais écrites)', () => {
    localStorage.setItem('etp.patient.motivations', JSON.stringify({ raisons: ['Ma santé'], noteImportance: '', noteConfiance: '' }));
    const h = ecran({ outil: secours.id });
    expect(texte(h)).toContain('Ma santé');
    expect(texte(h)).toContain('Ouvrir Mes motivations ›');
    expect(localStorage.getItem('etp.patient.motivations')).toBe(
      JSON.stringify({ raisons: ['Ma santé'], noteImportance: '', noteConfiance: '' }),
    );
  });

  it('la consultation garde le rendu d\'avant : numéro en texte, renvoi en texte, aucun lien ni bouton', () => {
    const html = rendre(PlanSecours, secours, false);
    expect(html).not.toContain('tel:');
    expect(html).not.toContain('data-outil');
    expect(texte(html)).toContain("Notez vos raisons dans « Mon plan d'arrêt ».");
  });
});

describe('le journal et la phrase de refus dans l\'app (planches 1-A et 5-A)', () => {
  it('le journal : « Fermer » est marqué pour être masqué, un seul « Ouvrir mon carnet »', () => {
    const journal = outilPar('journal');
    const h = ecran({ outil: journal.id });
    // Dans la branche app, le bouton « Fermer » porte l'attribut qui le masque dans le cadre (S9).
    expect(h).toMatch(/<button type="button" class="btn btn--ghost" data-sortie-outil="">Fermer<\/button>/);
    expect(h.match(/Ouvrir mon carnet/g)).toHaveLength(1);
    expect(h).toMatch(classe('cadreOutil'));
  });

  it('la phrase de refus : dans le cadre commun, ses phrases sont des pastilles `.chip` (14 px par la portée)', () => {
    const refus = outilPar('refus');
    const h = ecran({ outil: refus.id });
    expect(h).toMatch(classe('cadreOutil'));
    expect(h.match(/class="chip /g)?.length).toBeGreaterThanOrEqual(5);
    expect(texte(h)).toContain("Non merci, j'ai arrêté.");
  });
});

describe('la tirelire dans l\'app (planche 6-A)', () => {
  const tirelire = outilPar('tirelire');
  const OBJECTIF: ValeursDepartTirelire = { cigsParJour: 15, prixPaquet: 12.5, cigsParPaquet: 20 };

  it('rien de connu : deux champs vides, quatre résultats en « — », et l\'invite', () => {
    const html = rendre(Tirelire, tirelire, true);
    const t = texte(html);
    expect(html).toMatch(/<input type="text"[^>]*placeholder="Combien par jour \?"[^>]*value=""/);
    expect(html).toMatch(/<input type="text"[^>]*placeholder="En euros"[^>]*value=""/);
    expect(t.match(/—/g)).toHaveLength(4);
    expect(t).toContain('Entrez vos chiffres pour voir la somme.');
    expect(t).not.toContain('Repris de Mon objectif');
    // Jamais les chiffres inventés de la consultation (10 cigarettes, 12 €).
    expect(html).not.toContain('value="10"');
    expect(html).not.toContain('value="12,00"');
  });

  it('Mon objectif donne le départ : « Repris de Mon objectif », les compteurs remplis, les sommes calculées', () => {
    const html = rendre(Tirelire, tirelire, true, {}, { valeursDepart: OBJECTIF });
    const t = texte(html);
    expect(t).toContain('Repris de Mon objectif');
    expect(html).toContain('value="15"');
    expect(html).toContain('value="12,50"');
    expect(t).not.toContain('Entrez vos chiffres');
    expect(t.replace(/\u202f|\u00a0/g, ' ')).toContain('9,38 €');
    expect(t.replace(/\u202f|\u00a0/g, ' ')).toContain('3 422 €');
  });

  it('ce que la tirelire a déjà enregistré passe avant Mon objectif', () => {
    const html = rendre(Tirelire, tirelire, true, { [`${tirelire.id}.params`]: ['7', '10', '20', ''] }, { valeursDepart: OBJECTIF });
    expect(html).toContain('value="7"');
    expect(texte(html)).not.toContain('Repris de Mon objectif');
  });

  it('un seul chiffre connu : l\'autre champ reste vide, pas de somme', () => {
    const html = rendre(Tirelire, tirelire, true, {}, { valeursDepart: { cigsParJour: 15 } });
    expect(html).toContain('value="15"');
    expect(texte(html).match(/—/g)).toHaveLength(4);
  });

  it('le « + » ajoute une cigarette entière ; « Par an » est une case comme les trois autres', () => {
    const html = rendre(Tirelire, tirelire, true, {}, { valeursDepart: OBJECTIF });
    expect(html).toContain('data-outil="palier-an"');
    expect(html).toContain('data-outil="lisible"');
  });

  it('dans l\'écran de l\'app : le départ vient de Mon objectif, lu dans le stockage de l\'app', () => {
    localStorage.setItem('etp.patient.objectif', JSON.stringify({ cigsParJourAvant: 15, prixPaquet: 12.5, cigsParPaquet: 20 }));
    const h = ecran({ outil: tirelire.id });
    expect(texte(h)).toContain('Repris de Mon objectif');
    expect(h).toContain('value="15"');
    // La tirelire n'écrit pas dans Mon objectif.
    expect(JSON.parse(localStorage.getItem('etp.patient.objectif')!)).toEqual({
      cigsParJourAvant: 15,
      prixPaquet: 12.5,
      cigsParPaquet: 20,
    });
  });

  it('la consultation garde le rendu d\'avant : 10 cigarettes, 12 €, résultats chiffrés, pas d\'attribut d\'app', () => {
    const html = rendre(Tirelire, tirelire, false);
    expect(html).toContain('value="10"');
    expect(html).toContain('value="12,00"');
    expect(html).not.toContain('data-outil');
    expect(html).not.toContain('placeholder="Combien');
    expect(texte(html)).not.toContain('—');
  });
});

// ---------------------------------------------------------------------------------------
// P18/S6, correctif de revue — les trois effets de l'Objectif, par l'ÉCRAN RÉEL (PatientSituations),
// avec l'état tel que l'app le porte : retirer le câblage de l'écran fait échouer ces tests.
// ---------------------------------------------------------------------------------------
describe('l\'écran de l\'app câble les effets de l\'Objectif (P18/S6, correctif de revue)', () => {
  const CLE = 'etp.patient.objectif';
  const sansEspaceInsecable = (h: string) => texte(h).replace(/[  ]/g, ' ');

  afterEach(() => {
    vi.useRealTimers();
  });

  it('Tirelire, « j\'ai arrêté » : « Depuis le 2 décembre : environ 96 € de côté », rien de « si vous arrêtiez »', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 18, 12, 0, 0));
    localStorage.setItem(
      CLE,
      JSON.stringify({ objectif: 'arrete', dateArret: '2026-12-02', cigsParJourAvant: 10, prixPaquet: 12, cigsParPaquet: 20 }),
    );
    const t = sansEspaceInsecable(ecran({ outil: outilPar('tirelire').id }));
    expect(t).toContain('Depuis le 2 décembre : environ 96 € de côté.');
    expect(t).not.toContain('Si vous arrêtiez');
  });

  it('Tirelire, « je diminue » : « Si vous arrêtiez », aucune somme passée', () => {
    localStorage.setItem(
      CLE,
      JSON.stringify({ objectif: 'diminue', dateArret: '2026-12-02', cigsParJourAvant: 10, prixPaquet: 12, cigsParPaquet: 20 }),
    );
    const t = sansEspaceInsecable(ecran({ outil: outilPar('tirelire').id }));
    expect(t).toContain('Si vous arrêtiez');
    expect(t).not.toContain('Depuis le');
    expect(t).not.toContain('de côté');
  });

  it('Substituts, en pleine envie : la carte dit la forme rapide ; hors envie, elle est celle d\'avant', () => {
    const substituts = OUTILS.find((o) => o.id === 'outil-substituts')!;
    const enEnvie = ecran({ outil: substituts.id, envie: true });
    expect(texte(enEnvie)).toContain(LIGNE_FORME_RAPIDE);
    expect(enEnvie).toContain('data-substituts="forme-rapide"');
    expect(texte(ecran({ outil: substituts.id }))).not.toContain(LIGNE_FORME_RAPIDE);
    // Une seule fois sur cette carte : l'en-tête des exercices (P23/S5) ne s'y ajoute pas.
    expect(texte(enEnvie).split(LIGNE_FORME_RAPIDE)).toHaveLength(2);
    expect(texte(enEnvie)).not.toContain(VOIR_LE_GESTE);
  });

  it('P23/S5 — en envie, chaque exercice est précédé de la forme rapide et de « Voir le geste » ; hors envie, rien', () => {
    for (const o of ['outil-respiration', 'outil-bouger', VAGUE.id, PLACE_NETTE.id].map((id) => OUTILS.find((x) => x.id === id)!)) {
      const h = ecran({ outil: o.id, envie: true });
      const t = texte(h);
      expect(t.split(LIGNE_FORME_RAPIDE), o.id).toHaveLength(2);
      expect(h.indexOf('data-substituts="forme-rapide"'), o.id).toBeLessThan(h.indexOf(VOIR_LE_GESTE));
      expect(h.indexOf(VOIR_LE_GESTE), o.id).toBeLessThan(h.search(classe('echelleBloc')));
      expect(h.search(classe('echelleBloc')), o.id).toBeLessThan(h.search(classe('corpsOutil')));
      // Fenêtre fermée à l'ouverture ; aucun plan gardé : aucune ligne.
      expect(h, o.id).not.toContain('role="dialog"');
      expect(t, o.id).not.toContain('Mes plans');
      const hors = texte(ecran({ outil: o.id }));
      expect(hors, o.id).not.toContain(LIGNE_FORME_RAPIDE);
      expect(hors, o.id).not.toContain(VOIR_LE_GESTE);
    }
  });

  it('P23/S5 — des plans gardés : « Mes plans (2) », repliés, en envie seulement ; dans leur outil, pas de doublon', () => {
    const plans = ['SI je bois mon café, ALORS je sors marcher.', 'SI on me propose une cigarette, ALORS je dis non merci.'];
    localStorage.setItem('etp.tabac.outil-si-alors', JSON.stringify(plans));
    const respirer = 'outil-respiration';
    const h = ecran({ outil: respirer, envie: true });
    expect(h).toMatch(/aria-expanded="false"[^>]*>Mes plans \(2\)/);
    for (const plan of plans) expect(texte(h)).not.toContain(plan);
    expect(texte(ecran({ outil: respirer }))).not.toContain('Mes plans');
    expect(texte(ecran({ outil: OUTIL_PLANS, envie: true })).split('Mes plans (2)')).toHaveLength(2);
    // Une valeur abîmée au stockage : l'exercice s'ouvre, sans plan.
    for (const abime of ['"un texte"', '{"a":1}', 'null', '[{"a":1}]']) {
      localStorage.setItem('etp.tabac.outil-si-alors', abime);
      expect(texte(ecran({ outil: respirer, envie: true })), abime).not.toContain('Mes plans');
    }
  });

  it('Surfer : le mot nommé avant de commencer arrive au minuteur (l\'invite de 30 s le garde en tête)', () => {
    const surfer = OUTILS.find((o) => o.id === 'outil-surfer')!;
    const rendu = monter(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      phrase: null,
      situation: null,
      outil: surfer.id,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
      onFinEnvie: rien,
    });
    // Avant de nommer : « nommer d'abord », pas de minuteur.
    const premier = elements(rendu());
    expect(premier.some((e) => e.type === MinuteurGuide)).toBe(false);
    const nommer = premier.find((e) => e.type === NommerDabord)!;
    expect(nommer, '« nommer d\'abord » introuvable').toBeDefined();
    (nommer.props.onCommencer as (mot: string) => void)('Ennui');
    const minuteur = elements(rendu()).find((e) => e.type === MinuteurGuide)!;
    expect(minuteur, 'le minuteur de Surfer est monté').toBeDefined();
    expect(minuteur.props.mot).toBe('Ennui');
    // « Je ne sais pas » : le minuteur, sans mot (l'invite de repli).
    const passe = monter(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      phrase: null,
      situation: null,
      outil: surfer.id,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
      onFinEnvie: rien,
    });
    (elements(passe()).find((e) => e.type === NommerDabord)!.props.onPasser as () => void)();
    expect(elements(passe()).find((e) => e.type === MinuteurGuide)!.props.mot).toBeNull();
  });
});

describe('Mes motivations (planche 6-A, habillage seul)', () => {
  function motivations(): string {
    return renderToStaticMarkup(createElement(MesMotivations, { onBack: rien }));
  }

  it('non réglés, les deux curseurs sont ceux de l\'envie, sans pouce, avec « À régler : touchez la piste »', () => {
    const html = motivations();
    const curseurs = html.match(/<input type="range"[^>]*>/g) ?? [];
    expect(curseurs).toHaveLength(2);
    for (const c of curseurs) {
      // Classes du curseur d'envie (`envie.module.css`), dont l'état « pas encore réglé ».
      expect(c).toMatch(/class="_curseur_[0-9a-f]+ _curseurVide_[0-9a-f]+"/);
      expect(c).toContain('aria-valuetext="pas encore réglé"');
    }
    expect(html.match(new RegExp(A_REGLER, 'g'))).toHaveLength(2);
  });

  it('réglé, un curseur perd son état vide et dit sa valeur', () => {
    localStorage.setItem(
      'etp.patient.motivations',
      JSON.stringify({ raisons: [], importance: 7, noteImportance: '', noteConfiance: '' }),
    );
    const html = motivations();
    const curseurs = html.match(/<input type="range"[^>]*>/g) ?? [];
    expect(curseurs[0]).not.toContain('curseurVide');
    expect(curseurs[0]).toContain('aria-valuetext="7 sur 10"');
    expect(curseurs[1]).toContain('curseurVide');
    expect(html.match(new RegExp(A_REGLER, 'g'))).toHaveLength(1);
  });

  it('une raison ajoutée est une carte cochée comme les raisons proposées, plus un champ avec une croix', () => {
    localStorage.setItem(
      'etp.patient.motivations',
      JSON.stringify({ raisons: ['Ma santé', 'Mon fils'], noteImportance: '', noteConfiance: '' }),
    );
    const html = motivations();
    expect(html).toMatch(/<input type="checkbox" checked=""[^>]*\/><span class="_texteLigne_[0-9a-f]+">Mon fils<\/span>/);
    expect(html).not.toContain('aria-label="Ma raison"');
    expect(html).not.toContain('Retirer la raison');
  });

  it('« Une autre raison » : un champ nommé, avec son bouton, dans un formulaire qui passe à la ligne', () => {
    const html = motivations();
    expect(html).toContain('placeholder="Une autre raison…"');
    expect(html).toMatch(/<form class="_ajout_[0-9a-f]+"/);
  });
});

// ---------------------------------------------------------------------------------------
// P11/S11 — la racine de Mes outils et l'écran d'une situation (planche 7-A, habillage seul)
// ---------------------------------------------------------------------------------------

describe('l\'écran d\'une situation (planche 7-A)', () => {
  const html = ecran({ situation: SITUATION.id });

  it('« Démarrer » est sous le titre de l\'outil, avant son principe', () => {
    const carte = html.slice(html.search(classe('card')));
    expect(carte.indexOf('<h2')).toBeGreaterThan(-1);
    expect(carte.indexOf('<h2')).toBeLessThan(carte.indexOf('Démarrer'));
    expect(carte.indexOf('Démarrer')).toBeLessThan(carte.search(classe('principe')));
  });

  it('« Comment faire » est replié : un bouton `aria-expanded="false"`, la consigne n\'est pas lue', () => {
    expect(html).toMatch(/<button type="button" class="_commentFaireBtn_[0-9a-f]+" aria-expanded="false">Comment faire/);
    expect(html).not.toMatch(classe('commentFaire'));
  });

  it('les autres outils : des lignes de titres entiers, sans l\'outil déjà en carte', () => {
    const liste = html.slice(html.search(classe('autresListe')));
    const titres = [...liste.matchAll(/<span>([^<]+)<\/span>/g)].map((m) => decoder(m[1]));
    expect(titres.length).toBeGreaterThanOrEqual(2);
    const cartes = [...html.matchAll(/<h2 class="_cardTitre_[0-9a-f]+">([^<]+)<\/h2>/g)].map((m) => decoder(m[1]));
    for (const carte of cartes) expect(titres).not.toContain(carte);
    // Aucun titre n'est coupé à la main : les titres des outils, en entier.
    for (const titre of titres) expect(OUTILS.some((o) => o.titre === titre)).toBe(true);
  });

  it('les images d\'outils ont un texte alternatif vide : le titre est écrit à côté', () => {
    expect(html).toMatch(/<img [^>]*alt=""/);
    expect(html).not.toMatch(/<img [^>]*alt="[^"]+"/);
  });
});

// ---------------------------------------------------------------------------------------
// P16/S5 · T1 — deux temps : « Maintenant », puis « Pour la prochaine fois » (planche 5)
// ---------------------------------------------------------------------------------------

/** Texte d'un attribut ou d'un nœud rendu, entités remises en caractères. */
function decoder(s: string): string {
  return s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
}

describe('l\'écran d\'une situation en deux temps (P16/S5, T1)', () => {
  const titreCarte = (h: string) => decoder(h.match(/<h2 class="_cardTitre_[0-9a-f]+">([^<]+)<\/h2>/)![1]);
  const outilParTitre = (titre: string) => OUTILS.find((o) => o.titre === titre)!;

  it('sur Stress : Respirer en carte, en tête, « Mes plans SI… ALORS… » plus bas, sous « Pour la prochaine fois »', () => {
    const t = texte(ecran({ situation: 'stress' }));
    const respirer = OUTILS.find((o) => o.id === 'outil-respiration')!;
    const plans = OUTILS.find((o) => o.id === 'outil-si-alors')!;
    expect(t.indexOf(TITRE_MAINTENANT)).toBeGreaterThanOrEqual(0);
    expect(t.indexOf(respirer.titre)).toBeGreaterThanOrEqual(0);
    expect(t.indexOf(respirer.titre)).toBeLessThan(t.indexOf(plans.titre));
    expect(t.indexOf(TITRE_MAINTENANT)).toBeLessThan(t.indexOf(TITRE_PROCHAINE_FOIS));
    expect(t.indexOf(respirer.titre)).toBeLessThan(t.indexOf(TITRE_PROCHAINE_FOIS));
    expect(t.indexOf(TITRE_PROCHAINE_FOIS)).toBeLessThan(t.indexOf(plans.titre));
    // La carte (avec « Démarrer ») est celle de Respirer, et la seule : « Pour la prochaine fois » est en lignes.
    const h = ecran({ situation: 'stress' });
    expect(titreCarte(h)).toBe(respirer.titre);
    expect(h.match(/<h2 class="_cardTitre_/g)).toHaveLength(1);
    expect(h.match(/Démarrer/g)).toHaveLength(1);
  });

  it('les deux titres sont posés, avec leur section nommée par eux', () => {
    expect(TITRE_MAINTENANT).toBe('Maintenant');
    expect(TITRE_PROCHAINE_FOIS).toBe('Pour la prochaine fois');
    const h = ecran({ situation: 'stress' });
    expect(h).toMatch(/<section class="_temps_[0-9a-f]+" aria-labelledby="temps-maintenant"><p class="eyebrow" id="temps-maintenant">Maintenant<\/p>/);
    expect(h).toMatch(/aria-labelledby="temps-prochaine-fois"><p class="eyebrow" id="temps-prochaine-fois">Pour la prochaine fois<\/p>/);
  });

  it('la phrase d\'introduction et le titre « Autres idées pour cette situation » ont disparu', () => {
    const t = texte(ecran({ situation: 'stress' }));
    expect(t).not.toContain('Voici ce qui peut vous aider dans cette situation');
    expect(t).not.toContain('Autres idées pour cette situation');
  });

  it('un seul « ‹ Retour » en tête : plus de « ← Accueil » ni de « ← Autre situation »', () => {
    const h = ecran({ situation: 'stress' });
    const t = texte(h);
    expect(h.match(/<button type="button" class="btn btn--ghost"><svg[^>]*aria-hidden="true"[\s\S]*?<\/svg>Retour<\/button>/g)).toHaveLength(1);
    expect(t).not.toContain('Accueil');
    expect(t).not.toContain('Autre situation');
    expect(t.indexOf('Retour')).toBeLessThan(t.indexOf('Stress'));
  });

  it('« Retour » ramène à l\'écran d\'où l\'on vient : l\'écran d\'origine pour un outil ouvert seul, sinon la racine ; jamais « Accueil »', () => {
    const retour = sourceSituations.slice(sourceSituations.indexOf('const backRow = ('), sourceSituations.indexOf('const blocTemps'));
    expect(retour).toMatch(/if \(outilDirect\) \{\s*onCloseOutil\(\);\s*return;\s*\}[\s\S]*?onOtherSituation\(\);/);
    expect(retour).not.toContain('onBack');
  });

  it('pour chacune des vingt situations, la carte porte un outil « Maintenant » (et « Démarrer » quand l\'outil en a un)', () => {
    expect(SITUATIONS).toHaveLength(20);
    for (const s of SITUATIONS) {
      const h = ecran({ situation: s.id });
      const carte = outilParTitre(titreCarte(h));
      expect(tempsDans(carte.id, [s.id]), `${s.id} : ${carte.titre}`).toBe('maintenant');
      // Le titre « Maintenant » vient avant « Pour la prochaine fois », et la carte avant lui.
      const t = texte(h);
      expect(t.indexOf(TITRE_MAINTENANT), s.id).toBeLessThan(t.indexOf(carte.titre));
      expect(t.indexOf(carte.titre), s.id).toBeLessThan(t.indexOf(TITRE_PROCHAINE_FOIS));
      const corps = h.slice(h.search(classe('card')), h.indexOf('</article>'));
      if (aUnDepart(carte)) expect(corps, `${s.id} : ${carte.titre}`).toContain('Démarrer');
    }
  });

  /** Les titres d'outils de chaque temps, dans l'ordre de l'écran : la carte, puis les lignes. */
  function titresParTemps(h: string): { maintenant: string[]; prochaineFois: string[] } {
    const coupe = h.indexOf('id="temps-prochaine-fois"');
    const titres = (morceau: string) =>
      [...morceau.matchAll(/<h2 class="_cardTitre_[0-9a-f]+">([^<]+)<\/h2>|<li><button[^>]*><span>([^<]+)<\/span>/g)].map((m) =>
        decoder(m[1] ?? m[2]),
      );
    return { maintenant: titres(h.slice(0, coupe)), prochaineFois: titres(h.slice(coupe)) };
  }

  it('chaque outil de la situation est sous exactement un titre, dans le temps et l\'ordre que le rangement de l\'app lui donne (P18/S3)', () => {
    for (const s of SITUATIONS) {
      const h = ecran({ situation: s.id });
      expect(h.indexOf('id="temps-prochaine-fois"'), s.id).toBeGreaterThan(0);
      const { maintenant, prochaineFois } = titresParTemps(h);
      const range = rangerPourSituations(OUTILS, [s]);
      expect(maintenant, s.id).toEqual(range.maintenant.map((o) => o.titre));
      expect(prochaineFois, s.id).toEqual(range.prochaineFois.map((o) => o.titre));
      for (const o of range.maintenant) expect(tempsDans(o.id, [s.id]), `${s.id} : ${o.id}`).toBe('maintenant');
      for (const o of range.prochaineFois) expect(tempsDans(o.id, [s.id]), `${s.id} : ${o.id}`).toBe('prochaine-fois');
    }
  });

  it('au café, « Casser la routine » en carte, avec « Changer un détail, maintenant » sous son titre ; ailleurs, aucune ligne', () => {
    const routine = OUTILS.find((o) => o.id === 'outil-routine')!;
    for (const phrase of [{ situation: 'cafe' }, { phrase: 'habitude' }]) {
      const h = ecran(phrase);
      expect(titreCarte(h)).toBe(routine.titre);
      expect(h).toMatch(/<h2 class="_cardTitre_[0-9a-f]+">[^<]+<\/h2><p class="_presentation_[0-9a-f]+">Changer un détail, maintenant<\/p>/);
    }
    for (const s of SITUATIONS.filter((x) => !['cafe', 'repas', 'pause', 'voiture', 'telephone'].includes(x.id))) {
      expect(ecran({ situation: s.id }), s.id).not.toContain('Changer un détail');
    }
  });

  it('au manque, « Respirer » en carte, en tête de « Maintenant » (ajout de l\'app)', () => {
    const respirer = OUTILS.find((o) => o.id === 'outil-respiration')!;
    expect(titreCarte(ecran({ situation: 'manque' }))).toBe(respirer.titre);
    expect(titreCarte(ecran({ phrase: 'manque' }))).toBe(respirer.titre);
  });

  it('un outil sans départ ouvert seul (« substituts ») : sa carte, sans titre de temps', () => {
    const h = ecran({ outil: 'outil-substituts' });
    const t = texte(h);
    expect(t).not.toContain(TITRE_MAINTENANT);
    expect(t).not.toContain(TITRE_PROCHAINE_FOIS);
    expect(titreCarte(h)).toBe(OUTILS.find((o) => o.id === 'outil-substituts')!.titre);
  });
});

// ---------------------------------------------------------------------------------------
// P16/S5 · T2 — les sept phrases à la racine de Mes outils (planche 4)
// ---------------------------------------------------------------------------------------

describe('les sept phrases à la racine (P16/S5, T2)', () => {
  const html = ecran({});
  const t = texte(html);
  const lignes = [...html.matchAll(/<li class="_phrase_[0-9a-f]+">([\s\S]*?)<\/li>/g)].map((m) => m[0]);

  it('sept lignes, dans l\'ordre, à la place des vingt pastilles rangées sous trois titres', () => {
    expect(lignes).toHaveLength(7);
    expect(lignes.map((l) => texte(l).trim().startsWith(PHRASES[lignes.indexOf(l)].phrase))).toEqual(Array(7).fill(true));
    for (const absent of ['Agir face à une situation', 'Quelle situation vous donne', 'Signes physiques du manque', 'Émotions propices au tabac', 'Automatismes du quotidien']) {
      expect(t, absent).not.toContain(absent);
    }
    expect(html).not.toContain('class="chip');
    expect(t).toContain(TITRE_RACINE_OUTILS);
    expect(html).toMatch(/<h1 class="_titre_[0-9a-f]+" tabindex="-1">Qu(?:'|&#x27;)est-ce qui se passe \?<\/h1>/);
  });

  it('chaque ligne (P18/S3) : un bouton qui ouvre, sans dépliage, une icône décorative, la phrase, puis en petit ses nuances en voix patient', () => {
    for (const [i, p] of PHRASES.entries()) {
      const ligne = lignes[i];
      expect(ligne, p.phrase).toMatch(/<button type="button" class="_phraseBtn_[0-9a-f]+"><span class="_phraseIcone_/);
      expect(ligne, p.phrase).not.toContain('aria-expanded');
      expect(ligne, p.phrase).toMatch(/<span class="_phraseIcone_[0-9a-f]+ _ton_(?:nav|confort|vigilance)_[0-9a-f]+" aria-hidden="true"><svg/);
      // Les mots de la table de l'app, dans l'ordre de la phrase, séparés d'un point médian.
      const attendus = nuances(p.situations).map((id) => LIBELLES_PATIENT[id]);
      expect([...attendus].sort(), p.phrase).toEqual(p.situations.filter((id) => !SANS_NUANCE.includes(id)).map((id) => LIBELLES_PATIENT[id]).sort());
      const petit = ligne.match(/<small class="_phraseSous_[0-9a-f]+">([^<]*)<\/small>/)![1];
      expect(decoder(petit).split(' · '), p.phrase).toEqual(attendus);
      // Une seule ligne par phrase : aucune situation dépliée dessous.
      expect(ligne.match(/<button/g), p.phrase).toHaveLength(1);
    }
    // Planche 7, mot pour mot, pour deux phrases.
    expect(texte(lignes[0])).toContain("L'envie est très forte · Je suis irritable · Je suis nerveux");
    expect(texte(lignes[3])).toContain('Le café · Après manger · La pause · En voiture · Sur mon téléphone');
  });

  it('toucher une phrase l\'ouvre, par son identifiant — un seul toucher, chacune des sept', () => {
    const ouvertes: string[] = [];
    const arbre = ListePhrases({ onOuvrir: (id) => ouvertes.push(id) });
    for (const p of PHRASES) {
      const bouton = elements(arbre).find((e) => e.type === 'button' && texteElement(e).includes(p.phrase));
      expect(bouton, p.phrase).toBeDefined();
      bouton!.props.onClick?.();
    }
    expect(ouvertes).toEqual(PHRASES.map((p) => p.id));
  });

  it('la racine : « Mes motivations » et « Mes favoris » gardent leur place relative ; aucune question de profil (P22/S7)', () => {
    expect(t).not.toContain(TITRE_QUESTION);
    expect(t.indexOf('Mes raisons de changer')).toBeLessThan(t.indexOf(TITRE_RACINE_OUTILS));
    expect(t.indexOf(TITRE_RACINE_OUTILS)).toBeLessThan(t.indexOf(PHRASES[0].phrase));
  });

  it('en mode envie (P16/S7) : les sept phrases, sous le même titre ; plus de curseur, ni « Mes motivations »', () => {
    const e = texte(ecran({ envie: true }));
    expect(e).toContain(TITRE_RACINE_OUTILS);
    for (const p of PHRASES) expect(e, p.phrase).toContain(p.phrase);
    expect(e).not.toContain(QUESTION_ECHELLE);
    expect(e).not.toContain('Votre envie');
    expect(e).not.toContain('Mes raisons de changer');
  });

  it('classes : la ligne d\'une phrase fait 64 px de haut, son icône 44 px, une pastille 44 px, le texte en petit 14 px', () => {
    const css = lireFichier('./PatientSituations.module.css').replace(/\r\n/g, '\n');
    const bloc = (sel: string) => css.slice(css.indexOf(`${sel} {`), css.indexOf('}', css.indexOf(`${sel} {`)));
    expect(bloc('.phraseBtn')).toMatch(/min-height: 64px;/);
    expect(bloc('.phraseIcone')).toMatch(/width: 44px;\s*height: 44px;/);
    expect(bloc('.nuance')).toMatch(/min-height: var\(--target-min\);/);
    expect(bloc('.nuances')).toMatch(/flex-wrap: wrap;/);
    expect(bloc('.phraseSous')).toMatch(/font-size: 14px;/);
    expect(bloc('.phraseSous')).not.toMatch(/opacity/);
    expect(css).not.toContain('.situationLigne');
  });
});

// ---------------------------------------------------------------------------------------
// P18/S3 · T1 — une phrase ouvre ses outils d'un toucher, les nuances en pastilles (planche 7)
// ---------------------------------------------------------------------------------------

describe('l\'écran d\'une phrase : ses outils d\'un toucher, ses nuances en pastilles (P18/S3, T1)', () => {
  function ecranPhrase(phrase: string, plus: { situation?: string; envie?: boolean } = {}): string {
    return renderToStaticMarkup(
      createElement(PatientSituations, {
        onBack: rien,
        onNavigate: rien,
        phrase,
        situation: plus.situation ?? null,
        outil: null,
        onOpenPhrase: rien,
        onOpenOutil: rien,
        onCloseOutil: rien,
        onOtherSituation: rien,
        onOpenMotivations: rien,
        envie: plus.envie,
        onFinEnvie: rien,
      }),
    );
  }
  /** Les titres d'outils de l'écran (cartes et lignes), dans l'ordre. */
  const titresOutils = (h: string) =>
    [...h.matchAll(/<h2 class="_cardTitre_[0-9a-f]+">([^<]+)<\/h2>|<li><button type="button" class="_autreIdee_[0-9a-f]+"><span>([^<]+)<\/span>/g)].map(
      (m) => decoder(m[1] ?? m[2]),
    );
  const defs = (ids: readonly string[]) => ids.map((id) => SITUATIONS.find((s) => s.id === id)!);
  /** Les outils attendus : la sélection de la consultation, plus les ajouts de l'app (P18/S3, T2), chacun une fois. */
  const attendusDe = (ids: readonly string[]) => {
    const choisis = selectionnerOutilsPertinents(OUTILS, defs(ids)).map((o) => o.id);
    const ajouts = ids.flatMap((id) => AJOUTS_PAR_SITUATION[id] ?? []);
    return [...new Set([...choisis, ...ajouts])].map((id) => OUTILS.find((o) => o.id === id)!.titre);
  };
  const MANQUE = PHRASES.find((p) => p.phrase === 'Le manque est là')!;

  it('« Le manque est là » rend « Maintenant » et ses outils, sans écran intermédiaire : la phrase en titre, une carte avec « Démarrer »', () => {
    for (const envie of [false, true]) {
      const h = ecranPhrase(MANQUE.id, { envie });
      const t = texte(h);
      expect(h, `envie=${envie}`).toMatch(/<h1 class="[^"]*" tabindex="-1">Le manque est là<\/h1>/);
      expect(t).toContain(TITRE_MAINTENANT);
      expect(h).toMatch(/<h2 class="_cardTitre_/);
      expect(t).toContain('Démarrer');
      // Plus de liste de situations à choisir avant les outils : ni dépliage, ni noms de la consultation.
      expect(h).not.toContain('situationLigne');
      for (const ancien of ['Irritabilité', 'Nervosité', 'Envie irrépressible']) expect(t).not.toContain(ancien);
    }
  });

  it('la phrase seule (« Tout ») : les outils réunis de toutes ses situations, chacun une fois', () => {
    for (const p of PHRASES) {
      const titres = titresOutils(ecranPhrase(p.id));
      expect(new Set(titres).size, p.id).toBe(titres.length);
      const attendus = attendusDe(p.situations);
      expect([...titres].sort(), p.id).toEqual([...attendus].sort());
      // Chaque outil propre à une des situations de la phrase y est.
      for (const id of p.situations) {
        for (const o of OUTILS.filter((x) => x.situations.includes(id))) expect(titres, `${p.id} / ${id}`).toContain(o.titre);
      }
    }
  });

  it('les pastilles : « Tout » d\'abord, choisi d\'entrée, puis une par nuance, en voix patient', () => {
    const h = ecranPhrase(MANQUE.id);
    const groupe = h.slice(h.indexOf(`aria-label="${NOM_NUANCES}"`), h.indexOf('</div>', h.indexOf(`aria-label="${NOM_NUANCES}"`)));
    const pastilles = [...groupe.matchAll(/<button type="button" class="_nuance_[0-9a-f]+" aria-pressed="(true|false)">([^<]+)<\/button>/g)];
    expect(pastilles.map((m) => decoder(m[2]))).toEqual([TOUT, "L'envie est très forte", 'Je suis irritable', 'Je suis nerveux']);
    expect(pastilles.map((m) => m[1])).toEqual(['true', 'false', 'false', 'false']);
    expect(h).toMatch(new RegExp(`role="group" aria-label="${NOM_NUANCES}"`));
    // Les pastilles viennent après le titre, avant « Maintenant ».
    expect(h.indexOf('</h1>')).toBeLessThan(h.indexOf(`aria-label="${NOM_NUANCES}"`));
    expect(h.indexOf(`aria-label="${NOM_NUANCES}"`)).toBeLessThan(h.indexOf('id="temps-maintenant"'));
  });

  it('une pastille choisie réduit la liste à sa situation ; elle seule est pressée', () => {
    for (const p of PHRASES) {
      const tout = titresOutils(ecranPhrase(p.id));
      for (const id of p.situations.filter((x) => !SANS_NUANCE.includes(x))) {
        const h = ecranPhrase(p.id, { situation: id });
        const reduite = titresOutils(h);
        const attendus = attendusDe([id]);
        expect([...reduite].sort(), `${p.id} / ${id}`).toEqual([...attendus].sort());
        for (const titre of reduite) expect(tout, `${p.id} / ${id}`).toContain(titre);
        expect(h.match(/aria-pressed="true"/g), `${p.id} / ${id}`).toHaveLength(1);
        expect(h, `${p.id} / ${id}`).toContain(`aria-pressed="true">${LIBELLES_PATIENT[id].replace(/'/g, '&#x27;')}</button>`);
      }
    }
    // « Le manque est là » : « Je suis irritable » retire des outils de l'envie forte (Surfer, par exemple).
    const surfer = OUTILS.find((o) => o.id === 'outil-surfer')!;
    expect(titresOutils(ecranPhrase(MANQUE.id))).toContain(surfer.titre);
    expect(titresOutils(ecranPhrase(MANQUE.id, { situation: 'irritabilite' }))).not.toContain(surfer.titre);
  });

  it('toucher une pastille rend son identifiant, « Tout » rend `null`', () => {
    const vus: Array<string | null> = [];
    const arbre = NuancesPhrase({ nuances: ['irritabilite', 'nervosite'], choisie: 'irritabilite', onChoisir: (id) => vus.push(id) });
    const boutons = elements(arbre).filter((e) => e.type === 'button');
    expect(boutons.map((b) => texteElement(b))).toEqual([TOUT, 'Je suis irritable', 'Je suis nerveux']);
    for (const b of boutons) b.props.onClick?.();
    expect(vus).toEqual([null, 'irritabilite', 'nervosite']);
  });

  it('aucune chaîne affichée ne contient les mots de soignant : racine, chaque phrase, chaque pastille, hors envie comme en envie', () => {
    const interdits = ['Anti-déprime', 'Café-clope', 'Stimulation', 'Plaisir / récompense'];
    const rendus = [ecran({}), ecran({ envie: true })];
    for (const p of PHRASES) {
      for (const envie of [false, true]) {
        rendus.push(ecranPhrase(p.id, { envie }));
        for (const id of p.situations) rendus.push(ecranPhrase(p.id, { situation: id, envie }));
      }
    }
    expect(rendus.length).toBeGreaterThan(40);
    for (const h of rendus) for (const mot of interdits) expect(texte(h)).not.toContain(mot);
  });

  it('la consultation garde ses noms : la table de l\'app ne réécrit pas `SITUATIONS`', () => {
    expect(SITUATIONS.find((s) => s.id === 'cafe')!.label).toBe('Café-clope');
    expect(SITUATIONS.find((s) => s.id === 'deprime')!.label).toBe('« Anti-déprime »');
    expect(SITUATIONS.find((s) => s.id === 'stimulation')!.label).toBe('Stimulation');
    expect(SITUATIONS.find((s) => s.id === 'plaisir')!.label).toBe('Plaisir / récompense');
  });

  // P18/S6 (planche 9) : le « SI » des plans ne reprend plus le nom de la situation, ni en voix patient :
  // il se choisit parmi des moments concrets, rien n'est prérempli.
  it('un outil ouvert d\'ici propose des moments concrets pour le « SI » des plans, sans nom de situation', () => {
    const plans = OUTILS.find((o) => o.id === 'outil-si-alors')!;
    const html = renderToStaticMarkup(
      createElement(PatientSituations, {
        onBack: rien,
        onNavigate: rien,
        phrase: 'habitude',
        situation: 'cafe',
        outil: plans.id,
        onOpenOutil: rien,
        onCloseOutil: rien,
        onOtherSituation: rien,
        onOpenMotivations: rien,
      }),
    );
    expect(html).not.toContain('aria-checked="true"');
    expect(html).toMatch(/aria-checked="false"[^>]*>je prends mon café<\/button>/);
    expect(texte(html)).not.toContain('Café-clope');
  });

  it('PatientApp ouvre la phrase touchée par la navigation (`phrase`), et la passe à l\'écran', () => {
    const app = lireFichier('../PatientApp.tsx');
    expect(app).toMatch(/phrase=\{nav\.phrase \?\? null\}/);
    expect(app).toMatch(/onOpenPhrase=\{\(phrase\) => ouvrir\(\{ phrase \}\)\}/);
  });
});

describe('la racine de Mes outils (planche 7-A)', () => {
  function avecReponseHorn(): void {
    // Une réponse « toujours » à une phrase du Horn sur la détente : un outil lié (Respirer).
    const item = itemsDuTest('horn').find((i) => i.dimension === 'anxiete-soutien')!;
    localStorage.setItem(CLE_REPONSES, JSON.stringify({ [item.id]: { valeur: 1, date: '2026-12-09T10:00:00.000Z' } }));
  }

  it('en mode envie (P16/S7), la racine se simplifie : ni « Pour vous », ni « Mes motivations », ni question de profil', () => {
    avecReponseHorn();
    const html = ecran({ envie: true });
    expect(texte(html)).not.toContain('Pour vous');
    expect(html).not.toContain('pourVousLigne');
    expect(texte(html)).not.toContain('Mes raisons de changer');
    expect(texte(html)).not.toContain(TITRE_QUESTION);
    expect(texte(html)).toContain(TITRE_RACINE_OUTILS);
  });

  it('hors mode envie, la racine ne change pas : « Pour vous » ouvert, « Mes motivations » avant les situations', () => {
    avecReponseHorn();
    const html = ecran({});
    expect(texte(html)).toContain('Ce n\'est pas une prédiction');
    expect(html).not.toContain('pourVousLigne');
    expect(texte(html).indexOf('Mes raisons de changer')).toBeLessThan(texte(html).indexOf(TITRE_RACINE_OUTILS));
  });
});

// ---------------------------------------------------------------------------------------
// P12/S10 — les outils en favoris (planche 7, bloc « Favoris » du brief)
// ---------------------------------------------------------------------------------------

describe('les favoris dans Mes outils (P12/S10)', () => {
  const RESPIRER = OUTILS.find((o) => o.interactif === 'respiration')!;

  function avecReponseHorn(): void {
    // Même réponse que ci-dessus : « Pour vous » propose Respirer.
    const item = itemsDuTest('horn').find((i) => i.dimension === 'anxiete-soutien')!;
    localStorage.setItem(CLE_REPONSES, JSON.stringify({ [item.id]: { valeur: 1, date: '2026-12-09T10:00:00.000Z' } }));
  }
  function marquer(...ids: string[]): void {
    localStorage.setItem(CLE_FAVORIS, JSON.stringify(ids));
  }
  /** Le bloc « Mes favoris » seul (de son titre à la fin de sa section), ou '' s'il n'est pas rendu. */
  function blocFavoris(html: string): string {
    const debut = html.indexOf('<section class="_bloc_');
    return debut < 0 ? '' : html.slice(debut, html.indexOf('</section>', debut));
  }
  const titresDuBloc = (html: string) =>
    [...blocFavoris(html).matchAll(/<button type="button" class="_ouvrir_[0-9a-f]+">([^<]+)<\/button>/g)].map((m) =>
      m[1].replace(/&quot;/g, '"').replace(/&#x27;/g, "'"),
    );

  it('hors envie : le bloc est entre le titre de la racine et les sept phrases, dans l\'ordre où ils ont été marqués', () => {
    marquer(VAGUE.id, PLACE_NETTE.id);
    const html = ecran({});
    const t = texte(html);
    expect(t.indexOf(TITRE_RACINE_OUTILS)).toBeGreaterThanOrEqual(0);
    expect(t.indexOf(TITRE_RACINE_OUTILS)).toBeLessThan(t.indexOf('Mes favoris'));
    expect(t.indexOf('Mes favoris')).toBeLessThan(t.indexOf(PHRASES[0].phrase));
    expect(titresDuBloc(html)).toEqual([VAGUE.titre, PLACE_NETTE.titre]);
  });

  it('chaque ligne porte une étoile pleine, qui dit « Retirer des favoris » avec le nom de l\'outil', () => {
    marquer(PLACE_NETTE.id);
    const bloc = blocFavoris(ecran({}));
    expect(bloc).toMatch(/<button type="button" class="_etoile_[0-9a-f]+" aria-pressed="true" aria-label="Retirer des favoris : /);
    expect(texte(bloc)).toContain(PLACE_NETTE.titre);
  });

  it('sans aucun favori : rien à cette place, pas de titre vide', () => {
    const html = ecran({});
    expect(texte(html)).not.toContain('Mes favoris');
    expect(html).not.toContain('mes-favoris-titre');
    expect(texte(html)).toContain(TITRE_RACINE_OUTILS);
  });

  it('un identifiant qui n\'est plus un outil est ignoré, sans erreur : s\'il n\'y a que lui, rien ne s\'affiche', () => {
    marquer('outil-disparu');
    expect(texte(ecran({}))).not.toContain('Mes favoris');
    marquer('outil-disparu', PLACE_NETTE.id);
    expect(titresDuBloc(ecran({}))).toEqual([PLACE_NETTE.titre]);
  });

  it('une valeur abîmée en stockage n\'est pas une erreur : la racine s\'affiche sans le bloc', () => {
    localStorage.setItem(CLE_FAVORIS, '{pas du json');
    expect(texte(ecran({}))).not.toContain('Mes favoris');
    localStorage.setItem(CLE_FAVORIS, JSON.stringify({ a: 1 }));
    expect(texte(ecran({}))).not.toContain('Mes favoris');
  });

  it('en mode envie (P16/S7) : pas de bloc à la racine — les favoris lancés d\'office sont les pastilles de « Autre chose ? »', () => {
    avecReponseHorn();
    marquer(PLACE_NETTE.id, VAGUE.id);
    const html = ecran({ envie: true });
    expect(texte(html)).not.toContain('Mes favoris');
    expect(blocFavoris(html)).toBe('');
    expect(texte(html)).toContain(TITRE_RACINE_OUTILS);
    // Sur l'exercice : le favori lancé d'office en tête des pastilles, marqué ; celui où l'on range, jamais.
    const exercice = ecran({ envie: true, outil: RESPIRER.id });
    const bloc = exercice.slice(exercice.indexOf(AUTRE_CHOSE));
    expect(texte(bloc).indexOf(VAGUE.titre)).toBeGreaterThan(0);
    expect(texte(bloc)).not.toContain(PLACE_NETTE.titre);
    expect(texte(bloc)).toContain(`${VAGUE.titre} , ${EN_FAVORI}`);
  });

  it('doublon : l\'outil proposé dans « Pour vous » ne s\'affiche pas dans « Mes favoris »', () => {
    avecReponseHorn();
    marquer(RESPIRER.id, PLACE_NETTE.id);
    const html = ecran({});
    expect(texte(html)).toMatch(/Pour vous/);
    expect(titresDuBloc(html)).toEqual([PLACE_NETTE.titre]);
    // « Pour vous » est ouvert et nomme bien Respirer : il le garde.
    expect(texte(html)).toContain(RESPIRER.titre);
  });

  it('doublon : tous les favoris sont dans « Pour vous » → le bloc ne s\'affiche pas ; un favori que « Pour vous » ne propose plus reprend sa place', () => {
    avecReponseHorn();
    marquer(RESPIRER.id);
    expect(texte(ecran({}))).not.toContain('Mes favoris');
    localStorage.removeItem(CLE_REPONSES); // plus de réponse : « Pour vous » ne propose plus rien
    expect(titresDuBloc(ecran({}))).toEqual([RESPIRER.titre]);
  });

  it('« Pour vous » se calcule sans lire les favoris : il ne change pas quand on marque un outil', () => {
    avecReponseHorn();
    const sans = texte(ecran({}));
    marquer(RESPIRER.id, PLACE_NETTE.id);
    const avec = texte(ecran({}));
    const pourVous = (t: string) => t.slice(t.indexOf('Pour vous'), t.indexOf('Mes motivations'));
    expect(pourVous(avec)).toBe(pourVous(sans));
  });

  it('« Tout effacer » vide la liste', () => {
    marquer(PLACE_NETTE.id);
    expect(texte(ecran({}))).toContain('Mes favoris');
    effacerDonneesPatient();
    expect(localStorage.getItem(CLE_FAVORIS)).toBeNull();
    expect(texte(ecran({}))).not.toContain('Mes favoris');
  });

  it('l\'étoile de la carte d\'une situation : vide « Ajouter aux favoris », pleine « Retirer des favoris », avec le nom de l\'outil', () => {
    const premier = rangerPourSituations(OUTILS, [SITUATION]).maintenant[0];
    const carte = (html: string) => html.slice(html.search(classe('cardHead')), html.indexOf('</article>'));
    const vide = carte(ecran({ situation: SITUATION.id }));
    expect(vide).toMatch(/<button type="button" class="_etoile_[0-9a-f]+" aria-pressed="false" aria-label="Ajouter aux favoris : /);
    expect(texte(vide)).toContain(premier.titre);
    marquer(premier.id);
    const pleine = carte(ecran({ situation: SITUATION.id }));
    expect(pleine).toMatch(/aria-pressed="true" aria-label="Retirer des favoris : /);
    // La carte ne montre pas « Mes favoris » : la liste est à la racine.
    expect(texte(ecran({ situation: SITUATION.id }))).not.toContain('Mes favoris');
  });

  it('l\'étoile de la barre de l\'outil ouvert : après le titre, dans la barre, et dit la même chose que celle de la carte', () => {
    for (const favori of [false, true]) {
      effacerDonneesPatient();
      if (favori) marquer(PLACE_NETTE.id);
      const html = ecran({ outil: PLACE_NETTE.id });
      const barre = html.slice(html.search(classe('barreOutil')), html.search(classe('corpsOutil')));
      expect(barre.indexOf('<h1')).toBeGreaterThanOrEqual(0);
      expect(barre.indexOf('<h1')).toBeLessThan(barre.indexOf('_etoile_'));
      expect(barre).toContain(`aria-pressed="${favori}"`);
      expect(barre).toContain(`aria-label="${favori ? 'Retirer des favoris' : 'Ajouter aux favoris'} : `);
      // Une seule étoile dans la barre, aucune dans le pied.
      expect(barre.match(/_etoile_/g)).toHaveLength(1);
      expect(html.slice(html.search(classe('piedOutil')))).not.toContain('_etoile_');
    }
  });

  it('une zone d\'annonce `role="status"` existe sur les trois écrans, hors du flux, vide au départ', () => {
    for (const h of [ecran({}), ecran({ situation: SITUATION.id }), ecran({ outil: PLACE_NETTE.id })]) {
      expect(h).toMatch(/<p class="_annonce_[0-9a-f]+" role="status"><\/p>/);
      expect(texte(h)).not.toContain("n'a pas pu être enregistré"); // l'avertissement ne paraît qu'après un échec d'écriture
    }
  });

  it('classes : l\'étoile garde 44 px et ne rétrécit pas ; le titre long de la barre se coupe par « … » à 360 px', () => {
    const favorisCss = lireFichier('../favoris/AffichageFavoris.module.css').replace(/\r\n/g, '\n');
    const etoile = favorisCss.slice(favorisCss.indexOf('.etoile {'), favorisCss.indexOf('}', favorisCss.indexOf('.etoile {')));
    expect(etoile).toMatch(/flex: none;/);
    expect(etoile).toMatch(/min-width: 44px;/);
    expect(etoile).toMatch(/min-height: 44px;/);
    const css = lireFichier('./CadreOutil.module.css').replace(/\r\n/g, '\n');
    const titre = css.slice(css.indexOf('.titreOutil {'), css.indexOf('}', css.indexOf('.titreOutil {')));
    expect(titre).toMatch(/min-width: 0;/);
    expect(titre).toMatch(/overflow: hidden;/);
    expect(titre).toMatch(/text-overflow: ellipsis;/);
    expect(titre).toMatch(/white-space: nowrap;/);
    // L'étoile et le titre sont dans la même barre (le titre prend la place qui reste).
    expect(titre).toMatch(/flex: 1 1 auto;/);
  });

  it('marquer un favori n\'est pas un outil essayé : ni la progression ni aucune autre clé n\'est touchée', () => {
    const avant = new Set<string>();
    for (let i = 0; i < localStorage.length; i++) avant.add(localStorage.key(i)!);
    marquer(PLACE_NETTE.id);
    ecran({});
    const apres: string[] = [];
    for (let i = 0; i < localStorage.length; i++) apres.push(localStorage.key(i)!);
    expect(apres.filter((k) => !avant.has(k))).toEqual([CLE_FAVORIS]);
  });
});

// ---------------------------------------------------------------------------------------
// P13/S6 — l'outil « Jouer » dans Mes outils (docs/patient/L3-jouer.md, planche 1)
// ---------------------------------------------------------------------------------------

/** Un élément React (arbre rendu par un composant sans état, sans le monter). */
interface ElementReact {
  type: unknown;
  props: { children?: unknown; onClick?: () => void; [cle: string]: unknown };
}

function estElement(x: unknown): x is ElementReact {
  return typeof x === 'object' && x !== null && 'props' in x && 'type' in x;
}

/** Texte des enfants d'un élément (chaînes seules, en profondeur). */
function texteElement(x: unknown): string {
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  if (Array.isArray(x)) return x.map(texteElement).join('');
  if (estElement(x)) return texteElement(x.props.children);
  return '';
}

/** Tous les éléments d'un arbre, en profondeur. */
function elements(x: unknown): ElementReact[] {
  if (Array.isArray(x)) return x.flatMap(elements);
  if (!estElement(x)) return [];
  return [x, ...elements(x.props.children)];
}

describe('« Jouer » entre dans Mes outils (P13/S6, T1)', () => {
  const JOUER = OUTILS.find((o) => o.id === 'outil-jouer')!;

  it('l\'outil est dans OUTILS et l\'app le voit sous toutes les situations (transverse)', () => {
    expect(JOUER).toBeDefined();
    for (const s of SITUATIONS) {
      expect(selectionnerOutilsPertinents(OUTILS, [s]).map((o) => o.id), s.id).toContain(JOUER.id);
    }
  });

  it('une situation choisie : « Jouer » est proposé sur l\'écran, hors envie comme en envie', () => {
    for (const envie of [false, true]) {
      const html = ecran({ situation: SITUATION.id, envie });
      const liste = html.slice(html.search(classe('autresListe')));
      expect(texte(liste), `envie=${envie}`).toContain(JOUER.titre);
    }
  });

  it('P23/S5 — Bouger dit ses mots de l\'app partout (carte, « Pour vous », outil ouvert) ; les autres outils, les leurs', () => {
    const bouger = OUTILS.find((o) => o.id === 'outil-bouger')!;
    const PRINCIPE = "Dix minutes de marche peuvent faire baisser l'envie sur le moment.";
    const PREUVE = "Effet montré sur l'envie, à court terme";
    const dits = outilPourApp(bouger);
    expect(dits.principe).toBe(PRINCIPE);
    expect(dits.accroche).toBe(PRINCIPE);
    expect(preuvePourApp(bouger)).toBe(PREUVE);
    // Rien d'autre ne change, et l'outil partagé n'est pas modifié.
    expect({ ...dits, principe: bouger.principe, accroche: bouger.accroche }).toEqual(bouger);
    expect(bouger.principe).toContain('20 à 30 minutes');
    for (const o of OUTILS.filter((x) => x.id !== bouger.id)) {
      expect(outilPourApp(o), o.id).toBe(o);
      expect(preuvePourApp(o), o.id).toBe(o.preuve ? PREUVE_LABELS[o.preuve] : null);
    }

    const carte = texte(
      renderToStaticMarkup(
        createElement(CarteOutil, {
          outil: bouger,
          favori: false,
          onBasculerFavori: rien,
          onDemarrer: rien,
          commentOuvert: true,
          onBasculerComment: rien,
        }),
      ),
    );
    expect(carte).toContain(PRINCIPE);
    expect(carte).toContain(PREUVE);
    expect(carte).not.toContain(PREUVE_LABELS.demontree);

    // Tous les écrans de Mes outils où Bouger peut paraître : l'ancien texte n'y est nulle part.
    const ecrans = [ecran({}), ...[false, true].map((envie) => ecran({ outil: bouger.id, envie }))];
    for (const envie of [false, true]) {
      for (const s of SITUATIONS) ecrans.push(ecran({ situation: s.id, envie }));
      for (const p of PHRASES) ecrans.push(ecran({ phrase: p.id, envie }));
    }
    for (const t of [carte, ...ecrans.map(texte)]) {
      expect(t).not.toContain('20 à 30 minutes');
      expect(t).not.toContain('nettement baisser');
      expect(t).not.toContain('anti-envie le plus rapide');
    }
    for (const h of ecrans.slice(1, 3)) expect(texte(h)).toContain(PRINCIPE);
  });

  it('P23/S5 — « Pour vous » lit l\'accroche par la table de l\'app', () => {
    // Aucune réponse aux questionnaires ne propose Bouger aujourd'hui (`tests/moteur.ts`) : rien à rendre,
    // on vérifie le câblage, pour le jour où une règle le proposera.
    expect(sourceSituations).toContain('{outilPourApp(outil).accroche}');
    expect(sourceSituations).not.toContain('{outil.accroche}');
  });

  it('« Jouer » a un départ : câblé par l\'app, sans entrée au registre partagé', () => {
    expect(JOUER.interactif).toBeUndefined();
    expect(aUnDepart(JOUER)).toBe(true);
    // Les autres outils gardent la règle d'avant : un départ s'ils ont un composant au registre
    // (« Regarder », P15/S8, « Mes raisons », P17/S7, et « Mes pensées-pièges », P19/S2, sont eux aussi
    // câblés par l'app : vérifiés plus bas).
    const cablesAilleurs = ['outil-regarder', 'outil-mes-raisons', 'outil-pensees-pieges'];
    for (const o of OUTILS.filter((x) => x.id !== JOUER.id && !cablesAilleurs.includes(x.id))) {
      expect(aUnDepart(o), o.id).toBe(Boolean(o.interactif));
    }
  });

  it('la carte « Jouer » : titre, aucune ligne de niveau de preuve, « Démarrer » sous le titre, puis le principe', () => {
    const html = renderToStaticMarkup(
      createElement(CarteOutil, {
        outil: JOUER,
        favori: false,
        onBasculerFavori: rien,
        onDemarrer: rien,
        commentOuvert: false,
        onBasculerComment: rien,
      }),
    );
    expect(html).toContain(`>${JOUER.titre}</h2>`);
    expect(html).not.toMatch(classe('preuve'));
    expect(texte(html)).not.toMatch(/Efficacité démontrée|Recommandé par les experts/);
    expect(html.indexOf('</h2>')).toBeLessThan(html.indexOf('Démarrer'));
    expect(html.indexOf('Démarrer')).toBeLessThan(html.search(classe('principe')));
    expect(texte(html)).toContain(JOUER.principe);
  });

  it('une carte d\'un outil partagé garde sa ligne de niveau de preuve', () => {
    const html = renderToStaticMarkup(
      createElement(CarteOutil, {
        outil: PLACE_NETTE,
        favori: false,
        onBasculerFavori: rien,
        onDemarrer: rien,
        commentOuvert: false,
        onBasculerComment: rien,
      }),
    );
    expect(html).toMatch(classe('preuve'));
    expect(texte(html)).toContain('Recommandé par les experts en tabacologie');
  });

  it('« Démarrer » de la carte ouvre « Jouer » (par son identifiant)', () => {
    const ouverts: string[] = [];
    const arbre = CarteOutil({
      outil: JOUER,
      favori: false,
      onBasculerFavori: rien,
      onDemarrer: () => ouverts.push(JOUER.id),
      commentOuvert: false,
      onBasculerComment: rien,
    });
    const demarrer = elements(arbre).filter((e) => e.type === 'button' && texteElement(e).includes('Démarrer'));
    expect(demarrer).toHaveLength(1);
    demarrer[0].props.onClick?.();
    expect(ouverts).toEqual([JOUER.id]);
  });

  it('ouvert, « Jouer » est dans le cadre commun, sur l\'écran de choix — depuis une situation, hors envie comme en envie', () => {
    for (const envie of [false, true]) {
      const html = ecran({ situation: SITUATION.id, outil: JOUER.id, envie });
      expect(html, `envie=${envie}`).toMatch(classe('cadreOutil'));
      expect(html, `envie=${envie}`).toContain(`>${JOUER.titre}</h1>`);
      expect(texte(html), `envie=${envie}`).toContain(J_AI_TERMINE);
      expect(lu(html), `envie=${envie}`).toContain(RETOUR_OUTIL);
      const corps = html.slice(html.search(classe('corpsOutil')), html.search(classe('piedOutil')));
      expect(corps, `envie=${envie}`).toContain('data-jouer="choix"');
    }
  });

  it('ouvert directement (favori, « Pour vous ») : le même cadre, le même écran de choix', () => {
    const html = ecran({ outil: JOUER.id });
    expect(html).toMatch(classe('cadreOutil'));
    expect(html).toContain('data-jouer="choix"');
  });
});

describe('sortir de « Jouer » : rien de neuf n\'est gardé, « Retour » ne compte pas (P13/S6, T2)', () => {
  const JOUER = OUTILS.find((o) => o.id === 'outil-jouer')!;

  function cles(): string[] {
    const liste: string[] = [];
    for (let i = 0; i < localStorage.length; i++) liste.push(localStorage.key(i)!);
    return liste.sort();
  }

  it('l\'écran de choix est dans le corps du cadre : titre, durée ; ni « J\'ai terminé » ni « Retour » en double', () => {
    const html = ecran({ situation: SITUATION.id, outil: JOUER.id });
    const corps = html.slice(html.search(classe('corpsOutil')), html.search(classe('piedOutil')));
    expect(texte(corps)).toContain(TEXTES['choix-titre']);
    expect(texte(corps)).toContain(TEXTES['choix-duree']);
    expect(texte(html).match(new RegExp(J_AI_TERMINE, 'g'))).toHaveLength(1);
    expect(html.match(/_retourOutil_/g)).toHaveLength(1);
  });

  it('« Retour » : depuis un jeu, l\'écran de choix ; depuis l\'écran de choix, la sortie — et aucun geste enregistré', () => {
    expect(destinationRetour('miroir')).toBe('choix'); // aucun appel de sortie : rien ne s'écrit
    expect(destinationRetour(null)).toBe('sortir');
    for (const envie of [false, true]) {
      expect(sortirOutil({ outilId: JOUER.id, termine: false, envie, avant: 6 }).gestes, `envie=${envie}`).toEqual([]);
    }
    const avant = cles();
    enregistrerGestes(sortirOutil({ outilId: JOUER.id, termine: false, envie: false, avant: null }).gestes);
    expect(cles()).toEqual(avant);
  });

  it('« J\'ai terminé » compte l\'usage, même sans avoir touché à un jeu (comme les quatorze autres outils)', () => {
    expect(sortirOutil({ outilId: JOUER.id, termine: true, envie: false, avant: null }).gestes).toEqual([
      { type: 'outil', outilId: JOUER.id, horsEnvie: true },
    ]);
  });

  it('« J\'ai terminé » en mode envie mène au second curseur, « Et maintenant ? »', () => {
    const pas = sortirOutil({ outilId: JOUER.id, termine: true, envie: true, avant: 7 });
    expect(pas.etat.etape).toBe('mesure');
    expect(pas.etat.avant).toBe(7);
    expect(pas.gestes).toEqual([{ type: 'outil', outilId: JOUER.id, horsEnvie: false }]);
    const html = renderToStaticMarkup(createElement(FinEnvie, { depart: pas.etat, onFini: rien }));
    expect(texte(html)).toContain(QUESTION_APRES);
  });

  it('jouer n\'ajoute aucune clé au stockage ; « J\'ai terminé » n\'écrit que la progression existante', () => {    const avant = cles();
    // Une partie : l'outil ouvert (écran de choix), puis chaque jeu proposé, rendu.
    ecran({ situation: SITUATION.id, outil: JOUER.id });
    ecran({ outil: JOUER.id, envie: true });
    for (const jeu of JEUX.filter((j) => j.disponible)) {
      renderToStaticMarkup(createElement(Jouer, { jeu: jeu.id, onJeu: rien }));
    }
    expect(cles()).toEqual(avant);
    enregistrerGestes(sortirOutil({ outilId: JOUER.id, termine: true, envie: false, avant: null }).gestes);
    expect(cles().filter((k) => !avant.includes(k))).toEqual([CLE_PROGRESSION]);
  });
});

describe('« Regarder » entre dans Mes outils (P15/S8, T1)', () => {
  const REGARDER = OUTILS.find((o) => o.id === 'outil-regarder')!;

  it('l\'outil est dans OUTILS et l\'app le voit sous toutes les situations (transverse)', () => {
    expect(REGARDER).toBeDefined();
    for (const s of SITUATIONS) {
      expect(selectionnerOutilsPertinents(OUTILS, [s]).map((o) => o.id), s.id).toContain(REGARDER.id);
    }
  });

  it('une situation choisie : « Regarder » est proposé sur l\'écran, hors envie comme en envie', () => {
    for (const envie of [false, true]) {
      const html = ecran({ situation: SITUATION.id, envie });
      const liste = html.slice(html.search(classe('autresListe')));
      expect(texte(liste), `envie=${envie}`).toContain(REGARDER.titre);
    }
  });

  it('« Regarder » a un départ : câblé par l\'app, sans entrée au registre partagé', () => {
    expect(REGARDER.interactif).toBeUndefined();
    expect(aUnDepart(REGARDER)).toBe(true);
  });

  it('la carte « Regarder » : titre, aucune ligne de niveau de preuve, « Démarrer » sous le titre, puis le principe', () => {
    const html = renderToStaticMarkup(
      createElement(CarteOutil, {
        outil: REGARDER,
        favori: false,
        onBasculerFavori: rien,
        onDemarrer: rien,
        commentOuvert: false,
        onBasculerComment: rien,
      }),
    );
    expect(html).toContain(`>${REGARDER.titre}</h2>`);
    expect(html).not.toMatch(classe('preuve'));
    expect(texte(html)).not.toMatch(/Efficacité démontrée|Recommandé par les experts|Niveau de preuve/);
    expect(html.indexOf('</h2>')).toBeLessThan(html.indexOf('Démarrer'));
    expect(html.indexOf('Démarrer')).toBeLessThan(html.search(classe('principe')));
    expect(texte(html)).toContain(REGARDER.principe);
  });

  it('« Démarrer » de la carte ouvre « Regarder » (par son identifiant)', () => {
    const ouverts: string[] = [];
    const arbre = CarteOutil({
      outil: REGARDER,
      favori: false,
      onBasculerFavori: rien,
      onDemarrer: () => ouverts.push(REGARDER.id),
      commentOuvert: false,
      onBasculerComment: rien,
    });
    const demarrer = elements(arbre).filter((e) => e.type === 'button' && texteElement(e).includes('Démarrer'));
    expect(demarrer).toHaveLength(1);
    demarrer[0].props.onClick?.();
    expect(ouverts).toEqual([REGARDER.id]);
  });

  it('ouvert, « Regarder » est dans le cadre commun, sur l\'écran de choix — depuis une situation, hors envie comme en envie', () => {
    for (const envie of [false, true]) {
      const html = ecran({ situation: SITUATION.id, outil: REGARDER.id, envie });
      expect(html, `envie=${envie}`).toMatch(classe('cadreOutil'));
      expect(html, `envie=${envie}`).toContain(`>${REGARDER.titre}</h1>`);
      expect(texte(html), `envie=${envie}`).toContain(J_AI_TERMINE);
      expect(lu(html), `envie=${envie}`).toContain(RETOUR_OUTIL);
      expect(texte(html).match(new RegExp(J_AI_TERMINE, 'g')), `envie=${envie}`).toHaveLength(1);
      expect(html.match(/_retourOutil_/g), `envie=${envie}`).toHaveLength(1);
      const corps = html.slice(html.search(classe('corpsOutil')), html.search(classe('piedOutil')));
      expect(corps, `envie=${envie}`).toContain('data-regarder="choix"');
      // Le seul lien avec le parcours : l'état « envie » que `sortir` lit déjà.
      expect(corps, `envie=${envie}`).toContain(`data-regarder-envie="${envie}"`);
    }
  });

  it('ouvert directement (favori, « Pour vous ») : le même cadre, le même écran de choix', () => {
    const html = ecran({ outil: REGARDER.id });
    expect(html).toMatch(classe('cadreOutil'));
    expect(html).toContain('data-regarder="choix"');
  });

  it('« J\'ai terminé » compte l\'usage ; en mode envie il mène au second curseur ; « Retour » ne compte pas', () => {
    expect(sortirOutil({ outilId: REGARDER.id, termine: true, envie: false, avant: null }).gestes).toEqual([
      { type: 'outil', outilId: REGARDER.id, horsEnvie: true },
    ]);
    const pas = sortirOutil({ outilId: REGARDER.id, termine: true, envie: true, avant: 7 });
    expect(pas.etat.etape).toBe('mesure');
    expect(pas.gestes).toEqual([{ type: 'outil', outilId: REGARDER.id, horsEnvie: false }]);
    for (const envie of [false, true]) {
      expect(sortirOutil({ outilId: REGARDER.id, termine: false, envie, avant: 6 }).gestes, `envie=${envie}`).toEqual([]);
    }
  });
});

// ---------------------------------------------------------------------------------------
// P16/S2 · T2 — « J'ai terminé » discret, plein à la fin de l'exercice
// ---------------------------------------------------------------------------------------

describe('« J\'ai terminé » plein à la fin de l\'exercice (P16/S2, T2)', () => {
  const REGARDER = OUTILS.find((o) => o.id === 'outil-regarder')!;
  const RESPIRER = OUTILS.find((o) => o.interactif === 'respiration')!;
  const QUATRE = [VAGUE, outilPar('bouger'), outilPar('surfer'), REGARDER];

  it('liste fermée : les 4D, Bouger, Surfer, Respirer (P16/S7) et Regarder hors envie signalent leur fin, « Mes pensées-pièges » en envie seulement (P19/S2) ; les douze autres (« Mes raisons » compris), non', () => {
    expect(OUTILS.filter((o) => signaleSaFin(o, false)).map((o) => o.id).sort()).toEqual(
      [...QUATRE, RESPIRER].map((o) => o.id).sort(),
    );
    // « Mes pensées-pièges » : sa lecture « Mes réponses » vaut faite pendant une envie ; hors envie, non.
    const pensees = OUTILS.find((o) => o.id === 'outil-pensees-pieges')!;
    expect(signaleSaFin(pensees, false)).toBe(false);
    expect(signaleSaFin(pensees, true)).toBe(true);
    const autres = OUTILS.filter((o) => !QUATRE.includes(o) && o !== RESPIRER && o !== pensees);
    expect(autres).toHaveLength(12);
    for (const o of autres) {
      for (const envie of [false, true]) expect(signaleSaFin(o, envie), `${o.id} envie=${envie}`).toBe(false);
    }
  });

  it('Regarder pendant une envie : sa fin vaut déjà « J\'ai terminé » (inchangé) — aucun rappel de fin en plus', () => {
    expect(signaleSaFin(REGARDER, true)).toBe(false);
    for (const o of [...QUATRE.filter((x) => x !== REGARDER), RESPIRER]) expect(signaleSaFin(o, true), o.id).toBe(true);
  });

  it('Respirer (P16/S7) : à l\'ouverture la pastille, un seul « J\'ai terminé » — celui du cadre, pas de bouton à lui', () => {
    for (const envie of [false, true]) {
      const h = ecran({ outil: RESPIRER.id, envie });
      const pied = h.slice(h.search(classe('piedOutil')));
      expect(pied, `envie=${envie}`).toMatch(/<button type="button" class="btn btn--ghost _pastille_[0-9a-f]+"/);
      expect(texte(h).match(new RegExp(J_AI_TERMINE, 'g')), `envie=${envie}`).toHaveLength(1);
    }
  });

  it('pour chacun des quatre, à l\'ouverture : la pastille, sans la phrase du pied', () => {
    for (const o of QUATRE) {
      for (const envie of [false, true]) {
        const h = ecran({ outil: o.id, envie });
        const pied = h.slice(h.search(classe('piedOutil')));
        expect(pied, `${o.id} envie=${envie}`).toMatch(/<button type="button" class="btn btn--ghost _pastille_[0-9a-f]+"/);
        expect(texte(h), `${o.id} envie=${envie}`).not.toContain(PIED_OUTIL);
      }
    }
  });

  it('pour chacun des quatre, après la fin : le bouton plein et la phrase du pied', () => {
    for (const o of QUATRE) {
      const h = cadre(true, o);
      const pied = h.slice(h.search(classe('piedOutil')));
      expect(pied, o.id).toMatch(/<button type="button" class="btn btn--primary _termine_[0-9a-f]+"/);
      expect(texte(pied), o.id).toContain(PIED_OUTIL);
      expect(h, o.id).toMatch(classe('cadreFin'));
    }
  });

  it('un outil hors liste garde la pastille : rien ne lui fait atteindre la fin', () => {
    expect(signaleSaFin(PLACE_NETTE, false)).toBe(false);
    const h = ecran({ outil: PLACE_NETTE.id });
    expect(h).toMatch(classe('pastille'));
    expect(h).not.toMatch(classe('cadreFin'));
    expect(texte(h)).not.toContain(PIED_OUTIL);
  });

  it('les deux composants partagés acceptent `onFin` sans changer leur rendu, dans l\'app comme en consultation', () => {
    const fin = () => {};
    for (const formeApp of [false, true]) {
      expect(renderToStaticMarkup(createElement(VagueCraving, { onBack: rien, formeApp, onFin: fin })), `4D formeApp=${formeApp}`).toBe(
        renderToStaticMarkup(createElement(VagueCraving, { onBack: rien, formeApp })),
      );
      for (const cle of ['bouger', 'surfer'] as const) {
        expect(rendre(MinuteurGuide, outilPar(cle), formeApp, {}, { onFin: fin }), `${cle} formeApp=${formeApp}`).toBe(
          rendre(MinuteurGuide, outilPar(cle), formeApp),
        );
      }
    }
  });
});

// ---------------------------------------------------------------------------------------
// P17/S7 · T2 — « Mes raisons », outil à part rangé dans « Maintenant » (maquette P17/S4, planche 2
// (b)) ; les deux modules en tête de la racine de Mes outils (planche 6 (a))
// ---------------------------------------------------------------------------------------

describe('« Mes raisons » : la carte de Mes motivations, outil à part (P17/S7, T2)', () => {
  const MES_RAISONS = OUTILS.find((o) => o.id === 'outil-mes-raisons')!;
  const noterMotivations = (m: object) => localStorage.setItem('etp.patient.motivations', JSON.stringify(m));

  it('dans OUTILS, réservé à l\'app, rangé dans « Maintenant », avec un départ câblé par l\'app', () => {
    expect(MES_RAISONS).toBeDefined();
    expect(MES_RAISONS.titre).toBe('Mes raisons');
    expect(MES_RAISONS.reserveApp).toBe(true);
    expect(tempsDe(MES_RAISONS.id)).toBe('maintenant');
    expect(aUnDepart(MES_RAISONS)).toBe(true);
    // Sous toute situation (transverse), parmi « Maintenant ».
    for (const s of SITUATIONS) {
      expect(selectionnerOutilsPertinents(OUTILS, [s]).map((o) => o.id), s.id).toContain(MES_RAISONS.id);
    }
  });

  it('à l\'envie, trois raisons mises en avant : les trois visibles, chacune avec sa précision, en entier ; les autres dessous', () => {
    const longue =
      'Pouvoir courir après mon petit-fils au parc le dimanche sans devoir m\'arrêter au bout de deux minutes pour reprendre mon souffle';
    noterMotivations({
      raisons: ['Ma santé', 'Mes proches', 'Le budget', 'Ma liberté'],
      essentielles: ['Ma santé', 'Mes proches', 'Le budget'],
      precisions: { 'Ma santé': longue, 'Mes proches': 'Que ma fille ne me voie plus fumer', 'Le budget': 'Partir en vacances cet été' },
      noteImportance: '',
      noteConfiance: '',
    });
    for (const envie of [true, false]) {
      const t = texte(ecran({ outil: MES_RAISONS.id, envie }));
      expect(t, `envie=${envie}`).toContain('Mes raisons');
      expect(t).toContain(longue); // en entier : aucune troncature
      expect(t).toContain('Que ma fille ne me voie plus fumer');
      expect(t).toContain('Partir en vacances cet été');
      expect(t).toContain('Ma liberté'); // la quatrième, dessous
      expect(t).not.toContain('…');
      // La précision remplace la raison telle quelle (doc G1 §D) ; on n'y écrit pas : pas de « Modifier ».
      expect(t).not.toContain('Modifier');
      expect(t).toContain(J_AI_TERMINE);
    }
    expect(ecran({ outil: MES_RAISONS.id, envie: true })).toMatch(classe('enTete'));
    // Pendant une envie : le cadre de l'envie (échelle, « Autre chose ? ») l'entoure.
    const envie = texte(ecran({ outil: MES_RAISONS.id, envie: true }));
    expect(envie).toContain(QUESTION_ECHELLE);
    expect(envie).toContain(AUTRE_CHOSE);
    // Les trois en tête, dans l'ordre choisi, avant la quatrième.
    expect(envie.indexOf(longue)).toBeLessThan(envie.indexOf('Ma liberté'));
    expect(envie.indexOf('Partir en vacances cet été')).toBeLessThan(envie.indexOf('Ma liberté'));
  });

  it('sans raison notée : la ligne d\'avant, « Noter mes raisons », et aucune carte', () => {
    const html = ecran({ outil: MES_RAISONS.id, envie: true });
    expect(texte(html)).toContain(NOTER_MES_RAISONS);
    expect(html).not.toMatch(classe('enTete')); // la liste de tête de la carte n'est pas rendue
    noterMotivations({ raisons: [], noteImportance: '', noteConfiance: '' });
    expect(texte(ecran({ outil: MES_RAISONS.id }))).toContain(NOTER_MES_RAISONS);
  });

  it('« Envie » l\'ouvre d\'office s\'il est en favori ; Respirer lancé, il vient en tête de « Autre chose ? »', () => {
    expect(choisirExercice([MES_RAISONS.id], OUTILS)).toBe(MES_RAISONS.id);
    expect(choisirExercice([], OUTILS)).toBe('outil-respiration');
    expect(autresExercices('outil-respiration', [], OUTILS)[0].id).toBe(MES_RAISONS.id);
  });

  it('la lecture n\'écrit rien dans Mes motivations', () => {
    const avant = JSON.stringify({ raisons: ['Ma santé'], noteImportance: '', noteConfiance: '' });
    localStorage.setItem('etp.patient.motivations', avant);
    ecran({ outil: MES_RAISONS.id, envie: true });
    expect(localStorage.getItem('etp.patient.motivations')).toBe(avant);
  });
});

describe('Racine de Mes outils : « Mes motivations » et « Je dépasse mes craintes » en tête, côte à côte (P17/S7, T2)', () => {
  function racineOutils(onOpenCraintes?: () => void): string {
    return renderToStaticMarkup(
      createElement(PatientSituations, {
        onBack: rien,
        onNavigate: rien,
        situation: null,
        outil: null,
        onOpenSituation: rien,
        onOpenOutil: rien,
        onCloseOutil: rien,
        onOtherSituation: rien,
        onOpenMotivations: rien,
        onOpenCraintes,
      }),
    );
  }

  it('les deux entrées, dans un même bloc, avant le titre de la racine', () => {
    const html = racineOutils(rien);
    const bloc = html.slice(html.search(classe('entreesModules')));
    const t = texte(bloc);
    expect(t.indexOf('Mes motivations')).toBeGreaterThanOrEqual(0);
    expect(t.indexOf('Mes motivations')).toBeLessThan(t.indexOf('Je dépasse mes craintes'));
    expect(t).toContain(SOUS_TITRE_CRAINTES);
    expect(t.indexOf('Je dépasse mes craintes')).toBeLessThan(t.indexOf(TITRE_RACINE_OUTILS));
    // Côte à côte : deux colonnes égales (CSS du module) ; « Si j'ai un écart » dessous, sur la largeur (P18/S3).
    const css = lireFichier('./PatientSituations.module.css');
    expect(css.split('.entreesModules {')[1].split('}')[0]).toMatch(/grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
    expect(css.split('.entreesModules .entreeEcart {')[1].split('}')[0]).toMatch(/grid-column:\s*1 \/ -1/);
  });

  it('chaque entrée ouvre son module : PatientApp empile `motivations` ou `craintes`, et monte le module', () => {
    const app = lireFichier('../PatientApp.tsx');
    expect(app).toMatch(/onOpenMotivations=\{\(\) => ouvrir\(\{ motivations: true \}\)\}/);
    expect(app).toMatch(/onOpenCraintes=\{\(\) => ouvrir\(\{ craintes: true \}\)\}/);
    expect(app).toMatch(/nav\.motivations && <ParcoursMotivations onBack=\{\(\) => back\(1\)\} \/>/);
    expect(app).toMatch(/nav\.craintes && \(\s*<JeDepasseMesCraintes/);
    // Les deux boutons de la racine appellent ces ouvertures.
    expect(sourceSituations).toMatch(/onClick=\{onOpenMotivations\}[\s\S]*?onClick=\{onOpenCraintes\}/);
  });

  it('en mode envie, la racine ne les montre pas (inchangé)', () => {
    const t = texte(ecran({ envie: true }));
    expect(t).not.toContain('Je dépasse mes craintes');
    expect(t).not.toContain(TITRE_ECART);
    expect(t).not.toContain(TOUS_LES_OUTILS);
  });
});

// ---------------------------------------------------------------------------------------
// P18/S3 · T2 — « Si j'ai un écart » en entrée directe, « Tous les outils » en bas (planche 8)
// ---------------------------------------------------------------------------------------

describe('Racine de Mes outils : « Si j\'ai un écart » et « Tous les outils » (P18/S3, T2)', () => {
  const ouverts: string[] = [];
  function racine(onOpenOutil: (id: string) => void = rien): string {
    return renderToStaticMarkup(
      createElement(PatientSituations, {
        onBack: rien,
        onNavigate: rien,
        outil: null,
        onOpenOutil,
        onCloseOutil: rien,
        onOtherSituation: rien,
        onOpenMotivations: rien,
        onOpenCraintes: rien,
      }),
    );
  }
  /** Les titres d'une liste « Tous les outils », par temps, dans l'ordre. */
  function titresTous(h: string): { maintenant: string[]; prochaineFois: string[] } {
    const corps = h.slice(h.indexOf('id="tous-les-outils"'));
    const coupe = corps.indexOf('id="tous-prochaine-fois"');
    const titres = (m: string) => [...m.matchAll(/<li><button type="button" class="_autreIdee_[0-9a-f]+"><span>([^<]+)<\/span>/g)].map((x) => decoder(x[1]));
    return { maintenant: titres(corps.slice(0, coupe)), prochaineFois: titres(corps.slice(coupe)) };
  }
  const deplie = () => renderToStaticMarkup(createElement(TousLesOutils, { ouvert: true, onBasculer: rien, onOuvrir: rien }));

  it('« Si j\'ai un écart » : entrée directe, après « Mes motivations » et « Je dépasse mes craintes », dans leur bloc', () => {
    const h = racine();
    const bloc = h.slice(h.search(classe('entreesModules')));
    const t = texte(bloc);
    expect(TITRE_ECART).toBe("Si j'ai un écart");
    expect(t).toContain(TITRE_ECART);
    expect(t).toContain(SOUS_TITRE_ECART);
    expect(t.indexOf('Je dépasse mes craintes')).toBeLessThan(t.indexOf(TITRE_ECART));
    expect(t.indexOf(TITRE_ECART)).toBeLessThan(t.indexOf(TITRE_RACINE_OUTILS));
    expect(bloc).toMatch(/<button type="button" class="_entreeMotivations_[0-9a-f]+ _entreeEcart_[0-9a-f]+ card">/);
  });

  it('toucher « Si j\'ai un écart » ouvre le plan de secours seul (`outil-faux-pas`)', () => {
    ouverts.length = 0;
    // Le bouton appelle `ouvrirOutil(OUTIL_ECART)` ; l'outil existe et c'est bien le plan de secours.
    expect(sourceSituations).toMatch(/onClick=\{\(\) => ouvrirOutil\(OUTIL_ECART\)\}/);
    expect(OUTIL_ECART).toBe('outil-faux-pas');
    expect(OUTILS.find((o) => o.id === OUTIL_ECART)).toBeDefined();
    const h = ecran({ outil: OUTIL_ECART });
    expect(texte(h)).toContain(OUTILS.find((o) => o.id === OUTIL_ECART)!.titre);
  });

  it('« Tous les outils » : en bas de la racine, replié à l\'arrivée (`aria-expanded="false"`), après les phrases', () => {
    const h = racine();
    expect(h).toMatch(/<button type="button" class="_tousBtn_[0-9a-f]+" aria-expanded="false" aria-controls="tous-les-outils">Tous les outils<svg/);
    expect(h).not.toContain('id="tous-les-outils"');
    const t = texte(h);
    expect(t.indexOf(PHRASES[PHRASES.length - 1].phrase)).toBeLessThan(t.indexOf(TOUS_LES_OUTILS));
    // Rien après lui dans la racine : c'est le dernier bloc.
    expect(h.slice(h.lastIndexOf('<section'))).toMatch(/^<section class="_tous_[0-9a-f]+">/);
    expect(texte(h.slice(h.lastIndexOf('<section'))).trim()).toBe(TOUS_LES_OUTILS);
  });

  it('déplié, il contient chaque outil de `OUTILS`, une fois, rangés en deux temps — comparé à `OUTILS`, jamais un nombre recopié', () => {
    const h = deplie();
    expect(h).toMatch(/aria-expanded="true"/);
    const { maintenant, prochaineFois } = titresTous(h);
    const tous = [...maintenant, ...prochaineFois];
    expect([...tous].sort()).toEqual(OUTILS.map((o) => o.titre).sort());
    expect(new Set(tous).size).toBe(tous.length);
    const attendu = rangerEnDeuxTemps(OUTILS);
    expect(maintenant).toEqual(attendu.maintenant.map((o) => o.titre));
    expect(prochaineFois).toEqual(attendu.prochaineFois.map((o) => o.titre));
    for (const titre of maintenant) expect(tempsDe(OUTILS.find((o) => o.titre === titre)!.id), titre).toBe('maintenant');
    for (const titre of prochaineFois) expect(tempsDe(OUTILS.find((o) => o.titre === titre)!.id), titre).toBe('prochaine-fois');
    // Les deux titres de temps, dans l'ordre.
    const t = texte(h);
    expect(t.indexOf(TITRE_MAINTENANT)).toBeLessThan(t.indexOf(TITRE_PROCHAINE_FOIS));
  });

  it('toucher un outil de la liste l\'ouvre, par son identifiant ; toucher le titre bascule', () => {
    const vus: string[] = [];
    let bascule = 0;
    const arbre = TousLesOutils({ ouvert: true, onBasculer: () => (bascule += 1), onOuvrir: (id) => vus.push(id) });
    const boutons = elements(arbre).filter((e) => e.type === 'button');
    boutons[0].props.onClick?.();
    expect(bascule).toBe(1);
    for (const b of boutons.slice(1)) b.props.onClick?.();
    expect([...vus].sort()).toEqual(OUTILS.map((o) => o.id).sort());
  });

  it('CSS : le bouton fait 48 px de haut au moins, le chevron tourne (sans mouvement si réduit)', () => {
    const css = lireFichier('./PatientSituations.module.css').replace(/\r\n/g, '\n');
    expect(css.split('.tousBtn {')[1].split('}')[0]).toMatch(/min-height: 48px;/);
    expect(css).toMatch(/\.tousBtn\[aria-expanded='true'\] svg \{\s*transform: rotate\(180deg\);/);
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{\s*\.tousBtn svg \{\s*transition: none;/);
  });
});

// ---------------------------------------------------------------------------------------
// P18/S4 · T3 — « J'ai terminé » ne compte un outil qu'après un geste (planche 9)
// ---------------------------------------------------------------------------------------

/** Un nœud factice du DOM : sa balise, ses attributs, son parent ; `closest` remonte comme le navigateur. */
interface Noeud {
  balise: string;
  attributs: Record<string, string>;
  parent: Noeud | null;
  closest: (selecteur: string) => Noeud | null;
}
function noeud(balise: string, attributs: Record<string, string> = {}, parent: Noeud | null = null): Noeud {
  const vaut = (n: Noeud, s: string) => {
    const attr = s.match(/^\[([a-z-]+)(?:="([^"]*)")?\]$/);
    if (attr) return attr[1] in n.attributs && (attr[2] === undefined || n.attributs[attr[1]] === attr[2]);
    return n.balise === s;
  };
  const n: Noeud = {
    balise,
    attributs,
    parent,
    closest: (selecteur) => {
      const parts = selecteur.split(',').map((s) => s.trim());
      for (let x: Noeud | null = n; x; x = x.parent) if (parts.some((s) => vaut(x!, s))) return x;
      return null;
    },
  };
  return n;
}

describe('« J\'ai terminé » ne compte un outil qu\'après un geste (P18/S4, T3)', () => {
  const BOUGER = OUTILS.find((o) => o.id === 'outil-bouger')!;
  /** Le cadre monté hors de React, avec des rappels qui notent la sortie choisie. */
  function cadreMonte(outil = BOUGER, finAtteinte = false) {
    const sorties: string[] = [];
    const props = {
      outil,
      favori: false,
      onBasculerFavori: rien,
      onRetour: () => sorties.push('retour'),
      onTerminer: () => sorties.push('compte'),
      onFermer: () => sorties.push('ferme'),
      finAtteinte,
      zoneFavoris: null,
      children: createElement('p', null, 'Contenu'),
    };
    const rendu = monter(CadreOutil, props);
    const zone = () => elements(rendu()).find((e) => typeof e.props.onClickCapture === 'function')!;
    const geste = (type: 'onClickCapture' | 'onInputCapture' | 'onChangeCapture', cible: unknown) =>
      (zone().props[type] as (e: { target: unknown }) => void)({ target: cible });
    const terminer = () => boutonNomme(rendu(), J_AI_TERMINE).props.onClick?.();
    return { sorties, props, rendu, zone, geste, terminer };
  }
  const corps = noeud('div');

  it('P23/S5 — « Fermer » : à la fin de l\'exercice et là seulement, sous « J\'ai terminé » ; il ferme sans compter', () => {
    const fermer = (rendu: () => unknown) => elements(rendu()).filter((e) => e.type === 'button' && texteElement(e).trim() === FERMER);
    expect(fermer(cadreMonte().rendu)).toHaveLength(0);
    const apresGeste = cadreMonte();
    apresGeste.geste('onClickCapture', noeud('button', {}, corps));
    expect(fermer(apresGeste.rendu)).toHaveLength(0);

    const c = cadreMonte(BOUGER, true);
    c.geste('onClickCapture', noeud('button', {}, corps));
    expect(fermer(c.rendu)).toHaveLength(1);
    fermer(c.rendu)[0].props.onClick?.();
    expect(c.sorties).toEqual(['ferme']);
    // « J'ai terminé », lui, compte toujours.
    c.terminer();
    expect(c.sorties).toEqual(['ferme', 'compte']);
    const h = cadre(true);
    const pied = h.slice(h.search(classe('piedOutil')));
    expect(pied.indexOf(J_AI_TERMINE.replace("'", '&#x27;'))).toBeLessThan(pied.search(classe('fermerOutil')));
    expect(texte(pied).indexOf(PIED_OUTIL)).toBeLessThan(texte(pied).indexOf(FERMER));
  });

  it('ouvrir un outil puis « J\'ai terminé » : il ferme sans compter (`sortir(false)`)', () => {
    const c = cadreMonte();
    c.terminer();
    expect(c.sorties).toEqual(['ferme']);
  });

  it('après un clic sur un bouton de l\'outil (ou sur l\'icône qu\'il contient) : « J\'ai terminé » compte (`sortir(true)`)', () => {
    const c = cadreMonte();
    c.geste('onClickCapture', noeud('svg', {}, noeud('button', {}, corps)));
    c.terminer();
    expect(c.sorties).toEqual(['compte']);
  });

  it('une saisie, une case cochée, un `[role=button]`, un dessin (`canvas`) comptent aussi', () => {
    const cas: Array<['onClickCapture' | 'onInputCapture' | 'onChangeCapture', Noeud]> = [
      ['onInputCapture', noeud('textarea', {}, corps)],
      ['onChangeCapture', noeud('input', { type: 'checkbox' }, corps)],
      ['onChangeCapture', noeud('select', {}, corps)],
      ['onClickCapture', noeud('span', {}, noeud('div', { role: 'button' }, corps))],
      ['onClickCapture', noeud('canvas', {}, corps)],
    ];
    for (const [type, cible] of cas) {
      const c = cadreMonte();
      c.geste(type, cible);
      c.terminer();
      expect(c.sorties, `${type} sur ${cible.balise}`).toEqual(['compte']);
    }
  });

  it('un clic sur du texte simple ne compte pas, ni la sortie propre à l\'outil partagé (`data-sortie-outil`)', () => {
    for (const cible of [noeud('p', {}, corps), noeud('span', {}, noeud('h2', {}, corps)), corps, null]) {
      const c = cadreMonte();
      c.geste('onClickCapture', cible);
      c.terminer();
      expect(c.sorties).toEqual(['ferme']);
    }
    const c = cadreMonte();
    c.geste('onClickCapture', noeud('button', { 'data-sortie-outil': '' }, corps));
    c.terminer();
    expect(c.sorties).toEqual(['ferme']);
    expect(estUnGeste(null)).toBe(false);
  });

  it('l\'écouteur est délégué : sur la zone de l\'outil seule, en capture, pour le clic, la saisie et le changement', () => {
    const c = cadreMonte();
    const zone = c.zone();
    expect(typeof zone.props.onInputCapture).toBe('function');
    expect(typeof zone.props.onChangeCapture).toBe('function');
    expect(String(zone.props.className)).toMatch(/corpsOutil/);
    // Le « ‹ », l'étoile et « J'ai terminé » sont hors de la zone : les toucher ne compte pas.
    const dedans = elements(zone);
    expect(dedans.some((e) => e.type === 'button')).toBe(false);
    c.rendu();
    boutonNomme(c.rendu(), J_AI_TERMINE);
  });

  it('un autre outil ouvert dans le même cadre (« Autre chose ? ») repart sans geste', () => {
    const c = cadreMonte();
    c.geste('onClickCapture', noeud('button', {}, corps));
    c.props.outil = OUTILS.find((o) => o.id === 'outil-surfer')!;
    // Dès le premier rendu du nouvel outil, « J'ai terminé » ne compte plus.
    c.terminer();
    expect(c.sorties).toEqual(['ferme']);
  });

  it('les outils exemptés (Mes raisons, substituts, Regarder) comptent sans geste, comme avant ; une fin signalée compte aussi', () => {
    expect([...EXEMPTES_GESTE].sort()).toEqual(['outil-mes-raisons', 'outil-regarder', 'outil-substituts']);
    for (const id of EXEMPTES_GESTE) {
      const outil = OUTILS.find((o) => o.id === id);
      expect(outil, id).toBeDefined();
      const c = cadreMonte(outil);
      c.terminer();
      expect(c.sorties, id).toEqual(['compte']);
    }
    const fin = cadreMonte(BOUGER, true);
    fin.terminer();
    expect(fin.sorties).toEqual(['compte']);
  });

  it('chaque outil de `OUTILS`, ouvert dans le cadre, a un élément qui vaut geste — ou figure dans les exemptions', () => {
    const interactif = /<button\b|<input\b|<textarea\b|<select\b|role="button"|<canvas\b/;
    const horsCadre: string[] = [];
    for (const o of OUTILS) {
      for (const envie of [false, true]) {
        const h = ecran({ outil: o.id, envie });
        // Les substituts s'ouvrent sur leur propre écran (pas de cadre, pas de « J'ai terminé »).
        if (!classe('cadreOutil').test(h)) {
          horsCadre.push(o.id);
          continue;
        }
        const zone = h
          .slice(h.search(classe('corpsOutil')), h.search(classe('piedOutil')))
          // La sortie propre à l'outil partagé ne vaut pas geste ; « Autre chose ? » (pied) est hors zone.
          .replace(/<button[^>]*data-sortie-outil=""[^>]*>[\s\S]*?<\/button>/g, '');
        const fin = envie ? zone.search(new RegExp(AUTRE_CHOSE)) : -1;
        const dedans = fin >= 0 ? zone.slice(0, fin) : zone;
        // « Mes pensées-pièges » pendant une envie (P19/S2) : sa lecture n'a rien à toucher, et signale sa
        // fin à l'ouverture (`signaleSaFin`) — « J'ai terminé » y compte sans geste, sans exemption.
        const lectureQuiFinit = envie && o.id === 'outil-pensees-pieges' && signaleSaFin(o, true);
        if (!EXEMPTES_GESTE.includes(o.id) && !lectureQuiFinit) expect(dedans, `${o.id} (envie=${envie})`).toMatch(interactif);
      }
    }
    // Seuls les substituts restent hors du cadre : un nouvel outil ne s'y soustrait pas sans qu'on le voie.
    expect([...new Set(horsCadre)]).toEqual(['outil-substituts']);
  });

  it('l\'écran de l\'app branche les deux sorties : `onTerminer` compte, `onFermer` ferme sans compter', () => {
    expect(sourceSituations).toMatch(/onTerminer=\{\(\) => sortir\(true\)\}\s*onFermer=\{fermer\}/);
    expect(sourceSituations).toMatch(/const fermer = \(\) => sortir\(false\);/);
    // Sans geste, la sortie ne compte rien (aucun geste enregistré) ; en envie, elle mène quand même à la fin d'envie.
    expect(sortirOutil({ outilId: BOUGER.id, termine: false, envie: false, avant: null }).gestes).toEqual([]);
    expect(sortirOutil({ outilId: BOUGER.id, termine: false, envie: true, avant: 6 }).etat.etape).toBe('mesure');
  });
});

// ---------------------------------------------------------------------------------------
// P19/S2 · T1 — « Mes pensées-pièges » dans le catalogue et dans Outils (décision du 2026-12-19,
// point 4) : rangé dans « Pour la prochaine fois » juste après « Mes plans “SI… ALORS…” », câblé hors
// envie en outil complet, « ‹ » pas à pas.
// ---------------------------------------------------------------------------------------

describe('« Mes pensées-pièges » dans Outils (P19/S2, T1)', () => {
  const PENSEES = OUTILS.find((o) => o.id === 'outil-pensees-pieges')!;
  const SI_ALORS = OUTILS.find((o) => o.id === 'outil-si-alors')!;

  it('« Tous les outils » rendu : dans « Pour la prochaine fois », juste après « Mes plans “SI… ALORS…” »', () => {
    const h = renderToStaticMarkup(createElement(TousLesOutils, { ouvert: true, onBasculer: rien, onOuvrir: rien }));
    // L'écran, pas la liste de rangement : les titres du temps « Pour la prochaine fois », dans l'ordre rendu.
    const prochaine = h.slice(h.indexOf('id="tous-prochaine-fois"'));
    const titres = [...prochaine.matchAll(/<li><button type="button" class="_autreIdee_[0-9a-f]+"><span>([^<]+)<\/span>/g)].map(
      (x) => decoder(x[1]),
    );
    expect(titres).toContain(PENSEES.titre);
    expect(titres.indexOf(PENSEES.titre)).toBe(titres.indexOf(SI_ALORS.titre) + 1);
    // Il n'est pas dans « Maintenant ».
    const maintenant = h.slice(h.indexOf('id="tous-maintenant"'), h.indexOf('id="tous-prochaine-fois"'));
    expect(decoder(maintenant)).not.toContain(PENSEES.titre);
  });

  it('sa carte a « Démarrer » ; la consultation ne le voit pas', () => {
    expect(aUnDepart(PENSEES)).toBe(true);
    const html = renderToStaticMarkup(
      createElement(CarteOutil, {
        outil: PENSEES,
        favori: false,
        onBasculerFavori: rien,
        onDemarrer: rien,
        commentOuvert: false,
        onBasculerComment: rien,
      }),
    );
    expect(html).toContain(`>${PENSEES.titre}</h2>`);
    expect(texte(html)).toContain('Démarrer');
    expect(html).not.toMatch(classe('preuve'));
    expect(outilsDeConsultation(OUTILS).map((o) => o.id)).not.toContain(PENSEES.id);
  });

  it('transverse : proposé sous toute situation, en « Pour la prochaine fois »', () => {
    for (const s of SITUATIONS) {
      const { maintenant, prochaineFois } = rangerPourSituations(OUTILS, [s]);
      expect(prochaineFois.map((o) => o.id), s.id).toContain(PENSEES.id);
      expect(maintenant.map((o) => o.id), s.id).not.toContain(PENSEES.id);
    }
  });

  it('ouvert hors envie : l\'outil complet, dans le cadre commun, avec l\'objectif et le renvoi vers un autre outil', () => {
    const h = ecran({ outil: PENSEES.id });
    expect(h).toMatch(classe('cadreOutil'));
    const t = texte(h);
    expect(t).toContain('Cochez celles que vous reconnaissez');
    expect(t).toContain(J_AI_TERMINE);
    // Pas d'« Autre chose ? » ni d'échelle hors envie.
    expect(t).not.toContain(AUTRE_CHOSE);
  });

  function monterPensees(envie = false) {
    const fermetures: string[] = [];
    const ouverts: string[] = [];
    const rendu = monter(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      phrase: null,
      situation: null,
      outil: PENSEES.id,
      onOpenOutil: (id: string) => ouverts.push(id),
      onCloseOutil: () => fermetures.push('ferme'),
      onOtherSituation: rien,
      onOpenMotivations: rien,
      onFinEnvie: rien,
      envie,
    });
    const outil = () => elements(rendu()).find((e) => e.type === MesPenseesPieges)!;
    const cadreEl = () => elements(rendu()).find((e) => e.type === CadreOutil)!;
    const retour = () => (cadreEl().props.onRetour as () => void)();
    return { rendu, outil, cadreEl, retour, fermetures, ouverts };
  }

  it('l\'écran de l\'outil est tenu par Mes outils : « ‹ » sur la deuxième pensée ramène à la première, puis au choix, puis sort', () => {
    const m = monterPensees();
    expect(m.outil(), 'l\'outil est monté dans le cadre').toBeDefined();
    expect(m.outil().props.mode).toBe('complet');
    // Personne n'y a encore bougé : l'outil part de son écran de départ.
    expect(m.outil().props.etape).toBeUndefined();
    (m.outil().props.onEtape as (e: EtapePensees) => void)({ nom: 'repondre', rang: 2 });
    expect(m.outil().props.etape).toEqual({ nom: 'repondre', rang: 2 });
    m.retour();
    expect(m.outil().props.etape).toEqual({ nom: 'repondre', rang: 1 });
    expect(m.fermetures).toEqual([]);
    m.retour();
    expect(m.outil().props.etape).toEqual({ nom: 'choisir' });
    expect(m.fermetures).toEqual([]);
    m.retour();
    expect(m.fermetures).toEqual(['ferme']);
  });

  it('« ‹ » sur l\'écran de départ (aucun pas fait) sort de l\'outil', () => {
    const m = monterPensees();
    m.retour();
    expect(m.fermetures).toEqual(['ferme']);
  });

  it('un renvoi d\'une réponse ouvre l\'outil par Mes outils (il s\'empile, comme les gestes des 4D)', () => {
    const m = monterPensees();
    (m.outil().props.onOuvrirOutil as (id: string) => void)('outil-respiration');
    expect(m.ouverts).toEqual(['outil-respiration']);
  });

  it('hors envie, « J\'ai terminé » sans geste ne compte pas : pas d\'exemption, pas de fin signalée', () => {
    expect(EXEMPTES_GESTE).not.toContain(PENSEES.id);
    expect(signaleSaFin(PENSEES, false)).toBe(false);
    const m = monterPensees();
    expect(m.cadreEl().props.finAtteinte).toBe(false);
    const sorties: string[] = [];
    const cadreSeul = monter(CadreOutil, {
      outil: PENSEES,
      favori: false,
      onBasculerFavori: rien,
      onRetour: rien,
      onTerminer: () => sorties.push('compte'),
      onFermer: () => sorties.push('ferme'),
      finAtteinte: false,
      zoneFavoris: null,
      children: createElement('p', null, 'Contenu'),
    });
    boutonNomme(cadreSeul(), J_AI_TERMINE).props.onClick?.();
    expect(sorties).toEqual(['ferme']);
  });
});

// ---------------------------------------------------------------------------------------
// P19/S2 · T2 — « Mes réponses » en pleine envie (décision du 2026-12-19, point 5) : l'outil en lecture,
// qui compte comme fait.
// ---------------------------------------------------------------------------------------

describe('« Mes pensées-pièges » pendant une envie : « Mes réponses », en lecture (P19/S2, T2)', () => {
  const PENSEES = OUTILS.find((o) => o.id === 'outil-pensees-pieges')!;
  const garder = (etat: object) => localStorage.setItem('etp.patient.pensees', JSON.stringify(etat));

  it('en envie : « Mes réponses » et ses cartes, finies sur la réponse, sans champ ni case ni renvoi', () => {
    garder({ cochees: ['juste-une', 'me-ferait-du-bien'], libres: [], reponses: { 'juste-une': 'Je peux attendre un peu.' } });
    const h = ecran({ outil: PENSEES.id, envie: true });
    expect(h).toMatch(classe('cadreOutil'));
    const zone = h.slice(h.search(classe('corpsOutil')), h.search(new RegExp(AUTRE_CHOSE)));
    const t = texte(zone);
    expect(t).toContain('Mes réponses');
    expect(t).toContain('Juste une, ça ne compte pas.');
    expect(t).toContain('Je peux attendre un peu.');
    expect(t.indexOf('Juste une, ça ne compte pas.')).toBeLessThan(t.indexOf('Je peux attendre un peu.'));
    // La pensée cochée sans réponse n'a pas de carte.
    expect(t).not.toContain('Une cigarette me ferait du bien.');
    // Rien à écrire, rien à cocher, aucun renvoi ; l'outil complet (le choix, l'introduction) n'est pas là.
    expect(zone).not.toMatch(/<input\b|<textarea\b|<button\b/);
    expect(t).not.toContain('Cochez celles que vous reconnaissez');
    // Le cadre de l'envie l'entoure.
    expect(texte(h)).toContain(QUESTION_ECHELLE);
  });

  it('en envie, sans réponse : l\'état vide de la lecture, sans carte', () => {
    const t = texte(ecran({ outil: PENSEES.id, envie: true }));
    expect(t).toContain('Mes réponses');
    expect(t).toContain("Aucune réponse n'est encore gardée.");
  });

  it('la lecture signale sa fin à l\'ouverture : « J\'ai terminé » passe plein et compte, sans geste', () => {
    garder({ cochees: ['juste-une'], libres: [], reponses: { 'juste-une': 'Je peux attendre un peu.' } });
    const rendu = monter(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      phrase: null,
      situation: null,
      outil: PENSEES.id,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
      onFinEnvie: rien,
      envie: true,
    });
    const lecture = elements(rendu()).find((e) => e.type === LectureMesReponses)!;
    expect(lecture, 'la lecture est montée').toBeDefined();
    expect(elements(rendu()).some((e) => e.type === MesPenseesPieges)).toBe(false);
    expect(elements(rendu()).find((e) => e.type === CadreOutil)!.props.finAtteinte).toBe(false);
    // L'effet de montage de la lecture appelle `onFin` (le banc n'exécute pas les effets : on le joue).
    (lecture.props.onFin as () => void)();
    expect(elements(rendu()).find((e) => e.type === CadreOutil)!.props.finAtteinte).toBe(true);
    // Fin atteinte : le cadre compte « J'ai terminé » sans geste.
    const sorties: string[] = [];
    const cadreSeul = monter(CadreOutil, {
      outil: PENSEES,
      favori: false,
      onBasculerFavori: rien,
      onRetour: rien,
      onTerminer: () => sorties.push('compte'),
      onFermer: () => sorties.push('ferme'),
      finAtteinte: true,
      zoneFavoris: null,
      children: createElement('p', null, 'Contenu'),
    });
    boutonNomme(cadreSeul(), J_AI_TERMINE).props.onClick?.();
    expect(sorties).toEqual(['compte']);
  });

  // Sans navigateur, les effets ne tournent pas : l'appel de `onFin` au montage se lit dans la source.
  it('`LectureMesReponses` rend l\'outil en mode lecture ; `onFin` est appelé par son effet de montage, une fois', () => {
    const h = renderToStaticMarkup(createElement(LectureMesReponses, { onFin: rien }));
    expect(texte(h)).toContain('Mes réponses');
    expect(sourceSituations).toMatch(/<MesPenseesPieges mode="lecture"/);
    expect(sourceSituations).toMatch(/useEffect\(\(\) => \{\s*finRef\.current\?\.\(\);\s*\}, \[\]\);/);
  });

  it('pendant une envie, l\'outil ouvert depuis une phrase (transverse) s\'ouvre lui aussi en lecture', () => {
    const phrase = PHRASES[0];
    const h = renderToStaticMarkup(
      createElement(PatientSituations, {
        onBack: rien,
        onNavigate: rien,
        phrase: phrase.id,
        situation: null,
        outil: PENSEES.id,
        onOpenOutil: rien,
        onCloseOutil: rien,
        onOtherSituation: rien,
        onOpenMotivations: rien,
        onFinEnvie: rien,
        envie: true,
      }),
    );
    expect(texte(h)).toContain('Mes réponses');
    expect(texte(h)).not.toContain('Cochez celles que vous reconnaissez');
  });
});

describe('les pictos des outils : les images validées (P20/S2, T1)', () => {
  /** Existence d'un fichier sur le disque : `getBuiltinModule`, comme les autres tests de lecture de fichiers voisins. */
  function existe(cheminRelatif: string): boolean {
    const fs = (
      globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
    ).process?.getBuiltinModule?.('node:fs') as { existsSync: (chemin: URL) => boolean };
    return fs.existsSync(new URL(cheminRelatif, import.meta.url));
  }

  it('chacun des outils a son image sur le disque', () => {
    expect(OUTILS).toHaveLength(18);
    for (const o of OUTILS) {
      expect(existe(`../../../public/patient/illustrations/outils/${o.id}.webp`), o.id).toBe(true);
    }
  });

  it('la carte rendue porte ce fichier, aussi pour « Mes raisons » et « Mes pensées-pièges », jamais l\'ancien PNG', () => {
    for (const id of ['outil-vague-4d', 'outil-mes-raisons', 'outil-pensees-pieges']) {
      const outil = OUTILS.find((o) => o.id === id)!;
      const html = renderToStaticMarkup(
        createElement(CarteOutil, {
          outil,
          favori: false,
          onBasculerFavori: rien,
          onDemarrer: rien,
          commentOuvert: false,
          onBasculerComment: rien,
        }),
      );
      expect(html, id).toContain(`src="${import.meta.env.BASE_URL}patient/illustrations/outils/${id}.webp"`);
      expect(html, id).not.toContain('illustrations/tabac/');
    }
  });
});

// ---------------------------------------------------------------------------------------
// P22/S5 — « Envie » lance la respiration sans autre geste ; l'exercice laissé se retrouve.
// ---------------------------------------------------------------------------------------

describe('Respirer pendant une envie part seul, et se retrouve où on l\'a laissé (P22/S5)', () => {
  const RESPIRER = OUTILS.find((o) => o.interactif === 'respiration')!;

  it('par « Envie » : l\'exercice en marche, sans bouton de départ ; depuis Outils : « Démarrer l\'exercice »', () => {
    const envie = texte(ecran({ outil: RESPIRER.id, envie: true }));
    expect(envie).toContain('Inspirez…');
    expect(envie).toContain('2:00');
    expect(envie).toContain('Pause');
    expect(envie).not.toContain('Prêt·e ?');
    expect(envie).not.toContain("Démarrer l'exercice");

    const outils = texte(ecran({ outil: RESPIRER.id }));
    expect(outils).toContain('Prêt·e ?');
    expect(outils).toContain("Démarrer l'exercice");
    expect(outils).not.toContain('Inspirez…');
  });

  /** L'écran réel, monté dans le banc ; `props.outil` change comme la navigation le ferait. */
  function monterRespirer(envie: boolean) {
    const props = {
      onBack: rien,
      onNavigate: rien,
      phrase: null as string | null,
      situation: null,
      outil: RESPIRER.id as string | null,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
      onFinEnvie: rien,
      envie,
    };
    const rendu = monter(PatientSituations, props);
    const respirer = () => elements(rendu()).find((e) => e.type === RespirationGuidee)!.props as unknown as RespirationGuideeProps;
    const pied = () =>
      elements(rendu()).find((e) => e.type === CadreOutil)!.props.pied as { props: { onChanger: (id: string) => void; onDire: () => void } };
    return { props, rendu, respirer, pied };
  }

  it('« Dire ce qui se passe », puis le retour : la séance laissée est rendue à l\'exercice', () => {
    const m = monterRespirer(true);
    expect(m.respirer().reprise ?? null).toBeNull();
    m.respirer().onSeance!({ etat: 'running', restant: 83 });
    m.pied().props.onDire();
    m.props.outil = null;
    expect(elements(m.rendu()).some((e) => e.type === RespirationGuidee)).toBe(false);
    m.props.outil = RESPIRER.id;
    expect(m.respirer().reprise).toEqual({ etat: 'running', restant: 83 });
  });

  it('« Autre chose ? », ou Respirer rouvert par sa carte : l\'exercice repart du début', () => {
    const change = monterRespirer(true);
    change.respirer().onSeance!({ etat: 'running', restant: 83 });
    change.pied().props.onChanger('outil-jouer');
    expect(change.respirer().reprise ?? null).toBeNull();

    const carte = monterRespirer(true);
    carte.respirer().onSeance!({ etat: 'running', restant: 83 });
    carte.props.outil = null;
    carte.props.phrase = 'manque';
    const carteRespirer = elements(carte.rendu()).find((e) => e.type === CarteOutil && (e.props.outil as { id: string }).id === RESPIRER.id)!;
    (carteRespirer.props.onDemarrer as () => void)();
    carte.props.outil = RESPIRER.id;
    expect(carte.respirer().reprise ?? null).toBeNull();
  });

  it('hors envie, rien n\'est suivi ni repris', () => {
    const m = monterRespirer(false);
    expect(m.respirer().departDirect).toBe(false);
    expect(m.respirer().onSeance).toBeUndefined();
    expect(m.respirer().reprise).toBeUndefined();
  });
});
