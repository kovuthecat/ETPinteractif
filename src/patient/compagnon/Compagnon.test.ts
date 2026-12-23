import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { trouverDossier } from '../../content/tabac/dossiers';
import { CLE_CARNET } from '../carnet/lireCarnet';
import { CLE_DOSSIERS } from '../dossiers/etat';
import Aujourdhui from '../espaces/Aujourdhui';
import sourceAccueil from '../espaces/Aujourdhui.tsx?raw';
import { CLE_COMPAGNON, etatCompagnonVide } from '../monCompagnon/etat';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { changerObjectif, CLE_OBJECTIF, jourLocal, OBJECTIF_VIDE, type EtatObjectif, type Jour } from '../objectif/objectif';
import sourceApp from '../PatientApp.tsx?raw';
import { CLE_POINT_DU_JOUR } from '../pointDuJour/etatPointDuJour';
import { CLE_REPONSES } from '../tests/reponses';
import { ETIQUETTE_DOSSIER, ouvrirProposition } from './Compagnon';
import Fiche from './Fiche';
import { FICHES } from './fiches';
import decisionP23 from '../../../docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md?raw';
import { FICHE_ECART } from './regles';

/**
 * Le câblage du compagnon sur l'accueil (revue de P7) : `regles.test.ts` prouve la règle
 * `ecart-apres-arret`, ce fichier prouve que l'ÉCRAN lui passe l'objectif et la date d'arrêt. Sans
 * eux la règle reste muette et aucun test de règle ne le voit.
 */

const rien = () => {};
const TITRE_ECART = FICHES.find((f) => f.id === FICHE_ECART)!.titre;

function jourDecale(n: number): Jour {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return jourLocal(d);
}

beforeEach(() => {
  const m = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
});

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

/**
 * Depuis P16/S1, l'accueil ne montre qu'une carte du moment et range les autres sous « Ensuite »,
 * replié. Pour que « À lire aujourd'hui » (rang 7) soit la carte montrée, les cartes de rang
 * précédent n'ont rien à montrer : « Choisir un compagnon » remis à plus tard, point du jour passé
 * aujourd'hui (sans objectif, la carte « Où en êtes-vous ? » est passée aussi).
 */
function rienAvantALire(): void {
  localStorage.setItem(CLE_COMPAGNON, JSON.stringify({ ...etatCompagnonVide(), plusTard: true }));
  localStorage.setItem(CLE_POINT_DU_JOUR, JSON.stringify({ jour: jourDecale(0), humeur: null, confiance: null, passe: true }));
  if (localStorage.getItem(CLE_OBJECTIF) === null) {
    localStorage.setItem(CLE_OBJECTIF, JSON.stringify({ ...vide(), silences: { carteObjectif: jourDecale(0) } }));
  }
}

/** L'accueil d'une personne dont l'objectif est `etat`, avec une cigarette notée hier. */
function accueilAvecCigaretteHier(etat: EtatObjectif): string {
  localStorage.setItem(CLE_OBJECTIF, JSON.stringify(etat));
  rienAvantALire();
  localStorage.setItem(
    CLE_CARNET,
    JSON.stringify([{ id: 'a', dateHeure: `${jourDecale(-1)}T21:00`, contexte: '', ressenti: '' }]),
  );
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
    }),
  );
}

const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

describe("compagnon sur l'accueil : la fiche sur l'écart", () => {
  it("remonte pour « j'ai arrêté » avec une cigarette notée après la date d'arrêt", () => {
    const etat = changerObjectif(vide(), 'arrete', jourDecale(-5), { dateArret: jourDecale(-5) });
    expect(accueilAvecCigaretteHier(etat)).toContain(TITRE_ECART.replace("'", '&#x27;'));
  });

  it('ne remonte pas pour « je diminue », avec la même cigarette', () => {
    const etat = changerObjectif(vide(), 'diminue', jourDecale(-5), { cigsParJour: 10 });
    expect(accueilAvecCigaretteHier(etat)).not.toContain(TITRE_ECART.replace("'", '&#x27;'));
  });
});

// ---------------------------------------------------------------------------------------
// Un dossier sur la carte (P11/S15 ; L4-apprendre.md §I, « Forme arrêtée » §7)
// ---------------------------------------------------------------------------------------

/** Texte visible d'un rendu (balises retirées, apostrophes rendues). */
function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
}

/** Réponses de L1 enregistrées comme le fait l'app (`etp.patient.reponses`). */
function repondre(valeurs: Record<string, number>): void {
  const reponses = Object.fromEntries(Object.entries(valeurs).map(([id, valeur]) => [id, { valeur, date: '2026-12-01T10:00:00.000Z' }]));
  localStorage.setItem(CLE_REPONSES, JSON.stringify(reponses));
}

/** Le profil cité par le doc : réveil ≤ 30 min, habitude acquise (Horn f, l, r), confiance ≤ 3. */
function profilCite(): void {
  repondre({ 'cds-3': 10, 'horn-f': 0, 'horn-l': 0, 'horn-r': 0 });
  localStorage.setItem(CLE_MOTIVATIONS, JSON.stringify({ raisons: [], confiance: 2 }));
}

function accueil(avecDossier: boolean): string {
  rienAvantALire();
  return renderToStaticMarkup(
    createElement(Aujourdhui, {
      onNoter: rien,
      onOuvrirFiche: rien,
      onOuvrirOutil: rien,
      ...(avecDossier ? { onOuvrirDossier: rien } : {}),
      onOuvrirParcours: rien,
      onOuvrirMonObjectif: rien,
    }),
  );
}

/** Les entrées de la carte « À lire aujourd'hui », dans l'ordre. */
function entreesCarte(html: string): string[] {
  const carte = html.match(/<section[^>]*aria-labelledby="compagnon-titre"[\s\S]*?<\/section>/);
  if (carte === null) return [];
  return [...carte[0].matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => texte(m[1]).trim());
}

describe("compagnon sur l'accueil : un dossier à la place réservée", () => {
  const TITRE_MATIN = FICHES.find((f) => f.id === 'fiche-envies-matin')!.titre;
  const TITRE_SITUATIONS = FICHES.find((f) => f.id === 'fiche-situations')!.titre;
  const TITRE_CONFIANCE = FICHES.find((f) => f.id === 'fiche-confiance')!.titre;
  const NEF = trouverDossier('nicotine-et-fumee')!.titre;

  it('le profil cité : deux fiches, puis « Nicotine et fumée » suivi de l\'étiquette « Dossier »', () => {
    profilCite();
    expect(entreesCarte(accueil(true))).toEqual([TITRE_MATIN, TITRE_SITUATIONS, `${NEF} ${ETIQUETTE_DOSSIER}`]);
  });

  it('un dossier lu n\'est plus proposé : la carte d\'avant (avec ce profil, le dossier 1 à son tour)', () => {
    profilCite();
    localStorage.setItem(CLE_DOSSIERS, JSON.stringify({ lus: { 'nicotine-et-fumee': '2026-12-01' } }));
    expect(entreesCarte(accueil(true))[2]).toBe(`${trouverDossier('pourquoi-si-dur')!.titre} ${ETIQUETTE_DOSSIER}`);
    localStorage.setItem(CLE_DOSSIERS, JSON.stringify({ lus: { 'nicotine-et-fumee': '2026-12-01', 'pourquoi-si-dur': '2026-12-02' } }));
    expect(entreesCarte(accueil(true))).toEqual([TITRE_MATIN, TITRE_SITUATIONS, TITRE_CONFIANCE]);
  });

  it('sans rappel pour ouvrir un dossier (rendus isolés) : la carte d\'avant, sans dossier', () => {
    profilCite();
    expect(entreesCarte(accueil(false))).toEqual([TITRE_MATIN, TITRE_SITUATIONS, TITRE_CONFIANCE]);
    expect(texte(accueil(false))).not.toContain(ETIQUETTE_DOSSIER);
  });

  it('sans aucune réponse : pas de carte, exactement comme avant', () => {
    const avec = accueil(true);
    expect(avec).not.toContain('compagnon-titre');
    expect(avec).toBe(accueil(false));
  });

  it('la carte ne dit jamais pourquoi', () => {
    profilCite();
    const carte = accueil(true).match(/<section[^>]*aria-labelledby="compagnon-titre"[\s\S]*?<\/section>/)![0];
    expect(texte(carte)).not.toMatch(/parce que|d'après|selon vos|votre profil|recommand|pour vous/i);
  });

  it('un dossier de la carte s\'ouvre par le rappel du dossier, et seulement lui', () => {
    const appels: string[] = [];
    const rappels = {
      onOuvrirFiche: (id: string) => appels.push(`fiche:${id}`),
      onOuvrirOutil: (id: string) => appels.push(`outil:${id}`),
      onOuvrirDossier: (id: string) => appels.push(`dossier:${id}`),
    };
    const dossier = trouverDossier('nicotine-et-fumee')!;
    ouvrirProposition({ type: 'dossier', id: dossier.id, dossier }, rappels);
    ouvrirProposition({ type: 'fiche', id: 'fiche-confiance', fiche: FICHES.find((f) => f.id === 'fiche-confiance')! }, rappels);
    expect(appels).toEqual(['dossier:nicotine-et-fumee', 'fiche:fiche-confiance']);
  });

  it("PatientApp câble le rappel sur l'ouverture d'un dossier, et l'accueil le passe à la carte", () => {
    expect(sourceApp).toMatch(/<Aujourdhui[\s\S]*?onOuvrirDossier=\{\(id\) => empiler\(ouvrirDossier\(nav, id\)\)\}[\s\S]*?\/>/);
    expect(sourceAccueil).toMatch(/<Compagnon[\s\S]*?onOuvrirDossier=\{onOuvrirDossier\}[\s\S]*?\/>/);
  });
});

describe("« Obtenir des substituts » et la complémentaire santé solidaire (P23/S2)", () => {
  const PHRASE =
    "Avec la complémentaire santé solidaire et une ordonnance, les substituts remboursables sont pris en charge sans rien avancer.";
  const html = () =>
    renderToStaticMarkup(
      createElement(Fiche, { ficheId: "fiche-obtenir-substituts", onBack: rien, onOuvrirOutil: rien, onOuvrirSection: rien }),
    ).replace(/&#x27;/g, "'");

  it("dit la phrase de la décision, mot pour mot, juste après celle sur le remboursement", () => {
    expect(decisionP23.replace(/\s+/g, " ")).toContain(`« ${PHRASE} »`);
    expect(html()).toContain(`la plupart d'entre eux. ${PHRASE} `);
  });

  it("cite la complémentaire santé solidaire en pied de fiche", () => {
    expect(html()).toMatch(/D’après : [^<]*Complémentaire santé solidaire, 2026/);
  });
});
