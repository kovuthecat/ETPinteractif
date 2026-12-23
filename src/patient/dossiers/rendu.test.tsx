/**
 * Rendus du lecteur de dossiers (plan P11, S12) : la liste dans Comprendre, un écran, une
 * illustration inconnue, la proposition et les questions du quiz avant et après un choix, la fin
 * selon la branche « dossier lu ». Stockage simulé ; le N1 au navigateur est joué par S16 (copie
 * isolée : le navigateur intégré ne montre pas ce code).
 *
 * Le lecteur est éprouvé sur un DOSSIER D'ESSAI défini ici et ajouté au registre : il ne doit rien
 * savoir d'un dossier réel (ni titre, ni nombre d'écrans).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DOSSIERS, type Dossier } from '../../content/tabac/dossiers';
import { SECTIONS_PROTOCOLE } from '../../content/tabac/modulation';
import PatientSubstituts from '../substituts/PatientSubstituts';
import { TITRE_FRISE } from '../objectif/textes';
import { CLE_DOSSIERS } from './etat';
import FinDossier from './FinDossier';
import { ILLUSTRATIONS_FAUX_PAS_ET_RECHUTE } from './illustrations/fauxPasEtRechute';
import { ILLUSTRATIONS, Illustration, illustrationConnue } from './illustrations';
import { IMAGES_DOSSIERS } from './illustrations/images';
import styles from './illustrations/illustrations.module.css';
import { ILLUSTRATIONS_METHODES_ALTERNATIVES } from './illustrations/methodesAlternatives';
import { ILLUSTRATIONS_NICOTINE_ET_FUMEE } from './illustrations/nicotineEtFumee';
import { ILLUSTRATIONS_POURQUOI_SI_DUR } from './illustrations/pourquoiSiDur';
import { ILLUSTRATIONS_PRISE_DE_POIDS } from './illustrations/priseDePoids';
import { ILLUSTRATIONS_RISQUES_ET_BENEFICES } from './illustrations/risquesEtBenefices';
import { ILLUSTRATIONS_VAPOTEUSE } from './illustrations/vapoteuse';
import LecteurDossier from './LecteurDossier';
import type { EtatLecture, ObjectifLecture } from './lecture';
import ListeDossiers from './ListeDossiers';
import QuizDossier from './QuizDossier';
import type { EtatQuiz } from './quiz';
import {
  CHOISIR_A_NOUVEAU,
  COMMENCER,
  FAIRE_LE_QUIZ,
  PLUS_TARD,
  QUESTION_SUIVANTE,
  RETOUR_AUX_DOSSIERS,
  TITRE_PROPOSITION,
  texteFinLu,
  texteFinNonRetenu,
} from './textes';

/** Le dossier d'essai : trois écrans (dont un réservé à « je diminue »), deux liens, deux questions. */
const ESSAI = vi.hoisted(
  (): Dossier => ({
    id: 'essai-lecteur',
    titre: 'Un dossier d’essai',
    vignette: 'vignette-inconnue',
    ecrans: [
      { id: 'e1', titre: 'Premier écran', texte: ['Première phrase.', 'Deuxième phrase.'], illustration: 'dessin-inconnu' },
      { id: 'e2', titre: 'Pour qui diminue', texte: ['Une phrase pour qui diminue.'], pourObjectifs: ['diminue'] },
      { id: 'e3', titre: 'Écran du lien', texte: ['Une phrase.'], lien: { cible: 'securite' } },
      { id: 'e4', titre: 'Dernier écran', texte: ['Une phrase.'], lien: { cible: 'frise', pourObjectifs: ['arrete'] } },
    ],
    quiz: [
      {
        id: 'q1',
        enonce: 'Première question ?',
        choix: [
          { id: 'c1', texte: 'Choix juste.', juste: true, retour: 'Oui : le retour du choix juste.' },
          { id: 'c2', texte: 'Choix pas tout à fait.', juste: false, retour: 'Pas tout à fait : le retour du choix c2.' },
          { id: 'c3', texte: 'Autre choix.', juste: false, retour: 'Pas tout à fait : le retour du choix c3.' },
        ],
      },
      {
        id: 'q2',
        enonce: 'Seconde question ?',
        choix: [
          { id: 'c1', texte: 'Non.', juste: false, retour: 'Pas tout à fait : un retour.' },
          { id: 'c2', texte: 'Oui.', juste: true, retour: 'Oui : un autre retour.' },
        ],
      },
    ],
  }),
);

const SANS_QUIZ = vi.hoisted((): Dossier => ({
  id: 'essai-sans-quiz',
  titre: 'Un dossier sans quiz',
  vignette: 'vignette-inconnue',
  ecrans: [{ id: 'e1', titre: 'Seul écran', texte: ['Une phrase.'] }],
  quiz: [],
}));

vi.mock('../../content/tabac/dossiers', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../content/tabac/dossiers')>();
  const DOSSIERS = [...original.DOSSIERS, ESSAI, SANS_QUIZ];
  return { ...original, DOSSIERS, trouverDossier: (id: string) => DOSSIERS.find((d) => d.id === id) };
});

const rien = () => {};

/** Les dossiers réels du registre, sans les deux dossiers d'essai ajoutés ici. */
const DOSSIERS_REELS = () => DOSSIERS.filter((d) => d !== ESSAI && d !== SANS_QUIZ);

function trouverReel(id: string): Dossier {
  const dossier = DOSSIERS_REELS().find((d) => d.id === id);
  if (dossier === undefined) throw new Error(`dossier absent du registre : ${id}`);
  return dossier;
}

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
    .replace(/&nbsp;| /g, ' ')
    .replace(/\s+/g, ' ');
}

function lecteur(etat: EtatLecture, objectif: ObjectifLecture = null, dossier: Dossier = ESSAI): string {
  return renderToStaticMarkup(
    createElement(LecteurDossier, {
      dossier,
      etat,
      objectif,
      onAller: rien,
      onPrecedent: rien,
      onQuitter: rien,
      onOuvrirLien: rien,
      onOuvrirDossier: rien,
    }),
  );
}

function quiz(etatInitial?: EtatQuiz): string {
  return renderToStaticMarkup(
    createElement(QuizDossier, { titre: ESSAI.titre, quiz: ESSAI.quiz, etatInitial, onRetour: rien, onTermine: rien }),
  );
}

/** Le `<li>` d'un choix (bouton, puis son retour éventuel), repéré par le texte du choix. */
function blocChoix(html: string, texteChoix: string): string {
  const blocs = html.split('<li ').slice(1);
  const bloc = blocs.find((b) => b.includes(`>${texteChoix}</button>`));
  if (bloc === undefined) throw new Error(`choix introuvable : ${texteChoix}`);
  return bloc.slice(0, bloc.indexOf('</li>'));
}

describe('la liste des dossiers dans Comprendre', () => {
  it('une tuile par dossier, dans l’ordre du registre, sans « Lu » ni compteur tant que rien n’est lu', () => {
    simulerStockage();
    const t = texte(renderToStaticMarkup(createElement(ListeDossiers, { onOuvrir: rien, dossiers: [ESSAI, SANS_QUIZ] })));
    expect(t).toContain('Pour comprendre');
    expect(t.indexOf(ESSAI.titre)).toBeLessThan(t.indexOf(SANS_QUIZ.titre));
    expect(t).not.toMatch(/\bLu\b/);
    expect(t).not.toMatch(/\d\s*sur\s*\d/);
  });

  it('un dossier lu porte « Lu » sous son titre, les autres non', () => {
    simulerStockage({ [CLE_DOSSIERS]: { lus: { [ESSAI.id]: '2026-12-12' } } });
    const html = renderToStaticMarkup(createElement(ListeDossiers, { onOuvrir: rien, dossiers: [ESSAI, SANS_QUIZ] }));
    const tuiles = html.split('<li>').slice(1);
    expect(texte(tuiles[0])).toMatch(/\bLu\b/);
    expect(texte(tuiles[1])).not.toMatch(/\bLu\b/);
  });

  it('registre vide : rien, pas même l’intertitre', () => {
    simulerStockage();
    expect(renderToStaticMarkup(createElement(ListeDossiers, { onOuvrir: rien, dossiers: [] }))).toBe('');
  });

  it('le sommaire de Comprendre montre les tuiles sous les trois entrées, avant la question', () => {
    simulerStockage();
    const props = {
      liste: null,
      onOpenListe: rien,
      forme: null,
      onOpenForme: rien,
      onBack: rien,
      onOpenSection: rien,
      onOpenFiche: rien,
    };
    const avec = texte(renderToStaticMarkup(createElement(PatientSubstituts, { ...props, onOpenDossier: rien })));
    expect(avec.indexOf('Situations courantes')).toBeLessThan(avec.indexOf('Pour comprendre'));
    expect(avec).toContain(ESSAI.titre);
    // Les trois entrées ne changent pas.
    for (const entree of ['Les cinq formes', 'Ajuster au quotidien', 'Situations courantes']) expect(avec).toContain(entree);
    // Sans le rappel d'ouverture (rendus isolés d'avant S12) : le sommaire d'avant.
    expect(texte(renderToStaticMarkup(createElement(PatientSubstituts, props)))).not.toContain('Pour comprendre');
  });
});

describe('un écran de dossier', () => {
  it('premier écran : retour vers Comprendre, compteur sur les écrans montrés, titre, une phrase par paragraphe, « Suivant » seul', () => {
    simulerStockage();
    const html = lecteur({ phase: 'ecran', ecran: 0 });
    const t = texte(html);
    expect(t).toContain('Comprendre');
    // Objectif non déclaré : l'écran réservé à « je diminue » n'est pas montré, ni compté.
    expect(t).toContain('1 sur 3');
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>Premier écran<\/h1>/);
    expect(html).toContain('<p>Première phrase.</p><p>Deuxième phrase.</p>');
    expect(t).toContain('Suivant');
    expect(t).not.toContain('Précédent');
  });

  it('écran du milieu : « Précédent » et « Suivant » ; dernier écran : « Terminer »', () => {
    simulerStockage();
    const milieu = texte(lecteur({ phase: 'ecran', ecran: 1 }));
    expect(milieu).toContain('2 sur 3');
    expect(milieu).toContain('Précédent');
    expect(milieu).toContain('Suivant');
    const dernier = texte(lecteur({ phase: 'ecran', ecran: 2 }));
    expect(dernier).toContain('3 sur 3');
    expect(dernier).toContain('Terminer');
    expect(dernier).not.toContain('Suivant');
  });

  it('un écran restreint à un objectif est montré pour lui seul, et compté', () => {
    simulerStockage();
    expect(texte(lecteur({ phase: 'ecran', ecran: 1 }, 'diminue'))).toContain('Pour qui diminue');
    expect(texte(lecteur({ phase: 'ecran', ecran: 1 }, 'diminue'))).toContain('2 sur 4');
    expect(texte(lecteur({ phase: 'ecran', ecran: 1 }, 'prepare'))).not.toContain('Pour qui diminue');
  });

  it('le lien de sécurité : l’accroche de « Les limites », avec son bouclier ; le lien vers la frise selon l’objectif', () => {
    simulerStockage();
    const accroche = SECTIONS_PROTOCOLE.find((s) => s.id === 'limites')!.accroche;
    const securite = lecteur({ phase: 'ecran', ecran: 1 });
    expect(texte(securite)).toContain(texte(accroche));
    expect(securite).toMatch(/<svg viewBox="0 0 20 20" aria-hidden="true">/);
    expect(texte(lecteur({ phase: 'ecran', ecran: 2 }))).not.toContain(TITRE_FRISE);
    expect(texte(lecteur({ phase: 'ecran', ecran: 2 }, 'arrete'))).toContain(TITRE_FRISE);
  });

  it('illustration inconnue : rien n’est rendu à sa place, sans erreur ; l’écran reste lisible', () => {
    simulerStockage();
    expect(illustrationConnue('dessin-inconnu')).toBe(false);
    expect(renderToStaticMarkup(createElement(Illustration, { id: 'dessin-inconnu' }))).toBe('');
    expect(renderToStaticMarkup(createElement(Illustration, { id: undefined }))).toBe('');
    const html = lecteur({ phase: 'ecran', ecran: 0 });
    expect(html).not.toContain('<svg role="img"');
    expect(texte(html)).toContain('Première phrase.');
  });

  it('position hors des écrans montrés (l’objectif a changé) : le dernier écran montré, jamais un écran vide', () => {
    simulerStockage();
    expect(texte(lecteur({ phase: 'ecran', ecran: 9 }))).toContain('Dernier écran');
  });
});

describe('le quiz', () => {
  it('la proposition : facultative, le nombre de questions du dossier, « Commencer » et « Plus tard »', () => {
    simulerStockage();
    const t = texte(lecteur({ phase: 'proposition', ecran: 0 }));
    expect(t).toContain(ESSAI.titre);
    expect(t).toContain(TITRE_PROPOSITION);
    expect(t).toContain('Deux questions sur ce que dit le dossier. Pas de note');
    expect(t).toContain(COMMENCER);
    expect(t).toContain(PLUS_TARD);
  });

  it('une question, avant de répondre : l’énoncé, tous les choix ouverts, aucun retour, pas de suite', () => {
    simulerStockage();
    const html = quiz();
    const t = texte(html);
    expect(t).toContain('Question 1 sur 2');
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>Première question \?<\/h1>/);
    for (const c of ESSAI.quiz[0].choix) expect(t).toContain(c.texte);
    expect(t).not.toContain('Oui :');
    expect(t).not.toContain('Pas tout à fait :');
    expect(html).not.toContain('aria-disabled');
    expect(t).not.toContain(QUESTION_SUIVANTE);
    expect(html).toMatch(/aria-live="polite"><\/div>/);
  });

  it('un choix qui n’est pas le bon : son retour juste sous lui, l’invitation à rechoisir, les autres restent ouverts', () => {
    simulerStockage();
    const html = quiz({ question: 0, ecartes: ['c2'], juste: null });
    const bloc = blocChoix(html, 'Choix pas tout à fait.');
    expect(bloc).toContain('aria-disabled="true"');
    expect(texte(bloc)).toContain('Pas tout à fait : le retour du choix c2.');
    expect(texte(bloc)).toContain(CHOISIR_A_NOUVEAU);
    expect(blocChoix(html, 'Choix juste.')).not.toContain('aria-disabled');
    expect(blocChoix(html, 'Autre choix.')).not.toContain('aria-disabled');
    expect(texte(html)).not.toContain(QUESTION_SUIVANTE);
    // Le retour est annoncé aux lecteurs d'écran.
    expect(html).toMatch(/aria-live="polite">Pas tout à fait : le retour du choix c2\. Vous pouvez choisir une autre réponse\.<\/div>/);
  });

  it('chaque choix touché garde SON retour : deux mauvais, puis le bon', () => {
    simulerStockage();
    const html = quiz({ question: 0, ecartes: ['c3', 'c2'], juste: 'c1' });
    expect(texte(blocChoix(html, 'Autre choix.'))).toContain('Pas tout à fait : le retour du choix c3.');
    expect(texte(blocChoix(html, 'Choix pas tout à fait.'))).toContain('Pas tout à fait : le retour du choix c2.');
    expect(texte(blocChoix(html, 'Choix juste.'))).toContain('Oui : le retour du choix juste.');
    // Une fois le bon choix trouvé, plus d'invitation à rechoisir ; tous les choix sont fermés.
    expect(texte(html)).not.toContain(CHOISIR_A_NOUVEAU);
    expect(html.match(/aria-disabled="true"/g)).toHaveLength(3);
    expect(texte(html)).toContain(QUESTION_SUIVANTE);
  });

  it('le bon choix d’emblée : son retour, les autres grisés sans retour, « Question suivante »', () => {
    simulerStockage();
    const html = quiz({ question: 0, ecartes: [], juste: 'c1' });
    expect(texte(blocChoix(html, 'Choix juste.'))).toContain('Oui : le retour du choix juste.');
    expect(texte(blocChoix(html, 'Autre choix.'))).not.toContain('Pas tout à fait');
    expect(blocChoix(html, 'Autre choix.')).toContain('aria-disabled="true"');
    expect(html).toMatch(/aria-live="polite">Oui : le retour du choix juste\.<\/div>/);
  });

  it('à la dernière question, la suite s’appelle « Terminer »', () => {
    simulerStockage();
    const t = texte(quiz({ question: 1, ecartes: [], juste: 'c2' }));
    expect(t).toContain('Question 2 sur 2');
    expect(t).toContain('Terminer');
    expect(t).not.toContain(QUESTION_SUIVANTE);
  });

  it('aucun mot d’examen, à aucun moment : ni note, ni score, ni « bravo », ni « faux », ni total', () => {
    simulerStockage();
    const etats: Array<EtatQuiz | undefined> = [
      undefined,
      { question: 0, ecartes: ['c2'], juste: null },
      { question: 0, ecartes: ['c2', 'c3'], juste: 'c1' },
      { question: 1, ecartes: ['c1'], juste: 'c2' },
    ];
    for (const etat of etats) {
      const t = texte(quiz(etat));
      expect(t).not.toMatch(/\bbravo\b|\bfaux\b|\bscore\b|\bnote\b|\berreur|réussi|\d\s*\/\s*\d/i);
    }
  });
});

describe('la fin d’un dossier — branche « dossier lu »', () => {
  function fin(dossier: Dossier): string {
    return renderToStaticMarkup(
      createElement(FinDossier, { dossier, onRetour: rien, onRefaire: rien, onOuvrirDossier: rien, dossiers: [ESSAI, SANS_QUIZ] }),
    );
  }

  it('dossier marqué « Lu » : la phrase de la marque, « Retour aux dossiers », « Faire le quiz », les autres dossiers', () => {
    simulerStockage({ [CLE_DOSSIERS]: { lus: { [ESSAI.id]: '2026-12-12' } } });
    const t = texte(fin(ESSAI));
    expect(t).toContain('Fin du dossier');
    expect(t).toContain(texte(texteFinLu(ESSAI.titre)));
    expect(t).toContain(RETOUR_AUX_DOSSIERS);
    // « Lu » ne dit rien du quiz : il n'a pas été fait pendant cette séance (`quizFait.test.tsx`).
    expect(t).toContain(FAIRE_LE_QUIZ);
    expect(t).toContain('Les autres dossiers');
    expect(t).toContain(SANS_QUIZ.titre);
    // Le dossier lu n'est pas proposé parmi « les autres ».
    expect(t.split('Les autres dossiers')[1]).not.toContain(ESSAI.titre);
  });

  it('stockage indisponible (rien n’a été retenu) : la phrase ne prétend pas que le dossier est marqué', () => {
    const t = texte(fin(ESSAI));
    expect(t).toContain(texte(texteFinNonRetenu(ESSAI.titre)));
    expect(t).not.toContain('marqué');
  });

  it('dossier sans quiz : ni « Faire le quiz » ni « Refaire le quiz »', () => {
    simulerStockage();
    expect(texte(fin(SANS_QUIZ))).not.toMatch(/faire le quiz/i);
  });

  it('le lecteur rend la fin à la phase « fin », avec ses deux boutons', () => {
    simulerStockage();
    const t = texte(lecteur({ phase: 'fin', ecran: 0 }));
    expect(t).toContain('Fin du dossier');
    expect(t).toContain(RETOUR_AUX_DOSSIERS);
  });

  it('dossier sourcé : « D’après : … » après les autres dossiers (décision 2026-12-22, n° 18)', () => {
    simulerStockage();
    const t = texte(fin(trouverReel('vapoteuse')));
    expect(t).toContain('D’après : HAS, 2014 · HCSP, 2021 · Tabac Info Service, 2026 · Cochrane, 2026 · SPLF et SFT, 2020');
    expect(t.indexOf('D’après')).toBeGreaterThan(t.indexOf('Les autres dossiers'));
  });

  it('dossier sans entrée dans la table des sources : aucune ligne', () => {
    simulerStockage();
    expect(texte(fin(ESSAI))).not.toContain('D’après');
  });
});

/** Lecture d'un fichier du dépôt (Vitest ne rend pas le texte brut d'une feuille CSS ni d'un .md). */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8');
}

/**
 * Un dessin d'écran se décrit : un SVG `role="img"` + `aria-label`, ou, depuis P20/S4, une `<img>` et son
 * `alt` (le texte de remplacement reprend l'aria-label du dessin qu'elle remplace). Vingt caractères au moins.
 */
const SE_DECRIT = /(?:<svg[^>]* role="img" aria-label|<img[^>]* alt)="[^"]{20,}"/;

describe('les dossiers du registre (P11/S12, T2)', () => {
  it('chaque illustration et chaque vignette citée par un dossier existe dans la table', () => {
    const reels = DOSSIERS_REELS();
    expect(reels.length).toBeGreaterThan(0);
    for (const dossier of reels) {
      expect(illustrationConnue(dossier.vignette), `${dossier.id} : vignette ${dossier.vignette}`).toBe(true);
      for (const ecran of dossier.ecrans) {
        if (ecran.illustration === undefined) continue;
        expect(illustrationConnue(ecran.illustration), `${dossier.id}/${ecran.id} : ${ecran.illustration}`).toBe(true);
      }
    }
  });

  it('chaque dessin d’écran se décrit (role="img" + aria-label) ; la vignette est décorative', () => {
    simulerStockage();
    for (const dossier of DOSSIERS_REELS()) {
      for (const ecran of dossier.ecrans) {
        const html = renderToStaticMarkup(createElement(Illustration, { id: ecran.illustration }));
        expect(html, `${dossier.id}/${ecran.id}`).toMatch(SE_DECRIT);
      }
      expect(renderToStaticMarkup(createElement(Illustration, { id: dossier.vignette, cadre: false }))).toMatch(/<svg[^>]* aria-hidden="true"/);
    }
  });

  it('« Pourquoi c’est si dur » : le premier écran rendu, son dessin, sa première phrase', () => {
    simulerStockage();
    const dossier = trouverReel('pourquoi-si-dur');
    const html = lecteur({ phase: 'ecran', ecran: 0 }, null, dossier);
    const t = texte(html);
    expect(t).toContain('1 sur 7');
    expect(html).toMatch(/<h1[^>]*>Ce n&#x27;est pas une question de volonté<\/h1>/);
    expect(t).toContain("Si c'est difficile, ce n'est pas un manque de volonté : la nicotine crée une vraie dépendance.");
    expect(html).toMatch(/role="img"|<img /);
  });

  it('« Pourquoi c’est si dur » : la première question, avant tout choix', () => {
    simulerStockage();
    const dossier = trouverReel('pourquoi-si-dur');
    const t = texte(
      renderToStaticMarkup(createElement(QuizDossier, { titre: dossier.titre, quiz: dossier.quiz, onRetour: rien, onTermine: rien })),
    );
    expect(t).toContain('Question 1 sur 4');
    expect(t).toContain("Sophie trouve l'arrêt difficile et se dit qu'elle manque de volonté.");
    expect(t).toContain('Il lui suffit de vouloir plus fort.');
    expect(t).not.toContain('Pas tout à fait');
    expect(t).not.toContain('Oui :');
  });

  it('chaque texte du dossier 1 est recopié mot pour mot du doc d’autorité (titres, phrases, quiz)', () => {
    const doc = lireFichier('../../../docs/patient/L4-apprendre.md').replace(/\s+/g, ' ');
    const dossier = trouverReel('pourquoi-si-dur');
    dossier.ecrans.forEach((ecran, i) => {
      expect(doc, `titre ${ecran.id}`).toContain(`**A${i + 1} — ${ecran.titre}**`);
      for (const phrase of ecran.texte) expect(doc, `${ecran.id}`).toContain(`« ${phrase} »`);
    });
    for (const question of dossier.quiz) {
      expect(doc, question.id).toContain(`« ${question.enonce} »`);
      for (const choix of question.choix) {
        expect(doc, `${question.id}/${choix.id}`).toContain(`« ${choix.texte} » → « ${choix.retour} »`);
      }
      // Un seul choix juste, et ce n'est jamais le premier à l'écran partout.
      expect(question.choix.filter((c) => c.juste)).toHaveLength(1);
    }
    expect(new Set(dossier.quiz.map((q) => q.choix.findIndex((c) => c.juste))).size).toBeGreaterThan(1);
  });
});

/**
 * Chaque texte d'un dossier se trouve tel quel dans le doc d'autorité : titre d'écran sous la forme
 * `**<ID> — <titre>**` (l'identifiant de l'écran est celui du doc, ou s'en déduit par `repere`),
 * chaque phrase entre guillemets, chaque énoncé, chaque choix suivi de son retour.
 */
function verifierRecopie(
  dossier: Dossier,
  cheminDoc = '../../../docs/patient/L4-apprendre.md',
  repere: (idEcran: string) => string = (id) => id.toUpperCase(),
) {
  const doc = lireFichier(cheminDoc).replace(/\s+/g, ' ');
  for (const ecran of dossier.ecrans) {
    expect(doc, `titre ${ecran.id}`).toContain(`**${repere(ecran.id)} — ${ecran.titre}**`);
    for (const phrase of ecran.texte) expect(doc, `${ecran.id}`).toContain(`« ${phrase} »`);
  }
  for (const question of dossier.quiz) {
    expect(doc, question.id).toContain(`« ${question.enonce} »`);
    for (const choix of question.choix) {
      expect(doc, `${question.id}/${choix.id}`).toContain(`« ${choix.texte} » → « ${choix.retour} »`);
    }
    expect(question.choix.filter((c) => c.juste)).toHaveLength(1);
  }
  // La bonne réponse n'est pas toujours à la même place à l'écran.
  expect(new Set(dossier.quiz.map((q) => q.choix.findIndex((c) => c.juste))).size).toBeGreaterThan(1);
}

/** Le dessin d'un écran, rendu seul. */
const dessin = (id: string | undefined) => renderToStaticMarkup(createElement(Illustration, { id }));

describe('les images des écrans de dossier (P20/S4, T1)', () => {
  const entrees = Object.entries(IMAGES_DOSSIERS);

  it('32 identifiants sont servis par 26 images', () => {
    expect(entrees).toHaveLength(32);
    expect(new Set(entrees.map(([, image]) => image.fichier)).size).toBe(26);
  });

  it('chaque entrée rend son fichier sous patient/illustrations/dossiers/, et le fichier existe sur le disque', () => {
    const fs = (
      globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
    ).process?.getBuiltinModule?.('node:fs') as { existsSync: (chemin: URL) => boolean };
    for (const [id, image] of entrees) {
      expect(dessin(id), id).toContain(`patient/illustrations/dossiers/${image.fichier}.webp`);
      expect(
        fs.existsSync(new URL(`../../../public/patient/illustrations/dossiers/${image.fichier}.webp`, import.meta.url)),
        `${id} : ${image.fichier}.webp`,
      ).toBe(true);
    }
  });

  it('aucun de ces 32 identifiants ne figure encore dans une table de dessins vectoriels (P20/S6)', () => {
    const tables = {
      fauxPasEtRechute: ILLUSTRATIONS_FAUX_PAS_ET_RECHUTE,
      methodesAlternatives: ILLUSTRATIONS_METHODES_ALTERNATIVES,
      nicotineEtFumee: ILLUSTRATIONS_NICOTINE_ET_FUMEE,
      pourquoiSiDur: ILLUSTRATIONS_POURQUOI_SI_DUR,
      priseDePoids: ILLUSTRATIONS_PRISE_DE_POIDS,
      risquesEtBenefices: ILLUSTRATIONS_RISQUES_ET_BENEFICES,
      vapoteuse: ILLUSTRATIONS_VAPOTEUSE,
    };
    for (const [nom, table] of Object.entries(tables)) {
      expect(Object.keys(table).filter((id) => id in IMAGES_DOSSIERS), nom).toEqual([]);
    }
  });

  it('ces 32 identifiants rendent une <img> décrite (alt de 20 caractères ou plus) ; tous les autres, un <svg>', () => {
    const images = new Set(entrees.map(([id]) => id));
    for (const id of Object.keys(ILLUSTRATIONS)) {
      const html = dessin(id);
      if (images.has(id)) {
        expect(html, id).toMatch(/<img[^>]* alt="[^"]{20,}"/);
        expect(html, id).not.toContain('<svg');
      } else {
        expect(html, id).toContain('<svg');
        expect(html, id).not.toContain('<img');
      }
    }
  });

  it('les écrans réels servis par une image la montrent : aucun écran réel n’est rendu sans image ni dessin', () => {
    for (const dossier of DOSSIERS_REELS()) {
      for (const ecran of dossier.ecrans) {
        const html = dessin(ecran.illustration);
        expect(html, `${dossier.id}/${ecran.id}`).toMatch(/<img |<svg /);
        expect(html.includes('<img '), `${dossier.id}/${ecran.id}`).toBe(
          ecran.illustration !== undefined && ecran.illustration in IMAGES_DOSSIERS,
        );
      }
    }
  });

  it('« 39 89 » est dans le texte rendu de fpr-f7, pdp-p8 et alt-m7, et d’aucune autre image', () => {
    for (const id of ['fpr-f7', 'pdp-p8', 'alt-m7']) expect(texte(dessin(id)), id).toContain('39 89');
    for (const [id, image] of entrees) {
      if (['fpr-f7', 'pdp-p8', 'alt-m7'].includes(id)) continue;
      expect(image.numero, id).toBeUndefined();
      expect(texte(dessin(id)), id).not.toMatch(/\d/);
    }
  });
});

describe('le dossier 2, « Nicotine et fumée » (P11/S13, T1)', () => {
  it('vient après le dossier 1 dans le registre', () => {
    expect(DOSSIERS_REELS().map((d) => d.id).slice(0, 2)).toEqual(['pourquoi-si-dur', 'nicotine-et-fumee']);
  });

  it('chaque texte est recopié mot pour mot du doc d’autorité (titres, phrases, quiz)', () => {
    const dossier = trouverReel('nicotine-et-fumee');
    expect(dossier.ecrans.map((e) => e.id)).toEqual(['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8']);
    expect(dossier.quiz).toHaveLength(4);
    verifierRecopie(dossier);
  });

  it('chaque écran a son dessin, et chaque dessin est dans la table', () => {
    const dossier = trouverReel('nicotine-et-fumee');
    expect(illustrationConnue(dossier.vignette)).toBe(true);
    for (const ecran of dossier.ecrans) {
      expect(ecran.illustration, ecran.id).toBeDefined();
      expect(illustrationConnue(ecran.illustration!), ecran.id).toBe(true);
    }
  });

  it('B6, l’écran des récepteurs : la phrase tranchée (à-coups contre continu), et un dessin qui n’en dit pas plus', () => {
    const b6 = trouverReel('nicotine-et-fumee').ecrans.find((e) => e.id === 'b6')!;
    // La variante B6-b (G1 n° 1) : ni récepteurs, ni saturation, ni mécanisme à l'écran.
    expect(b6.texte.join(' ')).not.toMatch(/récepteur|satur|désensibil|repos|répar/i);
    const html = dessin(b6.illustration);
    expect(texte(html)).not.toMatch(/récepteur|satur|serrure/i);
    expect(html).not.toMatch(/aria-label="[^"]*(?:récepteur|satur|serrure)/i);
    // Cinq flammes sur la cigarette (une par creux du dessin au trait d'encre, P20/S5 ; quatre avant),
    // deux sous le patch : plus rares, jamais absentes.
    expect(html.match(/d="M0 -18 C5 -12/g)).toHaveLength(7);
  });

  it('tous dossiers confondus, un seul écran porte le lien de sécurité : B7, « Associer deux formes »', () => {
    const porteurs = DOSSIERS_REELS().flatMap((d) =>
      d.ecrans.filter((e) => e.lien?.cible === 'securite').map((e) => [d.id, e.id, e.titre]),
    );
    expect(porteurs).toEqual([['nicotine-et-fumee', 'b7', 'Associer deux formes']]);
  });

  it('le lien de sécurité part de B7, et de lui seul', () => {
    const dossier = trouverReel('nicotine-et-fumee');
    expect(dossier.ecrans.filter((e) => e.lien !== undefined).map((e) => [e.id, e.lien!.cible])).toEqual([['b7', 'securite']]);
    simulerStockage();
    const accroche = SECTIONS_PROTOCOLE.find((s) => s.id === 'limites')!.accroche;
    expect(texte(lecteur({ phase: 'ecran', ecran: 6 }, null, dossier))).toContain(texte(accroche));
  });

  it('le premier écran et la première question rendus', () => {
    simulerStockage();
    const dossier = trouverReel('nicotine-et-fumee');
    const t = texte(lecteur({ phase: 'ecran', ecran: 0 }, null, dossier));
    expect(t).toContain('1 sur 8');
    expect(t).toContain('La nicotine rend dépendant.');
    const q = texte(
      renderToStaticMarkup(createElement(QuizDossier, { titre: dossier.titre, quiz: dossier.quiz, onRetour: rien, onTermine: rien })),
    );
    expect(q).toContain('Question 1 sur 4');
    expect(q).toContain("Dans une cigarette, qu'est-ce qui rend surtout malade ?");
  });

  it('aucun dessin du dossier ne montre la nicotine inoffensive (ni coche, ni bouclier)', () => {
    for (const ecran of trouverReel('nicotine-et-fumee').ecrans) {
      expect(dessin(ecran.illustration), ecran.id).not.toMatch(/coche|bouclier|sans danger|inoffensi/i);
    }
  });
});

describe('le dossier 3, « Ce que l’arrêt répare » (P11/S13, T2)', () => {
  it('l’ordre du registre est celui des dossiers : 1, 2, 3', () => {
    expect(DOSSIERS_REELS().map((d) => d.id).slice(0, 3)).toEqual(['pourquoi-si-dur', 'nicotine-et-fumee', 'ce-que-l-arret-repare']);
    expect(trouverReel('ce-que-l-arret-repare').titre).toBe("Ce que l'arrêt répare");
  });

  it('chaque texte est recopié mot pour mot du doc d’autorité (titres, phrases, quiz)', () => {
    verifierRecopie(trouverReel('ce-que-l-arret-repare'));
  });

  it('D2 (en attente au doc) et D6 (phrase refusée par le contrôle) ne sont pas codés ; ni la question 3.3', () => {
    const dossier = trouverReel('ce-que-l-arret-repare');
    expect(dossier.ecrans.map((e) => e.id)).toEqual(['d1', 'd3', 'd4', 'd5', 'd7']);
    expect(dossier.quiz.map((q) => q.id)).toEqual(['q1', 'q2', 'q4']);
    const tout = JSON.stringify(dossier);
    expect(tout).not.toMatch(/jusqu'à la moitié|une sur deux|Sur 100 personnes|Marc fume/);
  });

  it('aucun bénéfice de santé attribué à la diminution, aucun chiffre de risque', () => {
    // Le seul nombre du dossier est le 39 89 (Tabac Info Service), qui n'est pas un chiffre de santé.
    const d = trouverReel('ce-que-l-arret-repare');
    const affiches = [
      d.titre,
      ...d.ecrans.flatMap((e) => [e.titre, ...e.texte]),
      ...d.quiz.flatMap((q) => [q.enonce, ...q.choix.flatMap((c) => [c.texte, c.retour])]),
    ];
    const tout = affiches.join(' | ').replaceAll('39 89', '');
    expect(tout).not.toMatch(/\d/);
    expect(tout).not.toMatch(/\b(?:dimin|rédui|réduc)\w*\b[^."]*(?:risque|santé|cœur|poumon)/i);
  });

  it('D5 renvoie à la frise pour « j’ai arrêté » seulement, sans recopier un jalon', () => {
    simulerStockage();
    const dossier = trouverReel('ce-que-l-arret-repare');
    const d5 = dossier.ecrans.findIndex((e) => e.id === 'd5');
    expect(dossier.ecrans[d5].lien).toEqual({ cible: 'frise', pourObjectifs: ['arrete'] });
    expect(texte(lecteur({ phase: 'ecran', ecran: d5 }, 'arrete', dossier))).toContain(TITRE_FRISE);
    for (const objectif of ['prepare', 'diminue', null] as const) {
      expect(texte(lecteur({ phase: 'ecran', ecran: d5 }, objectif, dossier))).not.toContain(TITRE_FRISE);
    }
    // Aucune échéance de la frise (« 24 h », « 5 ans »…) n'est écrite dans le dossier.
    expect(JSON.stringify(dossier)).not.toMatch(/\d+\s*(?:h|heures?|jours?|mois|ans?)\b/);
  });

  it('chaque dessin est dans la table ; D7 reprend le chemin à deux rampes de A7', () => {
    const dossier = trouverReel('ce-que-l-arret-repare');
    expect(illustrationConnue(dossier.vignette)).toBe(true);
    for (const ecran of dossier.ecrans) expect(illustrationConnue(ecran.illustration!), ecran.id).toBe(true);
    const a7 = trouverReel('pourquoi-si-dur').ecrans.find((e) => e.id === 'a7')!;
    expect(dossier.ecrans.find((e) => e.id === 'd7')!.illustration).toBe(a7.illustration);
  });

  it('aucun dessin alarmant : ni rouge d’alerte, ni organe malade, ni tête de mort', () => {
    const source = lireFichier('./illustrations/risquesEtBenefices.tsx');
    // Le rouge des globules (dossier 2) n'est pas employé ici ; le cœur est d'un corail doux.
    expect(source).not.toMatch(/styles\.cRouge\b/);
    for (const ecran of trouverReel('ce-que-l-arret-repare').ecrans) {
      expect(dessin(ecran.illustration), ecran.id).not.toMatch(/malade|tête de mort|danger|alerte/i);
    }
  });

  it('le premier écran et la première question rendus', () => {
    simulerStockage();
    const dossier = trouverReel('ce-que-l-arret-repare');
    const t = texte(lecteur({ phase: 'ecran', ecran: 0 }, null, dossier));
    expect(t).toContain('1 sur 5');
    expect(t).toContain('Arrêter fait baisser ces risques.');
    const p = texte(lecteur({ phase: 'proposition', ecran: 0 }, null, dossier));
    expect(p).toContain('Trois questions sur ce que dit le dossier.');
  });
});

describe('le dossier 4, « Un écart, et après ? » (P11/S14, T1)', () => {
  // Ceinture refixée par P12/S16 : le registre ne compte plus quatre dossiers, mais les quatre premiers
  // restent les mêmes, dans le même ordre (la suite du registre est gardée par le bloc du dossier 5).
  it('les quatre premiers dossiers du registre, dans l’ordre, aux identifiants uniques et aux illustrations connues', () => {
    const reels = DOSSIERS_REELS();
    expect(reels.map((d) => d.id).slice(0, 4)).toEqual(['pourquoi-si-dur', 'nicotine-et-fumee', 'ce-que-l-arret-repare', 'faux-pas-et-rechute']);
    expect(new Set(reels.map((d) => d.id)).size).toBe(reels.length);
    expect(reels[3].titre).toBe('Un écart, et après ?');
    for (const dossier of reels) {
      expect(illustrationConnue(dossier.vignette), `${dossier.id} : vignette`).toBe(true);
      for (const ecran of dossier.ecrans) {
        expect(ecran.illustration, `${dossier.id}/${ecran.id}`).toBeDefined();
        expect(illustrationConnue(ecran.illustration!), `${dossier.id}/${ecran.id}`).toBe(true);
      }
    }
  });

  it('chaque texte est recopié mot pour mot du doc d’autorité (titres, phrases, quiz)', () => {
    const dossier = trouverReel('faux-pas-et-rechute');
    expect(dossier.ecrans.map((e) => e.id)).toEqual(['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7']);
    expect(dossier.quiz.map((q) => q.id)).toEqual(['q1', 'q2', 'q3', 'q4']);
    verifierRecopie(dossier);
  });

  it('F0 n’est montré qu’à « je diminue », avant F1 ; ni pour les autres objectifs, ni sans objectif déclaré', () => {
    simulerStockage();
    const dossier = trouverReel('faux-pas-et-rechute');
    expect(dossier.ecrans.filter((e) => e.pourObjectifs !== undefined).map((e) => [e.id, e.pourObjectifs])).toEqual([['f0', ['diminue']]]);
    const diminue = lecteur({ phase: 'ecran', ecran: 0 }, 'diminue', dossier);
    expect(texte(diminue)).toContain('1 sur 8');
    expect(diminue).toMatch(/<h1[^>]*>Si vous diminuez<\/h1>/);
    expect(texte(diminue)).toContain("Si vous diminuez, une cigarette n'est pas un écart : c'est le chemin que vous avez choisi pour l'instant.");
    for (const objectif of ['prepare', 'arrete', null] as const) {
      const premier = lecteur({ phase: 'ecran', ecran: 0 }, objectif, dossier);
      expect(texte(premier), String(objectif)).toContain('1 sur 7');
      expect(premier, String(objectif)).toMatch(/<h1[^>]*>C&#x27;est fréquent<\/h1>/);
      expect(texte(premier), String(objectif)).not.toContain('Si vous diminuez');
    }
  });

  it('le dossier ne lit rien de la personne : son contenu n’importe que ses types', () => {
    const source = lireFichier('../../content/tabac/dossiers/faux-pas-et-rechute.ts');
    expect([...source.matchAll(/^import .* from '([^']+)';/gm)].map((m) => m[1])).toEqual(['./types']);
  });

  it('le discours de L3 et de la fiche sur l’écart : pas d’étiquette sur la personne, ni « retour à zéro », ni nombre de tentatives', () => {
    const d = trouverReel('faux-pas-et-rechute');
    const affiches = [
      d.titre,
      ...d.ecrans.flatMap((e) => [e.titre, ...e.texte]),
      ...d.quiz.flatMap((q) => [q.enonce, ...q.choix.flatMap((c) => [c.texte, c.retour])]),
    ].join(' | ');
    expect(affiches).not.toMatch(/craqu|rechut|échoué|votre échec|retour à zéro|tout gâché|bravo|ce n['’]est pas votre faute/i);
    // Les deux phrases de la fiche et de `ECART_SUITE` que F2 et F4 reprennent, mot pour mot.
    expect(affiches).toContain("Un écart n'efface pas le chemin fait");
    expect(affiches).toContain('Fumer sous substitut signale le plus souvent un manque, pas une faute.');
    // Le seul nombre du dossier est le 39 89 et la durée d'une situation de quiz (« trois semaines » est écrit en lettres).
    expect(affiches.replaceAll('39 89', '')).not.toMatch(/\d/);
  });

  it('F7 écrit le numéro du texte ; aucun autre dessin du dossier ne porte un chiffre', () => {
    simulerStockage();
    for (const ecran of trouverReel('faux-pas-et-rechute').ecrans) {
      const t = texte(dessin(ecran.illustration));
      if (ecran.id === 'f7') expect(t).toContain('39 89');
      else expect(t, ecran.id).not.toMatch(/\d/);
    }
  });

  it('aucun dessin où quelque chose retombe : ni compteur, ni barre qui se vide, ni jauge, ni flèche qui redescend', () => {
    const source = lireFichier('./illustrations/fauxPasEtRechute.tsx');
    const css = lireFichier('./illustrations/illustrations.module.css').replace(/\r\n/g, '\n');
    // Le code des dessins : pas de jauge ni de compteur ; le rouge d'alerte (cRouge) n'y est pas employé.
    expect(source.replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(/styles\.cRouge\b|jauge|compteur|psdA3Jauge/i);
    for (const ecran of trouverReel('faux-pas-et-rechute').ecrans) {
      expect(dessin(ecran.illustration), ecran.id).not.toMatch(/zéro|compteur|jauge|se vide|redescend|retombe/i);
    }
    // Ce qui apparaît ou se déplace finit à son état de base et y reste : aucune image clé du dossier
    // ne fait repasser une opacité de 1 à 0 en fin de cycle, sauf la flamme d'envie qui se calme (reste > 0).
    const blocs = css.split('@keyframes ').slice(1).filter((b) => b.startsWith('fpr')).map((b) => b.split('\n\n')[0]);
    // Seuil recalculé sur les dessins restants (P20/S6) : 16 blocs `fpr*` avant le retrait des dessins
    // remplacés par une image (F0, F3, F4, F5, F7), 9 après (six apparitions, trois galets).
    expect(blocs.length).toBeGreaterThanOrEqual(9);
    for (const bloc of blocs) {
      const fin = /100%\s*\{([^}]*)\}/.exec(bloc)?.[1] ?? '';
      expect(fin, bloc.slice(0, 20)).not.toMatch(/opacity:\s*0\b/);
    }
  });

  it('F4 : la flamme d’envie se calme sans disparaître (le patch diminue l’envie, il ne la supprime pas)', () => {
    const f4 = trouverReel('faux-pas-et-rechute').ecrans.find((e) => e.id === 'f4')!;
    // L'écran f4 est servi par une image depuis P20/S4 ; son dessin vectoriel est retiré (P20/S6). La
    // règle se lit sur le texte de remplacement de l'image : la flamme se calme, elle ne disparaît pas.
    const { alt } = IMAGES_DOSSIERS[f4.illustration!];
    expect(alt).toMatch(/flamme d'envie se calme/);
    expect(alt).not.toMatch(/disparaît|s'éteint|éteinte/);
  });

  it('le premier écran et la première question rendus', () => {
    simulerStockage();
    const dossier = trouverReel('faux-pas-et-rechute');
    const t = texte(lecteur({ phase: 'ecran', ecran: 0 }, null, dossier));
    expect(t).toContain('1 sur 7');
    expect(t).toContain('La plupart des personnes qui arrêtent fument au moins une fois pendant leur tentative.');
    expect(texte(lecteur({ phase: 'proposition', ecran: 0 }, null, dossier))).toContain('Quatre questions sur ce que dit le dossier.');
    const q = texte(
      renderToStaticMarkup(createElement(QuizDossier, { titre: dossier.titre, quiz: dossier.quiz, onRetour: rien, onTermine: rien })),
    );
    expect(q).toContain('Question 1 sur 4');
    expect(q).toContain('Karim a arrêté il y a trois semaines.');
    expect(q).not.toContain('Oui :');
  });
});

describe('le dossier 5, « Et le poids ? » (P12/S16, T2)', () => {
  const DOC_SUITE = '../../../docs/patient/L4-apprendre-suite.md';
  /** Écran `p<n>` du code → repère `A<n>` du doc (identifiants du doc, §A). */
  const repereA = (id: string) => id.replace(/^p/, 'A');
  const poids = () => trouverReel('prise-de-poids');

  it('vient après les quatre premiers, à la cinquième place du registre (décision n° 2 a)', () => {
    // Ceinture refixée par P12/S17 : les cinq premiers, dans l'ordre ; la suite est gardée par les blocs 6 et 7.
    expect(DOSSIERS_REELS().map((d) => d.id).slice(0, 5)).toEqual([
      'pourquoi-si-dur',
      'nicotine-et-fumee',
      'ce-que-l-arret-repare',
      'faux-pas-et-rechute',
      'prise-de-poids',
    ]);
    expect(poids().titre).toBe('Et le poids ?');
  });

  it('chaque texte est recopié mot pour mot du doc validé (titres, phrases, quiz)', () => {
    const dossier = poids();
    expect(dossier.ecrans.map((e) => e.id)).toEqual(['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8']);
    expect(dossier.quiz.map((q) => q.id)).toEqual(['q1', 'q2', 'q3', 'q4']);
    verifierRecopie(dossier, DOC_SUITE, repereA);
  });

  it('ce qui est « En attente » au doc n’est pas codé : les deux « preuve à compléter », les liens vers un outil', () => {
    const dossier = poids();
    const ecran = (id: string) => dossier.ecrans.find((e) => e.id === id)!;
    // A5 et A6 sans leur phrase 3 (repères de `mangerbouger.fr`, non relevés au navigateur).
    expect(ecran('p5').texte).toHaveLength(2);
    expect(ecran('p6').texte).toHaveLength(2);
    const tout = JSON.stringify(dossier);
    expect(tout).not.toMatch(/repères habituels|légumes secs|30 minutes|repère national/i);
    // Aucun lien : celui de sécurité de A8 est réservé aux substituts (2026-12-23, n° 16), et aucune
    // cible « outil » n'existe encore.
    expect(dossier.ecrans.filter((e) => e.lien !== undefined)).toEqual([]);
    simulerStockage();
    const accroche = SECTIONS_PROTOCOLE.find((s) => s.id === 'limites')!.accroche;
    expect(texte(lecteur({ phase: 'ecran', ecran: 7 }, null, dossier))).not.toContain(texte(accroche));
  });

  it('A0 n’est montré qu’à « je diminue », avant A1 ; ni pour les autres objectifs, ni sans objectif déclaré', () => {
    simulerStockage();
    const dossier = poids();
    expect(dossier.ecrans.filter((e) => e.pourObjectifs !== undefined).map((e) => [e.id, e.pourObjectifs])).toEqual([['p0', ['diminue']]]);
    const diminue = lecteur({ phase: 'ecran', ecran: 0 }, 'diminue', dossier);
    expect(texte(diminue)).toContain('1 sur 9');
    expect(diminue).toMatch(/<h1[^>]*>Si vous diminuez<\/h1>/);
    expect(texte(diminue)).toContain('Quand on diminue, les études ne disent pas ce qui se passe pour le poids.');
    for (const objectif of ['prepare', 'arrete', null] as const) {
      const premier = lecteur({ phase: 'ecran', ecran: 0 }, objectif, dossier);
      expect(texte(premier), String(objectif)).toContain('1 sur 8');
      expect(premier, String(objectif)).toMatch(/<h1[^>]*>Fréquente, pas obligatoire<\/h1>/);
      expect(texte(premier), String(objectif)).not.toContain('Si vous diminuez');
    }
  });

  it('chaque écran a son dessin, propre au dossier, et chaque dessin est dans la table (aucun écran rendu sans dessin)', () => {
    const dossier = poids();
    expect(dossier.vignette).toBe('pdp-vignette');
    expect(illustrationConnue(dossier.vignette)).toBe(true);
    const autres = new Set(
      DOSSIERS_REELS()
        .filter((d) => d.id !== dossier.id)
        .flatMap((d) => [d.vignette, ...d.ecrans.map((e) => e.illustration)]),
    );
    for (const ecran of dossier.ecrans) {
      expect(ecran.illustration, ecran.id).toBe(`pdp-${ecran.id}`);
      expect(illustrationConnue(ecran.illustration!), ecran.id).toBe(true);
      expect(autres.has(ecran.illustration), ecran.id).toBe(false);
      expect(dessin(ecran.illustration), ecran.id).toMatch(SE_DECRIT);
    }
  });

  it('les seuls chiffres : « 4 à 5 kilos » au texte (n° 3 a) et le 39 89, seul chiffre des dessins (A8)', () => {
    simulerStockage();
    const d = poids();
    const affiches = [
      d.titre,
      ...d.ecrans.flatMap((e) => [e.titre, ...e.texte]),
      ...d.quiz.flatMap((q) => [q.enonce, ...q.choix.flatMap((c) => [c.texte, c.retour])]),
    ].join(' | ');
    expect(affiches.replaceAll('39 89', '').replace('4 à 5 kilos', '')).not.toMatch(/\d/);
    for (const ecran of d.ecrans) {
      const t = texte(dessin(ecran.illustration));
      if (ecran.id === 'p8') expect(t).toContain('39 89');
      else expect(t, ecran.id).not.toMatch(/\d/);
    }
  });

  it('aucun dessin ne montre une balance, un mètre ruban, des kilos, ni ne valorise la cigarette', () => {
    const source = lireFichier('./illustrations/priseDePoids.tsx').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(source).not.toMatch(/styles\.cRouge\b/);
    for (const ecran of poids().ecrans) {
      const html = dessin(ecran.illustration);
      expect(html, ecran.id).not.toMatch(/balance|mètre|kilo|kg\b|maigr|obès|gros\b/i);
      // La seule cigarette des dessins (A5) est grise et barrée.
      if (/cigarette/i.test(html)) expect(html, ecran.id).toMatch(/aria-label="[^"]*cigarette grise, barrée/);
    }
  });

  it('le dossier se lit de bout en bout : premier écran, proposition et première question du quiz, fin', () => {
    simulerStockage();
    const dossier = poids();
    const t = texte(lecteur({ phase: 'ecran', ecran: 0 }, null, dossier));
    expect(t).toContain('1 sur 8');
    expect(t).toContain("La plupart des personnes prennent un peu de poids après l'arrêt, mais pas toutes : environ une sur six en perd.");
    const dernier = texte(lecteur({ phase: 'ecran', ecran: 7 }, null, dossier));
    expect(dernier).toContain('8 sur 8');
    expect(dernier).toContain('Terminer');
    expect(texte(lecteur({ phase: 'proposition', ecran: 0 }, null, dossier))).toContain('Quatre questions sur ce que dit le dossier.');
    const q = texte(
      renderToStaticMarkup(createElement(QuizDossier, { titre: dossier.titre, quiz: dossier.quiz, onRetour: rien, onTermine: rien })),
    );
    expect(q).toContain('Question 1 sur 4');
    expect(q).toContain("Inès va arrêter de fumer et craint de grossir. Qu'est-ce qui est le plus juste ?");
    expect(q).not.toContain('Oui :');
    expect(q).not.toContain('Pas tout à fait :');
    const fin = texte(lecteur({ phase: 'fin', ecran: 0 }, null, dossier));
    expect(fin).toContain('Fin du dossier');
    expect(fin).toContain(RETOUR_AUX_DOSSIERS);
    expect(fin).toContain(FAIRE_LE_QUIZ);
  });

  it('le dossier ne lit rien de la personne : son contenu n’importe que ses types', () => {
    const source = lireFichier('../../content/tabac/dossiers/prise-de-poids.ts');
    expect([...source.matchAll(/^import .* from '([^']+)';/gm)].map((m) => m[1])).toEqual(['./types']);
  });
});

/** Les classes `styles.<nom>` d'un fichier de dessins existent toutes dans la feuille (sinon : classe `undefined`, rien ne s'affiche). */
function classesDeDessinAbsentes(fichierDessins: string): string[] {
  const source = lireFichier(fichierDessins);
  const css = lireFichier('./illustrations/illustrations.module.css');
  const utilisees = new Set([...source.matchAll(/styles\.([A-Za-z0-9]+)/g)].map((m) => m[1]));
  return [...utilisees].filter((nom) => !new RegExp(`\\.${nom}\\b`).test(css));
}

describe('le dossier 6, « La vapoteuse pour arrêter » (P12/S17, T1)', () => {
  const DOC_SUITE = '../../../docs/patient/L4-apprendre-suite.md';
  /** Écran `v<n>` du code → repère `B<n>` du doc (identifiants du doc, §B). */
  const repereB = (id: string) => id.replace(/^v/, 'B');
  const vapoteuse = () => trouverReel('vapoteuse');

  it('vient à la sixième place du registre, juste après « Et le poids ? » (décision n° 2 a)', () => {
    expect(DOSSIERS_REELS().map((d) => d.id).slice(4, 6)).toEqual(['prise-de-poids', 'vapoteuse']);
    expect(vapoteuse().titre).toBe('La vapoteuse pour arrêter');
  });

  it('chaque texte est recopié mot pour mot du doc validé (titres, phrases, quiz)', () => {
    const dossier = vapoteuse();
    expect(dossier.ecrans.map((e) => e.id)).toEqual(['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8']);
    expect(dossier.quiz.map((q) => q.id)).toEqual(['q1', 'q2', 'q3', 'q4']);
    verifierRecopie(dossier, DOC_SUITE, repereB);
  });

  it('huit écrans pour les trois objectifs : aucune restriction ; aucun lien, pas même celui de sécurité', () => {
    simulerStockage();
    const dossier = vapoteuse();
    expect(dossier.ecrans.filter((e) => e.pourObjectifs !== undefined)).toEqual([]);
    for (const objectif of ['prepare', 'diminue', 'arrete', null] as const) {
      expect(texte(lecteur({ phase: 'ecran', ecran: 0 }, objectif, dossier)), String(objectif)).toContain('1 sur 8');
    }
    expect(dossier.ecrans.filter((e) => e.lien !== undefined)).toEqual([]);
    const accroche = SECTIONS_PROTOCOLE.find((s) => s.id === 'limites')!.accroche;
    expect(texte(lecteur({ phase: 'ecran', ecran: 7 }, null, dossier))).not.toContain(texte(accroche));
  });

  it('chaque écran a son dessin et la vignette le sien, tous dans la table ; seul B8 reprend un dessin, celui de A7, comme le doc le dit', () => {
    const dossier = vapoteuse();
    expect(dossier.vignette).toBe('vap-vignette');
    expect(illustrationConnue(dossier.vignette)).toBe(true);
    const autres = new Set(
      DOSSIERS_REELS()
        .filter((d) => d.id !== dossier.id)
        .flatMap((d) => [d.vignette, ...d.ecrans.map((e) => e.illustration)]),
    );
    for (const ecran of dossier.ecrans) {
      expect(ecran.illustration, ecran.id).toBeDefined();
      expect(illustrationConnue(ecran.illustration!), ecran.id).toBe(true);
      expect(dessin(ecran.illustration), ecran.id).toMatch(SE_DECRIT);
      if (ecran.id === 'v8') expect(ecran.illustration).toBe('psd-a7');
      else {
        expect(ecran.illustration, ecran.id).toBe(`vap-${ecran.id}`);
        expect(autres.has(ecran.illustration), ecran.id).toBe(false);
      }
    }
    // Les dessins du dossier précédent ne sont repris sous aucun nouvel identifiant.
    const poids = new Set(trouverReel('prise-de-poids').ecrans.map((e) => e.illustration));
    for (const ecran of dossier.ecrans) expect(poids.has(ecran.illustration), ecran.id).toBe(false);
  });

  it('aucun chiffre, ni dans les textes (hors le 39 89 de B8) ni dans les dessins ; aucun mot dans les dessins', () => {
    simulerStockage();
    const d = vapoteuse();
    const affiches = [
      d.titre,
      ...d.ecrans.flatMap((e) => [e.titre, ...e.texte]),
      ...d.quiz.flatMap((q) => [q.enonce, ...q.choix.flatMap((c) => [c.texte, c.retour])]),
    ].join(' | ');
    expect(affiches.replaceAll('39 89', '')).not.toMatch(/\d/);
    for (const ecran of d.ecrans.filter((e) => e.id !== 'v8')) expect(texte(dessin(ecran.illustration)).trim(), ecran.id).toBe('');
  });

  it('aucune cigarette valorisée : celles des dessins sont grises et dites telles, sans cRouge ; la vapoteuse reste un boîtier debout', () => {
    const source = lireFichier('./illustrations/vapoteuse.tsx').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(source).not.toMatch(/styles\.cRouge\b/);
    for (const ecran of vapoteuse().ecrans.filter((e) => e.id !== 'v8')) {
      const html = dessin(ecran.illustration);
      expect(html, ecran.id).not.toMatch(/paquet|marque|malade|danger|alerte|\bmg\b/i);
      if (/cigarette/i.test(html)) expect(html, ecran.id).toMatch(/(?:aria-label|alt)="[^"]*cigarette grise/);
    }
  });

  it('chaque classe des dessins existe dans la feuille', () => {
    expect(classesDeDessinAbsentes('./illustrations/vapoteuse.tsx')).toEqual([]);
  });

  it('le dossier se lit de bout en bout : premier écran, proposition et première question du quiz, fin', () => {
    simulerStockage();
    const dossier = vapoteuse();
    const t = texte(lecteur({ phase: 'ecran', ecran: 0 }, null, dossier));
    expect(t).toContain('1 sur 8');
    expect(t).toContain("La vapoteuse s'adresse aux personnes qui fument et veulent arrêter.");
    const dernier = texte(lecteur({ phase: 'ecran', ecran: 7 }, null, dossier));
    expect(dernier).toContain('8 sur 8');
    expect(dernier).toContain('Terminer');
    expect(texte(lecteur({ phase: 'proposition', ecran: 0 }, null, dossier))).toContain('Quatre questions sur ce que dit le dossier.');
    const q = texte(
      renderToStaticMarkup(createElement(QuizDossier, { titre: dossier.titre, quiz: dossier.quiz, onRetour: rien, onTermine: rien })),
    );
    expect(q).toContain('Question 1 sur 4');
    expect(q).toContain("À qui s'adresse la vapoteuse ?");
    expect(q).not.toContain('Oui :');
    expect(q).not.toContain('Pas tout à fait :');
    const fin = texte(lecteur({ phase: 'fin', ecran: 0 }, null, dossier));
    expect(fin).toContain('Fin du dossier');
    expect(fin).toContain(RETOUR_AUX_DOSSIERS);
    expect(fin).toContain(FAIRE_LE_QUIZ);
  });

  it('B3 rendu dit que le vapotage dure souvent, juste après la phrase sur l’efficacité (décision 2026-12-22, n° 15)', () => {
    simulerStockage();
    expect(texte(lecteur({ phase: 'ecran', ecran: 2 }, null, vapoteuse()))).toContain(
      'arrêter de fumer que les substituts nicotiniques. Beaucoup de personnes qui arrêtent ainsi continuent de vapoter longtemps. Le but final reste de se passer aussi de la vapoteuse, sans se presser.',
    );
  });

  it('le dossier ne lit rien de la personne : son contenu n’importe que ses types', () => {
    const source = lireFichier('../../content/tabac/dossiers/vapoteuse.ts');
    expect([...source.matchAll(/^import .* from '([^']+)';/gm)].map((m) => m[1])).toEqual(['./types']);
  });
});

describe('le dossier 7, « Hypnose, acupuncture et autres » (P12/S17, T1)', () => {
  const DOC_SUITE = '../../../docs/patient/L4-apprendre-suite.md';
  /** Écran `m<n>` du code → repère `C<n>` du doc (identifiants du doc, §C). */
  const repereC = (id: string) => id.replace(/^m/, 'C');
  const methodes = () => trouverReel('methodes-alternatives');

  it('vient à la septième et dernière place du registre, après la vapoteuse (décision n° 2 a)', () => {
    expect(DOSSIERS_REELS().map((d) => d.id)).toEqual([
      'pourquoi-si-dur',
      'nicotine-et-fumee',
      'ce-que-l-arret-repare',
      'faux-pas-et-rechute',
      'prise-de-poids',
      'vapoteuse',
      'methodes-alternatives',
    ]);
    expect(methodes().titre).toBe('Hypnose, acupuncture et autres');
  });

  it('chaque texte est recopié mot pour mot du doc validé (titres, phrases, quiz)', () => {
    const dossier = methodes();
    expect(dossier.ecrans.map((e) => e.id)).toEqual(['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']);
    expect(dossier.quiz.map((q) => q.id)).toEqual(['q1', 'q2', 'q3', 'q4']);
    verifierRecopie(dossier, DOC_SUITE, repereC);
  });

  it('sept écrans pour les trois objectifs, aucun lien : celui de C5 vers un outil est « En attente » au doc, et C7 n’en porte pas', () => {
    simulerStockage();
    const dossier = methodes();
    expect(dossier.ecrans.filter((e) => e.pourObjectifs !== undefined)).toEqual([]);
    for (const objectif of ['prepare', 'diminue', 'arrete', null] as const) {
      expect(texte(lecteur({ phase: 'ecran', ecran: 0 }, objectif, dossier)), String(objectif)).toContain('1 sur 7');
    }
    expect(dossier.ecrans.filter((e) => e.lien !== undefined)).toEqual([]);
    // C5 garde son texte entier, dont la phrase sur les outils contre l'envie ; seul le bouton manque.
    // Cinq phrases depuis la décision du 2026-12-22 (les deux sur les médicaments).
    expect(dossier.ecrans.find((e) => e.id === 'm5')!.texte).toHaveLength(5);
  });

  it('C5 rendu cite les médicaments sur ordonnance, sans molécule ni marque (décision 2026-12-22, n° 14)', () => {
    simulerStockage();
    const t = texte(lecteur({ phase: 'ecran', ecran: 4 }, null, methodes()));
    expect(t).toContain(
      "c'est démontré. Il existe aussi des médicaments sur ordonnance pour arrêter de fumer. Votre médecin peut vous dire s'ils vous conviennent.",
    );
    expect(t).not.toMatch(/varénicline|bupropion|cytisine|champix|zyban/i);
  });

  it('chaque écran a son dessin, propre au dossier, et chaque dessin est dans la table (aucun écran rendu sans dessin)', () => {
    const dossier = methodes();
    expect(dossier.vignette).toBe('alt-vignette');
    expect(illustrationConnue(dossier.vignette)).toBe(true);
    const autres = new Set(
      DOSSIERS_REELS()
        .filter((d) => d.id !== dossier.id)
        .flatMap((d) => [d.vignette, ...d.ecrans.map((e) => e.illustration)]),
    );
    for (const ecran of dossier.ecrans) {
      expect(ecran.illustration, ecran.id).toBe(`alt-${ecran.id}`);
      expect(illustrationConnue(ecran.illustration!), ecran.id).toBe(true);
      expect(autres.has(ecran.illustration), ecran.id).toBe(false);
      expect(dessin(ecran.illustration), ecran.id).toMatch(SE_DECRIT);
    }
  });

  it('les seuls chiffres : le 39 89 du texte de C7, seul chiffre des dessins ; aucun mot dans les dessins', () => {
    simulerStockage();
    const d = methodes();
    const affiches = [
      d.titre,
      ...d.ecrans.flatMap((e) => [e.titre, ...e.texte]),
      ...d.quiz.flatMap((q) => [q.enonce, ...q.choix.flatMap((c) => [c.texte, c.retour])]),
    ].join(' | ');
    expect(affiches.replaceAll('39 89', '')).not.toMatch(/\d/);
    for (const ecran of d.ecrans) {
      const t = texte(dessin(ecran.illustration)).trim();
      if (ecran.id === 'm7') expect(t).toBe('39 89');
      else expect(t, ecran.id).toBe('');
    }
  });

  it('aucune cigarette, aucun paquet, aucune marque, aucun corps piqué ni malade, aucune promesse écrite dans les dessins', () => {
    const source = lireFichier('./illustrations/methodesAlternatives.tsx').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(source).not.toMatch(/styles\.cRouge\b|styles\.cCig\b/);
    for (const ecran of methodes().ecrans) {
      expect(dessin(ecran.illustration), ecran.id).not.toMatch(/cigarette|paquet|marque|malade|piq|plant[ée]e? dans|garanti|\bmg\b/i);
    }
  });

  it('chaque classe des dessins existe dans la feuille', () => {
    expect(classesDeDessinAbsentes('./illustrations/methodesAlternatives.tsx')).toEqual([]);
  });

  it('le dossier se lit de bout en bout : premier écran, proposition et première question du quiz, fin', () => {
    simulerStockage();
    const dossier = methodes();
    const t = texte(lecteur({ phase: 'ecran', ecran: 0 }, null, dossier));
    expect(t).toContain('1 sur 7');
    expect(t).toContain('Leur efficacité pour arrêter de fumer n\'a pas été prouvée, contrairement à celle des substituts nicotiniques.');
    const dernier = texte(lecteur({ phase: 'ecran', ecran: 6 }, null, dossier));
    expect(dernier).toContain('7 sur 7');
    expect(dernier).toContain('Terminer');
    expect(texte(lecteur({ phase: 'proposition', ecran: 0 }, null, dossier))).toContain('Quatre questions sur ce que dit le dossier.');
    const q = texte(
      renderToStaticMarkup(createElement(QuizDossier, { titre: dossier.titre, quiz: dossier.quiz, onRetour: rien, onTermine: rien })),
    );
    expect(q).toContain('Question 1 sur 4');
    expect(q).toContain("Que veut dire « l'efficacité de l'hypnose n'a pas été prouvée » ?");
    expect(q).not.toContain('Oui :');
    expect(q).not.toContain('Pas tout à fait :');
    const fin = texte(lecteur({ phase: 'fin', ecran: 0 }, null, dossier));
    expect(fin).toContain('Fin du dossier');
    expect(fin).toContain(RETOUR_AUX_DOSSIERS);
    expect(fin).toContain(FAIRE_LE_QUIZ);
  });

  it('le dossier ne lit rien de la personne : son contenu n’importe que ses types', () => {
    const source = lireFichier('../../content/tabac/dossiers/methodes-alternatives.ts');
    expect([...source.matchAll(/^import .* from '([^']+)';/gm)].map((m) => m[1])).toEqual(['./types']);
  });
});

describe('les animations des illustrations', () => {
  // Source brute de la feuille. Vitest ne traite pas le CSS (un import `?raw` d'une feuille rend un
  // objet vide) : lecture directe du fichier, par le chargeur de modules intégrés de Node (sans
  // dépendre des types de `node:fs`, absents du tsconfig de l'app).
  const cssIllustrations = lireFichier('./illustrations/illustrations.module.css');

  /** Règles CSS (sélecteur, corps), hors de la règle @media, @keyframes exclus. */
  function regles(css: string): Array<{ selecteur: string; corps: string }> {
    const sansCommentaires = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const sansKeyframes = sansCommentaires.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '');
    return [...sansKeyframes.matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map((m) => ({ selecteur: m[1].trim(), corps: m[2] }));
  }

  it('« réduire les animations » coupe tout, d’une seule règle', () => {
    expect(cssIllustrations).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.anime,\s*\.anime \* \{\s*animation: none !important;\s*\}\s*\}/,
    );
  });

  it('toute animation se pose sous `.anime` : rien ne bouge hors d’un cadre d’écran (vignettes comprises)', () => {
    const animees = regles(cssIllustrations).filter(({ corps }) => /\banimation(?:-name)?\s*:\s*(?!none)/.test(corps));
    for (const { selecteur } of animees) {
      for (const partie of selecteur.split(',')) expect(partie.trim()).toMatch(/^\.anime\b/);
    }
  });
});

describe('la flamme d’envie cernée partout (P20/S5, T2)', () => {
  const css = lireFichier('./illustrations/illustrations.module.css').replace(/\/\*[\s\S]*?\*\//g, '');

  it('la feuille cerne la flamme d’encre, jamais son cœur clair', () => {
    expect(css).toMatch(/\.flamme \.cFlamme,\s*\.flamme \.cFlammeDouce \{[^}]*stroke: var\(--ill-trait\);/);
    expect(css).toMatch(/\.flamme \.cFlammeInt \{ stroke: none; \}/);
    expect(css).toMatch(/--ill-trait: #2b1f17;/);
  });

  it('le composant Flamme pose la classe visée, et chaque flamme d’envie des dessins gardés la porte', () => {
    const source = lireFichier('./illustrations/nicotineEtFumee.tsx');
    const composant = source.slice(source.indexOf('export function Flamme('), source.indexOf('export function Points('));
    expect(composant).toMatch(/className=\{`\$\{styles\.flamme\} /);
    expect(styles.flamme).toBeTruthy();
    // Les flammes d'envie des dessins vectoriels qui restent (B6, B7, V5 ; F4 et P6 passent en image) :
    // chacune est dans un groupe `.flamme`, avec l'épaisseur de son trait.
    for (const [id, nombre] of [['nef-b6', 7], ['nef-b7', 1], ['vap-v5', 1]] as const) {
      const html = dessin(id);
      expect(html.match(/d="M0 -18 C5 -12/g), id).toHaveLength(nombre);
      const cernees = html.match(new RegExp(`<g class="${styles.flamme} [^"]*" stroke-width="[\\d.]+"><path class="[^"]*" d="M0 -18 C5 -12`, 'g'));
      expect(cernees, id).toHaveLength(nombre);
    }
  });
});

describe('le bouton « Question suivante » en vue (P11/S16)', () => {
  it('le bon choix amène le bouton de suite en vue, au-dessus de la barre d’onglets', () => {
    const source = lireFichier('./QuizDossier.tsx');
    const css = lireFichier('./dossiers.module.css').replace(/\r\n/g, '\n');
    // Mesuré à 360 px : sur une question longue, le bouton naît sous le pli, sans signe qu'il existe.
    expect(source).toMatch(/useEffect\(\(\) => \{\s*if \(peutAvancer\) suiteRef\.current\?\.scrollIntoView\?\.\(\{ block: 'nearest' \}\);/);
    expect(source).toMatch(/<button\s+ref=\{suiteRef\}/);
    expect(css).toMatch(/\.suite \{[^}]*scroll-margin-bottom: 96px;/);
  });
});

describe('Passe d\'ensemble (P12/S18)', () => {
  it('B4 : la description du dessin ne parle plus de « salves rapides » (les salves ont été ralenties en S15)', () => {
    const b4 = trouverReel('nicotine-et-fumee').ecrans.find((e) => e.id === 'b4')!;
    const html = dessin(b4.illustration);
    expect(html).toMatch(/(?:aria-label|alt)="Des clés arrivent par salves sur une rangée de serrures/);
    expect(html).not.toMatch(/(?:aria-label|alt)="[^"]*rapides/);
  });
});
