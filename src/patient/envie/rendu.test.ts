/**
 * Rendus du parcours d'une envie (P7/S11), avec un stockage simulé : ce que montre l'écran en mode
 * envie et hors envie, la fin d'envie, « nommer d'abord » — et ce qui arrive dans le stockage.
 * (Le N1 au navigateur n'a pas pu être joué depuis la copie isolée : voir le bilan de S11.)
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import PatientSituations from '../situations/PatientSituations';
import { TITRE_RACINE_OUTILS } from '../situations/phrases';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { CLE_PROGRESSION, lireProgression } from '../progression/gestes';
import FinEnvie from './FinEnvie';
import { avancer, enregistrerGestes, sortirOutil, type EtatFin } from './parcours';
import {
  J_AI_TERMINE,
  NOMMER_QUESTION,
  NOTER_MES_RAISONS,
  PHRASE_ENVIE,
  QUESTION_APRES,
  QUESTION_AVANT,
  QUESTION_TRAVERSEE,
  UNE_AUTRE_RAISON,
  VOUS_AVEZ_NOTE,
} from './textes';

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

function situations(props: { envie?: boolean; outil?: string | null; situation?: string | null }): string {
  return renderToStaticMarkup(
    createElement(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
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

describe('T1 — Mes outils en mode envie', () => {
  it('avec deux raisons : la première en tête, le lien vers la suivante, puis le curseur, puis les situations', () => {
    simulerStockage(DEUX_RAISONS);
    const html = situations({ envie: true });
    const t = texte(html);
    expect(t).toContain(VOUS_AVEZ_NOTE);
    expect(t).toContain('« Pour ma fille »');
    expect(t).not.toContain('Monter');
    expect(t).toContain(UNE_AUTRE_RAISON);
    expect(t.indexOf(VOUS_AVEZ_NOTE)).toBeLessThan(t.indexOf(QUESTION_AVANT));
    expect(t.indexOf(QUESTION_AVANT)).toBeLessThan(t.indexOf(TITRE_RACINE_OUTILS));
    expect(t).not.toContain(NOTER_MES_RAISONS);
  });

  it('le curseur ne montre aucune valeur au départ (bouton masqué, aucun chiffre)', () => {
    simulerStockage(DEUX_RAISONS);
    const html = situations({ envie: true });
    expect(html).toMatch(/type="range"[^>]*class="[^"]*curseurVide/);
    expect(html).toContain('aria-valuetext="pas encore réglé"');
    expect(html).toMatch(/<p class="[^"]*valeur[^"]*" aria-hidden="true"><\/p>/);
  });

  it('une seule raison : pas de lien « Une autre de mes raisons »', () => {
    simulerStockage({ [CLE_MOTIVATIONS]: { raisons: ['Pour ma fille'] } });
    expect(texte(situations({ envie: true }))).not.toContain(UNE_AUTRE_RAISON);
  });

  it('sans raison notée : pas de bloc, la ligne « Noter mes raisons » en bas', () => {
    simulerStockage();
    const t = texte(situations({ envie: true }));
    expect(t).not.toContain(VOUS_AVEZ_NOTE);
    expect(t).toContain(QUESTION_AVANT);
    expect(t).toContain(NOTER_MES_RAISONS);
    expect(t.indexOf(NOTER_MES_RAISONS)).toBeGreaterThan(t.indexOf(TITRE_RACINE_OUTILS));
  });

  it("par l'onglet (hors envie) : ni raison, ni curseur, ni ligne ; l'écran d'avant", () => {
    simulerStockage(DEUX_RAISONS);
    const html = situations({});
    const t = texte(html);
    for (const absent of [VOUS_AVEZ_NOTE, QUESTION_AVANT, NOTER_MES_RAISONS, 'Pour ma fille']) expect(t).not.toContain(absent);
    expect(html).not.toContain('type="range"');
    expect(t).toContain(TITRE_RACINE_OUTILS);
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

  function fin(etat: EtatFin): string {
    return texte(renderToStaticMarkup(createElement(FinEnvie, { depart: etat, onFini: rien })));
  }
  const depart = sortirOutil({ outilId: 'outil-surfer', termine: true, envie: true, avant: 6 }).etat;

  it('au départ : le second curseur, sans valeur ni flèche ni question', () => {
    const t = fin(depart);
    expect(t).toContain(QUESTION_APRES);
    expect(t).not.toContain('→');
    expect(t).not.toContain(QUESTION_TRAVERSEE);
  });

  it('les deux curseurs réglés : « 6 → 3 », la phrase unique, puis la question', () => {
    const t = fin(avancer(depart, { type: 'regler', valeur: 3 }).etat);
    expect(t).toContain('6 → 3');
    expect(t).toContain(PHRASE_ENVIE);
    expect(t).toContain(QUESTION_TRAVERSEE);
    expect(t).toContain('Pas cette fois');
  });

  it('un curseur passé : ni flèche ni phrase sur l\'envie, la question à sa place', () => {
    const t = fin(avancer(depart, { type: 'passer' }).etat);
    expect(t).not.toContain(QUESTION_APRES);
    expect(t).not.toContain('→');
    expect(t).not.toContain(PHRASE_ENVIE);
    expect(t).toContain(QUESTION_TRAVERSEE);
  });

  it('« Ce que j\'ai remarqué » : même écran après « Oui » et après « Pas cette fois »', () => {
    const mesure = avancer(depart, { type: 'passer' }).etat;
    const apresOui = fin(avancer(mesure, { type: 'repondre', reponse: 'oui' }).etat);
    const apresNon = fin(avancer(mesure, { type: 'repondre', reponse: 'pas-cette-fois' }).etat);
    for (const t of [apresOui, apresNon]) {
      expect(t).toContain("Ce que j'ai remarqué");
      expect(t).toContain('Garder');
      expect(t).toContain('Pas maintenant');
      expect(t).not.toMatch(/cigarette/i);
    }
    expect(apresOui).toContain('Chaque fois, vous vous entraînez');
    expect(apresNon).toContain('compte aussi');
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
