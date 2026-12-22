/**
 * Rendus des illustrations des fiches et du protocole (plans P12 puis P20/S3, images validées) :
 * l'écran d'une fiche avec son image (`scenes/<id>.webp`), sans image (rendu inchangé), avec un
 * identifiant inconnu (rien, pas d'erreur) ; la vignette dans la liste « Situations courantes »
 * (`scenes/<id>-vignette.webp`) ; les deux fichiers de chaque identifiant sur le disque.
 *
 * Les cas « sans image » et « identifiant inconnu » s'éprouvent sur des FICHES D'ESSAI ajoutées à
 * la table le temps d'un test, puis retirées : le rendu ne doit rien savoir d'une fiche réelle.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import { FICHES, type Fiche } from '../compagnon/fiches';
import FicheEcran from '../compagnon/Fiche';
import PatientSubstituts from '../substituts/PatientSubstituts';
import { IDS_ILLUSTRATIONS_PATIENT, IllustrationPatient, illustrationPatientConnue } from '.';

const rien = () => {};

/** Lecture d'un fichier voisin (le CSS) : `?raw` ne s'applique pas aux CSS sous Vitest. */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

const cssIllustrations = lireFichier('./illustrations.module.css');

/** Le fichier existe-t-il sur le disque ? (chemin relatif à ce fichier de test) */
function fichierExiste(cheminRelatif: string): boolean {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { existsSync: (chemin: URL) => boolean };
  return fs.existsSync(new URL(cheminRelatif, import.meta.url));
}

const DOSSIER_SCENES = '../../../public/patient/illustrations/scenes/';

const FICHES_MODIFIABLES = FICHES as Fiche[];
const TAILLE_INITIALE = FICHES.length;

/** Ajoute une fiche d'essai à la table, le temps du test. */
function ajouterFiche(fiche: Fiche): void {
  FICHES_MODIFIABLES.push(fiche);
}

afterEach(() => {
  FICHES_MODIFIABLES.splice(TAILLE_INITIALE);
});

function ecranFiche(ficheId: string): string {
  return renderToStaticMarkup(
    createElement(FicheEcran, { ficheId, onBack: rien, onOuvrirOutil: rien, onOuvrirSection: rien }),
  );
}

function listeFiches(): string {
  return renderToStaticMarkup(
    createElement(PatientSubstituts, {
      liste: 'fiches',
      onOpenListe: rien,
      forme: null,
      onOpenForme: rien,
      onBack: rien,
      onOpenSection: rien,
      onOpenFiche: rien,
    }),
  );
}

/** Le bouton de la ligne dont le titre est `titre`, dans la liste rendue. */
function ligne(html: string, titre: string): string {
  const lignes = html.split('<li>').slice(1);
  const echappe = titre.replace(/'/g, '&#x27;');
  const trouvee = lignes.find((l) => l.includes(`>${echappe}<`));
  expect(trouvee, titre).toBeDefined();
  return trouvee!;
}

const ESSAI_SANS: Fiche = {
  id: 'fiche-essai-sans-dessin',
  titre: 'Fiche d’essai sans dessin',
  corps: 'Un corps d’essai.',
  renvois: [],
};

const ESSAI_INCONNU: Fiche = {
  id: 'fiche-essai-dessin-inconnu',
  titre: 'Fiche d’essai sans dessin',
  corps: 'Un corps d’essai.',
  renvois: [],
  illustration: 'dessin-qui-n-existe-pas' as Fiche['illustration'],
};

describe('l’écran d’une fiche', () => {
  it('avec une illustration : l’image, décorative, entre le titre et le corps', () => {
    const fiche = FICHES.find((f) => f.illustration !== undefined);
    expect(fiche, 'au moins une fiche porte une illustration').toBeDefined();
    const html = ecranFiche(fiche!.id);
    const cadre = html.match(/<div[^>]*data-illustration="([^"]+)"[^>]*>/);
    expect(cadre?.[1]).toBe(fiche!.illustration);
    expect(cadre![0]).toMatch(/aria-hidden="true"/);
    expect(html).toMatch(
      new RegExp(`data-illustration="${fiche!.illustration}"[^>]*><img[^>]* src="[^"]*/patient/illustrations/scenes/${fiche!.illustration}\\.webp"[^>]* alt=""`),
    );
    const titre = html.indexOf(`>${fiche!.titre}</h1>`);
    const dessin = html.indexOf('data-illustration=');
    const corps = html.indexOf(fiche!.corps.slice(0, 20));
    expect(titre).toBeGreaterThan(-1);
    expect(dessin).toBeGreaterThan(titre);
    expect(corps).toBeGreaterThan(dessin);
  });

  it('sans illustration : le rendu d’aujourd’hui, titre puis corps, aucune image', () => {
    ajouterFiche(ESSAI_SANS);
    const html = ecranFiche(ESSAI_SANS.id);
    expect(html).not.toContain('data-illustration');
    expect(html).not.toContain('<img');
    expect(html).toMatch(/<h1[^>]*>Fiche d’essai sans dessin<\/h1><p[^>]*>Un corps d’essai\.<\/p>/);
    // La seule image de l'écran est la flèche du bouton Retour.
    expect(html.match(/<svg/g)).toHaveLength(1);
  });

  it('identifiant inconnu : rien n’est rendu, pas d’erreur, le même rendu que sans dessin', () => {
    ajouterFiche(ESSAI_SANS);
    ajouterFiche(ESSAI_INCONNU);
    expect(illustrationPatientConnue('dessin-qui-n-existe-pas')).toBe(false);
    expect(renderToStaticMarkup(createElement(IllustrationPatient, { id: 'dessin-qui-n-existe-pas' }))).toBe('');
    expect(renderToStaticMarkup(createElement(IllustrationPatient, { id: 'dessin-qui-n-existe-pas', vignette: true }))).toBe('');
    expect(renderToStaticMarkup(createElement(IllustrationPatient, { id: undefined }))).toBe('');
    expect(() => ecranFiche(ESSAI_INCONNU.id)).not.toThrow();
    expect(ecranFiche(ESSAI_INCONNU.id)).toBe(ecranFiche(ESSAI_SANS.id));
  });
});

describe('la liste « Situations courantes »', () => {
  it('une vignette fixe à gauche du titre pour une fiche illustrée ; rien pour une fiche sans dessin', () => {
    ajouterFiche(ESSAI_SANS);
    const html = listeFiches();
    const illustree = FICHES.find((f) => f.illustration !== undefined)!;
    const avec = ligne(html, illustree.titre);
    const vignette = avec.match(/<span[^>]*data-illustration="([^"]+)"[^>]*>/);
    expect(vignette?.[1]).toBe(illustree.illustration);
    expect(vignette![0]).toMatch(/aria-hidden="true"/);
    // La vignette carrée, propre à la liste ; jamais l'image entière de l'écran.
    expect(avec).toMatch(
      new RegExp(`data-illustration="${illustree.illustration}"[^>]*><img[^>]* src="[^"]*/scenes/${illustree.illustration}-vignette\\.webp"[^>]* alt=""[^>]* width="256" height="256"`),
    );
    expect(avec.indexOf('data-illustration')).toBeLessThan(avec.indexOf(`>${illustree.titre}<`));
    const sans = ligne(html, ESSAI_SANS.titre);
    expect(sans).not.toContain('data-illustration');
    expect(sans).not.toContain('<img');
    expect(sans.match(/<svg/g)).toHaveLength(1); // le chevron seul
  });

  it('la cible de chaque ligne reste d’au moins 44 px, et la vignette en fait 44', () => {
    expect(cssIllustrations).toMatch(/\.vignette \{[^}]*width: 44px;[^}]*height: 44px;/);
    expect(lireFichier('../substituts/PatientSubstituts.module.css')).toMatch(/\.sectionCard \{[^}]*min-height: var\(--target-min\);/);
    expect(lireFichier('../../styles/tokens.css')).toMatch(/--target-min: 44px;/);
  });
});

/** Les six fiches du 2026-12-22, sans image : nommées ici pour qu'un ajout ou un oubli se voie. */
const SANS_IMAGE = [
  'fiche-obtenir-substituts',
  'fiche-duree-substituts',
  'fiche-gestes-formes-orales',
  'fiche-grossesse',
  'fiche-alcool',
  'fiche-cannabis',
];
const ILLUSTREES = FICHES.filter((f) => !SANS_IMAGE.includes(f.id));

describe('les sept fiches illustrées (R5)', () => {
  it('chaque fiche, sauf les six sans image, porte un identifiant présent à la liste', () => {
    expect(ILLUSTREES).toHaveLength(7);
    expect(FICHES.filter((f) => f.illustration === undefined).map((f) => f.id)).toEqual(SANS_IMAGE);
    for (const fiche of ILLUSTREES) {
      expect(fiche.illustration, `${fiche.id} : sans illustration`).toBeDefined();
      expect(illustrationPatientConnue(fiche.illustration!), `${fiche.id} : ${fiche.illustration} absent de la liste`).toBe(true);
    }
  });

  it('une image par fiche, jamais la même pour deux fiches', () => {
    const rendus = ILLUSTREES.map((f) => renderToStaticMarkup(createElement(IllustrationPatient, { id: f.illustration })));
    expect(new Set(rendus).size).toBe(ILLUSTREES.length);
  });

  it('chaque écran de fiche montre son image, et chaque ligne de la liste sa vignette', () => {
    const liste = listeFiches();
    for (const fiche of ILLUSTREES) {
      expect(ecranFiche(fiche.id), fiche.id).toContain(`data-illustration="${fiche.illustration}"`);
      expect(ligne(liste, fiche.titre), fiche.id).toContain(`data-illustration="${fiche.illustration}"`);
    }
  });

  it('l’illustration d’essai de T1 a quitté la liste', () => {
    expect(illustrationPatientConnue('essai')).toBe(false);
  });
});

describe('la liste des illustrations', () => {
  it('treize identifiants, sans doublon', () => {
    expect(IDS_ILLUSTRATIONS_PATIENT).toHaveLength(13);
    expect(new Set(IDS_ILLUSTRATIONS_PATIENT).size).toBe(13);
  });

  it('chaque identifiant a ses deux fichiers sur le disque (écran et vignette)', () => {
    for (const id of IDS_ILLUSTRATIONS_PATIENT) {
      expect(fichierExiste(`${DOSSIER_SCENES}${id}.webp`), `${id}.webp`).toBe(true);
      expect(fichierExiste(`${DOSSIER_SCENES}${id}-vignette.webp`), `${id}-vignette.webp`).toBe(true);
    }
  });

  it('le cadre rend le bon src avec alt vide, la vignette rend <id>-vignette, décoratives toutes deux', () => {
    for (const id of IDS_ILLUSTRATIONS_PATIENT) {
      const ecran = renderToStaticMarkup(createElement(IllustrationPatient, { id }));
      expect(ecran, id).toMatch(new RegExp(`<div[^>]*data-illustration="${id}"[^>]*aria-hidden="true"`));
      expect(ecran, id).toMatch(new RegExp(`<img[^>]* src="[^"]*/patient/illustrations/scenes/${id}\\.webp"[^>]* alt=""`));
      expect(ecran, id).not.toMatch(/<svg|<text/);
      const vignette = renderToStaticMarkup(createElement(IllustrationPatient, { id, vignette: true }));
      expect(vignette, id).toMatch(new RegExp(`<span[^>]*data-illustration="${id}"[^>]*aria-hidden="true"`));
      expect(vignette, id).toMatch(new RegExp(`<img[^>]* src="[^"]*/scenes/${id}-vignette\\.webp"[^>]* alt=""`));
    }
  });

  it('un identifiant inconnu ne rend rien', () => {
    for (const id of ['inconnu', '', 'protocole-associer-vignette']) {
      expect(renderToStaticMarkup(createElement(IllustrationPatient, { id })), id).toBe('');
      expect(renderToStaticMarkup(createElement(IllustrationPatient, { id, vignette: true })), id).toBe('');
    }
  });
});

describe('le CSS des illustrations', () => {
  it('ne porte plus de dessin SVG ni d’animation : les images sont des fichiers', () => {
    expect(cssIllustrations).not.toMatch(/@keyframes|animation\s*:|\.anime|svg/);
  });
});
