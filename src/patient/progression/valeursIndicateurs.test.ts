import { describe, expect, it } from 'vitest';
import { OBJECTIF_VIDE, type EtatObjectif } from '../objectif/objectif';
import { etatVide, traverserEnvie, type EtatProgression } from './gestes';
import { ligneIndicateur, valeursIndicateurs, type SourcesIndicateurs } from './valeursIndicateurs';
import { indicateursProposables, type ContexteVictoires, type IndicateurId } from './victoires';

const JOUR = '2026-12-11';

function objectif(patch: Partial<EtatObjectif>): EtatObjectif {
  return { ...OBJECTIF_VIDE, journeesSansTabac: [], silences: {}, ...patch };
}

function sources(patch: {
  objectif?: Partial<EtatObjectif>;
  progression?: EtatProgression;
  contexte?: Partial<ContexteVictoires>;
  defi?: string;
  raison?: string;
}): SourcesIndicateurs {
  const o = objectif(patch.objectif ?? {});
  return {
    objectif: o,
    jour: JOUR,
    progression: patch.progression ?? etatVide(),
    contexte: {
      objectif: o.objectif,
      suiviActive: o.suiviHebdo,
      journeesSansTabac: o.journeesSansTabac.length,
      cigarettesEnMoins: null,
      sommeVisee: null,
      ...patch.contexte,
    },
    defi: patch.defi,
    raison: patch.raison,
  };
}

describe('ligne d\'un repère (P7/S15)', () => {
  it('« j\'ai arrêté » : durée, prochain repère, euros (maquette planche 1-C : 13 jours, 122 €)', () => {
    const s = sources({
      objectif: { objectif: 'arrete', dateArret: '2026-11-28', cigsParJourAvant: 15, prixPaquet: 12.5, cigsParPaquet: 20 },
    });
    expect(ligneIndicateur('duree-arret', s)).toMatchObject({ libelle: 'Depuis mon arrêt', valeur: '13 jours' });
    expect(ligneIndicateur('prochain-repere', s).valeur).toMatch(/^dans \d+ jours?$/);
    const euros = ligneIndicateur('euros', s);
    expect(euros.libelle).toBe('Non dépensés');
    expect(euros.valeur?.replace(/\s/g, ' ')).toBe('122 €');
  });

  it('le jour de l\'arrêt : « aujourd\'hui », sans durée', () => {
    const s = sources({ objectif: { objectif: 'arrete', dateArret: JOUR } });
    expect(ligneIndicateur('duree-arret', s)).toMatchObject({ libelle: 'Mon arrêt', valeur: "aujourd'hui" });
  });

  it('« je diminue » : les deux chiffres, des euros par mois seulement s\'ils ont baissé', () => {
    const s = sources({
      objectif: {
        objectif: 'diminue',
        depart: { valeur: 15, date: '2026-12-01' },
        semaine: { valeur: 9, date: JOUR },
        prixPaquet: 12.5,
        cigsParPaquet: 20,
      },
    });
    expect(ligneIndicateur('deux-chiffres', s)).toMatchObject({ libelle: 'Au départ · cette semaine', valeur: '15 · 9' });
    expect(ligneIndicateur('euros', s).valeur).toContain('environ');
    const monte = sources({
      objectif: {
        objectif: 'diminue',
        depart: { valeur: 9, date: '2026-12-01' },
        semaine: { valeur: 12, date: JOUR },
        prixPaquet: 12.5,
        cigsParPaquet: 20,
      },
    });
    expect(ligneIndicateur('euros', monte).valeur).toBeNull();
  });

  it('« je prépare » : la date prévue et le temps qui reste', () => {
    const s = sources({ objectif: { objectif: 'prepare', datePrevue: '2026-12-20' } });
    expect(ligneIndicateur('date-arret', s)).toMatchObject({ libelle: 'Mon arrêt, dans 9 jours', valeur: '20 décembre' });
    expect(ligneIndicateur('date-arret', sources({ objectif: { objectif: 'prepare' } })).valeur).toBeNull();
  });

  it('rien à dire : valeur nulle, jamais « 0 » ni un chiffre inventé', () => {
    const s = sources({ objectif: { objectif: 'arrete', dateArret: '2026-12-01' } });
    expect(ligneIndicateur('envies-traversees', s).valeur).toBeNull();
    expect(ligneIndicateur('journees-sans-tabac', s).valeur).toBeNull();
    expect(ligneIndicateur('defi-en-cours', s).valeur).toBeNull();
    expect(ligneIndicateur('une-raison', s).valeur).toBeNull();
    expect(ligneIndicateur('derniere-victoire', s).valeur).toBeNull();
    expect(ligneIndicateur('euros', s).valeur).toBeNull();
  });

  it('compteurs, défi, raison, niveau', () => {
    let progression = etatVide();
    for (let i = 0; i < 9; i++) progression = traverserEnvie(progression, `j${i}`);
    const s = sources({ objectif: { objectif: 'arrete', dateArret: '2026-12-01' }, progression, defi: 'Un défi', raison: 'Mes enfants' });
    expect(ligneIndicateur('envies-traversees', s)).toMatchObject({ valeur: '9' });
    expect(ligneIndicateur('defi-en-cours', s).valeur).toBe('Un défi');
    expect(ligneIndicateur('une-raison', s).valeur).toBe('« Mes enfants »');
    expect(ligneIndicateur('niveau', s).valeur).toBe('Niveau 2');
    // P18/S2 : à 0 point, pas de niveau (« pas encore de valeur »).
    expect(ligneIndicateur('niveau', { ...s, progression: etatVide(), contexte: { ...s.contexte, journeesSansTabac: 0 } }).valeur).toBeNull();
  });

  it('pour « je diminue » et « je prépare », aucune ligne ne parle de jalon, de pourcentage ni de santé', () => {
    for (const o of ['diminue', 'prepare'] as const) {
      const s = sources({
        objectif: {
          objectif: o,
          suiviHebdo: true,
          depart: { valeur: 15, date: '2026-12-01' },
          semaine: { valeur: 9, date: JOUR },
          datePrevue: '2026-12-20',
          journeesSansTabac: ['2026-12-05'],
          prixPaquet: 12.5,
          cigsParPaquet: 20,
        },
        defi: 'Un défi',
        raison: 'Mes enfants',
      });
      const proposes: IndicateurId[] = indicateursProposables(o, true, true);
      const texte = valeursIndicateurs(proposes, s)
        .map((l) => `${l.libelle} ${l.valeur ?? ''}`)
        .join(' ')
        .toLowerCase();
      for (const interdit of ['%', 'prochain repère', 'depuis mon arrêt', 'santé', 'risque', 'poumon', 'cœur']) {
        expect(texte).not.toContain(interdit);
      }
    }
  });
});
