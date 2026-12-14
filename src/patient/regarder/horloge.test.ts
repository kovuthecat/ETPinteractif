/** L'horloge à pause de « Regarder » (P15/S8, T2) : un instant réglé à la main, jamais une horloge réelle. */
import { describe, expect, it } from 'vitest';
import { creerHorloge } from './horloge';

function horlogeReglable(depart = 1000) {
  let instant = depart;
  const horloge = creerHorloge(() => instant);
  return {
    horloge,
    avancer: (ms: number) => {
      instant += ms;
    },
  };
}

describe('creerHorloge', () => {
  it('part de zéro et compte le temps écoulé', () => {
    const { horloge, avancer } = horlogeReglable(5_000);
    expect(horloge.temps()).toBe(0);
    avancer(1500);
    expect(horloge.temps()).toBe(1500);
    expect(horloge.enPause()).toBe(false);
  });

  it('en pause, le temps ne bouge pas ; à la reprise, il repart de là', () => {
    const { horloge, avancer } = horlogeReglable();
    avancer(2000);
    horloge.pause();
    expect(horloge.enPause()).toBe(true);
    avancer(60_000);
    expect(horloge.temps()).toBe(2000);
    horloge.reprendre();
    avancer(500);
    expect(horloge.temps()).toBe(2500);
  });

  it('pause et reprise répétées ne comptent rien de plus', () => {
    const { horloge, avancer } = horlogeReglable();
    avancer(100);
    horloge.pause();
    horloge.pause();
    avancer(100);
    horloge.reprendre();
    horloge.reprendre();
    avancer(100);
    expect(horloge.temps()).toBe(200);
  });

  it('un instant qui recule ne fait pas reculer le temps', () => {
    let instant = 1000;
    const horloge = creerHorloge(() => instant);
    instant = 900;
    expect(horloge.temps()).toBe(0);
  });
});
