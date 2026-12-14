/**
 * La toile des scènes (P15/S8, T2) : taille selon la densité, toucher converti en coordonnées de la
 * scène, contexte absent sans erreur, boucle d'images arrêtée quand on le demande. Sans navigateur :
 * des toiles et des images doublées.
 */
import { describe, expect, it } from 'vitest';
import { demarrerBoucle, densiteBornee, echelleToile, pointDansToile, preparerToile, type ElementToile } from './toile';

const W = 280;
const H = 330;

describe('densiteBornee', () => {
  it('entre 1 et 2, repli 1', () => {
    expect(densiteBornee(1)).toBe(1);
    expect(densiteBornee(1.5)).toBe(1.5);
    expect(densiteBornee(3)).toBe(2);
    expect(densiteBornee(0.5)).toBe(1);
    expect(densiteBornee(undefined)).toBe(1);
    expect(densiteBornee(Number.NaN)).toBe(1);
  });
});

describe('echelleToile : couvrir la boîte, à la densité de l\'écran', () => {
  it('même proportion que la scène : l\'échelle exacte', () => {
    expect(echelleToile(560, 660, W, H, 1)).toBe(2);
    expect(echelleToile(280, 330, W, H, 2)).toBe(2);
  });

  it('boîte plus large ou plus haute : la plus grande des deux échelles (recadrage, jamais déformé)', () => {
    expect(echelleToile(560, 330, W, H, 1)).toBe(2);
    expect(echelleToile(84, 52, W, H, 1)).toBeCloseTo(0.3);
  });

  it('boîte pas encore mesurée : échelle 1 × densité', () => {
    expect(echelleToile(0, 0, W, H, 2)).toBe(2);
  });
});

describe('pointDansToile : un toucher en coordonnées de la scène', () => {
  it('toile de la taille exacte : le point tel quel, décalé de la position de la toile', () => {
    const rect = { left: 10, top: 20, width: W, height: H };
    expect(pointDansToile(10, 20, rect, W, H)).toEqual({ x: 0, y: 0 });
    expect(pointDansToile(10 + W, 20 + H, rect, W, H)).toEqual({ x: W, y: H });
  });

  it('toile agrandie deux fois : le point ramené au repère de la scène', () => {
    const rect = { left: 0, top: 0, width: 2 * W, height: 2 * H };
    expect(pointDansToile(W, H, rect, W, H)).toEqual({ x: W / 2, y: H / 2 });
  });

  it('toile recadrée (plus large que la scène) : le centre de l\'écran est le centre de la scène', () => {
    const rect = { left: 0, top: 0, width: 400, height: 330 };
    const centre = pointDansToile(200, 165, rect, W, H);
    expect(centre.x).toBeCloseTo(W / 2);
    expect(centre.y).toBeCloseTo(H / 2);
    // Plus large : la scène est agrandie pour couvrir la largeur, son haut et son bas sont rognés.
    expect(pointDansToile(0, 165, rect, W, H).x).toBeCloseTo(0);
    expect(pointDansToile(200, 0, rect, W, H).y).toBeGreaterThan(0);
    expect(pointDansToile(200, 330, rect, W, H).y).toBeLessThan(H);
  });

  it('toile vide : (0, 0), sans erreur', () => {
    expect(pointDansToile(5, 5, { left: 0, top: 0, width: 0, height: 0 }, W, H)).toEqual({ x: 0, y: 0 });
  });
});

/** Une toile doublée ; `contexte` : ce que rend `getContext`. */
function toileDouble(contexte: () => CanvasRenderingContext2D | null, cw = 280, ch = 330): ElementToile & { transformees: number[][] } {
  return {
    width: 300,
    height: 150,
    clientWidth: cw,
    clientHeight: ch,
    transformees: [],
    getContext: contexte,
  };
}

describe('preparerToile', () => {
  it('règle la taille réelle selon la densité et peint dans le repère de la scène', () => {
    const transformees: number[][] = [];
    const ctx = { setTransform: (...a: number[]) => transformees.push(a) } as unknown as CanvasRenderingContext2D;
    const toile = toileDouble(() => ctx);
    expect(preparerToile(toile, W, H, 2)).toBe(ctx);
    expect([toile.width, toile.height]).toEqual([560, 660]);
    expect(transformees).toEqual([[2, 0, 0, 2, 0, 0]]);
  });

  it('un contexte absent ne lève rien : `null`', () => {
    expect(preparerToile(toileDouble(() => null), W, H, 1)).toBeNull();
  });

  it('un contexte refusé (erreur) ne lève rien : `null`', () => {
    const toile = toileDouble(() => {
      throw new Error('refusé');
    });
    expect(() => preparerToile(toile, W, H, 1)).not.toThrow();
    expect(preparerToile(toile, W, H, 1)).toBeNull();
  });
});

describe('demarrerBoucle', () => {
  function imagesDoublees() {
    let prochain = 1;
    const attente = new Map<number, (instant: number) => void>();
    return {
      images: {
        demander: (r: (instant: number) => void) => {
          const id = prochain++;
          attente.set(id, r);
          return id;
        },
        annuler: (id: number) => void attente.delete(id),
      },
      /** Joue une image : les rappels en attente. */
      image: (instant: number) => {
        const r = [...attente.entries()];
        attente.clear();
        for (const [, rappel] of r) rappel(instant);
      },
      enAttente: () => attente.size,
    };
  }

  it('peint à chaque image, jusqu\'à l\'arrêt ; ensuite plus rien n\'est demandé', () => {
    const d = imagesDoublees();
    const peints: number[] = [];
    const arreter = demarrerBoucle((t) => peints.push(t), d.images);
    d.image(16);
    d.image(32);
    expect(peints).toEqual([16, 32]);
    arreter();
    expect(d.enAttente()).toBe(0);
    d.image(48);
    expect(peints).toEqual([16, 32]);
  });

  it('arrêtée pendant une image : pas d\'image suivante', () => {
    const d = imagesDoublees();
    let arreter = () => {};
    const peints: number[] = [];
    arreter = demarrerBoucle((t) => {
      peints.push(t);
      arreter();
    }, d.images);
    d.image(16);
    d.image(32);
    expect(peints).toEqual([16]);
  });

  it('sans `requestAnimationFrame` (hors navigateur) : rien ne tourne, rien ne lève', () => {
    const arreter = demarrerBoucle(() => {
      throw new Error('ne doit pas peindre');
    }, null);
    expect(() => arreter()).not.toThrow();
  });
});
