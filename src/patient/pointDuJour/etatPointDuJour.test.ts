import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import { aujourdhui } from '../objectif/useObjectif';
import PointDuJour from './PointDuJour';
import { CLE_PROGRESSION, ecrireProgression, etatVide as progressionVide, lireProgression } from '../progression/gestes';
import {
  CLE_POINT_DU_JOUR,
  CONFIANCES,
  HUMEURS,
  HUMEUR_TRES_MAL,
  MESSAGE_TRES_MAL,
  NUMEROS_AIDE,
  aRepondu,
  aideAffichee,
  ecrirePointDuJour,
  estDu,
  etatVide,
  lignesAide,
  lirePointDuJour,
  normaliser,
  passer,
  passerEtGarder,
  repondre,
  repondreEtGarder,
  type EtatPointDuJour,
  type SegmentAide,
} from './etatPointDuJour';

/** Faux `localStorage` minimal (même forme que dans `gestes.test.ts`) ; `plein` fait lever `setItem`. */
class FakeStorage {
  store = new Map<string, string>();
  plein = false;
  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    if (this.plein) throw new Error('QuotaExceededError');
    this.store.set(key, value);
  }
  removeItem(key: string): void {
    this.store.delete(key);
  }
  get length(): number {
    return this.store.size;
  }
  key(i: number): string | null {
    return [...this.store.keys()][i] ?? null;
  }
}

const g = globalThis as unknown as { localStorage?: unknown };
const original = g.localStorage;
let fake: FakeStorage;

beforeEach(() => {
  fake = new FakeStorage();
  g.localStorage = fake;
});

afterEach(() => {
  if (original === undefined) delete g.localStorage;
  else g.localStorage = original;
});

const J1 = '2026-12-11';
const J2 = '2026-12-12';

describe('textes', () => {
  it('cinq réponses par question, mot pour mot (§O point 1)', () => {
    expect([...HUMEURS]).toEqual(['Très mal', 'Pas très bien', 'Comme ci, comme ça', 'Bien', 'Très bien']);
    expect([...CONFIANCES]).toEqual(['Pas du tout', 'Un peu', 'Moyennement', 'Assez', 'Tout à fait']);
    expect(HUMEURS[HUMEUR_TRES_MAL]).toBe('Très mal');
  });

  it('le message devant « Très mal » : l’humeur d’après la décision du 2026-12-22, la suite du §O point 3', () => {
    expect(MESSAGE_TRES_MAL).toBe(
      "Les premières semaines, l'humeur peut être plus fragile : c'est un signe de manque, et il passe. Ensuite, les personnes qui ont arrêté se sentent en général moins anxieuses et moins tristes qu'avant. Si vous vous sentez très mal, ou depuis plusieurs jours, parlez-en à votre médecin.",
    );
  });

  it('le point du jour rendu sur « Très mal » : la phrase neuve, puis le 3114 en lien d’appel', () => {
    ecrirePointDuJour(repondre(etatVide(), aujourdhui(), HUMEUR_TRES_MAL, null).etat);
    const html = renderToStaticMarkup(createElement(PointDuJour)).replace(/&#x27;/g, "'");
    const phrase = html.indexOf(MESSAGE_TRES_MAL);
    expect(phrase).toBeGreaterThan(-1);
    expect(html.indexOf('href="tel:3114"')).toBeGreaterThan(phrase);
  });
});

describe('numéros d\'aide', () => {
  function texte(lignes: SegmentAide[][]): string[] {
    return lignes.map((l) => l.map((s) => (typeof s === 'string' ? s : s.affichage)).join(''));
  }

  it('les quatre numéros sont marqués vérifiés (fichier de sources de S5) et sont des liens d\'appel', () => {
    for (const n of Object.values(NUMEROS_AIDE)) {
      expect(n.verifie).toBe(true);
      expect(n.tel.startsWith('tel:')).toBe(true);
    }
    expect(NUMEROS_AIDE.suicide.tel).toBe('tel:3114');
    expect(NUMEROS_AIDE.samu.tel).toBe('tel:15');
    expect(NUMEROS_AIDE.urgences.tel).toBe('tel:112');
    expect(NUMEROS_AIDE.tabacInfoService.tel).toBe('tel:3989');
  });

  it('les phrases validées, mot pour mot', () => {
    expect(texte(lignesAide())).toEqual([
      "Si vous avez des idées noires : appelez le 3114, gratuit, jour et nuit. En cas de danger immédiat : le 15 ou le 112.",
      'Pour parler de votre tabac : Tabac Info Service, 39 89.',
    ]);
  });

  it('un numéro non vérifié est omis et la phrase se recompose sans lui', () => {
    const sans3114 = { ...NUMEROS_AIDE, suicide: { ...NUMEROS_AIDE.suicide, verifie: false } };
    expect(texte(lignesAide(sans3114))[0]).toBe('En cas de danger immédiat : le 15 ou le 112.');

    const sans112 = { ...NUMEROS_AIDE, urgences: { ...NUMEROS_AIDE.urgences, verifie: false } };
    expect(texte(lignesAide(sans112))[0]).toBe(
      'Si vous avez des idées noires : appelez le 3114, gratuit, jour et nuit. En cas de danger immédiat : le 15.',
    );

    const sansTis = { ...NUMEROS_AIDE, tabacInfoService: { ...NUMEROS_AIDE.tabacInfoService, verifie: false } };
    expect(lignesAide(sansTis)).toHaveLength(1);

    const aucun = {
      suicide: { ...NUMEROS_AIDE.suicide, verifie: false },
      samu: { ...NUMEROS_AIDE.samu, verifie: false },
      urgences: { ...NUMEROS_AIDE.urgences, verifie: false },
      tabacInfoService: { ...NUMEROS_AIDE.tabacInfoService, verifie: false },
    };
    expect(lignesAide(aucun)).toEqual([]);
  });
});

describe('règles', () => {
  it('sans rien d\'écrit, la ligne est due', () => {
    expect(estDu(etatVide(), J1)).toBe(true);
    expect(aRepondu(etatVide(), J1)).toBe(false);
  });

  it('une réponse à une seule des deux questions suffit, et compte une fois', () => {
    const a = repondre(etatVide(), J1, 3, null);
    expect(a.compte).toBe(true);
    expect(a.etat).toEqual({ jour: J1, humeur: 3, confiance: null, passe: false });
    const b = repondre(etatVide(), J1, null, 2);
    expect(b.compte).toBe(true);
    expect(b.etat).toEqual({ jour: J1, humeur: null, confiance: 2, passe: false });
  });

  it('aucune réponse du tout → rien ne change, rien ne compte', () => {
    const e = etatVide();
    const r = repondre(e, J1, null, null);
    expect(r.etat).toBe(e);
    expect(r.compte).toBe(false);
  });

  it('une réponse par jour compte une fois : répondre de nouveau le même jour ne recompte pas', () => {
    const premiere = repondre(etatVide(), J1, 3, 4);
    expect(premiere.compte).toBe(true);
    expect(estDu(premiere.etat, J1)).toBe(false);
    const seconde = repondre(premiere.etat, J1, 1, 1);
    expect(seconde.compte).toBe(false);
  });

  it('le lendemain, la réponse de la veille n\'existe plus dans l\'état : ligne neuve, point recompté', () => {
    const veille = repondre(etatVide(), J1, 0, 4).etat;
    expect(estDu(veille, J2)).toBe(true);
    expect(aideAffichee(veille, J2)).toBe(false);
    const lendemain = repondre(veille, J2, 3, null);
    expect(lendemain.compte).toBe(true);
    expect(lendemain.etat).toEqual({ jour: J2, humeur: 3, confiance: null, passe: false });
    expect(JSON.stringify(lendemain.etat)).not.toContain(J1);
  });

  it('passer : la ligne disparaît le jour même, revient le lendemain, ne touche à aucun compteur', () => {
    const passe = passer(etatVide(), J1);
    expect(passe).toEqual({ jour: J1, humeur: null, confiance: null, passe: true });
    expect(estDu(passe, J1)).toBe(false);
    expect(aRepondu(passe, J1)).toBe(false);
    expect(estDu(passe, J2)).toBe(true);
  });

  it('passer après avoir répondu n\'efface pas la réponse', () => {
    const repondu = repondre(etatVide(), J1, 3, null).etat;
    expect(passer(repondu, J1)).toBe(repondu);
  });

  it('après « Pas aujourd\'hui », une réponse le même jour compte quand même une fois', () => {
    const passe = passer(etatVide(), J1);
    expect(repondre(passe, J1, 4, null).compte).toBe(true);
  });

  it('l\'aide ne s\'affiche que pour « Très mal » répondu aujourd\'hui', () => {
    const tresMal = repondre(etatVide(), J1, HUMEUR_TRES_MAL, null).etat;
    expect(aideAffichee(tresMal, J1)).toBe(true);
    expect(aideAffichee(tresMal, J2)).toBe(false);
    expect(aideAffichee(repondre(etatVide(), J1, 1, 0).etat, J1)).toBe(false);
    expect(aideAffichee(repondre(etatVide(), J1, null, 0).etat, J1)).toBe(false);
    expect(aideAffichee(etatVide(), J1)).toBe(false);
  });
});

describe('lecture défensive', () => {
  it('forme inattendue → état vide', () => {
    expect(normaliser(null)).toEqual(etatVide());
    expect(normaliser([])).toEqual(etatVide());
    expect(normaliser('x')).toEqual(etatVide());
    expect(normaliser({ humeur: 2 })).toEqual(etatVide());
  });

  it('une valeur hors des cinq réponses retombe sur null', () => {
    expect(normaliser({ jour: J1, humeur: 9, confiance: -1, passe: 'oui' })).toEqual({
      jour: J1,
      humeur: null,
      confiance: null,
      passe: false,
    });
  });

  it('JSON illisible sur le disque → état vide', () => {
    fake.store.set(CLE_POINT_DU_JOUR, '{pas du json');
    expect(lirePointDuJour()).toEqual(etatVide());
  });

  it('stockage indisponible → état vide en lecture, échec en écriture', () => {
    delete g.localStorage;
    expect(lirePointDuJour()).toEqual(etatVide());
    expect(ecrirePointDuJour(passer(etatVide(), J1))).toEqual({ ok: false, motif: 'stockage' });
  });
});

describe('écritures, compteur de points du jour, et rien d\'autre', () => {
  it('répondre écrit la réponse du jour et un point du jour dans gestes.ts', () => {
    const { etat, resultat } = repondreEtGarder(etatVide(), J1, 3, 4);
    expect(resultat).toEqual({ ok: true });
    expect(lirePointDuJour()).toEqual(etat);
    expect(lireProgression().pointsDuJour).toBe(1);
  });

  it('une réponse par jour compte une fois, même répétée', () => {
    let etat = etatVide();
    etat = repondreEtGarder(etat, J1, 3, null).etat;
    etat = repondreEtGarder(etat, J1, 3, 2).etat;
    expect(lireProgression().pointsDuJour).toBe(1);
  });

  it('un jour de plus, un point de plus', () => {
    let etat = repondreEtGarder(etatVide(), J1, 3, null).etat;
    etat = repondreEtGarder(etat, J2, null, 1).etat;
    expect(lireProgression().pointsDuJour).toBe(2);
  });

  it('passer n\'écrit aucun compteur : la progression n\'existe même pas sur le disque', () => {
    const { etat, resultat } = passerEtGarder(etatVide(), J1);
    expect(resultat).toEqual({ ok: true });
    expect(etat.passe).toBe(true);
    expect(fake.store.has(CLE_PROGRESSION)).toBe(false);
    expect(lireProgression().pointsDuJour).toBe(0);
  });

  it('passer ne retire rien à un compteur déjà gagné', () => {
    ecrireProgression({ ...progressionVide(), pointsDuJour: 4 });
    passerEtGarder(etatVide(), J1);
    expect(lireProgression().pointsDuJour).toBe(4);
  });

  it('stockage plein : la réponse n\'est pas gardée et le point n\'est pas compté', () => {
    fake.plein = true;
    const { resultat } = repondreEtGarder(etatVide(), J1, 3, null);
    expect(resultat).toEqual({ ok: false, motif: 'stockage' });
    fake.plein = false;
    expect(lirePointDuJour()).toEqual(etatVide());
    expect(lireProgression().pointsDuJour).toBe(0);
  });

  // Anti-raccourci (réponse n° 15) : le test regarde l'état ÉCRIT, pas l'écran.
  it('l\'état écrit ne porte que la réponse du jour : aucune réponse de la veille, aucun jour, aucune liste', () => {
    let etat = repondreEtGarder(etatVide(), J1, HUMEUR_TRES_MAL, 0).etat;
    etat = repondreEtGarder(etat, J2, 3, 4).etat;

    const brut = fake.store.get(CLE_POINT_DU_JOUR)!;
    const ecrit = JSON.parse(brut) as Record<string, unknown>;
    expect(Object.keys(ecrit).sort()).toEqual(['confiance', 'humeur', 'jour', 'passe']);
    expect(ecrit).toEqual({ jour: J2, humeur: 3, confiance: 4, passe: false });
    expect(brut).not.toContain(J1);
    expect(Object.values(ecrit).some((v) => Array.isArray(v) || (typeof v === 'object' && v !== null))).toBe(false);
  });

  it('le compteur de gestes.ts ne porte aucune date de point du jour', () => {
    let etat = repondreEtGarder(etatVide(), J1, 3, null).etat;
    etat = repondreEtGarder(etat, J2, 2, null).etat;
    const brut = fake.store.get(CLE_PROGRESSION)!;
    expect(brut).not.toContain(J1);
    expect(brut).not.toContain(J2);
    expect(lireProgression().pointsDuJour).toBe(2);
  });

  it('un jour passé puis un jour répondu : seule la dernière trace reste', () => {
    let etat = passerEtGarder(etatVide(), J1).etat;
    etat = repondreEtGarder(etat, J2, 1, null).etat;
    expect(JSON.parse(fake.store.get(CLE_POINT_DU_JOUR)!)).toEqual({ jour: J2, humeur: 1, confiance: null, passe: false });
  });
});

describe('export, restauration, effacement', () => {
  function etatRempli(): EtatPointDuJour {
    return repondreEtGarder(etatVide(), J1, 2, 3).etat;
  }

  it('la clé est sous etp.patient.pointDuJour, donc sous le préfixe des données du patient', () => {
    expect(CLE_POINT_DU_JOUR).toBe('etp.patient.pointDuJour');
    expect(CLE_POINT_DU_JOUR.startsWith('etp.')).toBe(true);
  });

  it('la clé est exportée, puis restaurée à l\'identique après un effacement', () => {
    const e = etatRempli();
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    expect(Object.keys(sauvegarde.donnees)).toContain(CLE_POINT_DU_JOUR);
    effacerDonneesPatient();
    expect(lirePointDuJour()).toEqual(etatVide());
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lirePointDuJour()).toEqual(e);
  });

  it('« tout effacer » supprime la clé et le point du jour compté avec elle', () => {
    etatRempli();
    expect(lireProgression().pointsDuJour).toBe(1);
    effacerDonneesPatient();
    expect(fake.store.has(CLE_POINT_DU_JOUR)).toBe(false);
    expect(lirePointDuJour()).toEqual(etatVide());
    expect(lireProgression().pointsDuJour).toBe(0);
  });
});
