import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import ChoixObjectif, { ConfirmationObjectif, QuestionSuite } from './ChoixObjectif';
import type { Objectif, SaisieObjectif } from './objectif';
import {
  CHANGER_D_OBJECTIF,
  CHOISIR_MON_OBJECTIF,
  ECRITURE_IMPOSSIBLE,
  EN_CE_MOMENT,
  REPONSES,
  SOUS_TITRE_CARTE,
  TITRE_MON_OBJECTIF,
} from './textes';
import { useObjectif } from './useObjectif';
import styles from './MonObjectif.module.css';

interface MonObjectifProps {
  /** Objectif ouvert d'emblée (rappel de l'arrêt, jour choisi : S10) ; ignoré s'il est déjà le courant. */
  vers?: Objectif;
  /** Retour (« précédent »). */
  onBack: () => void;
}

/**
 * « Mon objectif » (maquette des états, planche 5, variante A), à un appui de Mon parcours :
 * l'objectif courant, de quoi corriger sa date, et les autres objectifs, chacun avec sa phrase de
 * passage (L3 §E) et sa question de suite (`ChoixObjectif`). **Changer n'efface rien** : la
 * transformation `changerObjectif` garde tous les champs ; aucun compteur ne s'affiche ici, rien
 * n'est remis à zéro sous les yeux de la personne, aucune question « pourquoi ? ».
 */
export default function MonObjectif({ vers, onBack }: MonObjectifProps) {
  const { etat, jour, ecritureImpossible, choisir } = useObjectif();
  /** Le dernier changement fait sur cet écran : sa confirmation se dit une fois. */
  const [dernier, setDernier] = useState<{ objectif: Objectif; de: Objectif | null } | null>(null);
  const [corrige, setCorrige] = useState(false);

  const changer = (objectif: Objectif, saisie: SaisieObjectif) => {
    const de = etat.objectif;
    choisir(objectif, saisie);
    setDernier({ objectif, de });
    setCorrige(false);
    window.scrollTo(0, 0);
  };

  const corriger = (saisie: SaisieObjectif) => {
    if (etat.objectif === null) return;
    choisir(etat.objectif, saisie);
    setCorrige(true);
  };

  const courant = etat.objectif;

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>{TITRE_MON_OBJECTIF}</h1>

      {dernier !== null && dernier.objectif === courant && (
        <ConfirmationObjectif
          objectif={dernier.objectif}
          de={dernier.de}
          dateArret={etat.dateArret}
          jour={jour}
          ecritureImpossible={ecritureImpossible}
        />
      )}

      {courant === null ? (
        <section className={styles.bloc} aria-labelledby="mo-choisir">
          <h2 id="mo-choisir" className={styles.blocTitre}>
            {CHOISIR_MON_OBJECTIF}
          </h2>
          <p className={styles.texte}>{SOUS_TITRE_CARTE}</p>
          <ChoixObjectif
            key="aucun"
            etat={etat}
            jour={jour}
            variante="ecran"
            preChoisi={dernier === null ? vers : undefined}
            onValider={changer}
          />
        </section>
      ) : (
        <>
          <section className={`card ${styles.courant}`} aria-labelledby="mo-courant">
            <span id="mo-courant" className={styles.eyebrow}>
              {EN_CE_MOMENT}
            </span>
            <p className={styles.courantLibelle}>{REPONSES[courant].libelle}</p>
            <p className={styles.texte}>{REPONSES[courant].explication}</p>
            {courant !== 'diminue' && courant !== 'reflexion' && (
              // La date de l'objectif courant se corrige ici ; le formulaire repart de la valeur enregistrée.
              // « Je n'y suis pas encore » n'a ni date ni chiffre à corriger (P18).
              <QuestionSuite
                key={`${courant}-${etat.dateArret ?? ''}-${etat.datePrevue ?? ''}`}
                objectif={courant}
                de={courant}
                etat={etat}
                jour={jour}
                onValider={corriger}
              />
            )}
            {corrige && ecritureImpossible && (
              <p className={styles.ecritureImpossible} role="status">
                {ECRITURE_IMPOSSIBLE}
              </p>
            )}
          </section>

          <section className={styles.bloc} aria-labelledby="mo-changer">
            <h2 id="mo-changer" className={styles.blocTitre}>
              {CHANGER_D_OBJECTIF}
            </h2>
            <ChoixObjectif
              key={courant}
              etat={etat}
              jour={jour}
              variante="ecran"
              preChoisi={dernier === null ? vers : undefined}
              onValider={changer}
            />
          </section>
        </>
      )}
    </div>
  );
}
