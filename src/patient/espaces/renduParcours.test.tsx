/**
 * Mon parcours en trois rubriques (P22/S8, planche 7-A ; chemin de pierres de P16/S4) : l'état des
 * pierres (logique pure), puis le rendu de la racine avec un stockage simulé et la date du jour fixée
 * au 11 décembre 2026 — les rubriques dans l'ordre, les deux cartes repliées (« À essayer », « Mon
 * compagnon »), le premier jour, l'état des pierres, niveau et points repliés, le réglage « Afficher mes points et niveaux » à faux, chaque bloc de l'ancienne racine retrouvé, les numéros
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
  CarteRepliee,
  CE_QUE_J_AI_FAIT,
  dernierEcartNote,
  etatPierres,
  IL_GRANDIT_AVEC_VOS_PAS,
  MON_CARNET,
  MON_COMPAGNON,
  MON_OBJECTIF,
  MOT_ETAT_PIERRE,
  PIERRES,
  pierresFaites,
  type Pierre,
} from './MonParcours';
import Reglages from './Reglages';

const JOUR = new Date(2026, 11, 11, 10, 0);
const rien = () => {};

// ---------------------------------------------------------------------------------------
// etatPierres / pierresFaites — logique pure
// ---------------------------------------------------------------------------------------

function faites(patch: Partial<Record<Pierre, boolean>>): Record<Pierre, boolean> {
  return { objectif: false, carnet: false, fait: false, ...patch };
}

describe('etatPierres — la pierre claire est le prochain pas, les vertes ce qui est fait', () => {
  it('rien de fait : l\'objectif est le prochain pas, les autres à venir', () => {
    expect(etatPierres(faites({}))).toEqual({ objectif: 'ici', carnet: 'a-venir', fait: 'a-venir' });
  });

  it('pas d\'objectif : il reste le prochain pas, même si tout le reste est fait', () => {
    expect(etatPierres(faites({ carnet: true, fait: true }))).toEqual({ objectif: 'ici', carnet: 'faite', fait: 'faite' });
  });

  it('objectif choisi : le prochain pas est la première pierre non faite', () => {
    expect(etatPierres(faites({ objectif: true }))).toEqual({ objectif: 'faite', carnet: 'ici', fait: 'a-venir' });
    expect(etatPierres(faites({ objectif: true, fait: true }))).toEqual({ objectif: 'faite', carnet: 'ici', fait: 'faite' });
    expect(etatPierres(faites({ objectif: true, carnet: true }))).toEqual({ objectif: 'faite', carnet: 'faite', fait: 'ici' });
  });

  it('tout est fait : aucune pierre claire', () => {
    expect(Object.values(etatPierres(faites({ objectif: true, carnet: true, fait: true })))).toEqual(['faite', 'faite', 'faite']);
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
  const vide = { objectif: null, journeesSansTabac: [], entreesCarnet: [], gestes: etatVide() };

  it('rien : aucune pierre faite', () => {
    expect(pierresFaites(vide)).toEqual(faites({}));
  });

  it('carnet : une cigarette notée, ou une journée sans tabac marquée', () => {
    expect(pierresFaites({ ...vide, entreesCarnet: [{ id: 'a', dateHeure: '2026-10-01T08:00', contexte: '', ressenti: '' }] }).carnet).toBe(true);
    expect(pierresFaites({ ...vide, journeesSansTabac: ['2026-12-10'] }).carnet).toBe(true);
  });

  it('« Ce que j\'ai fait » : un outil mené au bout, ou une envie traversée', () => {
    expect(pierresFaites({ ...vide, gestes: { ...etatVide(), outils: { 'outil-respiration': 1 } } }).fait).toBe(true);
    expect(pierresFaites({ ...vide, gestes: { ...etatVide(), enviesTraversees: 1 } }).fait).toBe(true);
    // Un défi relevé ou un point du jour ne sont pas ce geste-là.
    const autresGestes: EtatProgression = { ...etatVide(), defisFaits: 2, pointsDuJour: 3 };
    expect(pierresFaites({ ...vide, gestes: autresGestes }).fait).toBe(false);
  });

  it('objectif : choisi', () => {
    expect(pierresFaites({ ...vide, objectif: 'diminue' })).toEqual(faites({ objectif: true }));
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

/** Les titres des rubriques du chemin, dans l'ordre. */
function rubriques(html: string): string[] {
  const chemin = html.slice(html.indexOf('<ol'), html.indexOf('data-carte-repliee'));
  return [...chemin.matchAll(/<h2 class="eyebrow [^"]*pierreTitre[^"]*">([^<]*)<\/h2>/g)].map((m) => m[1].replace(/&#x27;/g, "'"));
}

/** Une carte repliée du rendu : de son ouverture au bloc suivant ; `null` si elle n'est pas là. */
function carteRepliee(html: string, carte: 'defi' | 'compagnon'): string | null {
  const debut = html.indexOf(`data-carte-repliee="${carte}"`);
  if (debut < 0) return null;
  const suite = html.slice(debut);
  const fin = [suite.indexOf('data-carte-repliee', 1), suite.indexOf('data-numeros-aide')].filter((i) => i > 0);
  return suite.slice(0, Math.min(...fin));
}

/** Le bouton d'une carte, et son contenu caché (`hidden`) ou montré. */
const REPLIEE = /^[^>]*><h2[^>]*><button[^>]*aria-expanded="false"[\s\S]*?<\/button><\/h2><div id="[^"]*" hidden="">/;
const DEPLIEE = /^[^>]*><h2[^>]*><button[^>]*aria-expanded="true"[\s\S]*?<\/button><\/h2><div id="[^"]*">/;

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

describe('Trois rubriques, puis deux cartes repliées (P22/S8, planche 7-A)', () => {
  it('« Mon objectif », « Mon carnet », « Ce que j\'ai fait », titres de même niveau, chacune avec son contenu', () => {
    aujourdhui();
    simulerStockage({ progression: GESTES, objectif: ARRETE, compagnon: compagnon({ choisi: 'plante-1' }) });
    const html = parcours();
    expect(rubriques(html)).toEqual([MON_OBJECTIF, MON_CARNET, CE_QUE_J_AI_FAIT]);
    expect([MON_OBJECTIF, MON_CARNET, CE_QUE_J_AI_FAIT]).toEqual(['Mon objectif', 'Mon carnet', "Ce que j'ai fait"]);
    expect(pierres(html).map(([p]) => p)).toEqual([...PIERRES]);
    const debut = (p: Pierre) => html.indexOf(`data-pierre="${p}"`);
    const t = (s: string) => html.indexOf(s);
    expect(debut('objectif')).toBeLessThan(t('Changer d&#x27;objectif'));
    expect(t('Changer d&#x27;objectif')).toBeLessThan(debut('carnet'));
    expect(debut('carnet')).toBeLessThan(t('Noter une cigarette'));
    // L'accusé d'une cigarette notée : sous le bandeau, avant le chemin (P23/S10).
    expect(t('Mon parcours</h1>')).toBeGreaterThan(-1);
    expect(t('Mon parcours</h1>')).toBeLessThan(t('data-accuse-essai'));
    expect(t('data-accuse-essai')).toBeLessThan(debut('objectif'));
    expect(debut('fait')).toBeLessThan(t('Mes victoires'));
    expect(t('Mes victoires')).toBeLessThan(t('data-carte-repliee="defi"'));
    // Le titre du carnet ne se répète pas dans sa carte.
    expect(html.match(/>Mon carnet</g)).toHaveLength(1);
  });

  it('les libellés d\'état ne s\'affichent plus : dits au seul lecteur d\'écran', () => {
    aujourdhui();
    simulerStockage({ objectif: ARRETE });
    const html = parcours();
    const chemin = html.slice(html.indexOf('<ol'), html.indexOf('data-carte-repliee'));
    for (const mot of Object.values(MOT_ETAT_PIERRE)) {
      expect(chemin.match(new RegExp(`<span class="[^"]*masque[^"]*">${mot}</span>`, 'g')), mot).toHaveLength(1);
      expect(chemin.replace(/<span class="[^"]*masque[^"]*">[^<]*<\/span>/g, ''), mot).not.toMatch(new RegExp(`>${mot}<`));
    }
  });

  it('le défi et le compagnon : repliés à l\'arrivée, leur contenu là, seulement caché', () => {
    aujourdhui();
    simulerStockage({ progression: GESTES, objectif: ARRETE, compagnon: compagnon({ choisi: 'plante-1' }) });
    const html = parcours();
    const defi = carteRepliee(html, 'defi')!;
    const leCompagnon = carteRepliee(html, 'compagnon')!;
    expect(defi).toMatch(REPLIEE);
    expect(leCompagnon).toMatch(REPLIEE);
    // Le défi reste monté, carte repliée : c'est lui qui compte « Choisir ma date d'arrêt » à l'arrivée.
    expect(texte(defi)).toContain(`${A_ESSAYER} ${MES_PREMIERS_PAS}`);
    expect(defi.indexOf(MES_PREMIERS_PAS)).toBeLessThan(defi.indexOf('id="defis-titre"'));
    expect(texte(leCompagnon)).toContain(`${MON_COMPAGNON} ${IL_GRANDIT_AVEC_VOS_PAS}`);
    expect(leCompagnon).toContain('aria-label="Votre compagnon');
    expect(leCompagnon).toContain('Changer de compagnon');
  });

  it('une carte dépliée montre son contenu', () => {
    const rendre = (deplieeAuDepart: boolean) =>
      renderToStaticMarkup(
        <CarteRepliee carte="defi" titre={A_ESSAYER} deplieeAuDepart={deplieeAuDepart}>
          <p>le défi</p>
        </CarteRepliee>,
      ).replace(/^<section /, '');
    expect(rendre(false)).toMatch(REPLIEE);
    expect(rendre(true)).toMatch(DEPLIEE);
    expect(rendre(true)).toContain('<p>le défi</p>');
  });

  it('le dessin des pierres est sous le titre, plus derrière lui', () => {
    aujourdhui();
    simulerStockage({});
    const html = parcours();
    expect(html.indexOf('>Mon parcours</h1>')).toBeLessThan(html.indexOf('<path'));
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
    // Les premiers pas et le défi sont dans la carte « À essayer ».
    expect(carteRepliee(html, 'defi')).toContain(MES_PREMIERS_PAS);
    expect(carteRepliee(html, 'defi')).toContain('id="defis-titre"');
  });

  it('« À venir » n\'est plus dit sur le chemin, avec ou sans objectif', () => {
    const prepare: EtatObjectif = { ...ARRETE, objectif: 'prepare', dateArret: undefined, datePrevue: '2026-12-28' };
    for (const html of [premierJour(prepare), premierJour({ ...ARRETE, objectif: 'diminue', dateArret: undefined }), (aujourdhui(), simulerStockage({}), parcours())]) {
      expect(texte(html)).not.toContain('À venir');
    }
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

  it('sans objectif : pas de carte « À essayer » ; « je n\'y suis pas encore » : les premiers pas, pas de défi', () => {
    aujourdhui();
    simulerStockage({});
    expect(pierres(parcours()).map(([p]) => p)).toEqual([...PIERRES]);
    expect(carteRepliee(parcours(), 'defi')).toBeNull();
    expect(carteRepliee(parcours(), 'compagnon')).toBeNull();
    const reflexion = premierJour({ ...ARRETE, objectif: 'reflexion', dateArret: undefined });
    expect(texte(reflexion)).toContain(`${A_ESSAYER} ${MES_PREMIERS_PAS}`);
    expect(reflexion).not.toContain('id="defis-titre"');
  });
});

describe('L\'état de chaque pierre, dans trois jeux de données', () => {
  it('sans aucune donnée : l\'objectif est la pierre claire, les autres à venir', () => {
    aujourdhui();
    simulerStockage({});
    expect(pierres(parcours())).toEqual([
      ['objectif', 'ici'],
      ['carnet', 'a-venir'],
      ['fait', 'a-venir'],
    ]);
  });

  it('objectif et carnet : deux pierres vertes, « Ce que j\'ai fait » est le prochain pas', () => {
    aujourdhui();
    simulerStockage({ objectif: ARRETE, carnet: [CIGARETTE], compagnon: compagnon({ choisi: 'plante-1' }) });
    expect(pierres(parcours())).toEqual([
      ['objectif', 'faite'],
      ['carnet', 'faite'],
      ['fait', 'ici'],
    ]);
  });

  it('réglage « Afficher mes points et niveaux » à faux, sans objectif, avec des gestes : l\'objectif reste la pierre claire', () => {
    aujourdhui();
    simulerStockage({ progression: { ...GESTES, afficherPoints: false } });
    expect(pierres(parcours())).toEqual([
      ['objectif', 'ici'],
      ['carnet', 'a-venir'],
      ['fait', 'faite'],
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

describe('Rien n\'est perdu : chaque bloc de l\'ancienne racine est encore là', () => {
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
      CE_QUE_J_AI_FAIT,
      '9 envies traversées',
      J_AI_LAISSE_PASSER,
      'Mes victoires',
    ];
    const cartesRepliees = [
      A_ESSAYER,
      MES_PREMIERS_PAS,
      MON_COMPAGNON,
      'Changer de compagnon',
      'Niveau 3',
    ];
    const sousLeChemin = [TITRE_CHOIX_REPERES, REMARQUE_TITRE, "Ce qui m'a aidé : marcher", '3114', '39 89'];
    for (const bloc of [...surLeChemin, ...cartesRepliees, ...sousLeChemin]) expect(t, bloc).toContain(bloc);
    expect(html).toContain('id="defis-titre"');
    expect(html).toContain('aria-label="Votre compagnon');
    // L'ordre : le chemin, les deux cartes repliées, puis les trois blocs du bas.
    const ordre = [...surLeChemin, ...cartesRepliees, ...sousLeChemin].map((b) => t.indexOf(b));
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
    expect(aide).not.toContain('hidden');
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
// Une cigarette notée après l'arrêt (P23/S7)
// ---------------------------------------------------------------------------------------

describe('dernierEcartNote — la cigarette qui met les premiers repères « En cours »', () => {
  const saisie = (dateHeure: string) => ({ id: dateHeure, dateHeure, contexte: '', ressenti: '' });
  const dernier = (entrees: ReturnType<typeof saisie>[], objectif: EtatObjectif['objectif'] = 'arrete') =>
    dernierEcartNote(entrees, objectif, '2026-11-28', JOUR);

  it('la plus récente, quel que soit l\'ordre du carnet ; une saisie future ou illisible ne compte pas', () => {
    const entrees = [
      saisie('2026-12-01T08:00'),
      saisie('2026-12-10T18:30'),
      saisie('2026-12-11T10:30'),
      saisie('2026-12-11Tfaux'),
    ];
    expect(dernier(entrees)).toEqual(new Date(2026, 11, 10, 18, 30));
  });

  it('aucune : carnet vide, jour même de l\'arrêt, avant l\'arrêt, autre objectif', () => {
    expect(dernier([])).toBeUndefined();
    expect(dernier([saisie('2026-11-28T22:00'), saisie('2026-11-20T08:00')])).toBeUndefined();
    expect(dernier([saisie('2026-12-10T18:30')], 'diminue')).toBeUndefined();
  });
});

describe('Une cigarette notée ne fait reculer ni le compteur, ni les victoires', () => {
  it('mêmes durée, envies traversées, victoires et niveau, avec et sans cigarette', () => {
    aujourdhui();
    const rendre = (carnet: unknown[]) => {
      simulerStockage({ progression: GESTES, objectif: ARRETE, carnet, compagnon: compagnon({ choisi: 'plante-1' }) });
      return parcours(true);
    };
    /** La pierre « Ce que j'ai fait » et la carte du compagnon (niveau et points dépliés). */
    const fait = (html: string) => html.slice(html.indexOf('data-pierre="fait"'), html.indexOf('data-numeros-aide'));
    const sans = rendre([]);
    const avec = rendre([CIGARETTE]);
    expect(avec).toContain('data-etat="encours"');
    for (const html of [sans, avec]) expect(texte(html)).toContain('13 jours depuis mon arrêt, le 28 novembre');
    // Les identifiants générés par React mis de côté.
    const sansId = (h: string) => h.replace(/(id|aria-controls|aria-labelledby)="[^"]*"/g, '');
    expect(sansId(fait(avec))).toBe(sansId(fait(sans)));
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

describe("« J'ai repris » dans Mon parcours (P23/S11)", () => {
  const PRECEDENT = { debut: '2026-09-01', fin: '2026-09-13' };
  const vide = { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} };
  const racine = (donnees: Parameters<typeof simulerStockage>[0]): string => {
    simulerStockage(donnees);
    aujourdhui();
    return parcours();
  };

  it('le lien, seulement pour « j\'ai arrêté », replié', () => {
    const avec = racine({ objectif: ARRETE });
    expect(avec).toMatch(/<button[^>]*aria-expanded="false"[^>]*>J&#x27;ai repris<\/button>/);
    expect(avec).not.toContain('Reprendre arrive souvent');
    for (const objectif of [null, 'reflexion', 'prepare', 'diminue'] as const) {
      expect(racine({ objectif: { ...vide, objectif, dateArret: '2026-11-28' } }), String(objectif)).not.toContain('ai repris');
    }
  });

  it('« Mon arrêt précédent », quel que soit l\'objectif ; absent sans tentative gardée', () => {
    for (const objectif of ['reflexion', 'prepare', 'diminue', 'arrete'] as const) {
      const etat = { ...vide, objectif, dateArret: '2026-11-28' };
      expect(racine({ objectif: { ...etat, arretPrecedent: PRECEDENT } }), objectif).toContain('Mon arrêt précédent : 12 jours<');
      expect(racine({ objectif: { ...etat, arretPrecedent: { debut: '2026-09-01', fin: '2026-09-02' } } })).toContain('Mon arrêt précédent : 1 jour<');
      expect(racine({ objectif: { ...etat, arretPrecedent: { debut: '2026-09-01', fin: '2026-09-01' } } })).not.toContain('arrêt précédent');
      expect(racine({ objectif: etat })).not.toContain('arrêt précédent');
    }
  });
});
