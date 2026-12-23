/**
 * L'ouverture (P12/S14) : la présentation (T1), puis « comment débuter » (T2). Rendus statiques avec un stockage simulé — sans DOM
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
import Reglages from '../espaces/Reglages';
import { NUMEROS_A_PROPOS } from '../compagnon/aPropos';
import { CLE_OBJECTIF, lireObjectif } from '../objectif/objectif';
import { PHRASE_PLUS_TARD, PLUS_TARD, REPONSES, renvoiPour, SOUS_TITRE_CARTE, TITRE_CARTE } from '../objectif/textes';
import { NOM_APP } from '../identite';
import PatientApp from '../PatientApp';
import sourceApp from '../PatientApp.tsx?raw';
import { lignesAide, NUMEROS_AIDE } from '../pointDuJour/etatPointDuJour';
import { effacerDonneesPatient } from '../lib/storage';
import sourceMonObjectif from '../objectif/MonObjectif.tsx?raw';
import sourceAccueil from '../espaces/Aujourdhui.tsx?raw';
import sourceUseObjectif from '../objectif/useObjectif.ts?raw';
import { choisirObjectif } from '../objectif/useObjectif';
import { CartePremiersPas, LignePremiersPas, ouvrirCiblePas } from './CartePremiersPas';
import { CLE_PREMIERS_PAS, CLE_PRESENTATION, lirePremiersPas, oublierMemoirePremiersPas, rangerPremiersPas } from './etat';
import {
  ACCUSE_RANGE,
  JOUR_CHOISI_TITRE,
  MES_PREMIERS_PAS,
  PAS_FAIT,
  PREMIERS_PAS,
  RANGER,
  TITRE_CARTE_PREMIERS_PAS,
  VOIR_TOUS_MES_PREMIERS_PAS,
  SOURCES_PAS_VIDES,
} from './premiersPas';
import sourceEtat from './etat.ts?raw';
import Presentation, { terminerPlusTard, terminerSurChoix } from './Presentation';
import sourcePresentation from './Presentation.tsx?raw';
import {
  D_A,
  D_B,
  ECRANS_PRESENTATION,
  FERMER,
  lignesAidePresentation,
  MEDICAMENTS,
  NOMBRE_ECRANS_PREMIERE,
  NOMBRE_ECRANS_REVUE,
  P1,
  P2,
  P3,
  REVOIR_LA_PRESENTATION,
  TITRE_BIENVENUE,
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
  oublierMemoirePremiersPas();
  delete (globalThis as { localStorage?: unknown }).localStorage;
  delete (globalThis as { window?: unknown }).window;
});

describe('Les textes de la présentation (§A), mot pour mot', () => {
  const phrases: string[] = [];
  for (const e of ECRANS_PRESENTATION) {
    phrases.push(e.titre);
    if ('texte' in e) phrases.push(...e.texte);
    if (e.id === 'aide') phrases.push(e.apres);
  }
  const aide = lignesAidePresentation().map((ligne) =>
    ligne.map((s) => (typeof s === 'string' ? s : s.affichage)).join(''),
  );

  it('chaque phrase et chaque titre est dans le doc validé, tels quels', () => {
    for (const phrase of [...phrases, ...aide]) expect(DOC, phrase).toContain(phrase);
  });

  it("l'aide de la présentation : la seule ligne de Tabac Info Service, numéro en lien ; ni 3114, ni 15, ni 112 (décision du 2026-12-22)", () => {
    expect(aide).toEqual(['Pour parler de votre tabac : Tabac Info Service, 39 89.']);
    const html = ecranPremiere(1);
    expect(texte(html)).toContain("Où trouver de l'aide");
    expect(html).toContain(`href="${NUMEROS_AIDE.tabacInfoService.tel}"`);
    for (const n of [NUMEROS_AIDE.suicide, NUMEROS_AIDE.samu, NUMEROS_AIDE.urgences]) expect(html).not.toContain(`href="${n.tel}"`);
    expect(texte(html)).not.toMatch(/idées noires|danger immédiat/);
  });

  it('« 3114 » absent de tous les écrans de la présentation, première fois comme rouverte', () => {
    simulerStockage();
    for (let i = 0; i < NOMBRE_ECRANS_PREMIERE; i++) expect(ecranPremiere(i), `écran ${i + 1}`).not.toContain('3114');
    for (let i = 0; i < NOMBRE_ECRANS_REVUE; i++) expect(ecranRevue(i), `écran revu ${i + 1}`).not.toContain('3114');
    // Le contrôle ne passe pas à vide : l'écran d'aide est bien dans la boucle.
    expect(texte(ecranPremiere(1))).toContain(P3);
  });

  it('le 3114 reste hors de la présentation : les numéros d’« À propos » (sur Mon parcours) et `lignesAide`', () => {
    simulerStockage();
    expect(NUMEROS_A_PROPOS.flat()).toContain(NUMEROS_AIDE.suicide);
    expect(parcours()).toContain('3114');
    expect(lignesAide().flat()).toContain(NUMEROS_AIDE.suicide);
  });

  it('un numéro qui cesse d’être vérifié disparaît : sans Tabac Info Service vérifié, aucune ligne d’aide', () => {
    const sansTis = { ...NUMEROS_AIDE, tabacInfoService: { ...NUMEROS_AIDE.tabacInfoService, verifie: false } };
    expect(lignesAidePresentation(sansTis)).toEqual([]);
    // Et la ligne du 3114 ne revient pas quand c'est lui qui n'est plus vérifié (le 15 et le 112 avec).
    const sans3114 = { ...NUMEROS_AIDE, suicide: { ...NUMEROS_AIDE.suicide, verifie: false } };
    expect(lignesAidePresentation(sans3114)).toEqual(lignesAidePresentation());
  });

  it('chaque texte, mots d’interface compris, passe `controlerTexte`', () => {
    const tous = [...phrases, ...aide, ...Object.values(textes as Record<string, unknown>).filter((v): v is string => typeof v === 'string')];
    for (const phrase of tous) expect(controlerTexte(phrase), phrase).toEqual([]);
    // Ni « traitement », ni promesse ; l'accueil et la vie privée à l'écran 1, l'aide à l'écran 2.
    expect(tous.join(' ')).not.toMatch(/traitement|vous aide à arrêter/i);
    expect(texte(ecranPremiere(0))).toContain(`${P1} ${P2} ${D_A} ${D_B}`);
    expect(texte(ecranPremiere(1))).toContain(`${P3} ${MEDICAMENTS}`);
  });
});

describe('Les textes du 2026-12-22 (P22/S1)', () => {
  it("à l'écran, mot pour mot ; l'ancienne phrase est partie", () => {
    const accueil = texte(ecranPremiere(0));
    expect(accueil).toContain(
      "Elle ne fixe pas la dose : elle vous aide à l'ajuster, avec votre soignant. Elle ne remplace pas un professionnel de santé.",
    );
    expect(accueil).not.toContain('ni dose ni avis médical');
    expect(texte(ecranPremiere(1))).toContain(
      "Il existe aussi des médicaments sur ordonnance pour arrêter de fumer. Votre médecin peut vous dire s'ils vous conviennent.",
    );
  });
});

describe('Les textes du 2026-12-23 (P23/S3)', () => {
  it("à l'écran, mot pour mot ; les anciennes phrases sont parties", () => {
    const accueil = texte(ecranPremiere(0));
    expect(accueil).toContain(
      "Que vous ayez décidé ou non d'arrêter, cette application réunit des informations et des outils, à votre rythme.",
    );
    expect(accueil).not.toContain('pour qui veut arrêter de fumer ou fumer moins');
    const aide = texte(ecranPremiere(1));
    expect(aide).toContain('Ce numéro reste dans Mon parcours, « À propos ».');
    expect(aide).not.toContain('Ces numéros restent');
  });
});

describe('Le nom et le titre du premier écran (P15/S7)', () => {
  it("le titre de l'écran « bienvenue » est exactement « Bienvenue », celui que consigne le doc d'autorité", () => {
    expect(TITRE_BIENVENUE).toBe('Bienvenue');
    expect(ECRANS_PRESENTATION[0]).toMatchObject({ id: 'bienvenue', titre: 'Bienvenue' });
    expect(DOC).toContain('**Écran 1 sur 3 — « Bienvenue »**');
    expect(texte(ecranPremiere(0))).toContain(`${NOM_APP} 1 sur 3 Bienvenue`);
  });

  it("le nom de l'app n'est écrit qu'une fois : l'en-tête le lit dans `identite.ts`, aucune copie en dur", () => {
    expect(NOM_APP).toBe('En chemin');
    expect(sourcePresentation).toMatch(/<span className=\{styles\.nom\}>\{NOM_APP\}<\/span>/);
    expect(sourcePresentation).not.toContain(NOM_APP);
    expect(textes).not.toHaveProperty('NOM_EN_TETE');
    for (const valeur of Object.values(textes as Record<string, unknown>)) {
      if (typeof valeur === 'string') expect(valeur).not.toContain(NOM_APP);
    }
  });

  it('le nom s\'écrit en vraie italique à empattements : classe, déclaration de police et fichier présents', () => {
    const css = lireFichier('./ouverture.module.css');
    expect(css).toMatch(/\.nom \{[^}]*font-family: 'Source Serif 4 Italique'[^}]*font-style: italic/);
    expect(css).toMatch(/@font-face \{[^}]*font-family: 'Source Serif 4 Italique'[^}]*url\('\/fonts\/SourceSerif4-latin-italic\.woff2'\)/);
    // Le fichier existe et est bien une police woff2 (signature « wOF2 »).
    expect(lireFichier('../../../public/fonts/SourceSerif4-latin-italic.woff2', 'latin1').slice(0, 4)).toBe('wOF2');
  });
});

describe('Première ouverture : trois écrans, aucune sortie avant la fin', () => {
  it('sur aucun des trois écrans, ni « Passer » ni « Fermer » ; « Précédent » absent du premier seul', () => {
    expect(NOMBRE_ECRANS_PREMIERE).toBe(3);
    for (let i = 0; i < NOMBRE_ECRANS_PREMIERE; i++) {
      const html = ecranPremiere(i);
      const b = boutons(html);
      const t = texte(html);
      expect(t, `écran ${i + 1}`).not.toMatch(/Passer|Fermer|Ignorer/);
      expect(b.includes('Précédent'), `écran ${i + 1}`).toBe(i > 0);
      expect(t).toContain(`${NOM_APP} ${i + 1} sur 3`);
      // Le titre de l'écran prend le focus.
      expect(html).toMatch(/<h1[^>]*tabindex="-1"/);
    }
  });

  it('écrans 1 et 2 : « Suivant » ; écran 3 : « Où en êtes-vous ? », les quatre réponses, « Précédent » et « Plus tard »', () => {
    for (let i = 0; i < 2; i++) expect(boutons(ecranPremiere(i)).at(-1)).toBe('Suivant');
    simulerStockage();
    const html = ecranPremiere(2);
    const t = texte(html);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${TITRE_CARTE.replace('?', '\\?')}</h1>`));
    expect(t).toContain(SOUS_TITRE_CARTE);
    for (const r of Object.values(REPONSES)) expect(t).toContain(r.libelle);
    expect(Object.keys(REPONSES)).toHaveLength(4);
    expect(t.indexOf(REPONSES.reflexion.libelle)).toBeLessThan(t.indexOf(REPONSES.prepare.libelle));
    expect(boutons(html).slice(-2)).toEqual(['Précédent', PLUS_TARD]);
    // « Plus tard » contouré (P23), sans être le bouton principal.
    expect(html).toMatch(/<button type="button" class="btn btn--ghost">Plus tard<\/button>/);
    expect(html).not.toContain('btn--primary">Plus tard');
    expect(t).not.toContain('Suivant');
  });

  it("les écrans des gestes, des espaces et des données sont partis ; la vie privée est à la bienvenue", () => {
    expect(ECRANS_PRESENTATION.map((e) => e.titre)).toEqual([TITRE_BIENVENUE, "Où trouver de l'aide"]);
    for (let i = 0; i < NOMBRE_ECRANS_PREMIERE; i++) {
      simulerStockage();
      const t = texte(ecranPremiere(i));
      expect(t, `écran ${i + 1}`).not.toMatch(/Quand l'envie arrive|suivre son chemin|Rien ne quitte votre téléphone/);
    }
    expect(texte(ecranPremiere(0))).toContain('Vous pouvez tout effacer quand vous voulez : dans Mon parcours, touchez la roue, puis « Mes données ».');
  });

  it('un index hors bornes est ramené au premier ou au dernier écran', () => {
    expect(texte(ecranPremiere(-3))).toContain('1 sur 3');
    simulerStockage();
    expect(texte(ecranPremiere(42))).toContain('3 sur 3');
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

  it("les deux fins passent par ces fonctions, et seulement au dernier écran (lu dans la source)", () => {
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
          onNoter={rien}
          onOuvrirFiche={rien}
          onOuvrirOutil={rien}
          onOuvrirParcours={rien}
          onOuvrirMonObjectif={rien}
          depuisPresentation={{ objectif: 'diminue', de: null }}
        />,
      ),
    );
    expect(t).toContain(renvoiPour('diminue')!);
    expect(t).not.toContain(TITRE_CARTE);
  });

  it("après « Plus tard » : la phrase de « Plus tard », une fois, sans la carte", () => {
    simulerStockage();
    terminerPlusTard();
    const props = { onNoter: rien, onOuvrirFiche: rien, onOuvrirOutil: rien, onOuvrirParcours: rien, onOuvrirMonObjectif: rien };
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
    expect(neuf).toContain(TITRE_BIENVENUE);
    // La barre du bas à cinq cases (P16/S1) : « Envie », puis les libellés courts.
    expect(neuf).not.toContain('Envie Outils Parcours');
    simulerStockage({ [CLE_PRESENTATION]: '1' });
    const vu = monterApp();
    expect(vu).not.toContain(TITRE_BIENVENUE);
    // Aujourd'hui depuis P16/S1 : « Noter une cigarette » y reste, « J'ai une envie de fumer » est
    // devenu « Envie », au centre de la barre du bas.
    expect(vu).toContain('Noter une cigarette');
    expect(vu).not.toContain("J'ai une envie de fumer");
    expect(vu).toContain('Accueil Comprendre Envie Outils Parcours');
  });

  it('état d’historique d’un autre écran, porte ouverte : la présentation quand même (jamais l’app avant la fin)', () => {
    simulerStockage();
    (globalThis as { window?: unknown }).window = { history: { state: { espace: 'parcours', donnees: true, idx: 2 } } };
    expect(texte(renderToStaticMarkup(<PatientApp />))).toContain(TITRE_BIENVENUE);
  });

  it('« Tout effacer » en cours de séance ne la fait pas surgir : la porte est lue une fois, jamais abonnée', () => {
    // Décidée dans l'initialiseur d'un état, à côté de l'amorçage ; fermée seulement par la fin.
    expect(sourceApp).toMatch(/useState\(\(\) => presentationAMontrer\(etatDonnees\)\)/);
    expect(sourceApp.match(/setPresentationOuverte\(/g)).toHaveLength(2);
    expect(sourceApp).not.toMatch(/surChangementDonnees|surEffacementDonnees/);
    // La partie « présentation vue » du module n'offre aucun abonnement (les premiers pas, eux, en ont un).
    const partiePresentation = sourceEtat.slice(sourceEtat.indexOf('// La présentation vue'), sourceEtat.indexOf('// Les premiers pas proposés'));
    expect(partiePresentation).toContain('export function presentationAMontrer');
    expect(partiePresentation).not.toMatch(/surChangementDonnees|surEffacementDonnees|useEffect|useState|abonnes/);
  });
});

describe('Rouverte depuis « À propos » (En attente n° 2, réponse (2-i))', () => {
  it('« Revoir la présentation » en bas d’« À propos », derrière la roue de Mon parcours (P16/S4)', () => {
    simulerStockage();
    const t = texte(
      renderToStaticMarkup(
        <Reglages onBack={rien} onOuvrirProfil={rien} onOuvrirDonnees={rien} onRevoirPresentation={rien} />,
      ),
    );
    expect(t.indexOf(REVOIR_LA_PRESENTATION)).toBeGreaterThan(t.indexOf('À propos'));
    expect(DOC).toContain(`lien « ${REVOIR_LA_PRESENTATION} » en bas d'« À propos »`);
  });

  it('deux écrans, « Fermer » en haut de chacun et en bas du second ; pas d’écran de l’objectif', () => {
    expect(NOMBRE_ECRANS_REVUE).toBe(2);
    for (let i = 0; i < NOMBRE_ECRANS_REVUE; i++) {
      const b = boutons(ecranRevue(i));
      expect(b[0], `écran ${i + 1}`).toBe(FERMER);
      expect(texte(ecranRevue(i))).toContain(`${i + 1} sur 2`);
    }
    expect(boutons(ecranRevue(1)).slice(-2)).toEqual(['Précédent', FERMER]);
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

// ---------------------------------------------------------------------------------------
// T2 — « Comment débuter », à chaque choix d'objectif
// ---------------------------------------------------------------------------------------

const PROPS_ACCUEIL = {
  onNoter: rien,
  onOuvrirFiche: rien,
  onOuvrirOutil: rien,
  onOuvrirParcours: rien,
  onOuvrirMonObjectif: rien,
};

function accueil(depuisPresentation?: Parameters<typeof Aujourdhui>[0]['depuisPresentation']): string {
  return texte(renderToStaticMarkup(<Aujourdhui {...PROPS_ACCUEIL} depuisPresentation={depuisPresentation} />));
}

function parcours(): string {
  return texte(
    renderToStaticMarkup(
      <MonParcours onOuvrirMonObjectif={rien} onOuvrirOutil={rien} onOuvrirComprendre={rien} />,
    ),
  );
}

describe('« Mon prochain pas » sur Aujourd’hui (planche 3 A ; réponse (1-i) ; P18/S2, planche 3)', () => {
  it("premier choix → le premier pas de cet objectif, un seul : son rang, son titre, son texte, son écran, puis « Voir tous… » et « Ne plus afficher ici »", () => {
    simulerStockage();
    choisirObjectif('prepare', { datePrevue: null });
    expect(lirePremiersPas()).toEqual({ objectif: 'prepare', range: false });
    const t = accueil({ objectif: 'prepare', de: null });
    const { pas } = PREMIERS_PAS.prepare;
    const ordre = [
      TITRE_CARTE_PREMIERS_PAS,
      '1 sur 5',
      pas[0].titre,
      pas[0].texte,
      'Mon objectif',
      VOIR_TOUS_MES_PREMIERS_PAS,
      RANGER,
    ].map((r) => t.indexOf(r));
    expect(ordre.every((i) => i >= 0), JSON.stringify(ordre)).toBe(true);
    expect([...ordre].sort((a, b) => a - b)).toEqual(ordre);
    // Un pas à la fois : les suivants ne sont pas montrés ; plus le bandeau de l'arrêt sur Aujourd'hui.
    expect(t).not.toContain(pas[1].titre);
    expect(t).not.toContain(pas[2].titre);
    expect(t).not.toContain(renvoiPour('prepare')!);
  });

  it('changement d’objectif → ceux du nouveau objectif, carte revenue même rangée', () => {
    simulerStockage();
    choisirObjectif('prepare', { datePrevue: null });
    rangerPremiersPas('prepare');
    expect(accueil()).not.toContain(TITRE_CARTE_PREMIERS_PAS);
    choisirObjectif('diminue', { cigsParJour: 12 });
    const t = accueil();
    expect(t).toContain(`${TITRE_CARTE_PREMIERS_PAS} 1 sur 5`);
    expect(t).toContain(PREMIERS_PAS.diminue.pas[0].texte);
    expect(t).not.toContain(PREMIERS_PAS.prepare.pas[0].titre);
    choisirObjectif('arrete', { dateArret: '2026-12-01' });
    const a = accueil();
    expect(a).toContain(`${TITRE_CARTE_PREMIERS_PAS} 1 sur 4`);
    expect(a).toContain(PREMIERS_PAS.arrete.pas[0].titre);
  });

  it('le même objectif rechoisi (date corrigée) → rien : la carte rangée reste rangée', () => {
    simulerStockage();
    choisirObjectif('prepare', { datePrevue: null });
    rangerPremiersPas('prepare');
    choisirObjectif('prepare', { datePrevue: '2027-01-10' });
    expect(lirePremiersPas()).toEqual({ objectif: 'prepare', range: true });
    expect(accueil()).not.toContain(TITRE_CARTE_PREMIERS_PAS);
  });

  it('« je prépare », date choisie : le premier pas est fait (§C) — la carte montre le 2e ; la liste dépliée le coche', () => {
    simulerStockage();
    choisirObjectif('prepare', { datePrevue: '2027-01-10' });
    const t = accueil();
    expect(t).toContain(`${TITRE_CARTE_PREMIERS_PAS} 2 sur 5 2 ${PREMIERS_PAS.prepare.pas[1].titre}`);
    expect(t).not.toContain(PREMIERS_PAS.prepare.pas[0].titre);
    expect(t).not.toContain(JOUR_CHOISI_TITRE);
    const liste = renderToStaticMarkup(
      <LignePremiersPas ouvertAuDepart objectif="prepare" etat={{ datePrevue: '2027-01-10' }} onOuvrirMonObjectif={rien} onOuvrirOutil={rien} />,
    );
    expect(texte(liste)).toContain("Mon jour d'arrêt est choisi Le 10 janvier. Vous pouvez le déplacer quand vous voulez, dans Mon objectif.");
    expect(liste.match(new RegExp(`aria-label="${PAS_FAIT}"`, 'g'))).toHaveLength(1);
  });

  it("utilisateur d'avant ce plan (objectif sans premiers pas proposés) : pas de carte sur Aujourd'hui", () => {
    simulerStockage({ [CLE_OBJECTIF]: JSON.stringify({ objectif: 'diminue', choisiLe: '2026-12-01', journeesSansTabac: [], silences: {} }) });
    expect(accueil()).not.toContain(TITRE_CARTE_PREMIERS_PAS);
    expect(parcours()).toContain(MES_PREMIERS_PAS);
  });

  it('« Ne plus afficher ici » : la carte part, l’accusé se dit (rendu de la carte, lien présent ; accusé au texte du doc)', () => {
    simulerStockage();
    choisirObjectif('arrete', { dateArret: '2026-12-01' });
    const appels: string[] = [];
    const html = renderToStaticMarkup(
      <CartePremiersPas
        objectif="arrete"
        etat={{}}
        sources={SOURCES_PAS_VIDES}
        onOuvrirMonObjectif={rien}
        onOuvrirOutil={rien}
        onRanger={() => appels.push('ranger')}
      />,
    );
    expect(boutons(html).at(-1)).toBe(RANGER);
    rangerPremiersPas('arrete');
    expect(accueil()).not.toContain(TITRE_CARTE_PREMIERS_PAS);
    expect(sourceAccueil).toMatch(/onRanger=\{\(\) => \{\s*rangerPremiersPas\(etat\.objectif!\);\s*setRangeIci\(true\);/);
    expect(sourceAccueil).toMatch(/\{ACCUSE_RANGE\}/);
    expect(DOC).toContain(ACCUSE_RANGE);
  });
});

describe('Le déclenchement, où que se fasse le choix', () => {
  it('la carte d’Aujourd’hui, ses cartes de suivi, « Mon objectif » et la présentation passent par `choisirObjectif`', () => {
    // Le hook ne fait que l'appeler ; c'est elle qui propose les premiers pas, sur un changement.
    expect(sourceUseObjectif).toMatch(/const resultat = choisirObjectif\(objectif, saisie\);/);
    expect(sourceUseObjectif).toMatch(/if \(objectif !== avant\) proposerPremiersPas\(objectif\);/);
    expect(sourceAccueil).toMatch(/onValider=\{\(objectif, saisie\) => \{\s*choisir\(objectif, saisie\);/);
    expect(sourceAccueil).toMatch(/<CartesSuivi[\s\S]*?choisir=\{choisir\}/);
    expect(sourceMonObjectif).toMatch(/const changer = \(objectif: Objectif, saisie: SaisieObjectif\) => \{[\s\S]*?choisir\(objectif, saisie\);/);
    expect(sourcePresentation).toMatch(/choisirObjectif\(objectif, saisie\);/);
  });

  it('fin de la présentation sur un choix → les premiers pas de cet objectif, sur Aujourd’hui', () => {
    simulerStockage();
    terminerSurChoix('arrete', { dateArret: '2026-12-10' }, null);
    expect(lirePremiersPas()).toEqual({ objectif: 'arrete', range: false });
    const t = accueil({ objectif: 'arrete', de: null });
    expect(t).toContain(TITRE_CARTE_PREMIERS_PAS);
    expect(t).toContain(PREMIERS_PAS.arrete.pas[0].titre);
    // P18/S2 : le bandeau de l'arrêt n'est plus dit sur Aujourd'hui (le 39 89 est dans « Mon objectif »).
    expect(t).not.toContain(renvoiPour('arrete')!);
  });

  it('« Plus tard » : aucun premier pas (il n’y a pas d’objectif)', () => {
    simulerStockage();
    terminerPlusTard();
    expect(lirePremiersPas()).toBeNull();
  });
});

describe('Retrouvables depuis Mon parcours (§C : « Mes premiers pas », au-dessus du défi)', () => {
  it('après rechargement, même rangés : la ligne juste au-dessus du défi ; sans objectif, pas de ligne', () => {
    simulerStockage();
    choisirObjectif('diminue', { cigsParJour: 12 });
    rangerPremiersPas('diminue');
    const t = parcours();
    expect(t).toContain(MES_PREMIERS_PAS);
    // P18/S2 : sous « À essayer », avant le défi (« Un défi »).
    expect(t.indexOf('À essayer')).toBeLessThan(t.indexOf(MES_PREMIERS_PAS));
    expect(t.indexOf(MES_PREMIERS_PAS)).toBeLessThan(t.indexOf('Un défi'));
    expect(t.indexOf('Mon carnet')).toBeLessThan(t.indexOf(MES_PREMIERS_PAS));
    simulerStockage();
    expect(parcours()).not.toContain(MES_PREMIERS_PAS);
  });

  it('la ligne, ouverte, rouvre les pas de l’objectif en cours (sans « Ranger ») ; fermée, elle ne montre que son titre', () => {
    const fermee = renderToStaticMarkup(<LignePremiersPas objectif="arrete" etat={{}} onOuvrirMonObjectif={rien} onOuvrirOutil={rien} />);
    expect(fermee).toContain('aria-expanded="false"');
    expect(texte(fermee)).toBe(MES_PREMIERS_PAS);
    const ouverte = texte(
      renderToStaticMarkup(<LignePremiersPas ouvertAuDepart objectif="arrete" etat={{}} onOuvrirMonObjectif={rien} onOuvrirOutil={rien} />),
    );
    expect(ouverte).toContain(PREMIERS_PAS.arrete.entree);
    for (const p of PREMIERS_PAS.arrete.pas) expect(ouverte).toContain(`${p.titre} ${p.texte}`);
    expect(ouverte).not.toContain(RANGER);
  });

  it('les pas, l’objectif et la marque « rangés » partent avec « Tout effacer »', () => {
    const m = simulerStockage();
    choisirObjectif('diminue', { cigsParJour: 12 });
    expect(m.has(CLE_PREMIERS_PAS)).toBe(true);
    effacerDonneesPatient();
    expect(m.has(CLE_PREMIERS_PAS)).toBe(false);
    expect(lirePremiersPas()).toBeNull();
  });

  it('stockage qui refuse l’écriture : les premiers pas valent pour la séance, sans erreur', () => {
    const m = simulerStockage();
    (globalThis as { localStorage: { setItem: unknown } }).localStorage.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    expect(() => choisirObjectif('prepare', { datePrevue: null })).not.toThrow();
    expect(m.has(CLE_PREMIERS_PAS)).toBe(false);
    expect(lirePremiersPas()).toEqual({ objectif: 'prepare', range: false });
  });
});

describe('Un pas ouvre sa cible', () => {
  it('chaque pas appelle l’ouverture de son écran, avec sa cible', () => {
    const appels: unknown[] = [];
    const ouvertures = {
      onOuvrirMonObjectif: (vers?: string) => appels.push(['objectif', vers]),
      onOuvrirOutil: (id: string) => appels.push(['outil', id]),
      onOuvrirComprendre: (cible: unknown) => appels.push(['comprendre', cible]),
      onOuvrirDossier: (id: string) => appels.push(['dossier', id]),
      onOuvrirModule: (module: string) => appels.push(['module', module]),
    };
    for (const o of ['prepare', 'diminue', 'arrete'] as const) for (const p of PREMIERS_PAS[o].pas) ouvrirCiblePas(p.cible, ouvertures);
    expect(appels).toEqual([
      ['objectif', 'prepare'],
      ['comprendre', { liste: 'protocole' }],
      ['outil', 'outil-si-alors'],
      ['module', 'motivations'],
      ['module', 'craintes'],
      ['outil', 'outil-routine'],
      ['comprendre', { liste: 'protocole' }],
      ['outil', 'outil-place-nette'],
      ['module', 'motivations'],
      ['module', 'craintes'],
      ['dossier', 'pourquoi-si-dur'],
      ['comprendre', { section: 'dans-le-temps' }],
      ['outil', 'outil-faux-pas'],
      ['module', 'motivations'],
    ]);
  });

  it('chaque pas est un bouton qui porte le nom de son écran ; PatientApp câble les cinq ouvertures', () => {
    const html = renderToStaticMarkup(
      <CartePremiersPas
        objectif="arrete"
        etat={{}}
        sources={SOURCES_PAS_VIDES}
        onOuvrirMonObjectif={rien}
        onOuvrirOutil={rien}
        onRanger={rien}
      />,
    );
    // Un pas à la fois (P18/S2) : son écran, le dépli de la liste, le retrait.
    expect(boutons(html)).toEqual(["Pourquoi c'est si dur", VOIR_TOUS_MES_PREMIERS_PAS, RANGER]);
    expect(html).toContain('aria-expanded="false"');
    // P17/S7 : les deux modules s'ouvrent depuis Aujourd'hui et depuis Mon parcours.
    expect(sourceApp).toMatch(/<Aujourdhui[\s\S]*?onOuvrirModule=\{\(module\) => empiler\(ouvrirModule\(nav, module\)\)\}[\s\S]*?\/>/);
    expect(sourceApp).toMatch(/<MonParcours[\s\S]*?onOuvrirModule=\{\(module\) => empiler\(ouvrirModule\(nav, module\)\)\}[\s\S]*?\/>/);
    expect(sourceApp).toMatch(/<Aujourdhui[\s\S]*?onOuvrirComprendre=\{\(cible\) => empiler\(ouvrirComprendre\(nav, cible\)\)\}[\s\S]*?\/>/);
    expect(sourceApp).toMatch(/<Aujourdhui[\s\S]*?onOuvrirDossier=\{\(id\) => empiler\(ouvrirDossier\(nav, id\)\)\}[\s\S]*?\/>/);
    expect(sourceApp).toMatch(/<MonParcours[\s\S]*?onOuvrirDossier=\{\(id\) => empiler\(ouvrirDossier\(nav, id\)\)\}[\s\S]*?\/>/);
  });
});

/** Lecture d'un fichier du dépôt (Vitest ne rend pas le texte brut d'une feuille CSS ; `latin1` pour une police). */
function lireFichier(cheminRelatif: string, encodage: 'utf8' | 'latin1' = 'utf8'): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: string) => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), encodage).replace(/\r\n/g, '\n');
}

/** Le fichier existe-t-il sur le disque ? (chemin relatif à ce fichier de test) */
function fichierExiste(cheminRelatif: string): boolean {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { existsSync: (chemin: URL) => boolean };
  return fs.existsSync(new URL(cheminRelatif, import.meta.url));
}

describe('Les illustrations de la présentation (P20/S3)', () => {
  const BANDEAUX = [{ id: 'p-aide', ecran: 1, largeur: 960, hauteur: 170 }] as const;

  it.each(BANDEAUX)('$id : l\'écran rend l\'image du bon fichier, décorative, à la taille du fichier', ({ id, ecran, largeur, hauteur }) => {
    const html = ecranPremiere(ecran);
    expect(html).toMatch(
      new RegExp(`<img[^>]* src="[^"]*/patient/illustrations/ouverture/${id}\\.webp"[^>]* alt=""[^>]* width="${largeur}" height="${hauteur}"`),
    );
    expect(fichierExiste(`../../../public/patient/illustrations/ouverture/${id}.webp`), `${id}.webp`).toBe(true);
    // Plus de SVG de bandeau : l'écran n'a plus que l'image.
    expect(html).not.toMatch(/<svg[^>]*esquisse/);
    // La revue (rouverte depuis « À propos ») montre la même image.
    expect(ecranRevue(ecran)).toContain(`/ouverture/${id}.webp`);
  });

  it('p-app reste le logo vectoriel : un <svg>, aucune image', () => {
    const html = ecranPremiere(0);
    expect(html).toMatch(/<svg[^>]*aria-hidden="true"[^>]*viewBox="110 80 290 340"|<svg[^>]*viewBox="110 80 290 340"[^>]*aria-hidden="true"/);
    expect(html).not.toContain('<img');
  });
});

describe('Passe d\'ensemble (P12/S18) : la présentation tient sans défiler à 360 × 640', () => {
  it('la place réservée aux deux boutons fixes n\'est pas comptée deux fois (32 px ici + 64 px de `<main>`)', () => {
    // Mesuré au navigateur : avec 96 px ici en plus des 64 px de `<main>`, l'écran « Où trouver de
    // l'aide » débordait de 17 px à 360 × 640. Un rendu sans DOM ne peut pas le voir : on garde le contrat.
    const css = lireFichier('./ouverture.module.css');
    const ecran = css.split('.ecran {')[1].split('}')[0];
    expect(ecran).toMatch(/padding:\s*16px 20px calc\(32px \+ env\(safe-area-inset-bottom\)\);/);
    const contenu = lireFichier('../PatientApp.module.css').split('.contenu {')[1].split('}')[0];
    expect(contenu).toMatch(/padding-bottom:\s*calc\(64px \+ env\(safe-area-inset-bottom\)\);/);
  });
});

// ---------------------------------------------------------------------------------------
// Le 3114 : une seule phrase dans toute l'app patient (P18/S1)
// ---------------------------------------------------------------------------------------

/** Les sources de l'app patient, tests exceptés (ils citent l'ancienne phrase pour l'interdire). */
const SOURCES_PATIENT = import.meta.glob<string>(['/src/patient/**/*.{ts,tsx}', '!/src/patient/**/*.test.{ts,tsx}'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe("« Si vous avez des idées noires », partout (décision du 2026-12-18)", () => {
  it("aucune chaîne de src/patient/ ne dit « idées de mort »", () => {
    const fichiers = Object.keys(SOURCES_PATIENT);
    expect(fichiers.length).toBeGreaterThan(100);
    const fautifs = fichiers.filter((f) => /idées de mort/i.test(SOURCES_PATIENT[f].replace(/\s+/g, ' ')));
    expect(fautifs).toEqual([]);
  });

  it('le point du jour et « À propos » gardent cette phrase (la présentation ne la dit plus)', () => {
    const ligne = lignesAide()[0].map((s) => (typeof s === 'string' ? s : s.affichage)).join('');
    expect(ligne.startsWith('Si vous avez des idées noires : appelez le 3114')).toBe(true);
    expect(NUMEROS_A_PROPOS[0]).toEqual(lignesAide()[0]);
  });
});
