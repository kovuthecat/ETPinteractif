import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { IDEES_FAUSSES, SECTIONS_PROTOCOLE, SIGNES_EXCES, SIGNES_MANQUE, SIGNES_URGENCE } from '../../content/tabac/modulation';
import {
  IllustrationPatient,
  ILLUSTRATION_SECTION,
  ILLUSTRATIONS_PATIENT,
  illustrationPatientConnue,
} from '../illustrations';
import PatientSubstituts from './PatientSubstituts';
import Protocole from './Protocole';

const rien = () => {};

function html(section: (typeof SECTIONS_PROTOCOLE)[number]['id']): string {
  return renderToStaticMarkup(createElement(Protocole, { section, onBack: rien, onOuvrirOutil: rien }));
}

function texte(rendu: string): string {
  return rendu
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Pour comparer sans tenir compte des espaces ni de l'apostrophe typographique. */
function compact(s: string): string {
  return s.replace(/’/g, "'").replace(/\s+/g, '');
}

describe('Protocole — une section par écran', () => {
  it.each(SECTIONS_PROTOCOLE.map((s) => [s.id, s.accroche] as const))(
    '%s : titre, accroche, bouton Retour, aucun interdit dans le texte visible',
    (id, accroche) => {
      const rendu = html(id);
      expect(rendu).toContain('<h1');
      expect(compact(texte(rendu))).toContain(compact(accroche));
      expect(texte(rendu)).toContain('Retour');
      expect(controlerTexte(texte(rendu))).toEqual([]);
    },
  );

  it('chaque texte de la section est affiché (rien n\'est perdu à l\'écran)', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      const visible = texte(html(section.id));
      for (const bloc of section.corps) {
        if (bloc.type === 'paragraphe') expect(compact(visible)).toContain(compact(bloc.texte));
        if (bloc.type === 'liste') {
          for (const item of bloc.items) expect(compact(visible)).toContain(compact(item));
        }
      }
    }
  });

  it('observer : les deux listes de signes côte à côte, dans un même conteneur', () => {
    const rendu = html('observer');
    const conteneur = /<div class="[^"]*deuxListes[^"]*">(.*?)<\/div><\/div>|<div class="[^"]*deuxListes[^"]*">(.*)/s.exec(rendu);
    expect(conteneur).not.toBeNull();
    const dedans = texte(conteneur![0]);
    expect(dedans).toContain(SIGNES_MANQUE.titre);
    expect(dedans).toContain(SIGNES_EXCES.titre);
    // pas d'alarme : ni bloc d'alerte, ni rôle alert
    expect(rendu).not.toMatch(/role="alert"/);
  });

  it('limites : les signes d\'urgence seuls sont dans le bloc d\'alerte', () => {
    const rendu = html('limites');
    const alertes = rendu.match(/<section[^>]*role="alert"[^>]*>.*?<\/section>/gs) ?? [];
    expect(alertes).toHaveLength(1);
    const alerte = texte(alertes[0] ?? '');
    expect(alerte).toContain(SIGNES_URGENCE.urgence.titre);
    for (const item of SIGNES_URGENCE.urgence.items) expect(alerte).toContain(item);
    expect(alerte).not.toContain(SIGNES_URGENCE.rapidement.titre);
  });

  it('ajuster : les règles, puis le patch manipulable, sans aucun chiffre à l\'écran', () => {
    const rendu = html('ajuster');
    const visible = texte(rendu);
    expect(visible).toContain('Ajuster mon patch');
    expect(visible).toContain('− ½ − ¼ + ¼ + ½');
    expect(visible).toContain('En cas de doute, voyez votre soignant.');
    expect(visible).toContain('hors de portée des enfants');
    expect(visible).not.toMatch(/\d/);
    // l'ordre : règles, puis patch, puis précaution enfants
    expect(visible.indexOf('Après un changement')).toBeLessThan(visible.indexOf('− ½'));
    expect(visible.indexOf('− ½')).toBeLessThan(visible.indexOf('hors de portée des enfants'));
  });

  it('dans-le-temps : le renvoi vers l\'outil « plan de secours » est un bouton', () => {
    const rendu = html('dans-le-temps');
    expect(rendu).toMatch(/<button[^>]*>.*Si j.ai un écart — le plan de secours/s);
  });

  it('idees-fausses : une entrée par idée, chacune suivie de son fait', () => {
    const rendu = html('idees-fausses');
    expect(rendu.match(/ideeTitre/g)).toHaveLength(IDEES_FAUSSES.length);
  });
});

describe('Protocole — les six sections illustrées (R5)', () => {
  it('chaque section de SECTIONS_PROTOCOLE a une illustration présente au registre', () => {
    expect(SECTIONS_PROTOCOLE.length).toBeGreaterThan(0);
    for (const section of SECTIONS_PROTOCOLE) {
      const id = ILLUSTRATION_SECTION[section.id];
      expect(id, `${section.id} : sans illustration`).toBeDefined();
      expect(illustrationPatientConnue(id), `${section.id} : ${id} absent du registre`).toBe(true);
    }
  });

  it('un dessin propre à chaque section, jamais le même pour deux', () => {
    const ids = SECTIONS_PROTOCOLE.map((s) => ILLUSTRATION_SECTION[s.id]);
    expect(new Set(ids).size).toBe(SECTIONS_PROTOCOLE.length);
    const dessins = ids.map((id) => ILLUSTRATIONS_PATIENT[id].Dessin);
    expect(new Set(dessins).size).toBe(SECTIONS_PROTOCOLE.length);
    const rendus = ids.map((id) => renderToStaticMarkup(createElement(IllustrationPatient, { id })));
    expect(new Set(rendus).size).toBe(SECTIONS_PROTOCOLE.length);
  });

  it('le rendu de chaque section contient son dessin : décoratif, sans texte ni image, sous le titre', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      const id = ILLUSTRATION_SECTION[section.id];
      const rendu = html(section.id);
      const cadre = rendu.match(/<div[^>]*data-illustration="([^"]+)"[^>]*>/);
      expect(cadre?.[1], section.id).toBe(id);
      expect(cadre![0], section.id).toMatch(/aria-hidden="true"/);
      expect(rendu, section.id).toMatch(/data-illustration="[^"]+"[^>]*><svg[^>]* viewBox="0 0 320 196"[^>]* aria-hidden="true"/);
      expect(rendu, section.id).not.toMatch(/<text|<img|<image|href=/);
      // un seul dessin par écran, juste après le titre et avant le texte de la section
      expect(rendu.match(/data-illustration=/g), section.id).toHaveLength(1);
      expect(rendu.indexOf('data-illustration='), section.id).toBeGreaterThan(rendu.indexOf('</h1>'));
      expect(rendu.indexOf('data-illustration='), section.id).toBeLessThan(rendu.indexOf(section.accroche.slice(0, 20)));
    }
  });

  it('limites : le dessin précède le bloc d’alerte, jamais entre son titre et son texte', () => {
    const rendu = html('limites');
    const alerte = rendu.indexOf('role="alert"');
    expect(alerte).toBeGreaterThan(-1);
    expect(rendu.indexOf('data-illustration=')).toBeLessThan(alerte);
    // l'alerte est un bloc d'un seul tenant : aucun dessin dedans
    const bloc = rendu.match(/<section[^>]*role="alert"[^>]*>.*?<\/section>/s);
    expect(bloc?.[0]).not.toContain('data-illustration');
    expect(bloc?.[0]).not.toContain('<svg');
  });

  it('aucun dessin ne suggère une dose : pas de graduation, ni de patchs alignés en série', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      const svg = html(section.id).match(/<svg[^>]* viewBox="0 0 320 196".*?<\/svg>/s)?.[0] ?? '';
      expect(svg, section.id).not.toBe('');
      // Le patch (et la boîte) se dessine d'une seule forme teintée « cig » ; jamais deux côte à côte.
      const patchs = svg.match(/class="[^"]*cCig[^"]*"/g) ?? [];
      expect(patchs.length, `${section.id} : plusieurs patchs`).toBeLessThanOrEqual(1);
    }
  });

  it('modulation.ts ne porte aucun champ d’image : le contenu ignore sa mise en image', () => {
    for (const section of SECTIONS_PROTOCOLE) {
      expect(Object.keys(section).sort(), section.id).toEqual(['accroche', 'corps', 'id', 'titre']);
    }
  });
});

describe('Fiche du patch — le renvoi « cf. titration » mène à « ajuster »', () => {
  it('devient un lien (bouton) dans la phrase, texte inchangé', () => {
    const rendu = renderToStaticMarkup(
      createElement(PatientSubstituts, {
        liste: null,
        onOpenListe: rien,
        forme: 'patch',
        onOpenForme: rien,
        onBack: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );
    expect(rendu).toMatch(/<button[^>]*>cf\. titration<\/button>\)/);
    expect(compact(texte(rendu))).toContain(compact('dose de nuit plus faible, cf. titration).'));
  });

  it('les autres fiches n\'ont pas ce lien', () => {
    const rendu = renderToStaticMarkup(
      createElement(PatientSubstituts, {
        liste: null,
        onOpenListe: rien,
        forme: 'gomme',
        onOpenForme: rien,
        onBack: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );
    expect(rendu).not.toContain('titration');
  });
});

describe('Sommaire de Comprendre', () => {
  const rendre = (liste: 'substituts' | 'protocole' | 'fiches' | null) =>
    renderToStaticMarkup(
      createElement(PatientSubstituts, {
        liste,
        onOpenListe: rien,
        forme: null,
        onOpenForme: rien,
        onBack: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );

  it('montre les trois entrées, avec les nombres calculés, et la question en bas', () => {
    const rendu = texte(rendre(null));
    expect(rendu).toContain('Mes substituts');
    expect(rendu).toContain('Bien utiliser mes substituts');
    expect(rendu).toContain('Les fiches');
    expect(rendu).toContain('Six formes, et comment utiliser chacune.');
    expect(rendu).toContain('Sept situations');
    // Les listes elles-mêmes ne sont plus au sommaire.
    expect(rendu).not.toContain('Patch (24 h / 16 h)');
    expect(rendu).not.toContain(SECTIONS_PROTOCOLE[0].accroche);
  });

  it('chaque entrée ouvre sa liste, avec un bouton Retour', () => {
    const substituts = texte(rendre('substituts'));
    expect(substituts).toContain('Retour');
    expect(substituts).toContain('Patch (24 h / 16 h)');
    const protocole = texte(rendre('protocole'));
    expect(protocole).toContain(SECTIONS_PROTOCOLE[0].titre);
    expect(protocole).toContain(SECTIONS_PROTOCOLE[0].accroche);
    expect(texte(rendre('fiches'))).toContain('Les envies du matin');
  });
});
