import { useEffect, useRef, type RefObject } from 'react';

/**
 * La toile des scènes de « Regarder » (P15/S8) : une surface `<canvas>` où le code peint image par
 * image, comme les maquettes (beaucoup d'éléments mobiles par image). Une scène dessine dans son
 * propre repère (`largeur` × `hauteur`, celui de la maquette) ; la toile s'affiche en « couvrir »
 * (`object-fit: cover`) : elle remplit son cadre, recadrée au centre, sans déformation.
 *
 * Ce que garantit ce module :
 *  - la taille réelle de la toile suit la densité de l'écran (plafonnée à 2) ;
 *  - la boucle `requestAnimationFrame` s'arrête au démontage, et quand la page est cachée ;
 *  - un contexte de dessin absent (ou refusé) ne lève rien : la scène ne peint pas, c'est tout ;
 *  - un toucher se convertit en coordonnées de la scène (`pointDansToile`), pour les ronds et les
 *    pierres, qui l'écoutent sur leur propre toile (avec `touch-action: manipulation` sur elle seule).
 */

/** Densité retenue : celle de l'écran, entre 1 et 2. */
export function densiteBornee(densite: number | undefined): number {
  const d = typeof densite === 'number' && Number.isFinite(densite) ? densite : 1;
  return Math.min(2, Math.max(1, d));
}

/**
 * Échelle de peinture : de quoi couvrir une boîte de `largeurCss` × `hauteurCss` (px CSS) avec une
 * scène de `largeur` × `hauteur`, à la densité donnée. Boîte vide (pas encore mesurée) : échelle 1.
 */
export function echelleToile(
  largeurCss: number,
  hauteurCss: number,
  largeur: number,
  hauteur: number,
  densite: number,
): number {
  const couvrir = Math.max(largeurCss / largeur, hauteurCss / hauteur);
  return (Number.isFinite(couvrir) && couvrir > 0 ? couvrir : 1) * densiteBornee(densite);
}

/** Un rectangle d'écran, tel que le rend `getBoundingClientRect`. */
export interface Rect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Le point de la scène sous un toucher (`clientX`, `clientY`), la toile étant affichée en
 * « couvrir » dans `rect`. Pure : la même règle que l'affichage, à l'envers.
 */
export function pointDansToile(
  clientX: number,
  clientY: number,
  rect: Rect,
  largeur: number,
  hauteur: number,
): { x: number; y: number } {
  const c = Math.max(rect.width / largeur, rect.height / hauteur);
  if (!Number.isFinite(c) || c <= 0) return { x: 0, y: 0 };
  const ox = (rect.width - largeur * c) / 2;
  const oy = (rect.height - hauteur * c) / 2;
  return { x: (clientX - rect.left - ox) / c, y: (clientY - rect.top - oy) / c };
}

/** Ce que la toile lit d'un élément `<canvas>` (forme minimale, doublable en test). */
export interface ElementToile {
  width: number;
  height: number;
  clientWidth: number;
  clientHeight: number;
  getContext(type: '2d'): CanvasRenderingContext2D | null;
}

/**
 * Règle la taille réelle de la toile et rend son contexte, prêt à peindre dans le repère de la
 * scène ; `null` si le contexte est absent ou refusé (jamais d'erreur levée).
 */
export function preparerToile(
  toile: ElementToile,
  largeur: number,
  hauteur: number,
  densite: number,
): CanvasRenderingContext2D | null {
  try {
    const e = echelleToile(toile.clientWidth, toile.clientHeight, largeur, hauteur, densite);
    const w = Math.max(1, Math.round(largeur * e));
    const h = Math.max(1, Math.round(hauteur * e));
    if (toile.width !== w) toile.width = w;
    if (toile.height !== h) toile.height = h;
    const c = toile.getContext('2d');
    if (!c) return null;
    c.setTransform(w / largeur, 0, 0, h / hauteur, 0, 0);
    return c;
  } catch {
    return null;
  }
}

/** Les fonctions d'images de la fenêtre (injectables en test). */
export interface Images {
  demander: (rappel: (instant: number) => void) => number;
  annuler: (id: number) => void;
}

/**
 * Lance une boucle d'images : `peindre` à chaque image, jusqu'à l'appel de la fonction rendue.
 * Sans `requestAnimationFrame` (rendu hors navigateur), rien ne tourne.
 */
export function demarrerBoucle(peindre: (instant: number) => void, images: Images | null = imagesFenetre()): () => void {
  if (!images) return () => {};
  let actif = true;
  let id = 0;
  const image = (instant: number) => {
    if (!actif) return;
    peindre(instant);
    if (actif) id = images.demander(image);
  };
  id = images.demander(image);
  return () => {
    actif = false;
    images.annuler(id);
  };
}

function imagesFenetre(): Images | null {
  const g = globalThis as { requestAnimationFrame?: Images['demander']; cancelAnimationFrame?: Images['annuler'] };
  if (typeof g.requestAnimationFrame !== 'function' || typeof g.cancelAnimationFrame !== 'function') return null;
  return { demander: (r) => g.requestAnimationFrame!(r), annuler: (id) => g.cancelAnimationFrame!(id) };
}

/**
 * Branche une scène sur sa toile : `peindre(c)` à chaque image si `anime`, une seule fois sinon
 * (image fixe), et à chaque changement de taille. La boucle s'arrête au démontage et quand la page
 * est cachée, et reprend quand elle redevient visible.
 */
export function useToile(
  ref: RefObject<HTMLCanvasElement | null>,
  largeur: number,
  hauteur: number,
  peindre: (c: CanvasRenderingContext2D) => void,
  anime: boolean,
): void {
  const peindreRef = useRef(peindre);
  peindreRef.current = peindre;

  useEffect(() => {
    const toile = ref.current;
    if (!toile) return;
    const densite = () => (globalThis as { devicePixelRatio?: number }).devicePixelRatio ?? 1;
    const uneImage = () => {
      const c = preparerToile(toile, largeur, hauteur, densite());
      if (c) peindreRef.current(c);
    };

    let arreter: (() => void) | null = null;
    const lancer = () => {
      if (arreter) return;
      arreter = demarrerBoucle(uneImage);
    };
    const stopper = () => {
      arreter?.();
      arreter = null;
    };
    const doc = (globalThis as { document?: Document }).document;
    const visible = () => !doc || doc.visibilityState !== 'hidden';
    const surVisibilite = () => {
      if (!anime) return;
      if (visible()) lancer();
      else stopper();
    };

    uneImage();
    if (anime && visible()) lancer();
    doc?.addEventListener('visibilitychange', surVisibilite);
    const Observateur = (globalThis as { ResizeObserver?: typeof ResizeObserver }).ResizeObserver;
    const observateur = Observateur ? new Observateur(() => uneImage()) : null;
    observateur?.observe(toile);

    return () => {
      stopper();
      doc?.removeEventListener('visibilitychange', surVisibilite);
      observateur?.disconnect();
    };
  }, [ref, largeur, hauteur, anime]);
}
