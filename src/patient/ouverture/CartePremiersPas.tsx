import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import type { CibleComprendre, ModuleOutils } from '../navigation';
import type { EtatObjectif, Jour, Objectif } from '../objectif/objectif';
import { cocherPas, lireSourcesPas, usePremiersPas } from './etat';
import {
  C_EST_FAIT,
  MES_PREMIERS_PAS,
  nomCible,
  PAS_FAIT,
  pasAMontrer,
  pasApres,
  pasFaits,
  PREMIERS_PAS,
  prochainPas,
  RANGER,
  rangDuPas,
  seCocheALaMain,
  titreCartePremiersPas,
  unPasALaFois,
  VOIR_TOUS_MES_PREMIERS_PAS,
  type CiblePas,
  type PasDebut,
  type SourcesPasFaits,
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
 * Les sources des pas faits, lues une fois, au montage — sauf ce qui change sans quitter l'écran : la date
 * prévue, et les « C'est fait », suivis (`usePremiersPas`).
 */
export function useSourcesPas(etat: Pick<EtatObjectif, 'datePrevue'>): SourcesPasFaits {
  const [lues] = useState(() => lireSourcesPas(etat));
  const touches = usePremiersPas()?.touches ?? [];
  return { ...lues, datePrevue: etat.datePrevue, touches };
}

/**
 * « C'est fait » : coche le pas, et mène le focus au titre du pas qui suit — le bouton touché a disparu.
 * `zone` se pose sur la carte, qui reste en place quand un pas y remplace l'autre.
 */
function useCocher(objectif: Objectif, faits: readonly boolean[]) {
  const zone = useRef<HTMLElement>(null);
  const [cible, setCible] = useState<{ index: number } | null>(null);
  useEffect(() => {
    if (cible !== null) zone.current?.querySelector<HTMLElement>(`[data-pas="${cible.index}"]`)?.focus();
  }, [cible]);
  const cocher = (index: number) => {
    cocherPas(objectif, PREMIERS_PAS[objectif].pas[index].cible);
    setCible({ index: pasApres(index, faits) });
  };
  return { zone, cocher };
}

interface UnPasProps extends OuverturesPas {
  pas: PasDebut;
  /** Sa place dans la liste (0 pour le premier). */
  index: number;
  fait: boolean;
  onFait: (index: number) => void;
}

/**
 * Un pas : sa pastille (son numéro, ou une coche s'il est fait), son titre, son texte toujours
 * visible, puis le nom de l'écran cible suivi de « › », qui l'ouvre (En attente n° 1, réponse
 * (1-i)). Ouvrir ne coche rien ; une page à lire, dont rien ne dit qu'elle a servi, a « C'est fait ».
 */
function UnPas({ pas, index, fait, onFait, ...ouvertures }: UnPasProps) {
  const id = useId();
  return (
    <li className={styles.unPas} data-pas-fait={fait ? '' : undefined}>
      {fait ? (
        <span className={styles.pasNumero} role="img" aria-label={PAS_FAIT}>
          <Check size={16} strokeWidth={3} aria-hidden="true" />
        </span>
      ) : (
        <span className={styles.pasNumero} aria-hidden="true">
          {index + 1}
        </span>
      )}
      <div className={styles.pasCorps}>
        <strong id={`${id}-pas`} className={styles.pasTitre} tabIndex={-1} data-pas={index}>
          {pas.titre}
        </strong>
        <p className={styles.pasTexte}>{pas.texte}</p>
        <button type="button" className={`btn btn--tertiary ${styles.pasLien}`} onClick={() => ouvrirCiblePas(pas.cible, ouvertures)}>
          {nomCible(pas.cible)}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
        {!fait && seCocheALaMain(pas) && (
          <button type="button" className="btn btn--ghost" aria-describedby={`${id}-pas`} onClick={() => onFait(index)}>
            {C_EST_FAIT}
          </button>
        )}
      </div>
    </li>
  );
}

/**
 * La phrase d'entrée, puis les pas numérotés, tous à la suite (cinq, quatre pour « J'ai arrêté » :
 * maquette P17/S4, planche 4 ; trois pour « je n'y suis pas encore »), les pas faits cochés (P18).
 */
function ListePas({
  objectif,
  etat,
  jour,
  faits,
  ...reste
}: ListePasProps & { faits: readonly boolean[]; onFait: (index: number) => void }) {
  const entree = PREMIERS_PAS[objectif].entree;
  return (
    <>
      {entree && <p className={styles.pasEntree}>{entree}</p>}
      <ol className={styles.pas}>
        {pasAMontrer(objectif, etat, jour).map((pas, i) => (
          <UnPas key={i} pas={pas} index={i} fait={faits[i] ?? false} {...reste} />
        ))}
      </ol>
    </>
  );
}

interface CartePremiersPasProps extends ListePasProps {
  /** « Ne plus afficher ici » : la carte quitte Aujourd'hui. Absent : pas de lien. */
  onRanger?: () => void;
  /** Ce que l'écran sait des pas faits (`useSourcesPas`) : la carte du moment s'en sert aussi. */
  sources: SourcesPasFaits;
}

/**
 * « Mon prochain pas » sur Aujourd'hui (P18, planche 3 de `design/maquettes/corrections-revue.html`) :
 * **un seul** pas, le premier qui n'est pas fait, son rang (« 2 sur 5 »), puis « Voir tous mes
 * premiers pas », qui déplie la liste entière, les pas faits cochés. « Je n'y suis pas encore »
 * garde ses trois pas à la suite, sous « Pour commencer à y voir clair » (planche 2). La carte reste
 * tant que la personne ne la retire pas (« Ne plus afficher ici ») ; rien n'y est imposé. Après « Plus
 * tard », elle montre les mêmes trois pas sans ce lien : elle part d'elle-même le lendemain.
 */
export function CartePremiersPas({ onRanger, sources, ...liste }: CartePremiersPasProps) {
  const id = useId();
  const [deplie, setDeplie] = useState(false);
  const faits = pasFaits(liste.objectif, sources);
  const { zone, cocher } = useCocher(liste.objectif, faits);
  const prochain = prochainPas(liste.objectif, sources);
  const { objectif, etat, jour, ...ouvertures } = liste;

  if (!unPasALaFois(objectif) || prochain === null) {
    return (
      <section ref={zone} className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`}>
        <h2 id={`${id}-titre`} className={styles.carteTitre}>
          {titreCartePremiersPas(objectif)}
        </h2>
        <ListePas {...liste} faits={faits} onFait={cocher} />
        {onRanger && (
          <button type="button" className={`btn btn--tertiary ${styles.ranger}`} onClick={onRanger}>
            {RANGER}
          </button>
        )}
      </section>
    );
  }

  const pas = pasAMontrer(objectif, etat, jour)[prochain.index];
  return (
    <section ref={zone} className={`card ${styles.carte}`} aria-labelledby={`${id}-titre`}>
      <div className={styles.tete}>
        <h2 id={`${id}-titre`} className={styles.carteTitre}>
          {titreCartePremiersPas(objectif)}
        </h2>
        <span className={styles.compte}>{rangDuPas(prochain.rang, prochain.total)}</span>
      </div>
      {deplie ? (
        <div id={`${id}-tous`}>
          <ListePas {...liste} faits={faits} onFait={cocher} />
        </div>
      ) : (
        <ol className={styles.pas}>
          <UnPas pas={pas} index={prochain.index} fait={false} onFait={cocher} {...ouvertures} />
        </ol>
      )}
      <button
        type="button"
        className={`btn btn--tertiary ${styles.ranger}`}
        aria-expanded={deplie}
        aria-controls={deplie ? `${id}-tous` : undefined}
        onClick={() => setDeplie((d) => !d)}
      >
        {VOIR_TOUS_MES_PREMIERS_PAS}
        {deplie ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
      </button>
      {onRanger && (
        <button type="button" className={`btn btn--tertiary ${styles.ranger}`} onClick={onRanger}>
          {RANGER}
        </button>
      )}
    </section>
  );
}

/**
 * « Mes premiers pas › » dans Mon parcours (planche 3, « ensemble ») : une ligne qui rouvre, sur
 * place, les pas de l'objectif en cours — retirés d'Aujourd'hui ou non —, les pas faits cochés.
 */
export function LignePremiersPas({ ouvertAuDepart = false, ...liste }: ListePasProps & { ouvertAuDepart?: boolean }) {
  const id = useId();
  const [ouvert, setOuvert] = useState(ouvertAuDepart);
  const faits = pasFaits(liste.objectif, useSourcesPas(liste.etat));
  const { zone, cocher } = useCocher(liste.objectif, faits);
  return (
    <section ref={zone} className={`card ${styles.ligne}`}>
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
          <ListePas {...liste} faits={faits} onFait={cocher} />
        </div>
      )}
    </section>
  );
}
