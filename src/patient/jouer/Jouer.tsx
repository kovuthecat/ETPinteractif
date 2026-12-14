import { useEffect, useReducer } from 'react';
import CadrePartie from './CadrePartie';
import ChoixJeu from './ChoixJeu';
import {
  DUREE_REPERE_MS,
  ETAT_INITIAL,
  TROIS_MINUTES_MS,
  programmer,
  reduireJouer,
  repereVisible,
} from './etat';
import { JEUX, jeuOuvert } from './jeux';
import type { DefJeu } from './types';
import { useMouvementReduit } from './useMouvementReduit';
import styles from './jouer.module.css';

/**
 * L'outil « Jouer » dans l'app patient (P13/S6 ; `docs/patient/L3-jouer.md`). Câblé directement par
 * `PatientSituations`, dans le cadre commun d'un outil : la barre (« Retour ») et le pied (« J'ai
 * terminé ») sont ceux de ce cadre, jamais un second.
 *
 * Le jeu ouvert est tenu par l'appelant (`jeu`, `onJeu`) : « Retour » pendant un jeu ramène à
 * l'écran de choix (Forme arrêtée, planche 1), et c'est la barre du cadre qui porte ce bouton.
 * Le reste (partie en cours, fin d'une grille, repère des trois minutes) vit ici, le temps de
 * l'outil, jamais enregistré (`etat.ts`). Rien n'est lu ni écrit dans le stockage.
 */
interface JouerProps {
  /** Le jeu ouvert, ou `null` : l'écran de choix. */
  jeu: string | null;
  /** Ouvre un jeu (son identifiant) ou revient à l'écran de choix (`null`). */
  onJeu: (jeu: string | null) => void;
  /** Les jeux (par défaut, les quatre de `jeux.ts`) ; un test y met un jeu factice. */
  jeux?: readonly DefJeu[];
  /** Le tirage passé aux jeux (par défaut `Math.random`). */
  hasard?: () => number;
}

export default function Jouer({ jeu, onJeu, jeux = JEUX, hasard = Math.random }: JouerProps) {
  const [etat, dispatch] = useReducer(reduireJouer, ETAT_INITIAL);
  const mouvementReduit = useMouvementReduit();
  const ouvert = jeuOuvert(jeu, jeux);
  const repere = repereVisible(etat, ouvert !== null);

  // Trois minutes depuis l'ouverture de l'outil, tous jeux confondus : le repère est dû. Rien d'autre.
  useEffect(() => programmer(() => dispatch({ type: 'trois-minutes' }), TROIS_MINUTES_MS), []);

  // La phrase à l'écran : elle part d'elle-même après quelques secondes (ou au premier toucher, plus bas).
  useEffect(() => {
    if (!repere) return;
    dispatch({ type: 'montrer' });
    return programmer(() => dispatch({ type: 'effacer' }), DUREE_REPERE_MS);
  }, [repere]);

  // Retour à l'écran de choix (« Retour » de la barre, tenu par l'appelant).
  useEffect(() => {
    if (jeu === null) dispatch({ type: 'quitter' });
  }, [jeu]);

  const choisir = (id: string) => {
    dispatch({ type: 'ouvrir' });
    onJeu(id);
  };

  return (
    <div
      className={styles.jouer}
      onPointerDownCapture={() => {
        if (repere) dispatch({ type: 'effacer' });
      }}
    >
      {ouvert === null ? (
        <ChoixJeu jeux={jeux} onChoisir={choisir} />
      ) : (
        <CadrePartie
          jeu={ouvert}
          partie={etat.partie}
          fini={etat.fini}
          repere={repere}
          hasard={hasard}
          mouvementReduit={mouvementReduit}
          surFin={() => dispatch({ type: 'fin' })}
          onAutreGrille={() => dispatch({ type: 'autre-grille' })}
        />
      )}
    </div>
  );
}
