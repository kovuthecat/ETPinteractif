/**
 * Le rendu de « Regarder » (P15/S8, T2), sans navigateur (`renderToStaticMarkup`) : l'écran de choix
 * propose exactement les animations dont le drapeau est vrai — toutes les combinaisons, jamais un
 * compte ; le bouton du son dit coupé quand rien n'est retenu, allumé quand `etp.patient.son` l'est ;
 * une animation ouverte montre la barre, la phrase de sa première étape et le bouton du son. Le
 * dossier n'importe ni le moteur de consultation (`src/features`) ni les mini-jeux (`jouer`).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ANIMATIONS } from './animations';
import CadreSequence, { VueSequence, poigneePourScene, texteAffiche } from './CadreSequence';
import { creerLecteur } from './lecteurSon';
import Regarder from './Regarder';
import { CLE_SON } from './preferenceSon';
import { TEXTES } from './textes';
import type { DefAnimation, PoigneeSon, SceneProps } from './types';

const SOURCES = Object.entries(
  import.meta.glob<string>('/src/patient/regarder/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
).filter(([chemin]) => !/\.test\.tsx?$/.test(chemin));

function SceneFactice(props: SceneProps) {
  return <canvas data-scene-factice={String(props.mouvementReduit)} />;
}
function VignetteFactice() {
  return <canvas data-vignette-factice="" />;
}

/** Les cinq animations, avec la scène factice et le drapeau voulu. */
function avecDrapeaux(drapeaux: boolean[]): DefAnimation[] {
  return ANIMATIONS.map((a, i) => ({ ...a, disponible: drapeaux[i], Scene: SceneFactice, Vignette: VignetteFactice }));
}

/** Un lecteur qui ne fait rien : aucun contexte audio en test. */
const lecteurMuet = () => creerLecteur({ creerContexte: () => null, charger: () => Promise.reject(new Error('—')) });

/** Le HTML rendu, apostrophes et guillemets décodés (le rendu les échappe). */
function rendre(props: Partial<Parameters<typeof Regarder>[0]> = {}): string {
  return decoder(renderToStaticMarkup(
    <Regarder
      animation={null}
      onAnimation={() => {}}
      enEnvie={false}
      surTermine={() => {}}
      creerLecteur={lecteurMuet}
      {...props}
    />,
  ));
}

function decoder(html: string): string {
  return html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
}

const disque = new Map<string, string>();
beforeEach(() => {
  disque.clear();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => disque.get(k) ?? null,
    setItem: (k: string, v: string) => void disque.set(k, v),
    removeItem: (k: string) => void disque.delete(k),
  };
});
afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

describe('l\'écran de choix (planche 1)', () => {
  it('le titre et la durée, juste dessous', () => {
    const html = rendre({ animations: avecDrapeaux([true, true, true, true, true]) });
    expect(html).toContain(TEXTES['choix-titre']);
    expect(html).toContain(TEXTES['choix-duree']);
    expect(html.indexOf(TEXTES['choix-titre'])).toBeLessThan(html.indexOf(TEXTES['choix-duree']));
  });

  const COMBINAISONS = Array.from({ length: 32 }, (_, n) => ANIMATIONS.map((_, i) => ((n >> i) & 1) === 1));

  it.each(COMBINAISONS.map((d) => [d.map((x) => (x ? '1' : '0')).join(''), d] as const))(
    'drapeaux %s : une tuile par animation disponible, et aucune autre',
    (_nom, drapeaux) => {
      const html = rendre({ animations: avecDrapeaux(drapeaux) });
      ANIMATIONS.forEach((a, i) => {
        expect(html.includes(`data-animation="${a.id}"`), a.id).toBe(drapeaux[i]);
        expect(html.includes(TEXTES[`nom-${a.id}` as keyof typeof TEXTES]), a.id).toBe(drapeaux[i]);
      });
      expect((html.match(/<button/g) ?? []).length).toBe(drapeaux.filter(Boolean).length);
    },
  );

  it('jamais un compte d\'animations (« 1 sur 5 », « 5 animations »…)', () => {
    for (const drapeaux of COMBINAISONS) {
      const texte = rendre({ animations: avecDrapeaux(drapeaux) }).replace(/<[^>]+>/g, ' ');
      expect(texte).not.toMatch(/\d+\s*(?:sur|\/)\s*\d+|\d+\s+animations?/i);
    }
  });

  it('chaque tuile est un seul bouton : vignette, nom et ligne dedans', () => {
    const html = rendre({ animations: avecDrapeaux([true, false, false, false, false]) });
    const tuile = html.match(/<button[^>]*data-animation="vague"[^>]*>(.*?)<\/button>/)?.[1] ?? '';
    expect(tuile).toContain('data-vignette-factice');
    expect(tuile).toContain(TEXTES['nom-vague']);
    expect(tuile).toContain(TEXTES['indice-vague']);
  });

  it('les animations livrées : seules les disponibles sont proposées (les souches non)', () => {
    const html = rendre();
    for (const a of ANIMATIONS) expect(html.includes(`data-animation="${a.id}"`), a.id).toBe(a.disponible);
  });

  it('« La vague » est proposée parce que son drapeau est vrai (T3), avec sa vignette', () => {
    expect(ANIMATIONS.find((a) => a.id === 'vague')?.disponible).toBe(true);
    const html = rendre();
    expect(html).toContain('data-animation="vague"');
    expect(html).toContain('data-vignette="vague"');
    expect(html).toContain(TEXTES['nom-vague']);
  });

  it('« La vague » ouverte : sa scène, la phrase de sa première étape', () => {
    const html = rendre({ animation: 'vague' });
    expect(html).toContain('data-scene="vague"');
    expect(html).toContain('La mer se lève. Suivez le bateau des yeux.');
  });

  it('les marqueurs du câblage (T1) restent : `data-regarder="choix"`, `data-regarder-envie`', () => {
    expect(rendre({ enEnvie: true })).toContain('data-regarder-envie="true"');
    expect(rendre()).toContain('data-regarder="choix"');
  });
});

describe('une animation ouverte (planches 2 et 4)', () => {
  const tout = avecDrapeaux([true, true, true, true, true]);

  it('la scène, la barre en haut, la phrase de la première étape, le bouton du son', () => {
    const html = rendre({ animations: tout, animation: 'vague' });
    expect(html).toContain('data-regarder="sequence"');
    expect(html).toContain('data-scene-factice="false"');
    expect(html).toContain('width:0.0%');
    expect(html).toContain('La mer se lève. Suivez le bateau des yeux.');
    expect(html).toContain('data-regarder="son"');
    expect(html).not.toContain('data-regarder="choix"');
  });

  it('une animation inconnue ou non disponible : l\'écran de choix', () => {
    expect(rendre({ animations: tout, animation: 'inconnue' })).toContain('data-regarder="choix"');
    expect(rendre({ animations: avecDrapeaux([false, true, true, true, true]), animation: 'vague' })).toContain(
      'data-regarder="choix"',
    );
  });

  it('aucun bouton de pause ni « Encore » : un seul bouton, celui du son', () => {
    const html = rendre({ animations: tout, animation: 'ciel' });
    expect((html.match(/<button/g) ?? []).length).toBe(1);
  });
});

describe('le bouton du son (planche 2)', () => {
  const ouvert = { animations: avecDrapeaux([true, true, true, true, true]), animation: 'vague' };

  it('rien de retenu : coupé', () => {
    const html = rendre(ouvert);
    expect(html).toContain('aria-pressed="false"');
    expect(html).toContain(`aria-label="${TEXTES['son-nom']}"`);
    expect(html).toContain(TEXTES['son-coupe']);
    expect(html).not.toContain(TEXTES['son-allume']);
  });

  it('`etp.patient.son` à vrai : allumé', () => {
    disque.set(CLE_SON, 'true');
    const html = rendre(ouvert);
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain(TEXTES['son-allume']);
  });

  it('valeur illisible ou stockage absent : coupé', () => {
    disque.set(CLE_SON, '{');
    expect(rendre(ouvert)).toContain('aria-pressed="false"');
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(rendre(ouvert)).toContain('aria-pressed="false"');
  });
});

describe('la fin (planche 5)', () => {
  const def = avecDrapeaux([true, true, true, true, true])[0];

  it('hors envie, à la fin : `fin-titre` puis `fin-hors-suite`, d\'un seul bloc', () => {
    expect(texteAffiche(def, 200_000, 180_000, 'phrase-de-fin', false)).toBe(
      `${TEXTES['fin-titre']} ${TEXTES['fin-hors-suite']}`,
    );
    const html = renderToStaticMarkup(
      <VueSequence
        def={def}
        progression={1}
        texte={texteAffiche(def, 200_000, 180_000, 'phrase-de-fin', false)}
        sonAllume={false}
        onBasculerSon={() => {}}
        scene={{ temps: () => 0, duree: 180_000, mouvementReduit: false, hasard: () => 0, son: { note() {}, nappe() {} } }}
      />,
    );
    expect(html).toContain(`${TEXTES['fin-titre']} ${TEXTES['fin-hors-suite']}`);
    expect(html).toContain('width:100.0%');
  });

  it('avant la fin, ou pendant une envie : la phrase de l\'étape', () => {
    expect(texteAffiche(def, 60_000, 180_000, 'en-cours', false)).toBe('La vague est haute. Le bateau monte avec elle.');
    expect(texteAffiche(def, 200_000, 180_000, 'terminer', false)).toBe('La mer est calme.');
  });

  it('au montage, rien n\'est terminé : `surTermine` n\'est pas appelé au rendu', () => {
    let appels = 0;
    renderToStaticMarkup(
      <CadreSequence
        def={def}
        enEnvie
        surTermine={() => appels++}
        mouvementReduit={false}
        hasard={() => 0}
        son={{ note() {}, nappe() {} }}
        sonAllume={false}
        onBasculerSon={() => {}}
        lecteur={() => null}
        maintenant={() => 0}
      />,
    );
    expect(appels).toBe(0);
  });
});

describe('mouvement réduit (planche 6)', () => {
  it('aucune note : la poignée garde la nappe, la note est sans effet', () => {
    const appels: string[] = [];
    const son: PoigneeSon = { note: () => appels.push('note'), nappe: () => appels.push('nappe') };
    const reduite = poigneePourScene(son, true);
    reduite.note(440);
    reduite.nappe(0.5);
    expect(appels).toEqual(['nappe']);
    expect(poigneePourScene(son, false)).toBe(son);
  });
});

describe('les frontières du dossier', () => {
  it('n\'importe ni `src/features` (consultation) ni `jouer` (les mini-jeux)', () => {
    expect(SOURCES.length).toBeGreaterThan(10);
    for (const [chemin, source] of SOURCES) {
      expect(source, chemin).not.toMatch(/from ['"][^'"]*\/features\//);
      expect(source, chemin).not.toMatch(/from ['"][^'"]*\/jouer\//);
    }
  });

  it('le stockage ne passe que par `preferenceSon.ts`', () => {
    for (const [chemin, source] of SOURCES) {
      if (chemin.endsWith('/preferenceSon.ts')) continue;
      expect(source, chemin).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie|lib\/storage/);
    }
  });

  it('aucune adresse réseau : les sons viennent du site lui-même (précache)', () => {
    for (const [chemin, source] of SOURCES) expect(source, chemin).not.toMatch(/https?:\/\//);
  });
});
