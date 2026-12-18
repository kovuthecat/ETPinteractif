/**
 * Rendus de « Je dépasse mes craintes » (plan P17, S6) : l'introduction, le choix, la liste, une crainte
 * ouverte, une crainte écrite ; ce qu'une saisie écrit sur l'appareil ; ce que fait un renvoi ; et les
 * contrôles de texte (dont R9 : aucune balance décisionnelle). Rendu en chaîne (pas de navigateur) :
 * les écrans sont enveloppés d'un espion qui garde leurs props, puis rendent l'original — le geste
 * (une saisie, un toucher) est alors rejoué en appelant le rappel que l'écran a reçu.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { INTERDITS_L4 } from '../../content/tabac/dossiers/controleDossiers';
import { aplatirTextes, controlerTexte, controlerTextes } from '../../content/tabac/controleTextes';
import { lignesAide, NUMEROS_AIDE } from '../pointDuJour/etatPointDuJour';
import { effacerDonneesPatient } from '../lib/storage';
import * as contenu from './contenu';
import { CRAINTES, LIGNE_FIXE_AIDE, REPONSE_CRAINTE_LIBRE } from './contenu';
import {
  CLE_CRAINTES,
  ajouterCrainteLibre,
  basculerCrainte,
  changerLigne,
  cleLibre,
  ecrireCraintes,
  lireCraintes,
  CRAINTES_VIDES,
} from './craintes';
import JeDepasseMesCraintes, { titreRenvoi, type Etape } from './JeDepasseMesCraintes';
import * as ecrans from './ecrans';
import * as textes from './textes';

type NomEcran = 'ChoixCraintes' | 'MesCraintes' | 'CrainteOuverte' | 'EcrireCrainte';
type Props<K extends NomEcran> = Parameters<(typeof ecrans)[K]>[0];
const vus = vi.hoisted(() => ({
  choix: [] as unknown[],
  liste: [] as unknown[],
  ouverte: [] as unknown[],
  ecrire: [] as unknown[],
}));

vi.mock('./ecrans', async (importOriginal) => {
  const original = await importOriginal<typeof import('./ecrans')>();
  return {
    ...original,
    ChoixCraintes: (p: Props<'ChoixCraintes'>) => (vus.choix.push(p), original.ChoixCraintes(p)),
    MesCraintes: (p: Props<'MesCraintes'>) => (vus.liste.push(p), original.MesCraintes(p)),
    CrainteOuverte: (p: Props<'CrainteOuverte'>) => (vus.ouverte.push(p), original.CrainteOuverte(p)),
    EcrireCrainte: (p: Props<'EcrireCrainte'>) => (vus.ecrire.push(p), original.EcrireCrainte(p)),
  };
});

const dernier = <T,>(liste: unknown[]) => liste[liste.length - 1] as T;

beforeEach(() => {
  for (const liste of Object.values(vus)) liste.length = 0;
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
  effacerDonneesPatient();
  delete (globalThis as { localStorage?: unknown }).localStorage;
});

/** Le texte lu dans le HTML : sans balise, apostrophes et guillemets décodés. */
function lu(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}
/** Le HTML tel quel, apostrophes décodées (pour retrouver un attribut comme `placeholder`). */
function decode(html: string): string {
  return html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
}

function rendre(etape?: Etape, rappels: { onBack?: () => void; onOuvrirRenvoi?: (r: contenu.Renvoi) => void; onEtape?: (e: Etape) => void } = {}) {
  return renderToStaticMarkup(
    createElement(JeDepasseMesCraintes, {
      onBack: rappels.onBack ?? vi.fn(),
      onOuvrirRenvoi: rappels.onOuvrirRenvoi ?? vi.fn(),
      etape,
      onEtape: rappels.onEtape,
    }),
  );
}

describe('l\'ouverture : le texte d\'accueil, puis la liste des craintes', () => {
  it('rend le titre, les trois phrases d\'accueil et la liste des craintes, sans « Commencer » ni « Plus tard »', () => {
    const t = lu(rendre({ nom: 'choix' }));
    expect(t).toContain(textes.TITRE_MODULE);
    for (const phrase of [...textes.INTRODUCTION, textes.INTRODUCTION_DOUCE]) expect(t).toContain(phrase);
    for (const c of CRAINTES) expect(t).toContain(c.libelle);
    expect(t).not.toContain(textes.COMMENCER);
    expect(t).not.toContain(textes.PLUS_TARD);
  });

  it('sans rien de gardé, le module s\'ouvre sur l\'accueil et la liste ; avec des craintes, sur Mes craintes', () => {
    const ouverture = lu(rendre());
    expect(ouverture).toContain(textes.INTRODUCTION_DOUCE);
    expect(ouverture).toContain(CRAINTES[0].libelle);
    ecrireCraintes(basculerCrainte(CRAINTES_VIDES, 'poids'));
    const t = lu(rendre());
    expect(t).toContain(textes.TITRE_MES_CRAINTES);
    expect(t).not.toContain(textes.INTRODUCTION_DOUCE);
  });

  it('une étape \'introduction\' mémorisée est relue comme la liste des craintes', () => {
    expect(lu(rendre({ nom: 'introduction' }))).toBe(lu(rendre({ nom: 'choix' })));
  });

  it('aucun « ← Retour » : le retour est le « ‹ » de l\'app', () => {
    for (const etape of [{ nom: 'choix' }, { nom: 'liste' }, { nom: 'ecrire' }] as Etape[]) {
      const html = rendre(etape);
      expect(html).not.toContain('lucide-arrow-left');
      expect(html).toContain('lucide-chevron-left');
    }
  });

  it('sans stockage, le module s\'ouvre quand même', () => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(lu(rendre())).toContain(textes.TITRE_MODULE);
  });
});

describe('le choix', () => {
  it('rend la consigne et les huit craintes dans l’ordre, puis les trois sorties', () => {
    const t = lu(rendre({ nom: 'choix' }));
    expect(t).toContain(textes.CHOIX_CONSIGNE);
    expect(t).toContain(textes.CHOIX_SOUS_CONSIGNE);
    const positions = CRAINTES.map((c) => t.indexOf(c.libelle));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    for (const mot of [textes.ECRIRE_LA_MIENNE, textes.AUCUNE_CRAINTE, textes.PREFERE_PASSER]) expect(t).toContain(mot);
  });

  it('« Continuer » n’apparaît qu’une fois une crainte cochée', () => {
    expect(lu(rendre({ nom: 'choix' }))).not.toContain(textes.CONTINUER);
    ecrireCraintes(basculerCrainte(CRAINTES_VIDES, 'stress'));
    expect(lu(rendre({ nom: 'choix' }))).toContain(textes.CONTINUER);
  });

  it('les cases cochées sont celles qui sont gardées', () => {
    ecrireCraintes(basculerCrainte(basculerCrainte(CRAINTES_VIDES, 'stress'), 'poids'));
    rendre({ nom: 'choix' });
    const p = dernier<Props<'ChoixCraintes'>>(vus.choix);
    expect(p.craintes.filter((c) => c.cochee).map((c) => c.id)).toEqual(['stress', 'poids']);
  });

  it('cocher écrit sur l’appareil ; décocher garde la ligne', () => {
    ecrireCraintes(changerLigne(basculerCrainte(CRAINTES_VIDES, 'stress'), 'stress', 'Je marche.'));
    rendre({ nom: 'choix' });
    const p = dernier<Props<'ChoixCraintes'>>(vus.choix);
    p.onBasculer('stress');
    expect(lireCraintes().cochees).toEqual([]);
    expect(lireCraintes().lignes.stress).toBe('Je marche.');
    p.onBasculer('stress');
    expect(lireCraintes().cochees).toEqual(['stress']);
    expect(lireCraintes().lignes.stress).toBe('Je marche.');
  });
});

describe('une crainte ouverte', () => {
  it.each(CRAINTES.map((c) => [c.id, c] as const))('« %s » rend ses textes validés', (_id, c) => {
    ecrireCraintes(basculerCrainte(CRAINTES_VIDES, c.id));
    const html = rendre({ nom: 'ouverte', cle: c.id });
    const t = lu(html);
    expect(t).toContain(c.libelle);
    for (const phrase of [textes.TEMPS_SAIT, textes.TEMPS_AIDE, textes.TEMPS_JE_FERAI, textes.SOUS_JE_FERAI, c.aide]) {
      expect(t, phrase).toContain(phrase);
    }
    for (const phrase of c.sait) expect(t, phrase).toContain(phrase);
    expect(t).toContain(LIGNE_FIXE_AIDE);
    expect(decode(html)).toContain(`placeholder="${c.invite}"`);
    const titre = titreRenvoi(c.renvoi);
    expect(titre, `renvoi de ${c.id}`).toBeTruthy();
    expect(t).toContain(titre as string);
    // « Quand en parler » : seulement où le doc d'autorité le prévoit.
    if (c.quandEnParler) {
      expect(t).toContain(textes.TEMPS_EN_PARLER);
      for (const phrase of c.quandEnParler.paragraphes) expect(t, phrase).toContain(phrase);
    } else {
      expect(t).not.toContain(textes.TEMPS_EN_PARLER);
    }
    expect(t).toContain(textes.REVENIR);
    expect(t).toContain(textes.GARDER);
  });

  it('« Quand en parler » est sur le stress, « mes moments à moi » et « ne pas y arriver », et sur eux seuls', () => {
    expect(CRAINTES.filter((c) => c.quandEnParler).map((c) => c.id)).toEqual(['stress', 'moments-a-moi', 'ne-pas-y-arriver']);
  });

  it('le 3114 n’est que sur le stress (le 39 89 sur chaque crainte de la liste)', () => {
    const urgence = lignesAide()
      .filter((l) => !l.includes(NUMEROS_AIDE.tabacInfoService))
      .map((l) => l.map((s) => (typeof s === 'string' ? s : s.affichage)).join(''));
    expect(urgence.length).toBeGreaterThan(0);
    for (const c of CRAINTES) {
      ecrireCraintes(basculerCrainte(CRAINTES_VIDES, c.id));
      const t = lu(rendre({ nom: 'ouverte', cle: c.id }));
      for (const ligne of urgence) {
        if (c.id === 'stress') expect(t).toContain(ligne);
        else expect(t, c.id).not.toContain('3114');
      }
      expect(t).toContain('39 89');
    }
  });

  it('une ligne tapée est écrite à chaque saisie et retrouvée à la réouverture', () => {
    ecrireCraintes(basculerCrainte(CRAINTES_VIDES, 'stress'));
    expect(lu(rendre({ nom: 'ouverte', cle: 'stress' }))).not.toContain('Je sors marcher cinq minutes.');
    dernier<Props<'CrainteOuverte'>>(vus.ouverte).onLigne('Je sors');
    expect(lireCraintes().lignes.stress).toBe('Je sors');
    dernier<Props<'CrainteOuverte'>>(vus.ouverte).onLigne('Je sors marcher cinq minutes.');
    expect(JSON.parse(localStorage.getItem(CLE_CRAINTES) as string).lignes.stress).toBe('Je sors marcher cinq minutes.');
    // Démontage : une autre instance du module, qui relit l'appareil.
    const html = rendre({ nom: 'ouverte', cle: 'stress' });
    expect(lu(html)).toContain('Je sors marcher cinq minutes.');
    // Et la liste en montre l'aperçu sous la crainte.
    expect(lu(rendre({ nom: 'liste' }))).toContain('Je sors marcher cinq minutes.');
  });

  it('une ligne reste après avoir décoché la crainte, et revient en la recochant', () => {
    ecrireCraintes(changerLigne(basculerCrainte(CRAINTES_VIDES, 'poids'), 'poids', 'Une pomme.'));
    rendre({ nom: 'choix' });
    dernier<Props<'ChoixCraintes'>>(vus.choix).onBasculer('poids');
    expect(lu(rendre({ nom: 'liste' }))).not.toContain('Une pomme.');
    dernier<Props<'ChoixCraintes'>>(vus.choix).onBasculer('poids');
    expect(lu(rendre({ nom: 'ouverte', cle: 'poids' }))).toContain('Une pomme.');
  });

  it('le renvoi appelle onOuvrirRenvoi avec l’outil ou le dossier de la crainte', () => {
    for (const c of CRAINTES) {
      ecrireCraintes(basculerCrainte(CRAINTES_VIDES, c.id));
      const onOuvrirRenvoi = vi.fn();
      rendre({ nom: 'ouverte', cle: c.id }, { onOuvrirRenvoi });
      const p = dernier<Props<'CrainteOuverte'>>(vus.ouverte);
      expect(p.renvoiTitre, c.id).toBe(titreRenvoi(c.renvoi));
      p.onRenvoi?.();
      expect(onOuvrirRenvoi, c.id).toHaveBeenCalledTimes(1);
      expect(onOuvrirRenvoi, c.id).toHaveBeenCalledWith(c.renvoi);
      effacerDonneesPatient();
    }
    expect(CRAINTES.find((c) => c.id === 'stress')?.renvoi).toEqual({ type: 'outil', id: 'outil-bouger' });
    expect(CRAINTES.find((c) => c.id === 'poids')?.renvoi).toEqual({ type: 'dossier', id: 'prise-de-poids' });
  });

  it('un renvoi qui ne désigne plus rien n’affiche aucun bouton', () => {
    expect(titreRenvoi({ type: 'outil', id: 'outil-disparu' })).toBeUndefined();
    expect(titreRenvoi({ type: 'dossier', id: 'dossier-disparu' })).toBeUndefined();
  });
});

describe('écrire sa propre crainte', () => {
  it('le champ s’ouvre sur « J’ai peur de… », « Garder » et « Annuler »', () => {
    const html = rendre({ nom: 'ecrire' });
    const t = lu(html);
    expect(t).toContain(textes.TITRE_MA_CRAINTE);
    expect(decode(html)).toContain(`placeholder="${textes.AMORCE_CRAINTE}"`);
    expect(t).toContain(textes.GARDER);
    expect(t).toContain(textes.ANNULER);
  });

  it('« Garder » est désactivé tant que rien n’est écrit', () => {
    expect(rendre({ nom: 'ecrire' })).toMatch(/<button[^>]*disabled[^>]*>\s*Garder/);
  });

  it('une crainte écrite gardée sur l’appareil est relue dans la liste', () => {
    ecrireCraintes(ajouterCrainteLibre(CRAINTES_VIDES, "J'ai peur de ne plus savoir quoi faire de mes mains"));
    expect(lu(rendre({ nom: 'liste' }))).toContain("J'ai peur de ne plus savoir quoi faire de mes mains");
  });

  it('la crainte écrite reçoit le texte générique, sans ligne fixe ni « Quand en parler »', () => {
    const texte = "J'ai peur de ne plus savoir quoi faire de mes mains";
    ecrireCraintes(ajouterCrainteLibre(CRAINTES_VIDES, texte));
    const t = lu(rendre({ nom: 'ouverte', cle: cleLibre(texte) }));
    expect(t).toContain(texte);
    for (const phrase of [...REPONSE_CRAINTE_LIBRE.sait, REPONSE_CRAINTE_LIBRE.aide]) expect(t).toContain(phrase);
    expect(t).not.toContain(LIGNE_FIXE_AIDE);
    expect(t).not.toContain(textes.TEMPS_EN_PARLER);
    expect(t).toContain(textes.RETIRER_CRAINTE);
  });

  it('retirer une crainte écrite la retire, avec sa ligne', () => {
    const texte = 'Mes mains';
    ecrireCraintes(changerLigne(ajouterCrainteLibre(CRAINTES_VIDES, texte), cleLibre(texte), 'Une balle.'));
    rendre({ nom: 'ouverte', cle: cleLibre(texte) });
    dernier<Props<'CrainteOuverte'>>(vus.ouverte).onRetirer?.();
    expect(lireCraintes()).toEqual(CRAINTES_VIDES);
  });

  it('une clé qui ne désigne plus rien retombe sur la liste, sans erreur', () => {
    expect(lu(rendre({ nom: 'ouverte', cle: 'libre:effacée' }))).toContain(textes.TITRE_MES_CRAINTES);
  });
});

describe('chaque écran peut être passé, et les étapes se pilotent de l’extérieur', () => {
  it('le choix (premier écran) et la liste ont une sortie', () => {
    const onBack = vi.fn();
    rendre({ nom: 'choix' }, { onBack });
    const choix = dernier<Props<'ChoixCraintes'>>(vus.choix);
    choix.onSortir();
    choix.onRetour();
    expect(onBack).toHaveBeenCalledTimes(2);

    rendre({ nom: 'liste' }, { onBack });
    dernier<Props<'MesCraintes'>>(vus.liste).onRetour();
    expect(onBack).toHaveBeenCalledTimes(3);
  });

  it('les gestes demandent l’étape suivante par onEtape', () => {
    const onEtape = vi.fn();
    ecrireCraintes(basculerCrainte(CRAINTES_VIDES, 'stress'));
    rendre({ nom: 'choix' }, { onEtape });
    dernier<Props<'ChoixCraintes'>>(vus.choix).onContinuer();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'liste' });
    dernier<Props<'ChoixCraintes'>>(vus.choix).onEcrire();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'ecrire' });

    rendre({ nom: 'liste' }, { onEtape });
    const liste = dernier<Props<'MesCraintes'>>(vus.liste);
    liste.onOuvrir('stress');
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'ouverte', cle: 'stress' });
    liste.onChoisirAutres();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'choix' });

    rendre({ nom: 'ouverte', cle: 'stress' }, { onEtape });
    const ouverte = dernier<Props<'CrainteOuverte'>>(vus.ouverte);
    ouverte.onRevenir();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'liste' });
    ouverte.onGarder();
    expect(onEtape).toHaveBeenLastCalledWith({ nom: 'liste' });
  });
});

describe('contrôle des textes', () => {
  const R9 = [/m['’]apporte/i, /avantages?/i, /inconvénients?/i];

  it('`contenu` et `textes` entiers : aucune infraction aux interdits communs ni à ceux des dossiers', () => {
    expect(controlerTextes(contenu)).toEqual([]);
    expect(controlerTextes(textes)).toEqual([]);
    for (const texte of [...aplatirTextes(contenu), ...aplatirTextes(textes)]) {
      for (const { regle, motif } of INTERDITS_L4) expect(motif.test(texte), `${regle} : ${texte}`).toBe(false);
    }
  });

  it('le contrôle voit bien une infraction (le garde-fou n’est pas vide)', () => {
    expect(controlerTexte('Prenez 21 mg par jour.').length).toBeGreaterThan(0);
  });

  it('R9 : aucune chaîne de `contenu` ni de `textes` ne met en regard ce que le tabac apporte', () => {
    const toutes = [...aplatirTextes(contenu), ...aplatirTextes(textes)];
    expect(toutes.length).toBeGreaterThan(60);
    for (const texte of toutes) for (const motif of R9) expect(motif.test(texte), texte).toBe(false);
  });

  it('R9 : ni les écrans rendus (liste, choix, craintes ouvertes, crainte écrite)', () => {
    const etapes: Etape[] = [{ nom: 'introduction' }, { nom: 'choix' }, { nom: 'liste' }, { nom: 'ecrire' }];
    let c = CRAINTES_VIDES;
    for (const crainte of CRAINTES) {
      c = basculerCrainte(c, crainte.id);
      etapes.push({ nom: 'ouverte', cle: crainte.id });
    }
    c = ajouterCrainteLibre(c, 'Mes mains');
    etapes.push({ nom: 'ouverte', cle: cleLibre('Mes mains') });
    ecrireCraintes(c);
    for (const etape of etapes) {
      const t = lu(rendre(etape));
      for (const motif of R9) expect(motif.test(t), `${etape.nom} : ${motif}`).toBe(false);
    }
  });

  it('aucune promesse ni étiquette sur la personne', () => {
    const interdits = [/vous ne grossirez pas/i, /vous y arriverez/i, /cette fois sera la bonne/i, /\béchec\b/i, /\brechut/i, /\bcraqu/i];
    for (const texte of [...aplatirTextes(contenu), ...aplatirTextes(textes)]) {
      for (const motif of interdits) expect(motif.test(texte), texte).toBe(false);
    }
  });
});
