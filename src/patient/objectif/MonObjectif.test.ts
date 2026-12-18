import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it } from 'vitest';
import MonParcours from '../espaces/MonParcours';
import MonObjectif from './MonObjectif';
import {
  ajouterJourneeSansTabac,
  changerObjectif,
  CLE_OBJECTIF,
  OBJECTIF_VIDE,
  OBJECTIFS,
  type EtatObjectif,
  type Objectif,
} from './objectif';
import { PASSAGES } from './textes';

/**
 * Rendus statiques de l'écran « Mon objectif » et du lien de Mon parcours (P7/S8/T2). Le magasin
 * est simulé ; chaque passage s'ouvre par `vers` (l'objectif pré-choisi de la navigation).
 */

const rien = () => {};
const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ');
}

function simulerStockage(etat: EtatObjectif | null) {
  const m = new Map<string, string>(etat ? [[CLE_OBJECTIF, JSON.stringify(etat)]] : []);
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
}

afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

function ecran(vers?: Objectif): string {
  return renderToStaticMarkup(createElement(MonObjectif, { vers, onBack: rien }));
}

/** Un état plein : date d'arrêt, chiffres, date prévue, journées sans tabac. */
function plein(objectif: Objectif): EtatObjectif {
  let e = changerObjectif(vide(), 'diminue', '2026-11-01', { cigsParJour: 15 });
  e = changerObjectif(e, 'diminue', '2026-11-20', { cigsParJour: 9 });
  e = ajouterJourneeSansTabac(e, '2026-11-15', '2026-11-20');
  e = ajouterJourneeSansTabac(e, '2026-11-18', '2026-11-20');
  e = changerObjectif(e, 'prepare', '2026-11-21', { datePrevue: '2026-11-28' });
  e = changerObjectif(e, 'arrete', '2026-11-28', { dateArret: '2026-11-28' });
  return changerObjectif(e, objectif, '2026-12-01');
}

describe('« Mon objectif », sans objectif', () => {
  it('les quatre réponses, sans phrase de passage', () => {
    simulerStockage(null);
    const t = texte(ecran());
    expect(t).toContain('Mon objectif');
    expect(t).toContain('Choisir mon objectif');
    for (const l of ["Je n'y suis pas encore", 'Je prépare un arrêt', 'Je diminue', "J'ai arrêté"]) expect(t).toContain(l);
    expect(t).not.toContain("C'est noté.");
    expect(t).not.toContain('En ce moment');
  });
});

describe('« Mon objectif », un objectif choisi', () => {
  it.each(OBJECTIFS)("objectif courant %s : montré, et non proposé dans « Changer d'objectif »", (courant) => {
    simulerStockage(plein(courant));
    const html = ecran();
    const t = texte(html);
    expect(t).toContain('En ce moment');
    expect(t).toContain("Changer d'objectif");
    // Trois réponses proposées seulement (l'objectif courant ne l'est pas).
    expect(html.match(/<li class="/g)).toHaveLength(3);
  });

  it("« je n'y suis pas encore » courant : ni date ni chiffre à corriger, aucun formulaire", () => {
    simulerStockage(plein('reflexion'));
    const html = ecran();
    expect(texte(html)).toContain("Je n'y suis pas encore");
    expect(html).not.toContain('<form');
  });

  it("« je n'y suis pas encore » pré-choisi : rien ne s'ouvre, il n'a pas de question de suite", () => {
    simulerStockage(plein('arrete'));
    expect(ecran('reflexion')).not.toContain('aria-expanded="true"');
  });

  it("« j'ai arrêté » : la date d'arrêt se corrige sur place, la date enregistrée proposée", () => {
    simulerStockage(plein('arrete'));
    const html = ecran();
    expect(texte(html)).toContain('Depuis quand ?');
    expect(html).toContain('value="2026-11-28"');
  });

  // Les douze passages ; vers ou depuis « je n'y suis pas encore », aucune phrase de passage (P18).
  const DOUZE: Array<[Objectif, Objectif]> = OBJECTIFS.flatMap((de) =>
    OBJECTIFS.filter((vers) => vers !== de).map((vers): [Objectif, Objectif] => [de, vers]),
  );

  it("vers ou depuis « je n'y suis pas encore » : aucune phrase de passage", () => {
    for (const o of OBJECTIFS) {
      expect(PASSAGES.reflexion[o]).toBeUndefined();
      expect(PASSAGES[o].reflexion).toBeUndefined();
    }
  });

  it.each(DOUZE)('passage %s → %s : la bonne phrase, au-dessus de sa question de suite', (de, vers) => {
    simulerStockage(plein(de));
    const t = texte(ecran(vers));
    const p = PASSAGES[de][vers];
    if (p) expect(t).toContain(p.annonce);
    // Aucune autre phrase de passage à l'écran (« C'est noté. » seul commence toutes les autres).
    for (const autre of OBJECTIFS) {
      if (autre === vers || autre === de) continue;
      const annonce = PASSAGES[de][autre]?.annonce;
      if (annonce !== undefined && annonce !== "C'est noté.") expect(t).not.toContain(annonce);
    }
    if (vers === 'diminue') expect(t).toContain('En ce moment, combien de cigarettes par jour, à peu près ?');
    if (vers === 'arrete') expect(t).toContain('Depuis quand ?');
    if (vers === 'prepare') expect(t).toContain(p?.question ?? 'Quelle date choisissez-vous ?');
    expect(t).not.toMatch(/pourquoi|rechute|échec|zéro/i);
  });

  it('retour à « je diminue » : le chiffre du moment est redemandé, prérempli avec le dernier donné', () => {
    simulerStockage(plein('arrete'));
    const html = ecran('diminue');
    expect(html).toContain('value="9"');
  });

  it("aller-retour arrêté → diminue → arrêté : la date d'arrêt d'origine est proposée", () => {
    simulerStockage(plein('diminue'));
    const html = ecran('arrete');
    expect(html).toContain('value="2026-11-28"');
  });

  it("pré-choix de l'objectif courant : ignoré (on ne propose pas un objectif déjà choisi)", () => {
    simulerStockage(plein('diminue'));
    const html = ecran('diminue');
    expect(html).not.toContain('aria-expanded="true"');
  });
});

describe('changer d\'objectif n\'efface rien (magasin)', () => {
  it('la traversée des six passages garde chaque champ', () => {
    let e = plein('arrete');
    const avant = { dateArret: e.dateArret, depart: e.depart, journees: [...e.journeesSansTabac] };
    for (const [vers, jour] of [
      ['diminue', '2026-12-02'],
      ['prepare', '2026-12-03'],
      ['arrete', '2026-12-04'],
      ['prepare', '2026-12-05'],
      ['diminue', '2026-12-06'],
      ['arrete', '2026-12-07'],
    ] as Array<[Objectif, string]>) {
      e = changerObjectif(e, vers, jour);
      expect(e.depart).toEqual(avant.depart);
      expect(e.journeesSansTabac).toEqual(avant.journees);
      expect(e.datePrevue).toBe('2026-11-28');
      expect(e.dateArret).toBeDefined();
    }
  });
});

describe('Mon parcours : le lien vers « Mon objectif »', () => {
  const parcours = () =>
    texte(
      renderToStaticMarkup(
        createElement(MonParcours, {
          onOuvrirMonObjectif: rien,
          onOuvrirOutil: rien,
          onOuvrirComprendre: rien,
        }),
      ),
    );

  it("sans objectif : « Choisir mon objectif », au-dessus de l'entrée du carnet, elle-même au-dessus de « Ce que j'ai fait » (P18/S2)", () => {
    simulerStockage(null);
    const t = parcours();
    expect(t).toContain('Choisir mon objectif');
    // Ordre de la racine allégée (P12/S9, planche 4-A) : le carnet n'est plus en bas, il est résumé
    // par son entrée, juste sous le lien et le repère ; « Mon carnet », un seul nom, et plus de niveau à
    // 0 point (P18/S2).
    expect(t.indexOf('Choisir mon objectif')).toBeLessThan(t.indexOf('Mon carnet'));
    expect(t.indexOf('Mon carnet')).toBeLessThan(t.indexOf('Ce que j'));
    expect(t).not.toContain('Niveau 1');
  });

  it("avec un objectif : « Changer d'objectif »", () => {
    simulerStockage(plein('diminue'));
    const t = parcours();
    expect(t).toContain("Changer d'objectif");
    expect(t).not.toContain('Choisir mon objectif');
  });
});
