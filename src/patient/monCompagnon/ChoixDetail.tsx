import { useId, useState } from 'react';
import { sorteDuDetail, type IdCompagnon } from './catalogue';
import { ImageCompagnon } from './ChoixCompagnon';
import { choisirDetail, marquerEpuisementDit, type EtatCompagnon } from './etat';
import { STADE_MAX, estEpuise } from './regles';
import { CHOISISSEZ_UN_DETAIL, NOMS_SORTES, PLUS_DE_DETAIL, detailChoisi } from './textes';
import { useVueCompagnon } from './useCompagnon';
import styles from './monCompagnon.module.css';

interface ChoixDetailProps {
  id: IdCompagnon;
  /** Détails déjà choisis pour ce compagnon, dans l'ordre de choix. */
  choisis: readonly number[];
  /** Les options, dans l'ordre de `detailsProposes` (rien au hasard). */
  proposes: readonly number[];
  /** Toucher une option : l'appelant écrit le choix. */
  onChoisir: (numero: number) => void;
}

/**
 * Le choix d'un détail (planche 7), seul composant de choix, partagé par la carte d'annonce de
 * niveau et la carte du niveau de Mon parcours : « Choisissez un détail », puis une option par
 * détail proposé — le compagnon au stade 5, avec ses détails déjà choisis et celui-ci posé,
 * immobile, sous-titré de sa sorte (« Couleur », « Accessoire », « Décor ») ; pour une couleur,
 * c'est le compagnon recoloré qui se montre, pas une pastille. Le dessin déborde parfois de sa case
 * (décors derrière la forme) : aucune case ne rogne (`overflow` visible). Toucher une option
 * choisit, sans étape de validation. Aucun chiffre de niveau, texte ou attribut.
 */
export default function ChoixDetail({ id, choisis, proposes, onChoisir }: ChoixDetailProps) {
  const titre = useId();
  if (proposes.length === 0) return null;
  return (
    <div className={styles.choixDetail} role="group" aria-labelledby={titre}>
      <span id={titre} className={styles.titreDetail}>
        {CHOISISSEZ_UN_DETAIL}
      </span>
      <div className={styles.trio}>
        {proposes.map((numero) => {
          const sorte = sorteDuDetail(numero);
          return (
            <button key={numero} type="button" className={styles.option} onClick={() => onChoisir(numero)}>
              <ImageCompagnon
                id={id}
                choisis={[...choisis, numero]}
                stade={STADE_MAX}
                animer={false}
                enOption
                className={styles.optionDessin}
              />
              {sorte !== null && <span className={styles.sorte}>{NOMS_SORTES[sorte]}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Ce que Mon parcours dit après un choix : le détail choisi, et si c'était le dernier. */
export interface DetailDit {
  numero: number;
  epuise: boolean;
}

/**
 * Le geste « choisir un détail » de Mon parcours : `choisirDetail`, et, si c'est le dernier des
 * huit, `marquerEpuisementDit` dans la même écriture (le message se dit là, l'annonce suivante ne
 * le répète pas — précision n° 4 de `…-choix-de-la-maquette.md`). Pur ; état inchangé si le
 * détail n'est pas proposé.
 */
export function choisirDetailParcours(etat: EtatCompagnon, id: IdCompagnon, numero: number, niveau: number): EtatCompagnon {
  const suivant = choisirDetail(etat, id, numero, niveau);
  if (suivant === etat) return etat;
  return estEpuise(suivant.details[id] ?? []) ? marquerEpuisementDit(suivant, id) : suivant;
}

interface DetailsDuParcoursProps extends ChoixDetailProps {
  /** Le dernier détail choisi ici pendant cette visite, ou `null`. */
  dit: DetailDit | null;
}

/**
 * Le bloc des détails dans la carte du niveau de Mon parcours (précisions n° 1, 2 et 4) : après un
 * choix, « Détail choisi : … » une fois (et, si c'était le dernier, la phrase de la planche 9), puis
 * les options suivantes s'il en reste de dues. Pas de « Plus tard » : ne rien toucher suffit.
 * Ne rend rien quand il n'y a ni phrase ni option.
 */
export function DetailsDuParcours({ dit, ...choix }: DetailsDuParcoursProps) {
  if (dit === null && choix.proposes.length === 0) return null;
  return (
    <div className={styles.detailsParcours}>
      {dit !== null && (
        <div role="status" className={styles.detailDit}>
          <p>{detailChoisi(dit.numero)}</p>
          {dit.epuise && <p className={styles.plusDeDetail}>{PLUS_DE_DETAIL}</p>}
        </div>
      )}
      <ChoixDetail {...choix} />
    </div>
  );
}

/**
 * La carte du niveau de Mon parcours monte ce bloc quand un compagnon est choisi : il lit la
 * mémoire du compagnon et le niveau lui-même, et propose les détails dus, **points masqués
 * compris** — c'est alors le seul endroit où le choix se fait. La ligne « Détail choisi » vit le
 * temps de la visite (état local) : elle ne revient pas au retour dans Mon parcours.
 */
export function ChoixDetailParcours() {
  const { etat, vue, niveau, modifier } = useVueCompagnon();
  const [dit, setDit] = useState<DetailDit | null>(null);
  const id = etat.choisi;
  if (id === null) return null;
  return (
    <DetailsDuParcours
      id={id}
      choisis={etat.details[id] ?? []}
      proposes={vue.proposes}
      dit={dit}
      onChoisir={(numero) => {
        let epuise = false;
        let fait = false;
        modifier((e) => {
          const suivant = choisirDetailParcours(e, id, numero, niveau);
          fait = suivant !== e;
          epuise = estEpuise(suivant.details[id] ?? []);
          return suivant;
        });
        if (fait) setDit({ numero, epuise });
      }}
    />
  );
}
