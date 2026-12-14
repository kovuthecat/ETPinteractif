/**
 * Une horloge à pause pour la séquence de « Regarder » (P15/S8) : elle compte le temps passé
 * **visible**. Page cachée (écran verrouillé, autre onglet), le cadre la met en pause : la séquence
 * ne peut pas « finir » dans la poche. `maintenant` est injecté (`performance.now` en production,
 * une valeur réglée à la main en test) : aucune horloge réelle n'est lue ici.
 */
export interface Horloge {
  /** Millisecondes écoulées hors pause depuis la création. */
  temps: () => number;
  pause: () => void;
  reprendre: () => void;
  enPause: () => boolean;
}

export function creerHorloge(maintenant: () => number): Horloge {
  let cumule = 0; // temps accumulé avant la dernière reprise
  let depuis: number | null = maintenant(); // instant de la dernière reprise ; `null` en pause
  return {
    temps: () => (depuis === null ? cumule : cumule + Math.max(0, maintenant() - depuis)),
    pause: () => {
      if (depuis === null) return;
      cumule += Math.max(0, maintenant() - depuis);
      depuis = null;
    },
    reprendre: () => {
      if (depuis !== null) return;
      depuis = maintenant();
    },
    enPause: () => depuis === null,
  };
}
