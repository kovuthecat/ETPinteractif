import { describe, expect, it } from 'vitest';
import { OBJECTIFS, type Objectif } from './objectif';
import {
  CHANGER_D_OBJECTIF,
  CHOISIR_MON_OBJECTIF,
  C_EST_NOTE,
  dateEnLettres,
  ECRITURE_IMPOSSIBLE,
  EN_CE_MOMENT,
  JE_NE_SAIS_PAS_ENCORE,
  PAS_ENCORE_DE_DATE,
  PASSAGES,
  passage,
  PHRASE_PLUS_TARD,
  PLUS_TARD,
  PRECISION_ROULEES,
  QUESTION_CIGARETTES,
  QUESTION_DATE_ARRET,
  QUESTION_DATE_PREVUE,
  QUESTION_NOUVELLE_DATE,
  RENVOI_ARRET,
  RENVOI_DIMINUE,
  renvoiPour,
  repereArrete,
  repereDiminue,
  reperePrepare,
  reperesAPartirDu,
  REPONSES,
  SOUS_TITRE_CARTE,
  TITRE_CARTE,
  TITRE_MON_OBJECTIF,
  VALIDER,
} from './textes';

const JOUR = '2026-12-11';

/** Les phrases du tableau de L3 §E, mot pour mot (question de suite comprise). */
const TABLEAU_E: Array<[Objectif, Objectif, string]> = [
  ['diminue', 'prepare', "C'est noté. Vos chiffres et vos journées sans tabac restent là. Quelle date choisissez-vous ?"],
  ['diminue', 'arrete', "C'est noté. Depuis quand ?"],
  ['prepare', 'arrete', "C'est noté. Depuis quand ?"],
  ['prepare', 'diminue', "C'est noté. Votre date est mise de côté : vous pourrez la reprendre."],
  [
    'arrete',
    'diminue',
    "C'est noté. Ce qui est fait reste fait : votre date, vos journées sans tabac et votre carnet sont gardés.",
  ],
  [
    'arrete',
    'prepare',
    "C'est noté. Beaucoup de personnes arrêtent après plusieurs tentatives. Quelle nouvelle date choisissez-vous ?",
  ],
];

describe('textes de la carte, mot pour mot (L3 §A)', () => {
  it('titre, sous-titre, « Plus tard » et sa phrase', () => {
    expect(TITRE_CARTE).toBe('Où en êtes-vous ?');
    expect(SOUS_TITRE_CARTE).toBe(
      "Votre réponse change ce que l'app vous montre. Vous pourrez la changer quand vous voulez.",
    );
    expect(PLUS_TARD).toBe('Plus tard');
    expect(PHRASE_PLUS_TARD).toBe('Cette question reviendra. Vous pouvez aussi répondre dans Mon parcours.');
  });

  it("les trois réponses dans l'ordre de la G1 n° 9, chacune avec sa ligne", () => {
    expect(OBJECTIFS.map((o) => REPONSES[o].libelle)).toEqual(['Je prépare un arrêt', 'Je diminue', "J'ai arrêté"]);
    expect(REPONSES.prepare.explication).toBe("J'ai une date en tête, ou je vais la choisir.");
    expect(REPONSES.diminue.explication).toBe("Je fume moins, sans viser l'arrêt pour l'instant.");
    expect(REPONSES.arrete.explication).toBe('Je ne fume plus depuis une date.');
  });

  it('questions de suite', () => {
    expect(`${QUESTION_CIGARETTES} ${PRECISION_ROULEES}`).toBe(
      'En ce moment, combien de cigarettes par jour, à peu près ? Comptez les roulées comme les autres.',
    );
    expect(QUESTION_DATE_PREVUE).toBe('Quelle date choisissez-vous ?');
    expect(JE_NE_SAIS_PAS_ENCORE).toBe('Je ne sais pas encore');
    expect(QUESTION_DATE_ARRET).toBe('Depuis quand ?');
  });

  it('renvoi vers un professionnel : §B point 4 pour « je diminue », G1 n° 8 pour les deux autres', () => {
    expect(renvoiPour('diminue')).toBe(
      'Diminuer avec des substituts se fait mieux accompagné : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien.',
    );
    const g1n8 =
      'Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.';
    expect(renvoiPour('prepare')).toBe(g1n8);
    expect(renvoiPour('arrete')).toBe(g1n8);
  });
});

describe('phrases de passage (L3 §E)', () => {
  it.each(TABLEAU_E)('%s → %s : la phrase du tableau, mot pour mot', (de, vers, phrase) => {
    const p = passage(de, vers);
    expect(p).toBeDefined();
    const question =
      p!.question ?? (vers === 'prepare' ? QUESTION_DATE_PREVUE : vers === 'arrete' ? QUESTION_DATE_ARRET : undefined);
    // Pour « → je diminue », la question du chiffre suit la phrase sans en faire partie (BRIEF, planche 5).
    const attendu = vers === 'diminue' ? p!.annonce : `${p!.annonce} ${question}`;
    expect(attendu).toBe(phrase);
    expect(p!.annonce.startsWith(C_EST_NOTE)).toBe(true);
  });

  it('exactement six passages ; aucun vers le même objectif ; aucun depuis « pas d\'objectif »', () => {
    const couples = OBJECTIFS.flatMap((de) => OBJECTIFS.filter((vers) => PASSAGES[de][vers] !== undefined));
    expect(couples).toHaveLength(6);
    for (const o of OBJECTIFS) {
      expect(passage(o, o)).toBeUndefined();
      expect(passage(null, o)).toBeUndefined();
    }
  });

  it('vers « j\'ai arrêté » : « Vos repères comptent à partir du 11 décembre. » une fois validé', () => {
    expect(PASSAGES.diminue.arrete!.apres!('2026-12-11', JOUR)).toBe('Vos repères comptent à partir du 11 décembre.');
    expect(PASSAGES.prepare.arrete!.apres!('2026-12-01', JOUR)).toBe('Vos repères comptent à partir du 1er décembre.');
    expect(reperesAPartirDu('2025-03-03', JOUR)).toBe('Vos repères comptent à partir du 3 mars 2025.');
  });
});

describe('repère d\'accueil (L3-tenir-ajouts §N)', () => {
  it('« j\'ai arrêté » : la durée en jours', () => {
    expect(repereArrete(12)).toBe('12 jours depuis mon arrêt');
    expect(repereArrete(1)).toBe('1 jour depuis mon arrêt');
    expect(repereArrete(0)).toBe("Mon arrêt : aujourd'hui");
  });

  it('« je diminue » : les deux chiffres, ou le départ seul', () => {
    expect(repereDiminue(15, 9)).toBe('15 au départ · 9 cette semaine');
    expect(repereDiminue(15)).toBe('15 au départ');
  });

  it('« je prépare » : la date et le temps restant, ou « Pas encore de date. »', () => {
    expect(reperePrepare('2026-12-20', 9, JOUR)).toBe('Mon arrêt : le 20 décembre, dans 9 jours');
    expect(reperePrepare('2026-12-12', 1, JOUR)).toBe('Mon arrêt : le 12 décembre, dans 1 jour');
    expect(reperePrepare('2026-12-11', 0, JOUR)).toBe("Mon arrêt : le 11 décembre, aujourd'hui");
    // Date passée : la date seule, rien de plus.
    expect(reperePrepare('2026-12-01', undefined, JOUR)).toBe('Mon arrêt : le 1er décembre');
    expect(reperePrepare(undefined, undefined, JOUR)).toBe('Pas encore de date.');
  });
});

describe('dateEnLettres', () => {
  it('jour et mois, « 1er », année seulement si elle diffère', () => {
    expect(dateEnLettres('2026-12-20', JOUR)).toBe('20 décembre');
    expect(dateEnLettres('2026-03-01', JOUR)).toBe('1er mars');
    expect(dateEnLettres('2027-01-05', JOUR)).toBe('5 janvier 2027');
    expect(dateEnLettres('2026-08-15')).toBe('15 août');
    expect(dateEnLettres('n\'importe quoi', JOUR)).toBe('');
  });
});

// ---------------------------------------------------------------------------------------
// Liste d'interdits propre à L3 (P7/S8/T1). Le contrôle `controleTextes.ts` de la consultation
// ne s'applique pas ici : des phrases validées de L3 le déclenchent.
// ---------------------------------------------------------------------------------------

/** Interdits pour toute phrase de l'objectif. */
export const INTERDITS_TOUS = ['%', 'bravo', 'rechute', 'échec', "d'affilée"];
/** Interdits de plus pour une phrase destinée à « je diminue » ou « je prépare un arrêt ». */
export const INTERDITS_DIMINUE_PREPARE = ['risque', 'santé', 'poumon', 'cœur', 'coeur'];

/**
 * Phrases exemptées nommément de `INTERDITS_DIMINUE_PREPARE`. Le plan prévoyait d'y mettre la
 * phrase de renvoi vers un « professionnel de santé » ; les deux renvois retenus (§B point 4 et
 * G1 n° 8) ne contiennent pas ce mot : la liste est vide, et le test ci-dessous le vérifie.
 */
const EXEMPTEES: string[] = [];

type Destination = 'tous' | Objectif;

function phrases(): Array<{ texte: string; pour: Destination }> {
  const liste: Array<{ texte: string; pour: Destination }> = [
    { texte: TITRE_CARTE, pour: 'tous' },
    { texte: SOUS_TITRE_CARTE, pour: 'tous' },
    { texte: PLUS_TARD, pour: 'tous' },
    { texte: PHRASE_PLUS_TARD, pour: 'tous' },
    { texte: VALIDER, pour: 'tous' },
    { texte: TITRE_MON_OBJECTIF, pour: 'tous' },
    { texte: CHANGER_D_OBJECTIF, pour: 'tous' },
    { texte: CHOISIR_MON_OBJECTIF, pour: 'tous' },
    { texte: EN_CE_MOMENT, pour: 'tous' },
    { texte: ECRITURE_IMPOSSIBLE, pour: 'tous' },
    { texte: QUESTION_CIGARETTES, pour: 'diminue' },
    { texte: PRECISION_ROULEES, pour: 'diminue' },
    { texte: QUESTION_DATE_PREVUE, pour: 'prepare' },
    { texte: QUESTION_NOUVELLE_DATE, pour: 'prepare' },
    { texte: JE_NE_SAIS_PAS_ENCORE, pour: 'prepare' },
    { texte: QUESTION_DATE_ARRET, pour: 'arrete' },
    { texte: RENVOI_DIMINUE, pour: 'diminue' },
    // Le renvoi de l'arrêt sert aussi à « je prépare » : vérifié contre les interdits de « je prépare ».
    { texte: RENVOI_ARRET, pour: 'prepare' },
    { texte: repereArrete(0), pour: 'arrete' },
    { texte: repereArrete(12), pour: 'arrete' },
    { texte: repereDiminue(15, 9), pour: 'diminue' },
    { texte: PAS_ENCORE_DE_DATE, pour: 'prepare' },
    { texte: reperePrepare('2026-12-20', 9, JOUR), pour: 'prepare' },
    { texte: reperePrepare('2026-12-11', 0, JOUR), pour: 'prepare' },
    { texte: reperesAPartirDu('2026-12-11', JOUR), pour: 'arrete' },
  ];
  for (const o of OBJECTIFS) liste.push({ texte: REPONSES[o].libelle, pour: 'tous' }, { texte: REPONSES[o].explication, pour: 'tous' });
  for (const de of OBJECTIFS) {
    for (const vers of OBJECTIFS) {
      const p = PASSAGES[de][vers];
      if (p === undefined) continue;
      liste.push({ texte: p.annonce, pour: vers });
      if (p.question) liste.push({ texte: p.question, pour: vers });
    }
  }
  return liste;
}

const normal = (t: string) => t.toLowerCase().replace(/[’`]/g, "'");

describe("liste d'interdits propre à L3", () => {
  it.each(phrases())('« $texte »', ({ texte, pour }) => {
    for (const mot of INTERDITS_TOUS) expect(normal(texte)).not.toContain(mot);
    if ((pour === 'diminue' || pour === 'prepare' || pour === 'tous') && !EXEMPTEES.includes(texte)) {
      for (const mot of INTERDITS_DIMINUE_PREPARE) expect(normal(texte)).not.toContain(mot);
    }
  });

  it('le contrôle mord : une phrase interdite glissée dans la liste serait vue', () => {
    expect(normal('Bravo, 50 % de moins')).toContain('bravo');
    expect(normal('Votre cœur vous remercie')).toContain('cœur');
  });

  it("aucune exemption n'est nécessaire : les deux renvois passent la liste de « je diminue » et « je prépare »", () => {
    expect(EXEMPTEES).toEqual([]);
    for (const renvoi of [RENVOI_DIMINUE, RENVOI_ARRET]) {
      for (const mot of INTERDITS_DIMINUE_PREPARE) expect(normal(renvoi)).not.toContain(mot);
    }
  });
});
