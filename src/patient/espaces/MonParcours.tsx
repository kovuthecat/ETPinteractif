import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronRight, Plus, Settings } from 'lucide-react';
import { lireEntrees } from '../carnet/entreesCarnet';
import { entreesSur7Jours } from '../lib/carnetSynthese';
import { surChangementDonnees } from '../lib/storage';
import { NUMEROS_A_PROPOS, TITRE_A_PROPOS } from '../compagnon/aPropos';
import Defis from '../defis/Defis';
import { ImageCompagnon } from '../monCompagnon/ChoixCompagnon';
import { CHANGER_DE_COMPAGNON, CHOISIR_MON_COMPAGNON } from '../monCompagnon/EcranCompagnon';
import { useVueCompagnon } from '../monCompagnon/useCompagnon';
import { TITRE_REGLAGES, type CibleComprendre } from '../navigation';
import { enregistrerPrix, type Objectif, type SaisiePrix } from '../objectif/objectif';
import RepereArrete from '../objectif/RepereArrete';
import RepereDiminue from '../objectif/RepereDiminue';
import ReperePrepare from '../objectif/ReperePrepare';
import { CHANGER_D_OBJECTIF, CHOISIR_MON_OBJECTIF, ECRITURE_IMPOSSIBLE } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import { LignePremiersPas } from '../ouverture/CartePremiersPas';
import CarteNiveau from '../progression/CarteNiveau';
import ChoixReperes from '../progression/ChoixReperes';
import { reglerAffichagePoints } from '../progression/gestes';
import MesRemarques from '../progression/MesRemarques';
import { CarteEnvies } from '../progression/MesVictoires';
import { progression } from '../progression/points';
import { useProgression } from '../progression/useProgression';
import CheminDePierres from './CheminDePierres';
import styles from './MonParcours.module.css';

interface MonParcoursProps {
  /**
   * La roue en tête (P16/S4) : ouvre l'écran « Réglages » — Mon profil, Mes données, À propos —
   * (sous-écran de Mon parcours, géré par PatientApp) ; absent : pas de roue.
   */
  onOuvrirReglages?: () => void;
  /** Ouvre l'écran « Mon objectif », avec un objectif ouvert d'emblée si `vers` est donné. */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  /** Ouvre un outil de Mes outils (posé pour les blocs de S9 ; empile l'écran). */
  onOuvrirOutil: (outilId: string) => void;
  /** Ouvre un écran de Comprendre : liste, forme, section ou fiche (posé pour les blocs de S9). */
  onOuvrirComprendre: (cible: CibleComprendre) => void;
  /** Ouvre l'écran « Mes victoires » (sous-écran de Mon parcours, P7/S14) ; absent : pas d'entrée. */
  onOuvrirVictoires?: () => void;
  /** Ouvre l'écran « Choisir mon compagnon » / « Changer de compagnon » (P10/S3) ; absent : pas de ligne. */
  onOuvrirCompagnon?: () => void;
  /** « + Noter une cigarette » de l'entrée du carnet : ouvre l'écran de saisie ; absent : pas de bouton. */
  onNoter?: () => void;
  /** « Voir mon carnet › » de l'entrée du carnet : ouvre l'écran du carnet ; absent : pas de lien. */
  onOuvrirCarnet?: () => void;
  /** L'accusé d'une cigarette notée depuis cette racine, au retour (`AccuseNote`), sous l'entrée du carnet. */
  accuse?: ReactNode;
  /** Un premier pas qui mène à un dossier de Comprendre (P12/S14). */
  onOuvrirDossier?: (dossierId: string) => void;
}

/**
 * Espace Mon parcours, racine : le bandeau d'Aujourd'hui avec la roue des réglages (P16/S4 — Mon
 * profil, Mes données et « À propos » sont derrière elle, écran `Reglages`) ; le lien vers « Mon
 * objectif » ; le repère de l'objectif déclaré (P7/S9) ;
 * l'entrée du carnet de suivi (P12/S9 — le carnet a son écran, comme la saisie) ; le défi (un à la
 * fois, P7/S12) ; le niveau et le compagnon ; le compteur d'envies traversées avec l'entrée vers
 * « Mes victoires » (P7/S14) ; le choix des repères de l'accueil (P7/S15) ; « Ce que j'ai remarqué »
 * (les phrases gardées en fin d'envie) ; les numéros d'aide, en permanence, dans un bloc à eux
 * (réponse G1 n° 7 ; texte : `aPropos.ts`). Sans objectif : aucun repère ni défi.
 * Une cigarette notée ne change ni les points, ni le niveau, ni le compteur.
 */
export default function MonParcours({
  onOuvrirReglages,
  onOuvrirMonObjectif,
  onOuvrirOutil,
  onOuvrirComprendre,
  onOuvrirVictoires,
  onOuvrirCompagnon,
  onNoter,
  onOuvrirCarnet,
  accuse,
  onOuvrirDossier,
}: MonParcoursProps) {
  const { etat, jour, ecritureImpossible, modifier } = useObjectif();
  const { etat: gestes, contexte, modifier: modifierGestes } = useProgression();
  const { etat: memoire, vue } = useVueCompagnon();
  const [aEcrit, setAEcrit] = useState(false);
  /** Toute écriture depuis un repère passe par ici : la ligne « pas enregistré » ne suit qu'un geste. */
  const ecrire = (transformation: Parameters<typeof modifier>[0]) => {
    modifier(transformation);
    setAEcrit(true);
  };
  const enregistrerChiffres = (saisie: SaisiePrix) => ecrire((e) => enregistrerPrix(e, saisie));

  return (
    <div className={styles.screen}>
      {/* Le bandeau d'Aujourd'hui (P16/S1), le titre de l'espace ; la roue des réglages en haut à droite. */}
      <CheminDePierres
        titre="Mon parcours"
        enfants={
          onOuvrirReglages && (
            <button type="button" className={styles.roue} aria-label={ROUE_LIBELLE} onClick={onOuvrirReglages}>
              <Settings size={22} aria-hidden="true" />
            </button>
          )
        }
      />
      {/* Lien discret, au-dessus du repère (L3 §B point 5). */}
      <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={() => onOuvrirMonObjectif()}>
        {etat.objectif === null ? CHOISIR_MON_OBJECTIF : CHANGER_D_OBJECTIF}
        <ChevronRight size={16} aria-hidden="true" />
      </button>
      {/* Le repère de l'objectif (une seule branche montée). */}
      {etat.objectif === 'arrete' && (
        <RepereArrete etat={etat} jour={jour} onEnregistrerPrix={enregistrerChiffres} />
      )}
      {etat.objectif === 'diminue' && (
        <RepereDiminue etat={etat} jour={jour} modifier={ecrire} onOuvrirComprendre={onOuvrirComprendre} />
      )}
      {etat.objectif === 'prepare' && <ReperePrepare etat={etat} jour={jour} modifier={ecrire} />}
      {/* L'entrée du carnet, juste sous le repère (P12/S9, planche 4-A) : le carnet a son écran. */}
      <CarteCarnet onNoter={onNoter} onOuvrirCarnet={onOuvrirCarnet} />
      {accuse}
      {/* « Mes premiers pas › », juste au-dessus du défi (P12/S14, planche 3 « ensemble ») ; sans objectif, rien. */}
      {etat.objectif !== null && (
        <LignePremiersPas
          key={`premiers-pas-${etat.objectif}`}
          objectif={etat.objectif}
          etat={etat}
          jour={jour}
          onOuvrirMonObjectif={onOuvrirMonObjectif}
          onOuvrirOutil={onOuvrirOutil}
          onOuvrirComprendre={onOuvrirComprendre}
          onOuvrirDossier={onOuvrirDossier}
        />
      )}
      {/* Un défi à la fois, sous le repère (P7/S12) ; sans objectif, aucun défi. */}
      {etat.objectif !== null && (
        <Defis
          key={etat.objectif}
          objectif={etat.objectif}
          onOuvrirOutil={onOuvrirOutil}
          onOuvrirComprendre={onOuvrirComprendre}
          onOuvrirMonObjectif={onOuvrirMonObjectif}
          datePrevue={etat.datePrevue}
        />
      )}
      {/* Niveau et envies traversées : avec ou sans objectif (les gestes valent pour tous). Le
          compagnon s'y tient, avec sa ligne de choix ou de changement, chiffres masqués compris. */}
      <CarteNiveau
        progression={progression(gestes, contexte.journeesSansTabac)}
        afficher={gestes.afficherPoints}
        onReglage={(afficher) => modifierGestes((e) => reglerAffichagePoints(e, afficher))}
        compagnon={
          memoire.choisi !== null && (
            <ImageCompagnon id={memoire.choisi} choisis={memoire.details[memoire.choisi] ?? []} stade={vue.stade} animer />
          )
        }
        ligneCompagnon={
          onOuvrirCompagnon && (
            <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={onOuvrirCompagnon}>
              {memoire.choisi === null ? CHOISIR_MON_COMPAGNON : CHANGER_DE_COMPAGNON}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )
        }
      />
      <CarteEnvies onOuvrirVictoires={onOuvrirVictoires} />
      {/* Les repères de l'accueil, à épingler (P7/S15) ; sans objectif, rien. */}
      <ChoixReperes objectif={etat} jour={jour} />
      {aEcrit && ecritureImpossible && (
        <p className={styles.ecritureImpossible} role="status">
          {ECRITURE_IMPOSSIBLE}
        </p>
      )}
      {/* Les phrases « Ce que j'ai remarqué » ; rien tant qu'il n'y en a aucune. */}
      <MesRemarques />
      <NumerosAide />
    </div>
  );
}

/** La roue de Mon parcours : ce qu'elle ouvre, dit au lecteur d'écran (l'icône seule ne le dit pas). */
const ROUE_LIBELLE = `${TITRE_REGLAGES} : Mon profil, Mes données, ${TITRE_A_PROPOS}`;

/**
 * Les numéros d'aide, en permanence sur Mon parcours (réponse G1 n° 7) : un bloc à eux, en bas de
 * la page — ils ne passent pas derrière la roue avec le reste d'« À propos » (P16/S4). Chacun
 * s'appelle d'un appui. Texte : `aPropos.ts`, inchangé.
 */
function NumerosAide() {
  return (
    <section className={`card ${styles.aide}`} data-numeros-aide>
      {NUMEROS_A_PROPOS.map((ligne, i) => (
        <p key={i} className={styles.aidePhrase}>
          {ligne.map((segment, j) =>
            typeof segment === 'string' ? (
              segment
            ) : (
              <a key={j} className={styles.numero} href={segment.tel}>
                {segment.affichage}
              </a>
            ),
          )}
        </p>
      ))}
    </section>
  );
}

/** Ligne sous le chiffre de l'entrée du carnet. (mot de la maquette) */
function libelleNotees(n: number): string {
  return n > 1 ? 'consommations notées ces 7 derniers jours' : 'consommation notée ces 7 derniers jours';
}

/** Sans aucune cigarette notée sur les sept derniers jours. (mot de la maquette) */
export const CARNET_VIDE_7_JOURS = 'Aucune cigarette notée ces 7 derniers jours.';

interface CarteCarnetProps {
  onNoter?: () => void;
  onOuvrirCarnet?: () => void;
}

/**
 * L'entrée du carnet sur la racine de Mon parcours (planche 4, sous-question : une carte) : le
 * titre, le nombre de cigarettes notées sur les sept derniers jours (dès une seule, les mêmes sept
 * jours glissants que les tendances du carnet, `entreesSur7Jours`), puis « + Noter une cigarette »
 * et « Voir mon carnet › ». Le carnet lui-même, tendances et historique, est sur son écran.
 */
function CarteCarnet({ onNoter, onOuvrirCarnet }: CarteCarnetProps) {
  const [entrees, setEntrees] = useState(lireEntrees);
  // Effacement ou restauration depuis « Mes données » : le chiffre repart du disque.
  useEffect(() => surChangementDonnees(() => setEntrees(lireEntrees())), []);
  const n = entreesSur7Jours(entrees, new Date()).length;

  return (
    <section className={`card ${styles.carnet}`} aria-labelledby="titre-carte-carnet">
      <h2 id="titre-carte-carnet" className={styles.carnetTitre}>
        Mon carnet de suivi
      </h2>
      {n > 0 ? (
        <p className={styles.carnetChiffre}>
          <span className={styles.carnetNombre}>{n}</span>
          <span className={styles.carnetLibelle}>{libelleNotees(n)}</span>
        </p>
      ) : (
        <p className={styles.carnetLibelle}>{CARNET_VIDE_7_JOURS}</p>
      )}
      {(onNoter || onOuvrirCarnet) && (
        <div className={styles.carnetActions}>
          {onNoter && (
            <button type="button" className="btn btn--primary" onClick={onNoter}>
              <Plus size={16} aria-hidden="true" />
              Noter une cigarette
            </button>
          )}
          {onOuvrirCarnet && (
            <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={onOuvrirCarnet}>
              Voir mon carnet
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
