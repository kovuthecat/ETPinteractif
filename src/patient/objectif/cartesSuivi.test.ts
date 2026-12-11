import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import Aujourdhui from '../espaces/Aujourdhui';
import CartesSuivi from './CartesSuivi.tsx'; // extension explicite : voir Aujourdhui.tsx
import {
  CHOISIR_UNE_AUTRE_DATE,
  carteSuiviDue,
  J_ARRETE_AUJOURD_HUI,
  JE_DIMINUE_POUR_L_INSTANT,
  JOUR_CHOISI,
  PAS_CETTE_SEMAINE,
  PAS_MAINTENANT,
  PREPARER_UN_ARRET,
  QUESTION_SEMAINE,
  RAPPEL_ARRET,
  SEMAINE_NOTEE,
} from './cartesSuivi';
import {
  ajouterJourneeSansTabac,
  changerObjectif,
  CLE_OBJECTIF,
  enregistrerChiffreSemaine,
  jourLocal,
  noterSilence,
  OBJECTIF_VIDE,
  activerSuiviHebdo,
  type EtatObjectif,
  type Jour,
} from './objectif';
// Les deux listes d'interdits de L3 sont celles de `textes.test.ts` (S8) : importées, pas recopiées.
// (L'import fait rejouer les tests de ce fichier ici ; sans conséquence.)
import { INTERDITS_DIMINUE_PREPARE, INTERDITS_TOUS } from './textes.test';

const JOUR = '2026-12-11';
const rien = () => {};
const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

/** Un jour décalé de `n` jours (calendrier, sans fuseau). */
function decaler(jour: Jour, n: number): Jour {
  const [a, m, j] = jour.split('-').map(Number);
  const d = new Date(Date.UTC(a, m - 1, j + n));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

/** « Je diminue », chiffre de départ donné il y a `ilYa` jours. */
function diminue(ilYa: number, jour: Jour = JOUR): EtatObjectif {
  return changerObjectif(vide(), 'diminue', decaler(jour, -ilYa), { cigsParJour: 15 });
}

/** `n` journées sans tabac déclarées, les `n` derniers jours avant `jour`. */
function avecJournees(etat: EtatObjectif, n: number, jour: Jour = JOUR): EtatObjectif {
  let e = etat;
  for (let i = 1; i <= n; i += 1) e = ajouterJourneeSansTabac(e, decaler(jour, -i), jour);
  return e;
}

function prepare(datePrevue: Jour, choisiIlYa = 20): EtatObjectif {
  return changerObjectif(vide(), 'prepare', decaler(JOUR, -choisiIlYa), { datePrevue });
}

// ---------------------------------------------------------------------------------------
// Quelle carte montrer
// ---------------------------------------------------------------------------------------

describe('carteSuiviDue : aucune carte sans objectif, ni pour « j\'ai arrêté »', () => {
  it('sans objectif : aucune carte, même avec des chiffres, une date et des journées gardés', () => {
    expect(carteSuiviDue(vide(), JOUR)).toBeNull();
    const garde = { ...avecJournees(diminue(30), 5), objectif: null, datePrevue: JOUR };
    expect(carteSuiviDue(garde, JOUR)).toBeNull();
  });

  it('« j\'ai arrêté » : aucune carte', () => {
    const e = changerObjectif(avecJournees(diminue(30), 5), 'arrete', decaler(JOUR, -3), { dateArret: decaler(JOUR, -3) });
    expect(carteSuiviDue(e, JOUR)).toBeNull();
  });
});

describe('carteSuiviDue : le jour choisi', () => {
  it("la date prévue est aujourd'hui, ou passée sans réponse : la même carte", () => {
    expect(carteSuiviDue(prepare(JOUR), JOUR)).toBe('jourChoisi');
    expect(carteSuiviDue(prepare(decaler(JOUR, -9)), JOUR)).toBe('jourChoisi');
  });

  it('date à venir, ou « je ne sais pas encore » : rien', () => {
    expect(carteSuiviDue(prepare(decaler(JOUR, 1)), JOUR)).toBeNull();
    expect(carteSuiviDue(changerObjectif(vide(), 'prepare', JOUR, { datePrevue: null }), JOUR)).toBeNull();
  });

  it('chacun des trois boutons fait disparaître la carte', () => {
    const e = prepare(JOUR);
    // « J'arrête aujourd'hui » : la fonction de changement d'objectif de S6.
    expect(carteSuiviDue(changerObjectif(e, 'arrete', JOUR, { dateArret: JOUR }), JOUR)).toBeNull();
    // « Choisir une autre date »
    expect(carteSuiviDue(changerObjectif(e, 'prepare', JOUR, { datePrevue: decaler(JOUR, 5) }), JOUR)).toBeNull();
    // « Je diminue pour l'instant » (sans chiffre en plus : ni question, ni rappel dus le jour même)
    expect(carteSuiviDue(changerObjectif(e, 'diminue', JOUR), JOUR)).not.toBe('jourChoisi');
  });
});

describe('carteSuiviDue : la question de la semaine', () => {
  it('« je diminue » : due sept jours après le dernier chiffre, pas avant', () => {
    expect(carteSuiviDue(diminue(7), JOUR)).toBe('questionSemaine');
    expect(carteSuiviDue(diminue(6), JOUR)).toBeNull();
    expect(carteSuiviDue(diminue(0), JOUR)).toBeNull();
  });

  it('répondre la fait disparaître ; « Pas cette semaine » aussi, sans toucher au chiffre', () => {
    const e = diminue(10);
    expect(carteSuiviDue(enregistrerChiffreSemaine(e, 9, JOUR), JOUR)).toBeNull();
    const passee = noterSilence(e, 'questionSemaine', JOUR);
    expect(carteSuiviDue(passee, JOUR)).toBeNull();
    expect(passee.depart).toEqual(e.depart);
    expect(carteSuiviDue(passee, decaler(JOUR, 7))).toBe('questionSemaine');
  });

  it('« je prépare » : seulement si le suivi est activé', () => {
    const e = prepare(decaler(JOUR, 20));
    expect(carteSuiviDue({ ...e, depart: { valeur: 12, date: decaler(JOUR, -10) } }, JOUR)).toBeNull();
    const suivi = activerSuiviHebdo({ ...e, depart: { valeur: 12, date: decaler(JOUR, -10) } }, true);
    expect(carteSuiviDue(suivi, JOUR)).toBe('questionSemaine');
  });
});

describe('carteSuiviDue : le rappel de l\'arrêt', () => {
  it('trois journées déclarées : due ; deux : non', () => {
    expect(carteSuiviDue(avecJournees(diminue(3), 3), JOUR)).toBe('rappelArret');
    expect(carteSuiviDue(avecJournees(diminue(3), 2), JOUR)).toBeNull();
  });

  it('« Pas maintenant » la fait taire 30 jours, puis elle revient', () => {
    const e = noterSilence(avecJournees(diminue(3), 3), 'rappelArret', JOUR);
    expect(carteSuiviDue(e, JOUR)).toBeNull();
    expect(carteSuiviDue(e, decaler(JOUR, 29))).not.toBe('rappelArret');
    expect(carteSuiviDue({ ...e, depart: { valeur: 15, date: decaler(JOUR, 29) }, semaine: undefined }, decaler(JOUR, 30)))
      .toBe('rappelArret');
  });

  it('pas le jour même où « je diminue » vient d\'être choisi, journées déjà déclarées', () => {
    const avant = avecJournees(
      changerObjectif(vide(), 'arrete', decaler(JOUR, -10), { dateArret: decaler(JOUR, -10) }),
      3,
    );
    const revenu = changerObjectif(avant, 'diminue', JOUR, { cigsParJour: 9 });
    expect(carteSuiviDue(revenu, JOUR)).toBeNull();
    expect(carteSuiviDue(revenu, decaler(JOUR, 1))).toBe('rappelArret');
  });
});

describe('carteSuiviDue : une seule carte à la fois, dans l\'ordre jour choisi, semaine, rappel', () => {
  it('jour choisi avant la question de la semaine', () => {
    const e = activerSuiviHebdo({ ...prepare(decaler(JOUR, -2)), depart: { valeur: 12, date: decaler(JOUR, -10) } }, true);
    expect(carteSuiviDue(e, JOUR)).toBe('jourChoisi');
  });

  it('question de la semaine avant le rappel ; le rappel vient après la réponse', () => {
    const e = avecJournees(diminue(10), 3);
    expect(carteSuiviDue(e, JOUR)).toBe('questionSemaine');
    expect(carteSuiviDue(enregistrerChiffreSemaine(e, 9, JOUR), JOUR)).toBe('rappelArret');
    expect(carteSuiviDue(noterSilence(e, 'questionSemaine', JOUR), JOUR)).toBe('rappelArret');
  });
});

// ---------------------------------------------------------------------------------------
// Les phrases
// ---------------------------------------------------------------------------------------

const PHRASES = [
  QUESTION_SEMAINE,
  SEMAINE_NOTEE,
  PAS_CETTE_SEMAINE,
  JOUR_CHOISI,
  J_ARRETE_AUJOURD_HUI,
  CHOISIR_UNE_AUTRE_DATE,
  JE_DIMINUE_POUR_L_INSTANT,
  RAPPEL_ARRET,
  PREPARER_UN_ARRET,
  PAS_MAINTENANT,
];

const normal = (t: string) => t.toLowerCase().replace(/[’`]/g, "'");

describe('phrases des trois cartes', () => {
  it('recopiées du doc d\'autorité, mot pour mot', () => {
    expect(QUESTION_SEMAINE).toBe('Cette semaine, combien de cigarettes par jour, à peu près ?');
    expect(SEMAINE_NOTEE).toBe("C'est noté. Le dire chaque semaine, c'est déjà suivre son changement.");
    expect(PAS_CETTE_SEMAINE).toBe('Pas cette semaine');
    expect(JOUR_CHOISI).toBe("C'est le jour que vous aviez choisi.");
    expect([J_ARRETE_AUJOURD_HUI, CHOISIR_UNE_AUTRE_DATE, JE_DIMINUE_POUR_L_INSTANT]).toEqual([
      "J'arrête aujourd'hui",
      'Choisir une autre date',
      "Je diminue pour l'instant",
    ]);
    expect(RAPPEL_ARRET).toBe(
      "Des journées sans tabac, c'est déjà s'entraîner à ne pas fumer. Si un jour vous voulez aller plus loin, vous pouvez préparer un arrêt ici.",
    );
    expect([PREPARER_UN_ARRET, PAS_MAINTENANT]).toEqual(['Préparer un arrêt', 'Pas maintenant']);
  });

  // Ces cartes ne s'adressent qu'à « je diminue » et « je prépare » : les deux listes s'appliquent.
  it.each(PHRASES)('« %s » : aucun interdit de L3', (texte) => {
    for (const mot of [...INTERDITS_TOUS, ...INTERDITS_DIMINUE_PREPARE]) expect(normal(texte)).not.toContain(mot);
  });

  it('les listes importées sont bien celles de S8 (non vides)', () => {
    expect(INTERDITS_TOUS).toContain('%');
    expect(INTERDITS_DIMINUE_PREPARE).toContain('santé');
  });
});

// ---------------------------------------------------------------------------------------
// Rendus
// ---------------------------------------------------------------------------------------

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');
}

function rendre(etat: EtatObjectif): string {
  return renderToStaticMarkup(
    createElement(CartesSuivi, {
      etat,
      jour: JOUR,
      ecritureImpossible: false,
      modifier: () => ({ ok: true }),
      choisir: () => ({ ok: true }),
      onOuvrirMonObjectif: rien,
    }),
  );
}

describe('CartesSuivi rendue', () => {
  it('rien à montrer : aucun balisage', () => {
    expect(rendre(vide())).toBe('');
    expect(rendre(diminue(2))).toBe('');
  });

  it('question de la semaine : pré-remplie avec la dernière réponse, deux sorties, aucune autre carte', () => {
    const html = rendre(enregistrerChiffreSemaine(diminue(20), 9, decaler(JOUR, -8)));
    const t = texte(html);
    expect(t).toContain(QUESTION_SEMAINE);
    expect(html).toContain('value="9"');
    expect(t).toContain('Valider');
    expect(t).toContain(PAS_CETTE_SEMAINE);
    expect(t).not.toContain(RAPPEL_ARRET);
    expect(t).not.toContain(JOUR_CHOISI);
    // Une seule question : pas de seconde question sur les journées entières.
    expect(t).not.toContain('journées entières');
  });

  it('question de la semaine sans chiffre donné : champ vide', () => {
    const html = rendre(activerSuiviHebdo(prepare(decaler(JOUR, 9)), true));
    expect(texte(html)).toContain(QUESTION_SEMAINE);
    expect(html).toContain('value=""');
  });

  it('jour choisi : la phrase et les trois réponses, rien de plus, même date passée', () => {
    for (const e of [prepare(JOUR), prepare(decaler(JOUR, -12))]) {
      const t = texte(rendre(e));
      expect(t).toContain(JOUR_CHOISI);
      for (const b of [J_ARRETE_AUJOURD_HUI, CHOISIR_UNE_AUTRE_DATE, JE_DIMINUE_POUR_L_INSTANT]) expect(t).toContain(b);
      expect(t).not.toMatch(/deviez|retard|manqu|dépass/i);
    }
  });

  it('rappel de l\'arrêt : le texte et les deux boutons', () => {
    const t = texte(rendre(avecJournees(diminue(3), 3)));
    expect(t).toContain(RAPPEL_ARRET);
    expect(t).toContain(PREPARER_UN_ARRET);
    expect(t).toContain(PAS_MAINTENANT);
  });

  it('aucune des trois cartes ne contient de pourcentage ni de réaction au chiffre', () => {
    const rendus = [
      rendre(diminue(10)),
      rendre(prepare(JOUR)),
      rendre(avecJournees(diminue(3), 3)),
    ].map(texte);
    for (const t of rendus) expect(t).not.toMatch(/%|bravo|attention|félicit|baiss|monté/i);
  });
});

// ---------------------------------------------------------------------------------------
// Aujourd'hui, avec un stockage simulé (jour réel : l'état est calculé depuis aujourd'hui)
// ---------------------------------------------------------------------------------------

function simulerStockage(etat: EtatObjectif) {
  const m = new Map<string, string>([[CLE_OBJECTIF, JSON.stringify(etat)]]);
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

function accueil(): string {
  return texte(
    renderToStaticMarkup(
      createElement(Aujourdhui, {
        onEnvie: rien,
        onNoter: rien,
        onOuvrirFiche: rien,
        onOuvrirOutil: rien,
        onOuvrirParcours: rien,
        onOuvrirMonObjectif: rien,
      }),
    ),
  );
}

describe("Aujourd'hui : les cartes de suivi sous le repère, une seule à la fois", () => {
  const aujourdhui = jourLocal(new Date());

  it('jour choisi : sous le repère, après les deux gestes', () => {
    simulerStockage(prepare(aujourdhui));
    const t = accueil();
    expect(t).toContain(JOUR_CHOISI);
    expect(t.indexOf('Noter une cigarette')).toBeLessThan(t.indexOf('Mon arrêt'));
    expect(t.indexOf('Mon arrêt')).toBeLessThan(t.indexOf(JOUR_CHOISI));
    expect(t).not.toContain(QUESTION_SEMAINE);
  });

  it('question de la semaine due, rappel dû aussi : la question seule', () => {
    simulerStockage(avecJournees(diminue(10, aujourdhui), 3, aujourdhui));
    const t = accueil();
    expect(t).toContain(QUESTION_SEMAINE);
    expect(t).not.toContain(RAPPEL_ARRET);
  });

  it('rien de dû : aucune carte de suivi', () => {
    simulerStockage(diminue(1, aujourdhui));
    const t = accueil();
    for (const p of [QUESTION_SEMAINE, JOUR_CHOISI, RAPPEL_ARRET]) expect(t).not.toContain(p);
    expect(t).toContain('15 au départ');
  });

  it("sans objectif : ni repère ni carte de suivi", () => {
    simulerStockage(vide());
    const t = accueil();
    for (const p of [QUESTION_SEMAINE, JOUR_CHOISI, RAPPEL_ARRET]) expect(t).not.toContain(p);
  });
});
