/**
 * La table des premiers pas (P12/S14/T2, étape 1 ; P17/S7) : trois objectifs couverts, cinq pas pour
 * « je prépare » et « je diminue », quatre pour « j'ai arrêté » (les deux modules après les trois pas
 * validés), chaque cible existe dans le code et s'ouvre par une ouverture existante de
 * `navigation.ts`, chaque texte est celui du doc validé et passe `controlerTexte`, aucun libellé de
 * défi n'est repris.
 */
import { describe, expect, it } from 'vitest';
import doc from '../../../docs/patient/premier-lancement.md?raw';
import textesP23 from '../../../docs/patient/textes-p23.md?raw';
import decision from '../../../docs/decisions/2026-12-18-app-patient-corrections-revue.md?raw';
import { trouverDossier } from '../../content/tabac/dossiers';
import { controlerTexte } from '../../content/tabac/controleTextes';
import { SECTIONS_PROTOCOLE } from '../../content/tabac/modulation';
import { OUTILS } from '../../content/tabac/outils';
import { tousLesDefis } from '../defis/registreDefis';
import { ACCUEIL, ouvrirComprendre, ouvrirDossier, ouvrirModule, ouvrirMonObjectif, ouvrirOutil } from '../navigation';
import { OBJECTIFS } from '../objectif/objectif';
import {
  ACCUSE_RANGE,
  clePas,
  JOUR_CHOISI_TITRE,
  jourChoisiTexte,
  MES_PREMIERS_PAS,
  nomCible,
  pasAMontrer,
  pasFait,
  pasFaitParUnGeste,
  pasFaits,
  PREMIERS_PAS,
  prochainPas,
  RANGER,
  rangDuPas,
  SOURCES_PAS_VIDES,
  C_EST_FAIT,
  cleFait,
  pasApres,
  seCocheALaMain,
  TITRE_CARTE_PREMIERS_PAS,
  titreCartePremiersPas,
  unPasALaFois,
  VOIR_TOUS_MES_PREMIERS_PAS,
  type CiblePas,
  type SourcesPasFaits,
} from './premiersPas';

const DOC = doc.replace(/\s+/g, ' ');
const DECISION = decision.replace(/\s+/g, ' ');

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
      'Ajuster au quotidien',
      'Mes plans “SI… ALORS…”',
      'Mes motivations',
      'Je dépasse mes craintes',
      'Casser la routine',
      'Ajuster au quotidien',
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
      titreCartePremiersPas('reflexion'),
      MES_PREMIERS_PAS,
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
    // Les trois autres objectifs : « Mon prochain pas » (P18/S2).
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

describe('« Mon prochain pas » : les libellés de la décision du 2026-12-18 (P18/S2, planche 3)', () => {
  it('titre, rang, dépli et retrait : ceux de la décision, mot pour mot, et passent `controlerTexte`', () => {
    expect(TITRE_CARTE_PREMIERS_PAS).toBe('Mon prochain pas');
    expect(VOIR_TOUS_MES_PREMIERS_PAS).toBe('Voir tous mes premiers pas');
    expect(RANGER).toBe('Ne plus afficher ici');
    expect(rangDuPas(2, 5)).toBe('2 sur 5');
    for (const t of [TITRE_CARTE_PREMIERS_PAS, VOIR_TOUS_MES_PREMIERS_PAS, RANGER]) {
      expect(DECISION, t).toContain(t);
      expect(controlerTexte(t), t).toEqual([]);
    }
  });

  it('un pas à la fois pour les trois objectifs d\'arrêt ; « je n\'y suis pas encore » garde sa liste', () => {
    for (const o of TROIS) expect(unPasALaFois(o)).toBe(true);
    expect(unPasALaFois('reflexion')).toBe(false);
  });
});

describe('Les pas faits (P18/S2) : chaque source fait avancer le pas montré', () => {
  const vide = (patch: Partial<SourcesPasFaits> = {}): SourcesPasFaits => ({ ...SOURCES_PAS_VIDES, ...patch });

  it('rien de fait : le premier pas, « 1 sur 5 »', () => {
    expect(prochainPas('prepare', vide())).toEqual({ index: 0, rang: 1, total: 5 });
    expect(rangDuPas(1, 5)).toBe('1 sur 5');
    expect(pasFaits('prepare', vide())).toEqual([false, false, false, false, false]);
  });

  it('« je diminue » : un outil mené au bout fait passer de « 1 sur 5 » à « 2 sur 5 » — sans aucune date', () => {
    expect(prochainPas('diminue', vide())?.rang).toBe(1);
    const apres = vide({ outilsTermines: { 'outil-routine': 1 } });
    expect(apres.datePrevue).toBeUndefined();
    expect(prochainPas('diminue', apres)).toEqual({ index: 1, rang: 2, total: 5 });
    expect(rangDuPas(prochainPas('diminue', apres)!.rang, 5)).toBe('2 sur 5');
  });

  it('« j\'ai arrêté » : le dossier lu fait passer au 2e pas', () => {
    expect(prochainPas('arrete', vide({ dossiersLus: ['pourquoi-si-dur'] }))).toEqual({ index: 1, rang: 2, total: 4 });
    // Un autre dossier lu ne compte pas.
    expect(prochainPas('arrete', vide({ dossiersLus: ['un-autre'] }))?.rang).toBe(1);
  });

  it('« je prépare » : la date choisie fait le 1er pas ; « Prévoir mes aides » vient ensuite', () => {
    const p = prochainPas('prepare', vide({ datePrevue: '2026-12-28' }));
    expect(p).toEqual({ index: 1, rang: 2, total: 5 });
    expect(PREMIERS_PAS.prepare.pas[p!.index].titre).toBe('Prévoir mes aides');
    expect(pasFait('prepare', PREMIERS_PAS.prepare.pas[0], vide({ datePrevue: '' }))).toBe(false);
  });

  it('chaque source, pas par pas : outil mené au bout ou rempli, raison écrite, crainte cochée, « C\'est fait » sur une page à lire', () => {
    const [, aides, siAlors, raisons, craintes] = PREMIERS_PAS.prepare.pas;
    const fait = (p: (typeof PREMIERS_PAS.prepare.pas)[number], patch: Partial<SourcesPasFaits> = {}) => pasFait('prepare', p, vide(patch));
    // Outil : mené au bout, ou quelque chose d'enregistré dedans ; jamais seulement ouvert (P23/S9).
    expect(fait(siAlors)).toBe(false);
    expect(fait(siAlors, { outilsTermines: { 'outil-si-alors': 2 } })).toBe(true);
    expect(fait(siAlors, { outilsTermines: { 'outil-si-alors': 0 } })).toBe(false);
    expect(fait(siAlors, { outilsRemplis: ['outil-si-alors'] })).toBe(true);
    expect(fait(siAlors, { outilsRemplis: ['outil-routine'] })).toBe(false);
    expect(fait(siAlors, { touches: [clePas(siAlors.cible)] })).toBe(false);
    // Motivations : au moins une raison.
    expect(fait(raisons, { raisons: 1 })).toBe(true);
    // Craintes : au moins une cochée ou écrite.
    expect(fait(craintes, { craintes: 1 })).toBe(true);
    // Comprendre : seul « C'est fait » le fait — ni une visite, ni le même écran coché pour un autre objectif.
    expect(fait(aides, { outilsTermines: { 'outil-si-alors': 1 }, raisons: 1 })).toBe(false);
    expect(fait(aides, { touches: ['comprendre:liste=protocole'] })).toBe(false);
    expect(fait(aides, { touches: [cleFait('diminue', aides.cible)] })).toBe(false);
    expect(fait(aides, { touches: [cleFait('prepare', aides.cible)] })).toBe(true);
    // Ordre libre : le pas montré est le premier qui reste.
    expect(prochainPas('prepare', vide({ datePrevue: '2026-12-28', raisons: 1, craintes: 1 }))?.rang).toBe(2);
  });

  it('« C\'est fait » : le texte du doc, sur les seuls pas qui mènent à une page à lire (trois)', () => {
    const point4 = textesP23.slice(textesP23.indexOf('## 4.'), textesP23.indexOf('## 5.'));
    expect(point4).toContain(`> ${C_EST_FAIT}`);
    expect(controlerTexte(C_EST_FAIT)).toEqual([]);
    const cochables = OBJECTIFS.flatMap((o) => PREMIERS_PAS[o].pas.filter(seCocheALaMain).map((p) => cleFait(o, p.cible)));
    expect([...cochables].sort()).toEqual([
      'fait:arrete:comprendre:section=dans-le-temps',
      'fait:diminue:comprendre:liste=protocole',
      'fait:prepare:comprendre:liste=protocole',
    ]);
  });

  it('le focus après « C\'est fait » : le pas à faire qui suit, sinon le premier qui reste, sinon lui-même', () => {
    expect(pasApres(1, [true, false, false, false])).toBe(2);
    expect(pasApres(1, [false, false, true, false])).toBe(3);
    expect(pasApres(2, [true, false, false, true])).toBe(1);
    expect(pasApres(1, [true, false, true, true])).toBe(1);
  });

  it('une page à lire reste à faire tant qu\'on ne dit pas « C\'est fait » ; tous faits : plus de prochain pas', () => {
    const tous = vide({
      datePrevue: '2026-12-28',
      outilsRemplis: ['outil-si-alors'],
      touches: [cleFait('prepare', PREMIERS_PAS.prepare.pas[1].cible)],
      raisons: 1,
      craintes: 1,
    });
    expect(pasFaits('prepare', tous)).toEqual([true, true, true, true, true]);
    expect(prochainPas('prepare', tous)).toBeNull();
  });

  it('les clés de pas : une par écran, stables', () => {
    expect(clePas({ type: 'outil', id: 'outil-routine' })).toBe('outil:outil-routine');
    expect(clePas({ type: 'comprendre', cible: { section: 'dans-le-temps' } })).toBe('comprendre:section=dans-le-temps');
    expect(clePas({ type: 'dossier', id: 'pourquoi-si-dur' })).toBe('dossier:pourquoi-si-dur');
    expect(clePas({ type: 'motivations' })).toBe('motivations');
  });

  it('un pas fait par un geste (pour le compagnon) : la date seule n\'en est pas un', () => {
    expect(pasFaitParUnGeste('prepare', vide({ datePrevue: '2026-12-28' }))).toBe(false);
    expect(pasFaitParUnGeste('prepare', vide({ raisons: 1 }))).toBe(true);
    expect(pasFaitParUnGeste('reflexion', vide({ dossiersLus: ['pourquoi-si-dur'] }))).toBe(true);
  });
});
