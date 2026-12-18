/**
 * Les sept phrases de la racine de Mes outils (P16/S5, T2) : validées en G1 par Thibault le 2026-12-15
 * (avec une retouche : « Je suis tendu ou stressé » est devenu « Je stresse, je suis à cran »). Le test
 * les compare MOT POUR MOT à la liste ci-dessous — la corriger « pour qu'elle sonne mieux » le fait
 * échouer — et vérifie que les vingt situations de `SITUATIONS` y sont rangées, chacune une fois.
 */
import { Activity, Coffee, Hourglass, Moon, Sparkle, Users, Wind } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { SITUATIONS } from '../../content/tabac/situations';
import { LIBELLES_PATIENT, SANS_NUANCE, enVoixPatient, libellePatient, nuances } from './libellesPatient';
import { PHRASES, TITRE_RACINE_OUTILS, phraseDeSituation, sousTitrePhrase, trouverPhrase } from './phrases';

/** Les sept phrases validées, recopiées de la réponse (b) — et leurs situations, dans l'ordre de la réponse. */
const VALIDEES: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['Le manque est là', ['manque', 'irritabilite', 'nervosite', 'craving']],
  ["Je stresse, je suis à cran", ['stress', 'anxiete']],
  ["Je m'ennuie, ou j'ai un coup de mou", ['ennui', 'deprime']],
  ["C'est un moment où je fume d'habitude", ['cafe', 'repas', 'pause', 'voiture', 'telephone']],
  ["Je suis avec d'autres", ['social', 'alcool']],
  ["J'ai envie d'un plaisir ou d'un coup de fouet", ['plaisir', 'stimulation']],
  ["Je dors mal, je me concentre mal, j'ai faim", ['sommeil', 'concentration', 'fringales']],
];

describe('les sept phrases des situations', () => {
  it('sont sept, mot pour mot, dans cet ordre, avec leurs regroupements', () => {
    expect(PHRASES.map((p) => [p.phrase, [...p.situations]])).toEqual(VALIDEES.map(([phrase, ids]) => [phrase, [...ids]]));
  });

  it('chaque situation de SITUATIONS est dans une phrase, et une seule (le test parcourt SITUATIONS)', () => {
    expect(SITUATIONS).toHaveLength(20);
    for (const s of SITUATIONS) {
      const dans = PHRASES.filter((p) => p.situations.includes(s.id)).map((p) => p.phrase);
      expect(dans, s.id).toHaveLength(1);
    }
  });

  it('aucun identifiant inconnu, aucun doublon dans une phrase', () => {
    const connus = new Set(SITUATIONS.map((s) => s.id));
    const tous = PHRASES.flatMap((p) => p.situations);
    expect(tous.filter((id) => !connus.has(id))).toEqual([]);
    expect(new Set(tous).size).toBe(tous.length);
    expect(tous).toHaveLength(SITUATIONS.length);
  });

  it('chaque phrase a son icône de lucide-react, et son identifiant propre', () => {
    expect(PHRASES.map((p) => p.icone)).toEqual([Activity, Wind, Hourglass, Coffee, Users, Sparkle, Moon]);
    expect(new Set(PHRASES.map((p) => p.id)).size).toBe(7);
  });

  it('l\'ambre reste aux signes du manque : « Le manque est là » et « Je dors mal… », pas aux autres', () => {
    expect(PHRASES.filter((p) => p.ton === 'vigilance').map((p) => p.phrase)).toEqual([
      'Le manque est là',
      "Je dors mal, je me concentre mal, j'ai faim",
    ]);
    for (const p of PHRASES) expect(['vigilance', 'nav', 'confort'], p.phrase).toContain(p.ton);
  });

  it('le titre de l\'écran, hors des sept phrases validées, est posé à revalider', () => {
    expect(TITRE_RACINE_OUTILS).toBe("Qu'est-ce qui se passe ?");
  });

  it('trouverPhrase et phraseDeSituation : chaque situation mène à sa phrase ; un identifiant inconnu, à rien', () => {
    for (const p of PHRASES) {
      expect(trouverPhrase(p.id)).toBe(p);
      for (const id of p.situations) expect(phraseDeSituation(id), id).toBe(p);
    }
    expect(trouverPhrase('inconnue')).toBeUndefined();
    expect(phraseDeSituation('inconnue')).toBeUndefined();
  });
});

/**
 * Les libellés en voix patient (P18/S3, T1 ; planche 7, « dans l'app seulement ») : recopiés de la
 * planche, mot pour mot. Les tests parcourent `SITUATIONS` et les sept phrases en entier — jamais une
 * seule phrase.
 */
describe('les libellés patient des situations (P18/S3)', () => {
  const PLANCHE_7: Record<string, string> = {
    craving: "L'envie est très forte",
    irritabilite: 'Je suis irritable',
    nervosite: 'Je suis nerveux',
    ennui: "Je m'ennuie",
    deprime: "J'ai le moral en baisse",
    cafe: 'Le café',
    repas: 'Après manger',
    pause: 'La pause',
    voiture: 'En voiture',
    telephone: 'Sur mon téléphone',
    plaisir: 'Je veux me faire plaisir',
    stimulation: "J'ai besoin d'un coup de fouet",
    sommeil: 'Je dors mal',
    concentration: "J'ai du mal à me concentrer",
    fringales: "J'ai faim",
  };
  const INTERDITS = ['Anti-déprime', 'Café-clope', 'Stimulation', 'Plaisir / récompense'];

  it('chaque situation de chacune des sept phrases a un libellé patient, ou se dit déjà par sa phrase (« Manque »)', () => {
    const toutes = PHRASES.flatMap((p) => p.situations);
    expect(toutes).toHaveLength(SITUATIONS.length);
    for (const s of SITUATIONS) {
      const aUnLibelle = Object.keys(LIBELLES_PATIENT).includes(s.id);
      const sansNuance = SANS_NUANCE.includes(s.id);
      expect(aUnLibelle !== sansNuance, `${s.id} : un libellé, ou sans nuance — l'un des deux, pas les deux`).toBe(true);
    }
    expect([...SANS_NUANCE]).toEqual(['manque']);
    // La table ne cite aucun identifiant qui n'est plus une situation.
    const connus = new Set(SITUATIONS.map((s) => s.id));
    expect(Object.keys(LIBELLES_PATIENT).filter((id) => !connus.has(id))).toEqual([]);
  });

  it('les libellés de la planche 7, mot pour mot ; les quatre hors planche gardent leur nom de la consultation', () => {
    for (const [id, libelle] of Object.entries(PLANCHE_7)) expect(LIBELLES_PATIENT[id], id).toBe(libelle);
    for (const id of ['stress', 'anxiete', 'social', 'alcool']) {
      expect(LIBELLES_PATIENT[id], id).toBe(SITUATIONS.find((s) => s.id === id)!.label);
    }
    expect(Object.keys(LIBELLES_PATIENT).sort()).toEqual([...Object.keys(PLANCHE_7), 'stress', 'anxiete', 'social', 'alcool'].sort());
  });

  it('aucun libellé de l\'app ni petit texte sous une phrase ne garde un mot de soignant', () => {
    for (const s of SITUATIONS) for (const mot of INTERDITS) expect(libellePatient(s.id), s.id).not.toContain(mot);
    for (const p of PHRASES) for (const mot of INTERDITS) expect(sousTitrePhrase(p), p.id).not.toContain(mot);
  });

  it('le petit texte sous chaque phrase : ses nuances, dans l\'ordre, séparées d\'un point médian', () => {
    expect(PHRASES.map(sousTitrePhrase)).toEqual([
      "L'envie est très forte · Je suis irritable · Je suis nerveux",
      'Stress · Anxiété',
      "Je m'ennuie · J'ai le moral en baisse",
      'Le café · Après manger · La pause · En voiture · Sur mon téléphone',
      "En société · Avec l'alcool",
      "Je veux me faire plaisir · J'ai besoin d'un coup de fouet",
      "Je dors mal · J'ai du mal à me concentrer · J'ai faim",
    ]);
  });

  it('une situation sans libellé patient garde son nom ; `enVoixPatient` ne change que le nom', () => {
    expect(libellePatient('manque')).toBe('Manque');
    expect(libellePatient('inconnue')).toBe('inconnue');
    const cafe = SITUATIONS.find((s) => s.id === 'cafe')!;
    expect(enVoixPatient(cafe)).toEqual({ ...cafe, label: 'Le café' });
    // La consultation n'est pas touchée : l'objet partagé garde son nom.
    expect(cafe.label).toBe('Café-clope');
    expect(nuances(['manque', 'craving', 'nervosite'])).toEqual(['craving', 'nervosite']);
  });
});
