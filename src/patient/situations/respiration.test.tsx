/**
 * Respirer dans l'app patient (P16/S7 ; avant, D24 : une feuille plein écran qui portait son propre
 * « J'ai terminé ») : dans la page (`integre`), sur le dernier rythme choisi, qu'il retient, avec la
 * bulle de chaque rythme ; sa fin rend plein le « J'ai terminé » du cadre, sans bouton à lui. Le
 * composant est remplacé par une doublure qui garde ses props : son état interne (rythme affiché, fin
 * de la séance) est vérifié par `RespirationGuidee.test.tsx`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { RespirationGuideeProps } from '../../components/RespirationGuidee';
import { CLE_RYTHME } from '../respirer/rythme';
import { BULLES_RESPIRER } from '../respirer/textes';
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

function ouvrir(props: {
  outil: string;
  situation?: string | null;
  envie?: boolean;
  onCloseOutil?: () => void;
  onOuvrirGuideSubstituts?: () => void;
}) {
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
      envie: props.envie,
      onFinEnvie: rien,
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

describe('Respirer dans l\'app patient (P16/S7)', () => {
  it('dans la page, hors envie comme pendant une envie : `integre`, et sa forme de l\'app (P12/S15)', () => {
    for (const envie of [false, true]) {
      recu = null;
      ouvrir({ outil: 'outil-respiration', envie });
      // TypeScript ne voit pas que le rendu vient de remplir `recu`.
      const props = recu as RespirationGuideeProps | null;
      expect(props, `envie=${envie}`).not.toBeNull();
      expect(props?.integre, `envie=${envie}`).toBe(true);
      expect(props?.formeApp, `envie=${envie}`).toBe(true);
      // P22/S5 : déjà en marche à l'ouverture par « Envie » ; le bouton de départ reste depuis Outils.
      expect(props?.departDirect, `envie=${envie}`).toBe(envie);
      expect(props?.reprise ?? null, `envie=${envie}`).toBeNull();
    }
  });

  it('un seul rythme (P18/S4) : le 5 s / 5 s, même si `\'478\'` avait été retenu avant', () => {
    ouvrir({ outil: 'outil-respiration' });
    expect(recu?.rythmeInitial).toBe('coherence');
    disque.set(CLE_RYTHME, JSON.stringify('478'));
    ouvrir({ outil: 'outil-respiration' });
    expect(recu?.rythmeInitial).toBe('coherence');
  });

  it('plus de bascule : l\'app ne passe pas `onRythme`, et n\'écrit rien sous la clé du rythme', () => {
    ouvrir({ outil: 'outil-respiration' });
    expect(recu?.onRythme).toBeUndefined();
    expect(disque.has(CLE_RYTHME)).toBe(false);
  });

  it('la bulle : la phrase validée de `respirer/textes.ts`, pour la cohérence seulement', () => {
    ouvrir({ outil: 'outil-respiration' });
    expect(recu?.bulles).toBe(BULLES_RESPIRER);
    expect(Object.keys(recu?.bulles ?? {})).toEqual(['coherence']);
  });

  it('l\'app ne rend aucun « 4-7-8 » : ni Respirer (le vrai composant, avec les props de l\'app), ni la parade des plans', async () => {
    disque.set(CLE_RYTHME, JSON.stringify('478'));
    const cadre = ouvrir({ outil: 'outil-respiration' });
    const { default: Vrai } = await vi.importActual<typeof import('../../components/RespirationGuidee')>(
      '../../components/RespirationGuidee',
    );
    const respirer = renderToStaticMarkup(createElement(Vrai, recu!));
    expect(respirer).toContain('Cohérence cardiaque — 5 s / 5 s');
    // Le chemin de l'envie, l'exercice déjà en marche (P22/S5).
    ouvrir({ outil: 'outil-respiration', envie: true });
    const enEnvie = renderToStaticMarkup(createElement(Vrai, recu!));
    expect(enEnvie).toContain('Inspirez…');
    for (const html of [cadre, respirer, enEnvie]) {
      expect(html).not.toContain('4-7-8');
      expect(html).not.toContain('Retenez');
    }
    // SI…ALORS dans l'app : « je respire », sans rythme nommé.
    const plans = ouvrir({ outil: 'outil-si-alors' });
    expect(plans).toContain('je respire');
    expect(plans).not.toContain('4-7-8');
  });

  it('sa fin est signalée au cadre (`onFin`) : pas de bouton de fin à lui (`onTerminer` absent)', () => {
    ouvrir({ outil: 'outil-respiration' });
    expect(typeof recu?.onFin).toBe('function');
    expect(recu?.onTerminer).toBeUndefined();
    expect(recu?.libelleTerminer).toBeUndefined();
    // Signaler la fin ne compte rien : seul « J'ai terminé » (le cadre) compte.
    recu?.onFin?.();
    expect(foisCompte('outil-respiration')).toBe(0);
  });

  it('la sortie qui ne compte pas (`onClose`) ferme sans compter', () => {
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
