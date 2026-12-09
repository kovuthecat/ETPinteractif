import type { TitrationPatchProps } from '../../components/TitrationPatch';
import { SECTIONS_PROTOCOLE } from '../../content/tabac/modulation';

/**
 * Réglages de `TitrationPatch` pour l'écran « Ajuster mon patch » (P4/S3).
 *
 * Aucun texte médical ici : l'alerte reprend telle quelle la règle de `modulation.ts` sur les signes
 * d'excès ; le reste est de l'habillage (libellés de cases et de boutons). Module à part pour que
 * l'écran (`Protocole.tsx`) et le test de contrôle des interdits lisent exactement les mêmes props.
 *
 * Le composant reste non contrôlé : pas de `value`, pas de `onChange` — le réglage du patch n'est ni
 * enregistré ni lu ailleurs (l'app ne connaît pas le traitement de la personne).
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
