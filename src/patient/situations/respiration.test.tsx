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

  it('la croix ferme sans compter', () => {
    const fermer = vi.fn();
    ouvrir({ outil: 'outil-respiration', onCloseOutil: fermer });
    recu?.onClose();
    expect(foisCompte('outil-respiration')).toBe(0);
    expect(fermer).toHaveBeenCalledTimes(1);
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
