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
import { DOCUMENTS, SOURCES, documentsDe, ligneSources, sourcesDe, type DocumentSource } from './sources';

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

  it('ne porte aucune source vide : chaque organisme d’une ligne a une année', () => {
    for (const [id, documents] of Object.entries(SOURCES)) {
      expect(documents.length, id).toBeGreaterThan(0);
      for (const source of sourcesDe(id)) expect(source, id).toMatch(/^\S.*, 20\d\d$/);
    }
  });

  it('couvre tous les dossiers et toutes les fiches, sauf ceux dont le document ne donne rien', () => {
    expect([...connus].filter((id) => ligneSources(id) === null).sort()).toEqual([...SANS_SOURCE].sort());
  });
});

/** Typographie ramenée à une seule forme avant de chercher un titre dans un relevé. */
const lisse = (texte: string) =>
  texte
    .replace(/’/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/« /g, '«')
    .replace(/ »/g, '»')
    .toLowerCase();

/** Les relevés et documents du dépôt, lus tels quels. */
const RELEVES = lisse(
  Object.values(
    import.meta.glob<string>(['../../../docs/evidence-tabac/*.md', '../../../docs/patient/*.md'], {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  ).join('\n'),
);

/** Un titre est cité quand un relevé le délimite : guillemets, crochets d'une référence ou case de tableau. */
const cite = (titre: string) => {
  const t = lisse(titre);
  return [`«${t}»`, `"${t}"`, `[${t}]`, `[${t}.]`, `| ${t} |`].some((forme) => RELEVES.includes(forme));
};

/** Sans titre affichable au dépôt : forme courte, nommés ici pour qu'un ajout se voie. */
const SANS_TITRE = ['notices-formes-orales'];

describe('les documents', () => {
  const documents: [string, DocumentSource][] = Object.entries(DOCUMENTS);

  it('ont tous un titre non vide, sauf ceux nommés', () => {
    expect(documents.filter(([, d]) => !d.titre?.trim()).map(([cle]) => cle)).toEqual(SANS_TITRE);
  });

  it('ont un titre qui se retrouve dans un relevé du dépôt', () => {
    expect(documents.filter(([, d]) => d.titre && !cite(d.titre)).map(([cle]) => cle)).toEqual([]);
  });

  it('ont un site qui se retrouve au dépôt, en domaine sans adresse, et une date', () => {
    for (const [cle, d] of documents) {
      expect(d.site, cle).toMatch(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/);
      expect(RELEVES, cle).toContain(d.site);
      expect(d.date.trim(), cle).not.toBe('');
    }
  });

  it('sont tous cités par un dossier ou une fiche', () => {
    const cites = new Set(Object.values(SOURCES).flat());
    expect(Object.keys(DOCUMENTS).filter((cle) => !(cites as Set<string>).has(cle))).toEqual([]);
  });

  it('un titre inventé ne se retrouve pas (le contrôle rougit)', () => {
    expect(cite('Guide de l’arrêt du tabac en médecine générale')).toBe(false);
  });
});

/** Les lignes « D'après » relevées avant que la table ne passe aux documents (P23/S2) : elles restent courtes. */
const HAS = 'HAS, 2014';
const LIGNES: Readonly<Record<string, string>> = {
  'pourquoi-si-dur': `${HAS} · Tabac Info Service, 2026 · Assurance maladie (ameli), 2026 · Santé publique France, 2025`,
  'nicotine-et-fumee': `${HAS} · Tabac Info Service, 2026 · Assurance maladie (ameli), 2026 · INCa, 2025 · Santé publique France, 2024`,
  'ce-que-l-arret-repare': `${HAS} · Tabac Info Service, 2026 · Assurance maladie (ameli), 2026 · INCa, 2025`,
  'faux-pas-et-rechute': `${HAS} · Tabac Info Service, 2022 · Assurance maladie (ameli), 2025`,
  'prise-de-poids': `${HAS} · Tabac Info Service, 2026 · American College of Cardiology, 2018 · NEJM, 2018`,
  vapoteuse: `${HAS} · HCSP, 2021 · Tabac Info Service, 2026 · Cochrane, 2026 · SPLF et SFT, 2020`,
  'methodes-alternatives': `${HAS} · Tabac Info Service, 2021 · Assurance maladie (ameli), 2025`,
  'fiche-envies-matin': HAS,
  'fiche-envies-soir': HAS,
  'fiche-sommeil': HAS,
  'fiche-apres-cigarette': HAS,
  'fiche-faire-le-point': HAS,
  // La C2S s'est ajoutée en P23/S2/T3 (décision du 2026-12-23, point 15).
  'fiche-obtenir-substituts':
    'Assurance maladie (ameli), 2025 · Tabac Info Service, 2026 · Complémentaire santé solidaire, 2026',
  'fiche-duree-substituts': `${HAS} · Tabac Info Service, 2026 · SFT, 2023`,
  'fiche-gestes-formes-orales': 'Notices des médicaments (ANSM), 2025',
  'fiche-grossesse': `${HAS} · HCSP, 2021 · Assurance maladie (ameli), 2025 · Tabac Info Service, 2026`,
  'fiche-alcool': 'Tabac Info Service, 2026 · Santé publique France, 2024',
  'fiche-cannabis': 'Tabac Info Service, 2026',
};

describe('les lignes « D’après »', () => {
  it('sont toutes celles d’avant, au caractère près', () => {
    expect(Object.keys(LIGNES).sort()).toEqual(Object.keys(SOURCES).sort());
    for (const [id, ligne] of Object.entries(LIGNES)) expect(ligneSources(id), id).toBe(`D’après : ${ligne}`);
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

  it('la page « Sources » donne, par dossier et fiche, titre, organisme, date et site, sans lien cliquable', () => {
    const html = rendu(renderToStaticMarkup(createElement(PageSources, { onBack: rien }))).replace(/&quot;/g, '"');
    const rubriques = html.split('<details').slice(1);
    const attendues = [...DOSSIERS, ...FICHES].filter((r) => documentsDe(r.id).length > 0);
    expect(rubriques).toHaveLength(attendues.length);
    attendues.forEach(({ id, titre }, i) => {
      expect(rubriques[i], id).toContain(`<span>${titre}</span>`);
      for (const d of documentsDe(id)) {
        if (d.titre) for (const champ of [d.titre, d.organisme, d.date, d.site]) expect(rubriques[i], id).toContain(champ);
        else expect(rubriques[i], id).toContain(`${d.organisme}, ${d.annee}`);
      }
    });
    expect(html).not.toContain('<a ');
    expect(html).not.toContain('href');
    expect(html).not.toContain('https:');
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
