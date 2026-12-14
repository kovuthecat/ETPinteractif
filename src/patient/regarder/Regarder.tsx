/**
 * L'outil « Regarder » dans l'app patient (P15/S8 ; `docs/patient/L3-regarder.md`). Câblé
 * directement par `PatientSituations`, dans le cadre commun d'un outil : la barre (« Retour ») et le
 * pied (« J'ai terminé ») sont ceux de ce cadre, jamais un second.
 *
 * Souche (T1) : l'écran de choix est posé par T2.
 */
interface RegarderProps {
  /** L'animation ouverte, ou `null` : l'écran de choix. */
  animation: string | null;
  /** Ouvre une animation (son identifiant) ou revient à l'écran de choix (`null`). */
  onAnimation: (animation: string | null) => void;
  /** Ouvert depuis « J'ai une envie de fumer » : la fin de séquence vaut « J'ai terminé ». */
  enEnvie: boolean;
  /** « J'ai terminé », appelé au plus une fois, et seulement pendant une envie. */
  surTermine: () => void;
}

export default function Regarder({ enEnvie }: RegarderProps) {
  return (
    <div data-regarder-envie={String(enEnvie)}>
      <section data-regarder="choix" />
    </div>
  );
}
