/**
 * « Noter une cigarette » et « Mon carnet », deux écrans à part (P12/S9, R8 et R9), et la
 * racine de Mon parcours allégée : rendus statiques avec un stockage simulé et la date du jour fixée
 * au 13 décembre 2026, 10 h 30. (Copie isolée : les écrans se jouent au navigateur en S18.)
 *
 * Sans DOM dans la suite (aucune bibliothèque de test ajoutée), un geste se prouve par ce qu'il
 * appelle — `noterCigarette`, `modifierCigarette`, les fonctions mêmes des écrans — et par ce qui
 * est **relu dans le stockage simulé**, puis par le rendu de l'écran qui suit.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { SITUATIONS } from '../../content/tabac/situations';
import { ECART_ACCUSE, ECART_SUITE, ECART_SUITE_COURTE, OUVRIR_PLAN_DE_SECOURS } from '../compagnon/regles';
import MonParcours, { CARNET_VIDE_7_JOURS } from '../espaces/MonParcours';
import type { CarnetEntry } from '../lib/carnetSynthese';
import { MOMENTS } from '../lib/carnetSynthese';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { notifierChangementDonnees } from '../lib/storage';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { rangerPourSituations } from '../outils/tempsOutils';
import sourceApp from '../PatientApp.tsx?raw';
import { lirePensees, MAX_PENSEE_LIBRE } from '../pensees/pensees';
import { PREFIXE_PENSEE_CARNET } from '../pensees/textes';
import { PHRASES } from '../situations/phrases';
import { ecrireEntrees, lireEntrees, modifierCigarette, modifierEtCopier, noterCigarette, saisieDepuisEntree } from './entreesCarnet';
import { CLE_CARNET, lireCarnet } from './lireCarnet';
import NoterCigarette, { ACCUSE_NOTE, AccuseNote } from './NoterCigarette';
import { outilDuMoment } from './outilDuMoment';
import PatientCarnet, { EntreeCarnet, OUTIL_QUI_VA_AVEC } from './PatientCarnet';

const rien = () => {};
const MAINTENANT = new Date(2026, 11, 13, 10, 30);

function objectif(patch: Partial<EtatObjectif>): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

const ARRETE = objectif({ objectif: 'arrete', choisiLe: '2026-12-01', dateArret: '2026-12-01' });
const DIMINUE = objectif({ objectif: 'diminue', choisiLe: '2026-12-01', depart: { valeur: 15, date: '2026-12-01' } });

/** Un stockage simulé ; `refuser` : chaque écriture lève (mode privé strict, quota). */
function simulerStockage(carnet: unknown[] | null, obj: EtatObjectif | null = null, refuser = false) {
  const m = new Map<string, string>();
  if (carnet) m.set(CLE_CARNET, JSON.stringify(carnet));
  if (obj) m.set(CLE_OBJECTIF, JSON.stringify(obj));
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (refuser) throw new Error('QuotaExceededError');
      m.set(k, v);
    },
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
  return m;
}

/** Ce qui est réellement gardé sur l'appareil. */
function carnetGarde(m: Map<string, string>): CarnetEntry[] {
  return JSON.parse(m.get(CLE_CARNET) ?? 'null');
}

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[\s  ]+/g, ' ');
}

function parcours(): string {
  return renderToStaticMarkup(
    <MonParcours
      onOuvrirMonObjectif={rien}
      onOuvrirOutil={rien}
      onOuvrirComprendre={rien}
      onOuvrirVictoires={rien}
      onNoter={rien}
      onOuvrirCarnet={rien}
    />,
  );
}

const entree = (id: string, dateHeure: string, contexte = '', ressenti = ''): CarnetEntry => ({ id, dateHeure, contexte, ressenti });

afterEach(() => {
  // La mémoire de session du carnet (écriture refusée) est oubliée, comme après un effacement.
  notifierChangementDonnees();
  vi.useRealTimers();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function aujourdhui() {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(MAINTENANT);
}

describe('La racine de Mon parcours, allégée (planche 4-A)', () => {
  it('ne contient plus ni formulaire, ni historique, ni tendances : une entrée qui résume le carnet', () => {
    aujourdhui();
    simulerStockage(
      [entree('a', '2026-12-12T18:00', 'Apéro', 'envie forte'), entree('b', '2026-12-13T08:00', 'Café'), entree('c', '2026-11-20T08:00')],
      ARRETE,
    );
    const html = parcours();
    const t = texte(html);
    expect(html).not.toContain('<form');
    expect(html).not.toContain('datetime-local');
    for (const absent of ['Historique', 'Effacer le carnet', 'Vos tendances', 'Date et heure', 'Apéro', 'envie forte', 'Ajouter']) {
      expect(t).not.toContain(absent);
    }
    // L'entrée : titre, chiffre des sept derniers jours (l'entrée du 20 novembre n'y est pas), deux gestes.
    expect(t).toContain('Mon carnet 2 consommations notées ces 7 derniers jours');
    expect(t).toContain('Noter une cigarette');
    expect(t).toContain('Voir mon carnet');
  });

  it('le chiffre dès une seule cigarette notée, au singulier ; sans aucune, la phrase de la maquette', () => {
    aujourdhui();
    simulerStockage([entree('a', '2026-12-13T08:00')]);
    expect(texte(parcours())).toContain('Mon carnet 1 consommation notée ces 7 derniers jours');
    simulerStockage([]);
    const vide = texte(parcours());
    expect(vide).toContain(CARNET_VIDE_7_JOURS);
    expect(vide).not.toMatch(/\b0 consommation/);
  });

  it("l'ordre du chemin (P16/S4 ; P22/S8) : objectif et repère, carnet, ce que j'ai fait, à essayer, numéros d'aide ; profil, données et À propos derrière la roue", () => {
    aujourdhui();
    simulerStockage([entree('a', '2026-12-13T08:00')], ARRETE);
    const t = texte(parcours());
    const ordre = [
      "Changer d'objectif",
      '12 jours depuis mon arrêt',
      'Mon carnet',
      "Ce que j'ai fait",
      'À essayer',
      '3114',
    ].map((repere) => t.indexOf(repere));
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    for (const derriereLaRoue of ['Mon profil', 'Mes données', 'À propos']) expect(t).not.toContain(derriereLaRoue);
  });
});

describe('L\'écran « Noter une cigarette » (planche 5)', () => {
  it('Retour, le titre, la saisie préremplie à maintenant, « Ajouter » et « Annuler », la mention de confidentialité', () => {
    aujourdhui();
    simulerStockage([]);
    const html = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} />);
    const t = texte(html);
    expect(html).toContain('tabindex="-1"');
    expect(html).toMatch(/<h1[^>]*>Noter une cigarette<\/h1>/);
    expect(html).toContain('type="datetime-local"');
    expect(html).toContain('value="2026-12-13T10:30"');
    const ordre = ['Retour', 'Noter une cigarette', 'Date et heure', 'Contexte', 'Ressenti', 'Ajouter', 'Annuler', 'Ces données restent uniquement sur cet appareil'].map(
      (r) => t.indexOf(r),
    );
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    // Rien du carnet : ni historique, ni modification.
    expect(t).not.toContain("Modifier l'entrée");
    expect(t).not.toContain('Historique');
  });

  it('« Ajouter » range la cigarette en tête du carnet : relue dans le stockage simulé, champs nettoyés, rien d\'autre ne bouge', () => {
    aujourdhui();
    const avant = [entree('ancienne', '2026-12-12T18:00', 'Apéro')];
    const m = simulerStockage(avant, DIMINUE);
    const { entree: notee, ok } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '  Pause café ', ressenti: ' stress  ', pensee: '' }, DIMINUE);
    expect(ok).toBe(true);
    const garde = carnetGarde(m);
    expect(garde).toHaveLength(2);
    expect(garde[0]).toEqual({ id: notee.id, dateHeure: '2026-12-13T10:30', contexte: 'Pause café', ressenti: 'stress' });
    expect(garde[1]).toEqual(avant[0]);
    expect(typeof notee.id).toBe('string');
    expect(notee.id).not.toBe('');
    // Le format gardé ne change pas : les quatre champs, rien de plus.
    expect(Object.keys(garde[0]).sort()).toEqual(['contexte', 'dateHeure', 'id', 'ressenti']);
    // L'écran du carnet, ouvert ensuite, la montre en tête de l'historique.
    const carnet = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));
    expect(carnet.indexOf('Contexte — Pause café')).toBeGreaterThan(carnet.indexOf('Historique'));
    expect(carnet.indexOf('Contexte — Pause café')).toBeLessThan(carnet.indexOf('Contexte — Apéro'));
  });
});

describe('La phrase après un écart, après « Ajouter » (planche 5-A : sur l\'écran d\'arrivée)', () => {
  it("« j'ai arrêté » : due à la première cigarette du jour, et montrée avec le lien vers la fiche", () => {
    aujourdhui();
    simulerStockage([entree('hier', '2026-12-12T18:00')], ARRETE);
    const { ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' }, ARRETE);
    expect(ecart).toBe('premiere');
    const html = renderToStaticMarkup(<AccuseNote accuse={ecart} onOuvrirPlan={rien} onOuvrirFiche={rien} />);
    const t = texte(html);
    expect(html).toContain('role="status"');
    expect(t).toContain(`${ECART_ACCUSE} ${ECART_SUITE}`);
    expect(t).toContain("Lire « Un écart après l'arrêt »");
    expect(t.indexOf(ECART_SUITE)).toBeLessThan(t.indexOf(OUVRIR_PLAN_DE_SECOURS));
    expect(t.indexOf(OUVRIR_PLAN_DE_SECOURS)).toBeLessThan(t.indexOf('Lire «'));
    // La phrase commence par « C'est noté. » : la ligne d'accusé ne s'y ajoute pas.
    expect(t).not.toContain(ACCUSE_NOTE);
  });

  it('une deuxième cigarette notée le même jour : la version courte et le plan de secours, sans le lien vers la fiche', () => {
    aujourdhui();
    simulerStockage([entree('matin', '2026-12-13T07:00')], ARRETE);
    const { ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' }, ARRETE);
    expect(ecart).toBe('suivante');
    const t = texte(renderToStaticMarkup(<AccuseNote accuse={ecart} onOuvrirPlan={rien} onOuvrirFiche={rien} />)).trim();
    expect(t).toBe(`${ECART_ACCUSE} ${ECART_SUITE_COURTE} ${OUVRIR_PLAN_DE_SECOURS}`);
  });

  it('datée d\'hier, où une autre est déjà notée : la version courte ; aujourd\'hui, la première garde la phrase entière', () => {
    aujourdhui();
    simulerStockage([entree('hier', '2026-12-12T18:00')], ARRETE);
    const saisie = { contexte: '', ressenti: '', pensee: '' };
    expect(noterCigarette({ ...saisie, dateHeure: '2026-12-12T21:00' }, ARRETE).ecart).toBe('suivante');
    expect(noterCigarette({ ...saisie, dateHeure: '2026-12-13T10:30' }, ARRETE).ecart).toBe('premiere');
  });

  it('le jour de l\'arrêt : la ligne « C\'est noté » seule', () => {
    aujourdhui();
    const jourJ = { ...ARRETE, dateArret: '2026-12-13' };
    simulerStockage([], jourJ);
    expect(noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' }, jourJ).ecart).toBe('aucun');
  });

  it('« je diminue » : jamais de phrase, la ligne « C\'est noté : la cigarette est dans votre carnet. »', () => {
    aujourdhui();
    simulerStockage([], DIMINUE);
    const { ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' }, DIMINUE);
    expect(ecart).toBe('aucun');
    const t = texte(renderToStaticMarkup(<AccuseNote accuse={ecart} onOuvrirPlan={rien} onOuvrirFiche={rien} />));
    expect(t).toContain("C'est noté : la cigarette est dans votre carnet.");
    expect(t).not.toContain(ECART_SUITE);
    expect(t).not.toContain('Lire «');
    expect(t).not.toContain(OUVRIR_PLAN_DE_SECOURS);
  });

  it('avant le retour, la zone annoncée est montée vide (son contenu sera annoncé)', () => {
    const html = renderToStaticMarkup(<AccuseNote accuse={null} />);
    expect(html).toMatch(/^<div role="status" aria-live="polite"[^>]*><\/div>$/);
  });
});

describe('« Modifier » sur place, dans le carnet (planche 6, acquis)', () => {
  it("le formulaire s'ouvre sous l'entrée, dans le même élément de liste : « Modifier l'entrée », « Enregistrer »", () => {
    const html = renderToStaticMarkup(
      <ul>
        <EntreeCarnet
          entree={entree('a', '2026-12-12T18:00', 'Apéro')}
          edition={{ dateHeure: '2026-12-12T18:00', contexte: 'Apéro', ressenti: '', pensee: '' }}
          onModifier={rien}
          onSupprimer={rien}
          onChangeEdition={rien}
          onEnregistrer={rien}
          onAnnulerEdition={rien}
        />
      </ul>,
    );
    const li = html.slice(html.indexOf('<li'), html.lastIndexOf('</li>'));
    const t = texte(li);
    expect(li).toContain('<form');
    expect(li).toContain('aria-expanded="true"');
    expect(t.indexOf('Contexte — Apéro')).toBeLessThan(t.indexOf("Modifier l'entrée"));
    expect(t).toContain('Enregistrer');
    expect(t).toContain('Annuler');
    expect(t).not.toContain('Ajouter');
  });

  it('fermée, une entrée ne porte aucun formulaire', () => {
    const html = renderToStaticMarkup(
      <ul>
        <EntreeCarnet
          entree={entree('a', '2026-12-12T18:00')}
          edition={null}
          onModifier={rien}
          onSupprimer={rien}
          onChangeEdition={rien}
          onEnregistrer={rien}
          onAnnulerEdition={rien}
        />
      </ul>,
    );
    expect(html).not.toContain('<form');
    expect(html).toContain('aria-expanded="false"');
  });

  it("« Enregistrer » ne touche que l'entrée modifiée, relue dans le stockage, et ne dit jamais la phrase après un écart", () => {
    aujourdhui();
    const avant = [entree('a', '2026-12-13T09:00', 'Café'), entree('b', '2026-12-12T18:00', 'Apéro')];
    const m = simulerStockage(avant, ARRETE);
    ecrireEntrees(modifierCigarette(lireEntrees(), 'b', { dateHeure: '2026-12-13T08:15', contexte: ' Trajet ', ressenti: 'fatigue', pensee: '' }));
    expect(carnetGarde(m)).toEqual([avant[0], { id: 'b', dateHeure: '2026-12-13T08:15', contexte: 'Trajet', ressenti: 'fatigue' }]);
    // L'écran du carnet après la modification : l'entrée à jour, pas de phrase après un écart.
    const t = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));
    expect(t).toContain('Contexte — Trajet');
    expect(t).not.toContain(ECART_SUITE);
    expect(t).not.toContain("C'est noté");
  });
});

describe("L'écran « Mon carnet » (planche 6, A ; un seul nom, P18)", () => {
  it("Retour, titre, phrase, confidentialité, tendances, « Noter une cigarette », Historique avec « Effacer le carnet », entrées", () => {
    aujourdhui();
    simulerStockage(
      ['08:00', '09:00', '12:30', '15:00', '19:00'].map((h, i) => entree(`e${i}`, `2026-12-12T${h}`, i % 2 ? 'Café' : 'Stress')),
      ARRETE,
    );
    const html = renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />);
    const t = texte(html);
    expect(html).toMatch(/<h1[^>]*tabindex="-1"[^>]*>Mon carnet<\/h1>/);
    const ordre = [
      'Retour',
      'Mon carnet',
      'Notez chaque cigarette',
      'Ces données restent uniquement sur cet appareil',
      'Vos tendances — 7 derniers jours',
      'Noter une cigarette',
      'Historique',
      'Effacer le carnet',
      'Contexte —',
    ].map((r) => t.indexOf(r));
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    // Le formulaire n'est ouvert que par « Modifier ».
    expect(html).not.toContain('<form');
  });

  it("l'accusé d'une cigarette notée depuis le carnet s'affiche au retour, sous le titre, avant tout le reste (P23/S10)", () => {
    aujourdhui();
    simulerStockage([entree('a', '2026-12-13T10:30')]);
    const t = texte(
      renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} accuse={<AccuseNote accuse="aucun" />} />),
    );
    expect(t).toContain(`Mon carnet ${ACCUSE_NOTE} Notez chaque cigarette`);
  });
});

describe('Stockage indisponible (invariant n° 1, repli)', () => {
  it("l'écriture refusée est dite (`ok: false`), la cigarette vit en mémoire pour la session, puis s'oublie à l'effacement", () => {
    aujourdhui();
    const m = simulerStockage([entree('a', '2026-12-12T18:00')], ARRETE, true);
    const { ok, entree: notee, ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' }, ARRETE);
    expect(ok).toBe(false);
    expect(ecart).toBe('premiere');
    // Rien n'a été écrit sur l'appareil…
    expect(carnetGarde(m)).toEqual([entree('a', '2026-12-12T18:00')]);
    // … mais le carnet, ouvert ensuite, la montre (mémoire de la session).
    expect(lireEntrees().map((e) => e.id)).toEqual([notee.id, 'a']);
    expect(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />).split('aria-label="Supprimer').length - 1).toBe(2);
    // Effacement ou restauration : la mémoire est oubliée, le disque fait foi.
    notifierChangementDonnees();
    expect(lireEntrees().map((e) => e.id)).toEqual(['a']);
  });

  it("sans `localStorage` du tout : rien ne lève, l'écriture est dite refusée", () => {
    aujourdhui();
    delete (globalThis as { localStorage?: unknown }).localStorage;
    const resultat = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' }, DIMINUE);
    expect(resultat.ok).toBe(false);
    expect(lireEntrees()).toHaveLength(1);
  });
});

describe('Câblage (PatientApp) : le repère d\'arrivée au carnet a disparu', () => {
  it("« Noter une cigarette » d'Aujourd'hui ouvre l'écran Noter ; « Ouvrir mon carnet » du journal ouvre l'écran du carnet", () => {
    expect(sourceApp).toMatch(/<Aujourdhui[\s\S]*?onNoter=\{\(\) => empiler\(ouvrirNoter\(nav\)\)\}[\s\S]*?\/>/);
    expect(sourceApp).toMatch(/<PatientSituations[\s\S]*?onNavigate=\{\(\) => empiler\(ouvrirCarnet\(nav\)\)\}[\s\S]*?\/>/);
    expect(sourceApp).toMatch(/nav\.noter \? \(\s*<NoterCigarette/);
    expect(sourceApp).toMatch(/nav\.carnet \? \(\s*<PatientCarnet/);
    // Plus d'arrivée calée sur le titre du carnet : ni identifiant, ni défilement vers lui.
    expect(sourceApp).not.toContain('ID_TITRE_CARNET');
    expect(sourceApp).not.toContain('scrollIntoView');
  });
});

// ---------------------------------------------------------------------------------------
// Un seul nom pour le carnet (P18/S2, planche 5 « Les noms »)
// ---------------------------------------------------------------------------------------

/** Les sources de l'app patient, tests exceptés (ils citent les anciens noms pour les interdire). */
const SOURCES_PATIENT = import.meta.glob<string>(['/src/patient/**/*.{ts,tsx}', '!/src/patient/**/*.test.{ts,tsx}'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

// `navigation.ts` (titre de l'onglet du navigateur) n'est plus exempté : S5 y a écrit « Mon carnet ».

/** Le code seul : commentaires retirés (un commentaire qui cite l'ancien nom n'est pas une chaîne). */
function sansCommentaires(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

describe('Un seul nom par écran : les anciens noms ont disparu (P18/S2, P22/S8)', () => {
  it("aucune chaîne de src/patient/ ne dit « Mon carnet de suivi » ni « Suivre mes cigarettes jusqu'à la date »", () => {
    const fichiers = Object.keys(SOURCES_PATIENT);
    expect(fichiers.length).toBeGreaterThan(100);
    const fautifs = fichiers.filter((f) =>
      /Mon carnet de suivi|Suivre mes cigarettes jusqu'à la date/i.test(sansCommentaires(SOURCES_PATIENT[f]).replace(/\s+/g, ' ')),
    );
    expect(fautifs).toEqual([]);
    // Le contrôle mord : l'ancien nom, dans du code, serait trouvé.
    expect(/Mon carnet de suivi/.test(sansCommentaires("const t = 'Mon carnet de suivi'; // Mon carnet de suivi"))).toBe(true);
    expect(/Mon carnet de suivi/.test(sansCommentaires('/* Mon carnet de suivi */ const t = 1;'))).toBe(false);
  });

  it('aucune chaîne de src/patient/ ne dit un des cinq noms remplacés le 2026-12-22', () => {
    const anciens = /(?:Mes|Bien utiliser mes) substituts|['">«]\s*Les (?:fiches|dossiers)\s*['"<»]|Donner mon chiffre de la semaine/;
    const fautifs = Object.keys(SOURCES_PATIENT).filter((f) => anciens.test(sansCommentaires(SOURCES_PATIENT[f]).replace(/\s+/g, ' ')));
    expect(fautifs).toEqual([]);
    // Le contrôle mord, dans une chaîne comme dans un titre.
    for (const t of ["'Mes substituts'", '<h1>Les fiches</h1>', "'Les dossiers'"]) expect(anciens.test(t), t).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------
// Sept moments à toucher, le plus fréquent de la semaine (P18/S5, T2 ; planche 5)
// ---------------------------------------------------------------------------------------

/** Les pastilles de « C'était plutôt… » d'un rendu : leur texte, dans l'ordre, et lesquelles sont touchées. */
function pastilles(html: string): Array<{ libelle: string; touchee: boolean }> {
  return [...html.matchAll(/<button type="button" class="[^"]*_moment_[^"]*" aria-pressed="(true|false)">([^<]*)<\/button>/g)].map((m) => ({
    libelle: m[2].replace(/&#x27;/g, "'"),
    touchee: m[1] === 'true',
  }));
}

const SEPT_LIBELLES = ['le manque', "un moment d'habitude", 'le stress', "l'ennui", "avec d'autres", 'un plaisir', 'fatigue, faim'];
/** Les pastilles d'une cigarette : les sept, puis les deux de P23/S6. */
const NEUF_LIBELLES = [...SEPT_LIBELLES, "avec de l'alcool", 'autre chose'];

describe('« Noter une cigarette » : les moments à toucher, le texte libre en plus (P18/S5, planche 5 ; P23/S6)', () => {
  it('neuf pastilles facultatives « C\'était plutôt… », aucune touchée à l\'ouverture, et le texte libre toujours là', () => {
    aujourdhui();
    simulerStockage([]);
    const html = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} />);
    const t = texte(html);
    expect(pastilles(html).map((p) => p.libelle)).toEqual(NEUF_LIBELLES);
    expect(pastilles(html).every((p) => !p.touchee)).toBe(true);
    expect(t).toContain("C'était plutôt… (facultatif)");
    // Le texte libre : « Contexte » et « Ressenti », après les pastilles, avant « Ajouter ».
    const ordre = ['Date et heure', "C'était plutôt", 'Contexte', 'Ressenti', 'Ajouter'].map((r) => t.indexOf(r));
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    expect(html.match(/type="text"/g)).toHaveLength(3); // contexte, ressenti, et la pensée (P21/S3)
  });

  it('un seul « ‹ Retour » : le chevron de l\'app, jamais la flèche « ← » (Noter comme le carnet)', () => {
    aujourdhui();
    simulerStockage([]);
    for (const html of [
      renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} />),
      renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />),
    ]) {
      expect(html).not.toContain('lucide-arrow-left');
      expect(html).toContain('lucide-chevron-left');
      expect(texte(html)).toContain('Retour');
    }
  });

  it('ouvert avec un moment (la phrase choisie pendant l\'envie), la pastille correspondante est touchée, elle seule', () => {
    aujourdhui();
    simulerStockage([]);
    const html = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} moment="stress" />);
    expect(pastilles(html).filter((p) => p.touchee).map((p) => p.libelle)).toEqual(['le stress']);
  });

  it('un moment inconnu n\'est pas touché (la phrase ne vient pas du catalogue)', () => {
    aujourdhui();
    simulerStockage([]);
    const html = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} moment="inconnu" />);
    expect(pastilles(html).some((p) => p.touchee)).toBe(false);
  });

  it('les sept pastilles reprennent les sept phrases de « Qu\'est-ce qui se passe ? », mêmes identifiants, même ordre de lecture', () => {
    expect(MOMENTS.map((m) => m.id).sort()).toEqual(PHRASES.map((p) => p.id).sort());
    expect(MOMENTS.map((m) => m.libelle)).toEqual(SEPT_LIBELLES);
  });

  it('« Ajouter » avec un moment le range dans l\'entrée, relu dans le stockage ; sans moment, l\'entrée garde ses quatre champs', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    const avec = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '', moment: 'stress' }, DIMINUE);
    expect(carnetGarde(m)[0]).toEqual({ id: avec.entree.id, dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', moment: 'stress' });
    const sans = noterCigarette({ dateHeure: '2026-12-13T11:00', contexte: '', ressenti: '', pensee: '' }, DIMINUE);
    expect(Object.keys(carnetGarde(m)[0]).sort()).toEqual(['contexte', 'dateHeure', 'id', 'ressenti']);
    expect(carnetGarde(m)[0].id).toBe(sans.entree.id);
    // Un moment inconnu n'est pas rangé.
    const inconnu = noterCigarette({ dateHeure: '2026-12-13T11:30', contexte: '', ressenti: '', pensee: '', moment: 'inconnu' }, DIMINUE);
    expect('moment' in inconnu.entree).toBe(false);
  });

  it('« Modifier » : le moment se change ou se retire, le reste de l\'entrée suit', () => {
    const avant = [entree('a', '2026-12-13T09:00', 'Café')];
    avant[0].moment = 'habitude';
    const apres = modifierCigarette(avant, 'a', { dateHeure: '2026-12-13T09:00', contexte: 'Café', ressenti: '', pensee: '', moment: 'ennui' });
    expect(apres[0].moment).toBe('ennui');
    const retire = modifierCigarette(avant, 'a', { dateHeure: '2026-12-13T09:00', contexte: 'Café', ressenti: '', pensee: '' });
    expect('moment' in retire[0]).toBe(false);
  });
});

describe('Mon carnet : le moment le plus fréquent de la semaine, et l\'outil qui va avec (P18/S5, planche 5)', () => {
  const avecMoment = (id: string, dateHeure: string, moment?: string): CarnetEntry => ({ ...entree(id, dateHeure), ...(moment ? { moment } : {}) });
  // Sept cigarettes sur la semaine : cinq « un moment d'habitude », une « le stress », une sans moment.
  const SEPT: CarnetEntry[] = [
    avecMoment('1', '2026-12-13T08:00', 'habitude'),
    avecMoment('2', '2026-12-12T13:00', 'habitude'),
    avecMoment('3', '2026-12-11T08:30', 'habitude'),
    avecMoment('4', '2026-12-10T19:00', 'habitude'),
    avecMoment('5', '2026-12-09T08:10', 'habitude'),
    avecMoment('6', '2026-12-08T21:00', 'stress'),
    avecMoment('7', '2026-12-08T22:00'),
  ];

  it('cinq « moment d\'habitude » sur sept : « Le plus souvent cette semaine : un moment d\'habitude (5 fois) »', () => {
    aujourdhui();
    simulerStockage(SEPT, ARRETE);
    const t = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));
    expect(t).toContain("Le plus souvent cette semaine : un moment d'habitude (5 fois)");
    // Avant « Noter une cigarette » et l'historique.
    expect(t.indexOf('Le plus souvent cette semaine')).toBeLessThan(t.indexOf('Noter une cigarette'));
    expect(t.indexOf('Le plus souvent cette semaine')).toBeGreaterThan(t.indexOf('Vos tendances'));
  });

  it('propose l\'outil qui va avec : le premier « Maintenant » de la phrase du moment', () => {
    aujourdhui();
    simulerStockage(SEPT, ARRETE);
    const outil = outilDuMoment('habitude');
    expect(outil).not.toBeNull();
    // C'est bien ce que l'écran de la phrase mettrait en tête de « Maintenant ».
    const phrase = PHRASES.find((p) => p.id === 'habitude')!;
    const maintenant = rangerPourSituations(OUTILS, phrase.situations.map((id) => SITUATIONS.find((s) => s.id === id)!)).maintenant;
    expect(outil!.id).toBe(maintenant[0].id);
    const t = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} onOuvrirOutil={rien} />));
    expect(t).toContain(`${OUTIL_QUI_VA_AVEC} ${outil!.titre}`);
    // Sans de quoi l'ouvrir, la phrase reste, le bouton non.
    const sansOuvrir = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));
    expect(sansOuvrir).toContain("un moment d'habitude (5 fois)");
    expect(sansOuvrir).not.toContain(OUTIL_QUI_VA_AVEC);
  });

  it('chacun des sept moments a un outil à proposer', () => {
    for (const m of MOMENTS) expect(outilDuMoment(m.id), m.id).not.toBeNull();
    expect(outilDuMoment('inconnu')).toBeNull();
  });

  it('dès deux entrées avec un moment, sans attendre le volume de la synthèse ; une seule : rien', () => {
    aujourdhui();
    simulerStockage([avecMoment('1', '2026-12-13T08:00', 'stress'), avecMoment('2', '2026-12-12T08:00', 'stress')]);
    const deux = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));
    expect(deux).toContain('Le plus souvent cette semaine : le stress (2 fois)');
    expect(deux).not.toContain('Vos tendances');
    simulerStockage([avecMoment('1', '2026-12-13T08:00', 'stress'), avecMoment('2', '2026-12-12T08:00')]);
    expect(texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />))).not.toContain('Le plus souvent');
  });

  it('le moment d\'une entrée se lit dans l\'historique ; un identifiant inconnu ne s\'affiche pas', () => {
    aujourdhui();
    const html = renderToStaticMarkup(
      <ul>
        <EntreeCarnet entree={avecMoment('a', '2026-12-13T08:00', 'stress')} edition={null} onModifier={rien} onSupprimer={rien} onChangeEdition={rien} onEnregistrer={rien} onAnnulerEdition={rien} />
        <EntreeCarnet entree={avecMoment('b', '2026-12-13T09:00', 'inconnu')} edition={null} onModifier={rien} onSupprimer={rien} onChangeEdition={rien} onEnregistrer={rien} onAnnulerEdition={rien} />
      </ul>,
    );
    const t = texte(html);
    expect(t.match(/C'était plutôt —/g)).toHaveLength(1);
    expect(t).toContain("C'était plutôt — le stress");
    expect(t).not.toContain('inconnu');
  });

  it('modifier une entrée rouvre le formulaire avec son moment touché', () => {
    const html = renderToStaticMarkup(
      <ul>
        <EntreeCarnet
          entree={avecMoment('a', '2026-12-13T08:00', 'ennui')}
          edition={{ dateHeure: '2026-12-13T08:00', contexte: '', ressenti: '', pensee: '', moment: 'ennui' }}
          onModifier={rien}
          onSupprimer={rien}
          onChangeEdition={rien}
          onEnregistrer={rien}
          onAnnulerEdition={rien}
        />
      </ul>,
    );
    expect(pastilles(html).filter((p) => p.touchee).map((p) => p.libelle)).toEqual(["l'ennui"]);
  });
});

// ---------------------------------------------------------------------------------------
// « Avec de l'alcool » et « autre chose » avec ses mots (P23/S6, `docs/patient/textes-p23.md`, point 11)
// ---------------------------------------------------------------------------------------

describe('« Noter une cigarette » : avec de l\'alcool, ou autre chose (P23/S6)', () => {
  const MOTS = 'en sortant des courses';
  const SAISIE = { dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '', pensee: '' };
  const AUTRE = { ...SAISIE, moment: 'autre', momentLibre: `  ${MOTS} ` };

  const carnet = () => texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));

  it('le champ « Avec vos mots, si vous voulez » ne vient que sous « autre chose » touché', () => {
    aujourdhui();
    simulerStockage([]);
    const autre = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} moment="autre" />);
    expect(texte(autre)).toContain('Avec vos mots, si vous voulez');
    expect(autre.match(/type="text"/g)).toHaveLength(4);
    for (const moment of [undefined, 'alcool', 'stress']) {
      const html = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} moment={moment} />);
      expect(texte(html), String(moment)).not.toContain('Avec vos mots');
    }
  });

  it('noter : le texte est gardé, rogné, et la liste le montre à la place de « autre chose »', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    noterCigarette(AUTRE, DIMINUE);
    expect(carnetGarde(m)[0]).toMatchObject({ moment: 'autre', momentLibre: MOTS });
    expect(carnet()).toContain(`C'était plutôt — ${MOTS}`);
    expect(carnet()).not.toContain('autre chose');
  });

  it('sans mots : « autre chose » seul, aucune clé `momentLibre`', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    noterCigarette({ ...AUTRE, momentLibre: '   ' }, DIMINUE);
    expect('momentLibre' in carnetGarde(m)[0]).toBe(false);
    expect(carnet()).toContain("C'était plutôt — autre chose");
  });

  it('changer de pastille après avoir écrit : le texte n\'est pas gardé', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    noterCigarette({ ...AUTRE, moment: 'alcool' }, DIMINUE);
    noterCigarette({ ...AUTRE, moment: undefined }, DIMINUE);
    for (const e of carnetGarde(m)) expect('momentLibre' in e).toBe(false);
  });

  it('modifier l\'heure seule garde le texte ; choisir une autre pastille le retire', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    const { entree: notee } = noterCigarette(AUTRE, DIMINUE);
    const rouverte = saisieDepuisEntree(lireEntrees()[0]);
    expect(rouverte.momentLibre).toBe(MOTS);
    ecrireEntrees(modifierEtCopier(lireEntrees(), notee.id, { ...rouverte, dateHeure: '2026-12-13T11:45' }));
    expect(carnetGarde(m)[0]).toMatchObject({ dateHeure: '2026-12-13T11:45', moment: 'autre', momentLibre: MOTS });
    ecrireEntrees(modifierEtCopier(lireEntrees(), notee.id, { ...saisieDepuisEntree(lireEntrees()[0]), moment: 'alcool' }));
    expect(carnetGarde(m)[0].moment).toBe('alcool');
    expect('momentLibre' in carnetGarde(m)[0]).toBe(false);
  });

  it('relire et restaurer une sauvegarde gardent le texte', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    noterCigarette(AUTRE, DIMINUE);
    expect(lireCarnet()[0]).toMatchObject({ moment: 'autre', momentLibre: MOTS });
    const sauvegarde = JSON.parse(JSON.stringify(exporterDonnees()));
    m.clear();
    expect(lireCarnet()).toEqual([]);
    expect(importerDonnees(sauvegarde)).toEqual({ ok: true });
    expect(lireCarnet()[0]).toMatchObject({ moment: 'autre', momentLibre: MOTS });
    expect(carnet()).toContain(`C'était plutôt — ${MOTS}`);
  });

  it('une sauvegarde retouchée (texte non textuel) ne casse pas l\'écran', () => {
    aujourdhui();
    simulerStockage([{ ...entree('a', '2026-12-13T08:00'), moment: 'autre', momentLibre: { x: 1 } }]);
    expect(carnet()).toContain("C'était plutôt — autre chose");
  });

  it('l\'alcool fréquent propose les plans « SI… ALORS… » ; « autre chose » ne propose rien', () => {
    aujourdhui();
    simulerStockage(['08:00', '09:00'].map((h, i) => ({ ...entree(`a${i}`, `2026-12-13T${h}`), moment: 'alcool' })));
    const outil = outilDuMoment('alcool');
    expect(outil?.id).toBe('outil-si-alors');
    const t = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} onOuvrirOutil={rien} />));
    expect(t).toContain("Le plus souvent cette semaine : avec de l'alcool (2 fois)");
    expect(t).toContain(`${OUTIL_QUI_VA_AVEC} ${outil!.titre}`);
    expect(outilDuMoment('autre')).toBeNull();
  });
});

// ---------------------------------------------------------------------------------------
// Une pensée juste avant la cigarette, gardée sur elle et copiée dans l'outil (P21/S3, planche 3)
// ---------------------------------------------------------------------------------------

describe('« Noter une cigarette » : une pensée juste avant (P21/S3)', () => {
  const PENSEE = "Sans cigarette, le café n'a pas de goût.";
  const SAISIE = { dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '' };

  it('le champ vient en dernier, facultatif, limité à 120 caractères, avec son exemple et sa ligne d\'aide reliée', () => {
    aujourdhui();
    simulerStockage([]);
    const html = renderToStaticMarkup(<NoterCigarette onBack={rien} onNotee={rien} />);
    const t = texte(html);
    expect(MAX_PENSEE_LIBRE).toBe(120);
    expect(html).toContain('maxLength="120"');
    expect(t).toContain('Une pensée juste avant ? (facultatif)');
    expect(html).toContain('placeholder="Ex. juste une, ça ne compte pas…"');
    expect(t).toContain('Elle sera aussi ajoutée à « Mes pensées-pièges », pour y préparer une réponse.');
    const ordre = ['Ressenti', 'Une pensée juste avant', 'Elle sera aussi ajoutée', 'Ajouter'].map((r) => t.indexOf(r));
    expect(ordre.every((i) => i >= 0)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    // La ligne d'aide est reliée au champ.
    const id = html.match(/aria-describedby="([^"]+)"/)?.[1];
    expect(id).toBeTruthy();
    expect(html).toContain(`id="${id}"`);
  });

  it('ajout avec pensée : l\'entrée la porte (relue sur disque) et l\'outil la reçoit', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    const { entree: notee } = noterCigarette({ ...SAISIE, pensee: `  ${PENSEE} ` }, DIMINUE);
    expect(notee.pensee).toBe(PENSEE);
    expect(carnetGarde(m)[0].pensee).toBe(PENSEE);
    expect(lirePensees().libres).toEqual([PENSEE]);
  });

  it('ajout sans pensée : pas de clé `pensee` sur l\'entrée, et l\'outil n\'a rien reçu', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    for (const pensee of ['', '   ']) {
      const { entree: notee } = noterCigarette({ ...SAISIE, pensee }, DIMINUE);
      expect('pensee' in notee).toBe(false);
    }
    expect(Object.keys(carnetGarde(m)[0]).sort()).toEqual(['contexte', 'dateHeure', 'id', 'ressenti']);
    expect(lirePensees().libres).toEqual([]);
    expect([...m.keys()].some((k) => k.includes('pensees'))).toBe(false);
  });

  it('la copie se fait même si l\'écriture du carnet est refusée (deux rangements distincts)', () => {
    aujourdhui();
    // Le carnet refuse l'écriture ; l'outil, lui, passe par le même stockage : il la refuse aussi (rien de plus
    // que dans l'outil), mais l'appel ne lève pas et la cigarette vit en mémoire avec sa pensée.
    simulerStockage([], DIMINUE, true);
    const { ok, entree: notee } = noterCigarette({ ...SAISIE, pensee: PENSEE }, DIMINUE);
    expect(ok).toBe(false);
    expect(notee.pensee).toBe(PENSEE);
    expect(lireEntrees()[0].pensee).toBe(PENSEE);
  });

  it('une entrée ancienne sans pensée se lit, s\'affiche et se modifie sans erreur', () => {
    aujourdhui();
    const avant = [entree('a', '2026-12-13T09:00', 'Café')];
    simulerStockage(avant, DIMINUE);
    const t = texte(renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} />));
    expect(t).toContain('Contexte — Café');
    expect(t).not.toContain(PREFIXE_PENSEE_CARNET);
    const saisie = saisieDepuisEntree(lireEntrees()[0]);
    expect(saisie.pensee).toBe('');
    const apres = modifierEtCopier(lireEntrees(), 'a', { ...saisie, contexte: 'Café noir' });
    expect(apres[0]).toEqual({ id: 'a', dateHeure: '2026-12-13T09:00', contexte: 'Café noir', ressenti: '' });
    expect(lirePensees().libres).toEqual([]);
  });

  it('« Pensée — » s\'affiche sur l\'entrée qui en porte une, pas sur les autres', () => {
    const avec: CarnetEntry = { ...entree('a', '2026-12-13T08:00'), pensee: PENSEE };
    const html = renderToStaticMarkup(
      <ul>
        <EntreeCarnet entree={avec} edition={null} onModifier={rien} onSupprimer={rien} onChangeEdition={rien} onEnregistrer={rien} onAnnulerEdition={rien} />
        <EntreeCarnet entree={entree('b', '2026-12-13T09:00')} edition={null} onModifier={rien} onSupprimer={rien} onChangeEdition={rien} onEnregistrer={rien} onAnnulerEdition={rien} />
      </ul>,
    );
    const t = texte(html);
    expect(t.match(/Pensée —/g)).toHaveLength(1);
    expect(t).toContain(`Pensée — ${PENSEE}`);
  });

  it('modifier : le formulaire rouvre avec la pensée de l\'entrée', () => {
    const avec: CarnetEntry = { ...entree('a', '2026-12-13T08:00'), pensee: PENSEE };
    const html = renderToStaticMarkup(
      <ul>
        <EntreeCarnet entree={avec} edition={saisieDepuisEntree(avec)} onModifier={rien} onSupprimer={rien} onChangeEdition={rien} onEnregistrer={rien} onAnnulerEdition={rien} />
      </ul>,
    );
    expect(html).toContain(`value="${PENSEE.replace("'", '&#x27;')}"`);
  });

  it('ouvrir puis enregistrer sans toucher à la pensée (seule l\'heure change) : la pensée reste sur l\'entrée, rien de neuf dans l\'outil', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    const { entree: notee } = noterCigarette({ ...SAISIE, pensee: PENSEE }, DIMINUE);
    // Le patient a retiré la pensée de l'outil entre-temps : elle ne doit pas y revenir.
    m.delete('etp.patient.pensees');
    const saisie = saisieDepuisEntree(lireEntrees()[0]);
    expect(saisie.pensee).toBe(PENSEE);
    ecrireEntrees(modifierEtCopier(lireEntrees(), notee.id, { ...saisie, dateHeure: '2026-12-13T11:45' }));
    expect(carnetGarde(m)[0]).toMatchObject({ id: notee.id, dateHeure: '2026-12-13T11:45', pensee: PENSEE });
    expect(lirePensees().libres).toEqual([]);
  });

  it('modifier la pensée : l\'entrée porte la nouvelle, l\'outil la reçoit, l\'ancienne y reste', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    const { entree: notee } = noterCigarette({ ...SAISIE, pensee: 'Juste une.' }, DIMINUE);
    ecrireEntrees(modifierEtCopier(lireEntrees(), notee.id, { ...saisieDepuisEntree(lireEntrees()[0]), pensee: 'Juste une, ça ne compte pas.' }));
    expect(carnetGarde(m)[0].pensee).toBe('Juste une, ça ne compte pas.');
    expect(lirePensees().libres).toEqual(['Juste une.', 'Juste une, ça ne compte pas.']);
  });

  it('retirer la pensée d\'une entrée la retire de l\'entrée, pas de l\'outil ; ajouter une pensée après coup la copie', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    const { entree: notee } = noterCigarette({ ...SAISIE, pensee: 'Juste une.' }, DIMINUE);
    ecrireEntrees(modifierEtCopier(lireEntrees(), notee.id, { ...saisieDepuisEntree(lireEntrees()[0]), pensee: '' }));
    expect('pensee' in carnetGarde(m)[0]).toBe(false);
    expect(lirePensees().libres).toEqual(['Juste une.']);
    ecrireEntrees(modifierEtCopier(lireEntrees(), notee.id, { ...saisieDepuisEntree(lireEntrees()[0]), pensee: 'Après coup.' }));
    expect(lirePensees().libres).toEqual(['Juste une.', 'Après coup.']);
  });

  it('supprimer la cigarette ne touche pas l\'outil', () => {
    aujourdhui();
    const m = simulerStockage([], DIMINUE);
    noterCigarette({ ...SAISIE, pensee: PENSEE }, DIMINUE);
    ecrireEntrees(lireEntrees().filter(() => false));
    expect(carnetGarde(m)).toEqual([]);
    expect(lirePensees().libres).toEqual([PENSEE]);
  });
});
