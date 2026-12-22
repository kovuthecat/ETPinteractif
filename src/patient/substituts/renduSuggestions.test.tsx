/**
 * Les suggestions dans Comprendre (plan P11, S15, T2 ; `docs/patient/L4-apprendre.md` §I et
 * « Forme arrêtée » §7) : un bloc « Pour vous » en tête du sommaire, qui met en avant les dossiers
 * de la table, non lus, dans l'ordre de la table — sans rien retirer des tuiles, sans phrase qui dise
 * pourquoi. Plus le contrôle des tournures interdites sur les trois écrans touchés (Comprendre, la
 * carte d'Aujourd'hui, Mon profil). Stockage simulé ; le N1 au navigateur est joué par S16.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DOSSIERS, trouverDossier } from '../../content/tabac/dossiers';
import { CLE_CARNET } from '../carnet/lireCarnet';
import sourceCompagnon from '../compagnon/Compagnon.tsx?raw';
import { CLE_DOSSIERS } from '../dossiers/etat';
import { CLE_MOTIVATIONS } from '../motivations/motivations';
import { CLE_OBJECTIF, OBJECTIF_VIDE, changerObjectif } from '../objectif/objectif';
import sourceProfil from '../profil/MonProfil.tsx?raw';
import { TITRE_QUESTION } from '../questions/QuestionRepartie';
import { CLE_REPONSES } from '../tests/reponses';
import PatientSubstituts, { TITRE_POUR_VOUS } from './PatientSubstituts';
import { LIGNE_FORME_RAPIDE } from './formeRapide';
import sourceComprendre from './PatientSubstituts.tsx?raw';

const rien = () => {};

type Props = Parameters<typeof PatientSubstituts>[0];

const PROPS: Props = {
  liste: null,
  onOpenListe: rien,
  forme: null,
  onOpenForme: rien,
  onBack: rien,
  onOpenSection: rien,
  onOpenFiche: rien,
  onOpenDossier: rien,
};

let stockage: Map<string, string>;

beforeEach(() => {
  stockage = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => stockage.get(k) ?? null,
    setItem: (k: string, v: string) => void stockage.set(k, v),
    removeItem: (k: string) => void stockage.delete(k),
    key: (i: number) => [...stockage.keys()][i] ?? null,
    get length() {
      return stockage.size;
    },
  };
});

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function repondre(valeurs: Record<string, number>): void {
  const reponses = Object.fromEntries(Object.entries(valeurs).map(([id, valeur]) => [id, { valeur, date: '2026-12-01T10:00:00.000Z' }]));
  stockage.set(CLE_REPONSES, JSON.stringify(reponses));
}

function confiance(n: number): void {
  stockage.set(CLE_MOTIVATIONS, JSON.stringify({ raisons: [], confiance: n }));
}

function lus(...ids: string[]): void {
  stockage.set(CLE_DOSSIERS, JSON.stringify({ lus: Object.fromEntries(ids.map((id) => [id, '2026-12-01'])) }));
}

function sommaire(props: Partial<Props> = {}): string {
  return renderToStaticMarkup(createElement(PatientSubstituts, { ...PROPS, ...props }));
}

function texte(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
}

const BLOC = /<section[^>]*aria-labelledby="comprendre-pour-vous-titre"[\s\S]*?<\/section>/;

/** Titres des dossiers du bloc « Pour vous », dans l'ordre ; `null` s'il n'y a pas de bloc. */
function bloc(html: string): string[] | null {
  const trouve = html.match(BLOC);
  if (trouve === null) return null;
  return [...trouve[0].matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g)].map((m) => texte(m[1]).trim());
}

const titre = (id: string) => trouverDossier(id)!.titre;
const compter = (html: string, mot: string) => texte(html).split(mot).length - 1;

describe('Comprendre : le bloc « Pour vous »', () => {
  it('avec des réponses : les dossiers proposés, dans l\'ordre de la table (Sug-1 d\'abord), en tête du sommaire', () => {
    // Habitude (Sug-3) puis délai (Sug-1) dans l'ordre des observations : la table fait passer le dossier 2 d'abord.
    repondre({ 'horn-f': 0, 'cds-3': 10 });
    const html = sommaire();
    expect(bloc(html)).toEqual([titre('nicotine-et-fumee'), titre('pourquoi-si-dur')]);
    const t = texte(html);
    expect(t).toContain(TITRE_POUR_VOUS);
    // En tête : sous le titre de l'écran, au-dessus des trois entrées.
    expect(t.indexOf('Comprendre')).toBeLessThan(t.indexOf(TITRE_POUR_VOUS));
    expect(t.indexOf(TITRE_POUR_VOUS)).toBeLessThan(t.indexOf('Les six formes'));
  });

  it('les dossiers proposés restent aussi à leur place dans les tuiles (rien n\'est retiré)', () => {
    repondre({ 'cds-3': 10, 'horn-f': 0 });
    const html = sommaire();
    // Proposés : deux fois (bloc et tuiles) ; les autres, une fois ; les quatre tuiles sont là.
    expect(compter(html, titre('nicotine-et-fumee'))).toBe(2);
    expect(compter(html, titre('pourquoi-si-dur'))).toBe(2);
    expect(compter(html, titre('ce-que-l-arret-repare'))).toBe(1);
    expect(compter(html, titre('faux-pas-et-rechute'))).toBe(1);
    const tuiles = html.match(/<section[^>]*aria-labelledby="titre-liste-dossiers"[\s\S]*?<\/section>/)![0];
    for (const d of DOSSIERS) expect(texte(tuiles), d.id).toContain(d.titre);
  });

  it('chaque ligne du bloc : vignette, titre, chevron ; aucune phrase, ni sous le titre ni sous un dossier', () => {
    repondre({ 'cds-3': 10 });
    const trouve = sommaire().match(BLOC)![0];
    expect(texte(trouve).trim()).toBe(`${TITRE_POUR_VOUS} ${titre('nicotine-et-fumee')}`);
    expect(trouve).not.toMatch(/<p[\s>]/);
    expect(trouve.match(/<svg/g)).toHaveLength(2); // la vignette et le chevron
  });

  it('les entrées du compagnon comptent aussi : confiance basse (Sug-7), écart après l\'arrêt (Sug-8)', () => {
    confiance(2);
    expect(bloc(sommaire())).toEqual([titre('pourquoi-si-dur')]);

    stockage.clear();
    const hier = new Date();
    hier.setDate(hier.getDate() - 1);
    const jour = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const arret = new Date();
    arret.setDate(arret.getDate() - 5);
    const etat = changerObjectif({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} }, 'arrete', jour(arret), {
      dateArret: jour(arret),
    });
    stockage.set(CLE_OBJECTIF, JSON.stringify(etat));
    stockage.set(CLE_CARNET, JSON.stringify([{ id: 'a', dateHeure: `${jour(hier)}T21:00`, contexte: '', ressenti: '' }]));
    expect(bloc(sommaire())).toEqual([titre('faux-pas-et-rechute')]);
  });

  it('le dossier 3 n\'est jamais dans le bloc', () => {
    repondre(Object.fromEntries('abcdefghijklmnopqr'.split('').map((l) => [`horn-${l}`, 0])));
    confiance(0);
    expect(bloc(sommaire())).not.toContain(titre('ce-que-l-arret-repare'));
  });

  it('un dossier lu n\'y est plus, et reste dans les tuiles ; tous lus : pas de bloc', () => {
    repondre({ 'cds-3': 10, 'horn-f': 0 });
    lus('nicotine-et-fumee');
    const html = sommaire();
    expect(bloc(html)).toEqual([titre('pourquoi-si-dur')]);
    expect(compter(html, titre('nicotine-et-fumee'))).toBe(1);
    lus('nicotine-et-fumee', 'pourquoi-si-dur');
    expect(bloc(sommaire())).toBeNull();
    expect(texte(sommaire())).not.toContain(TITRE_POUR_VOUS);
  });

  it('sans aucune réponse : pas de bloc, et le sommaire est exactement celui d\'avant', () => {
    const sans = sommaire();
    expect(bloc(sans)).toBeNull();
    expect(texte(sans)).not.toContain(TITRE_POUR_VOUS);
    // Le même sommaire, avec une réponse qui fait proposer un dossier (confiance : aucune autre
    // partie de l'écran n'en dépend) : il ne diffère que du bloc, retiré ici, octet pour octet.
    confiance(2);
    const avec = sommaire();
    expect(bloc(avec)).not.toBeNull();
    expect(avec.replace(BLOC, '')).toBe(sans);
  });

  it('sans rappel d\'ouverture (rendus isolés) : ni bloc, ni tuiles', () => {
    repondre({ 'cds-3': 10 });
    const html = renderToStaticMarkup(createElement(PatientSubstituts, { ...PROPS, onOpenDossier: undefined }));
    expect(bloc(html)).toBeNull();
    expect(texte(html)).not.toContain(TITRE_POUR_VOUS);
  });

  it('le bloc n\'est que dans le sommaire, pas dans une liste ouverte', () => {
    repondre({ 'cds-3': 10 });
    for (const liste of ['substituts', 'protocole', 'fiches'] as const) {
      expect(bloc(sommaire({ liste })), liste).toBeNull();
    }
  });
});

describe('aucune phrase d\'explication sur les trois écrans touchés (L4-apprendre.md §J)', () => {
  // « Votre profil se construit à partir de vos réponses » (Mon profil vide) décrit l'écran, pas une
  // suggestion : seule la tournure qui justifie une mise en avant est visée.
  const INTERDITES = /parce que vous|d['’]après (vos|votre)|selon (vos|votre)|recommandé|conseillé pour vous|adapté à vous/i;

  it('les sources de Comprendre, de la carte et de Mon profil n\'en contiennent aucune', () => {
    for (const [nom, source] of [
      ['PatientSubstituts.tsx', sourceComprendre],
      ['Compagnon.tsx', sourceCompagnon],
      ['MonProfil.tsx', sourceProfil],
    ] as const) {
      expect(source, nom).not.toMatch(INTERDITES);
    }
  });

  it('le rendu de Comprendre avec des réponses non plus', () => {
    repondre({ 'cds-3': 10, 'horn-f': 0, 'horn-d': 0 });
    confiance(1);
    expect(texte(sommaire())).not.toMatch(INTERDITES);
  });

  it('le contrôle rougit sur une tournure fautive (anti-raccourci)', () => {
    for (const fautive of [
      'Parce que vous fumez tôt le matin',
      "D'après votre profil",
      "D'après vos réponses, ce dossier",
      'Recommandé pour vous',
    ]) {
      expect(fautive).toMatch(INTERDITES);
    }
  });
});

describe('Comprendre ne pose plus la question de profil (P22/S7 : Aujourd\'hui seulement)', () => {
  it('ni le sommaire, ni ses listes, sans aucune réponse enregistrée', () => {
    for (const props of [{}, { liste: 'substituts' as const }, { liste: 'protocole' as const }, { liste: 'fiches' as const }]) {
      expect(texte(sommaire(props)), JSON.stringify(props)).not.toContain(TITRE_QUESTION);
    }
  });
});

describe('la forme rapide, en pleine envie (P18/S6, planche 9)', () => {
  it('le texte est celui validé sur la maquette, sans aucun chiffre de dose', () => {
    expect(LIGNE_FORME_RAPIDE).toBe(
      "Si un professionnel vous a conseillé une forme rapide (gomme, pastille, spray), c'est le moment de la prendre.",
    );
    expect(LIGNE_FORME_RAPIDE).not.toMatch(/\d/);
    expect(LIGNE_FORME_RAPIDE).not.toMatch(/\b(mg|dose|dosage|heure|minute)s?\b/i);
  });

  it('la liste « Les six formes » la dit en pleine envie, avant la phrase de cadrage', () => {
    const t = texte(sommaire({ liste: 'substituts', enEnvie: true }));
    expect(t).toContain(LIGNE_FORME_RAPIDE);
    expect(t.indexOf(LIGNE_FORME_RAPIDE)).toBeLessThan(t.indexOf('Choisissez le substitut'));
    expect(t.indexOf('Les six formes')).toBeLessThan(t.indexOf(LIGNE_FORME_RAPIDE));
  });

  it('hors envie, et sur les autres écrans, l\'écran est exactement celui d\'avant', () => {
    const sans = sommaire({ liste: 'substituts' });
    expect(texte(sans)).not.toContain(LIGNE_FORME_RAPIDE);
    expect(sommaire({ liste: 'substituts', enEnvie: false })).toBe(sans);
    // La ligne retirée du rendu en envie, il reste l'écran d'avant, octet pour octet.
    const avec = sommaire({ liste: 'substituts', enEnvie: true });
    expect(avec.replace(/<p class="[^"]*" data-substituts="forme-rapide">[\s\S]*?<\/p>/, '')).toBe(sans);
    for (const props of [{}, { liste: 'protocole' as const }, { liste: 'fiches' as const }]) {
      expect(texte(sommaire({ ...props, enEnvie: true })), JSON.stringify(props)).not.toContain(LIGNE_FORME_RAPIDE);
    }
  });
});
