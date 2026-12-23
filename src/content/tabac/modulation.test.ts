import { describe, it, expect } from 'vitest';
import * as modulation from './modulation';
import {
  PHRASE_DECOUPE,
  SECTIONS_PROTOCOLE,
  SIGNES_MANQUE,
  SIGNES_EXCES,
  SITUATIONS_RENVOI,
  MEDICAMENTS_A_SIGNALER,
  SIGNES_URGENCE,
  IDEES_FAUSSES,
} from './modulation';
import { aplatirTextes, controlerTexte, controlerTextes } from './controleTextes';
import { OUTILS } from './outils';

/** Tout ce que le fichier exporte, sections et listes comprises : rien n'échappe au contrôle. */
const TOUT_EXPORTE = Object.values(modulation);

describe('modulation : structure', () => {
  it('six sections, identifiants figés, dans l’ordre', () => {
    expect(SECTIONS_PROTOCOLE.map((s) => s.id)).toEqual([
      'associer',
      'observer',
      'ajuster',
      'dans-le-temps',
      'limites',
      'idees-fausses',
    ]);
  });

  it('chaque section a un titre, une accroche et un corps non vides', () => {
    for (const s of SECTIONS_PROTOCOLE) {
      expect(s.titre.trim(), s.id).not.toBe('');
      expect(s.accroche.trim(), s.id).not.toBe('');
      expect(s.corps.length, s.id).toBeGreaterThan(0);
    }
  });

  it('aucun texte vide, nulle part', () => {
    const textes = aplatirTextes(TOUT_EXPORTE);
    expect(textes.length).toBeGreaterThan(50);
    for (const t of textes) expect(t.trim(), `texte vide`).not.toBe('');
  });

  it('les blocs sont de types connus et bien formés', () => {
    for (const s of SECTIONS_PROTOCOLE) {
      for (const bloc of s.corps) {
        if (bloc.type === 'paragraphe') expect(bloc.texte.trim()).not.toBe('');
        else if (bloc.type === 'liste') expect(bloc.items.length).toBeGreaterThan(0);
        else if (bloc.type === 'renvoi-outil') {
          expect(OUTILS.map((o) => o.id), `${s.id} : renvoi`).toContain(bloc.outilId);
        } else throw new Error(`type de bloc inconnu dans ${s.id}`);
      }
    }
  });

  it('« dans-le-temps » renvoie à l’outil du faux pas', () => {
    const renvois = SECTIONS_PROTOCOLE.find((s) => s.id === 'dans-le-temps')!.corps.filter(
      (b) => b.type === 'renvoi-outil',
    );
    expect(renvois).toEqual([expect.objectContaining({ outilId: 'outil-faux-pas' })]);
  });
});

describe('modulation : listes de signes (HAS 2014, p. 22)', () => {
  const normalise = (items: string[]) => items.map((i) => i.toLowerCase());

  it('libellés patient', () => {
    expect(SIGNES_MANQUE.titre).toBe("Signes d'un manque de nicotine");
    expect(SIGNES_EXCES.titre).toBe("Signes d'un excès de nicotine");
  });

  it('listes de la HAS, dans leur ordre ; trois termes en mots de tous les jours (décision du 2026-12-23, point 11)', () => {
    expect(SIGNES_MANQUE.items).toEqual([
      'troubles de l’humeur',
      'insomnie',
      'irritabilité',
      'frustration',
      'colère',
      'anxiété',
      'difficultés de concentration',
      'augmentation de l’appétit',
      'nervosité, agitation',
      'persistance des pulsions à fumer, voire prise persistante de cigarettes',
    ]);
    expect(SIGNES_EXCES.items).toEqual([
      'palpitations',
      'maux de tête',
      'bouche « pâteuse »',
      'diarrhée',
      'nausées',
      'impression de malaise, tête qui tourne',
      'insomnie',
    ]);
  });

  it('l’insomnie figure dans les deux listes', () => {
    expect(normalise(SIGNES_MANQUE.items)).toContain('insomnie');
    expect(normalise(SIGNES_EXCES.items)).toContain('insomnie');
  });

  it('la section « observer » affiche les deux listes et dit que l’insomnie est des deux côtés', () => {
    const observer = SECTIONS_PROTOCOLE.find((s) => s.id === 'observer')!;
    const listes = observer.corps.filter((b) => b.type === 'liste');
    expect(listes.map((l) => (l.type === 'liste' ? l.items : []))).toEqual([
      SIGNES_MANQUE.items,
      SIGNES_EXCES.items,
    ]);
    const texte = aplatirTextes(observer).join(' ').toLowerCase();
    expect(texte).toContain('insomnie');
    expect(texte).toContain('un signe seul ne prouve rien');
  });
});

describe('modulation : textes validés le 2026-12-22 (« Textes » 13) et le 2026-12-23 (points 2 et 4)', () => {
  const section = (id: string) => SECTIONS_PROTOCOLE.find((s) => s.id === id)!;

  it('« observer » : avoir trop de nicotine est rare, sans dire « sans danger »', () => {
    const observer = section('observer');
    const attendu =
      'Manquer de nicotine est fréquent. En avoir trop est rare. Les signes sont désagréables et passent en revenant à l’étape précédente. Les signes qui demandent un avis rapide sont dans « Les limites ».';
    expect(observer.corps[0]).toEqual({ type: 'paragraphe', texte: attendu });
    expect(controlerTexte(attendu)).toEqual([]);
    // Cette section seulement : « sans danger » reste employé ailleurs, à raison.
    expect(aplatirTextes(observer).join(' ')).not.toMatch(/sans danger/i);
  });

  it('« observer » renvoie à une section qui porte bien ce titre, et les signes à montrer vite y sont', () => {
    const limites = section('limites');
    expect(limites.titre).toBe('Les limites');
    expect(aplatirTextes(limites)).toContain(SIGNES_URGENCE.rapidement.titre);
  });

  it('« ajuster » : la découpe, juste après les règles qui parlent de quarts', () => {
    expect(PHRASE_DECOUPE).toBe(
      'Les notices ne prévoient pas de couper les patchs. Des experts réunis par la HAS l’admettent pour ajuster la dose (2014). Certains patchs ne se coupent pas : demandez à votre pharmacien.',
    );
    const { corps } = section('ajuster');
    expect(corps[0].type).toBe('liste');
    expect(corps[1]).toEqual({ type: 'paragraphe', texte: PHRASE_DECOUPE });
    expect(controlerTexte(PHRASE_DECOUPE)).toEqual([]);
    // Un accord d'experts, pas une recommandation.
    expect(aplatirTextes(TOUT_EXPORTE).join(' ')).not.toMatch(/HAS (?:le |la |les )?recommand/i);
  });

  it('« Les limites » : les idées suicidaires mènent au 3114, juste avant « Appelez le 15 ou le 112 »', () => {
    const attendu = 'Idées suicidaires : appelez le 3114, gratuit, jour et nuit. En danger immédiat : le 15 ou le 112.';
    const { corps } = section('limites');
    const rang = corps.findIndex((b) => b.type === 'paragraphe' && b.texte === attendu);
    expect(rang).toBeGreaterThan(-1);
    expect(corps[rang + 1]).toMatchObject({ type: 'liste', titre: SIGNES_URGENCE.urgence.titre });
    expect(controlerTexte(attendu)).toEqual([]);
    // Nulle part ailleurs, et surtout pas sous « Voyez rapidement ».
    expect(aplatirTextes(corps.filter((_, i) => i !== rang)).join(' ')).not.toMatch(/suicid/i);
    expect(SIGNES_URGENCE.rapidement.items).toContain('humeur très basse');
  });
});

describe('modulation : autres exports', () => {
  it('médicaments : liste tirée des RCP, sans la warfarine', () => {
    expect(MEDICAMENTS_A_SIGNALER.liste.map((m) => m.nom)).toEqual([
      'théophylline',
      'clozapine',
      'olanzapine',
      'insuline',
      'méthadone',
      'ropinirole',
    ]);
    const limites = aplatirTextes(SECTIONS_PROTOCOLE.find((s) => s.id === 'limites'));
    expect(limites).toContain('méthadone (traitement de substitution aux opiacés)');
    expect(limites).toContain('ropinirole (maladie de Parkinson)');
  });

  it('l’accroche des idées fausses annonce le bon nombre', () => {
    const mots = ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit'];
    const section = SECTIONS_PROTOCOLE.find((s) => s.id === 'idees-fausses')!;
    expect(section.accroche.startsWith(`${mots[IDEES_FAUSSES.length]} idées`)).toBe(true);
  });

  it('situations de renvoi, signes d’urgence et idées fausses sont renseignés', () => {
    expect(SITUATIONS_RENVOI.length).toBe(6);
    expect(SIGNES_URGENCE.urgence.items.length).toBeGreaterThan(0);
    expect(SIGNES_URGENCE.rapidement.items.length).toBeGreaterThan(0);
    expect(SIGNES_URGENCE.enfant.texte).toMatch(/enfant/);
    expect(IDEES_FAUSSES.length).toBeGreaterThanOrEqual(3);
  });

  it('« On devient dépendant aux substituts » : le fait validé en G1 de L4 (n° 7), sans le cycle ni la dépendance « apaisée »', () => {
    const idee = IDEES_FAUSSES.find((i) => i.idee === 'On devient dépendant aux substituts.');
    expect(idee).toBeDefined();
    // Le texte validé, mot pour mot (doc d'autorité de L4, §B ; apostrophes typographiques du fichier).
    expect(idee!.fait.replace(/’/g, "'")).toBe(
      "Cela arrive rarement, et c'est beaucoup moins risqué que de reprendre la cigarette. Même utilisés longtemps, les substituts n'ont pas montré de danger : ils sont moins nocifs que de continuer à fumer. Ils libèrent la nicotine lentement, sans les à-coups de la cigarette, ce qui explique qu'ils accrochent beaucoup moins.",
    );
    // Ce que la collecte n'a pas soutenu ne revient pas (même correction que le dossier « Nicotine et fumée »).
    expect(idee!.fait).not.toMatch(/apais|casse ce cycle|forme continue|forme ponctuelle/i);
  });

  it('la section « ajuster » ne contient ni dose, ni plafond', () => {
    const ajuster = aplatirTextes(SECTIONS_PROTOCOLE.find((s) => s.id === 'ajuster')).join(' ');
    expect(ajuster).toMatch(/quart/);
    expect(ajuster).toMatch(/voyez votre soignant/);
    expect(ajuster).not.toMatch(/\d\s*mg|plafond|au-delà/i);
  });
});

describe('modulation : interdits sur tous les textes exportés', () => {
  it('aucun texte n’enfreint une règle (dose, %, marque, observation, seuil, warfarine…)', () => {
    expect(controlerTextes(TOUT_EXPORTE)).toEqual([]);
  });

  it('le contrôle rougit sur chaque famille d’interdit', () => {
    const fautifs = [
      'un patch de 21 mg',
      '21mg par jour',
      'au-delà d’un patch entier',
      'le plafond est atteint',
      'efficace chez 30 % des personnes',
      'RR 1,25',
      'Nicorette',
      'NIQUITIN',
      'Nicopatch',
      'Nicopass',
      'Nicotinell',
      'vos envies montrent un manque',
      'votre dose est trop forte',
      'votre patch ne suffit pas',
      'votre traitement est insuffisant',
      'la quantité dont vous avez besoin',
      'plus de 20 cig/j',
      'fumer 20 cigarettes par jour',
      'avec la warfarine',
      'prenez un patch et une gomme',
      'ce traitement supprime l’envie de fumer',
      'cette application vous aide à arrêter',
    ];
    for (const texte of fautifs) {
      expect(controlerTexte(texte), texte).not.toEqual([]);
    }
  });

  it('le contrôle laisse passer des formulations générales', () => {
    const corrects = [
      'Quand l’envie persiste, augmentez d’un quart ou d’un demi-patch.',
      'En cas de doute, voyez votre soignant.',
      'Parlez-en à votre pharmacien ou à votre médecin.',
      'persistance des pulsions à fumer, voire prise persistante de cigarettes',
    ];
    for (const texte of corrects) expect(controlerTexte(texte), texte).toEqual([]);
  });

  it('textes réécrits pour tous (L3-tenir.md §H, G1 n° 1 et 6) : présents et conformes', () => {
    const textes = aplatirTextes(TOUT_EXPORTE);
    const reecrits = [
      'Si l’envie de fumer persiste, ou si vous fumez plus que vous ne le souhaitez, sans signe d’excès : augmentez d’un quart ou d’un demi-patch. Le plus souvent, cela traduit un manque.',
      'Une cigarette fumée sous substituts n’est pas une raison de les retirer : on les garde et on continue.',
      'Reprendre après une rechute fait partie du parcours, et c’est un apprentissage : on a appris à utiliser des outils, ce qui était difficile, ce qui a fait reprendre. On en tire des leçons et on s’adapte pour la suite.',
    ];
    for (const texte of reecrits) {
      expect(textes, texte).toContain(texte);
      expect(controlerTexte(texte), texte).toEqual([]);
    }
  });

  it('consigne des médicaments : avant d’arrêter, et aussi pour qui fume nettement moins (décision du 2026-12-23, point 6)', () => {
    const consigne =
      'Prévenez votre médecin ou votre pharmacien avant d’arrêter, ou si vous fumez nettement moins. Ne modifiez rien vous-même. Cette liste n’est pas complète : dites-lui tout ce que vous prenez, surtout un traitement psychiatrique.';
    expect(MEDICAMENTS_A_SIGNALER.consigne).toBe(consigne);
    expect(controlerTexte(consigne)).toEqual([]);
  });

  it('anti-raccourci : une dose glissée dans une liste ou un corps de section est vue', () => {
    const avecDoseDansListe = {
      ...SIGNES_EXCES,
      items: [...SIGNES_EXCES.items, 'un patch de 21 mg'],
    };
    expect(controlerTextes(avecDoseDansListe)).toHaveLength(1);

    const sections = structuredClone(SECTIONS_PROTOCOLE);
    const ajuster = sections.find((s) => s.id === 'ajuster')!;
    const liste = ajuster.corps.find((b) => b.type === 'liste');
    if (liste?.type !== 'liste') throw new Error('liste attendue');
    liste.items.push('Commencez à 21 mg.');
    expect(controlerTextes(sections)).toHaveLength(1);
  });
});
