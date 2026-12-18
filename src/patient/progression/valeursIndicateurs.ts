/**
 * Ce que dit chaque repère épinglable (P7/S15, `L3-tenir-ajouts.md` §N), calculé depuis les
 * règles existantes — aucun chiffre n'est inventé ici : durée, deux chiffres, journées, date,
 * économies (`objectif/regles.ts`), compteurs et niveau (`gestes.ts`, `points.ts`), victoires
 * (`victoires.ts`). Fichier sans React, partagé par l'accueil et par la liste de Mon parcours.
 *
 * Jamais de jalon, de pourcentage ni de mot de santé pour « je diminue » et « je prépare » : la
 * liste des repères proposés (`indicateursProposables`) l'empêche à la source, et chaque valeur
 * est calculée seulement pour l'objectif qui la propose.
 */
import { JALONS_ARRET } from '../../content/tabac/jalons';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import {
  economies,
  joursAvantDatePrevue,
  joursDepuisArret,
  jalonsAtteints,
  MINUTES_PAR_JOUR,
} from '../objectif/regles';
import { dateEnLettres, euros } from '../objectif/textes';
import type { EtatProgression } from './gestes';
import { progression } from './points';
import {
  derniereVictoire,
  LIBELLES_INDICATEURS,
  type ContexteVictoires,
  type IndicateurId,
} from './victoires';

export interface SourcesIndicateurs {
  objectif: EtatObjectif;
  jour: Jour;
  progression: EtatProgression;
  contexte: ContexteVictoires;
  /** Libellé du défi en cours de l'objectif courant, s'il y en a un. */
  defi?: string;
  /** Une des raisons notées par la personne, s'il y en a. */
  raison?: string;
}

export interface LigneIndicateur {
  id: IndicateurId;
  libelle: string;
  /** Ce que le repère dit ; `null` quand il n'y a encore rien à dire (chiffre absent, compteur à zéro). */
  valeur: string | null;
}

function joursEtMots(n: number): string {
  return `${n} ${n === 1 ? 'jour' : 'jours'}`;
}

/** Le prochain repère de la frise, en jours (au moins un : la frise compte en jours civils). */
function prochainRepere(joursDepuis: number): string | null {
  const minutes = joursDepuis * MINUTES_PAR_JOUR;
  const atteints = new Set(jalonsAtteints(minutes, JALONS_ARRET));
  const prochain = JALONS_ARRET.find((j) => !atteints.has(j));
  if (prochain === undefined) return null;
  const restants = Math.max(1, Math.ceil((prochain.delaiMinutes - minutes) / MINUTES_PAR_JOUR));
  return `dans ${joursEtMots(restants)}`;
}

/** La ligne d'un repère : son libellé, et ce qu'il dit pour l'objectif et les données du moment. */
export function ligneIndicateur(id: IndicateurId, s: SourcesIndicateurs): LigneIndicateur {
  const { objectif, jour, progression: gestes, contexte } = s;
  const ligne = (valeur: string | null, libelle: string = LIBELLES_INDICATEURS[id]): LigneIndicateur => ({
    id,
    libelle,
    valeur,
  });
  switch (id) {
    case 'duree-arret': {
      const n = joursDepuisArret(objectif, jour);
      if (n === undefined) return ligne(null);
      return n === 0 ? ligne("aujourd'hui", 'Mon arrêt') : ligne(joursEtMots(n));
    }
    case 'prochain-repere': {
      const n = joursDepuisArret(objectif, jour);
      return ligne(n === undefined ? null : prochainRepere(n));
    }
    case 'deux-chiffres': {
      if (objectif.depart === undefined) return ligne(null);
      const { depart, semaine } = objectif;
      return semaine === undefined
        ? ligne(String(depart.valeur), 'Au départ')
        : ligne(`${depart.valeur} · ${semaine.valeur}`);
    }
    case 'journees-sans-tabac':
      return ligne(contexte.journeesSansTabac > 0 ? String(contexte.journeesSansTabac) : null);
    case 'date-arret': {
      if (objectif.datePrevue === undefined) return ligne(null);
      const reste = joursAvantDatePrevue(objectif, jour);
      const libelle =
        reste === undefined ? LIBELLES_INDICATEURS[id] : `${LIBELLES_INDICATEURS[id]}, ${reste === 0 ? "aujourd'hui" : `dans ${joursEtMots(reste)}`}`;
      return ligne(dateEnLettres(objectif.datePrevue, jour), libelle);
    }
    case 'euros': {
      const e = economies(objectif, jour);
      if (e === undefined) return ligne(null);
      return e.mode === 'cumul'
        ? ligne(euros(e.montant))
        : ligne(`environ ${euros(e.montant)}`, 'De moins par mois qu’au départ');
    }
    case 'envies-traversees':
      return ligne(gestes.enviesTraversees > 0 ? String(gestes.enviesTraversees) : null);
    case 'defi-en-cours':
      return ligne(s.defi ?? null);
    case 'une-raison':
      return ligne(s.raison === undefined ? null : `« ${s.raison} »`);
    case 'niveau': {
      // Pas de niveau avant le premier point (P18, planche 4) : « pas encore de valeur ».
      const p = progression(gestes, contexte.journeesSansTabac);
      return ligne(p.points > 0 ? `Niveau ${p.niveau}` : null);
    }
    case 'derniere-victoire':
      return ligne(derniereVictoire(gestes, contexte)?.libelle ?? null);
  }
}

/** Les lignes de plusieurs repères, dans l'ordre reçu. */
export function valeursIndicateurs(ids: readonly IndicateurId[], s: SourcesIndicateurs): LigneIndicateur[] {
  return ids.map((id) => ligneIndicateur(id, s));
}
