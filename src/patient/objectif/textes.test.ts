import { describe, expect, it } from 'vitest';
import textesP23 from '../../../docs/patient/textes-p23.md?raw';
import { OBJECTIFS, type Objectif } from './objectif';
import {
  AIDE_CIGS_PAR_PAQUET,
  AJOUTER_JOURNEE,
  arretPrevuLe,
  AUJOURD_HUI,
  BIEN_UTILISER_MES_SUBSTITUTS,
  CHIFFRES_VOTRES,
  CHOISIR_UNE_DATE,
  cigarettesDeMoins,
  dansNJours,
  DEFINITION_JOURNEE,
  DEPLACER_LA_DATE,
  depuisLe,
  DIMINUER_OU_PAS,
  HIER,
  journeesSansTabac,
  leJour,
  PAR_JOUR_AU_DEPART,
  PAR_JOUR_CETTE_SEMAINE,
  PHRASE_SOUS_DATE,
  QUELLE_JOURNEE,
  RECHERCHE_DIMINUE,
  SUBSTITUTS_EN_FUMANT,
  SUIVRE_MES_CIGARETTES,
  TITRE_RECHERCHE,
  TITRE_SUBSTITUTS_EN_FUMANT,
  UN_AUTRE_JOUR,
  CHAMP_CIGS_AVANT,
  CHAMP_CIGS_PAR_PAQUET,
  CHAMP_PRIX_PAQUET,
  CHANGER_D_OBJECTIF,
  CHOISIR_MON_OBJECTIF,
  C_EST_NOTE,
  dateEnLettres,
  DONNER_MES_CHIFFRES,
  dureeArretLegende,
  dureeArretNombre,
  ECRITURE_IMPOSSIBLE,
  economiesParMois,
  EN_CE_MOMENT,
  ENREGISTRER_MES_CHIFFRES,
  ENTETE_FRISE,
  euros,
  INVITATION_ECONOMIES_ARRETE,
  INVITATION_ECONOMIES_DIMINUE,
  JALON_A_VENIR,
  JALON_ATTEINT,
  JALON_EN_COURS,
  JALON_PROCHAIN,
  J_AI_REPRIS,
  JE_CHOISIS_UNE_NOUVELLE_DATE,
  JE_CONTINUE_MON_ARRET,
  JE_NE_SAIS_PAS_ENCORE,
  MODIFIER_MES_CHIFFRES,
  monArretPrecedent,
  NON_DEPENSES,
  PAS_ENCORE_DE_DATE,
  PRECISION_DATE_PREVUE,
  PASSAGES,
  passage,
  PHRASE_PLUS_TARD,
  PHRASE_REPRISE_A_LA_MAIN,
  PHRASE_REPRISE_PROPOSEE,
  PLUS_TARD,
  PRECISION_ROULEES,
  QUESTION_CIGARETTES,
  QUESTION_DATE_ARRET,
  QUESTION_DATE_PREVUE,
  QUESTION_NOUVELLE_DATE,
  RENVOI_ARRET,
  RENVOI_DIMINUE,
  renvoiPour,
  renvoiSurAujourdhui,
  REPERE_REFLEXION,
  CHANGER_DE_REPONSE,
  TITRE_REVUE,
  repereArrete,
  repereDiminue,
  reperePrepare,
  reperesAPartirDu,
  REPONSES,
  SOUS_TITRE_CARTE,
  TITRE_CARTE,
  TITRE_FRISE,
  TITRE_MON_OBJECTIF,
  VALIDER,
  vousAvezTenu,
} from './textes';
import { JE_DIMINUE_POUR_L_INSTANT, PAS_MAINTENANT } from './textesCartesSuivi';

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

  it("les quatre réponses, « Je n'y suis pas encore » en premier (P18), chacune avec sa ligne", () => {
    expect(OBJECTIFS.map((o) => REPONSES[o].libelle)).toEqual([
      "Je n'y suis pas encore",
      'Je prépare un arrêt',
      'Je diminue',
      "J'ai arrêté",
    ]);
    expect(REPONSES.reflexion.explication).toBe('Je me pose des questions sur mon tabac, sans avoir décidé.');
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
    // « Je n'y suis pas encore » (P18) : aucune phrase de renvoi après la réponse.
    expect(renvoiPour('reflexion')).toBeUndefined();
  });

  it("sur Aujourd'hui (P18/S2, planche 3) : plus le bandeau de l'arrêt ; « je diminue » garde le sien", () => {
    expect(renvoiSurAujourdhui('prepare')).toBeUndefined();
    expect(renvoiSurAujourdhui('arrete')).toBeUndefined();
    expect(renvoiSurAujourdhui('reflexion')).toBeUndefined();
    expect(renvoiSurAujourdhui('diminue')).toBe(RENVOI_DIMINUE);
    // Le texte de l'arrêt reste, ailleurs (« Mon objectif »).
    expect(renvoiPour('prepare')).toBe(RENVOI_ARRET);
  });

  it("« je n'y suis pas encore » : son repère, son lien, la carte des quatorze jours (P18)", () => {
    expect(REPERE_REFLEXION).toBe("Prenez le temps qu'il faut. Rien ne presse ici.");
    expect(CHANGER_DE_REPONSE).toBe('Changer de réponse');
    expect(TITRE_REVUE).toBe("Où en êtes-vous aujourd'hui ?");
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

  it('exactement six passages ; aucun vers le même objectif ; aucun depuis « pas d\'objectif », ni vers ou depuis « je n\'y suis pas encore »', () => {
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

describe('Mon parcours, « j\'ai arrêté » (P7/S9/T1)', () => {
  it('la durée : « 13 jours depuis mon arrêt, le 28 novembre »', () => {
    expect(`${dureeArretNombre(13)} ${dureeArretLegende('2026-11-28', JOUR)}`).toBe(
      '13 jours depuis mon arrêt, le 28 novembre',
    );
    expect(dureeArretNombre(1)).toBe('1 jour');
    expect(dureeArretLegende('2024-12-11', JOUR)).toBe('depuis mon arrêt, le 11 décembre 2024');
  });

  it('la phrase en tête de la frise, mot pour mot (L3 §D point 3, G1 n° 10)', () => {
    expect(ENTETE_FRISE).toBe('Ces repères décrivent ce qui se passe quand on ne fume plus.');
  });

  it('après une cigarette notée : « En cours », mot de la décision du 2026-12-23 (point 9)', () => {
    expect(JALON_EN_COURS).toBe('En cours');
  });

  it('les euros : « 132 € non dépensés », et la phrase « par mois » de L3 §B point 1', () => {
    expect(`${euros(132)} ${NON_DEPENSES}`).toBe('132 € non dépensés');
    expect(economiesParMois(110)).toBe("Au rythme de cette semaine, environ 110 € de moins par mois qu'au départ.");
    // Séparateur des milliers à la française, jamais de décimale.
    expect(euros(8760).replace(/\s/g, ' ')).toBe('8 760 €');
  });
});

describe('Mon parcours, « je diminue » (P7/S9/T2, L3 §B), mot pour mot', () => {
  it('les deux chiffres, la ligne « de moins », le compteur, la définition, la phrase fixe', () => {
    expect(leJour('2026-12-02', JOUR)).toBe('le 2 décembre');
    expect(cigarettesDeMoins(6)).toBe("6 cigarettes de moins par jour qu'au départ");
    expect(cigarettesDeMoins(1)).toBe("1 cigarette de moins par jour qu'au départ");
    expect(journeesSansTabac(4)).toBe('4 journées sans tabac');
    expect(journeesSansTabac(1)).toBe('1 journée sans tabac');
    expect(journeesSansTabac(0)).toBe('0 journée sans tabac');
    expect(depuisLe('2026-11-18', JOUR)).toBe('depuis le 18 novembre');
    expect(DEFINITION_JOURNEE).toBe('Une journée sans tabac : du lever au coucher, aucune cigarette.');
    expect(AJOUTER_JOURNEE).toBe('Ajouter une journée sans tabac');
    expect(CHIFFRES_VOTRES).toBe(
      "Ces chiffres sont les vôtres : l'app compte des cigarettes, pas ce qu'elles font au corps.",
    );
  });

  it('« Ce que montre la recherche » : les trois phrases de §B point 3', () => {
    expect(TITRE_RECHERCHE).toBe('Ce que montre la recherche');
    expect(RECHERCHE_DIMINUE).toEqual([
      "Fumer moins est un vrai changement. Ce peut être une étape vers l'arrêt, le jour où vous le déciderez.",
      "Pour le cœur et les vaisseaux, même quelques cigarettes par jour restent risquées. C'est l'arrêt complet qui protège vraiment.",
      'Quand on fume moins, le corps cherche souvent sa nicotine autrement : des bouffées plus profondes, une cigarette fumée plus loin. Les substituts aident à éviter cela.',
    ]);
  });

  it('les substituts pendant qu\'on fume encore : les phrases de §B point 4, puis le renvoi et le lien', () => {
    expect(SUBSTITUTS_EN_FUMANT).toEqual([
      "Les substituts peuvent s'utiliser en même temps que vous fumez encore. Fumer avec un patch n'est pas dangereux.",
      'La nicotine des substituts est bien moins nocive que la fumée.',
      "Diminuer avec des substituts aide davantage de personnes à arrêter plus tard, surtout avec l'aide d'un professionnel.",
      'Toutes les formes de substituts ne sont pas prévues pour être utilisées en fumant encore : la notice le dit, et votre pharmacien aussi.',
    ]);
    expect(BIEN_UTILISER_MES_SUBSTITUTS).toBe('Ajuster au quotidien');
  });
});

describe('Mon parcours, « je prépare un arrêt » (P7/S9/T2, L3 §C), mot pour mot', () => {
  it('la date et le temps restant, en jours ; sans date, le bouton', () => {
    expect(`${arretPrevuLe('2026-12-20', JOUR)} · ${dansNJours(9)}`).toBe('Mon arrêt est prévu le 20 décembre · dans 9 jours');
    expect(dansNJours(1)).toBe('dans 1 jour');
    expect(dansNJours(0)).toBe("aujourd'hui");
    expect(CHOISIR_UNE_DATE).toBe('Choisir une date');
    expect(PHRASE_SOUS_DATE).toBe('Choisir une date donne un repère pour se préparer. Elle se change quand vous voulez.');
    expect(DIMINUER_OU_PAS).toBe("Diminuer avant la date, ou arrêter d'un coup le jour venu : les deux se font.");
    expect(SUIVRE_MES_CIGARETTES).toBe('Combien de cigarettes par jour cette semaine ?');
  });

  it('jamais un compte à rebours en heures ni une phrase qui presse', () => {
    for (const n of [0, 1, 2, 9, 30]) {
      expect(dansNJours(n)).not.toMatch(/heure|plus que|!/);
    }
  });
});

describe("« J'ai repris » (P23/S11), mot pour mot (`textes-p23.md`, points 7 à 9)", () => {
  /** Les phrases citées (« > … ») des points 7 à 9, dans l'ordre du document. */
  const cites = [
    ...textesP23.slice(textesP23.indexOf('## 7.'), textesP23.indexOf('## 10.')).matchAll(/^ {2}> (.+)$/gm),
  ].map((m) => m[1].trim());

  it('chaque phrase relue est celle de l’app', () => {
    expect(cites).toEqual([
      TITRE_CARTE,
      PHRASE_REPRISE_PROPOSEE,
      JE_CONTINUE_MON_ARRET,
      JE_CHOISIS_UNE_NOUVELLE_DATE,
      JE_DIMINUE_POUR_L_INSTANT,
      PAS_MAINTENANT,
      J_AI_REPRIS,
      PHRASE_REPRISE_A_LA_MAIN,
      QUESTION_DATE_ARRET,
      vousAvezTenu(12),
      monArretPrecedent(12),
    ]);
  });

  it('au singulier', () => {
    expect(vousAvezTenu(1)).toBe('Vous avez tenu 1 jour. Ce chemin reste à vous.');
    expect(monArretPrecedent(1)).toBe('Mon arrêt précédent : 1 jour');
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
 * Phrases exemptées nommément de `INTERDITS_DIMINUE_PREPARE`. Le plan P7/S8 prévoyait d'y mettre
 * la phrase de renvoi vers un « professionnel de santé » ; les deux renvois retenus (§B point 4 et
 * G1 n° 8) ne contiennent pas ce mot, et le test ci-dessous le vérifie. P7/S9 : seules les trois
 * phrases du bloc replié « Ce que montre la recherche » de « je diminue » (L3 §B point 3, validées,
 * ouvertes seulement à la demande de la personne) ; la deuxième parle du cœur, par nécessité.
 */
const EXEMPTEES: string[] = [...RECHERCHE_DIMINUE];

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
    // P23/S11 — « J'ai repris » : dites en passant à « je prépare » ou « je diminue ».
    ...[
      PHRASE_REPRISE_PROPOSEE,
      JE_CONTINUE_MON_ARRET,
      JE_CHOISIS_UNE_NOUVELLE_DATE,
      J_AI_REPRIS,
      PHRASE_REPRISE_A_LA_MAIN,
      vousAvezTenu(12),
      monArretPrecedent(12),
    ].map((texte) => ({ texte, pour: 'tous' as const })),
    { texte: QUESTION_CIGARETTES, pour: 'diminue' },
    { texte: PRECISION_ROULEES, pour: 'diminue' },
    { texte: QUESTION_DATE_PREVUE, pour: 'prepare' },
    { texte: QUESTION_NOUVELLE_DATE, pour: 'prepare' },
    { texte: JE_NE_SAIS_PAS_ENCORE, pour: 'prepare' },
    { texte: PRECISION_DATE_PREVUE, pour: 'prepare' },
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
    // P7/S9/T1 — « j'ai arrêté » (la frise et ses jalons ne servent qu'à cet objectif).
    { texte: dureeArretNombre(13), pour: 'arrete' },
    { texte: dureeArretLegende('2026-11-28', JOUR), pour: 'arrete' },
    { texte: TITRE_FRISE, pour: 'arrete' },
    { texte: ENTETE_FRISE, pour: 'arrete' },
    { texte: JALON_ATTEINT, pour: 'arrete' },
    { texte: JALON_EN_COURS, pour: 'arrete' },
    { texte: JALON_PROCHAIN, pour: 'arrete' },
    { texte: JALON_A_VENIR, pour: 'arrete' },
    { texte: `${euros(132)} ${NON_DEPENSES}`, pour: 'arrete' },
    { texte: INVITATION_ECONOMIES_ARRETE, pour: 'arrete' },
    { texte: CHAMP_CIGS_AVANT, pour: 'arrete' },
    // Les euros servent aussi à « je diminue » et « je prépare » (suivi activé).
    { texte: economiesParMois(110), pour: 'diminue' },
    { texte: INVITATION_ECONOMIES_DIMINUE, pour: 'diminue' },
    { texte: CHAMP_PRIX_PAQUET, pour: 'diminue' },
    { texte: CHAMP_CIGS_PAR_PAQUET, pour: 'diminue' },
    { texte: AIDE_CIGS_PAR_PAQUET, pour: 'diminue' },
    { texte: DONNER_MES_CHIFFRES, pour: 'diminue' },
    { texte: ENREGISTRER_MES_CHIFFRES, pour: 'diminue' },
    { texte: MODIFIER_MES_CHIFFRES, pour: 'diminue' },
    // P7/S9/T2 — « je diminue » (les deux chiffres servent aussi à « je prépare », suivi activé).
    { texte: PAR_JOUR_AU_DEPART, pour: 'diminue' },
    { texte: PAR_JOUR_CETTE_SEMAINE, pour: 'diminue' },
    { texte: leJour('2026-12-02', JOUR), pour: 'diminue' },
    { texte: cigarettesDeMoins(6), pour: 'diminue' },
    { texte: journeesSansTabac(4), pour: 'diminue' },
    { texte: depuisLe('2026-11-18', JOUR), pour: 'diminue' },
    { texte: DEFINITION_JOURNEE, pour: 'diminue' },
    { texte: AJOUTER_JOURNEE, pour: 'diminue' },
    { texte: QUELLE_JOURNEE, pour: 'diminue' },
    { texte: AUJOURD_HUI, pour: 'diminue' },
    { texte: HIER, pour: 'diminue' },
    { texte: UN_AUTRE_JOUR, pour: 'diminue' },
    { texte: CHIFFRES_VOTRES, pour: 'diminue' },
    { texte: TITRE_RECHERCHE, pour: 'diminue' },
    ...RECHERCHE_DIMINUE.map((texte) => ({ texte, pour: 'diminue' as const })),
    { texte: TITRE_SUBSTITUTS_EN_FUMANT, pour: 'diminue' },
    ...SUBSTITUTS_EN_FUMANT.map((texte) => ({ texte, pour: 'diminue' as const })),
    { texte: BIEN_UTILISER_MES_SUBSTITUTS, pour: 'diminue' },
    // « je prépare un arrêt »
    { texte: arretPrevuLe('2026-12-20', JOUR), pour: 'prepare' },
    { texte: dansNJours(9), pour: 'prepare' },
    { texte: dansNJours(0), pour: 'prepare' },
    { texte: CHOISIR_UNE_DATE, pour: 'prepare' },
    { texte: DEPLACER_LA_DATE, pour: 'prepare' },
    { texte: PHRASE_SOUS_DATE, pour: 'prepare' },
    { texte: DIMINUER_OU_PAS, pour: 'prepare' },
    { texte: SUIVRE_MES_CIGARETTES, pour: 'prepare' },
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

  it('exemptions : le bloc « Ce que montre la recherche », et lui seul ; les deux renvois passent sans exemption', () => {
    expect(EXEMPTEES).toEqual([...RECHERCHE_DIMINUE]);
    expect(EXEMPTEES).toHaveLength(3);
    expect(EXEMPTEES).not.toContain(RENVOI_DIMINUE);
    expect(EXEMPTEES).not.toContain(RENVOI_ARRET);
    for (const renvoi of [RENVOI_DIMINUE, RENVOI_ARRET]) {
      for (const mot of INTERDITS_DIMINUE_PREPARE) expect(normal(renvoi)).not.toContain(mot);
    }
  });
});
