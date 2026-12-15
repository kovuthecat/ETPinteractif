/**
 * Les sept phrases de la racine de Mes outils (P16/S5, T2) : validées en G1 par Thibault le 2026-12-15
 * (avec une retouche : « Je suis tendu ou stressé » est devenu « Je stresse, je suis à cran »). Le test
 * les compare MOT POUR MOT à la liste ci-dessous — la corriger « pour qu'elle sonne mieux » le fait
 * échouer — et vérifie que les vingt situations de `SITUATIONS` y sont rangées, chacune une fois.
 */
import { Activity, Coffee, Hourglass, Moon, Sparkle, Users, Wind } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { SITUATIONS } from '../../content/tabac/situations';
import { PHRASES, TITRE_RACINE_OUTILS } from './phrases';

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
});
