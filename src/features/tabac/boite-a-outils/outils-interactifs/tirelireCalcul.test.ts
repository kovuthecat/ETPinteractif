import { describe, it, expect } from 'vitest';
import {
  calculerEconomies,
  dateEnToutesLettres,
  economiesDepuis,
  jourLocal,
  joursDepuis,
  normaliserCigsParPaquet,
  parseEntree,
} from './tirelireCalcul';

describe('calculerEconomies', () => {
  it('6,5 cig/j, paquet de 20 à 12 € → 3,90 €/jour', () => {
    const e = calculerEconomies(6.5, 12, 20);
    expect(e.parJour).toBeCloseTo(3.9, 10);
    expect(e.parSemaine).toBeCloseTo(27.3, 10);
    expect(e.parMois).toBeCloseTo(117, 10);
    expect(e.parAn).toBeCloseTo(1423.5, 10);
  });

  it('10 cig/j à 12 €/20 → 6,00 €/jour', () => {
    expect(calculerEconomies(10, 12, 20).parJour).toBeCloseTo(6, 10);
  });

  it('paquet à 0 : pas de division par zéro', () => {
    expect(calculerEconomies(10, 12, 0).parJour).toBe(0);
  });
});

describe('normaliserCigsParPaquet', () => {
  it('0 est corrigé à 1 avec signalement', () => {
    expect(normaliserCigsParPaquet(0)).toEqual({ valeur: 1, corrige: true });
  });
  it('une valeur valide est conservée', () => {
    expect(normaliserCigsParPaquet(20)).toEqual({ valeur: 20, corrige: false });
  });
});

describe('parseEntree', () => {
  it('accepte la virgule comme le point', () => {
    expect(parseEntree('6,5', 0)).toBe(6.5);
    expect(parseEntree('6.5', 0)).toBe(6.5);
  });
  it('repli sur valeur invalide ou négative', () => {
    expect(parseEntree('abc', 3)).toBe(3);
    expect(parseEntree('-2', 3)).toBe(3);
  });
});

// P18/S6 (planche 9) : la somme déjà gardée depuis la date d'arrêt. `aujourdhui` est toujours injecté.
describe('economiesDepuis', () => {
  it('16 jours × 10 cigarettes/jour × paquet de 20 à 12 € → 96 €', () => {
    const e = economiesDepuis(10, 12, 20, '2026-12-02', '2026-12-18');
    expect(e).not.toBeNull();
    expect(e!.jours).toBe(16);
    expect(e!.somme).toBeCloseTo(96, 10);
  });

  it('la somme suit la date injectée : un jour de plus, 6 € de plus (pas une date figée dans le code)', () => {
    const veille = economiesDepuis(10, 12, 20, '2026-12-02', '2026-12-17')!;
    const jour = economiesDepuis(10, 12, 20, '2026-12-02', '2026-12-18')!;
    const lendemain = economiesDepuis(10, 12, 20, '2026-12-02', '2026-12-19')!;
    expect(veille.somme).toBeCloseTo(90, 10);
    expect(lendemain.somme - jour.somme).toBeCloseTo(6, 10);
    // Même date d'arrêt, autre année : le calcul compte sur le calendrier, pas sur l'horloge.
    expect(economiesDepuis(10, 12, 20, '2025-12-02', '2026-12-02')!.jours).toBe(365);
    // Les heures d'été ne décalent pas les jours (mars 2026 : 29 mars, passage à l'heure d'été).
    expect(joursDepuis('2026-03-28', '2026-03-30')).toBe(2);
  });

  it('date absente, illisible, du jour même ou à venir : pas de somme passée', () => {
    expect(economiesDepuis(10, 12, 20, undefined, '2026-12-18')).toBeNull();
    expect(economiesDepuis(10, 12, 20, 'hier', '2026-12-18')).toBeNull();
    expect(economiesDepuis(10, 12, 20, '2026-02-31', '2026-12-18')).toBeNull();
    expect(economiesDepuis(10, 12, 20, '2026-12-18', '2026-12-18')).toBeNull();
    expect(economiesDepuis(10, 12, 20, '2026-12-25', '2026-12-18')).toBeNull();
    // Un « aujourd'hui » illisible ne devine rien.
    expect(economiesDepuis(10, 12, 20, '2026-12-02', 'demain')).toBeNull();
  });
});

describe('dateEnToutesLettres et jourLocal', () => {
  it('« 2 décembre » dans l\'année en cours, l\'année ajoutée sinon', () => {
    expect(dateEnToutesLettres('2026-12-02', '2026-12-18')).toBe('2 décembre');
    expect(dateEnToutesLettres('2025-12-02', '2026-12-18')).toBe('2 décembre 2025');
    expect(dateEnToutesLettres('hier', '2026-12-18')).toBe('hier');
  });

  it('jourLocal rend le jour du téléphone au format AAAA-MM-JJ', () => {
    expect(jourLocal(new Date(2026, 11, 2, 23, 59))).toBe('2026-12-02');
    expect(jourLocal(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05');
  });
});
