/**
 * Respirer dans l'app patient (D24, `docs/patient/revue-outils-2026-12.md`) : la feuille plein écran
 * recouvre le pied du cadre, donc « J'ai terminé » doit lui être passé ; il compte l'outil, la croix
 * ne le compte pas. La feuille est remplacée par une doublure qui garde ses props : l'état « fin de
 * l'exercice » est interne au composant, et le rendu en chaîne ne le joue pas (l'écran est vérifié
 * au navigateur).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { RespirationGuideeProps } from '../../components/RespirationGuidee';
import { J_AI_TERMINE } from '../envie/textes';
import PatientSituations, { VOIR_GUIDE_SUBSTITUTS } from './PatientSituations';

let recu: RespirationGuideeProps | null = null;
vi.mock('../../components/RespirationGuidee', () => ({
  default: (props: RespirationGuideeProps) => {
    recu = props;
    return null;
  },
}));

const disque = new Map<string, string>();
beforeEach(() => {
  recu = null;
  disque.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => disque.get(k) ?? null,
    setItem: (k: string, v: string) => void disque.set(k, v),
    removeItem: (k: string) => void disque.delete(k),
    key: (i: number) => [...disque.keys()][i] ?? null,
    get length() {
      return disque.size;
    },
  };
});
afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

const rien = () => {};

function ouvrir(props: { outil: string; situation?: string | null; onCloseOutil?: () => void; onOuvrirGuideSubstituts?: () => void }) {
  return renderToStaticMarkup(
    createElement(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      onOuvrirGuideSubstituts: props.onOuvrirGuideSubstituts,
      situation: props.situation ?? null,
      outil: props.outil,
      onOpenSituation: rien,
      onOpenOutil: rien,
      onCloseOutil: props.onCloseOutil ?? rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
    }),
  );
}

/** Ce que la progression a gardé sur le « disque » pour un outil (0 si rien). */
function foisCompte(outilId: string): number {
  const brut = disque.get('etp.patient.progression');
  if (!brut) return 0;
  const outils = (JSON.parse(brut) as { outils?: Record<string, number> }).outils ?? {};
  return outils[outilId] ?? 0;
}

describe('Respirer dans l\'app patient (D24)', () => {
  it('la feuille reçoit « J\'ai terminé » : la sortie qui compte vit dans la feuille', () => {
    ouvrir({ outil: 'outil-respiration' });
    expect(recu).not.toBeNull();
    expect(recu?.libelleTerminer).toBe(J_AI_TERMINE);
    expect(typeof recu?.onTerminer).toBe('function');
  });

  it('« J\'ai terminé » compte l\'outil dans Mon parcours et ferme l\'outil', () => {
    const fermer = vi.fn();
    ouvrir({ outil: 'outil-respiration', onCloseOutil: fermer });
    recu?.onTerminer?.();
    expect(foisCompte('outil-respiration')).toBe(1);
    expect(fermer).toHaveBeenCalledTimes(1);
  });

  it('la feuille est ouverte dans sa forme de l\'app (P12/S15 : souffle ralenti, image fixe sous « réduire les animations »)', () => {
    ouvrir({ outil: 'outil-respiration' });
    expect(recu?.formeApp).toBe(true);
  });

  it('la croix ferme sans compter', () => {
    const fermer = vi.fn();
    ouvrir({ outil: 'outil-respiration', onCloseOutil: fermer });
    recu?.onClose();
    expect(foisCompte('outil-respiration')).toBe(0);
    expect(fermer).toHaveBeenCalledTimes(1);
  });
});

/** Lecture d'un fichier du dépôt (Vitest ne rend pas le texte brut d'une feuille CSS). */
function lireFichier(cheminRelatif: string): string {
  const fs = (
    globalThis as { process?: { getBuiltinModule?: (id: string) => unknown } }
  ).process?.getBuiltinModule?.('node:fs') as { readFileSync: (chemin: URL, encodage: 'utf8') => string };
  return fs.readFileSync(new URL(cheminRelatif, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

describe('« Respirer » et le « 4D » sous « réduire les animations » (P12/S15, planche 3)', () => {
  const css = lireFichier('./PatientSituations.module.css');

  it('Respirer : le cercle immobile, à une taille fixe, quelle que soit la phase (plus de saut)', () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*:global\(\[data-respirer='cercle'\]\) \{\s*transform: scale\(0\.8\) !important;\s*\}\s*\}/,
    );
  });

  it('4D : le cercle de « Se détendre » immobile (les mots alternent, le point de la vague avance)', () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) \{\s*\.portee \[data-vague='respiration'\] circle \{\s*animation: none;\s*\}\s*\}/,
    );
  });

  it('4D : le cercle un tiers plus grand dans l\'app (la consultation garde le sien)', () => {
    expect(css).toMatch(/\.portee \[data-vague='respiration'\] svg \{\s*width: 120px;\s*height: 120px;\s*\}/);
  });
});

describe('« Traiter le manque — les substituts » mène au guide (D39)', () => {
  it('la carte, sans outil à démarrer, porte le renvoi vers le guide des substituts', () => {
    const html = ouvrir({ outil: 'outil-substituts', onOuvrirGuideSubstituts: rien });
    expect(html).toContain(VOIR_GUIDE_SUBSTITUTS);
    expect(html).not.toContain('Démarrer</button>');
  });

  it('sans le rappel (aucun écran pour le recevoir), pas de bouton', () => {
    expect(ouvrir({ outil: 'outil-substituts' })).not.toContain(VOIR_GUIDE_SUBSTITUTS);
  });
});
