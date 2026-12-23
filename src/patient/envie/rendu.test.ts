/**
 * Rendus du parcours d'une envie (P7/S11), avec un stockage simulé : ce que montre l'écran en mode
 * envie et hors envie, la fin d'envie, « nommer d'abord » — et ce qui arrive dans le stockage.
 * (Le N1 au navigateur n'a pas pu être joué depuis la copie isolée : voir le bilan de S11.)
 */
import { createElement, isValidElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import AidesEnvie, { FORMES_RAPIDES, FenetreGeste, VOIR_LE_GESTE } from '../situations/AidesEnvie';
import CadreOutil from '../situations/CadreOutil';
import PatientSituations, { ListePhrases } from '../situations/PatientSituations';
import { PHRASES, TITRE_RACINE_OUTILS } from '../situations/phrases';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { CLE_OBJECTIF } from '../objectif/objectif';
import { CLE_PROGRESSION, lireProgression } from '../progression/gestes';
import { AutreChose, EchelleEnvie, REVENIR_EXERCICE, RevenirExercice } from './EcranEnvie';
import FinEnvie from './FinEnvie';
import NoterPensee, { FenetrePensee } from './NoterPensee';
import Regarder from '../regarder/Regarder';
import { lirePensees } from '../pensees/pensees';
import EtapesSubstitut from '../substituts/EtapesSubstitut.tsx';
import { LIGNE_FORME_RAPIDE } from '../substituts/formeRapide';
import { CONSIGNE_NOTER_PENSEE, FERMER, INVITE_NOTER_PENSEE, NOTER_UNE_PENSEE, PENSEE_NOTEE } from '../pensees/textes';
import { avancer, enregistrerGestes, sortirOutil, type EtatFin } from './parcours';
import {
  AUTRE_CHOSE,
  DIRE_CE_QUI_SE_PASSE,
  J_AI_TERMINE,
  MON_PLAN_DE_SECOURS,
  NOMMER_QUESTION,
  NOTER_CETTE_CIGARETTE,
  NOTER_MES_RAISONS,
  PHRASE_ENVIE,
  PHRASE_PENSEES,
  QUESTION_APRES,
  QUESTION_ECHELLE,
  QUESTION_TRAVERSEE,
  REPERE_MAX,
  REPERE_MIN,
  UNE_AUTRE_RAISON,
  VOUS_AVEZ_NOTE,
} from './textes';

// Banc d'essai des gestes (aucun navigateur ici) : tant que `harnais` est nul, les crochets sont ceux de
// React (les rendus en chaîne n'y voient rien) ; sinon l'écran est rejoué comme une fonction, son état
// gardé d'un rendu à l'autre, pour appeler les rappels de l'arbre rendu et relire l'écran d'après. Les
// effets ne tournent pas.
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
    useCallback: <T,>(fn: T, deps: readonly unknown[]) => (harnais ? fn : reel.useCallback(fn as never, deps)),
    useMemo: <T,>(fabrique: () => T, deps: readonly unknown[]) => (harnais ? fabrique() : reel.useMemo(fabrique, deps)),
    useId: () => (harnais ? ':banc:' : reel.useId()),
  };
});

// La fenêtre modale (P21/S2) : le crochet partagé est appelé tel quel ; on garde ses dernières options
// pour jouer Échap comme le crochet le fait (`onClose`), les effets ne tournant pas sur le banc.
const modale = vi.hoisted(() => ({ derniere: null as null | { open: boolean; onClose: () => void } }));
vi.mock('../../components/useModalFocus', async (importOriginal) => {
  const reel = await importOriginal<typeof import('../../components/useModalFocus')>();
  return {
    ...reel,
    useModalFocus: (...args: Parameters<typeof reel.useModalFocus>) => {
      modale.derniere = args[1];
      return reel.useModalFocus(...args);
    },
  };
});

const rien = () => {};

function simulerStockage(entrees: Record<string, unknown> = {}) {
  const m = new Map<string, string>(Object.entries(entrees).map(([k, v]) => [k, JSON.stringify(v)]));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return m;
}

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
    .replace(/&nbsp;| /g, ' ')
    .replace(/\s+/g, ' ');
}

function situations(props: {
  envie?: boolean;
  outil?: string | null;
  situation?: string | null;
  phrase?: string | null;
  onRevenirExercice?: () => void;
}): string {
  return renderToStaticMarkup(
    createElement(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      phrase: props.phrase ?? null,
      onRevenirExercice: props.onRevenirExercice,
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

const DEUX_RAISONS = { [CLE_MOTIVATIONS]: { raisons: ['Pour ma fille', 'Monter l\'escalier'], noteImportance: '', noteConfiance: '' } };

describe('T1 — les sept phrases en mode envie (« Dire ce qui se passe », P16/S7)', () => {
  it('avec deux raisons : la première en tête, le lien vers la suivante, puis les sept phrases — sans curseur', () => {
    simulerStockage(DEUX_RAISONS);
    const html = situations({ envie: true });
    const t = texte(html);
    expect(t).toContain(VOUS_AVEZ_NOTE);
    expect(t).toContain('« Pour ma fille »');
    expect(t).not.toContain('Monter');
    expect(t).toContain(UNE_AUTRE_RAISON);
    expect(t.indexOf(VOUS_AVEZ_NOTE)).toBeLessThan(t.indexOf(TITRE_RACINE_OUTILS));
    for (const p of PHRASES) expect(t, p.phrase).toContain(p.phrase);
    expect(t).not.toContain(NOTER_MES_RAISONS);
    // La mesure « avant » n'est plus un écran à franchir : elle est sur l'exercice (P21/S2 : un seul libellé,
    // `QUESTION_ECHELLE`, qui remplace l'ancien `QUESTION_AVANT`).
    expect(t).not.toContain(QUESTION_ECHELLE);
    expect(t).not.toContain('Votre envie');
    expect(html).not.toContain('type="range"');
  });

  it('rien à trier : ni « Pour vous », ni favoris, ni « Mes motivations », ni question', () => {
    simulerStockage({ ...DEUX_RAISONS, 'etp.patient.favoris': ['outil-vague-4d'] });
    const t = texte(situations({ envie: true }));
    for (const absent of ['Pour vous', 'Mes favoris', 'Mes raisons de changer']) expect(t).not.toContain(absent);
  });

  it('une seule raison : pas de lien « Une autre de mes raisons »', () => {
    simulerStockage({ [CLE_MOTIVATIONS]: { raisons: ['Pour ma fille'] } });
    expect(texte(situations({ envie: true }))).not.toContain(UNE_AUTRE_RAISON);
  });

  it('sans raison notée : pas de bloc, la ligne « Noter mes raisons » en bas', () => {
    simulerStockage();
    const t = texte(situations({ envie: true }));
    expect(t).not.toContain(VOUS_AVEZ_NOTE);
    expect(t).toContain(NOTER_MES_RAISONS);
    expect(t.indexOf(NOTER_MES_RAISONS)).toBeGreaterThan(t.indexOf(TITRE_RACINE_OUTILS));
  });

  it("par l'onglet (hors envie) : ni raison, ni curseur, ni ligne ; l'écran d'avant", () => {
    simulerStockage(DEUX_RAISONS);
    const html = situations({});
    const t = texte(html);
    for (const absent of [VOUS_AVEZ_NOTE, QUESTION_ECHELLE, NOTER_MES_RAISONS, 'Pour ma fille']) expect(t).not.toContain(absent);
    expect(html).not.toContain('type="range"');
    expect(t).toContain(TITRE_RACINE_OUTILS);
  });
});

describe('« Revenir à mon exercice » (P18/S3, T3) : pendant une envie seulement', () => {
  const bouton = (h: string) =>
    h.match(/<button type="button" class="btn btn--ghost"><svg[^>]*aria-hidden="true"[\s\S]*?<\/svg>Revenir à mon exercice<\/button>/g) ?? [];

  it('en mode envie : sur les sept phrases, en tête, et sur l\'écran d\'une phrase, à côté de « Retour »', () => {
    simulerStockage();
    const racine = situations({ envie: true, onRevenirExercice: rien });
    expect(bouton(racine)).toHaveLength(1);
    expect(texte(racine).indexOf(REVENIR_EXERCICE)).toBeLessThan(texte(racine).indexOf(TITRE_RACINE_OUTILS));
    for (const p of PHRASES) {
      const h = situations({ envie: true, phrase: p.id, onRevenirExercice: rien });
      expect(bouton(h), p.id).toHaveLength(1);
      const t = texte(h);
      expect(t.indexOf('Retour'), p.id).toBeLessThan(t.indexOf(REVENIR_EXERCICE));
      expect(t.indexOf(REVENIR_EXERCICE), p.id).toBeLessThan(t.indexOf(p.phrase));
    }
  });

  it('hors envie : absent, même si l\'écran recevait le rappel — racine, chaque phrase, un outil', () => {
    simulerStockage();
    expect(texte(situations({ onRevenirExercice: rien }))).not.toContain(REVENIR_EXERCICE);
    for (const p of PHRASES) expect(texte(situations({ phrase: p.id, onRevenirExercice: rien })), p.id).not.toContain(REVENIR_EXERCICE);
    expect(texte(situations({ outil: 'outil-respiration', onRevenirExercice: rien }))).not.toContain(REVENIR_EXERCICE);
  });

  it('sur l\'exercice lui-même (rien à retrouver : pas de rappel), absent', () => {
    simulerStockage();
    expect(texte(situations({ envie: true, outil: 'outil-respiration' }))).not.toContain(REVENIR_EXERCICE);
    expect(texte(situations({ envie: true }))).not.toContain(REVENIR_EXERCICE);
  });

  it('le toucher appelle le retour (PatientApp remonte jusqu\'à l\'exercice : `navigation.test.ts` vérifie l\'écran atteint)', () => {
    let appels = 0;
    const el = RevenirExercice({ onRevenir: () => (appels += 1) }) as ReactElement<{ onClick: () => void }>;
    expect(isValidElement(el)).toBe(true);
    el.props.onClick();
    expect(appels).toBe(1);
    expect(REVENIR_EXERCICE).toBe('Revenir à mon exercice');
  });
});

describe('T2 — sortie d\'un outil, fin d\'envie, nommer d\'abord', () => {
  it('un outil ouvert : la barre offre le retour et « J\'ai terminé »', () => {
    simulerStockage();
    const t = texte(situations({ outil: 'outil-bouger' }));
    expect(t).toContain('Retour');
    expect(t).toContain(J_AI_TERMINE);
  });

  it('« Surfer sur l\'envie » commence par nommer ; le minuteur partagé vient après', () => {
    simulerStockage();
    const t = texte(situations({ outil: 'outil-surfer' }));
    expect(t).toContain(NOMMER_QUESTION);
    expect(t).toContain('tension');
    expect(t).not.toContain('Démarrer');
  });

  function finHtml(etat: EtatFin, props: Partial<Parameters<typeof FinEnvie>[0]> = {}): string {
    return renderToStaticMarkup(createElement(FinEnvie, { depart: etat, onFini: rien, ...props }));
  }
  function fin(etat: EtatFin, props: Partial<Parameters<typeof FinEnvie>[0]> = {}): string {
    return texte(finHtml(etat, props));
  }
  const depart = sortirOutil({ outilId: 'outil-surfer', termine: true, envie: true, avant: 6 }).etat;

  it('au départ : l\'échelle d\'après (onze cases, sans valeur ni flèche), et la question déjà là', () => {
    const t = fin(depart);
    expect(t).toContain(QUESTION_APRES);
    expect(t).not.toContain('→');
    // L'échelle est facultative : la question n'attend pas qu'on y ait touché.
    expect(t).toContain(QUESTION_TRAVERSEE);
  });

  it('les deux échelles réglées : « 6 → 3 », la phrase unique, puis la question', () => {
    const t = fin(avancer(depart, { type: 'regler', valeur: 3 }).etat);
    expect(t).toContain('6 → 3');
    expect(t).toContain(PHRASE_ENVIE);
    expect(t).toContain(QUESTION_TRAVERSEE);
    expect(t).toContain('Pas cette fois');
  });

  it('une échelle non touchée : ni flèche ni phrase sur l\'envie, la question reste', () => {
    const t = fin(depart);
    expect(t).not.toContain('→');
    expect(t).not.toContain(PHRASE_ENVIE);
    expect(t).toContain(QUESTION_TRAVERSEE);
  });

  it('la phrase sur les pensées est là avec la question, curseurs remplis ou passés (ajout du 2026-12-18)', () => {
    expect(fin(depart)).toContain(PHRASE_PENSEES);
    expect(fin(avancer(depart, { type: 'regler', valeur: 3 }).etat)).toContain(PHRASE_PENSEES);
  });

  it('« Ce que j\'ai remarqué » : même écran après « Oui » et après « Pas cette fois »', () => {
    const apresOui = fin(avancer(depart, { type: 'repondre', reponse: 'oui' }).etat);
    const apresNon = fin(avancer(depart, { type: 'repondre', reponse: 'pas-cette-fois' }).etat);
    for (const t of [apresOui, apresNon]) {
      expect(t).toContain("Ce que j'ai remarqué");
      expect(t).toContain('Garder');
      expect(t).toContain('Pas maintenant');
    }
    expect(apresOui).toContain('Chaque fois, vous vous entraînez');
    expect(apresNon).toContain('compte aussi');
  });

  // -------------------------------------------------------------------------------------------
  // P18/S5 · T1 — la fin d'une envie : onze cases, et après une cigarette
  // -------------------------------------------------------------------------------------------

  it('la fin d\'envie rend onze cases (0 à 10), aucune choisie, aucun curseur ni « Passer »', () => {
    const html = finHtml(depart);
    const cases = [...html.matchAll(/aria-pressed="(true|false)" aria-label="(\d+) sur 10[^"]*"/g)];
    expect(cases.map((c) => Number(c[2]))).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(cases.every((c) => c[1] === 'false')).toBe(true);
    expect(html).not.toContain('type="range"');
    expect(texte(html)).not.toMatch(/\bPasser\b/);
    // La même réglette qu'au début : le composant de l'exercice, deux fois, la fin sous sa propre question.
    expect(html).toContain('echelleCases');
  });

  it('une case touchée est marquée ; la case est celle de l\'état (jamais enregistrée)', () => {
    const html = finHtml(avancer(depart, { type: 'regler', valeur: 3 }).etat);
    expect([...html.matchAll(/aria-pressed="true" aria-label="(\d+) sur 10[^"]*"/g)].map((c) => c[1])).toEqual(['3']);
  });

  const pasCetteFois = avancer(depart, { type: 'repondre', reponse: 'pas-cette-fois' }).etat;
  const apresOui = avancer(depart, { type: 'repondre', reponse: 'oui' }).etat;

  it('après « Pas cette fois » : « Noter cette cigarette » (un bouton), sous la phrase et avant « Ce que j\'ai remarqué »', () => {
    const t = fin(pasCetteFois, { onNoterCigarette: rien });
    expect(t).toContain(NOTER_CETTE_CIGARETTE);
    expect(t.indexOf(NOTER_CETTE_CIGARETTE)).toBeGreaterThan(t.indexOf('compte aussi'));
    expect(t.indexOf(NOTER_CETTE_CIGARETTE)).toBeLessThan(t.indexOf("Ce que j'ai remarqué"));
    // Sans plan de secours fourni (objectif autre que « J'ai arrêté »), le lien n'y est pas.
    expect(t).not.toContain(MON_PLAN_DE_SECOURS);
    // Les deux propositions restent facultatives : « Ce que j'ai remarqué » est toujours là.
    expect(t).toContain('Garder');
  });

  it('après « Oui » : aucune proposition de noter une cigarette, ni de plan de secours', () => {
    const t = fin(apresOui, { onNoterCigarette: rien, onPlanDeSecours: rien });
    expect(t).not.toContain(NOTER_CETTE_CIGARETTE);
    expect(t).not.toContain(MON_PLAN_DE_SECOURS);
    expect(t).not.toMatch(/cigarette/i);
  });

  it('avant la réponse (échelle et question) : aucune proposition', () => {
    const t = fin(depart, { onNoterCigarette: rien, onPlanDeSecours: rien });
    expect(t).not.toContain(NOTER_CETTE_CIGARETTE);
    expect(t).not.toContain(MON_PLAN_DE_SECOURS);
  });

  it('le plan de secours : le lien paraît quand l\'écran le donne (« J\'ai arrêté »), après « Pas cette fois » seulement', () => {
    const t = fin(pasCetteFois, { onNoterCigarette: rien, onPlanDeSecours: rien });
    expect(t).toContain(MON_PLAN_DE_SECOURS);
    expect(t.indexOf(MON_PLAN_DE_SECOURS)).toBeGreaterThan(t.indexOf(NOTER_CETTE_CIGARETTE));
  });

  it('les gestes arrivent dans le stockage, sous la seule clé de la progression', () => {
    const m = simulerStockage();
    expect(enregistrerGestes([])).toEqual({ ok: true });
    expect(m.size).toBe(0);
    enregistrerGestes([{ type: 'outil', outilId: 'outil-bouger', horsEnvie: true }]);
    enregistrerGestes([{ type: 'outil', outilId: 'outil-surfer', horsEnvie: false }, { type: 'envie' }]);
    enregistrerGestes([{ type: 'phrase', texte: 'La prochaine fois, je sors marcher' }]);
    expect([...m.keys()]).toEqual([CLE_PROGRESSION]);
    const prog = lireProgression();
    expect(prog.outils).toEqual({ 'outil-bouger': 1, 'outil-surfer': 1 });
    expect(prog.outilsHorsEnvie).toBe(1);
    expect(prog.enviesTraversees).toBe(1);
    expect(prog.phrases.map((p) => p.texte)).toEqual(['La prochaine fois, je sors marcher']);
  });

  it('stockage indisponible : l\'écriture échoue sans lever, l\'écran continue', () => {
    expect(enregistrerGestes([{ type: 'envie' }])).toEqual({ ok: false, motif: 'stockage' });
  });
});

// ---------------------------------------------------------------------------------------------
// P16/S7 · T2 — l'exercice pendant une envie : l'échelle en haut, « Autre chose ? » en bas
// ---------------------------------------------------------------------------------------------

describe('T2 (P16/S7) — Respirer lancé par « Envie » : l\'échelle et « Autre chose ? » dans la page', () => {
  it('l\'échelle, Respirer puis « Autre chose ? », dans cet ordre, sans voile ni fenêtre devant', () => {
    simulerStockage();
    const html = situations({ envie: true, outil: 'outil-respiration' });
    const t = texte(html);
    expect(t).toContain(QUESTION_ECHELLE);
    expect(t).toContain(AUTRE_CHOSE);
    expect(t).toContain(DIRE_CE_QUI_SE_PASSE);
    // Respirer dans la page : ni voile, ni fenêtre, ni capture du focus — rien ne recouvre l'échelle.
    expect(html).not.toContain('role="dialog"');
    expect(html).not.toContain('aria-modal');
    expect(html).not.toMatch(/class="[^"]*_overlay_/);
    const iEchelle = html.search(/class="[^"]*_echelleBloc_/);
    const iRespirer = html.indexOf('aria-label="Exercice de respiration guidée"');
    const iAutre = html.indexOf(AUTRE_CHOSE);
    expect(iEchelle).toBeGreaterThan(0);
    expect(iEchelle).toBeLessThan(iRespirer);
    expect(iRespirer).toBeLessThan(iAutre);
  });

  it('l\'échelle : onze cases de 0 à 10, aucune choisie à l\'ouverture, pas de « Passer »', () => {
    simulerStockage();
    const html = situations({ envie: true, outil: 'outil-respiration' });
    const cases = [...html.matchAll(/aria-pressed="(true|false)" aria-label="(\d+) sur 10[^"]*"/g)];
    expect(cases.map((c) => Number(c[2]))).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(cases.every((c) => c[1] === 'false')).toBe(true);
    expect(texte(html)).not.toMatch(/\bPasser\b(?! en)/);
  });

  // P21/S2 · T1 — l'échelle dit ce qu'elle mesure : la question neuve, « aucune » et « très forte » aux
  // deux bouts — sur l'exercice comme à la fin de l'envie (« Et maintenant ? »), mêmes repères.
  /** Les repères visibles sous les cases : leur bloc, et ce qu'il dit. */
  const reperes = (html: string) => {
    const m = /<div class="[^"]*_echelleReperes_[^"]*" aria-hidden="true">([\s\S]*?)<\/div>/.exec(html);
    expect(m, 'bloc des repères').toBeTruthy();
    return [...m![1].matchAll(/<span>([^<]*)<\/span>/g)].map((s) => s[1]);
  };

  it('P21/S2 — sur l\'exercice en envie : la question neuve, « aucune » sous le 0, « très forte » sous le 10', () => {
    simulerStockage();
    for (const outil of ['outil-respiration', 'outil-regarder', 'outil-surfer']) {
      const html = situations({ envie: true, outil });
      const t = texte(html);
      expect(t, outil).toContain(QUESTION_ECHELLE);
      expect(t, outil).toContain('Votre envie de fumer, en ce moment ? (facultatif)');
      expect(t, outil).not.toContain('Votre envie, là');
      expect(t, outil).not.toContain('(si vous voulez)');
      // Dans l'ordre : la première case, la dernière, puis les deux mots (gauche, droite).
      expect(reperes(html), outil).toEqual([REPERE_MIN, REPERE_MAX]);
      expect(html.indexOf('aria-label="10 sur 10, très forte"'), outil).toBeLessThan(html.search(/_echelleReperes_/));
      // Le lecteur d'écran entend le repère avec la case, et une seule fois (les mots visibles lui sont cachés).
      expect(html).toContain('aria-label="0 sur 10, aucune"');
      expect(html).toContain('aria-label="10 sur 10, très forte"');
      expect(html).toContain('aria-label="5 sur 10"');
    }
  });

  it('P21/S2 — « (facultatif) » se dessine à part, la question reste une seule phrase', () => {
    simulerStockage();
    const html = situations({ envie: true, outil: 'outil-respiration' });
    expect(html).toMatch(/Votre envie de fumer, en ce moment \?\s*<span class="[^"]*_echelleFacultatif_[^"]*">\(facultatif\)<\/span>/);
  });

  it('P21/S2 — à la fin de l\'envie, sous « Et maintenant ? » : les mêmes repères, l\'ancien libellé nulle part', () => {
    const depart = sortirOutil({ outilId: 'outil-respiration', termine: true, envie: true, avant: 6 }).etat;
    const html = renderToStaticMarkup(createElement(FinEnvie, { depart, onFini: rien }));
    const t = texte(html);
    expect(t).toContain(QUESTION_APRES);
    expect(t).not.toContain(QUESTION_ECHELLE);
    expect(t).not.toContain('Votre envie');
    expect(reperes(html)).toEqual([REPERE_MIN, REPERE_MAX]);
    expect(html).toContain('aria-label="0 sur 10, aucune"');
    expect(html).toContain('aria-label="10 sur 10, très forte"');
  });

  it('« Autre chose ? » : les six autres exercices lancés d\'office (« Mes raisons » compris, P17/S7 ; sans « Occuper les mains », P18/S3), favoris en tête et marqués d\'une étoile', () => {
    simulerStockage({ 'etp.patient.favoris': ['outil-journal', 'outil-jouer'] });
    const html = situations({ envie: true, outil: 'outil-respiration' });
    const bloc = html.slice(html.indexOf(AUTRE_CHOSE));
    const pastilles = [...bloc.matchAll(/<button type="button" class="[^"]*_puceExercice_[^"]*">([^<]+)/g)].map((m) =>
      m[1].replace(/&#x27;/g, "'"),
    );
    expect(pastilles).toHaveLength(6);
    expect(pastilles).not.toContain(OUTILS.find((o) => o.id === 'outil-mains-bouche')!.titre);
    expect(pastilles[0]).toBe('Jouer');
    expect(pastilles[1]).toBe('Mes raisons');
    expect(pastilles).not.toContain('Respirer pour redescendre');
    expect(pastilles).not.toContain("Une semaine d'observation"); // un favori où l'on écrit n'y est jamais
    expect(texte(bloc)).toContain('Jouer , en favori');
  });

  // P19/S2 · T2 — « Mes réponses » (décision du 2026-12-19, point 5) : juste après « Mes raisons », dès
  // qu'une réponse est gardée (`cartes`) ; la liste de base ne bouge pas.
  const pastillesAutreChose = (html: string) =>
    [...html.slice(html.indexOf(AUTRE_CHOSE)).matchAll(/<button type="button" class="[^"]*_puceExercice_[^"]*">([^<]+)/g)].map(
      (m) => m[1].replace(/&#x27;/g, "'"),
    );
  const PENSEES = 'etp.patient.pensees';
  const FAVORIS = { 'etp.patient.favoris': ['outil-journal', 'outil-jouer'] };
  // La liste d'aujourd'hui, mesurée plus haut (favoris en tête, « Mes raisons » ensuite).
  const AUJOURDHUI = ['Jouer', 'Mes raisons', 'Laisser passer la vague — les 4D', 'Bouger 10 minutes', "Surfer sur l'envie", 'Regarder'];

  it('« Mes réponses » — sans réponse gardée : les pastilles d\'aujourd\'hui, même ordre, même nombre', () => {
    simulerStockage(FAVORIS);
    const sans = pastillesAutreChose(situations({ envie: true, outil: 'outil-respiration' }));
    expect(sans).toEqual(AUJOURDHUI);
    expect(sans).not.toContain('Mes réponses');
  });

  it('« Mes réponses » — une pensée cochée sans réponse ne fait pas apparaître la pastille', () => {
    simulerStockage({ ...FAVORIS, [PENSEES]: { cochees: ['juste-une', 'me-ferait-du-bien'], libres: ['Je le mérite'], reponses: {} } });
    expect(pastillesAutreChose(situations({ envie: true, outil: 'outil-respiration' }))).toEqual(AUJOURDHUI);
    // Une réponse gardée pour une pensée décochée ne compte pas non plus (elle n'a pas de carte).
    simulerStockage({ ...FAVORIS, [PENSEES]: { cochees: [], libres: [], reponses: { 'juste-une': 'Je respire.' } } });
    expect(pastillesAutreChose(situations({ envie: true, outil: 'outil-respiration' }))).not.toContain('Mes réponses');
  });

  it('« Mes réponses » — avec une réponse : juste après « Mes raisons », la liste de base intacte autour', () => {
    simulerStockage({ ...FAVORIS, [PENSEES]: { cochees: ['juste-une'], libres: [], reponses: { 'juste-une': 'Je peux attendre un peu.' } } });
    const avec = pastillesAutreChose(situations({ envie: true, outil: 'outil-respiration' }));
    expect(avec).toHaveLength(AUJOURDHUI.length + 1);
    expect(avec.indexOf('Mes réponses')).toBe(avec.indexOf('Mes raisons') + 1);
    expect(avec.filter((t) => t !== 'Mes réponses')).toEqual(AUJOURDHUI);
    // Le titre de l'outil n'est pas la pastille.
    expect(avec).not.toContain('Mes pensées-pièges');
  });

  it('« Mes réponses » — absente quand l\'outil est ouvert', () => {
    simulerStockage({ [PENSEES]: { cochees: ['juste-une'], libres: [], reponses: { 'juste-une': 'Je peux attendre un peu.' } } });
    const html = situations({ envie: true, outil: 'outil-pensees-pieges' });
    expect(texte(html)).toContain(AUTRE_CHOSE);
    expect(pastillesAutreChose(html)).not.toContain('Mes réponses');
    expect(pastillesAutreChose(html)).toContain('Mes raisons');
  });

  it('hors envie : ni échelle ni « Autre chose ? » ; Respirer est dans la page aussi', () => {
    simulerStockage();
    const html = situations({ outil: 'outil-respiration' });
    const t = texte(html);
    expect(t).not.toContain(QUESTION_ECHELLE);
    expect(t).not.toContain(AUTRE_CHOSE);
    expect(html).not.toContain('role="dialog"');
    expect(html).toContain('aria-label="Exercice de respiration guidée"');
  });
});

/** Les éléments d'un arbre rendu, en profondeur — enfants et props qui portent des éléments (`enTete`, `pied`). */
function* elements(noeud: unknown): Generator<ReactElement<Record<string, unknown>>> {
  if (Array.isArray(noeud)) {
    for (const n of noeud) yield* elements(n);
  } else if (isValidElement<Record<string, unknown>>(noeud)) {
    yield noeud;
    for (const valeur of Object.values(noeud.props)) yield* elements(valeur);
  }
}

function trouver<P>(arbre: unknown, type: unknown): P {
  const e = [...elements(arbre)].find((x) => x.type === type);
  expect(e, 'élément introuvable').toBeTruthy();
  return e!.props as P;
}

/**
 * L'écran rejoué comme une fonction (banc d'essai), état gardé entre deux rendus. `outil` change
 * comme le ferait la navigation (« Autre chose ? » remplace l'entrée), l'écran restant monté.
 */
function monterEnvie(
  rappels: {
    onChangerExercice?: (id: string) => void;
    onNoterCigarette?: (moment?: string) => void;
    onOuvrirPlanDeSecours?: () => void;
  } = {},
) {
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
  return (outil: string | null): ReactElement => {
    rang = 0;
    harnais = banc;
    try {
      return PatientSituations({
        onBack: rien,
        onNavigate: rien,
        situation: null,
        outil,
        onOpenSituation: rien,
        onOpenOutil: rien,
        onCloseOutil: rien,
        onOtherSituation: rien,
        onOpenMotivations: rien,
        envie: true,
        onFinEnvie: rien,
        onChangerExercice: rappels.onChangerExercice,
        onNoterCigarette: rappels.onNoterCigarette,
        onOuvrirPlanDeSecours: rappels.onOuvrirPlanDeSecours,
      }) as ReactElement;
    } finally {
      harnais = null;
    }
  };
}

type PropsEchelle = Parameters<typeof EchelleEnvie>[0];
type PropsAutre = Parameters<typeof AutreChose>[0];
type PropsCadre = Parameters<typeof CadreOutil>[0];
type PropsFin = Parameters<typeof FinEnvie>[0];

describe('T2 (P16/S7) — la valeur de l\'échelle arrive à la fin d\'envie, jamais enregistrée', () => {
  it('échelle non touchée : « J\'ai terminé » mène à la fin d\'envie avec un « avant » nul', () => {
    simulerStockage();
    const rendu = monterEnvie();
    expect(trouver<PropsEchelle>(rendu('outil-respiration'), EchelleEnvie).valeur).toBeNull();
    trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
    expect(trouver<PropsFin>(rendu('outil-respiration'), FinEnvie).depart.avant).toBeNull();
  });

  it('échelle à 6 puis « J\'ai terminé » : la fin d\'envie reçoit 6 ; rien de l\'échelle n\'est sur le disque', () => {
    const disque = simulerStockage();
    const rendu = monterEnvie();
    trouver<PropsEchelle>(rendu('outil-respiration'), EchelleEnvie).onChoisir(6);
    expect(trouver<PropsEchelle>(rendu('outil-respiration'), EchelleEnvie).valeur).toBe(6);
    trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
    const fin = trouver<PropsFin>(rendu('outil-respiration'), FinEnvie).depart;
    expect(fin.avant).toBe(6);
    expect(fin.etape).toBe('mesure');
    expect([...disque.keys()]).toEqual([CLE_PROGRESSION]);
    expect(disque.get(CLE_PROGRESSION)).not.toMatch(/"avant"|:6\b/);
  });

  it('changer d\'exercice par « Autre chose ? » garde la valeur, ne compte rien, ne mène pas à la fin d\'envie', () => {
    const disque = simulerStockage();
    const changer = vi.fn();
    const rendu = monterEnvie({ onChangerExercice: changer });
    trouver<PropsEchelle>(rendu('outil-respiration'), EchelleEnvie).onChoisir(6);
    trouver<PropsAutre>(rendu('outil-respiration'), AutreChose).onChanger('outil-bouger');
    expect(changer).toHaveBeenCalledWith('outil-bouger');
    expect(disque.size).toBe(0);
    // La navigation a remplacé l'entrée : le nouvel exercice, l'écran toujours monté.
    const apres = rendu('outil-bouger');
    expect([...elements(apres)].some((e) => e.type === FinEnvie)).toBe(false);
    expect(trouver<PropsEchelle>(apres, EchelleEnvie).valeur).toBe(6);
    trouver<PropsCadre>(apres, CadreOutil).onTerminer();
    expect(trouver<PropsFin>(rendu('outil-bouger'), FinEnvie).depart.avant).toBe(6);
  });

  /** `FinEnvie` rejouée comme une fonction (banc d'essai, état de départ donné) : l'arbre rendu, sans DOM. */
  function arbreFin(props: PropsFin): ReactElement {
    harnais = { useState: (i) => [typeof i === 'function' ? (i as () => unknown)() : i, rien], useRef: (i) => ({ current: i }) };
    try {
      return FinEnvie(props) as ReactElement;
    } finally {
      harnais = null;
    }
  }
  const PAS_CETTE_FOIS_ETAT = avancer(sortirOutil({ outilId: 'outil-respiration', termine: true, envie: true, avant: 6 }).etat, {
    type: 'repondre',
    reponse: 'pas-cette-fois',
  }).etat;
  const objectifArrete = { objectif: 'arrete', choisiLe: '2026-12-01', dateArret: '2026-12-01', journeesSansTabac: [], silences: {} };
  const objectifDiminue = { objectif: 'diminue', choisiLe: '2026-12-01', journeesSansTabac: [], silences: {} };

  it('P18/S5 — la phrase choisie pendant l\'envie arrive à la fin, et « Noter cette cigarette » la passe au carnet', () => {
    simulerStockage({ [CLE_OBJECTIF]: objectifDiminue });
    const noter = vi.fn();
    const rendu = monterEnvie({ onNoterCigarette: noter });
    // « Dire ce qui se passe » : les sept phrases ; on touche « Je stresse, je suis à cran »…
    const stress = PHRASES.find((p) => p.phrase === 'Je stresse, je suis à cran')!;
    trouver<{ onOuvrir: (id: string) => void }>(rendu(null), ListePhrases).onOuvrir(stress.id);
    // … on revient à l'exercice (« Revenir à mon exercice » : l'écran reste monté), puis l'envie se termine.
    trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
    const finProps = trouver<PropsFin>(rendu('outil-respiration'), FinEnvie);
    expect(finProps.momentChoisi).toBe('stress');
    // Après « Pas cette fois », le toucher sur « Noter cette cigarette » appelle le carnet avec ce moment.
    const bouton = [...elements(arbreFin({ ...finProps, depart: PAS_CETTE_FOIS_ETAT }))].find(
      (e) => e.type === 'button' && Array.isArray(e.props.children) && e.props.children.includes(NOTER_CETTE_CIGARETTE),
    );
    expect(bouton, 'bouton « Noter cette cigarette »').toBeTruthy();
    (bouton!.props.onClick as () => void)();
    expect(noter).toHaveBeenCalledTimes(1);
    expect(noter).toHaveBeenCalledWith('stress');
  });

  it('P18/S5 — aucune phrase dite pendant l\'envie : « Noter » ouvre le carnet sans moment', () => {
    simulerStockage({ [CLE_OBJECTIF]: objectifDiminue });
    const noter = vi.fn();
    const rendu = monterEnvie({ onNoterCigarette: noter });
    trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
    const finProps = trouver<PropsFin>(rendu('outil-respiration'), FinEnvie);
    expect(finProps.momentChoisi).toBeUndefined();
    const bouton = [...elements(arbreFin({ ...finProps, depart: PAS_CETTE_FOIS_ETAT }))].find(
      (e) => e.type === 'button' && Array.isArray(e.props.children) && e.props.children.includes(NOTER_CETTE_CIGARETTE),
    );
    (bouton!.props.onClick as () => void)();
    expect(noter).toHaveBeenCalledWith(undefined);
  });

  it('P18/S5 — la dernière phrase touchée dans l\'envie est celle qui compte', () => {
    simulerStockage({ [CLE_OBJECTIF]: objectifDiminue });
    const rendu = monterEnvie();
    const liste = () => trouver<{ onOuvrir: (id: string) => void }>(rendu(null), ListePhrases);
    liste().onOuvrir('ennui');
    liste().onOuvrir('plaisir');
    trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
    expect(trouver<PropsFin>(rendu('outil-respiration'), FinEnvie).momentChoisi).toBe('plaisir');
  });

  it('P18/S5 — « Mon plan de secours » : proposé pour « J\'ai arrêté », absent pour « Je diminue » et sans rappel', () => {
    for (const [objectif, attendu] of [
      [objectifArrete, true],
      [objectifDiminue, false],
    ] as const) {
      simulerStockage({ [CLE_OBJECTIF]: objectif });
      const plan = vi.fn();
      const rendu = monterEnvie({ onNoterCigarette: rien, onOuvrirPlanDeSecours: plan });
      trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
      const finProps = trouver<PropsFin>(rendu('outil-respiration'), FinEnvie);
      expect(finProps.onPlanDeSecours !== undefined, objectif.objectif).toBe(attendu);
      const t = texte(renderToStaticMarkup(createElement(FinEnvie, { ...finProps, depart: PAS_CETTE_FOIS_ETAT })));
      expect(t.includes(MON_PLAN_DE_SECOURS), objectif.objectif).toBe(attendu);
      // Dans les deux cas, noter la cigarette reste proposé.
      expect(t).toContain(NOTER_CETTE_CIGARETTE);
      if (attendu) {
        finProps.onPlanDeSecours!();
        expect(plan).toHaveBeenCalledTimes(1);
      }
    }
    // « J'ai arrêté », mais l'écran n'a nulle part où mener : pas de lien.
    simulerStockage({ [CLE_OBJECTIF]: objectifArrete });
    const sansRappel = monterEnvie();
    trouver<PropsCadre>(sansRappel('outil-respiration'), CadreOutil).onTerminer();
    expect(trouver<PropsFin>(sansRappel('outil-respiration'), FinEnvie).onPlanDeSecours).toBeUndefined();
  });

  it('une case touchée de nouveau se décoche : l\'échelle revient à « pas touchée »', () => {
    const echelle = renderToStaticMarkup(createElement(EchelleEnvie, { valeur: 6, onChoisir: rien }));
    expect(echelle).toContain('aria-pressed="true" aria-label="6 sur 10"');
    expect([...echelle.matchAll(/aria-pressed="true"/g)]).toHaveLength(1);
    // La case choisie rend `null` à son second toucher ; une autre case rend son chiffre.
    const vus: Array<number | null> = [];
    harnais = { useState: (i) => [i, rien], useRef: (i) => ({ current: i }) };
    let arbre: ReactElement;
    try {
      arbre = EchelleEnvie({ valeur: 6, onChoisir: (v) => vus.push(v) }) as ReactElement;
    } finally {
      harnais = null;
    }
    const cases = [...elements(arbre)];
    (cases.find((e) => e.props['aria-label'] === '6 sur 10')?.props.onClick as () => void)();
    (cases.find((e) => e.props['aria-label'] === '3 sur 10')?.props.onClick as () => void)();
    expect(vus).toEqual([null, 3]);
  });
});

// ---------------------------------------------------------------------------------------------
// P21/S2 · T2 — « Noter une pensée-piège » en pleine envie : le bouton, la fenêtre, la ligne
// ---------------------------------------------------------------------------------------------

/** Un composant rejoué comme une fonction (banc d'essai), état gardé : chaque appel rend son arbre. */
function monterComposant<P>(Composant: (props: P) => unknown, props: () => P): () => ReactElement {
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
      return Composant(props()) as ReactElement;
    } finally {
      harnais = null;
    }
  };
}

type PropsNoter = Parameters<typeof NoterPensee>[0];
type PropsFenetre = Parameters<typeof FenetrePensee>[0];
type PropsRegarder = Parameters<typeof Regarder>[0];

/** Texte des enfants d'un élément, en profondeur (chaînes seules). */
function texteDe(noeud: unknown): string {
  if (typeof noeud === 'string' || typeof noeud === 'number') return String(noeud);
  if (Array.isArray(noeud)) return noeud.map(texteDe).join('');
  if (isValidElement<{ children?: unknown }>(noeud)) return texteDe(noeud.props.children);
  return '';
}

/**
 * La fenêtre ouverte, telle que la rend `NoterPensee` à partir des props que l'écran lui donne : on y
 * écrit, puis on agit (« Garder », « Fermer », Échap). Le texte part par les rappels réels de l'écran.
 */
function fenetreDe(noter: PropsNoter) {
  const rendreNoter = monterComposant(NoterPensee, () => noter);
  const el = [...elements(rendreNoter())].find((e) => e.type === FenetrePensee);
  expect(el, 'la fenêtre est rendue').toBeTruthy();
  const rendre = monterComposant(FenetrePensee, () => el!.props as unknown as PropsFenetre);
  const champ = () => [...elements(rendre())].find((e) => e.type === 'textarea')!;
  const bouton = (nom: string) => [...elements(rendre())].find((e) => e.type === 'button' && texteDe(e) === nom)!;
  return {
    arbre: rendre,
    ecrire: (texte: string) => (champ().props.onChange as (e: { target: { value: string } }) => void)({ target: { value: texte } }),
    champ,
    bouton,
    garder: () => {
      const form = [...elements(rendre())].find((e) => e.type === 'form')!;
      (form.props.onSubmit as (e: { preventDefault: () => void }) => void)({ preventDefault: rien });
    },
    fermer: () => (bouton(FERMER).props.onClick as () => void)(),
    echap: () => modale.derniere!.onClose(),
  };
}

describe('P21/S2 — « Noter une pensée-piège » en pleine envie', () => {
  it('le bouton est sous l\'échelle, dans l\'en-tête du cadre — hors de la zone de l\'outil — fermé à l\'ouverture', () => {
    simulerStockage();
    const rendu = monterEnvie();
    const cadre = trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil);
    const enTete = [...elements(cadre.enTete)];
    const iEchelle = enTete.findIndex((e) => e.type === EchelleEnvie);
    const iNoter = enTete.findIndex((e) => e.type === NoterPensee);
    expect(iEchelle).toBeGreaterThanOrEqual(0);
    expect(iNoter).toBeGreaterThan(iEchelle);
    // Ni dans l'outil (`children`), ni dans « Autre chose ? » (`pied`).
    expect([...elements(cadre.children)].some((e) => e.type === NoterPensee)).toBe(false);
    expect([...elements(cadre.pied)].some((e) => e.type === NoterPensee)).toBe(false);
    const noter = enTete[iNoter].props as unknown as PropsNoter;
    expect(noter.notee).toBe(false);
    expect(noter.ouvert).toBe(false);
  });

  it('la fenêtre : dialogue modal titré, la consigne, un champ seul limité à 120, « Garder » · « Fermer »', () => {
    const html = renderToStaticMarkup(createElement(FenetrePensee, { onFermer: rien, onGarder: rien }));
    expect(html).toMatch(/role="dialog" aria-modal="true" aria-labelledby="([^"]+)"/);
    const idTitre = /aria-labelledby="([^"]+)"/.exec(html)![1];
    expect(html).toContain(`<h2 id="${idTitre}"`);
    const t = texte(html);
    expect(t).toContain(NOTER_UNE_PENSEE);
    expect(t).toContain(CONSIGNE_NOTER_PENSEE);
    expect(html.match(/<textarea/g)).toHaveLength(1);
    expect(html).not.toMatch(/<input/);
    expect(html).toContain('maxLength="120"');
    expect(html).toContain(`placeholder="${INVITE_NOTER_PENSEE}"`);
    expect(t).toContain('Garder');
    expect(t).toContain(FERMER);
    // À vide, « Garder » est grisé ; on n'y écrit que la pensée : aucune réponse, aucune liste de pensées.
    expect(html).toMatch(/<button type="submit" class="btn btn--primary" disabled="">Garder<\/button>/);
    expect(t).not.toContain('je peux me répondre');
    expect(t).not.toContain('Juste une, ça ne compte pas.');
    // La fenêtre est modale par le crochet partagé : ouverte, et fermée par Échap sur « Fermer ».
    expect(modale.derniere?.open).toBe(true);
  });

  it('ouvrir, écrire, « Garder » : la pensée est sur le disque, la fenêtre fermée, la ligne remplace le bouton', () => {
    simulerStockage();
    const rendu = monterEnvie();
    const noter = () => trouver<PropsNoter>(rendu('outil-respiration'), NoterPensee);
    noter().onOuvrir();
    expect(noter().ouvert).toBe(true);
    const f = fenetreDe(noter());
    f.ecrire('  Juste une, pour me calmer.  ');
    f.garder();
    expect(lirePensees().libres).toEqual(['Juste une, pour me calmer.']);
    expect(noter().ouvert).toBe(false);
    expect(noter().notee).toBe(true);
    // La ligne, à la place du bouton ; annoncée, et focalisable par le script (pas par Tab).
    const html = renderToStaticMarkup(createElement(NoterPensee, { ...noter() }));
    expect(texte(html)).toContain(PENSEE_NOTEE);
    expect(texte(html)).not.toContain(NOTER_UNE_PENSEE);
    expect(html).toMatch(/<p class="[^"]*_penseeNotee_[^"]*" role="status" tabindex="-1">/);
    expect(html).not.toContain('role="dialog"');
  });

  it('« Fermer », Échap, « Garder » à vide : rien n\'est écrit ; à vide, la fenêtre reste ouverte', () => {
    const disque = simulerStockage();
    const rendu = monterEnvie();
    const noter = () => trouver<PropsNoter>(rendu('outil-respiration'), NoterPensee);

    noter().onOuvrir();
    let f = fenetreDe(noter());
    f.ecrire('   ');
    expect(f.bouton('Garder').props.disabled).toBe(true);
    f.garder();
    expect(noter().ouvert).toBe(true);

    f.ecrire('Je ne vais pas tenir');
    f.fermer();
    expect(noter().ouvert).toBe(false);
    expect(noter().notee).toBe(false);

    noter().onOuvrir();
    f = fenetreDe(noter());
    // Rouverte, la fenêtre repart vide : le brouillon d'avant n'a pas été gardé.
    expect(f.champ().props.value).toBe('');
    f.ecrire('Je ne vais pas tenir');
    f.echap();
    expect(noter().ouvert).toBe(false);
    expect(noter().notee).toBe(false);

    expect(disque.has('etp.patient.pensees')).toBe(false);
    expect(lirePensees().libres).toEqual([]);
  });

  it('écrire dans la fenêtre puis « J\'ai terminé » sans autre geste : la sortie ne compte pas', () => {
    simulerStockage();
    const rendu = monterEnvie();
    const noter = () => trouver<PropsNoter>(rendu('outil-bouger'), NoterPensee);
    noter().onOuvrir();
    const f = fenetreDe(noter());
    f.ecrire('Je le mérite');
    f.garder();
    // Le cadre réel, rejoué avec ce que l'écran lui donne : la fenêtre et le bouton sont dans l'en-tête,
    // hors de la zone qui écoute les gestes ; « J'ai terminé » choisit donc la sortie qui ne compte pas.
    const cadreProps = trouver<PropsCadre>(rendu('outil-bouger'), CadreOutil);
    const termine = vi.fn();
    const ferme = vi.fn();
    const cadre = monterComposant(CadreOutil, () => ({ ...cadreProps, onTerminer: termine, onFermer: ferme }));
    const zone = [...elements(cadre())].find((e) => e.type === 'div' && typeof e.props.onInputCapture === 'function')!;
    expect(zone, 'zone de l\'outil').toBeTruthy();
    expect([...elements(zone)].some((e) => e.type === NoterPensee || e.type === FenetrePensee)).toBe(false);
    expect([...elements(cadre())].some((e) => e.type === NoterPensee)).toBe(true);
    const pastille = [...elements(cadre())].find((e) => e.type === 'button' && texteDe(e).includes(J_AI_TERMINE))!;
    (pastille.props.onClick as () => void)();
    expect(ferme).toHaveBeenCalledTimes(1);
    expect(termine).not.toHaveBeenCalled();
  });

  it('fenêtre ouverte, « Regarder » arrive au bout de sa séquence : la fin attend ; après « Fermer », la fin d\'envie vient', () => {
    simulerStockage();
    const rendu = monterEnvie();
    const noter = () => trouver<PropsNoter>(rendu('outil-regarder'), NoterPensee);
    noter().onOuvrir();
    const f = fenetreDe(noter());
    f.ecrire('Cette envie ne passera pas');
    // Le rappel que « Regarder » appelle à la fin de sa séquence en envie (`CadreSequence`).
    trouver<PropsRegarder>(rendu('outil-regarder'), Regarder).surTermine();
    const pendant = rendu('outil-regarder');
    expect([...elements(pendant)].some((e) => e.type === FinEnvie)).toBe(false);
    expect(trouver<PropsNoter>(pendant, NoterPensee).ouvert).toBe(true);
    f.fermer();
    expect([...elements(rendu('outil-regarder'))].some((e) => e.type === FinEnvie)).toBe(true);
    expect(lirePensees().libres).toEqual([]);
  });

  it('la fin retenue est jouée aussi après « Garder » : la pensée gardée, puis la fin d\'envie', () => {
    simulerStockage();
    const rendu = monterEnvie();
    const noter = () => trouver<PropsNoter>(rendu('outil-regarder'), NoterPensee);
    noter().onOuvrir();
    const f = fenetreDe(noter());
    f.ecrire('Cette envie ne passera pas');
    trouver<PropsRegarder>(rendu('outil-regarder'), Regarder).surTermine();
    expect([...elements(rendu('outil-regarder'))].some((e) => e.type === FinEnvie)).toBe(false);
    f.garder();
    expect(lirePensees().libres).toEqual(['Cette envie ne passera pas']);
    expect([...elements(rendu('outil-regarder'))].some((e) => e.type === FinEnvie)).toBe(true);
  });

  it('sans fenêtre ouverte, la fin de « Regarder » mène à la fin d\'envie comme avant', () => {
    simulerStockage();
    const rendu = monterEnvie();
    trouver<PropsRegarder>(rendu('outil-regarder'), Regarder).surTermine();
    expect([...elements(rendu('outil-regarder'))].some((e) => e.type === FinEnvie)).toBe(true);
  });

  it('la ligne est attachée à l\'exercice : « Dire ce qui se passe » puis retour la retrouve ; une pastille ramène le bouton', () => {
    simulerStockage();
    const rendu = monterEnvie({ onChangerExercice: rien });
    const noter = (outil: string) => trouver<PropsNoter>(rendu(outil), NoterPensee);
    noter('outil-respiration').onOuvrir();
    const f = fenetreDe(noter('outil-respiration'));
    f.ecrire('Une seule, ce soir');
    f.garder();
    expect(noter('outil-respiration').notee).toBe(true);
    // « Dire ce qui se passe » : les sept phrases (l'écran reste monté), puis « Revenir à mon exercice ».
    trouver<PropsAutre>(rendu('outil-respiration'), AutreChose).onDire();
    expect([...elements(rendu(null))].some((e) => e.type === ListePhrases)).toBe(true);
    expect(noter('outil-respiration').notee).toBe(true);
    // Une pastille : un autre exercice, le bouton ; et revenu à Respirer par une pastille, le bouton aussi.
    trouver<PropsAutre>(rendu('outil-respiration'), AutreChose).onChanger('outil-bouger');
    expect(noter('outil-bouger').notee).toBe(false);
    trouver<PropsAutre>(rendu('outil-bouger'), AutreChose).onChanger('outil-respiration');
    expect(noter('outil-respiration').notee).toBe(false);
    // La pensée, elle, reste dans l'outil.
    expect(lirePensees().libres).toEqual(['Une seule, ce soir']);
  });

  it('la fin de l\'envie efface la ligne (l\'écran se remonte pour une nouvelle envie)', () => {
    simulerStockage();
    const rendu = monterEnvie();
    const noter = () => trouver<PropsNoter>(rendu('outil-respiration'), NoterPensee);
    noter().onOuvrir();
    const f = fenetreDe(noter());
    f.ecrire('Juste une');
    f.garder();
    expect(noter().notee).toBe(true);
    trouver<PropsCadre>(rendu('outil-respiration'), CadreOutil).onTerminer();
    // La fin d'envie menée au bout : l'écran (encore monté ici) n'a plus de pensée attachée à Respirer.
    trouver<PropsFin>(rendu('outil-respiration'), FinEnvie).onFini();
    expect(noter().notee).toBe(false);
    expect(noter().ouvert).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------------
// P23/S5 · T1 — la forme rapide, « Voir le geste » et mes plans, en tête de l'exercice
// ---------------------------------------------------------------------------------------------

type PropsAides = Parameters<typeof AidesEnvie>[0];
type PropsGeste = Parameters<typeof FenetreGeste>[0];
const CLE_PLANS = 'etp.tabac.outil-si-alors';
const DEUX_PLANS = ['SI je bois mon café, ALORS je sors marcher.', "SI on m'en propose une, ALORS je dis non merci."];

describe('P23/S5 — « Voir le geste » et mes plans pendant une envie', () => {
  const montage = (outil: string) => {
    const rendu = monterEnvie();
    return { rendu: () => rendu(outil), aides: () => trouver<PropsAides>(rendu(outil), AidesEnvie) };
  };
  const enFin = (arbre: unknown) => [...elements(arbre)].some((e) => e.type === FinEnvie);

  it('dans l\'en-tête du cadre, avant l\'échelle, hors de la zone de l\'outil ; les plans tels que gardés', () => {
    simulerStockage({ [CLE_PLANS]: DEUX_PLANS });
    const { rendu, aides } = montage('outil-respiration');
    const cadre = trouver<PropsCadre>(rendu(), CadreOutil);
    const enTete = [...elements(cadre.enTete)];
    const iAides = enTete.findIndex((e) => e.type === AidesEnvie);
    expect(iAides).toBeGreaterThanOrEqual(0);
    expect(iAides).toBeLessThan(enTete.findIndex((e) => e.type === EchelleEnvie));
    expect([...elements(cadre.children)].some((e) => e.type === AidesEnvie)).toBe(false);
    expect(aides().plans).toEqual(DEUX_PLANS);
    expect(aides().gesteOuvert).toBe(false);
  });

  it('« Mes plans (2) » se déplie et se replie ; les plans se lisent, sans champ ; sans plan, pas de ligne', () => {
    const props: PropsAides = { plans: DEUX_PLANS, gesteOuvert: false, onVoirGeste: rien, onFermerGeste: rien };
    const rendre = monterComposant(AidesEnvie, () => props);
    const ligne = () => [...elements(rendre())].find((e) => e.type === 'button' && texteDe(e) === 'Mes plans (2)')!;
    const lus = () => [...elements(rendre())].filter((e) => e.type === 'li').map(texteDe);
    expect(ligne().props['aria-expanded']).toBe(false);
    expect(lus()).toEqual([]);
    (ligne().props.onClick as () => void)();
    expect(ligne().props['aria-expanded']).toBe(true);
    expect(lus()).toEqual(DEUX_PLANS);
    expect([...elements(rendre())].some((e) => e.type === 'input' || e.type === 'textarea')).toBe(false);
    (ligne().props.onClick as () => void)();
    expect(lus()).toEqual([]);
    const sans = texte(renderToStaticMarkup(createElement(AidesEnvie, { ...props, plans: [] })));
    expect(sans).toContain(LIGNE_FORME_RAPIDE);
    expect(sans).not.toContain('Mes plans');
  });

  it('la fenêtre : dialogue modal titré, les trois formes rapides, puis les étapes de celle qu\'on touche', () => {
    const html = renderToStaticMarkup(createElement(FenetreGeste, { onFermer: rien }));
    const idTitre = /role="dialog" aria-modal="true" aria-labelledby="([^"]+)"/.exec(html)![1];
    expect(html).toContain(`<h2 id="${idTitre}"`);
    expect(texte(html).trim()).toBe(`${VOIR_LE_GESTE} Gomme Pastille Spray buccal ${FERMER}`);
    expect(modale.derniere?.open).toBe(true);
    // Chaque forme nommée par la phrase, et elles seules.
    for (const id of FORMES_RAPIDES) expect(LIGNE_FORME_RAPIDE).toContain(id);

    const rendre = monterComposant(FenetreGeste, () => ({ onFermer: rien }));
    for (const [id, nom] of [['gomme', 'Gomme'], ['pastille', 'Pastille'], ['spray', 'Spray buccal']]) {
      const bouton = () => [...elements(rendre())].find((e) => e.type === 'button' && texteDe(e) === nom)!;
      (bouton().props.onClick as () => void)();
      expect(bouton().props['aria-pressed'], id).toBe(true);
      const etapes = [...elements(rendre())].filter((e) => e.type === EtapesSubstitut);
      expect(etapes.map((e) => e.props.forme), id).toEqual([id]);
    }
  });

  it('ouvrir puis fermer (« Fermer », Échap) : même exercice, même note, même phrase ; rien n\'est compté', () => {
    const disque = simulerStockage();
    const { rendu, aides } = montage('outil-respiration');
    trouver<PropsEchelle>(rendu(), EchelleEnvie).onChoisir(6);
    for (const fermer of ['bouton', 'echap'] as const) {
      aides().onVoirGeste();
      expect(aides().gesteOuvert).toBe(true);
      const ouvertes = aides();
      const fenetre = [...elements(monterComposant(AidesEnvie, () => ouvertes)())].find((e) => e.type === FenetreGeste)!;
      const rendre = monterComposant(FenetreGeste, () => fenetre.props as unknown as PropsGeste);
      const bouton = [...elements(rendre())].find((e) => e.type === 'button' && texteDe(e) === FERMER)!;
      if (fermer === 'bouton') (bouton.props.onClick as () => void)();
      else modale.derniere!.onClose();
      expect(aides().gesteOuvert, fermer).toBe(false);
      expect(trouver<PropsEchelle>(rendu(), EchelleEnvie).valeur, fermer).toBe(6);
      expect(trouver<PropsCadre>(rendu(), CadreOutil).outil.id, fermer).toBe('outil-respiration');
      expect(enFin(rendu()), fermer).toBe(false);
    }
    expect(disque.size).toBe(0);
  });

  it('la pensée notée avant « Voir le geste » reste notée après', () => {
    simulerStockage();
    const { rendu, aides } = montage('outil-respiration');
    const noter = () => trouver<PropsNoter>(rendu(), NoterPensee);
    noter().onOuvrir();
    const f = fenetreDe(noter());
    f.ecrire('Juste une');
    f.garder();
    aides().onVoirGeste();
    aides().onFermerGeste();
    expect(noter().notee).toBe(true);
  });

  it('« Voir le geste » seul, puis « J\'ai terminé » : la sortie ne compte pas', () => {
    simulerStockage({ [CLE_PLANS]: DEUX_PLANS });
    const { rendu, aides } = montage('outil-bouger');
    aides().onVoirGeste();
    aides().onFermerGeste();
    const termine = vi.fn();
    const ferme = vi.fn();
    const cadreProps = trouver<PropsCadre>(rendu(), CadreOutil);
    const cadre = monterComposant(CadreOutil, () => ({ ...cadreProps, onTerminer: termine, onFermer: ferme }));
    // La zone qui écoute les gestes ne contient ni la phrase, ni la fenêtre, ni les plans.
    const zone = [...elements(cadre())].find((e) => e.type === 'div' && typeof e.props.onInputCapture === 'function')!;
    expect([...elements(zone)].some((e) => e.type === AidesEnvie)).toBe(false);
    const pastille = [...elements(cadre())].find((e) => e.type === 'button' && texteDe(e).includes(J_AI_TERMINE))!;
    (pastille.props.onClick as () => void)();
    expect(ferme).toHaveBeenCalledTimes(1);
    expect(termine).not.toHaveBeenCalled();
  });

  it('« Regarder » arrive au bout pendant que la fenêtre est ouverte : la fin attend « Fermer »', () => {
    simulerStockage();
    const { rendu, aides } = montage('outil-regarder');
    aides().onVoirGeste();
    trouver<PropsRegarder>(rendu(), Regarder).surTermine();
    expect(enFin(rendu())).toBe(false);
    expect(aides().gesteOuvert).toBe(true);
    aides().onFermerGeste();
    expect(enFin(rendu())).toBe(true);
  });
});
