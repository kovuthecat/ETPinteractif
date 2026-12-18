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
import { ECART_ACCUSE, ECART_SUITE } from '../compagnon/regles';
import MonParcours, { CARNET_VIDE_7_JOURS } from '../espaces/MonParcours';
import type { CarnetEntry } from '../lib/carnetSynthese';
import { notifierChangementDonnees } from '../lib/storage';
import { CLE_OBJECTIF, OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import sourceApp from '../PatientApp.tsx?raw';
import { ecrireEntrees, lireEntrees, modifierCigarette, noterCigarette } from './entreesCarnet';
import { CLE_CARNET } from './lireCarnet';
import NoterCigarette, { ACCUSE_NOTE, AccuseNote } from './NoterCigarette';
import PatientCarnet, { EntreeCarnet } from './PatientCarnet';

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

  it("l'ordre du chemin (P16/S4 ; P18/S2) : objectif et repère, carnet, à essayer, ce que j'ai fait, numéros d'aide ; profil, données et À propos derrière la roue", () => {
    aujourdhui();
    simulerStockage([entree('a', '2026-12-13T08:00')], ARRETE);
    const t = texte(parcours());
    const ordre = [
      "Changer d'objectif",
      '12 jours depuis mon arrêt',
      'Mon carnet',
      'À essayer',
      "Ce que j'ai fait",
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
    const { entree: notee, ok } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '  Pause café ', ressenti: ' stress  ' }, DIMINUE);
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
    const { ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '' }, ARRETE);
    expect(ecart).toBe(true);
    const appels: string[] = [];
    const html = renderToStaticMarkup(<AccuseNote accuse={{ ecart }} onOuvrirFiche={(id) => appels.push(id)} />);
    const t = texte(html);
    expect(html).toContain('role="status"');
    expect(t).toContain(`${ECART_ACCUSE} ${ECART_SUITE}`);
    expect(t).toContain("Lire « Un écart après l'arrêt »");
    // La phrase commence par « C'est noté. » : la ligne d'accusé ne s'y ajoute pas.
    expect(t).not.toContain(ACCUSE_NOTE);
  });

  it('une deuxième cigarette notée le même jour : plus de phrase, la ligne « C\'est noté » seule', () => {
    aujourdhui();
    simulerStockage([entree('matin', '2026-12-13T07:00')], ARRETE);
    const { ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '' }, ARRETE);
    expect(ecart).toBe(false);
  });

  it('« je diminue » : jamais de phrase, la ligne « C\'est noté : la cigarette est dans votre carnet. »', () => {
    aujourdhui();
    simulerStockage([], DIMINUE);
    const { ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '' }, DIMINUE);
    expect(ecart).toBe(false);
    const t = texte(renderToStaticMarkup(<AccuseNote accuse={{ ecart }} onOuvrirFiche={rien} />));
    expect(t).toContain("C'est noté : la cigarette est dans votre carnet.");
    expect(t).not.toContain(ECART_SUITE);
    expect(t).not.toContain('Lire «');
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
          edition={{ dateHeure: '2026-12-12T18:00', contexte: 'Apéro', ressenti: '' }}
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
    ecrireEntrees(modifierCigarette(lireEntrees(), 'b', { dateHeure: '2026-12-13T08:15', contexte: ' Trajet ', ressenti: 'fatigue' }));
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

  it("l'accusé d'une cigarette notée depuis le carnet s'affiche au retour, au-dessus de « Noter »", () => {
    aujourdhui();
    simulerStockage([entree('a', '2026-12-13T10:30')]);
    const t = texte(
      renderToStaticMarkup(<PatientCarnet onBack={rien} onNoter={rien} accuse={<AccuseNote accuse={{ ecart: false }} />} />),
    );
    expect(t.indexOf(ACCUSE_NOTE)).toBeGreaterThan(-1);
    expect(t.indexOf(ACCUSE_NOTE)).toBeLessThan(t.indexOf('Historique'));
  });
});

describe('Stockage indisponible (invariant n° 1, repli)', () => {
  it("l'écriture refusée est dite (`ok: false`), la cigarette vit en mémoire pour la session, puis s'oublie à l'effacement", () => {
    aujourdhui();
    const m = simulerStockage([entree('a', '2026-12-12T18:00')], ARRETE, true);
    const { ok, entree: notee, ecart } = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '' }, ARRETE);
    expect(ok).toBe(false);
    expect(ecart).toBe(true);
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
    const resultat = noterCigarette({ dateHeure: '2026-12-13T10:30', contexte: '', ressenti: '' }, DIMINUE);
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

/**
 * `navigation.ts` (titre de l'onglet du navigateur) n'est pas dans la zone de cette session : il
 * appartient à S3 en même temps, puis à S5 ; la passe d'ensemble de S8 le vérifie (écart consigné
 * dans `plans/P18/S2.md`, « Écarts au plan »).
 */
const HORS_ZONE = ['/src/patient/navigation.ts'];

/** Le code seul : commentaires retirés (un commentaire qui cite l'ancien nom n'est pas une chaîne). */
function sansCommentaires(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

describe('« Mon carnet » partout, « Donner mon chiffre de la semaine » (P18/S2)', () => {
  it("aucune chaîne de src/patient/ ne dit « Mon carnet de suivi » ni « Suivre mes cigarettes jusqu'à la date »", () => {
    const fichiers = Object.keys(SOURCES_PATIENT).filter((f) => !HORS_ZONE.includes(f));
    expect(fichiers.length).toBeGreaterThan(100);
    const fautifs = fichiers.filter((f) =>
      /Mon carnet de suivi|Suivre mes cigarettes jusqu'à la date/i.test(sansCommentaires(SOURCES_PATIENT[f]).replace(/\s+/g, ' ')),
    );
    expect(fautifs).toEqual([]);
    // Le contrôle mord : l'ancien nom, dans du code, serait trouvé.
    expect(/Mon carnet de suivi/.test(sansCommentaires("const t = 'Mon carnet de suivi'; // Mon carnet de suivi"))).toBe(true);
    expect(/Mon carnet de suivi/.test(sansCommentaires('/* Mon carnet de suivi */ const t = 1;'))).toBe(false);
  });
});
