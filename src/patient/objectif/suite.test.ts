import { describe, expect, it } from 'vitest';
import { OBJECTIF_VIDE, changerApresReprise, changerObjectif, type EtatObjectif } from './objectif';
import {
  cigarettesProposees,
  dateArretAcceptee,
  dateArretProposee,
  datePrevueAcceptee,
  datePrevueProposee,
  dateRepriseAcceptee,
  lireCigarettes,
} from './suite';

const JOUR = '2026-12-11';
const vide = (): EtatObjectif => ({ ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {} });

describe('lireCigarettes', () => {
  it('un entier de 1 à 200', () => {
    expect(lireCigarettes('15')).toBe(15);
    expect(lireCigarettes(' 1 ')).toBe(1);
    expect(lireCigarettes('200')).toBe(200);
  });

  it.each(['', '0', '201', '-3', '2.5', '2,5', 'douze', '1e2'])('« %s » refusé', (s) => {
    expect(lireCigarettes(s)).toBeUndefined();
  });
});

describe('cigarettesProposees', () => {
  it('rien de donné : champ vide ; sinon le dernier chiffre (semaine, puis départ)', () => {
    expect(cigarettesProposees(vide())).toBeUndefined();
    const d = changerObjectif(vide(), 'diminue', '2026-11-18', { cigsParJour: 15 });
    expect(cigarettesProposees(d)).toBe(15);
    const s = changerObjectif(d, 'diminue', '2026-12-02', { cigsParJour: 9 });
    expect(cigarettesProposees(s)).toBe(9);
  });
});

describe('dates acceptées', () => {
  it('date prévue : aujourd\'hui ou à venir', () => {
    expect(datePrevueAcceptee(JOUR, JOUR)).toBe(true);
    expect(datePrevueAcceptee('2026-12-21', JOUR)).toBe(true);
    expect(datePrevueAcceptee('2026-12-10', JOUR)).toBe(false);
    expect(datePrevueAcceptee('2026-02-31', JOUR)).toBe(false);
    expect(datePrevueAcceptee('', JOUR)).toBe(false);
  });

  it("date d'arrêt : aujourd'hui ou passée", () => {
    expect(dateArretAcceptee(JOUR, JOUR)).toBe(true);
    expect(dateArretAcceptee('2026-11-28', JOUR)).toBe(true);
    expect(dateArretAcceptee('2026-12-12', JOUR)).toBe(false);
    expect(dateArretAcceptee('pas une date', JOUR)).toBe(false);
  });
});

describe("« J'ai repris », « Depuis quand ? »", () => {
  it("entre la date d'arrêt et aujourd'hui, bornes comprises", () => {
    const e: EtatObjectif = { ...vide(), objectif: 'arrete', dateArret: '2026-11-28' };
    expect(dateRepriseAcceptee('2026-11-28', e, JOUR)).toBe(true);
    expect(dateRepriseAcceptee(JOUR, e, JOUR)).toBe(true);
    expect(dateRepriseAcceptee('2026-11-27', e, JOUR)).toBe(false);
    expect(dateRepriseAcceptee('2026-12-12', e, JOUR)).toBe(false);
    expect(dateRepriseAcceptee('', e, JOUR)).toBe(false);
  });
});

describe('dates proposées', () => {
  it("date prévue : celle déjà donnée si elle est à venir, sinon rien", () => {
    expect(datePrevueProposee(vide(), JOUR)).toBeUndefined();
    const p = changerObjectif(vide(), 'prepare', '2026-12-01', { datePrevue: '2026-12-21' });
    expect(datePrevueProposee(p, JOUR)).toBe('2026-12-21');
    expect(datePrevueProposee(p, '2026-12-22')).toBeUndefined();
  });

  it("« Depuis quand ? » au premier choix : aujourd'hui", () => {
    expect(dateArretProposee(vide(), null, JOUR)).toBe(JOUR);
  });

  it('depuis « je prépare » : la date prévue si elle est passée, sinon aujourd\'hui (§E)', () => {
    const passee = changerObjectif(vide(), 'prepare', '2026-11-20', { datePrevue: '2026-12-08' });
    expect(dateArretProposee(passee, 'prepare', JOUR)).toBe('2026-12-08');
    const avenir = changerObjectif(vide(), 'prepare', '2026-11-20', { datePrevue: '2026-12-21' });
    expect(dateArretProposee(avenir, 'prepare', JOUR)).toBe(JOUR);
  });

  it("aller-retour arrêté → diminue → arrêté : la date d'arrêt d'origine est reproposée", () => {
    const arrete = changerObjectif(vide(), 'arrete', '2026-11-28', { dateArret: '2026-11-28' });
    const diminue = changerObjectif(arrete, 'diminue', '2026-12-05', { cigsParJour: 4 });
    expect(diminue.dateArret).toBe('2026-11-28');
    expect(dateArretProposee(diminue, 'diminue', JOUR)).toBe('2026-11-28');
  });

  it("après « J'ai repris » : la date de l'arrêt gardé n'est plus reproposée, d'où qu'on vienne", () => {
    const arrete = changerObjectif(vide(), 'arrete', '2026-11-28', { dateArret: '2026-11-28' });
    const diminue = changerApresReprise(arrete, 'diminue', '2026-12-05', '2026-12-06', { cigsParJour: 4 });
    expect(dateArretProposee(diminue, 'diminue', JOUR)).toBe(JOUR);
    const prepare = changerApresReprise(arrete, 'prepare', '2026-12-05', '2026-12-06', { datePrevue: null });
    expect(dateArretProposee(prepare, 'prepare', JOUR)).toBe(JOUR);
    // Une nouvelle date prévue, passée depuis : c'est elle.
    const datee = changerApresReprise(arrete, 'prepare', '2026-12-05', '2026-12-06', { datePrevue: '2026-12-09' });
    expect(dateArretProposee(datee, 'prepare', JOUR)).toBe('2026-12-09');
  });

  it("corriger la date de l'arrêt en cours : toujours celle enregistrée, même égale à l'arrêt gardé", () => {
    const e: EtatObjectif = {
      ...vide(),
      objectif: 'arrete',
      dateArret: '2026-11-28',
      arretPrecedent: { debut: '2026-11-28', fin: '2026-12-05' },
    };
    expect(dateArretProposee(e, 'arrete', JOUR)).toBe('2026-11-28');
  });
});
