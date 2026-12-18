/**
 * Mon parcours en chemin de pierres (P16/S4 ; P18/S2, planche 4) : l'état des pierres (logique pure),
 * puis le rendu de la racine avec un stockage simulé et la date du jour fixée au 11 décembre 2026 —
 * l'ordre des pierres, le premier jour, l'état de chacune dans trois jeux de données, niveau et points repliés, le réglage
 * « Afficher mes points et niveaux » à faux, chaque bloc de l'ancienne racine retrouvé, les numéros
 * d'aide sur la page et le reste d'« À propos » derrière la roue.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_COMPAGNON, etatCompagnonVide, type EtatCompagnon } from '../monCompagnon/etat';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { LignePremiersPas } from '../ouverture/CartePremiersPas';
import { MES_PREMIERS_PAS } from '../ouverture/premiersPas';
import CarteNiveau, { AFFICHER_POINTS } from '../progression/CarteNiveau';
import { CLE_PROGRESSION, etatVide, type EtatProgression } from '../progression/gestes';
import { ATTENTE_VICTOIRES, CHOISIR_MES_REPERES, J_AI_LAISSE_PASSER, TITRE_CHOIX_REPERES } from '../progression/victoires';
import { REMARQUE_TITRE } from '../envie/textes';
import MonParcours, {
  A_ESSAYER,
  CE_QUE_J_AI_FAIT,
  etatPierres,
  IL_GRANDIT_AVEC_VOS_PAS,
  MOT_ETAT_PIERRE,
  PIERRES,
  pierresFaites,
  type EtatPierre,
  type Pierre,
} from './MonParcours';
import Reglages from './Reglages';

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

// ---------------------------------------------------------------------------------------
// etatPierres / pierresFaites — logique pure
// ---------------------------------------------------------------------------------------

function faites(patch: Partial<Record<Pierre, boolean>>): Record<Pierre, boolean> {
  return { objectif: false, carnet: false, defi: false, fait: false, compagnon: false, ...patch };
}

describe('etatPierres — la pierre claire est le prochain pas, les vertes ce qui est fait', () => {
  it('rien de fait : l\'objectif est le prochain pas, les autres à venir', () => {
    expect(etatPierres(faites({}))).toEqual({ objectif: 'ici', carnet: 'a-venir', defi: 'a-venir', fait: 'a-venir', compagnon: 'a-venir' });
  });

  it('pas d\'objectif : il reste le prochain pas, même si tout le reste est fait', () => {
    expect(etatPierres(faites({ carnet: true, defi: true, fait: true, compagnon: true }))).toEqual({
      objectif: 'ici',
      carnet: 'faite',
      defi: 'faite',
      fait: 'faite',
      compagnon: 'faite',
    });
  });

  it('objectif choisi : le prochain pas est la première pierre non faite', () => {
    expect(etatPierres(faites({ objectif: true }))).toEqual({
      objectif: 'faite',
      carnet: 'ici',
      defi: 'a-venir',
      fait: 'a-venir',
      compagnon: 'a-venir',
    });
    expect(etatPierres(faites({ objectif: true, carnet: true, defi: true, compagnon: true }))).toEqual({
      objectif: 'faite',
      carnet: 'faite',
      defi: 'faite',
      fait: 'ici',
      compagnon: 'faite',
    });
    expect(etatPierres(faites({ objectif: true, carnet: true }))).toMatchObject({ defi: 'ici', fait: 'a-venir' });
  });

  it('tout est fait : aucune pierre claire', () => {
    const tout = etatPierres(faites({ objectif: true, carnet: true, defi: true, fait: true, compagnon: true }));
    expect(Object.values(tout)).toEqual(['faite', 'faite', 'faite', 'faite', 'faite']);
  });

  it('au plus une pierre claire, quel que soit le jeu de gestes', () => {
    for (let masque = 0; masque < 2 ** PIERRES.length; masque++) {
      const f = faites(Object.fromEntries(PIERRES.map((p, i) => [p, (masque & (1 << i)) !== 0])));
      const ici = Object.values(etatPierres(f)).filter((e) => e === 'ici');
      expect(ici.length).toBeLessThanOrEqual(1);
    }
  });
});

describe('pierresFaites — le geste de chaque pierre a-t-il eu lieu au moins une fois ?', () => {
  const vide = { objectif: null, journeesSansTabac: [], entreesCarnet: [], gestes: etatVide(), compagnonChoisi: false };

  it('rien : aucune pierre faite', () => {
    expect(pierresFaites(vide)).toEqual(faites({}));
  });

  it('carnet : une cigarette notée, ou une journée sans tabac marquée', () => {
    expect(pierresFaites({ ...vide, entreesCarnet: [{ id: 'a', dateHeure: '2026-10-01T08:00', contexte: '', ressenti: '' }] }).carnet).toBe(true);
    expect(pierresFaites({ ...vide, journeesSansTabac: ['2026-12-10'] }).carnet).toBe(true);
  });

  it('« À essayer » : un défi fait', () => {
    expect(pierresFaites({ ...vide, gestes: { ...etatVide(), defisFaits: 1 } }).defi).toBe(true);
  });

  it('« Ce que j\'ai fait » : un outil mené au bout, ou une envie traversée', () => {
    expect(pierresFaites({ ...vide, gestes: { ...etatVide(), outils: { 'outil-respiration': 1 } } }).fait).toBe(true);
    expect(pierresFaites({ ...vide, gestes: { ...etatVide(), enviesTraversees: 1 } }).fait).toBe(true);
    // Un défi relevé ou un point du jour ne sont pas ce geste-là.
    const autresGestes: EtatProgression = { ...etatVide(), defisFaits: 2, pointsDuJour: 3 };
    expect(pierresFaites({ ...vide, gestes: autresGestes }).fait).toBe(false);
  });

  it('objectif et compagnon : choisis', () => {
    expect(pierresFaites({ ...vide, objectif: 'diminue', compagnonChoisi: true })).toEqual(faites({ objectif: true, compagnon: true }));
  });
});

// ---------------------------------------------------------------------------------------
// Rendu de la racine
// ---------------------------------------------------------------------------------------

/** Niveau 3, 86 points, des outils et des envies traversées, quatre phrases (exemple de `progression/rendu.test.ts`). */
const GESTES: EtatProgression = {
  ...etatVide(),
  enviesTraversees: 9,
  enviesAyantRapporte: 9,
  outils: { 'outil-surfer': 2, 'outil-respiration': 1, 'outil-plan-secours': 1, 'outil-phrase-refus': 1, 'outil-recompense': 1 },
  outilsHorsEnvie: 6,
  defisFaits: 3,
  pointsDuJour: 10,
  phrases: [{ id: 'p1', texte: "Ce qui m'a aidé : marcher", date: '2026-12-01T09:00:00.000Z' }],
  phrasesEcrites: 4,
  dernierNiveauAnnonce: 3,
};

const ARRETE: EtatObjectif = {
  ...OBJECTIF_VIDE,
  journeesSansTabac: [],
  silences: {},
  objectif: 'arrete',
  choisiLe: '2026-11-28',
  dateArret: '2026-11-28',
};

const CIGARETTE = { id: 'c1', dateHeure: '2026-12-10T09:30', contexte: '', ressenti: '' };

function compagnon(patch: Partial<EtatCompagnon>): EtatCompagnon {
  return { ...etatCompagnonVide(), ...patch };
}

function simulerStockage(donnees: {
  progression?: EtatProgression;
  objectif?: EtatObjectif;
  carnet?: unknown[];
  compagnon?: EtatCompagnon;
}) {
  const m = new Map<string, string>([[CLE_CARNET, JSON.stringify(donnees.carnet ?? [])]]);
  if (donnees.progression) m.set(CLE_PROGRESSION, JSON.stringify(donnees.progression));
  if (donnees.objectif) m.set(CLE_OBJECTIF, JSON.stringify(donnees.objectif));
  if (donnees.compagnon) m.set(CLE_COMPAGNON, JSON.stringify(donnees.compagnon));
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

function parcours(deplie = false): string {
  return renderToStaticMarkup(
    <MonParcours
      onOuvrirReglages={rien}
      onOuvrirMonObjectif={rien}
      onOuvrirOutil={rien}
      onOuvrirComprendre={rien}
      onOuvrirVictoires={rien}
      onOuvrirCompagnon={rien}
      onNoter={rien}
      onOuvrirCarnet={rien}
      accuse={<p data-accuse-essai>accusé</p>}
      pointsDeplies={deplie}
    />,
  );
}

/** Texte visible, apostrophes et espaces normalisées. */
function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[\s  ]+/g, ' ');
}

/** Les pierres du rendu, dans l'ordre : leur nom et leur état. */
function pierres(html: string): [string, string][] {
  return [...html.matchAll(/data-pierre="([\w-]+)" data-etat-pierre="([\w-]+)"/g)].map((m) => [m[1], m[2]]);
}

/** Un chiffre de points, au singulier ou au pluriel (« afficher mes points » n'en est pas un). */
const CHIFFRE_POINTS = /\d+ points?\b/;

afterEach(() => {
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(JOUR);
}

describe('Le chemin : ses pierres, dans l\'ordre', () => {
  it('objectif, carnet, à essayer, ce que j\'ai fait, compagnon — chacune avec son mot de tête', () => {
    aujourdhui();
    simulerStockage({ progression: GESTES, objectif: ARRETE, compagnon: compagnon({ choisi: 'plante-1' }) });
    const html = parcours();
    expect(pierres(html).map(([p]) => p)).toEqual([...PIERRES]);
    expect(PIERRES).toEqual(['objectif', 'carnet', 'defi', 'fait', 'compagnon']);
    // La couleur n'est jamais le seul signal : chaque pierre porte un mot lisible.
    const etats = pierres(html).map(([, e]) => e as EtatPierre);
    for (const e of etats.filter((e) => e !== 'a-venir')) expect(texte(html)).toContain(MOT_ETAT_PIERRE[e]);
    // Le contenu de chaque pierre est dans la bonne pierre.
    const debut = (p: Pierre) => html.indexOf(`data-pierre="${p}"`);
    const t = (s: string) => html.indexOf(s);
    expect(debut('objectif')).toBeLessThan(t('Changer d&#x27;objectif'));
    expect(t('Changer d&#x27;objectif')).toBeLessThan(debut('carnet'));
    expect(debut('carnet')).toBeLessThan(t('>Mon carnet</h2>'));
    expect(debut('carnet')).toBeLessThan(t('data-accuse-essai'));
    expect(t('data-accuse-essai')).toBeLessThan(debut('defi'));
    expect(debut('defi')).toBeLessThan(t(A_ESSAYER));
    expect(t(A_ESSAYER)).toBeLessThan(t(MES_PREMIERS_PAS));
    expect(t(MES_PREMIERS_PAS)).toBeLessThan(t('id="defis-titre"'));
    expect(t('id="defis-titre"')).toBeLessThan(debut('fait'));
    expect(debut('fait')).toBeLessThan(t('Ce que j&#x27;ai fait'));
    expect(t('Mes victoires')).toBeLessThan(debut('compagnon'));
    expect(debut('compagnon')).toBeLessThan(t('>Mon compagnon</h2>'));
  });

  it('« Fait » (objectif posé), « Prochain pas » (carnet), « À essayer » (défi), « Ce que j\'ai fait » : les mots de tête de la planche 4', () => {
    aujourdhui();
    simulerStockage({ objectif: ARRETE });
    const t = texte(parcours());
    const ordre = ['Fait', 'Prochain pas', A_ESSAYER, CE_QUE_J_AI_FAIT].map((m) => t.indexOf(m));
    expect(ordre.every((i) => i >= 0), JSON.stringify(ordre)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    expect(t).toContain('Mon carnet Aucune cigarette notée ces 7 derniers jours.');
  });
});

describe('Le premier jour (P18/S2, planche 4)', () => {
  /** Objectif posé, rien d'autre : ni geste, ni point, ni compagnon. */
  function premierJour(objectif: EtatObjectif = ARRETE): string {
    aujourdhui();
    simulerStockage({ objectif });
    return parcours();
  }

  /** Le contenu de la pierre « Ce que j'ai fait », seul. */
  function ceQueJaiFait(html: string): string {
    const debut = html.indexOf('data-pierre="fait"');
    const fin = html.indexOf('</li>', debut);
    return html.slice(debut, fin);
  }

  it("« Ce que j'ai fait » ne contient ni premier pas ni défi : la phrase d'attente, et « J'ai tenu face à une envie, sans l'app »", () => {
    const html = premierJour();
    const fait = ceQueJaiFait(html);
    expect(texte(fait)).toContain(CE_QUE_J_AI_FAIT);
    expect(texte(fait)).toContain(ATTENTE_VICTOIRES);
    expect(texte(fait)).toContain(J_AI_LAISSE_PASSER);
    expect(J_AI_LAISSE_PASSER).toBe("J'ai tenu face à une envie, sans l'app");
    expect(fait).not.toContain(MES_PREMIERS_PAS);
    expect(fait).not.toContain('defis-titre');
    expect(texte(fait)).not.toMatch(/défi/i);
    expect(texte(fait)).not.toContain('Mes victoires');
    // Les premiers pas et le défi sont sous « À essayer ».
    expect(texte(html)).toContain(MES_PREMIERS_PAS);
    expect(html).toContain('id="defis-titre"');
  });

  it('« À venir » au plus une fois, avec ou sans objectif (la planche : « je prépare », date choisie)', () => {
    const prepare: EtatObjectif = { ...ARRETE, objectif: 'prepare', dateArret: undefined, datePrevue: '2026-12-28' };
    for (const html of [premierJour(prepare), premierJour({ ...ARRETE, objectif: 'diminue', dateArret: undefined }), (aujourdhui(), simulerStockage({}), parcours())]) {
      expect(texte(html).split(MOT_ETAT_PIERRE['a-venir']).length - 1).toBeLessThanOrEqual(1);
    }
    // « J'ai arrêté » : les seuls « À venir » sont ceux des repères de santé, aucun sur les pierres.
    const arrete = premierJour();
    const tetes = [...arrete.matchAll(/data-etat-pierre="[\w-]+">(?:<span[^>]*>(?:<svg[\s\S]*?<\/svg>)?<\/span>)?<(?:span|h2)[^>]*>([^<]*)</g)].map((m) => m[1].replace(/&#x27;/g, "'"));
    expect(tetes).toEqual(['Fait', 'Prochain pas', A_ESSAYER, CE_QUE_J_AI_FAIT]);
  });

  it('« Niveau » absent à 0 point (ni compagnon, ni niveau) ; présent après un point', () => {
    const avant = texte(premierJour());
    expect(avant).not.toMatch(/Niveau/);
    expect(avant).not.toContain('Mon compagnon');
    aujourdhui();
    simulerStockage({ objectif: ARRETE, progression: { ...etatVide(), enviesTraversees: 1, enviesAyantRapporte: 1 } });
    const apres = texte(parcours());
    expect(apres).toMatch(/Niveau 1/);
    expect(apres).toContain('Mon compagnon');
    // Un point : « Ce que j'ai fait » montre ce qui est fait, plus la phrase d'attente.
    expect(apres).toContain('1 envie traversée');
    expect(apres).not.toContain(ATTENTE_VICTOIRES);
  });

  it('« Choisir mes repères » sous « Ce que je veux voir en ouvrant l\'app »', () => {
    const t = texte(premierJour());
    expect(t).toContain(`${TITRE_CHOIX_REPERES} ${CHOISIR_MES_REPERES}`);
  });

  it('sans objectif : pas de pierre « À essayer » ; « je n\'y suis pas encore » : les premiers pas, pas de défi', () => {
    aujourdhui();
    simulerStockage({});
    expect(pierres(parcours()).map(([p]) => p)).toEqual(['objectif', 'carnet', 'fait']);
    const reflexion = premierJour({ ...ARRETE, objectif: 'reflexion', dateArret: undefined });
    expect(texte(reflexion)).toContain(`${A_ESSAYER} ${MES_PREMIERS_PAS}`);
    expect(reflexion).not.toContain('id="defis-titre"');
  });
});

describe('L\'état de chaque pierre, dans trois jeux de données', () => {
  it('sans aucune donnée : l\'objectif est la pierre claire, les autres à venir ; ni « À essayer » ni compagnon', () => {
    aujourdhui();
    simulerStockage({});
    expect(pierres(parcours())).toEqual([
      ['objectif', 'ici'],
      ['carnet', 'a-venir'],
      ['fait', 'a-venir'],
    ]);
  });

  it('objectif, carnet et compagnon : trois pierres vertes, « À essayer » est le prochain pas', () => {
    aujourdhui();
    simulerStockage({ objectif: ARRETE, carnet: [CIGARETTE], compagnon: compagnon({ choisi: 'plante-1' }) });
    const html = parcours();
    expect(pierres(html)).toEqual([
      ['objectif', 'faite'],
      ['carnet', 'faite'],
      ['defi', 'ici'],
      ['fait', 'a-venir'],
      ['compagnon', 'faite'],
    ]);
    expect(texte(html).split(MOT_ETAT_PIERRE.faite).length - 1).toBeGreaterThanOrEqual(3);
  });

  it('réglage « Afficher mes points et niveaux » à faux, sans objectif, avec des gestes : l\'objectif reste la pierre claire', () => {
    aujourdhui();
    simulerStockage({ progression: { ...GESTES, afficherPoints: false } });
    expect(pierres(parcours())).toEqual([
      ['objectif', 'ici'],
      ['carnet', 'a-venir'],
      ['fait', 'faite'],
      ['compagnon', 'a-venir'],
    ]);
  });
});

describe('Le compagnon en figure principale, niveau et points repliés', () => {
  it('replié par défaut : « Niveau 3 · afficher mes points », aucun chiffre de points, ni jauge, ni réglage', () => {
    aujourdhui();
    simulerStockage({ progression: GESTES, objectif: ARRETE, compagnon: compagnon({ choisi: 'plante-1' }) });
    const html = parcours();
    const t = texte(html);
    expect(t).toContain(`Mon compagnon ${IL_GRANDIT_AVEC_VOS_PAS}`);
    expect(html).toContain('aria-label="Votre compagnon');
    expect(t).toContain('Niveau 3 · afficher mes points');
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*>\s*<span>Niveau 3 · afficher mes points/);
    expect(t).not.toMatch(CHIFFRE_POINTS);
    expect(html).not.toContain('role="progressbar"');
    expect(t).not.toContain(AFFICHER_POINTS);
  });

  it('déplié : les points, la jauge, le seuil suivant et le réglage', () => {
    aujourdhui();
    simulerStockage({ progression: GESTES, objectif: ARRETE });
    const html = parcours(true);
    const t = texte(html);
    expect(html).toMatch(/aria-expanded="true"[^>]*>\s*<span>Niveau 3 · afficher mes points/);
    expect(t).toContain('Niveau 3 86 points');
    expect(html).toContain('role="progressbar"');
    expect(t).toContain('Prochain niveau à 175 points');
    expect(t).toContain(AFFICHER_POINTS);
  });

  it('réglage à faux : ni niveau ni chiffre de points, même déplié ; le réglage reste sous la main', () => {
    aujourdhui();
    simulerStockage({ progression: { ...GESTES, afficherPoints: false }, compagnon: compagnon({ choisi: 'lieu-6' }) });
    for (const deplie of [false, true]) {
      const html = parcours(deplie);
      const t = texte(html);
      expect(t, `déplié : ${deplie}`).not.toMatch(CHIFFRE_POINTS);
      expect(t).not.toMatch(/niveau\s*\d/i);
      expect(html).not.toContain('role="progressbar"');
      expect(t).toContain(AFFICHER_POINTS);
      expect(html).toContain('aria-label="Votre compagnon, un voilier"');
    }
  });

  it('la carte seule, dépliée d\'emblée, réglage à faux : aucun chiffre ; réglage à vrai : les chiffres', () => {
    const p = { points: 86, niveau: 3, seuilNiveau: 75, seuilSuivant: 175 };
    const masquee = texte(renderToStaticMarkup(<CarteNiveau progression={p} afficher={false} onReglage={rien} deplieeAuDepart />));
    expect(masquee).not.toMatch(CHIFFRE_POINTS);
    expect(masquee).not.toMatch(/niveau\s*\d/i);
    expect(masquee).toContain(AFFICHER_POINTS);
    const affichee = texte(renderToStaticMarkup(<CarteNiveau progression={p} afficher onReglage={rien} deplieeAuDepart />));
    expect(affichee).toContain('86 points');
  });
});

describe('Rien n\'est perdu : chaque bloc de l\'ancienne racine est sur le chemin ou sous lui', () => {
  it('tous les blocs, à leur place ; profil, données et « À propos » derrière la roue', () => {
    aujourdhui();
    simulerStockage({ progression: GESTES, objectif: ARRETE, carnet: [CIGARETTE], compagnon: compagnon({ choisi: 'abstrait-1' }) });
    const html = parcours();
    const t = texte(html);
    const surLeChemin = [
      "Changer d'objectif",
      '13 jours depuis mon arrêt',
      'Mon carnet',
      'Noter une cigarette',
      'Voir mon carnet',
      A_ESSAYER,
      MES_PREMIERS_PAS,
      CE_QUE_J_AI_FAIT,
      '9 envies traversées',
      J_AI_LAISSE_PASSER,
      'Mes victoires',
      'Mon compagnon',
      'Changer de compagnon',
      'Niveau 3',
    ];
    const sousLeChemin = [TITRE_CHOIX_REPERES, REMARQUE_TITRE, "Ce qui m'a aidé : marcher", '3114', '39 89'];
    for (const bloc of [...surLeChemin, ...sousLeChemin]) expect(t, bloc).toContain(bloc);
    expect(html).toContain('id="defis-titre"');
    expect(html).toContain('aria-label="Votre compagnon');
    // L'ordre : le chemin d'abord, dans l'ordre des pierres, puis ce qui est sous lui.
    const ordre = [...surLeChemin, ...sousLeChemin].map((b) => t.indexOf(b));
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    expect(html.lastIndexOf('</ol>')).toBeLessThan(html.indexOf('data-numeros-aide'));
    // Derrière la roue : ni Mon profil, ni Mes données, ni « À propos » à l'écran ; la roue le dit.
    for (const derriere of ['Mon profil', 'Mes données', 'À propos', 'Revoir la présentation']) expect(t).not.toContain(derriere);
    expect(html).toContain('aria-label="Réglages : Mon profil, Mes données, À propos"');
  });

  it('les numéros d\'aide sont sur la racine de Mon parcours, en permanence, chacun en lien d\'appel', () => {
    aujourdhui();
    simulerStockage({});
    const html = parcours();
    for (const [tel, affichage] of [
      ['tel:3114', '3114'],
      ['tel:15', '15'],
      ['tel:112', '112'],
      ['tel:3989', '39 89'],
    ]) {
      expect(html).toContain(`href="${tel}">${affichage}</a>`);
    }
    // Hors de tout bloc replié : ils se voient sans geste.
    const aide = html.slice(html.indexOf('data-numeros-aide'));
    expect(aide).toContain('tel:3114');
    expect(html.slice(0, html.indexOf('data-numeros-aide'))).not.toMatch(/<details[^>]*>(?:(?!<\/details>)[\s\S])*$/);
  });

  it('derrière la roue : Mon profil, Mes données, « À propos » et « Revoir la présentation » — sans les numéros', () => {
    const html = renderToStaticMarkup(<Reglages onBack={rien} onOuvrirProfil={rien} onOuvrirDonnees={rien} onRevoirPresentation={rien} />);
    const t = texte(html);
    expect(html).toMatch(/<h1[^>]*>Réglages<\/h1>/);
    const ordre = ['Mon profil', 'Mes données', 'À propos', "Cette application réunit des informations", 'Revoir la présentation'].map((x) =>
      t.indexOf(x),
    );
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    expect(html).not.toContain('tel:');
  });
});

// ---------------------------------------------------------------------------------------
// « Je n'y suis pas encore » (P18/S1)
// ---------------------------------------------------------------------------------------

describe("Mon parcours — « Je n'y suis pas encore »", () => {
  const REFLEXION: EtatObjectif = {
    ...OBJECTIF_VIDE,
    journeesSansTabac: [],
    silences: {},
    objectif: 'reflexion',
    choisiLe: '2026-12-01',
    revueLe: '2026-12-01',
  };

  it('le même repère qu\'Aujourd\'hui, à la place du compte à rebours ; « Mes premiers pas » ; aucun élément d\'arrêt', () => {
    aujourdhui();
    simulerStockage({ objectif: REFLEXION, progression: GESTES });
    const html = parcours();
    const t = texte(html);
    expect(html).toContain('data-repere="reflexion"');
    expect(t).toContain("Je n'y suis pas encore");
    expect(t).toContain("Prenez le temps qu'il faut. Rien ne presse ici.");
    expect(t).toContain('Changer de réponse');
    expect(t).toContain(MES_PREMIERS_PAS);
    // Un seul chemin vers « Mon objectif » : le repère, pas de « Changer d'objectif » à côté.
    expect(t).not.toContain("Changer d'objectif");
    for (const motif of [/depuis mon arrêt/i, /Mon arrêt/, /au départ/, /Pas encore de date/, /journées? sans tabac/i, /\bdans \d+ jours?\b/]) {
      expect(t, String(motif)).not.toMatch(motif);
    }
    // Aucun défi, aucun repère à épingler.
    expect(html).not.toContain('id="defis-titre"');
    expect(t).not.toContain(TITRE_CHOIX_REPERES);
  });

  it('les trois pas, une fois « Mes premiers pas » ouvert, sans un mot sur ce que le tabac apporte', () => {
    aujourdhui();
    simulerStockage({ objectif: REFLEXION });
    const t = texte(
      renderToStaticMarkup(
        <LignePremiersPas
          ouvertAuDepart
          objectif="reflexion"
          etat={REFLEXION}
          jour="2026-12-11"
          onOuvrirMonObjectif={rien}
          onOuvrirOutil={rien}
          onOuvrirComprendre={rien}
          onOuvrirDossier={rien}
          onOuvrirModule={rien}
        />,
      ),
    );
    for (const pas of ['Ce qui compte pour moi', "Ce qui m'inquiète", 'Comprendre ma dépendance']) expect(t).toContain(pas);
    expect(t).not.toMatch(/m'apporte|avantages|inconvénients/i);
  });
});
