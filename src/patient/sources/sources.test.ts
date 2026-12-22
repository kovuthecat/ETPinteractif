/**
 * Les sources à l'écran (plan P22, S3) : la table ne nomme que des dossiers et des fiches qui existent,
 * aucune source n'est vide, la ligne s'affiche en pied de fiche et la page en donne la liste.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DOSSIERS } from '../../content/tabac/dossiers';
import Fiche from '../compagnon/Fiche';
import { FICHES } from '../compagnon/fiches';
import Reglages from '../espaces/Reglages';
import { estRacine, lireEtat, ouvrirSousEcran, racine } from '../navigation';
import PageSources from './PageSources';
import { SOURCES, ligneSources, listeSources, sourcesDe } from './sources';

const rien = () => {};
const rendu = (html: string) => html.replace(/&#x27;/g, "'");
const fiche = (ficheId: string) =>
  rendu(
    renderToStaticMarkup(createElement(Fiche, { ficheId, onBack: rien, onOuvrirOutil: rien, onOuvrirSection: rien })),
  );

/** Sans source au document d'autorité (L2) : pas de ligne, et nommés ici pour qu'un ajout se voie. */
const SANS_SOURCE = ['fiche-situations', 'fiche-confiance'];

describe('la table des sources', () => {
  const connus = new Set([...DOSSIERS.map((d) => d.id), ...FICHES.map((f) => f.id)]);

  it('ne nomme que des dossiers ou des fiches du registre', () => {
    expect(Object.keys(SOURCES).filter((id) => !connus.has(id))).toEqual([]);
  });

  it('ne porte aucune source vide', () => {
    for (const [id, sources] of Object.entries(SOURCES)) {
      expect(sources.length, id).toBeGreaterThan(0);
      for (const [nom, annee] of sources) {
        expect(nom.trim(), id).not.toBe('');
        expect(annee, id).toBeGreaterThanOrEqual(2000);
      }
    }
  });

  it('couvre tous les dossiers et toutes les fiches, sauf ceux dont le document ne donne rien', () => {
    expect([...connus].filter((id) => ligneSources(id) === null).sort()).toEqual([...SANS_SOURCE].sort());
  });

  it('la liste de la page nomme chaque organisme ou revue une seule fois, avec toutes ses années', () => {
    const liste = listeSources();
    const noms = liste.map((s) => s.slice(0, s.indexOf(',')));
    expect(new Set(noms).size).toBe(noms.length);
    for (const id of Object.keys(SOURCES)) {
      for (const source of sourcesDe(id)) {
        const [nom, annee] = source.split(', ');
        expect(liste.find((s) => s.startsWith(`${nom}, `)), source).toContain(annee);
      }
    }
  });
});

describe('les sources à l’écran', () => {
  it('une fiche sourcée finit par « D’après : … », après ses renvois', () => {
    const html = fiche('fiche-apres-cigarette');
    expect(html.indexOf('D’après : HAS, 2014')).toBeGreaterThan(html.lastIndexOf('</ul>'));
  });

  it('une fiche sans source n’affiche pas de ligne', () => {
    for (const id of SANS_SOURCE) expect(fiche(id), id).not.toContain('D’après');
  });

  it('la page « Sources » donne toute la liste, sans lien cliquable', () => {
    const html = rendu(renderToStaticMarkup(createElement(PageSources, { onBack: rien })));
    for (const source of listeSources()) expect(html).toContain(`<li>${source}</li>`);
    expect(html).not.toContain('<a ');
  });

  it('la page s’empile sur les Réglages : un état d’historique relu la rouvre, ce n’est pas une racine', () => {
    const reglages = ouvrirSousEcran(racine('parcours'), { reglages: true });
    const page = ouvrirSousEcran(reglages, { sources: true });
    expect(page).toEqual({ espace: 'parcours', idx: 2, sources: true });
    expect(lireEtat(JSON.parse(JSON.stringify(page)))).toMatchObject({ sources: true, idx: 2 });
    expect(estRacine(page)).toBe(false);
  });

  it('« À propos » porte le lien « Sources » quand les Réglages savent l’ouvrir, sinon rien', () => {
    const props = { onBack: rien, onOuvrirProfil: rien, onOuvrirDonnees: rien };
    const avec = renderToStaticMarkup(createElement(Reglages, { ...props, onOuvrirSources: rien }));
    expect(avec.indexOf('>Sources<')).toBeGreaterThan(avec.indexOf('À propos'));
    expect(renderToStaticMarkup(createElement(Reglages, props))).not.toContain('>Sources<');
  });
});
