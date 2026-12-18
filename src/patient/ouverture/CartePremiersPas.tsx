import { useId, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { CibleComprendre, ModuleOutils } from '../navigation';
import type { EtatObjectif, Jour, Objectif } from '../objectif/objectif';
import {
  MES_PREMIERS_PAS,
  nomCible,
  pasAMontrer,
  PREMIERS_PAS,
  RANGER,
  titreCartePremiersPas,
  type CiblePas,
} from './premiersPas';
import styles from './ouverture.module.css';

/** Les ouvertures d'écran dont un pas a besoin (celles que les espaces reçoivent déjà de `PatientApp`). */
export interface OuverturesPas {
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  onOuvrirOutil: (outilId: string) => void;
  onOuvrirComprendre?: (cible: CibleComprendre) => void;
  onOuvrirDossier?: (dossierId: string) => void;
  /** « Mes motivations » ou « Je dépasse mes craintes », dans Mes outils (P17/S7). */
  onOuvrirModule?: (module: ModuleOutils) => void;
}

/** Ouvre l'écran cible d'un pas, par les ouvertures existantes de `navigation.ts`. */
export function ouvrirCiblePas(cible: CiblePas, o: OuverturesPas): void {
  switch (cible.type) {
    case 'objectif':
      return o.onOuvrirMonObjectif(cible.vers);
    case 'outil':
      return o.onOuvrirOutil(cible.id);
    case 'comprendre':
      return o.onOuvrirComprendre?.(cible.cible);
    case 'dossier':
      return o.onOuvrirDossier?.(cible.id);
    case 'motivations':
    case 'craintes':
      return o.onOuvrirModule?.(cible.type);
  }
}

interface ListePasProps extends OuverturesPas {
  objectif: Objectif;
  etat: Pick<EtatObjectif, 'datePrevue'>;
  jour?: Jour;
}

/**
 * La phrase d'entrée, puis les pas numérotés, tous à la suite (cinq, quatre pour « J'ai arrêté » :
 * maquette P17/S4, planche 4) : le titre, le texte toujours visible dessous, puis
 * le nom de l'écran cible suivi de « › », qui l'ouvre (En attente n° 1, réponse (1-i)).
 */
function ListePas({ objectif, etat, jour, ...ouvertures }: ListePasProps) {
  const entree = PREMIERS_PAS[objectif].entree;
  return (
    <>
      {entree && <p className={styles.pasEntree}>{entree}</p>}
      <ol className={styles.pas}>
        {pasAMontrer(objectif, etat, jour).map((pas, i) => (
          <li key={i} className={styles.unPas}>
            <span className={styles.pasNumero} aria-hidden="true">
              {i + 1}
            </span>
            <div className={styles.pasCorps}>
              <strong className={styles.pasTitre}>{pas.titre}</strong>
              <p className={styles.pasTexte}>{pas.texte}</p>
              <button type="button" className={`btn btn--tertiary ${styles.pasLien}`} onClick={() => ouvrirCiblePas(pas.cible, ouvertures)}>
                {nomCible(pas.cible)}
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

interface CartePremiersPasProps extends ListePasProps {
  /** « Ranger dans Mon parcours » : la carte quitte Aujourd'hui. */
  onRanger: () => void;
}

/**
 * « Pour bien commencer » (planche 3, A ; « Pour commencer à y voir clair » pour « je n'y suis pas
 * encore », P18) : sur Aujourd'hui, juste après un choix d'objectif, sous la
 * phrase de renvoi ; elle y reste tant que la personne ne la range pas. Rien n'y est imposé.
 */
export function CartePremiersPas({ onRanger, ...liste }: CartePremiersPasProps) {
  const id = useId();
  return (
    <section className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`}>
      <h2 id={`${id}-titre`} className={styles.carteTitre}>
        {titreCartePremiersPas(liste.objectif)}
      </h2>
      <ListePas {...liste} />
      <button type="button" className={`btn btn--tertiary ${styles.ranger}`} onClick={onRanger}>
        {RANGER}
      </button>
    </section>
  );
}

/**
 * « Mes premiers pas › » dans Mon parcours, juste au-dessus du défi (planche 3, « ensemble ») : une
 * ligne qui rouvre, sur place, les pas de l'objectif en cours — rangés ou non.
 */
export function LignePremiersPas({ ouvertAuDepart = false, ...liste }: ListePasProps & { ouvertAuDepart?: boolean }) {
  const id = useId();
  const [ouvert, setOuvert] = useState(ouvertAuDepart);
  return (
    <section className={`card ${styles.ligne}`}>
      <h2 className={styles.ligneTitre}>
        <button
          type="button"
          className={styles.ligneBouton}
          aria-expanded={ouvert}
          aria-controls={ouvert ? `${id}-pas` : undefined}
          onClick={() => setOuvert((o) => !o)}
        >
          <span>{MES_PREMIERS_PAS}</span>
          {ouvert ? <ChevronDown size={20} aria-hidden="true" /> : <ChevronRight size={20} aria-hidden="true" />}
        </button>
      </h2>
      {ouvert && (
        <div id={`${id}-pas`} className={styles.ligneCorps}>
          <ListePas {...liste} />
        </div>
      )}
    </section>
  );
}
