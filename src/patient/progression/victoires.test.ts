import { describe, expect, it } from 'vitest';
import decisionP18 from '../../../docs/decisions/2026-12-18-app-patient-corrections-revue.md?raw';
import {
  MAX_INDICATEURS,
  deposerSomme,
  epinglerIndicateur,
  etatVide,
  marquerNiveauAnnonce,
  marquerVictoiresAnnoncees,
  releverDefi,
  terminerOutil,
  traverserEnvie,
  type EtatProgression,
} from './gestes';
import {
  INFORMATIONS_ECOLOGIE,
  INFORMATION_ECOLOGIE,
  ATTENTE_VICTOIRES,
  J_AI_LAISSE_PASSER,
  J_AI_MIS_DE_COTE,
  KG_CO2_PAR_CIGARETTE,
  LITRES_EAU_PAR_CIGARETTE,
  NOMS_FAMILLES,
  SOUS_TITRE_ENVIES,
  VICTOIRES,
  aAnnoncer,
  derniereVictoire,
  ecologie,
  enEuros,
  gestesDuNiveau,
  libelleEnviesTraversees,
  montantSaisi,
  nombreFr,
  phraseNiveau,
  reperesAffiches,
  textesEcologie,
  indicateurParDefaut,
  indicateursProposables,
  journeesProposees,
  victoiresObtenues,
  victoiresParFamille,
  type ContexteVictoires,
  type Objectif,
} from './victoires';

const CTX: ContexteVictoires = {
  objectif: null,
  suiviActive: false,
  journeesSansTabac: 0,
  cigarettesEnMoins: null,
  sommeVisee: null,
};

function envies(n: number): EtatProgression {
  let e = etatVide();
  // Une envie par jour fictif : le plafond n'entre pas en jeu ici.
  for (let i = 0; i < n; i++) e = traverserEnvie(e, `j${i}`);
  return e;
}

const ids = (liste: { id: string }[]) => liste.map((v) => v.id);
const OBJECTIFS: (Objectif | null)[] = [null, 'prepare', 'diminue', 'arrete'];

describe('libellés', () => {
  it.each(VICTOIRES.map((v) => [v.id, v.libelle]))('%s — « %s » : ni %%, ni série, ni bravo, ni arrêt', (_id, libelle) => {
    const bas = libelle.toLowerCase();
    for (const interdit of ['%', "d'affilée", 'd’affilée', 'bravo', 'non-fumeur', 'non fumeur', '!', 'arrêt', 'semaine', 'mois']) {
      expect(bas).not.toContain(interdit);
    }
  });

  it('identifiants uniques', () => {
    expect(new Set(ids([...VICTOIRES])).size).toBe(VICTOIRES.length);
  });

  it('six familles, nommées comme au §L', () => {
    expect(Object.values(NOMS_FAMILLES)).toEqual([
      'Envies traversées',
      'Outils essayés',
      'Défis relevés',
      'Journées sans tabac',
      'Se récompenser',
      'Écologie',
    ]);
  });

  it('seuils et libellés du doc', () => {
    const libelles = (famille: string) => VICTOIRES.filter((v) => v.famille === famille).map((v) => v.libelle);
    expect(libelles('envies')).toEqual([
      'Première envie traversée',
      '5 envies traversées',
      '10 envies traversées',
      '25 envies traversées',
      '50 envies traversées',
      '100 envies traversées',
    ]);
    expect(libelles('outils')).toEqual([
      'Premier outil essayé',
      '3 outils différents essayés',
      '5 outils différents essayés',
      '8 outils différents essayés',
      'Un outil essayé 10 fois',
    ]);
    expect(libelles('defis')).toEqual(['Premier défi relevé', '3 défis relevés', '5 défis relevés', '10 défis relevés']);
    expect(libelles('journees')).toEqual([
      'Première journée sans tabac notée',
      '3 journées sans tabac notées',
      '7 journées sans tabac notées',
      '15 journées sans tabac notées',
      '30 journées sans tabac notées',
    ]);
    expect(libelles('recompense')).toEqual(['Première somme mise de côté', 'Ma récompense est à portée']);
    expect(libelles('ecologie')).toEqual([
      '100 cigarettes en moins : autant de mégots en moins.',
      '500 cigarettes en moins : autant de mégots en moins.',
      '1 000 cigarettes en moins : autant de mégots en moins.',
      '5 000 cigarettes en moins : autant de mégots en moins.',
    ]);
  });
});

describe('victoires obtenues', () => {
  it('rien fait : aucune victoire', () => {
    expect(victoiresObtenues(etatVide(), CTX)).toEqual([]);
  });

  it('envies : 1, 5, 10 atteintes à 10 envies', () => {
    expect(ids(victoiresObtenues(envies(10), CTX))).toEqual(['envies-1', 'envies-5', 'envies-10']);
  });

  it('les envies au-delà du plafond de points comptent pour les victoires', () => {
    let e = etatVide();
    for (let i = 0; i < 5; i++) e = traverserEnvie(e, '2026-12-11');
    expect(ids(victoiresObtenues(e, CTX))).toEqual(['envies-1', 'envies-5']);
  });

  it('outils : différents (dans ou hors envie), et un même outil 10 fois', () => {
    let e = etatVide();
    for (const id of ['a', 'b', 'c']) e = terminerOutil(e, id, false);
    expect(ids(victoiresObtenues(e, CTX))).toEqual(['outils-1', 'outils-differents-3']);
    for (let i = 0; i < 9; i++) e = terminerOutil(e, 'a', true);
    expect(ids(victoiresObtenues(e, CTX))).toEqual(['outils-1', 'outils-differents-3', 'outil-10-fois']);
  });

  it('défis : 1 et 3', () => {
    const e = releverDefi(releverDefi(releverDefi(etatVide())));
    expect(ids(victoiresObtenues(e, CTX))).toEqual(['defis-1', 'defis-3']);
  });

  it('journées sans tabac : depuis le nombre fourni par l\'objectif', () => {
    expect(ids(victoiresObtenues(etatVide(), { ...CTX, objectif: 'diminue', journeesSansTabac: 7 }))).toEqual([
      'journees-1',
      'journees-3',
      'journees-7',
    ]);
  });

  it('se récompenser : première somme ; « à portée » quand le total atteint la somme fixée', () => {
    let e = deposerSomme(etatVide(), 30);
    expect(ids(victoiresObtenues(e, CTX))).toEqual(['recompense-premiere']);
    expect(ids(victoiresObtenues(e, { ...CTX, sommeVisee: 50 }))).toEqual(['recompense-premiere']);
    e = deposerSomme(e, 20);
    expect(ids(victoiresObtenues(e, { ...CTX, sommeVisee: 50 }))).toEqual(['recompense-premiere', 'recompense-a-portee']);
  });

  it('écologie : paliers de cigarettes en moins ; rien si nul, négatif ou inconnu', () => {
    expect(ids(victoiresObtenues(etatVide(), { ...CTX, cigarettesEnMoins: 600 }))).toEqual(['ecologie-100', 'ecologie-500']);
    for (const c of [0, -40, null, Number.NaN]) {
      expect(victoiresObtenues(etatVide(), { ...CTX, cigarettesEnMoins: c })).toEqual([]);
    }
  });

  it('une victoire annoncée reste obtenue même si son nombre redescend (cigarettes en moins, somme visée)', () => {
    let e = marquerVictoiresAnnoncees(etatVide(), ['ecologie-100', 'recompense-a-portee']);
    e = deposerSomme(e, 10);
    const obtenues = ids(victoiresObtenues(e, { ...CTX, cigarettesEnMoins: 20, sommeVisee: 500 }));
    expect(obtenues).toEqual(['recompense-premiere', 'recompense-a-portee', 'ecologie-100']);
  });

  it('un identifiant annoncé inconnu est ignoré', () => {
    expect(victoiresObtenues(marquerVictoiresAnnoncees(etatVide(), ['ancienne-victoire']), CTX)).toEqual([]);
  });
});

describe('par famille et par objectif', () => {
  it('« Journées sans tabac » ne se propose qu\'à « je diminue » et « je prépare » avec suivi', () => {
    expect(journeesProposees('diminue', false)).toBe(true);
    expect(journeesProposees('prepare', true)).toBe(true);
    expect(journeesProposees('prepare', false)).toBe(false);
    expect(journeesProposees('arrete', true)).toBe(false);
    expect(journeesProposees(null, true)).toBe(false);
  });

  it('famille non proposée et vide : absente ; les autres sont là', () => {
    for (const objectif of [null, 'arrete', 'prepare'] as const) {
      const familles = victoiresParFamille(etatVide(), { ...CTX, objectif, cigarettesEnMoins: 40 });
      expect(familles.map((f) => f.id)).toEqual(['envies', 'outils', 'defis', 'recompense', 'ecologie']);
    }
    const diminue = victoiresParFamille(etatVide(), { ...CTX, objectif: 'diminue', cigarettesEnMoins: 40 });
    expect(diminue.map((f) => f.id)).toEqual(['envies', 'outils', 'defis', 'journees', 'recompense', 'ecologie']);
    expect(diminue.find((f) => f.id === 'journees')?.prochaine?.id).toBe('journees-1');
  });

  it('« Écologie » absente sans cigarettes en moins calculables (aucun chiffre, ou chiffre non baissé)', () => {
    for (const objectif of OBJECTIFS) {
      for (const cigarettesEnMoins of [null, 0, -12]) {
        const familles = victoiresParFamille(etatVide(), { ...CTX, objectif, cigarettesEnMoins });
        expect(familles.map((f) => f.id)).not.toContain('ecologie');
      }
    }
    // Avec des cigarettes en moins : proposée, la prochaine victoire est la première du palier.
    const avec = victoiresParFamille(etatVide(), { ...CTX, objectif: 'diminue', cigarettesEnMoins: 40 });
    expect(avec.find((f) => f.id === 'ecologie')?.prochaine?.id).toBe('ecologie-100');
  });

  it('« Écologie » : une victoire déjà annoncée reste affichée sans chiffre, sans prochaine', () => {
    const e = marquerVictoiresAnnoncees(etatVide(), ['ecologie-100']);
    const famille = victoiresParFamille(e, { ...CTX, objectif: 'diminue', cigarettesEnMoins: null }).find(
      (f) => f.id === 'ecologie',
    );
    expect(famille && ids(famille.obtenues)).toEqual(['ecologie-100']);
    expect(famille?.prochaine).toBeNull();
  });

  it('nouvel utilisateur (zéro geste) : aucune victoire obtenue, une prochaine par famille montrée', () => {
    const familles = victoiresParFamille(etatVide(), { ...CTX, objectif: 'diminue' });
    for (const f of familles) {
      expect(f.obtenues).toEqual([]);
      expect(f.prochaine).not.toBeNull();
    }
  });

  it('une victoire de journées déjà obtenue reste quand l\'objectif devient « j\'ai arrêté », sans prochaine', () => {
    const familles = victoiresParFamille(etatVide(), { ...CTX, objectif: 'arrete', journeesSansTabac: 4 });
    const journees = familles.find((f) => f.id === 'journees');
    expect(journees && ids(journees.obtenues)).toEqual(['journees-1', 'journees-3']);
    expect(journees?.prochaine).toBeNull();
  });

  it('prochaine victoire : la première non obtenue de la famille ; aucune quand tout est obtenu', () => {
    const familles = victoiresParFamille(envies(7), CTX);
    const f = familles.find((x) => x.id === 'envies')!;
    expect(ids(f.obtenues)).toEqual(['envies-1', 'envies-5']);
    expect(f.prochaine?.libelle).toBe('10 envies traversées');
    expect(victoiresParFamille(envies(100), CTX).find((x) => x.id === 'envies')?.prochaine).toBeNull();
  });

  it('« Ma récompense est à portée » ne se propose qu\'une somme fixée', () => {
    const e = deposerSomme(etatVide(), 5);
    expect(victoiresParFamille(e, CTX).find((x) => x.id === 'recompense')?.prochaine).toBeNull();
    expect(victoiresParFamille(e, { ...CTX, sommeVisee: 40 }).find((x) => x.id === 'recompense')?.prochaine?.id).toBe(
      'recompense-a-portee',
    );
  });

  it('changer d\'objectif ne retire aucune victoire obtenue', () => {
    let e = envies(12);
    e = deposerSomme(releverDefi(terminerOutil(e, 'a', true)), 10);
    const base = { ...CTX, journeesSansTabac: 3, cigarettesEnMoins: 150 };
    const dAbord = ids(victoiresObtenues(e, { ...base, objectif: 'diminue' }));
    for (const objectif of OBJECTIFS) {
      for (const suiviActive of [false, true]) {
        expect(ids(victoiresObtenues(e, { ...base, objectif, suiviActive }))).toEqual(dAbord);
      }
    }
  });
});

describe('à annoncer', () => {
  it('victoires obtenues moins victoires annoncées', () => {
    let e = envies(5);
    expect(ids(aAnnoncer(e, CTX).victoires)).toEqual(['envies-1', 'envies-5']);
    e = marquerVictoiresAnnoncees(e, ['envies-1']);
    expect(ids(aAnnoncer(e, CTX).victoires)).toEqual(['envies-5']);
    e = marquerVictoiresAnnoncees(e, ['envies-5']);
    expect(aAnnoncer(e, CTX).victoires).toEqual([]);
  });

  it('niveau : annoncé s\'il dépasse le dernier niveau annoncé, une seule fois', () => {
    const e = envies(5); // 25 points → niveau 2
    expect(aAnnoncer(etatVide(), CTX).niveau).toBeNull();
    expect(aAnnoncer(e, CTX).niveau).toBe(2);
    expect(aAnnoncer(marquerNiveauAnnonce(e, 2), CTX).niveau).toBeNull();
  });

  it('niveau : les journées sans tabac déclarées comptent', () => {
    expect(aAnnoncer(etatVide(), { ...CTX, journeesSansTabac: 15 }).niveau).toBe(3); // 75 points
  });
});

describe('écologie', () => {
  it('constantes de l\'OMS : 3,7 L d\'eau et 14 g de CO2 par cigarette', () => {
    expect(LITRES_EAU_PAR_CIGARETTE).toBe(3.7);
    expect(KG_CO2_PAR_CIGARETTE).toBe(0.014);
  });

  it('cumuls arrondis à deux chiffres significatifs', () => {
    expect(ecologie(100)).toEqual({ cigarettesEnMoins: 100, litresEau: 370, kgCO2: 1.4 });
    expect(ecologie(1)).toEqual({ cigarettesEnMoins: 1, litresEau: 3.7, kgCO2: 0.014 });
    expect(ecologie(1234)).toEqual({ cigarettesEnMoins: 1234, litresEau: 4600, kgCO2: 17 });
    expect(ecologie(5000)).toEqual({ cigarettesEnMoins: 5000, litresEau: 19000, kgCO2: 70 });
  });

  it.each([0, -1, -300, null, Number.NaN, Number.NEGATIVE_INFINITY])(
    'cigarettes en moins %s : rien (ni zéro, ni négatif)',
    (c) => {
      expect(ecologie(c)).toBeNull();
      expect(textesEcologie(c)).toBeNull();
    },
  );

  it('les deux cumuls portent « environ » et « OMS », avec les nombres calculés', () => {
    const t = textesEcologie(1234);
    expect(t).not.toBeNull();
    const [eau, co2] = t!.cumuls;
    for (const cumul of [eau, co2]) {
      expect(cumul).toContain('environ');
      expect(cumul).toContain('OMS');
    }
    // Milliers séparés par une espace insécable (U+00A0), comme les libellés des victoires.
    expect(eau).toContain("4 600 litres d'eau");
    expect(co2).toContain('17 kg de CO2');
    expect(t!.cigarettes).toContain('environ 1 234 cigarettes en moins');
    expect(textesEcologie(100)!.cumuls[1]).toContain('environ 1,4 kg de CO2');
  });

  it('aucun texte « écologie » ne parle de santé, d\'arrêt ni de pourcentage', () => {
    const t = textesEcologie(500)!;
    const tout = [t.cigarettes, ...t.cumuls, ...INFORMATIONS_ECOLOGIE.map((i) => i.texte)].join(' ').toLowerCase();
    for (const interdit of ['santé', 'poumon', 'arrêt', '%', 'bravo', '!']) expect(tout).not.toContain(interdit);
  });

  it('informations générales du ministère : É1 et É2 mot pour mot, avec leur source ; É2 s\'affiche', () => {
    expect(INFORMATIONS_ECOLOGIE.map((i) => i.texte)).toEqual([
      "Un mégot jeté par terre peut polluer jusqu'à 500 litres d'eau.",
      'Un mégot peut mettre plus de dix ans à se dégrader.',
    ]);
    for (const i of INFORMATIONS_ECOLOGIE) expect(i.source).toBe("Ministère chargé de l'écologie");
    expect(INFORMATION_ECOLOGIE).toBe(INFORMATIONS_ECOLOGIE[1]);
  });

  it('nombres à la française', () => {
    expect(nombreFr(4600)).toBe('4 600');
    expect(nombreFr(1.4)).toBe('1,4');
    expect(nombreFr(0.014)).toBe('0,014');
    expect(nombreFr(19000)).toBe('19 000');
  });
});

describe('se récompenser : somme mise de côté (P7/S14, T2)', () => {
  it('aucune somme fixée par la personne dans la tirelire : jamais « Ma récompense est à portée », quel que soit le total déposé', () => {
    for (const sommeVisee of [null, 0, -50, Number.NaN]) {
      for (const total of [0.5, 5, 50, 500, 10000]) {
        const e = deposerSomme(etatVide(), total);
        const ctx = { ...CTX, sommeVisee };
        expect(ids(victoiresObtenues(e, ctx))).toEqual(['recompense-premiere']);
        const recompense = victoiresParFamille(e, ctx).find((f) => f.id === 'recompense');
        expect(recompense?.prochaine).toBeNull();
        expect(aAnnoncer(e, ctx).victoires.map((v) => v.id)).not.toContain('recompense-a-portee');
      }
    }
  });

  it('un dépôt de 5 € : « Première somme mise de côté »', () => {
    expect(ids(victoiresObtenues(deposerSomme(etatVide(), 5), CTX))).toEqual(['recompense-premiere']);
  });

  it.each([
    ['5', 5],
    ['12,50', 12.5],
    ['7.5', 7.5],
    [' 20 € ', 20],
    ['1 000', 1000],
  ])('montant saisi « %s » → %s €', (saisie, attendu) => {
    expect(montantSaisi(saisie)).toBe(attendu);
  });

  it.each(['', '0', '-5', 'abc', '5,123', '12 euros', '20000', '1e3'])('montant saisi « %s » → rien', (saisie) => {
    expect(montantSaisi(saisie)).toBeNull();
  });

  it('euros à la française', () => {
    expect(enEuros(5)).toBe('5 €');
    expect(enEuros(12.5)).toBe('12,50 €');
    expect(enEuros(1250)).toBe('1 250 €');
  });

  it('bouton de dépôt : les mots du plan', () => {
    expect(J_AI_MIS_DE_COTE).toBe("J'ai mis de l'argent de côté");
  });
});

describe('envies traversées (§J point 4)', () => {
  it('libellé du total, au singulier comme au pluriel', () => {
    expect(libelleEnviesTraversees(9)).toBe('9 envies traversées');
    expect(libelleEnviesTraversees(1)).toBe('1 envie traversée');
    expect(libelleEnviesTraversees(1200)).toBe('1 200 envies traversées');
  });

  it('sous-titre de la réponse G1 n° 10 et bouton du §J point 3 (renommé en P18), mot pour mot', () => {
    expect(SOUS_TITRE_ENVIES).toBe('Autant de fois où vous vous êtes entraîné(e) à laisser passer une envie.');
    expect(J_AI_LAISSE_PASSER).toBe("J'ai tenu face à une envie, sans l'app");
  });

  it("« Ce que j'ai fait », vide : la phrase d'attente de la décision du 2026-12-18, mot pour mot", () => {
    expect(ATTENTE_VICTOIRES).toBe('Vos victoires viendront ici : envies traversées, outils essayés, jours tenus.');
    const decision = decisionP18.replace(/\s+/g, ' ');
    expect(decision).toContain(ATTENTE_VICTOIRES);
    expect(decision).toContain(J_AI_LAISSE_PASSER);
  });
});

describe('indicateurs proposables (§N)', () => {
  it('sans objectif : aucun indicateur, aucun repère par défaut', () => {
    expect(indicateursProposables(null, true, true)).toEqual([]);
    expect(indicateurParDefaut(null)).toBeNull();
  });

  it.each([
    ['diminue', false],
    ['diminue', true],
    ['prepare', false],
    ['prepare', true],
  ] as const)('« %s » (suivi %s) : jamais le prochain repère de la frise, ni la durée', (objectif, suivi) => {
    for (const points of [true, false]) {
      const liste = indicateursProposables(objectif, suivi, points);
      expect(liste).not.toContain('prochain-repere');
      expect(liste).not.toContain('duree-arret');
    }
  });

  it('« je diminue » : la liste du tableau', () => {
    expect(indicateursProposables('diminue', false, true)).toEqual([
      'deux-chiffres',
      'journees-sans-tabac',
      'euros',
      'envies-traversees',
      'defi-en-cours',
      'une-raison',
      'niveau',
      'derniere-victoire',
    ]);
  });

  it('« j\'ai arrêté » : durée, prochain repère, euros… ni deux chiffres ni journées', () => {
    expect(indicateursProposables('arrete', true, true)).toEqual([
      'duree-arret',
      'prochain-repere',
      'euros',
      'envies-traversees',
      'defi-en-cours',
      'une-raison',
      'niveau',
      'derniere-victoire',
    ]);
  });

  it('« je prépare » : la date ; chiffres, journées et euros seulement avec le suivi', () => {
    expect(indicateursProposables('prepare', false, true)).toEqual([
      'date-arret',
      'envies-traversees',
      'defi-en-cours',
      'une-raison',
      'niveau',
      'derniere-victoire',
    ]);
    expect(indicateursProposables('prepare', true, true)).toEqual([
      'deux-chiffres',
      'journees-sans-tabac',
      'date-arret',
      'euros',
      'envies-traversees',
      'defi-en-cours',
      'une-raison',
      'niveau',
      'derniere-victoire',
    ]);
  });

  it('« Mon niveau » seulement si les points sont affichés', () => {
    for (const objectif of ['prepare', 'diminue', 'arrete'] as const) {
      expect(indicateursProposables(objectif, true, false)).not.toContain('niveau');
      expect(indicateursProposables(objectif, true, true)).toContain('niveau');
    }
  });

  it('le repère par défaut de chaque objectif fait partie de sa liste', () => {
    for (const objectif of ['prepare', 'diminue', 'arrete'] as const) {
      const defaut = indicateurParDefaut(objectif);
      expect(defaut).not.toBeNull();
      expect(indicateursProposables(objectif, false, false)).toContain(defaut);
    }
  });
});

describe('repères affichés sur l\'accueil (P7/S15)', () => {
  const propose = (objectif: Objectif | null, points = true) => indicateursProposables(objectif, true, points);

  it('le choix est filtré par l\'objectif, dans l\'ordre où il a été fait', () => {
    const choix = ['envies-traversees', 'prochain-repere', 'duree-arret'];
    expect(reperesAffiches(choix, propose('arrete'))).toEqual(['envies-traversees', 'prochain-repere', 'duree-arret']);
    expect(reperesAffiches(choix, propose('diminue'))).toEqual(['envies-traversees']);
    expect(reperesAffiches(choix, propose('prepare'))).toEqual(['envies-traversees']);
    expect(reperesAffiches(choix, propose(null))).toEqual([]);
  });

  it('jamais « prochain repère » ni durée de l\'arrêt pour qui diminue ou prépare, même épinglés', () => {
    for (const objectif of ['diminue', 'prepare'] as const) {
      const affiches = reperesAffiches(['prochain-repere', 'duree-arret', 'date-arret', 'euros'], propose(objectif));
      expect(affiches).not.toContain('prochain-repere');
      expect(affiches).not.toContain('duree-arret');
    }
  });

  it('l\'objectif d\'avant revenu retrouve les repères : le choix n\'a jamais été effacé', () => {
    let e = etatVide();
    const arrete = propose('arrete');
    for (const id of ['duree-arret', 'prochain-repere', 'envies-traversees']) e = epinglerIndicateur(e, id, arrete);
    const choix = e.indicateurs;
    expect(reperesAffiches(choix, arrete)).toEqual(['duree-arret', 'prochain-repere', 'envies-traversees']);
    // Arrêté → je diminue : deux repères disparaissent de l'écran, le choix gardé est inchangé.
    expect(reperesAffiches(choix, propose('diminue'))).toEqual(['envies-traversees']);
    expect(e.indicateurs).toEqual(['duree-arret', 'prochain-repere', 'envies-traversees']);
    // Je diminue → arrêté : ils reviennent.
    expect(reperesAffiches(choix, arrete)).toEqual(['duree-arret', 'prochain-repere', 'envies-traversees']);
  });

  it('trois au plus, et le quatrième est refusé sans rien retirer', () => {
    const arrete = propose('arrete');
    let e = etatVide();
    for (const id of ['duree-arret', 'euros', 'envies-traversees']) e = epinglerIndicateur(e, id, arrete);
    expect(reperesAffiches(e.indicateurs, arrete)).toHaveLength(MAX_INDICATEURS);
    const refuse = epinglerIndicateur(e, 'niveau', arrete);
    expect(refuse).toBe(e);
    expect(reperesAffiches(refuse.indicateurs, arrete)).toEqual(['duree-arret', 'euros', 'envies-traversees']);
    // Un choix plus long que trois (repères masqués par l'objectif qui reviennent) n'en montre que trois.
    expect(reperesAffiches(['duree-arret', 'euros', 'envies-traversees', 'niveau'], arrete)).toHaveLength(MAX_INDICATEURS);
  });

  it('les places libres se comptent sur ce que l\'objectif propose : on peut épingler en diminuant', () => {
    let e = etatVide();
    for (const id of ['duree-arret', 'prochain-repere', 'euros']) e = epinglerIndicateur(e, id, propose('arrete'));
    const diminue = propose('diminue');
    // « euros » est seul visible en diminuant : deux places libres.
    const plus = epinglerIndicateur(epinglerIndicateur(e, 'envies-traversees', diminue), 'deux-chiffres', diminue);
    expect(reperesAffiches(plus.indicateurs, diminue)).toEqual(['euros', 'envies-traversees', 'deux-chiffres']);
    expect(epinglerIndicateur(plus, 'niveau', diminue)).toBe(plus);
    // Les deux repères de l'arrêt sont toujours gardés.
    expect(plus.indicateurs.slice(0, 2)).toEqual(['duree-arret', 'prochain-repere']);
  });

  it('« Mon niveau » épinglé disparaît quand les points sont masqués, et revient', () => {
    expect(reperesAffiches(['niveau', 'envies-traversees'], propose('arrete', false))).toEqual(['envies-traversees']);
    expect(reperesAffiches(['niveau', 'envies-traversees'], propose('arrete', true))).toEqual(['niveau', 'envies-traversees']);
  });
});

describe('annonces de l\'accueil (P7/S15)', () => {
  it('la phrase du niveau cite les gestes de l\'exemple de la maquette (planche 4-A)', () => {
    let e = envies(9);
    for (const outil of ['a', 'b', 'c', 'd', 'e', 'f']) e = terminerOutil(e, outil, true);
    for (let i = 0; i < 3; i++) e = releverDefi(e);
    expect(gestesDuNiveau(e)).toBe('9 envies traversées, 6 outils essayés, 3 défis');
    expect(phraseNiveau(e)).toBe('Gagné par vos gestes : 9 envies traversées, 6 outils essayés, 3 défis.');
  });

  it('une seule envie, un seul outil, un seul défi : les singuliers ; aucun geste à citer : la phrase seule', () => {
    expect(gestesDuNiveau(releverDefi(terminerOutil(envies(1), 'a', true)))).toBe('1 envie traversée, 1 outil essayé, 1 défi');
    expect(phraseNiveau(etatVide())).toBe('Gagné par vos gestes.');
  });

  it('une annonce fermée ne revient pas : marquée, elle sort de ce qui reste à annoncer', () => {
    const e = envies(10);
    const avant = aAnnoncer(e, CTX);
    expect(ids(avant.victoires)).toContain('envies-10');
    const ferme = marquerVictoiresAnnoncees(e, ['envies-10']);
    expect(ids(aAnnoncer(ferme, CTX).victoires)).not.toContain('envies-10');
    const niveau = avant.niveau;
    expect(niveau).not.toBeNull();
    expect(aAnnoncer(marquerNiveauAnnonce(e, niveau as number), CTX).niveau).toBeNull();
  });

  it('la dernière victoire est la dernière annoncée', () => {
    expect(derniereVictoire(envies(10), CTX)).toBeNull();
    const e = marquerVictoiresAnnoncees(envies(10), ['envies-1', 'envies-5', 'envies-10']);
    expect(derniereVictoire(e, CTX)?.id).toBe('envies-10');
  });
});
