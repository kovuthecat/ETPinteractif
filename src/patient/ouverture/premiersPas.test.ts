/**
 * La table des premiers pas (P12/S14/T2, étape 1 ; P17/S7) : trois objectifs couverts, cinq pas pour
 * « je prépare » et « je diminue », quatre pour « j'ai arrêté » (les deux modules après les trois pas
 * validés), chaque cible existe dans le code et s'ouvre par une ouverture existante de
 * `navigation.ts`, chaque texte est celui du doc validé et passe `controlerTexte`, aucun libellé de
 * défi n'est repris.
 */
import { describe, expect, it } from 'vitest';
import doc from '../../../docs/patient/premier-lancement.md?raw';
import { trouverDossier } from '../../content/tabac/dossiers';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { SECTIONS_PROTOCOLE } from '../../content/tabac/modulation';
import { OUTILS } from '../../content/tabac/outils';
import { tousLesDefis } from '../defis/registreDefis';
import { ACCUEIL, ouvrirComprendre, ouvrirDossier, ouvrirModule, ouvrirMonObjectif, ouvrirOutil } from '../navigation';
import { OBJECTIFS } from '../objectif/objectif';
import {
  ACCUSE_RANGE,
  JOUR_CHOISI_TITRE,
  jourChoisiTexte,
  MES_PREMIERS_PAS,
  nomCible,
  pasAMontrer,
  PREMIERS_PAS,
  RANGER,
  TITRE_CARTE_PREMIERS_PAS,
  titreCartePremiersPas,
  type CiblePas,
} from './premiersPas';

const DOC = doc.replace(/\s+/g, ' ');

/** Les trois objectifs d'avant P18 : « je n'y suis pas encore » a ses propres tests, plus bas. */
const TROIS = OBJECTIFS.filter((o) => o !== 'reflexion');

/** L'état de navigation qu'ouvre une cible, depuis Aujourd'hui. */
function etatOuvert(cible: CiblePas) {
  switch (cible.type) {
    case 'objectif':
      return ouvrirMonObjectif(ACCUEIL, cible.vers);
    case 'outil':
      return ouvrirOutil(ACCUEIL, cible.id);
    case 'comprendre':
      return ouvrirComprendre(ACCUEIL, cible.cible);
    case 'dossier':
      return ouvrirDossier(ACCUEIL, cible.id);
    case 'motivations':
    case 'craintes':
      return ouvrirModule(ACCUEIL, cible.type);
  }
}

describe('Les premiers pas, pour chacun des trois objectifs (§B)', () => {
  it('trois objectifs couverts, une entrée chacun ; cinq pas, quatre pour « j\'ai arrêté » (P17, planche 4)', () => {
    expect(Object.keys(PREMIERS_PAS).sort()).toEqual([...OBJECTIFS].sort());
    for (const o of TROIS) expect(PREMIERS_PAS[o].entree?.trim() ?? '').not.toBe('');
    expect(PREMIERS_PAS.prepare.pas).toHaveLength(5);
    expect(PREMIERS_PAS.diminue.pas).toHaveLength(5);
    expect(PREMIERS_PAS.arrete.pas).toHaveLength(4);
  });

  it('les deux modules viennent après les trois pas validés : raisons en 4e, craintes en 5e ; pas de craintes pour « j\'ai arrêté »', () => {
    const types = (o: (typeof OBJECTIFS)[number]) => PREMIERS_PAS[o].pas.map((p) => p.cible.type);
    expect(types('prepare').slice(3)).toEqual(['motivations', 'craintes']);
    expect(types('diminue').slice(3)).toEqual(['motivations', 'craintes']);
    expect(types('arrete').slice(3)).toEqual(['motivations']);
    for (const o of TROIS) {
      expect(types(o).slice(0, 3)).not.toContain('motivations');
      expect(types(o).slice(0, 3)).not.toContain('craintes');
    }
  });

  it('les entrées ne disent aucun nombre (« Trois… » devenu faux, arbitrage 9)', () => {
    for (const o of TROIS) {
      expect(PREMIERS_PAS[o].entree, o).toMatch(/^Quelques /);
      expect(PREMIERS_PAS[o].entree, o).not.toMatch(/\b(trois|quatre|cinq)\b/i);
    }
  });

  it('chaque cible existe : outil dans OUTILS, section du protocole, liste, dossier, objectif', () => {
    for (const o of OBJECTIFS) {
      for (const { cible, titre } of PREMIERS_PAS[o].pas) {
        expect(nomCible(cible), titre).not.toBeNull();
        if (cible.type === 'outil') expect(OUTILS.some((x) => x.id === cible.id), cible.id).toBe(true);
        if (cible.type === 'dossier') expect(trouverDossier(cible.id), cible.id).toBeDefined();
        if (cible.type === 'objectif') expect(OBJECTIFS).toContain(cible.vers);
        if (cible.type === 'comprendre' && cible.cible.section !== undefined) {
          expect(SECTIONS_PROTOCOLE.some((s) => s.id === cible.cible.section)).toBe(true);
        }
      }
    }
  });

  it("chaque cible s'ouvre par une ouverture existante, qui garde l'écran demandé (aucune cible morte)", () => {
    const ouverts = OBJECTIFS.flatMap((o) => PREMIERS_PAS[o].pas.map((p) => etatOuvert(p.cible)));
    expect(ouverts).toEqual([
      { espace: 'outils', motivations: true, idx: 1 },
      { espace: 'outils', craintes: true, idx: 1 },
      { espace: 'comprendre', dossier: 'pourquoi-si-dur', phase: 'ecran', ecran: 0, idx: 1 },
      { espace: 'parcours', monObjectif: true, vers: 'prepare', idx: 1 },
      { espace: 'comprendre', liste: 'protocole', idx: 1 },
      { espace: 'outils', outil: 'outil-si-alors', idx: 1 },
      { espace: 'outils', motivations: true, idx: 1 },
      { espace: 'outils', craintes: true, idx: 1 },
      { espace: 'outils', outil: 'outil-routine', idx: 1 },
      { espace: 'comprendre', liste: 'protocole', idx: 1 },
      { espace: 'outils', outil: 'outil-place-nette', idx: 1 },
      { espace: 'outils', motivations: true, idx: 1 },
      { espace: 'outils', craintes: true, idx: 1 },
      { espace: 'comprendre', dossier: 'pourquoi-si-dur', phase: 'ecran', ecran: 0, idx: 1 },
      { espace: 'comprendre', section: 'dans-le-temps', idx: 1 },
      { espace: 'outils', outil: 'outil-faux-pas', idx: 1 },
      { espace: 'outils', motivations: true, idx: 1 },
    ]);
  });

  it("le nom affiché sous chaque titre est celui de l'écran cible", () => {
    const noms = OBJECTIFS.flatMap((o) => PREMIERS_PAS[o].pas.map((p) => nomCible(p.cible)));
    expect(noms).toEqual([
      'Mes motivations',
      'Je dépasse mes craintes',
      "Pourquoi c'est si dur",
      'Mon objectif',
      'Bien utiliser mes substituts',
      'Mes plans “SI… ALORS…”',
      'Mes motivations',
      'Je dépasse mes craintes',
      'Casser la routine',
      'Bien utiliser mes substituts',
      'Faire place nette',
      'Mes motivations',
      'Je dépasse mes craintes',
      "Pourquoi c'est si dur",
      'Dans le temps',
      "Si j'ai un écart — le plan de secours",
      'Mes motivations',
    ]);
  });

  it('chaque texte est celui du doc validé, mot pour mot, et passe `controlerTexte`', () => {
    const textes = [
      ...OBJECTIFS.flatMap((o) => [
        ...(PREMIERS_PAS[o].entree === undefined ? [] : [PREMIERS_PAS[o].entree]),
        ...PREMIERS_PAS[o].pas.flatMap((p) => [p.titre, p.texte]),
      ]),
      TITRE_CARTE_PREMIERS_PAS,
      titreCartePremiersPas('reflexion'),
      MES_PREMIERS_PAS,
      RANGER,
      ACCUSE_RANGE,
      JOUR_CHOISI_TITRE,
      jourChoisiTexte('2026-12-20', '2026-12-13'),
    ];
    for (const t of textes) {
      expect(DOC, t).toContain(t);
      expect(controlerTexte(t), t).toEqual([]);
    }
    // Interdits de L3 pour « je prépare » et « je diminue ».
    const b1b2 = [...PREMIERS_PAS.prepare.pas, ...PREMIERS_PAS.diminue.pas].flatMap((p) => [p.titre, p.texte]).join(' ');
    expect(b1b2).not.toMatch(/bravo|rechute|échec|d'affilée|risque|santé|poumon|cœur|traitement/i);
  });

  it('aucun libellé de défi recopié (arbitrage n° 4) : ni en titre, ni en texte', () => {
    const libelles = tousLesDefis().map((d) => d.libelle.replace(/\.$/, ''));
    for (const o of OBJECTIFS) {
      for (const p of PREMIERS_PAS[o].pas) {
        for (const l of libelles) {
          expect(p.titre, l).not.toContain(l);
          expect(p.texte, l).not.toContain(l);
        }
      }
    }
  });
});

describe("« Je n'y suis pas encore » (P18, planche 2)", () => {
  it('« Pour commencer à y voir clair » : trois pas, sans phrase d\'entrée, dans l\'ordre de la planche', () => {
    expect(titreCartePremiersPas('reflexion')).toBe('Pour commencer à y voir clair');
    expect(PREMIERS_PAS.reflexion.entree).toBeUndefined();
    expect(PREMIERS_PAS.reflexion.pas).toEqual([
      {
        titre: 'Ce qui compte pour moi',
        texte: 'Ce qui pourrait vous donner envie de changer, avec vos mots. Une seule chose suffit.',
        cible: { type: 'motivations' },
      },
      {
        titre: "Ce qui m'inquiète",
        texte: "Les craintes les plus fréquentes, ce qu'on en sait et ce qui aide.",
        cible: { type: 'craintes' },
      },
      { titre: 'Comprendre ma dépendance', texte: "Pourquoi c'est si dur, sans jugement.", cible: { type: 'dossier', id: 'pourquoi-si-dur' } },
    ]);
    // Les trois autres objectifs gardent « Pour bien commencer ».
    for (const o of TROIS) expect(titreCartePremiersPas(o)).toBe(TITRE_CARTE_PREMIERS_PAS);
  });

  it('R9 : aucun texte ne fait lister ce que le tabac apporte, ni ne parle d\'arrêt, de date ou de chiffre', () => {
    const textes = [titreCartePremiersPas('reflexion'), ...PREMIERS_PAS.reflexion.pas.flatMap((p) => [p.titre, p.texte])];
    for (const t of textes) {
      expect(t).not.toMatch(/m'apporte|avantages|inconvénients|plaisirs? du tabac/i);
      expect(t).not.toMatch(/arr[êe]t|date|\d/i);
      expect(controlerTexte(t), t).toEqual([]);
    }
  });

  it('rien de marqué : aucune date ne change ses pas', () => {
    expect(pasAMontrer('reflexion', { datePrevue: '2026-12-20' }, '2026-12-13')).toEqual(PREMIERS_PAS.reflexion.pas);
  });
});

describe('Le seul pas que l’app sait fait : la date d’arrêt (§C, tranché n° 3)', () => {
  it('« je prépare » avec une date : B1-1 se montre fait, la date en toutes lettres ; les autres pas inchangés', () => {
    const pas = pasAMontrer('prepare', { datePrevue: '2026-12-20' }, '2026-12-13');
    expect(pas[0].titre).toBe("Mon jour d'arrêt est choisi");
    expect(pas[0].texte).toBe('Le 20 décembre. Vous pouvez le déplacer quand vous voulez, dans Mon objectif.');
    expect(pas[0].cible).toEqual({ type: 'objectif', vers: 'prepare' });
    expect(pas.slice(1)).toEqual(PREMIERS_PAS.prepare.pas.slice(1));
  });

  it('sans date (« Je ne sais pas encore »), ou pour un autre objectif : rien de marqué', () => {
    expect(pasAMontrer('prepare', {}, '2026-12-13')).toEqual(PREMIERS_PAS.prepare.pas);
    expect(pasAMontrer('diminue', { datePrevue: '2026-12-20' })).toEqual(PREMIERS_PAS.diminue.pas);
  });
});
