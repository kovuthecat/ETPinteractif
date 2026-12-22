import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import Aujourdhui from '../espaces/Aujourdhui';
import ChoixObjectif, { aUneQuestionDeSuite, ConfirmationObjectif, QuestionSuite } from './ChoixObjectif';
import { CLE_OBJECTIF, OBJECTIF_VIDE, changerObjectif, jourLocal, noterSilence, type EtatObjectif } from './objectif';
import RepereAccueil from './RepereAccueil';
import { RENVOI_ARRET, RENVOI_DIMINUE } from './textes';

/**
 * Rendus statiques de la carte « Où en êtes-vous ? », de ses questions de suite, de la
 * confirmation et du repère d'accueil (P7/S8/T1). Pas d'interaction ici (environnement node) :
 * chaque étape du parcours se rend par ses props (`preChoisi`, état du magasin).
 */

const JOUR = '2026-12-11';
const rien = () => {};
const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');
}

function carte(etat: EtatObjectif, preChoisi?: EtatObjectif['objectif']) {
  return renderToStaticMarkup(
    createElement(ChoixObjectif, {
      etat,
      jour: JOUR,
      variante: 'carte',
      preChoisi: preChoisi ?? undefined,
      onValider: rien,
      onPlusTard: rien,
    }),
  );
}

describe('la carte « Où en êtes-vous ? », stockage vide', () => {
  const html = carte(vide());
  const t = texte(html);

  it('titre, sous-titre, les quatre réponses, « Je n\'y suis pas encore » en premier, chacune avec sa ligne', () => {
    expect(t).toContain('Où en êtes-vous ?');
    expect(t).toContain("Votre réponse change ce que l'app vous montre.");
    const i = ["Je n'y suis pas encore", 'Je prépare un arrêt', 'Je diminue', "J'ai arrêté"].map((l) => t.indexOf(l));
    expect(t).toContain('Je me pose des questions sur mon tabac, sans avoir décidé.');
    expect(i.every((n) => n >= 0)).toBe(true);
    expect(i).toEqual([...i].sort((a, b) => a - b));
    expect(t).toContain("J'ai une date en tête, ou je vais la choisir.");
    expect(t).toContain("Je fume moins, sans viser l'arrêt pour l'instant.");
    expect(t).toContain('Je ne fume plus depuis une date.');
  });

  it('« Plus tard » et sa phrase dessous ; aucune question ouverte d\'avance', () => {
    expect(t).toContain('Plus tard');
    expect(t).toContain('Cette question reviendra. Vous pouvez aussi répondre dans Mon parcours.');
    expect(html).not.toContain('<form');
    // Les trois réponses à question de suite se déplient ; « Je n'y suis pas encore » n'en a pas.
    expect(html.match(/aria-expanded="false"/g)).toHaveLength(3);
  });

  it('« Plus tard » en lien discret (bouton tertiaire), pas un bouton plein', () => {
    expect(html).toMatch(/<button type="button" class="btn btn--tertiary[^"]*">Plus tard<\/button>/);
  });

  it('aucune réponse mise en avant : les quatre boutons ont la même classe', () => {
    const classes = [...html.matchAll(/<li class="([^"]*)"/g)].map((m) => m[1]);
    expect(classes).toHaveLength(4);
    expect(new Set(classes).size).toBe(1);
  });
});

describe("« Je n'y suis pas encore » : aucune question de suite (P18/S1)", () => {
  it('pré-choisie : rien ne s\'ouvre, aucun formulaire', () => {
    const html = carte(vide(), 'reflexion');
    expect(html).not.toContain('<form');
    expect(html).not.toContain('aria-expanded="true"');
  });

  it('QuestionSuite de « reflexion » ne rend rien ; aUneQuestionDeSuite le dit', () => {
    const html = renderToStaticMarkup(
      createElement(QuestionSuite, { objectif: 'reflexion', de: null, etat: vide(), jour: JOUR, onValider: rien }),
    );
    expect(html).toBe('');
    expect(aUneQuestionDeSuite('reflexion')).toBe(false);
    for (const o of ['prepare', 'diminue', 'arrete'] as const) expect(aUneQuestionDeSuite(o)).toBe(true);
  });

  it('sa confirmation : aucune phrase de renvoi (rien à dire de plus), sauf l\'écriture impossible', () => {
    const c = (ecritureImpossible: boolean) =>
      texte(
        renderToStaticMarkup(
          createElement(ConfirmationObjectif, { objectif: 'reflexion', de: null, jour: JOUR, ecritureImpossible }),
        ),
      );
    expect(c(false)).toBe('');
    expect(c(true)).toContain("Votre réponse n'a pas pu être enregistrée sur cet appareil");
  });

  it("la carte des quatorze jours : « Où en êtes-vous aujourd'hui ? », les quatre réponses, la courante comprise, sans « Plus tard »", () => {
    const etat = changerObjectif(vide(), 'reflexion', '2026-11-20');
    const html = renderToStaticMarkup(
      createElement(ChoixObjectif, { etat, jour: JOUR, variante: 'revue', onValider: rien, onPlusTard: rien }),
    );
    const t = texte(html);
    expect(t).toContain("Où en êtes-vous aujourd'hui ?");
    expect(html.match(/<li class="/g)).toHaveLength(4);
    expect(t.indexOf("Je n'y suis pas encore")).toBeLessThan(t.indexOf('Je prépare un arrêt'));
    expect(t).not.toContain('Plus tard');
    expect(html).not.toContain('<form');
  });
});

describe('les questions de suite', () => {
  it('« je diminue » : cigarettes par jour, roulées comprises ; Valider inactif tant que le champ est vide', () => {
    const html = carte(vide(), 'diminue');
    const t = texte(html);
    expect(t).toContain('En ce moment, combien de cigarettes par jour, à peu près ?');
    expect(t).toContain('Comptez les roulées comme les autres.');
    expect(html).toMatch(/<button type="submit"[^>]*disabled/);
    expect(html).toContain('inputMode="numeric"');
  });

  it('« je prépare » : une date du jour ou à venir, ou « Je ne sais pas encore »', () => {
    const html = carte(vide(), 'prepare');
    const t = texte(html);
    expect(t).toContain('Quelle date choisissez-vous ?');
    expect(t).toContain('Je ne sais pas encore');
    expect(html).toContain(`min="${JOUR}"`);
    // Ajout du 2026-12-18 (`L3-tenir.md` §A point 5) : la ligne sous la question, pour « je prépare » seulement.
    expect(t).toContain("Inutile d'attendre une période sans souci pour arrêter");
    expect(texte(carte(vide(), 'arrete'))).not.toContain("Inutile d'attendre");
  });

  it("« j'ai arrêté » : « Depuis quand ? », aujourd'hui par défaut, jamais une date à venir", () => {
    const html = carte(vide(), 'arrete');
    expect(texte(html)).toContain('Depuis quand ?');
    expect(html).toContain(`value="${JOUR}"`);
    expect(html).toContain(`max="${JOUR}"`);
    expect(html).not.toMatch(/<button type="submit"[^>]*disabled/);
  });

  it("au premier choix, aucune phrase de passage (« C'est noté. ») ", () => {
    for (const o of ['prepare', 'diminue', 'arrete'] as const) expect(texte(carte(vide(), o))).not.toContain("C'est noté.");
  });
});

describe('la confirmation, une fois', () => {
  it('la phrase de renvoi de l\'objectif choisi', () => {
    const r = (objectif: 'prepare' | 'diminue' | 'arrete') =>
      texte(
        renderToStaticMarkup(
          createElement(ConfirmationObjectif, { objectif, de: null, jour: JOUR, ecritureImpossible: false }),
        ),
      );
    expect(r('diminue')).toContain(RENVOI_DIMINUE);
    expect(r('prepare')).toContain(RENVOI_ARRET);
    expect(r('arrete')).toContain(RENVOI_ARRET);
    expect(r('arrete')).not.toContain('Vos repères');
    expect(r('arrete')).not.toContain('enregistrée');
  });

  it("écriture impossible : une ligne le dit", () => {
    const t = texte(
      renderToStaticMarkup(
        createElement(ConfirmationObjectif, { objectif: 'diminue', de: null, jour: JOUR, ecritureImpossible: true }),
      ),
    );
    expect(t).toContain("Votre réponse n'a pas pu être enregistrée sur cet appareil");
  });
});

describe("le repère d'accueil", () => {
  const repere = (etat: EtatObjectif) =>
    texte(renderToStaticMarkup(createElement(RepereAccueil, { etat, jour: JOUR, onOuvrirParcours: rien })));

  it("« je n'y suis pas encore » : son libellé, « Prenez le temps qu'il faut. Rien ne presse ici. », « Changer de réponse »", () => {
    const t = repere(changerObjectif(vide(), 'reflexion', '2026-11-29'));
    expect(t).toContain("Je n'y suis pas encore");
    expect(t).toContain("Prenez le temps qu'il faut. Rien ne presse ici.");
    expect(t).toContain('Changer de réponse');
    expect(t).not.toMatch(/\d|date|jours?\b|arrêt/i);
  });

  it('sans objectif : rien', () => {
    expect(repere(vide())).toBe('');
  });

  it("« j'ai arrêté » : la durée depuis l'arrêt", () => {
    const t = repere(changerObjectif(vide(), 'arrete', '2026-11-29', { dateArret: '2026-11-29' }));
    expect(t).toContain("J'ai arrêté");
    expect(t).toContain('12 jours depuis mon arrêt');
    expect(t).toContain('Mon parcours');
  });

  it('« je diminue » : les deux chiffres', () => {
    const depart = changerObjectif(vide(), 'diminue', '2026-11-18', { cigsParJour: 15 });
    expect(repere(depart)).toContain('15 au départ');
    expect(repere(depart)).not.toContain('cette semaine');
    const semaine = changerObjectif(depart, 'diminue', '2026-12-02', { cigsParJour: 9 });
    expect(repere(semaine)).toContain('15 au départ · 9 cette semaine');
  });

  it('« je prépare » : la date et le temps restant, ou « Pas encore de date. »', () => {
    expect(repere(changerObjectif(vide(), 'prepare', JOUR, { datePrevue: '2026-12-20' }))).toContain(
      'Mon arrêt : le 20 décembre, dans 9 jours',
    );
    expect(repere(changerObjectif(vide(), 'prepare', JOUR, { datePrevue: null }))).toContain('Pas encore de date.');
  });

  it('aucun pourcentage, aucun mot de santé pour « je diminue » et « je prépare »', () => {
    const t =
      repere(changerObjectif(vide(), 'diminue', '2026-11-18', { cigsParJour: 15 })) +
      repere(changerObjectif(vide(), 'prepare', JOUR, { datePrevue: '2026-12-20' }));
    expect(t).not.toMatch(/%|risque|santé|poumon|cœur|bravo/i);
  });
});

// ---------------------------------------------------------------------------------------
// Aujourd'hui, avec un stockage simulé
// ---------------------------------------------------------------------------------------

function simulerStockage(contenu: Record<string, string>) {
  const m = new Map(Object.entries(contenu));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
}

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui(): string {
  return texte(
    renderToStaticMarkup(
      createElement(Aujourdhui, {
        onNoter: rien,
        onOuvrirFiche: rien,
        onOuvrirOutil: rien,
        onOuvrirParcours: rien,
        onOuvrirMonObjectif: rien,
      }),
    ),
  );
}

describe("Aujourd'hui et l'objectif", () => {
  it('stockage vide : la carte est la carte du moment, au-dessus de « Noter une cigarette » (P16/S1)', () => {
    simulerStockage({});
    const t = aujourdhui();
    expect(t).toContain('Où en êtes-vous ?');
    expect(t.indexOf('Où en êtes-vous ?')).toBeLessThan(t.indexOf('Noter une cigarette'));
  });

  it('objectif choisi : le repère, plus la carte', () => {
    const etat = changerObjectif(vide(), 'diminue', '2026-11-18', { cigsParJour: 15 });
    simulerStockage({ [CLE_OBJECTIF]: JSON.stringify(etat) });
    const t = aujourdhui();
    expect(t).not.toContain('Où en êtes-vous ?');
    expect(t).toContain('15 au départ');
    // La phrase de renvoi ne se dit qu'une fois, juste après la réponse : pas au rechargement.
    expect(t).not.toContain(RENVOI_DIMINUE);
  });

  it("« Plus tard » aujourd'hui, sans objectif : ni carte ni repère, l'accueil d'avant L3", () => {
    const etat = noterSilence(vide(), 'carteObjectif', jourLocal(new Date()));
    simulerStockage({ [CLE_OBJECTIF]: JSON.stringify(etat) });
    const t = aujourdhui();
    expect(t).not.toContain('Où en êtes-vous ?');
    // La question du jour, dépliée sous « Ensuite » (P22/S7), dit où retrouver sa réponse : hors d'elle, rien.
    expect(t.replace('dans Mon parcours, Mon profil.', '')).not.toContain('Mon parcours');
    expect(t).toContain('Noter une cigarette');
  });

  it('« Plus tard » un autre jour : la carte revient', () => {
    const etat = noterSilence(vide(), 'carteObjectif', '2020-01-01');
    simulerStockage({ [CLE_OBJECTIF]: JSON.stringify(etat) });
    expect(aujourdhui()).toContain('Où en êtes-vous ?');
  });
});
