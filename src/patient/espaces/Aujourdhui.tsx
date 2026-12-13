import { useState } from 'react';
import type { ReactNode } from 'react';
import { Cigarette, Compass } from 'lucide-react';
import Compagnon from '../compagnon/Compagnon';
import { NOM_APP } from '../identite';
import CarteChoixCompagnon from '../monCompagnon/CarteChoixCompagnon';
import CompagnonEnTete from '../monCompagnon/CompagnonEnTete';
import { choisirCompagnon, reporterChoix } from '../monCompagnon/etat';
import { useVueCompagnon } from '../monCompagnon/useCompagnon';
import CartesSuivi from '../objectif/CartesSuivi';
import ChoixObjectif, { ConfirmationObjectif } from '../objectif/ChoixObjectif';
import type { Objectif } from '../objectif/objectif';
import { carteObjectifDue } from '../objectif/regles';
import { PHRASE_PLUS_TARD } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import { carteAMontrer, rangerPremiersPas, usePremiersPas } from '../ouverture/etat';
import type { FinPresentation } from '../ouverture/Presentation';
import { CartePremiersPas } from '../ouverture/CartePremiersPas';
import { ACCUSE_RANGE } from '../ouverture/premiersPas';
import type { CibleComprendre } from '../navigation';
import PointDuJour from '../pointDuJour/PointDuJour';
import Annonce from '../progression/Annonce';
import { demanderChoixReperes } from '../progression/ChoixReperes';
import Indicateurs from '../progression/Indicateurs';
import QuestionRepartie from '../questions/QuestionRepartie';
import styles from './Aujourdhui.module.css';

interface AujourdhuiProps {
  /** « J'ai une envie de fumer » : ouvre Mes outils, liste des situations. */
  onEnvie: () => void;
  /** « Noter une cigarette » : ouvre directement l'écran de saisie « Noter une cigarette » (P12/S9). */
  onNoter: () => void;
  /** L'accusé d'une cigarette notée depuis l'accueil, au retour (`AccuseNote`), sous les deux gestes. */
  accuse?: ReactNode;
  /** Une fiche proposée par le compagnon : ouvre son écran dans Comprendre. */
  onOuvrirFiche: (ficheId: string) => void;
  /** Un outil proposé par le compagnon : ouvre l'outil directement dans Mes outils. */
  onOuvrirOutil: (outilId: string) => void;
  /** Un dossier proposé par le compagnon : l'ouvre dans Comprendre ; absent, la carte n'en propose aucun. */
  onOuvrirDossier?: (dossierId: string) => void;
  /** Le repère d'accueil : ouvre Mon parcours. */
  onOuvrirParcours: () => void;
  /** Un pas de « Pour bien commencer » qui mène à Comprendre (liste ou section). */
  onOuvrirComprendre?: (cible: CibleComprendre) => void;
  /**
   * Ouvre « Mon objectif » (dans Mon parcours), avec un objectif ouvert d'emblée si `vers` est
   * donné : le rappel de l'arrêt (« Préparer un arrêt ») et le jour choisi (« Je diminue pour
   * l'instant »).
   */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  /** « Mes victoires » (carte d'annonce) : ouvre l'écran des victoires ; absent : pas de lien. */
  onOuvrirVictoires?: () => void;
  /**
   * Arrivée depuis la fin de la présentation (P12/S14, planche 2 A) : la réponse donnée sur son
   * dernier écran, dite ici une fois (phrase de renvoi, comme après la carte), ou, après « Plus
   * tard », la phrase de « Plus tard ». Lue au montage seulement.
   */
  depuisPresentation?: FinPresentation;
}

/**
 * Espace Aujourd'hui : l'accueil. De haut en bas : les deux raccourcis (ils ne quittent jamais le
 * haut) · le compagnon choisi, s'il y en a un (P10/S3) · les repères de l'objectif choisi, ceux
 * que la personne a épinglés ou, à défaut, le repère par défaut (P7/S15) · une annonce de victoire
 * ou de niveau, une fois · la carte « Où en êtes-vous ? » tant qu'elle est due, ou, quand c'est le
 * moment, une carte de suivi (le jour choisi, la question de la semaine, le rappel de l'arrêt),
 * puis, tant qu'elle est à proposer, la carte « Choisir un compagnon » · le point du jour · la carte
 * « À lire aujourd'hui » · la question. Sans objectif et carte passée, l'accueil est celui d'avant L3.
 */
export default function Aujourdhui({
  onEnvie,
  onNoter,
  onOuvrirFiche,
  onOuvrirOutil,
  onOuvrirDossier,
  onOuvrirParcours,
  onOuvrirComprendre,
  onOuvrirMonObjectif,
  onOuvrirVictoires,
  accuse,
  depuisPresentation,
}: AujourdhuiProps) {
  const { etat, jour, ecritureImpossible, modifier, choisir, passerCarte } = useObjectif();
  /** La réponse donnée pendant cette visite : sa phrase de renvoi se dit une fois, au-dessus du repère. */
  const [reponse, setReponse] = useState<{ objectif: Objectif; de: Objectif | null } | null>(() =>
    depuisPresentation !== undefined && depuisPresentation !== 'plus-tard' ? depuisPresentation : null,
  );
  /** « Plus tard » sur le dernier écran de la présentation : sa phrase se dit une fois, ici. */
  const [plusTardDit] = useState(() => depuisPresentation === 'plus-tard');
  const due = carteObjectifDue(etat, jour);
  const { etat: memoire, vue, modifier: modifierCompagnon } = useVueCompagnon();
  const premiersPas = usePremiersPas();
  /** « Ranger dans Mon parcours » pendant cette visite : l'accusé se dit une fois, à la place de la carte. */
  const [rangeIci, setRangeIci] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className="eyebrow">Mon accompagnement</span>
        <h1 className={styles.title}>{NOM_APP}</h1>
        {/* La phrase d'accueil n'est plus affichée (P7/S1) ; sa réécriture reste au backlog. */}
      </div>
      {/* Deux gestes de même poids, côte à côte ; leur explication reste lisible au lecteur d'écran. */}
      <div className={styles.grid}>
        {/* à revalider (Thibault) : libellé et résumé du raccourci */}
        <button type="button" className={`card ${styles.geste}`} onClick={onEnvie}>
          <span className={`${styles.pastille} ${styles.nav}`} aria-hidden="true">
            <Compass size={22} strokeWidth={2} />
          </span>
          <span className={styles.libelle}>J'ai une envie de fumer</span>
          <span className={styles.masque}>Choisissez votre situation pour trouver quoi faire maintenant.</span>
        </button>
        {/* à revalider (Thibault) : libellé et résumé du raccourci */}
        <button type="button" className={`card ${styles.geste}`} onClick={onNoter}>
          <span className={`${styles.pastille} ${styles.vigilance}`} aria-hidden="true">
            <Cigarette size={22} strokeWidth={2} />
          </span>
          <span className={styles.libelle}>Noter une cigarette</span>
          <span className={styles.masque}>Ajoutez-la à votre carnet de suivi en quelques secondes.</span>
        </button>
      </div>
      {/* Au retour de « Noter une cigarette » : « C'est noté », ou la phrase après un écart (planche 5-A). */}
      <div className={styles.accuse}>{accuse}</div>
      {/* Le compagnon choisi, en tête sous les deux gestes, avant les repères (P10/S3, planche 6) ;
          rien à cette place tant qu'aucun n'est choisi. */}
      {memoire.choisi !== null && (
        <CompagnonEnTete id={memoire.choisi} choisis={memoire.details[memoire.choisi] ?? []} stade={vue.stade} />
      )}
      {/* Les repères : seulement une fois l'objectif choisi et sa carte passée. Vide sinon : pas de marge fantôme. */}
      <div className={styles.reperes}>
        {!due && etat.objectif !== null && (
          <>
            {reponse !== null && reponse.objectif === etat.objectif && (
              <ConfirmationObjectif
                objectif={reponse.objectif}
                de={reponse.de}
                dateArret={etat.dateArret}
                jour={jour}
                ecritureImpossible={ecritureImpossible}
              />
            )}
            {/* « Pour bien commencer », sous la phrase de renvoi (planche 3 A), jusqu'à ce qu'elle soit rangée. */}
            {carteAMontrer(premiersPas, etat.objectif) ? (
              <CartePremiersPas
                objectif={etat.objectif}
                etat={etat}
                jour={jour}
                onOuvrirMonObjectif={onOuvrirMonObjectif}
                onOuvrirOutil={onOuvrirOutil}
                onOuvrirComprendre={onOuvrirComprendre}
                onOuvrirDossier={onOuvrirDossier}
                onRanger={() => {
                  rangerPremiersPas(etat.objectif!);
                  setRangeIci(true);
                }}
              />
            ) : (
              rangeIci && (
                <p className={styles.plusTard} role="status">
                  {ACCUSE_RANGE}
                </p>
              )
            )}
            <Indicateurs
              etat={etat}
              jour={jour}
              onOuvrirParcours={onOuvrirParcours}
              onChoisirReperes={() => {
                demanderChoixReperes();
                onOuvrirParcours();
              }}
            />
          </>
        )}
      </div>
      {/* Une annonce à la fois (nouveau niveau, sinon nouvelle victoire) ; ne rend rien quand il n'y en a pas. */}
      <div className={styles.annonce}>
        <Annonce onOuvrirVictoires={onOuvrirVictoires} />
      </div>
      {/* L'objectif : la carte tant qu'elle est due, puis, quand sa règle le dit, une seule carte de suivi. */}
      <div className={styles.objectif}>
        {plusTardDit && !due && etat.objectif === null && (
          <p className={styles.plusTard} role="status">
            {PHRASE_PLUS_TARD}
          </p>
        )}
        {due ? (
          <ChoixObjectif
            etat={etat}
            jour={jour}
            variante="carte"
            onValider={(objectif, saisie) => {
              choisir(objectif, saisie);
              setReponse({ objectif, de: null });
            }}
            onPlusTard={passerCarte}
          />
        ) : (
          etat.objectif !== null && (
            <CartesSuivi
              etat={etat}
              jour={jour}
              ecritureImpossible={ecritureImpossible}
              modifier={modifier}
              choisir={choisir}
              onOuvrirMonObjectif={onOuvrirMonObjectif}
              onObjectifChoisi={(objectif, de) => setReponse({ objectif, de })}
            />
          )
        )}
        {/* « Choisir un compagnon », sous la carte de suivi : rien de choisi, pas de « Plus tard », et
            une proposition à la fois (pas quand la carte de l'objectif est due). */}
        {!due && vue.choixAProposer && (
          <CarteChoixCompagnon
            etat={memoire}
            stade={vue.stade}
            onChoisir={(id) => modifierCompagnon((e) => choisirCompagnon(e, id))}
            onPlusTard={() => modifierCompagnon(reporterChoix)}
          />
        )}
      </div>
      {/* Le point du jour : une ligne repliée, avec ou sans objectif ; ne rend rien une fois répondu ou passé. */}
      <div className={styles.pointDuJour}>
        <PointDuJour />
      </div>
      {/* Ce que le compagnon met en avant ; ne rend rien quand il n'y a rien à proposer. */}
      <div className={styles.compagnon}>
        <Compagnon
          onOuvrirFiche={onOuvrirFiche}
          onOuvrirOutil={onOuvrirOutil}
          onOuvrirDossier={onOuvrirDossier}
          objectif={etat.objectif}
          dateArret={etat.dateArret}
        />
      </div>
      {/* Une question à la fois, tous tests confondus ; ne rend rien quand il n'y en a plus. */}
      <div className={styles.question}>
        <QuestionRepartie />
      </div>
    </div>
  );
}
