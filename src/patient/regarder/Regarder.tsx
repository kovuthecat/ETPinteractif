import { useCallback, useEffect, useRef, useState } from 'react';
import { ANIMATIONS, animationOuverte } from './animations';
import CadreSequence from './CadreSequence';
import ChoixAnimation from './ChoixAnimation';
import { DESCENTE_S, MONTEE_BOUTON_S, MONTEE_RETENU_S, creerLecteurNavigateur, type LecteurSon } from './lecteurSon';
import { ecrireSon, lireSon } from './preferenceSon';
import type { DefAnimation, PoigneeSon } from './types';
import { useMouvementReduit } from './useMouvementReduit';
import styles from './regarder.module.css';

/**
 * L'outil « Regarder » dans l'app patient (P15/S8 ; `docs/patient/L3-regarder.md`). Câblé
 * directement par `PatientSituations`, dans le cadre commun d'un outil : la barre (« Retour ») et le
 * pied (« J'ai terminé ») sont ceux de ce cadre, jamais un second.
 *
 * L'animation ouverte est tenue par l'appelant (`animation`, `onAnimation`) : « Retour » pendant une
 * animation ramène à l'écran de choix (Forme arrêtée, planche 1), et c'est la barre du cadre qui
 * porte ce bouton. `enEnvie` et `surTermine` sont le seul lien avec le parcours envie : pendant une
 * envie, la fin de la séquence vaut « J'ai terminé » (planche 5).
 *
 * Le son : coupé à la première ouverture ; le choix « son allumé » est retenu (`preferenceSon.ts`,
 * seul ajout gardé). Chaque animation ouverte a son lecteur, créé au toucher de la tuile — le geste
 * que le navigateur exige pour faire du son — et fermé au démontage de la séquence, ce qui couvre
 * toutes les sorties : « Retour », « J'ai terminé », fin de séquence, retour arrière du navigateur.
 */
interface RegarderProps {
  /** L'animation ouverte, ou `null` : l'écran de choix. */
  animation: string | null;
  /** Ouvre une animation (son identifiant) ou revient à l'écran de choix (`null`). */
  onAnimation: (animation: string | null) => void;
  /** Ouvert par le bouton « Envie » (mode envie) : la fin de séquence vaut « J'ai terminé ». */
  enEnvie: boolean;
  /** « J'ai terminé », appelé au plus une fois, et seulement pendant une envie. */
  surTermine: () => void;
  /** Une séquence est allée au bout, envie ou non (P16/S2 : « J'ai terminé » passe au plein). Facultatif. */
  surFin?: () => void;
  /** Les animations (par défaut, les cinq de `animations.ts`) ; un test y met une animation factice. */
  animations?: readonly DefAnimation[];
  /** Le tirage passé aux scènes (par défaut `Math.random`). */
  hasard?: () => number;
  /** Fabrique du lecteur de son (par défaut, le vrai, du navigateur). */
  creerLecteur?: () => LecteurSon;
  /** L'instant présent (ms) pour l'horloge de la séquence (par défaut `performance.now`). */
  maintenant?: () => number;
}

export default function Regarder({
  animation,
  onAnimation,
  enEnvie,
  surTermine,
  surFin,
  animations = ANIMATIONS,
  hasard = Math.random,
  creerLecteur = creerLecteurNavigateur,
  maintenant,
}: RegarderProps) {
  const mouvementReduit = useMouvementReduit();
  const [sonAllume, setSonAllume] = useState(lireSon);
  const sonAllumeRef = useRef(sonAllume);
  sonAllumeRef.current = sonAllume;
  const lecteurRef = useRef<LecteurSon | null>(null);
  const ouverte = animationOuverte(animation, animations);
  const idOuverte = ouverte?.id ?? null;

  const lecteur = useCallback(() => lecteurRef.current, []);
  // La poignée passée aux scènes : toujours le lecteur de l'animation ouverte, sans effet s'il n'y en a pas.
  const [son] = useState<PoigneeSon>(() => ({
    note: (hauteur, force, dureeS) => lecteurRef.current?.son.note(hauteur, force, dureeS),
    nappe: (niveau) => lecteurRef.current?.son.nappe(niveau),
  }));

  // Le lecteur vit le temps de l'animation ouverte : fermé à son démontage. S'il manque (montage
  // rejoué par le mode strict de React), il est recréé, et rallumé si « son allumé » est retenu.
  useEffect(() => {
    if (idOuverte === null) return;
    if (lecteurRef.current === null) {
      const def = animations.find((a) => a.id === idOuverte);
      const nouveau = creerLecteur();
      lecteurRef.current = nouveau;
      if (def && sonAllumeRef.current) nouveau.allumer(def.fonds, MONTEE_RETENU_S);
    }
    return () => {
      lecteurRef.current?.fermer();
      lecteurRef.current = null;
    };
  }, [idOuverte, animations, creerLecteur]);

  /** Toucher une tuile : le lecteur naît dans ce geste, et le son retenu « allumé » monte en 2 s. */
  const choisir = (def: DefAnimation) => {
    lecteurRef.current?.fermer();
    const nouveau = creerLecteur();
    lecteurRef.current = nouveau;
    if (sonAllume) nouveau.allumer(def.fonds, MONTEE_RETENU_S);
    onAnimation(def.id);
  };

  /** Le bouton du son : coupé → allumé (montée 0,8 s), allumé → coupé (descente 0,5 s) ; le choix est retenu. */
  const basculerSon = (progression: number) => {
    const allume = !sonAllume;
    ecrireSon(allume);
    setSonAllume(allume);
    if (!ouverte) return;
    const l = lecteurRef.current ?? (lecteurRef.current = creerLecteur());
    if (allume) l.allumer(ouverte.fonds, MONTEE_BOUTON_S, progression);
    else l.couper(DESCENTE_S);
  };

  return (
    <div className={styles.regarder} data-regarder-envie={String(enEnvie)}>
      {ouverte === null ? (
        <ChoixAnimation animations={animations} mouvementReduit={mouvementReduit} onChoisir={choisir} />
      ) : (
        <CadreSequence
          key={ouverte.id}
          def={ouverte}
          enEnvie={enEnvie}
          surTermine={surTermine}
          surFin={surFin}
          mouvementReduit={mouvementReduit}
          hasard={hasard}
          son={son}
          sonAllume={sonAllume}
          onBasculerSon={basculerSon}
          lecteur={lecteur}
          maintenant={maintenant}
        />
      )}
    </div>
  );
}
