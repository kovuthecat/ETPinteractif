import {
  DEFAULT_TITRATION_DOSE,
  type TitrationDose,
  type TitrationPatchProps,
} from '../../components/TitrationPatch';
import { SECTIONS_PROTOCOLE } from '../../content/tabac/modulation';

/**
 * Réglages de `TitrationPatch` pour l'écran « Ajuster mon patch » (P4/S3).
 *
 * Aucun texte médical ici : l'alerte reprend telle quelle la règle de `modulation.ts` sur les signes
 * d'excès ; le reste est de l'habillage (libellés de cases et de boutons). Module à part pour que
 * l'écran (`Protocole.tsx`) et le test de contrôle des interdits lisent exactement les mêmes props.
 *
 * Le composant reste non contrôlé : pas de `value` — le réglage du patch n'est ni enregistré ni lu
 * ailleurs (l'app ne connaît pas le traitement de la personne). L'écran écoute `onChange` pour une
 * seule chose : compter les hausses de suite, en mémoire, le temps qu'il est ouvert (P22/S2).
 */

/** La règle « signes d'excès → revenir à l'étape précédente », telle qu'écrite dans `modulation.ts`. */
function regleExces(): string {
  const ajuster = SECTIONS_PROTOCOLE.find((s) => s.id === 'ajuster');
  for (const bloc of ajuster?.corps ?? []) {
    if (bloc.type !== 'liste') continue;
    const regle = bloc.items.find((i) => i.startsWith('Si des signes d’excès'));
    if (regle) return regle;
  }
  return '';
}

// à revalider (Thibault) : libellés d'habillage de l'écran « Ajuster mon patch »
export const PROPS_TITRATION_PATIENT = {
  variant: 'patient',
  pasDemi: true,
  afficherChiffres: false,
  labels: {
    doseJourTitre: 'Le jour',
    doseNuitTitre: 'La nuit',
    // Rien d'autre que les règles de la section : pas d'aide chiffrée, pas de message d'encouragement.
    aide: '',
    message: '',
    envie: 'L’envie de fumer persiste',
    exces: 'Des signes d’excès',
    jourNuit: 'Régler la nuit à part',
    alerte: regleExces(),
    plusQuart: '+ ¼',
    moinsQuart: '− ¼',
    plusQuartNuit: '+ ¼',
    plusDemi: '+ ½',
    moinsDemi: '− ½',
    legendeJour: '',
    legendeNuit: '',
  },
} satisfies TitrationPatchProps;

/** Phrase affichée sous le composant, avec la précaution pour les enfants (arbitrages 2 et 15). */
// à revalider (Thibault)
export const PHRASE_DOUTE = 'En cas de doute, voyez votre soignant.';

// ---------------------------------------------------------------------------
// Le rappel après trois hausses de suite (`docs/decisions/2026-12-22-app-patient-corrections-audit.md`,
// « Textes » 11). Il n'interdit rien : les boutons restent actifs.
// ---------------------------------------------------------------------------

// validé (Thibault, 2026-12-22)
export const PHRASE_RAPPEL_SOIGNANT =
  'Vous pouvez en parler à un soignant si vous avez besoin d’aide pour ajuster.';

export const HAUSSES_AVANT_RAPPEL = 3;

export type Geste = 'hausse' | 'baisse';

/** Vrai si les gestes finissent par au moins trois hausses de suite : une baisse remet à zéro. */
export function rappelAtteint(gestes: readonly Geste[]): boolean {
  return gestes.length - 1 - gestes.lastIndexOf('baisse') >= HAUSSES_AVANT_RAPPEL;
}

/**
 * Le geste qui mène d'un réglage au suivant, de jour comme de nuit ; un quart ou un demi, c'est un
 * geste. `null` : ni hausse ni baisse (la bascule jour / nuit).
 */
export function gesteEntre(avant: TitrationDose, apres: TitrationDose): Geste | null {
  const ecart = apres.quartsJour - avant.quartsJour + (apres.quartsNuit - avant.quartsNuit);
  if (ecart === 0) return null;
  return ecart > 0 ? 'hausse' : 'baisse';
}

/** Ce que l'écran retient tant qu'il est ouvert : le dernier réglage vu et les gestes faits. */
export interface SuiviGestes {
  dose: TitrationDose;
  gestes: readonly Geste[];
}

/** Départ : le réglage d'arrivée de `TitrationPatch`, aucun geste. */
export const SUIVI_VIDE: SuiviGestes = { dose: DEFAULT_TITRATION_DOSE, gestes: [] };

export function suivreGeste(suivi: SuiviGestes, dose: TitrationDose): SuiviGestes {
  const geste = gesteEntre(suivi.dose, dose);
  return { dose, gestes: geste ? [...suivi.gestes, geste] : suivi.gestes };
}
