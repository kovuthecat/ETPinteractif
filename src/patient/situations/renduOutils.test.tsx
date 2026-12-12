/**
 * Rendu d'un outil dans son cadre de l'app patient (P11/S9, T3 ; `docs/patient/BRIEF.md`, planches
 * 1-A et 2-A des outils) : la barre (« Retour » et le titre), le pied (« J'ai terminé » et ce qu'il
 * fait), la classe de portée ; puis le « 4D » dans sa forme de l'app, l'exercice lancé.
 * Rendu en chaîne (`renderToStaticMarkup`), sans navigateur : la structure et les classes, pas
 * l'aspect — l'écran est vérifié par S16. La consultation, elle, est gardée par
 * `renduConsultation.test.tsx`.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { OUTILS } from '../../content/tabac/outils';
import { SITUATIONS } from '../../content/tabac/situations';
import MinuteurGuide from '../../features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide';
import OutilChecklist from '../../features/tabac/boite-a-outils/outils-interactifs/OutilChecklist';
import type { OutilStore } from '../../features/tabac/boite-a-outils/outils-interactifs/types';
import { J_AI_TERMINE } from '../envie/textes';
import PatientSituations, { PIED_OUTIL, RETOUR_OUTIL, accuseOutil } from './PatientSituations';

const rien = () => {};

beforeEach(() => {
  const m = new Map<string, string>();
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
});
afterEach(() => {
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

/** Texte visible, apostrophes et espaces normalisées (le rendu échappe `'` en `&#x27;`). */
function texte(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}

function ecran(props: { situation?: string | null; outil?: string | null; envie?: boolean }): string {
  return renderToStaticMarkup(
    createElement(PatientSituations, {
      onBack: rien,
      onNavigate: rien,
      situation: props.situation ?? null,
      outil: props.outil ?? null,
      onOpenSituation: rien,
      onOpenOutil: rien,
      onCloseOutil: rien,
      onOtherSituation: rien,
      onOpenMotivations: rien,
      envie: props.envie,
      onFinEnvie: rien,
    }),
  );
}

const SITUATION = SITUATIONS.find((s) => s.id === 'envie-irrepressible') ?? SITUATIONS[0];
const PLACE_NETTE = OUTILS.find((o) => o.interactif === 'place-nette')!;
const VAGUE = OUTILS.find((o) => o.interactif === 'vague4d')!;

/** Premier élément ouvrant dont la classe contient `nom` (classes de module : `_nom_hash`). */
function classe(nom: string): RegExp {
  return new RegExp(`class="[^"]*\\b_${nom}_[0-9a-f]+\\b`);
}

describe('le cadre commun d\'un outil (planche 1-A)', () => {
  // Outil ouvert directement (sans situation) : le cadre est le même que depuis une situation.
  const html = ecran({ outil: PLACE_NETTE.id });
  const t = texte(html);

  it('l\'écran porte la classe de portée et celle du cadre', () => {
    expect(html).toMatch(/^<div class="[^"]*\b_screen_[0-9a-f]+ _portee_[0-9a-f]+ _cadreOutil_[0-9a-f]+"/);
  });

  it('en haut, une barre : « Retour », puis le titre de l\'outil en titre d\'écran', () => {
    expect(html).toMatch(classe('barreOutil'));
    const barre = html.slice(html.search(classe('barreOutil')));
    expect(barre).toMatch(new RegExp(`<button type="button" class="_retourOutil_[0-9a-f]+">.*?${RETOUR_OUTIL}</button>`));
    expect(barre).toMatch(new RegExp(`<h1 class="_titreOutil_[0-9a-f]+">${PLACE_NETTE.titre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h1>`));
  });

  it('en bas, un pied : « J\'ai terminé », et ce qu\'il fait écrit dessous', () => {
    const pied = html.slice(html.search(classe('piedOutil')));
    expect(texte(pied)).toContain(J_AI_TERMINE);
    expect(texte(pied)).toContain(PIED_OUTIL);
    expect(pied).toMatch(/<button type="button" class="btn btn--primary _termine_[0-9a-f]+"/);
  });

  it('deux sorties nommées, dans cet ordre : le retour en haut, « J\'ai terminé » en bas', () => {
    expect(t.indexOf(RETOUR_OUTIL)).toBeGreaterThanOrEqual(0);
    expect(t.indexOf(RETOUR_OUTIL)).toBeLessThan(t.indexOf(J_AI_TERMINE));
    // L'outil partagé est entre les deux.
    expect(t.indexOf(PLACE_NETTE.principe)).toBeGreaterThan(t.indexOf(RETOUR_OUTIL));
    expect(t.indexOf(PLACE_NETTE.principe)).toBeLessThan(t.indexOf(J_AI_TERMINE));
  });

  it('la sortie propre à l\'outil partagé est marquée `data-sortie-outil`, dans le cadre', () => {
    // La portée la masque (`.cadreOutil [data-sortie-outil]`, PatientSituations.module.css) : un mot
    // par effet. Le rendu en chaîne ne voit pas le CSS (vitest ne le lit pas) : l'écran, S16.
    const corps = html.slice(html.search(classe('corpsOutil')), html.search(classe('piedOutil')));
    expect(corps).toMatch(/<button type="button" class="[^"]*" data-sortie-outil="">/);
  });

  it('le même cadre pour le journal et le plan de secours (câblés à part)', () => {
    for (const cle of ['journal', 'plan-secours'] as const) {
      const outil = OUTILS.find((o) => o.interactif === cle)!;
      const h = ecran({ outil: outil.id });
      expect(h, cle).toMatch(classe('cadreOutil'));
      expect(texte(h), cle).toContain(PIED_OUTIL);
    }
  });

  it('la racine et l\'écran d\'une situation portent la classe de portée, sans le cadre d\'un outil', () => {
    for (const h of [ecran({}), ecran({ situation: SITUATION.id })]) {
      expect(h).toMatch(classe('portee'));
      expect(h).not.toMatch(classe('cadreOutil'));
      expect(texte(h)).not.toContain(PIED_OUTIL);
      // Le titre d'arrivée peut recevoir le focus (D9), sans être un contrôle.
      expect(h).toMatch(/<h1 class="[^"]*" tabindex="-1">/);
    }
  });

  it('l\'accusé dit l\'outil par son titre', () => {
    expect(accuseOutil('Faire place nette')).toBe("C'est noté : « Faire place nette » compte dans Mon parcours.");
  });
});

describe('le « 4D » dans l\'app (planche 2-A)', () => {
  const html = ecran({ situation: SITUATION.id, outil: VAGUE.id });
  const t = texte(html);

  it('dans le cadre commun, avec son titre en barre', () => {
    expect(html).toMatch(classe('cadreOutil'));
    expect(html).toContain(`>${VAGUE.titre}</h1>`);
    expect(t).toContain(J_AI_TERMINE);
  });

  it('s\'ouvre sur l\'exercice lancé : ni écran de repos, ni second départ, ni retour propre', () => {
    expect(html).toContain('data-vague="app"');
    expect(html).toContain('data-vague="exercice"');
    expect(t).toContain('Laissez passer la vague');
    expect(t).toContain('3:00');
    expect(t).toContain("L'exercice dure 3 minutes.");
    for (const absent of ['Une envie arrive ?', "J'ai une envie de fumer", 'Retour aux outils', 'Préparer ma carte']) {
      expect(t).not.toContain(absent);
    }
  });

  it('les quatre D en quatre boutons dans une grille, aucun ouvert au départ', () => {
    const grille = html.slice(html.indexOf('data-vague="grille"'));
    const boutons = grille.match(/<button type="button" data-vague="d"[^>]*aria-pressed="false"[^>]*>[^<]+<\/button>/g) ?? [];
    expect(boutons.map((b) => texte(b).trim())).toEqual(['Différer', "Détourner l'attention", 'Se détendre — respirez', "D'eau"]);
    expect(html).not.toContain('data-vague="carte-d"');
  });

  it('pendant l\'exercice : l\'indication sous les D, puis « Pause » ; la zone d\'annonce de la fin existe déjà', () => {
    expect(t).toContain("Touchez un D pour agir — il aide à tenir pendant le pic de l'envie");
    expect(t.indexOf('Touchez un D')).toBeLessThan(t.indexOf('Pause'));
    expect(html).toMatch(/<div data-vague="annonce" aria-live="polite"><\/div>/);
  });

  it('aucune durée d\'envie à l\'écran (texte validé, L4 §C)', () => {
    expect(t).not.toMatch(/3 à 5|2 à 3|redescend toujours|La vague est passée/);
  });
});

// ---------------------------------------------------------------------------------------
// P11/S11 · T1 — minuteurs et listes à cocher (planches 3-A et 4-A)
// ---------------------------------------------------------------------------------------

/** Magasin d'outil en mémoire : `saved` = ce que l'outil a déjà enregistré sous sa clé. */
function magasin(saved: Record<string, string[]> = {}): OutilStore {
  return { get: (cle) => saved[cle] ?? [], setList: () => {} };
}

function outilPar(cle: NonNullable<(typeof OUTILS)[number]['interactif']>) {
  return OUTILS.find((o) => o.interactif === cle)!;
}

function rendre(
  Composant: typeof MinuteurGuide | typeof OutilChecklist,
  outil: ReturnType<typeof outilPar>,
  formeApp: boolean,
  saved: Record<string, string[]> = {},
): string {
  return renderToStaticMarkup(
    createElement(Composant, { outil, store: magasin(saved), onClose: rien, formeApp }),
  );
}

describe('les minuteurs guidés dans l\'app (planche 3-A)', () => {
  const bouger = outilPar('bouger');
  const surfer = outilPar('surfer');

  it('Bouger s\'ouvre sur sa consigne, puis un seul bouton « Démarrer · 10:00 », le principe dessous', () => {
    const html = rendre(MinuteurGuide, bouger, true);
    const t = texte(html);
    expect(t).toContain("Marchez d'un bon pas pendant ces 10 minutes");
    expect(t).toContain('Démarrer · 10:00');
    expect(t.indexOf("Marchez d'un bon pas")).toBeLessThan(t.indexOf('Démarrer · 10:00'));
    expect(t.indexOf('Démarrer · 10:00')).toBeLessThan(t.indexOf(bouger.principe));
    // Un seul départ : pas de second « Démarrer » nu, pas de carte de repos, pas de « Durée : » à demi transparent.
    expect(html.match(/Démarrer/g)).toHaveLength(1);
    expect(t).not.toContain('Durée :');
    expect(html).toContain('data-outil="depart"');
  });

  it('Surfer part au montage : le « Commencer » de « nommer d\'abord » est son seul départ', () => {
    const html = rendre(MinuteurGuide, surfer, true);
    const t = texte(html);
    expect(t).toContain('3:00');
    expect(t).toContain('Pause');
    expect(t).not.toContain('Démarrer');
    expect(t).toContain('Je ressens une envie');
  });

  it('en cours, « Arrêter » disparaît (D23), « Pause » reste ; « Retour aux outils » porte l\'attribut qui le masque', () => {
    for (const outil of [surfer]) {
      const html = rendre(MinuteurGuide, outil, true);
      expect(texte(html)).not.toContain('Arrêter');
      expect(texte(html)).toContain('Pause');
      expect(html).toContain('data-sortie-outil=""');
    }
  });

  it('dans l\'écran de l\'app, Bouger est dans le cadre commun, sa consigne dans le corps', () => {
    const t = texte(ecran({ outil: bouger.id }));
    expect(t).toContain('Démarrer · 10:00');
    expect(t.indexOf(RETOUR_OUTIL)).toBeLessThan(t.indexOf('Démarrer · 10:00'));
    expect(t.indexOf('Démarrer · 10:00')).toBeLessThan(t.indexOf(J_AI_TERMINE));
  });

  it('la consultation garde le rendu d\'avant : « Démarrer », « Durée : », principe au-dessus, sans attribut d\'app', () => {
    const html = rendre(MinuteurGuide, bouger, false);
    expect(texte(html)).toContain('Durée : 10:00');
    expect(html).not.toContain('data-outil');
    expect(texte(html).indexOf(bouger.principe)).toBeLessThan(texte(html).indexOf('Démarrer'));
  });
});

describe('les listes à cocher dans l\'app (planche 4-A)', () => {
  const mainsBouche = outilPar('mains-bouche');
  const routine = outilPar('routine');
  const antiEnnui = outilPar('anti-ennui');
  const placeNette = outilPar('place-nette');

  it('Mains et bouche : une idée ajoutée est une case cochée « (mon idée) », juste au-dessus du champ d\'ajout', () => {
    const html = rendre(OutilChecklist, mainsBouche, true, { [mainsBouche.id]: ['Balle anti-stress', 'Cure-dent'] });
    const t = texte(html);
    expect(html).toMatch(/<input type="checkbox" checked=""[^>]*\/><span>Cure-dent <span data-liste="mienne">\(mon idée\)<\/span>/);
    expect(t.indexOf('Stylo à manipuler')).toBeLessThan(t.indexOf('Cure-dent'));
    expect(html.indexOf('data-liste="idees"')).toBeLessThan(html.indexOf('data-liste="ajout"'));
    // Plus de ligne « Retirer » sans case : l'idée se décoche pour sortir.
    expect(html).not.toContain('Retirer');
  });

  it('le champ d\'ajout et son bouton sont marqués pour passer à la ligne (D8) et tenir à 16 px (D14)', () => {
    const html = rendre(OutilChecklist, mainsBouche, true);
    expect(html).toMatch(/<form[^>]*data-liste="ajout"/);
    expect(html).toMatch(/<input[^>]*data-liste="champ"/);
  });

  it('Routine : la suggestion se lit en entier (« Idée · … »), « Reprendre cette idée », un champ vide', () => {
    const html = rendre(OutilChecklist, routine, true);
    const t = texte(html);
    expect(t).toContain('Idée · Une autre pièce / debout, ou un thé les 2-3 premières semaines');
    expect(t).toContain('Idée · Se lever de table aussitôt (dents, vaisselle, 5 min dehors)');
    expect(html.match(/Reprendre cette idée<\/button>/g)?.length).toBeGreaterThanOrEqual(2);
    // Aucune suggestion n'est écrite dans un champ : tous vides, avec leur amorce.
    const champs = (html.match(/<input type="text"[^>]*data-liste="champ"[^>]*>/g) ?? []).filter((c) =>
      c.includes('Ma substitution pour'),
    );
    expect(champs.length).toBeGreaterThanOrEqual(2);
    for (const champ of champs) {
      expect(champ).toContain('value=""');
      expect(champ).toContain('placeholder="Ce que je change…"');
    }
    expect(html).not.toMatch(/<input type="checkbox"/);
  });

  it('Routine : un rituel déjà écrit garde sa ligne, et n\'offre plus de la reprendre', () => {
    const html = rendre(OutilChecklist, routine, true, { [routine.id]: ['Café → Un thé, dans une autre pièce'] });
    expect(html).toContain('value="Un thé, dans une autre pièce"');
    const cafe = html.slice(html.indexOf('Café'), html.indexOf('Fin de repas'));
    expect(cafe).not.toContain('Reprendre cette idée</button>');
  });

  it('Anti-ennui : le compteur « n / 10 choisis » est marqué pour rester en haut (D37)', () => {
    const html = rendre(OutilChecklist, antiEnnui, true, { [antiEnnui.id]: ["Appeler quelqu'un"] });
    expect(html).toMatch(/<p[^>]*data-liste="compteur">1 \/ 10 choisis<\/p>/);
  });

  it('Place nette : les noms de famille sont marqués (14 px, D10)', () => {
    const html = rendre(OutilChecklist, placeNette, true);
    expect(html).toMatch(/data-liste="famille">Maison<\/span>/);
    expect(html).toMatch(/data-liste="famille">Voiture<\/span>/);
  });

  it('les quatre listes dans le cadre commun de l\'app', () => {
    for (const o of [mainsBouche, routine, antiEnnui, placeNette]) {
      const h = ecran({ outil: o.id });
      expect(h, o.id).toMatch(classe('cadreOutil'));
      expect(texte(h), o.id).toContain(PIED_OUTIL);
    }
  });

  it('la consultation garde le rendu d\'avant : cases du rituel, suggestion dans le champ, aucun attribut d\'app', () => {
    const html = rendre(OutilChecklist, routine, false);
    expect(html).not.toContain('data-liste');
    expect(html).toContain('value="Une autre pièce / debout, ou un thé les 2-3 premières semaines"');
  });
});
