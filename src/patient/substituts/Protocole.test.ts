import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { IDEES_FAUSSES, SECTIONS_PROTOCOLE, SIGNES_EXCES, SIGNES_MANQUE, SIGNES_URGENCE } from '../../content/tabac/modulation';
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

describe('Fiche du patch — le renvoi « cf. titration » mène à « ajuster »', () => {
  it('devient un lien (bouton) dans la phrase, texte inchangé', () => {
    const rendu = renderToStaticMarkup(
      createElement(PatientSubstituts, {
        forme: 'patch',
        onOpenForme: rien,
        onCloseForme: rien,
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
        forme: 'gomme',
        onOpenForme: rien,
        onCloseForme: rien,
        onOpenSection: rien,
        onOpenFiche: rien,
      }),
    );
    expect(rendu).not.toContain('titration');
  });
});
