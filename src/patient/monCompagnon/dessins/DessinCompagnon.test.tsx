/**
 * Rendu statique des dessins du compagnon (P10/S2) : ce que le N1 de S3 regardera à l'écran, vérifié
 * sur le HTML produit. Aucun jsdom : `renderToStaticMarkup`, comme `progression/rendu.test.ts`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import DessinCompagnon, { type DessinCompagnonProps, type FamilleDessin } from './DessinCompagnon';

const FAMILLES: FamilleDessin[] = ['vivant', 'plante', 'abstrait'];
const VARIANTES = [1, 2] as const;
const STADES = [1, 2, 3, 4, 5] as const;
const TOUS_LES_DETAILS = [2, 3, 4, 6, 7, 8];

function base(patch: Partial<DessinCompagnonProps> = {}): DessinCompagnonProps {
  return { famille: 'vivant', variante: 1, stade: 5, couleur: null, details: [], animer: false, libelle: 'Mon compagnon', ...patch };
}
function rendre(patch: Partial<DessinCompagnonProps> = {}): string {
  return renderToStaticMarkup(createElement(DessinCompagnon, base(patch)));
}

/** Contenu des groupes `<g class="…planteTige…">` du rendu (balises appariées, groupes imbriqués compris). */
function groupesDeTige(html: string): string[] {
  const groupes: string[] = [];
  const jetons = /<g\b[^>]*>|<\/g>/g;
  let profondeur = 0;
  let debut = -1;
  let m: RegExpExecArray | null;
  while ((m = jetons.exec(html))) {
    if (m[0] === '</g>') {
      profondeur -= 1;
      if (debut >= 0 && profondeur === 0) {
        groupes.push(html.slice(debut, m.index));
        debut = -1;
      }
    } else if (debut < 0 && /class="[^"]*\S*[Tt]ige\S*"/.test(m[0])) {
      debut = m.index + m[0].length;
      profondeur = 1;
    } else if (debut >= 0) {
      profondeur += 1;
    }
  }
  return groupes;
}
function sansTige(html: string): string {
  let reste = html;
  for (const g of groupesDeTige(html)) reste = reste.replace(g, '');
  return reste;
}

const TERRE = 'M4 47Q32 43 60 47V56Q60 59 57 59H7Q4 59 4 56Z';

describe('les trente dessins', () => {
  const rendus = new Map<string, string>();
  for (const famille of FAMILLES) for (const variante of VARIANTES) for (const stade of STADES) {
    rendus.set(`${famille} ${variante} stade ${stade}`, rendre({ famille, variante, stade }));
  }

  it('rendent chacun un <svg> non vide', () => {
    expect(rendus.size).toBe(30);
    for (const [nom, html] of rendus) {
      expect(html, nom).toMatch(/^<svg\b[^>]*viewBox="0 0 64 64"/);
      // Au moins trois éléments de dessin : un <svg> vide ou un seul <g> vide ne passe pas.
      expect((html.match(/<(path|circle|ellipse|rect)\b/g) ?? []).length, nom).toBeGreaterThanOrEqual(3);
    }
  });

  it('sont tous différents les uns des autres (formes comprises, pas seulement les attributs)', () => {
    // On retire les attributs de l'enveloppe (data-*) pour comparer le seul dessin.
    const dessins = [...rendus.values()].map((h) => h.replace(/^<svg[^>]*>/, ''));
    expect(new Set(dessins).size).toBe(30);
  });

  it('portent le libellé de l\'appelant, sans en composer un', () => {
    const html = rendre({ libelle: 'Un petit être qui sourit' });
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Un petit être qui sourit"');
    expect(html).not.toMatch(/niveau/i);
  });
});

describe('les détails', () => {
  it('chaque détail 2-8 ajoute du contenu au stade 5, sur les deux compagnons de chaque famille', () => {
    for (const famille of FAMILLES) for (const variante of VARIANTES) {
      const nu = rendre({ famille, variante });
      for (const numero of TOUS_LES_DETAILS) {
        const avec = rendre({ famille, variante, details: [numero] });
        expect(avec.length, `${famille} ${variante} détail ${numero}`).toBeGreaterThan(nu.length);
        expect(avec, `${famille} ${variante} détail ${numero}`).not.toBe(nu);
      }
    }
  });

  it('deux détails différents ne se rendent pas pareil', () => {
    for (const famille of FAMILLES) {
      const rendus = TOUS_LES_DETAILS.map((n) => rendre({ famille, details: [n] }));
      expect(new Set(rendus).size).toBe(TOUS_LES_DETAILS.length);
    }
  });

  it('un numéro inconnu est ignoré, sans exception', () => {
    for (const famille of FAMILLES) {
      const nu = rendre({ famille });
      expect(rendre({ famille, details: [9] })).toBe(nu);
      expect(rendre({ famille, details: [0, -1, 1.5, 5, 1, 99, Number.NaN] })).toBe(nu);
      // Les valides restent posés quand un numéro inconnu les accompagne.
      expect(rendre({ famille, details: [9, 4] })).toBe(rendre({ famille, details: [4] }));
    }
  });

  it('une valeur abîmée ne casse pas l\'écran', () => {
    const abime = { details: undefined as unknown as number[] };
    expect(() => rendre(abime)).not.toThrow();
    expect(() => rendre({ couleur: 3 as unknown as 1 })).not.toThrow();
    expect(() => rendre({ stade: 9 as unknown as 5 })).not.toThrow();
    expect(() => rendre({ famille: 'x' as unknown as 'vivant' })).not.toThrow();
  });

  it('ne dépendent pas de l\'ordre de choix (ordre de peinture fixe : décors, puis accessoires)', () => {
    for (const famille of FAMILLES) {
      expect(rendre({ famille, details: [6, 4] })).toBe(rendre({ famille, details: [4, 6] }));
      expect(rendre({ famille, details: [8, 3, 7, 2, 4, 6] })).toBe(rendre({ famille, details: [2, 3, 4, 6, 7, 8] }));
      // Un doublon ne repeint pas le détail.
      expect(rendre({ famille, details: [4, 4] })).toBe(rendre({ famille, details: [4] }));
    }
  });

  it('le stade 5 avec les huit détails rend sans erreur pour les six compagnons', () => {
    // La lisibilité de cette superposition se juge à l'écran (N1 de S3), pas ici.
    for (const famille of FAMILLES) for (const variante of VARIANTES) {
      const html = rendre({ famille, variante, couleur: 5, details: [2, 3, 4, 6, 7, 8], animer: true });
      expect(html).toMatch(/^<svg\b/);
      expect(html.endsWith('</svg>')).toBe(true);
    }
  });
});

describe('la couleur', () => {
  it('1 et 5 changent la teinte, sans redessiner la forme', () => {
    for (const famille of FAMILLES) {
      const origine = rendre({ famille });
      const un = rendre({ famille, couleur: 1 });
      const cinq = rendre({ famille, couleur: 5 });
      expect(new Set([origine, un, cinq]).size, famille).toBe(3);
      const corps = (h: string) => h.replace(/^<svg[^>]*>/, '');
      expect(corps(un)).toBe(corps(origine));
      expect(corps(cinq)).toBe(corps(origine));
    }
  });

  it('une seule couleur s\'affiche, et une couleur hors 1/5 est ignorée', () => {
    for (const famille of FAMILLES) {
      expect(rendre({ famille, couleur: 3 as unknown as 1 })).toBe(rendre({ famille, couleur: null }));
      const classes = (h: string) => h.match(/^<svg[^>]*class="([^"]*)"/)?.[1].split(' ').length ?? 0;
      expect(classes(rendre({ famille, couleur: 5 }))).toBe(classes(rendre({ famille, couleur: null })) + 1);
    }
  });
});

describe('les mouvements', () => {
  it('animer: false ne pose aucune classe d\'animation', () => {
    for (const famille of FAMILLES) {
      expect(rendre({ famille, animer: false })).toBe(rendre({ famille, animer: false, className: undefined }));
      expect(rendre({ famille, animer: true })).not.toBe(rendre({ famille, animer: false }));
      // Le <svg> immobile porte exactement la classe de base : celle de l'appelant seule s'y ajoute.
      const classes = (h: string) => h.match(/^<svg[^>]*class="([^"]*)"/)?.[1].split(' ') ?? [];
      expect(classes(rendre({ famille, animer: true })).length).toBe(classes(rendre({ famille, animer: false })).length + 1);
    }
  });

  it('chaque famille anime avec sa propre classe', () => {
    const classes = FAMILLES.map((famille) => rendre({ famille, animer: true }).match(/^<svg[^>]*class="([^"]*)"/)?.[1]);
    expect(new Set(classes).size).toBe(3);
  });

  it('la classe de l\'appelant s\'ajoute (la taille vient de lui)', () => {
    expect(rendre({ className: 'ma-taille' })).toMatch(/class="[^"]*\bma-taille\b/);
  });

  it('plante animée : la terre et les racines sont hors du groupe de tige', () => {
    for (const variante of VARIANTES) for (const stade of STADES) {
      const html = rendre({ famille: 'plante', variante, stade, animer: true });
      const groupes = groupesDeTige(html);
      expect(groupes.length, `plante ${variante} stade ${stade}`).toBeGreaterThanOrEqual(1);
      for (const g of groupes) expect(g, `plante ${variante} stade ${stade}`).not.toContain(TERRE);
      const fixe = sansTige(html);
      expect(fixe, `plante ${variante} stade ${stade}`).toContain(TERRE);
      expect(fixe, `plante ${variante} stade ${stade}`).toContain('stroke:var(--cmp-racine)');
      // Et la tige, elle, porte bien du dessin.
      expect(groupes.join('').length).toBeGreaterThan(100);
    }
  });

  it('le ruban de la plante est dans le groupe de tige, les autres détails restent fixes', () => {
    const ruban = rendre({ famille: 'plante', variante: 2, details: [2], animer: true });
    const nu = rendre({ famille: 'plante', variante: 2, animer: true });
    expect(groupesDeTige(ruban).length).toBe(groupesDeTige(nu).length + 1);
    for (const autre of [3, 4, 6, 7, 8]) {
      const html = rendre({ famille: 'plante', variante: 2, details: [autre], animer: true });
      expect(groupesDeTige(html).length, `détail ${autre}`).toBe(groupesDeTige(nu).length);
    }
  });
});

describe('aucun fichier ni réseau', () => {
  it('ni <image>, ni href, ni xlink:href, ni URL, ni <use>, ni <style>, dans aucun rendu', () => {
    for (const famille of FAMILLES) for (const variante of VARIANTES) for (const stade of STADES) {
      const html = rendre({ famille, variante, stade, couleur: 1, details: stade === 5 ? TOUS_LES_DETAILS : [], animer: true });
      expect(html).not.toMatch(/<image\b/i);
      expect(html).not.toMatch(/\bhref\s*=/i);
      expect(html).not.toMatch(/xlink:href/i);
      expect(html).not.toMatch(/https?:|\/\/|url\(/i);
      expect(html).not.toMatch(/<use\b/i);
      expect(html).not.toMatch(/<style\b|<script\b/i);
    }
  });
});
