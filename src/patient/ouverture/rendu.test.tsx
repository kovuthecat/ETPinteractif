/**
 * L'ouverture (P12/S14) : la présentation (T1). Rendus statiques avec un stockage simulé — sans DOM
 * dans la suite (aucune bibliothèque de test ajoutée), un geste se prouve par la fonction même que
 * l'écran appelle, par ce qui est relu dans le stockage, et par le câblage lu dans la source.
 * (Les écrans se jouent au navigateur en S18.)
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import doc from '../../../docs/patient/premier-lancement.md?raw';
import { controlerTexte } from '../../content/tabac/controleTextes';
import Aujourdhui from '../espaces/Aujourdhui';
import MonParcours from '../espaces/MonParcours';
import { CLE_OBJECTIF, lireObjectif } from '../objectif/objectif';
import { PHRASE_PLUS_TARD, PLUS_TARD, REPONSES, renvoiPour, SOUS_TITRE_CARTE, TITRE_CARTE } from '../objectif/textes';
import PatientApp from '../PatientApp';
import sourceApp from '../PatientApp.tsx?raw';
import { NUMEROS_AIDE } from '../pointDuJour/etatPointDuJour';
import { CLE_PRESENTATION } from './etat';
import sourceEtat from './etat.ts?raw';
import Presentation, { terminerPlusTard, terminerSurChoix } from './Presentation';
import sourcePresentation from './Presentation.tsx?raw';
import {
  ECRANS_PRESENTATION,
  FERMER,
  lignesAidePresentation,
  NOMBRE_ECRANS_PREMIERE,
  NOMBRE_ECRANS_REVUE,
  P1,
  P2,
  P3,
  REVOIR_LA_PRESENTATION,
} from './textes';
import * as textes from './textes';

const rien = () => {};

function simulerStockage(contenu: Record<string, string> = {}) {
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
  return m;
}

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[\s  ]+/g, ' ')
    .trim();
}

/** Le doc d'autorité, espaces normalisés (ses phrases sont coupées en fin de ligne). */
const DOC = doc.replace(/\s+/g, ' ');

function ecranPremiere(ecran: number): string {
  return renderToStaticMarkup(<Presentation mode="premiere" ecran={ecran} onAller={rien} onPrecedent={rien} onTerminer={rien} />);
}

function ecranRevue(ecran: number): string {
  return renderToStaticMarkup(<Presentation mode="revue" ecran={ecran} onAller={rien} onPrecedent={rien} onFermer={rien} />);
}

/** Les libellés des boutons d'un rendu. */
function boutons(html: string): string[] {
  return Array.from(html.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/g), (m) => texte(m[1]));
}

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
  delete (globalThis as { window?: unknown }).window;
});

describe('Les textes de la présentation (§A), mot pour mot', () => {
  const phrases: string[] = [];
  for (const e of ECRANS_PRESENTATION) {
    phrases.push(e.titre);
    if ('texte' in e) phrases.push(...e.texte);
    if (e.id === 'espaces') for (const x of e.espaces) phrases.push(x.nom, x.texte);
    if (e.id === 'aide') phrases.push(e.apres);
  }
  const aide = lignesAidePresentation().map((ligne) =>
    ligne.map((s) => (typeof s === 'string' ? s : s.affichage)).join(''),
  );

  it('chaque phrase et chaque titre est dans le doc validé, tels quels', () => {
    for (const phrase of [...phrases, ...aide]) expect(DOC, phrase).toContain(phrase);
  });

  it('H1 dit « idées noires » (présentation seule), H2 est la ligne existante ; les quatre numéros sont des liens', () => {
    expect(aide).toEqual([
      'Si vous avez des idées noires : appelez le 3114, gratuit, jour et nuit. En cas de danger immédiat : le 15 ou le 112.',
      'Pour parler de votre tabac : Tabac Info Service, 39 89.',
    ]);
    const html = ecranPremiere(4);
    for (const n of Object.values(NUMEROS_AIDE)) expect(html).toContain(`href="${n.tel}"`);
  });

  it('un numéro qui cesse d’être vérifié disparaît, la phrase se recompose (comme `lignesAide`)', () => {
    const sansSamu = { ...NUMEROS_AIDE, samu: { ...NUMEROS_AIDE.samu, verifie: false } };
    const t = lignesAidePresentation(sansSamu).map((l) => l.map((s) => (typeof s === 'string' ? s : s.affichage)).join(''));
    expect(t[0]).toContain('idées noires');
    expect(t[0]).toContain('le 112.');
    expect(t[0]).not.toContain('15');
  });

  it('chaque texte, mots d’interface compris, passe `controlerTexte`', () => {
    const tous = [...phrases, ...aide, ...Object.values(textes as Record<string, unknown>).filter((v): v is string => typeof v === 'string')];
    for (const phrase of tous) expect(controlerTexte(phrase), phrase).toEqual([]);
    // Ni « traitement », ni promesse ; P1 et P2 à l'écran 1, P3 à l'écran 5.
    expect(tous.join(' ')).not.toMatch(/traitement|vous aide à arrêter/i);
    expect(texte(ecranPremiere(0))).toContain(`${P1} ${P2}`);
    expect(texte(ecranPremiere(4))).toContain(P3);
  });
});

describe('Première ouverture : six écrans, aucune sortie avant la fin', () => {
  it('sur aucun des six écrans, ni « Passer » ni « Fermer » ; « Précédent » absent du premier seul', () => {
    for (let i = 0; i < NOMBRE_ECRANS_PREMIERE; i++) {
      const html = ecranPremiere(i);
      const b = boutons(html);
      const t = texte(html);
      expect(t, `écran ${i + 1}`).not.toMatch(/Passer|Fermer|Ignorer/);
      expect(b.includes('Précédent'), `écran ${i + 1}`).toBe(i > 0);
      expect(t).toContain(`Sans filtre ${i + 1} sur 6`);
      // Le titre de l'écran prend le focus.
      expect(html).toMatch(/<h1[^>]*tabindex="-1"/);
    }
  });

  it('écrans 1 à 5 : « Suivant » ; écran 6 : « Où en êtes-vous ? », les trois réponses, « Précédent » et « Plus tard »', () => {
    for (let i = 0; i < 5; i++) expect(boutons(ecranPremiere(i)).at(-1)).toBe('Suivant');
    simulerStockage();
    const html = ecranPremiere(5);
    const t = texte(html);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${TITRE_CARTE.replace('?', '\\?')}</h1>`));
    expect(t).toContain(SOUS_TITRE_CARTE);
    for (const r of Object.values(REPONSES)) expect(t).toContain(r.libelle);
    expect(boutons(html).slice(-2)).toEqual(['Précédent', PLUS_TARD]);
    expect(t).not.toContain('Suivant');
  });

  it("l'écran 2 montre les deux gestes, inertes (aucun bouton de plus) ; le contenu suit le doc écran par écran", () => {
    const html = ecranPremiere(1);
    expect(boutons(html)).toEqual(['Précédent', 'Suivant']);
    expect(texte(html)).toContain("J'ai une envie de fumer Noter une cigarette");
    expect(ECRANS_PRESENTATION.map((e) => e.titre)).toEqual([
      'Bienvenue dans Sans filtre',
      "Quand l'envie arrive",
      'Comprendre, et suivre son chemin',
      'Rien ne quitte votre téléphone',
      "Où trouver de l'aide",
    ]);
  });

  it('un index hors bornes est ramené au premier ou au dernier écran', () => {
    expect(texte(ecranPremiere(-3))).toContain('1 sur 6');
    simulerStockage();
    expect(texte(ecranPremiere(42))).toContain('6 sur 6');
  });

  it("le rendu d'un écran n'écrit rien ; la marque n'est écrite qu'à la fin, par un choix ou « Plus tard »", () => {
    const m = simulerStockage();
    for (let i = 0; i < NOMBRE_ECRANS_PREMIERE; i++) ecranPremiere(i);
    expect(m.has(CLE_PRESENTATION)).toBe(false);
    expect(terminerSurChoix('prepare', { datePrevue: null }, null)).toEqual({ objectif: 'prepare', de: null });
    expect(m.get(CLE_PRESENTATION)).toBe('1');
    expect(lireObjectif().objectif).toBe('prepare');

    const m2 = simulerStockage();
    expect(terminerPlusTard()).toBe('plus-tard');
    expect(m2.get(CLE_PRESENTATION)).toBe('1');
    // « Plus tard » : la question revient le lendemain, comme sur la carte d'aujourd'hui.
    expect(lireObjectif().objectif).toBeNull();
    expect(lireObjectif().silences.carteObjectif).toBeDefined();
  });

  it("les deux fins passent par ces fonctions, et seulement à l'écran 6 (lu dans la source)", () => {
    expect(sourcePresentation).toMatch(/onValider=\{\(objectif, saisie\) => onTerminer\?\.\(terminerSurChoix\(objectif, saisie, etat\.objectif\)\)\}/);
    expect(sourcePresentation).toMatch(/onClick=\{\(\) => onTerminer\?\.\(terminerPlusTard\(\)\)\}/);
    expect(sourcePresentation.match(/marquerPresentationVue\(\)/g)).toHaveLength(2);
  });
});

describe("La fin mène à Aujourd'hui (planche 2 A)", () => {
  it("après un choix : Aujourd'hui dit la phrase de renvoi de l'objectif choisi", () => {
    simulerStockage();
    terminerSurChoix('diminue', { cigsParJour: 12 }, null);
    const t = texte(
      renderToStaticMarkup(
        <Aujourdhui
          onEnvie={rien}
          onNoter={rien}
          onOuvrirFiche={rien}
          onOuvrirOutil={rien}
          onOuvrirParcours={rien}
          onOuvrirMonObjectif={rien}
          depuisPresentation={{ objectif: 'diminue', de: null }}
        />,
      ),
    );
    expect(t).toContain(renvoiPour('diminue'));
    expect(t).not.toContain(TITRE_CARTE);
  });

  it("après « Plus tard » : la phrase de « Plus tard », une fois, sans la carte", () => {
    simulerStockage();
    terminerPlusTard();
    const props = { onEnvie: rien, onNoter: rien, onOuvrirFiche: rien, onOuvrirOutil: rien, onOuvrirParcours: rien, onOuvrirMonObjectif: rien };
    const t = texte(renderToStaticMarkup(<Aujourdhui {...props} depuisPresentation="plus-tard" />));
    expect(t).toContain(PHRASE_PLUS_TARD);
    expect(t).not.toContain(TITRE_CARTE);
    // Une autre visite (rien de passé par la présentation) : plus de phrase.
    expect(texte(renderToStaticMarkup(<Aujourdhui {...props} />))).not.toContain(PHRASE_PLUS_TARD);
  });

  it("PatientApp : la fin remplace l'entrée de base par Aujourd'hui, sans laisser d'écran de présentation derrière", () => {
    expect(sourceApp).toMatch(/const terminerPresentation = \(fin: FinPresentation\) => \{[\s\S]*?window\.history\.replaceState\(ACCUEIL, ''\);[\s\S]*?enAttente\.current = ACCUEIL;\s*back\(nav\.idx\);/);
    expect(sourceApp).toMatch(/<Presentation[\s\S]*?onTerminer=\{terminerPresentation\}[\s\S]*?\/>/);
  });
});

describe('La porte, en mémoire (PatientApp)', () => {
  function monterApp(): string {
    (globalThis as { window?: unknown }).window = { history: { state: null } };
    return texte(renderToStaticMarkup(<PatientApp />));
  }

  it('appareil neuf : la présentation, plein écran (sans la barre des espaces) ; marque présente : Aujourd’hui', () => {
    simulerStockage();
    const neuf = monterApp();
    expect(neuf).toContain('Bienvenue dans Sans filtre');
    expect(neuf).not.toContain('Mes outils Mon parcours');
    simulerStockage({ [CLE_PRESENTATION]: '1' });
    const vu = monterApp();
    expect(vu).not.toContain('Bienvenue dans Sans filtre');
    expect(vu).toContain("J'ai une envie de fumer");
  });

  it('état d’historique d’un autre écran, porte ouverte : la présentation quand même (jamais l’app avant la fin)', () => {
    simulerStockage();
    (globalThis as { window?: unknown }).window = { history: { state: { espace: 'parcours', donnees: true, idx: 2 } } };
    expect(texte(renderToStaticMarkup(<PatientApp />))).toContain('Bienvenue dans Sans filtre');
  });

  it('« Tout effacer » en cours de séance ne la fait pas surgir : la porte est lue une fois, jamais abonnée', () => {
    // Décidée dans l'initialiseur d'un état, à côté de l'amorçage ; fermée seulement par la fin.
    expect(sourceApp).toMatch(/useState\(\(\) => presentationAMontrer\(etatDonnees\)\)/);
    expect(sourceApp.match(/setPresentationOuverte\(/g)).toHaveLength(2);
    expect(sourceApp).not.toMatch(/surChangementDonnees|surEffacementDonnees/);
    // Le module de la marque n'offre aucun abonnement.
    expect(sourceEtat).not.toMatch(/surChangementDonnees|surEffacementDonnees|useEffect|useState/);
  });
});

describe('Rouverte depuis « À propos » (En attente n° 2, réponse (2-i))', () => {
  it('« Revoir la présentation » en bas d’« À propos », dans Mon parcours', () => {
    simulerStockage();
    const t = texte(
      renderToStaticMarkup(
        <MonParcours
          onOuvrirDonnees={rien}
          onOuvrirProfil={rien}
          onOuvrirMonObjectif={rien}
          onOuvrirOutil={rien}
          onOuvrirComprendre={rien}
          onRevoirPresentation={rien}
        />,
      ),
    );
    expect(t.indexOf(REVOIR_LA_PRESENTATION)).toBeGreaterThan(t.indexOf('À propos'));
    expect(DOC).toContain(`lien « ${REVOIR_LA_PRESENTATION} » en bas d'« À propos »`);
  });

  it('cinq écrans, « Fermer » en haut de chacun et en bas du cinquième ; pas d’écran de l’objectif', () => {
    for (let i = 0; i < NOMBRE_ECRANS_REVUE; i++) {
      const b = boutons(ecranRevue(i));
      expect(b[0], `écran ${i + 1}`).toBe(FERMER);
      expect(texte(ecranRevue(i))).toContain(`${i + 1} sur 5`);
    }
    expect(boutons(ecranRevue(4)).slice(-2)).toEqual(['Précédent', FERMER]);
    const dernier = texte(ecranRevue(9));
    expect(dernier).toContain("Où trouver de l'aide");
    expect(dernier).not.toContain(TITRE_CARTE);
  });

  it('rouverte, elle ne touche pas la marque', () => {
    const m = simulerStockage({ [CLE_OBJECTIF]: '{}' });
    for (let i = 0; i < NOMBRE_ECRANS_REVUE; i++) ecranRevue(i);
    expect(m.has(CLE_PRESENTATION)).toBe(false);
  });
});
