import { HeartHandshake } from 'lucide-react';
import styles from './profil.module.css';

/**
 * Message « une aide peut vous être utile » (docs/patient/L1-se-comprendre.md §D). Affiché quel que
 * soit le profil ou le résultat : le réserver à certaines réponses laisserait croire aux autres
 * qu'elles n'en ont pas besoin. Aucune dose, aucune forme, aucune association de substituts :
 * seulement un renvoi vers un professionnel, qui adapte l'aide à la consommation.
 */
export default function MessageAide() {
  return (
    // à revalider (Thibault) : tout le texte. La liste des prescripteurs et le remboursement n'ont
    // pas de référence dans la source (rapport Q3), à confirmer avant diffusion.
    <aside className={`${styles.aide} card`} aria-labelledby="message-aide-titre">
      <HeartHandshake size={22} aria-hidden="true" className={styles.aideIcone} />
      <div className={styles.aideCorps}>
        <h2 id="message-aide-titre" className={styles.aideTitre}>
          Une aide peut vous être utile
        </h2>
        <p className={styles.aideTexte}>
          Les substituts nicotiniques et l'accompagnement augmentent les chances d'arrêter, et ils se
          complètent. Parlez-en à un professionnel de santé : il adaptera l'aide à votre consommation.
        </p>
        <p className={styles.aideTexte}>
          Les substituts nicotiniques peuvent être remboursés sur prescription (médecin, sage-femme,
          infirmier, kinésithérapeute, chirurgien-dentiste). Votre pharmacien peut aussi vous conseiller.
          Tabac Info Service, au <strong>39 89</strong>, vous écoute et vous accompagne.
        </p>
        <p className={styles.aideTexte}>
          Si vous êtes enceinte, si vous avez eu récemment un problème de cœur ou si vous suivez un
          traitement psychiatrique, demandez conseil à un professionnel avant toute chose.
        </p>
      </div>
    </aside>
  );
}
