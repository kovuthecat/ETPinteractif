import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { SITUATIONS } from '../../content/tabac/situations';
import { OUTILS, type Outil } from '../../content/tabac/outils';
import RespirationGuidee, { type SeanceRespiration } from '../../components/RespirationGuidee';
import { OUTILS_INTERACTIFS } from '../../features/tabac/boite-a-outils/outils-interactifs/registry';
import VagueCraving from '../../features/tabac/boite-a-outils/VagueCraving';
import GabaritJournal from '../../features/tabac/boite-a-outils/outils-interactifs/GabaritJournal';
import MinuteurGuide from '../../features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide';
import PlanSecours from '../../features/tabac/boite-a-outils/outils-interactifs/PlanSecours';
import Tirelire from '../../features/tabac/boite-a-outils/outils-interactifs/Tirelire';
import { AutreChose, EchelleEnvie, RevenirExercice } from '../envie/EcranEnvie';
import EnteteEnvie from '../envie/EnteteEnvie';
import FinEnvie from '../envie/FinEnvie';
import NoterPensee from '../envie/NoterPensee';
import { BlocFavoris, EtoileFavori, FAVORI_NON_GARDE, annonceFavori } from '../favoris/AffichageFavoris';
import { favorisAffichables } from '../favoris/favoris';
import { useFavoris } from '../favoris/useFavoris';
import { OUTIL_PENSEES_PIEGES, autresExercices, avecMesReponses } from '../outils/exerciceEnvie';
import {
  TITRE_MAINTENANT,
  TITRE_PROCHAINE_FOIS,
  presentationDans,
  rangerEnDeuxTemps,
  rangerPourSituations,
  tempsDans,
} from '../outils/tempsOutils';
import NommerDabord from '../envie/NommerDabord';
import { enregistrerGestes, sortirOutil, type EtatFin } from '../envie/parcours';
import ImagePatient from '../images/ImagePatient';
import { NOTER_MES_RAISONS, RAPPEL_MOT } from '../envie/textes';
import { TITRE_MODULE as TITRE_CRAINTES } from '../craintes/textes';
import { LIGNE_FORME_RAPIDE } from '../substituts/formeRapide';
import { lireRythme } from '../respirer/rythme';
import { BULLES_RESPIRER } from '../respirer/textes';
import envieStyles from '../envie/envie.module.css';
import CarteMesRaisons from '../motivations/CarteMesRaisons';
import { lireMotivations } from '../motivations/motivations';
import { reperesTirelire } from '../objectif/objectif';
import { cigarettesParJourAvant } from '../objectif/regles';
import { useObjectif } from '../objectif/useObjectif';
import { observations, outilsMisEnAvant } from '../tests/moteur';
import { useReponses } from '../tests/useReponses';
import Jouer from '../jouer/Jouer';
import { destinationRetour } from '../jouer/etat';
import Regarder from '../regarder/Regarder';
import MesPenseesPieges, { etapePrecedente, type Etape as EtapePensees } from '../pensees/MesPenseesPieges';
import { aUneReponseGardee, noterPensee } from '../pensees/pensees';
import AidesEnvie from './AidesEnvie';
import CadreOutil from './CadreOutil';
import { aUnDepart } from './depart';
import { enVoixPatient, libellePatient, nuances, outilPourApp, preuvePourApp } from './libellesPatient';
import { PHRASES, TITRE_RACINE_OUTILS, phraseDeSituation, sousTitrePhrase, trouverPhrase } from './phrases';
import { usePatientStore } from './usePatientStore';
import styles from './PatientSituations.module.css';

interface PatientSituationsProps {
  /**
   * Retour à Aujourd'hui. Plus lu par cet écran depuis P16/S5 (les deux boutons « ← Accueil » et
   * « ← Autre situation » ne font plus qu'un « ‹ Retour », qui ramène à l'écran d'où l'on vient) ;
   * gardé dans l'interface, `PatientApp` le passe encore.
   */
  onBack: () => void;
  /**
   * Navigation vers une autre vue de l'app patient (S7/OI11) : seul usage actuel, renvoyer
   * vers le carnet existant (`PatientCarnet`, dans Mon parcours) depuis l'outil « Une semaine
   * d'observation », sans dupliquer sa logique de persistance. Injectée par `PatientApp`.
   */
  onNavigate: (vue: 'carnet') => void;
  /**
   * Ouvre le guide des substituts de Comprendre (D39) : la suite de la carte « Traiter le manque —
   * les substituts », fiche de lecture sans outil à démarrer. Absent : la carte reste sans bouton.
   */
  onOuvrirGuideSubstituts?: () => void;
  /**
   * Sous-état de navigation porté par PatientApp (historique du navigateur) : la phrase de « Qu'est-ce
   * qui se passe ? » ouverte (identifiant de `PHRASES`, P18/S3), puis l'outil ouvert.
   */
  phrase?: string | null;
  /**
   * Une situation ouverte d'entrée : sa phrase s'ouvre, cette situation choisie comme nuance. Plus
   * passée par `PatientApp` depuis P18/S3 (la phrase s'ouvre d'un toucher, `phrase`) ; gardée pour
   * les rendus qui ouvrent l'écran sur une situation précise.
   */
  situation?: string | null;
  outil: string | null;
  /** Toucher une des sept phrases : son écran d'outils (P18/S3). */
  onOpenPhrase?: (id: string) => void;
  /** Plus lu depuis P18/S3 (une phrase ne déplie plus ses situations) ; gardé dans l'interface. */
  onOpenSituation?: (id: string) => void;
  onOpenOutil: (id: string) => void;
  onCloseOutil: () => void;
  onOtherSituation: () => void;
  /** Ouvre l'écran « Mes motivations » (sous-écran empilé de Mes outils). */
  onOpenMotivations: () => void;
  /**
   * Ouvre « Je dépasse mes craintes » (sous-écran empilé de Mes outils, P17/S7) : son entrée se tient
   * à côté de « Mes motivations », en tête de la racine. Absent : pas d'entrée.
   */
  onOpenCraintes?: () => void;
  /**
   * Mode envie (bouton « Envie », P7/S11, P16/S7) : sur l'exercice, l'échelle facultative en haut et
   * « Autre chose ? » en bas ; à la racine, une raison et les sept phrases. Faux par l'onglet Mes outils :
   * l'écran est celui d'avant.
   */
  envie?: boolean;
  /** Fin du parcours d'une envie (« Garder » ou « Pas maintenant ») : retour d'où l'on vient. */
  onFinEnvie?: () => void;
  /** « Autre chose ? » (mode envie) : l'exercice touché remplace celui en cours. */
  onChangerExercice?: (id: string) => void;
  /** « Dire ce qui se passe › » (mode envie) : les sept phrases, toujours en mode envie. */
  onDireCeQuiSePasse?: () => void;
  /**
   * « Revenir à mon exercice » (P18/S3, T3), sur les sept phrases et l'écran d'une phrase pendant une
   * envie : retour à l'exercice laissé. Absent (hors envie, ou rien à retrouver) : pas de bouton.
   */
  onRevenirExercice?: () => void;
  /**
   * Fin d'une envie, après « Pas cette fois » (P18/S5, planche 6) : « Noter cette cigarette dans mon
   * carnet ». L'écran passe le moment dit pendant l'envie (l'identifiant de la phrase choisie), s'il y en
   * a un ; l'appelant ferme l'envie et ouvre « Noter une cigarette » avec cette pastille touchée.
   */
  onNoterCigarette?: (moment?: string) => void;
  /**
   * Fin d'une envie, après « Pas cette fois » (P18/S5) : « Mon plan de secours › », proposé seulement à
   * qui a choisi « J'ai arrêté ». L'appelant ferme l'envie et ouvre le plan de secours (`OUTIL_ECART`).
   */
  onOuvrirPlanDeSecours?: () => void;
}

/** Mots du cadre commun d'un outil : définis avec lui (`CadreOutil.tsx`, P16/S2), inchangés. */
export { PIED_OUTIL, RETOUR_OUTIL } from './CadreOutil';

/**
 * Les outils dont l'exercice signale sa fin (P16/S2, liste fermée) : à cette fin, « J'ai terminé »
 * passe de la pastille au bouton plein. Les 4D et le minuteur de Bouger et de Surfer (`onFin`),
 * Respirer dans la page (`onFin`, P16/S7), Regarder hors envie (`surFin`) — pendant une envie, sa fin
 * vaut déjà « J'ai terminé ». « Mes pensées-pièges » pendant une envie (P19/S2) : la lecture de « Mes
 * réponses » vaut faite, elle signale sa fin à l'ouverture (hors envie, l'outil complet compte après un
 * geste, comme les autres). Les autres outils n'ont pas de fin définie : la pastille reste discrète
 * jusqu'au bout.
 */
export function signaleSaFin(outil: Outil, envie: boolean): boolean {
  if (outil.id === 'outil-regarder') return !envie;
  if (outil.id === OUTIL_PENSEES_PIEGES) return envie;
  return (
    outil.interactif === 'vague4d' ||
    outil.interactif === 'bouger' ||
    outil.interactif === 'surfer' ||
    outil.interactif === 'respiration'
  );
}

/** L'outil « Mes plans “SI… ALORS…” » : sa clé au magasin de l'app est son identifiant. */
export const OUTIL_PLANS = 'outil-si-alors';

/** L'outil « Mes raisons » (P17/S7) : la carte de Mes motivations, en outil à part. */
export const OUTIL_MES_RAISONS = 'outil-mes-raisons';

/** L'outil « Mes pensées-pièges » (P19/S2) : complet hors envie, « Mes réponses » en lecture pendant une envie. */
export { OUTIL_PENSEES_PIEGES };

/**
 * « Mes réponses » (P19/S2 ; décision du 2026-12-19, point 5) : en pleine envie, les cartes de « Mes
 * pensées-pièges » en lecture — rien à écrire, on les change dans Outils ; sans réponse gardée, l'état
 * vide de l'outil. Les renvois (Respirer, la tirelire) n'existent pas en lecture. La lecture vaut faite :
 * elle signale sa fin à l'ouverture (`onFin`), « J'ai terminé » compte sans geste.
 */
export function LectureMesReponses({ onFin }: { onFin?: () => void }) {
  const finRef = useRef(onFin);
  finRef.current = onFin;
  useEffect(() => {
    finRef.current?.();
  }, []);
  return <MesPenseesPieges mode="lecture" onOuvrirOutil={() => {}} />;
}

// à revalider (Thibault) : la phrase sous « Je dépasse mes craintes », à la racine de Mes outils
// (mots de la maquette P17/S4, planche 6).
export const SOUS_TITRE_CRAINTES = "Ce qu'on sait, ce qui aide.";

/**
 * « Mes raisons » ouvert (P17/S7 ; maquette P17/S4, planche 2 (b)) : la carte de Mes motivations, en
 * entier, lue à l'ouverture — on n'y écrit pas, elle n'a donc pas de « Modifier ». Sans raison notée :
 * la ligne d'avant, « Noter mes raisons », vers Mes motivations (L3-tenir-ajouts §K : aucun slogan ne
 * remplace une raison absente).
 */
export function OutilMesRaisons({ onNoter }: { onNoter: () => void }) {
  const [motivations] = useState(() => lireMotivations());
  if (motivations.raisons.length === 0) {
    return (
      <p className={envieStyles.ligneBas}>
        <button type="button" className={envieStyles.lien} onClick={onNoter}>
          {NOTER_MES_RAISONS}
        </button>
      </p>
    );
  }
  return <CarteMesRaisons motivations={motivations} />;
}

// à revalider (Thibault) : libellé du renvoi de la carte « Traiter le manque — les substituts » (D39).
export const VOIR_GUIDE_SUBSTITUTS = 'Voir le guide des substituts';
export function accuseOutil(titre: string): string {
  return `C'est noté : « ${titre} » compte dans Mon parcours.`;
}

/**
 * Picto d'un outil, propre à l'app patient : `IllustrationSlot` (src/features/tabac/components/)
 * reste évité (même raison que `FormeIllustration` dans `PatientSubstituts.tsx`), même si le fichier
 * importe `OUTILS_INTERACTIFS` (registre partagé sous `src/features/tabac/boite-a-outils/`) pour le
 * câblage générique des outils interactifs (G1). Cible `public/patient/illustrations/outils/<outil.id>.webp`
 * (l'id d'un `Outil` porte déjà le préfixe `outil-`), par `ImagePatient` : fondu, pas de réseau, adresse
 * unique (P20/S1). Repli texte neutre si l'image manque (cf. S4 « Si bloqué »).
 */
function OutilIllustration({ id, label }: { id: string; label: string }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    // Le titre de l'outil est écrit à côté : l'image est décorative (planche 7-A, D13).
    return (
      <div className={styles.illustrationFallback} aria-hidden="true">
        <span>{label}</span>
      </div>
    );
  }

  return (
    <ImagePatient
      famille="outils"
      nom={id}
      alt=""
      className={styles.illustration}
      onAbsente={() => setErrored(true)}
    />
  );
}

/**
 * Reformulation en voix patient du champ `Outil.proposition` (écrit en voix soignant,
 * cf. plans/aide-patient/index.md §Décisions n°5 : « comment le proposer » → « comment
 * faire »). Le texte source est déjà, pour la quasi-totalité des 14 outils, rédigé à
 * l'impératif « vous »/en « je » directement actionnable par le patient seul — le
 * cadrage à changer est donc surtout celui du *titre* de section (assuré par le rendu,
 * cf. plus bas « Comment faire »), pas le contenu lui-même.
 *
 * Seule exception retenue : `outil-journal`, dont la phrase de fin (« ce sont elles
 * qu'on équipera d'une parade ») porte un « on » de consultation partagée (soignant +
 * patient) qui n'a plus de sens quand le patient lit seul. Reformulée en adressage
 * direct, sans changer le sens clinique (même conseil : repérer ses situations à
 * risque pour leur préparer une parade).
 * // à revalider (Thibault) : reformulation voix patient ci-dessous.
 */
function commentFaire(outil: Outil): string {
  if (outil.id === 'outil-journal') {
    return outil.proposition.replace(
      "Vous verrez vos situations à risque se dessiner — ce sont elles qu'on équipera d'une parade.",
      'Vous verrez vos situations à risque se dessiner — ce sont elles que vous équiperez, une par une, d\'une parade.',
    );
  }
  return outil.proposition;
}

interface CarteOutilProps {
  outil: Outil;
  favori: boolean;
  onBasculerFavori: () => void;
  /** « Démarrer » : ouvre l'outil. N'est rendu que si l'outil a un départ (`aUnDepart`). */
  onDemarrer: () => void;
  /** Suite de la fiche « Traiter le manque — les substituts » (D39) ; absent : pas de bouton. */
  onOuvrirGuideSubstituts?: () => void;
  commentOuvert: boolean;
  onBasculerComment: () => void;
  /**
   * Une ligne sous le titre, quand l'outil se présente autrement d'ici (P18/S3 : « Casser la routine »
   * en « Maintenant », à un moment d'habitude — « Changer un détail, maintenant »). Absente : rien.
   */
  presentation?: string | null;
  /**
   * Pleine envie (P18/S6) : la carte des substituts dit d'abord qu'une forme rapide conseillée par un
   * professionnel, c'est le moment de la prendre. Absent ou faux : la carte est celle d'avant.
   */
  enEnvie?: boolean;
}

/**
 * La carte de l'outil en tête de l'écran d'une situation (planche 7-A) : titre, niveau de preuve s'il
 * en a un (un outil réservé à l'app peut n'en porter aucun : « Jouer », P13/S6), « Démarrer » sous
 * le titre, le principe, puis « Comment faire ⌄ » replié. Sans état : tout vient de l'écran.
 */
export function CarteOutil({
  outil: outilPartage,
  favori,
  onBasculerFavori,
  onDemarrer,
  onOuvrirGuideSubstituts,
  commentOuvert,
  onBasculerComment,
  presentation = null,
  enEnvie = false,
}: CarteOutilProps) {
  const outil = outilPourApp(outilPartage);
  const preuve = preuvePourApp(outil);
  return (
    <article className={`${styles.card} card`}>
      <div className={styles.cardHead}>
        <span className={styles.cardIllustration}>
          <OutilIllustration id={outil.id} label={outil.titre} />
        </span>
        <div className={styles.cardHeadText}>
          <h2 className={styles.cardTitre}>{outil.titre}</h2>
          {presentation && <p className={styles.presentation}>{presentation}</p>}
          {preuve && <p className={styles.preuve}>{preuve}</p>}
        </div>
        <EtoileFavori titre={outil.titre} favori={favori} onBasculer={onBasculerFavori} />
      </div>
      {aUnDepart(outil) && (
        <button type="button" className={`btn btn--primary ${styles.demarrer}`} onClick={onDemarrer}>
          <Play size={16} aria-hidden="true" />
          Démarrer
        </button>
      )}
      {/* Pleine envie, sur la carte des substituts (P18/S6) : la forme rapide d'abord, avant le guide. */}
      {enEnvie && outil.renvoi?.id === 'substituts' && (
        <p className={styles.principe} data-substituts="forme-rapide">
          {LIGNE_FORME_RAPIDE}
        </p>
      )}
      {/* Fiche de lecture sans outil (D39) : sa suite est le guide des substituts de Comprendre. */}
      {!outil.interactif && outil.renvoi?.id === 'substituts' && onOuvrirGuideSubstituts && (
        <button type="button" className={`btn btn--primary ${styles.demarrer}`} onClick={onOuvrirGuideSubstituts}>
          {VOIR_GUIDE_SUBSTITUTS}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
      <p className={styles.principe}>{outil.principe}</p>
      <button
        type="button"
        className={styles.commentFaireBtn}
        aria-expanded={commentOuvert}
        onClick={onBasculerComment}
      >
        Comment faire
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {commentOuvert && <p className={styles.commentFaire}>{commentFaire(outil)}</p>}
    </article>
  );
}

interface ListePhrasesProps {
  /** Toucher une phrase ouvre son écran d'outils, par son identifiant (P18/S3). */
  onOuvrir: (id: string) => void;
}

/**
 * Les sept phrases de la racine de Mes outils (P16/S5, T2 ; planche 4) : une ligne chacune, avec son
 * icône et, en petit, ses nuances en voix patient (`sousTitrePhrase`). Un seul toucher (P18/S3,
 * planche 7) : la phrase ouvre directement ses outils — plus de dépliage de ses situations. Sans état.
 */
export function ListePhrases({ onOuvrir }: ListePhrasesProps) {
  return (
    <ul className={styles.phrases}>
      {PHRASES.map((p) => {
        const Icone = p.icone;
        return (
          <li key={p.id} className={styles.phrase}>
            <button type="button" className={styles.phraseBtn} onClick={() => onOuvrir(p.id)}>
              <span className={`${styles.phraseIcone} ${styles[`ton_${p.ton}`]}`} aria-hidden="true">
                <Icone size={22} />
              </span>
              <span className={styles.phraseTexte}>
                <span className={styles.phraseTitre}>{p.phrase}</span>
                <small className={styles.phraseSous}>{sousTitrePhrase(p)}</small>
              </span>
              <ChevronRight size={20} aria-hidden="true" className={styles.phraseChevron} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

// à revalider (Thibault) : la pastille qui garde tous les outils de la phrase (mot de la planche 7), et
// le nom du groupe des pastilles, lu par le lecteur d'écran.
export const TOUT = 'Tout';
export const NOM_NUANCES = 'Préciser ce qui se passe';

interface NuancesPhraseProps {
  /** Les nuances de la phrase (identifiants de situations), dans son ordre. */
  nuances: readonly string[];
  /** La nuance choisie, ou `null` : « Tout ». */
  choisie: string | null;
  onChoisir: (id: string | null) => void;
}

/**
 * Les nuances d'une phrase en pastilles facultatives (P18/S3, planche 7) : « Tout » choisi d'entrée,
 * puis une pastille par situation, en voix patient. Une pastille touchée réduit la liste à sa
 * situation ; « Tout » la rend entière. Boutons à bascule (`aria-pressed`) : une seule pressée.
 */
export function NuancesPhrase({ nuances: ids, choisie, onChoisir }: NuancesPhraseProps) {
  return (
    <div className={styles.nuances} role="group" aria-label={NOM_NUANCES}>
      <button type="button" className={styles.nuance} aria-pressed={choisie === null} onClick={() => onChoisir(null)}>
        {TOUT}
      </button>
      {ids.map((id) => (
        <button
          key={id}
          type="button"
          className={styles.nuance}
          aria-pressed={choisie === id}
          onClick={() => onChoisir(id)}
        >
          {libellePatient(id)}
        </button>
      ))}
    </div>
  );
}

/** « Si j'ai un écart » (P18/S3, planche 8) : l'outil que l'entrée directe de la racine ouvre. */
export const OUTIL_ECART = 'outil-faux-pas';
// à revalider (Thibault) : titre (mots de la planche 8) et phrase de l'entrée « Si j'ai un écart ».
export const TITRE_ECART = "Si j'ai un écart";
export const SOUS_TITRE_ECART = 'Le plan de secours.';

// à revalider (Thibault) : titre de la liste complète, en bas de la racine (mots de la planche 8).
export const TOUS_LES_OUTILS = 'Tous les outils';

interface TousLesOutilsProps {
  /** Dépliée ? Repliée à l'arrivée. */
  ouvert: boolean;
  onBasculer: () => void;
  /** Toucher un outil l'ouvre seul (comme « Pour vous » ou « Mes favoris »). */
  onOuvrir: (id: string) => void;
}

/**
 * « Tous les outils » (P18/S3, planche 8), en bas de la racine de Mes outils : un bouton qui déplie
 * (`aria-expanded`), puis tous les outils de `OUTILS`, rangés en deux temps — « Maintenant », puis
 * « Pour la prochaine fois » —, en lignes de titres entiers. Sans état : tout vient de l'écran.
 */
export function TousLesOutils({ ouvert, onBasculer, onOuvrir }: TousLesOutilsProps) {
  const { maintenant, prochaineFois } = rangerEnDeuxTemps(OUTILS);
  const temps: ReadonlyArray<readonly [string, string, readonly Outil[]]> = [
    ['tous-maintenant', TITRE_MAINTENANT, maintenant],
    ['tous-prochaine-fois', TITRE_PROCHAINE_FOIS, prochaineFois],
  ];
  return (
    <section className={styles.tous}>
      <h2 className={styles.tousTitre}>
        <button
          type="button"
          className={styles.tousBtn}
          aria-expanded={ouvert}
          aria-controls="tous-les-outils"
          onClick={onBasculer}
        >
          {TOUS_LES_OUTILS}
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </h2>
      {ouvert && (
        <div id="tous-les-outils" className={styles.tousCorps}>
          {temps.map(([id, titre, outils]) => (
            <section key={id} className={styles.temps} aria-labelledby={id}>
              <p className="eyebrow" id={id}>
                {titre}
              </p>
              <ul className={styles.autresListe}>
                {outils.map((outil) => (
                  <li key={outil.id}>
                    <button type="button" className={styles.autreIdee} onClick={() => onOuvrir(outil.id)}>
                      <span>{outil.titre}</span>
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * Écran patient de Mes outils (plans/aide-patient/S4.md, T4 ; refait en P16/S5, puis P18/S3) : sept
 * phrases à la première personne (`phrases.ts`) ; une phrase touchée ouvre d'emblée les outils réunis
 * de ses situations (parmi les 20 de `situations.ts`), avec ses nuances en pastilles facultatives,
 * rangés en deux temps — « Maintenant », puis « Pour la prochaine fois » (`../outils/tempsOutils.ts`).
 * Les outils adaptés aux situations viennent du mapping `Outil.situations` ∪ `Outil.transverse` (même règle que la
 * consultation — cf. `BoiteAOutilsModule.tsx`, non importé). v1 patient était « lecture
 * seule » sauf l'outil `outil-respiration` (E6, plans/revue-chrome-2026-07/S15.md).
 *
 * Cadrage étendu (G1, plans/outils-interactifs-2026-07/index.md « Gates » — TRANCHÉ
 * 2026-07-21) : **tous** les outils interactifs (registre `OUTILS_INTERACTIFS`) sont
 * désormais exposés côté patient, persistés en local (`usePatientStore`) — plus de cas
 * spécial pour la respiration, elle devient une entrée générique du registre comme les
 * autres.
 */
export default function PatientSituations({
  onNavigate,
  onOuvrirGuideSubstituts,
  phrase: phraseId = null,
  situation: situationDentree = null,
  outil: activeOutilId,
  onOpenPhrase,
  onOpenOutil,
  onCloseOutil,
  onOtherSituation,
  onOpenMotivations,
  onOpenCraintes,
  envie = false,
  onFinEnvie,
  onChangerExercice,
  onDireCeQuiSePasse,
  onRevenirExercice,
  onNoterCigarette,
  onOuvrirPlanDeSecours,
}: PatientSituationsProps) {
  // Outil dont le détail complet est déplié (S8, plans/recette-outils-2026-08, gate G-densite) :
  // avant cette session, TOUS les outils adaptés à une situation s'affichaient dépliés d'un
  // coup — jusqu'à 8 cartes complètes, 5,7 écrans de défilement sur mobile pour « Envie
  // irrépressible » (constat recette navigateur 2026-08-06), l'inverse du registre attendu pour
  // un patient en situation de crise. `null` résout vers le PREMIER outil de la liste (le plus
  // pertinent, déjà trié par `selectionnerOutilsPertinents`) : c'est lui qui reste déplié par
  // défaut, pour ne pas coûter de geste supplémentaire sur le cas le plus probable. Les autres
  // outils sont accessibles en un tap via la rangée de vignettes.
  const [selectedOutilId, setSelectedOutilId] = useState<string | null>(null);
  // « Comment faire ⌄ » (planche 7-A) : replié à l'arrivée sur la carte d'un outil, pour que son
  // bouton « Démarrer » tienne dans le premier écran. Vaut pour l'outil dont l'identifiant est noté.
  const [commentOuvertPour, setCommentOuvertPour] = useState<string | null>(null);
  // La phrase ouverte (P18/S3) : par son identifiant (la navigation), sinon par une situation donnée
  // d'entrée, qui devient alors la nuance choisie. Introuvable : la racine.
  const phraseCourante =
    (phraseId ? trouverPhrase(phraseId) : undefined) ??
    (situationDentree ? phraseDeSituation(situationDentree) : undefined) ??
    null;
  // La nuance choisie dans la phrase (une pastille), ou `null` pour « Tout » ; `undefined` tant que
  // personne n'a touché une pastille (la situation d'entrée, s'il y en a une). État d'écran, jamais
  // enregistré ; une nuance qui n'est pas de la phrase ouverte vaut « Tout ».
  const [nuanceTouchee, setNuanceTouchee] = useState<string | null | undefined>(undefined);
  // « Tous les outils » (P18/S3), replié à l'arrivée sur la racine ; état d'écran, jamais enregistré.
  const [tousOuverts, setTousOuverts] = useState(false);
  const nuanceVoulue = nuanceTouchee === undefined ? situationDentree : nuanceTouchee;
  const nuance = phraseCourante && nuanceVoulue && phraseCourante.situations.includes(nuanceVoulue) ? nuanceVoulue : null;
  const patientStore = usePatientStore();
  // Mon objectif, en lecture seule : les chiffres de départ de la tirelire (planche 6-A). Elle ne
  // l'écrit jamais.
  const { etat: objectif } = useObjectif();

  // Sortie d'un outil hors envie (planche 1-A) : arrivée en haut de l'écran d'arrivée, focus sur son
  // titre (D9), et après « J'ai terminé », une ligne « C'est noté » (D4) sur l'écran où l'on arrive
  // (`ecran` : la phrase, ou `null` pour la racine). `sorties` compte les sorties ; l'accusé vit
  // le temps de l'écran, jamais enregistré, et tombe dès qu'on ouvre autre chose.
  const [sorties, setSorties] = useState(0);
  const [accuse, setAccuse] = useState<{ titre: string; ecran: string | null } | null>(null);
  const ecranCourant = phraseCourante?.id ?? null;
  const accuseIci = accuse !== null && accuse.ecran === ecranCourant && activeOutilId === null ? accuse.titre : null;
  const titreArriveeRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (sorties === 0 || activeOutilId !== null) return;
    titreArriveeRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    // La restauration du défilement par le navigateur (« précédent ») peut passer après : on recommence.
    const id = window.requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => window.cancelAnimationFrame(id);
  }, [sorties, activeOutilId]);
  const ouvrirOutil = (id: string) => {
    // Respirer ouvert à neuf (une carte, un geste des 4D) : il ne reprend pas la séance d'avant.
    if (id === 'outil-respiration') seanceRespirer.current = null;
    setAccuse(null);
    onOpenOutil(id);
  };
  const ouvrirPhrase = (id: string) => {
    // Pendant une envie, la phrase touchée dit ce qui se passe : elle est gardée le temps de l'envie
    // (« Revenir à mon exercice » ne l'efface pas) pour pré-toucher le moment du carnet à la fin (P18/S5).
    // Dernière phrase touchée = celle qui compte. Hors envie, rien n'est gardé.
    if (envie) setMomentChoisi(id);
    setAccuse(null);
    // Une autre phrase repart de « Tout » et de ses cartes de tête : les choix faits sur la précédente
    // ne la suivent pas.
    setSelectedOutilId(null);
    setNuanceTouchee(null);
    onOpenPhrase?.(id);
  };
  const choisirNuance = (id: string | null) => {
    setNuanceTouchee(id);
    // La liste change : on repart de ses cartes de tête.
    setSelectedOutilId(null);
  };

  // Mode envie (P7/S11) : raisons lues dans Mes motivations (lecture seule) ; chiffre de l'échelle
  // d'avant (P16/S7 : facultative, sur l'exercice) gardé en mémoire le temps de l'envie — d'un exercice
  // à l'autre par « Autre chose ? » —, jamais enregistré (L3-tenir-ajouts.md §S). `null` : pas touchée.
  const [raisons] = useState<string[]>(() => (envie ? lireMotivations().raisons : []));
  const [avant, setAvant] = useState<number | null>(null);
  // Fin d'une envie en cours (après la sortie d'un outil ouvert en mode envie), et mot nommé
  // avant « Surfer sur l'envie » : en mémoire le temps de l'écran, jamais enregistrés.
  const [fin, setFin] = useState<EtatFin | null>(null);
  // La phrase choisie pendant l'envie (identifiant de `PHRASES`), ou `null` : elle suit l'envie jusqu'à sa
  // fin, où « Noter cette cigarette » la passe au carnet (P18/S5). Même durée de vie que `avant` : l'écran
  // reste monté d'une entrée à l'autre de l'envie ; jamais enregistrée.
  const [momentChoisi, setMomentChoisi] = useState<string | null>(null);
  const [nomme, setNomme] = useState<{ outil: string; mot: string | null } | null>(null);
  // « Jouer » (P13/S6) : le jeu ouvert, ou `null` pour l'écran de choix. Tenu ici parce que la barre
  // du cadre porte « Retour », qui ramène d'un jeu à l'écran de choix (Forme arrêtée, planche 1).
  // En mémoire le temps de l'outil, jamais enregistré.
  const [jeuJouer, setJeuJouer] = useState<string | null>(null);
  // « Regarder » (P15/S8) : l'animation ouverte, ou `null` pour l'écran de choix — même raison, même
  // durée de vie que `jeuJouer` (L3-regarder, Forme arrêtée, planche 1).
  const [animRegarder, setAnimRegarder] = useState<string | null>(null);
  // « Mes pensées-pièges » (P19/S2) : l'écran de l'outil (choisir, répondre à la pensée n, cartes), ou
  // `null` tant que personne n'y a bougé (l'outil part alors de son écran de départ). Tenu ici, comme
  // `jeuJouer` : le « ‹ » de la barre ramène à l'écran précédent (`etapePrecedente`) avant de sortir.
  // En mémoire le temps de l'outil, jamais enregistré.
  const [etapePensees, setEtapePensees] = useState<EtapePensees | null>(null);
  // Fin de l'exercice atteinte (P16/S2) : l'identifiant de l'outil dont l'exercice a signalé sa fin,
  // ou `null`. Vaut pour cet outil seul : un autre outil ouvert repart de la pastille. État d'écran,
  // jamais enregistré.
  const [finPour, setFinPour] = useState<string | null>(null);
  // « Noter une pensée-piège » en pleine envie (P21/S2) — états d'écran, jamais écrits :
  //  - `penseeNoteePour` : l'outil pendant lequel une pensée a été gardée ; la ligne « Pensée notée… »
  //    remplace le bouton quand l'outil ouvert a cet identifiant. Attachée à l'exercice (décision du
  //    2026-12-20) : « Dire ce qui se passe » puis « Revenir à mon exercice » la retrouve ; un autre
  //    exercice montre le bouton. Remise à zéro à la fin de l'envie (`sortir`) ; une nouvelle envie
  //    remonte l'écran.
  //  - `fenetrePensee` : l'outil dont la fenêtre est ouverte, ou `null`.
  //  - `finRetenue` : une fin automatique de l'exercice (« Regarder » au bout de sa séquence) arrivée
  //    fenêtre ouverte — jouée tout de suite, elle démonterait la fenêtre et son brouillon. Elle est jouée
  //    à « Garder » ou « Fermer ». Une référence, pas un état : la fermeture lit toujours la dernière valeur.
  const [penseeNoteePour, setPenseeNoteePour] = useState<string | null>(null);
  const [fenetrePensee, setFenetrePensee] = useState<string | null>(null);
  const finRetenue = useRef(false);
  // « Voir le geste » (P23/S5) : l'outil dont la fenêtre des formes rapides est ouverte, ou `null`. Même
  // règle que `fenetrePensee` : une fin automatique attend sa fermeture.
  const [fenetreGeste, setFenetreGeste] = useState<string | null>(null);
  // Respirer pendant une envie (P22/S5) : où en est la séance, pour la retrouver au retour de « Dire ce
  // qui se passe » (l'écran des phrases démonte l'exercice). Une référence : elle change chaque seconde
  // et ne redessine rien ici. En mémoire le temps de l'envie, jamais enregistrée.
  const seanceRespirer = useRef<SeanceRespiration | null>(null);
  // Outil quitté par le geste « précédent » du navigateur : le mot nommé, le jeu, l'animation ouverts,
  // la fin atteinte et la fenêtre de la pensée partent avec lui.
  useEffect(() => {
    if (activeOutilId === null) {
      setNomme(null);
      setJeuJouer(null);
      setAnimRegarder(null);
      setEtapePensees(null);
      setFinPour(null);
      setFenetrePensee(null);
      setFenetreGeste(null);
      finRetenue.current = false;
    }
  }, [activeOutilId]);

  // « Pour vous » : outils liés à une observation tirée des réponses. L'ordre vient de `moteur.ts`
  // (outils liés en tête) ; on ne garde ici que les liés, la liste des situations reste entière.
  const { valeurs } = useReponses();
  const observationsPatient = observations(valeurs);
  const idsLies = new Set(observationsPatient.flatMap((o) => o.outils));
  const pourVous = outilsMisEnAvant(observationsPatient).filter((o) => idsLies.has(o.id));

  // Favoris (P12/S10) : « Pour vous » se calcule sans les lire ; « Mes favoris » montre les favoris moins
  // ceux que « Pour vous » propose à ce moment (« Pour vous » est au-dessus). Marquer un favori n'est
  // pas un outil essayé : seul « J'ai terminé » compte (`sortir`).
  const { favoris, estFavori, basculer } = useFavoris();
  const favorisListe = favorisAffichables(
    favoris,
    pourVous.map((o) => o.id),
  );
  // Ce qu'annonce la zone `role="status"` après un appui, et — une fois — que le stockage n'a pas pu garder le favori.
  const [texteAnnonce, setTexteAnnonce] = useState('');
  const [favoriNonGarde, setFavoriNonGarde] = useState(false);
  const basculerFavori = (outil: Outil) => {
    const ajoute = !estFavori(outil.id);
    if (!basculer(outil.id).ok) setFavoriNonGarde(true);
    setTexteAnnonce(annonceFavori(outil.titre, ajoute));
  };
  const zoneFavoris = (
    <>
      {/* Hors du flux (`.annonce`) : annoncée au lecteur d'écran, sans laisser d'espace à l'écran. */}
      <p className={styles.annonce} role="status">
        {texteAnnonce}
      </p>
      {favoriNonGarde && (
        <p className={styles.avertissement} role="status">
          {FAVORI_NON_GARDE}
        </p>
      )}
    </>
  );

  // Outil ouvert directement, sans phrase choisie (lien depuis un autre écran). Un identifiant
  // inconnu n'ouvre rien : on retombe sur la racine de Mes outils, sans erreur.
  const outilDirect =
    !phraseCourante && activeOutilId ? (OUTILS.find((o) => o.id === activeOutilId) ?? null) : null;

  // Fin d'une envie : remplace l'outil jusqu'au bout du parcours, puis ramène la personne d'où
  // elle est partie (PatientApp) — le mode envie s'arrête là.
  if (envie && fin) {
    return (
      <div className={`${styles.screen} ${styles.portee}`}>
        <FinEnvie
          depart={fin}
          onFini={() => {
            setFin(null);
            onFinEnvie?.();
          }}
          momentChoisi={momentChoisi ?? undefined}
          onNoterCigarette={onNoterCigarette}
          // « Mon plan de secours › » pour « J'ai arrêté » seulement (planche 6).
          onPlanDeSecours={objectif.objectif === 'arrete' && onOuvrirPlanDeSecours ? onOuvrirPlanDeSecours : undefined}
        />
      </div>
    );
  }

  if (phraseCourante || outilDirect) {
    // Les situations de l'écran (P18/S3, planche 7) : celle de la nuance choisie, sinon toutes celles
    // de la phrase — ses outils réunis, chacun une fois.
    const defs = (ids: readonly string[]) =>
      ids.flatMap((id) => {
        const def = SITUATIONS.find((s) => s.id === id);
        return def ? [def] : [];
      });
    const situationsEcran = phraseCourante ? defs(nuance ? [nuance] : phraseCourante.situations) : [];
    // Ce que reçoit un outil ouvert d'ici (le « SI » des plans, par exemple) : la nuance choisie, sinon
    // les nuances de la phrase — en voix patient.
    const situationsOutil = phraseCourante
      ? defs(nuance ? [nuance] : nuances(phraseCourante.situations)).map(enVoixPatient)
      : [];
    // Deux temps (P16/S5) : « Maintenant » d'abord, « Pour la prochaine fois » ensuite. Pertinence par
    // pilier (E4) : la sélection et le tri de la consultation, sur les situations de l'écran, puis le
    // rangement de l'app selon d'où l'on vient (P18/S3, `rangerPourSituations` : ajouts, « Casser la
    // routine » aux moments d'habitude, l'outil propre en tête). Le premier outil de « Maintenant »
    // prend la carte avec « Démarrer » ; si « Maintenant » est vide, c'est le premier de « Pour la
    // prochaine fois ». Toucher une ligne la met en carte en tête de son temps.
    const idsEcran = situationsEcran.map((s) => s.id);
    const { maintenant, prochaineFois } = outilDirect
      ? rangerEnDeuxTemps([outilDirect])
      : rangerPourSituations(OUTILS, situationsEcran);
    const outilsAdaptes = [...maintenant, ...prochaineFois];
    const choisi = outilsAdaptes.find((o) => o.id === selectedOutilId) ?? null;
    const carteMaintenant =
      choisi && tempsDans(choisi.id, idsEcran) === 'maintenant' ? choisi : (maintenant[0] ?? null);
    const cartePlusTard =
      choisi && tempsDans(choisi.id, idsEcran) === 'prochaine-fois'
        ? choisi
        : maintenant.length === 0
          ? (prochaineFois[0] ?? null)
          : null;
    // Un outil ouvert depuis un autre (P18/S4 : les gestes des 4D — Respirer, Jouer, Regarder) peut ne
    // pas être de la phrase : on le prend alors dans tous les outils, plutôt que de retomber sur la liste.
    const outilOuvert = activeOutilId
      ? (outilsAdaptes.find((o) => o.id === activeOutilId) ?? OUTILS.find((o) => o.id === activeOutilId) ?? null)
      : null;
    // Avec ses textes de l'app (P23/S5) : l'outil partagé affiche le `principe` qu'on lui donne.
    const activeOutil = outilOuvert && outilPourApp(outilOuvert);
    const ActiveOutilComponent = activeOutil?.interactif
      ? OUTILS_INTERACTIFS[activeOutil.interactif]
      : undefined;

    // Un seul « ‹ Retour » (P16/S5, planche 5) : il ramène à l'écran d'où l'on vient — la racine de Mes
    // outils depuis une situation, l'écran d'origine depuis un outil ouvert directement (à revalider
    // (Thibault) : le mot « Retour »).
    const backRow = (
      <div className={styles.backRow}>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => {
            if (outilDirect) {
              onCloseOutil();
              return;
            }
            setSelectedOutilId(null);
            setAccuse(null);
            onOtherSituation();
          }}
        >
          <ChevronLeft size={18} aria-hidden="true" />
          Retour
        </button>
        {/* Pendant une envie, la barre du bas cachée (P18/S3, T3) : retour direct à l'exercice laissé. */}
        {envie && onRevenirExercice && <RevenirExercice onRevenir={onRevenirExercice} />}
      </div>
    );

    /**
     * Un temps de l'écran (« Maintenant », « Pour la prochaine fois ») : son titre, la carte avec
     * « Démarrer » s'il y en a une, puis les autres outils en lignes. Un temps vide ne montre rien, pas
     * même son titre. Pour un outil ouvert directement, pas de titre : il est seul.
     */
    const blocTemps = (
      titre: string,
      id: string,
      outilsDuTemps: readonly Outil[],
      carte: Outil | null,
      versLeHaut: boolean,
    ) => {
      if (outilsDuTemps.length === 0) return null;
      const lignes = outilsDuTemps.filter((o) => o.id !== carte?.id);
      return (
        <section className={styles.temps} aria-labelledby={outilDirect ? undefined : id}>
          {!outilDirect && (
            <p className="eyebrow" id={id}>
              {titre}
            </p>
          )}
          {carte && (
            <CarteOutil
              outil={carte}
              favori={estFavori(carte.id)}
              onBasculerFavori={() => basculerFavori(carte)}
              onDemarrer={() => ouvrirOutil(carte.id)}
              onOuvrirGuideSubstituts={onOuvrirGuideSubstituts}
              commentOuvert={commentOuvertPour === carte.id}
              onBasculerComment={() => setCommentOuvertPour(commentOuvertPour === carte.id ? null : carte.id)}
              presentation={presentationDans(carte.id, idsEcran)}
              enEnvie={envie}
            />
          )}
          {/* Les autres outils du temps : une liste de titres entiers, à 14 px au moins (D10) ; en
              choisir un le met en carte, en tête de son temps. */}
          {lignes.length > 0 && (
            <ul className={styles.autresListe}>
              {lignes.map((outil) => (
                <li key={outil.id}>
                  <button
                    type="button"
                    className={styles.autreIdee}
                    onClick={() => {
                      setSelectedOutilId(outil.id);
                      // La carte de « Maintenant » est en haut de l'écran ; celle de « Pour la prochaine
                      // fois » apparaît là où l'on a touché.
                      if (versLeHaut) window.scrollTo(0, 0);
                    }}
                  >
                    <span>{outil.titre}</span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      );
    };

    /**
     * Sortie d'un outil (P7/S11) : « J'ai terminé » (l'outil compte) ou le retour (ne compte pas).
     * Hors envie, on revient à la liste — en haut, focus sur le titre, « C'est noté » après « J'ai
     * terminé » (planche 1-A) ; en mode envie, la fin d'envie remplace l'outil.
     */
    const sortir = (termine: boolean) => {
      if (!activeOutil) return;
      const pas = sortirOutil({ outilId: activeOutil.id, termine, envie, avant });
      enregistrerGestes(pas.gestes);
      setNomme(null);
      setJeuJouer(null);
      setAnimRegarder(null);
      // Seulement en quittant l'outil lui-même : un outil ouvert depuis une de ses réponses (Respirer, la
      // tirelire) s'empile dessus, et « ‹ » doit ramener à l'écran de réponse laissé.
      if (activeOutil.id === OUTIL_PENSEES_PIEGES) setEtapePensees(null);
      setFinPour(null);
      // La pensée notée et sa fenêtre ne survivent pas à l'exercice (P21/S2).
      setPenseeNoteePour(null);
      setFenetrePensee(null);
      setFenetreGeste(null);
      finRetenue.current = false;
      seanceRespirer.current = null;
      if (pas.etat.etape === 'fini') {
        setAccuse(termine ? { titre: activeOutil.titre, ecran: ecranCourant } : null);
        setSorties((n) => n + 1);
        onCloseOutil();
      } else setFin(pas.etat);
    };
    const fermer = () => sortir(false);
    /**
     * « ‹ Retour » de la barre : sort sans compter ; dans « Jouer », un jeu ouvert ramène d'abord à
     * l'écran de choix, sans rien compter non plus (Forme arrêtée, planche 1) — de même, dans
     * « Regarder », une animation ouverte (L3-regarder, Forme arrêtée, planche 1). Dans « Mes
     * pensées-pièges » (P19/S2), l'écran précédent de l'outil (deuxième pensée → première → choisir),
     * puis la sortie.
     */
    const retour = () => {
      const pensees = activeOutil?.id === OUTIL_PENSEES_PIEGES && etapePensees ? etapePrecedente(etapePensees) : null;
      if (activeOutil?.id === 'outil-jouer' && destinationRetour(jeuJouer) === 'choix') setJeuJouer(null);
      else if (activeOutil?.id === 'outil-regarder' && animRegarder !== null) setAnimRegarder(null);
      else if (pensees) setEtapePensees(pensees);
      else sortir(false);
    };

    /**
     * Cadre commun d'un outil dans l'app (`CadreOutil`, P16/S2, planche 6) : plein écran, le « ‹ » rond
     * (sort sans compter) en haut, « J'ai terminé » en bas — pastille discrète, puis bouton plein quand
     * l'exercice a signalé sa fin. Il ne compte qu'après un geste dans l'outil (P18/S4 : le cadre choisit
     * `onTerminer` ou `onFermer`).
     */
    /**
     * Quitter l'exercice en cours sans « J'ai terminé », pendant une envie (« Autre chose ? », « Dire ce
     * qui se passe ») : il ne compte pas, et la fin d'envie ne vient pas — elle viendra à la sortie du
     * dernier exercice. Ce que l'exercice tenait (mot nommé, jeu, animation, fin atteinte) part avec lui ;
     * l'échelle, elle, garde sa valeur.
     */
    const quitterSansFin = () => {
      setNomme(null);
      setJeuJouer(null);
      setAnimRegarder(null);
      setEtapePensees(null);
      setFinPour(null);
    };
    // « Autre chose ? » : la liste de base, puis « Mes réponses » juste après « Mes raisons » dès qu'une
    // réponse est gardée (P19/S2) — absente quand « Mes pensées-pièges » est l'outil ouvert.
    const autres = envie
      ? avecMesReponses(autresExercices(activeOutilId ?? '', favoris, OUTILS), activeOutilId ?? '', aUneReponseGardee())
      : [];
    // « Noter une pensée-piège » (P21/S2) : la fenêtre de l'outil ouvert, et une fin automatique de
    // l'exercice retenue tant qu'elle est ouverte, jouée à sa fermeture (« Garder » ou « Fermer »).
    const fenetreIci = fenetrePensee !== null && fenetrePensee === activeOutil?.id;
    // « Voir le geste » (P23/S5) suit la même règle.
    const gesteIci = fenetreGeste !== null && fenetreGeste === activeOutil?.id;
    const finAutomatique = () => {
      if (fenetreIci || gesteIci) finRetenue.current = true;
      else sortir(true);
    };
    const fermerFenetre = () => {
      const jouerLaFin = finRetenue.current;
      finRetenue.current = false;
      setFenetrePensee(null);
      setFenetreGeste(null);
      if (jouerLaFin) sortir(true);
    };
    // La forme rapide, son geste et mes plans, avant l'exercice (P23/S5). Dans l'outil des plans, la liste
    // est déjà en haut de l'outil : elle n'est pas répétée. Une valeur abîmée au stockage vaut « aucun plan ».
    const aidesIci = (outil: Outil) => {
      const plans = outil.id === OUTIL_PLANS ? [] : patientStore.get(OUTIL_PLANS);
      return (
        <AidesEnvie
          plans={Array.isArray(plans) ? plans.filter((p) => typeof p === 'string') : []}
          gesteOuvert={gesteIci}
          onVoirGeste={() => {
            finRetenue.current = false;
            setFenetreGeste(outil.id);
          }}
          onFermerGeste={fermerFenetre}
        />
      );
    };
    const noterPenseeIci = (outil: Outil) => (
      <NoterPensee
        notee={penseeNoteePour === outil.id}
        ouvert={fenetreIci}
        onOuvrir={() => {
          finRetenue.current = false;
          setFenetrePensee(outil.id);
        }}
        onFermer={fermerFenetre}
        onGarder={(texte) => {
          noterPensee(texte);
          setPenseeNoteePour(outil.id);
          fermerFenetre();
        }}
      />
    );
    const cadreOutil = (outil: Outil, contenu: ReactNode) => (
      <CadreOutil
        outil={outil}
        favori={estFavori(outil.id)}
        onBasculerFavori={() => basculerFavori(outil)}
        onRetour={retour}
        onTerminer={() => sortir(true)}
        onFermer={fermer}
        finAtteinte={finPour === outil.id}
        zoneFavoris={zoneFavoris}
        // Pendant une envie (P16/S7, planche 3) : l'échelle facultative en haut, « Autre chose ? » en bas.
        // Au-dessus de l'échelle (P23/S5), la forme rapide et mes plans.
        // Sous l'échelle (P21/S2, planche 1-A), « Noter une pensée-piège » : hors de la zone de l'outil,
        // il ne compte pas un geste de l'exercice.
        enTete={
          envie ? (
            <div className={styles.enTeteEnvie}>
              {aidesIci(outil)}
              <EchelleEnvie valeur={avant} onChoisir={setAvant} />
              {noterPenseeIci(outil)}
            </div>
          ) : undefined
        }
        pied={
          envie ? (
            <AutreChose
              exercices={autres}
              favoris={favoris}
              onChanger={(id) => {
                quitterSansFin();
                // Un autre exercice : Respirer, s'il revient, repart du début.
                seanceRespirer.current = null;
                // Changer d'exercice finit celui-ci : le suivant (et celui-ci, s'il revient) montre le bouton.
                setPenseeNoteePour(null);
                onChangerExercice?.(id);
              }}
              onDire={() => {
                quitterSansFin();
                onDireCeQuiSePasse?.();
              }}
            />
          ) : undefined
        }
      >
        {contenu}
      </CadreOutil>
    );
    // Rappel de fin passé à l'exercice (P16/S2) : seulement pour un outil de la liste fermée
    // (`signaleSaFin`) ; pour les autres, aucun rappel, la pastille reste discrète.
    const idOuvert = activeOutil?.id ?? null;
    const signalerFin =
      activeOutil && idOuvert !== null && signaleSaFin(activeOutil, envie) ? () => setFinPour(idOuvert) : undefined;

    // Outil actif (S1/RP1, parité consultation) : l'outil REMPLACE la vue de la situation
    // (early return), au lieu de se monter sous la liste — sinon il finissait hors écran et
    // « Démarrer » semblait ne rien faire (cf. BoiteAOutilsModule.tsx, même schéma).
    // Journal (S7/OI11, Gate G5) : câblage direct plutôt que via `ActiveOutilComponent` (typé
    // `OutilInteractifProps` par le registre, sans `onOuvrirCarnet`) — c'est le seul outil qui
    // a besoin de naviguer vers une autre vue de l'app patient plutôt que de rester ici.
    if (activeOutil && activeOutil.interactif === 'journal') {
      return cadreOutil(
        activeOutil,
        <GabaritJournal
          outil={activeOutil}
          store={patientStore}
          contexte={{ situationsActives: situationsOutil }}
          onClose={fermer}
          onOuvrirCarnet={() => onNavigate('carnet')}
        />,
      );
    }

    // Plan de secours : câblage direct, pour renvoyer vers « Mes motivations » (le module
    // « Mon plan d'arrêt » du texte par défaut n'existe que dans la consultation). Les raisons sont
    // lues dans Mes motivations (lecture seule), jamais écrites ici (planche 5-A).
    if (activeOutil && activeOutil.interactif === 'plan-secours') {
      return cadreOutil(
        activeOutil,
        <PlanSecours
          outil={activeOutil}
          store={patientStore}
          contexte={{ situationsActives: situationsOutil, raisons: lireMotivations().raisons }}
          onClose={fermer}
          formeApp
          onOuvrirMotivations={onOpenMotivations}
        />,
      );
    }

    // Tirelire : câblage direct, pour lui passer les chiffres de Mon objectif (planche 6-A) — elle
    // part de ce qu'elle a déjà enregistré, sinon de Mon objectif, sinon de champs vides.
    if (activeOutil && activeOutil.interactif === 'tirelire') {
      return cadreOutil(
        activeOutil,
        <Tirelire
          outil={activeOutil}
          store={patientStore}
          contexte={{ situationsActives: situationsOutil }}
          onClose={fermer}
          formeApp
          valeursDepart={{
            cigsParJour: cigarettesParJourAvant(objectif),
            prixPaquet: objectif.prixPaquet,
            cigsParPaquet: objectif.cigsParPaquet,
            // P18/S6 : la date d'arrêt (« Depuis le … : environ N € de côté ») ou « si vous arrêtiez »,
            // selon l'objectif ; rien d'écrit, calculé ici à chaque rendu.
            ...reperesTirelire(objectif),
          }}
        />,
      );
    }

    // Respirer (P16/S7) : dans la page (`integre`), hors envie comme pendant une envie — ni voile ni
    // fenêtre, l'échelle et « Autre chose ? » restent atteignables. Un seul rythme (P18/S4), la
    // cohérence cardiaque (`respirer/rythme.ts`), sans bascule, avec sa bulle. Sa fin rend « J'ai
    // terminé » plein, dans le pied du cadre : pas de bouton de fin à lui. `formeApp` (P12/S15) : le
    // cercle ralentit en fin de souffle, et s'immobilise sous « réduire les animations ».
    // Pendant une envie (P22/S5), l'exercice est déjà en marche à l'ouverture (`departDirect`) et reprend où
    // il en était au retour de « Dire ce qui se passe » ; depuis Outils, il garde son bouton de départ.
    if (activeOutil && activeOutil.interactif === 'respiration') {
      return cadreOutil(
        activeOutil,
        <RespirationGuidee
          onClose={fermer}
          integre
          formeApp
          rythmeInitial={lireRythme()}
          bulles={BULLES_RESPIRER}
          onFin={signalerFin}
          departDirect={envie}
          reprise={envie ? seanceRespirer.current : undefined}
          onSeance={
            envie
              ? (seance) => {
                  seanceRespirer.current = seance;
                }
              : undefined
          }
        />,
      );
    }

    // Le « 4D » (P11/S9, planche 2-A) : câblage direct, dans sa forme de l'app — l'exercice démarre
    // à l'ouverture (« Démarrer » sur la carte de la situation est le seul départ). Un geste par D
    // (P18/S4) : l'outil qu'il ouvre s'empile sur les 4D (« ‹ » y ramène), pendant une envie comme hors
    // envie ; les 4D ne comptent pas pour autant.

    if (activeOutil && activeOutil.interactif === 'vague4d') {
      return cadreOutil(
        activeOutil,
        <VagueCraving onBack={fermer} formeApp onFin={signalerFin} onOuvrirOutil={ouvrirOutil} />,
      );
    }

    // « Jouer » (P13/S6) : réservé à l'app, absent du registre partagé — câblé ici. Le jeu ouvert est
    // tenu par cet écran (`jeuJouer`) : « Retour » ramène d'un jeu à l'écran de choix.
    if (activeOutil && activeOutil.id === 'outil-jouer') {
      return cadreOutil(activeOutil, <Jouer jeu={jeuJouer} onJeu={setJeuJouer} />);
    }

    // « Regarder » (P15/S8) : réservé à l'app, absent du registre partagé — câblé ici, à côté de
    // « Jouer ». `enEnvie` est l'état que `sortir` lit déjà : c'est le seul lien avec le parcours envie.
    // Pendant une envie, la fin de la séquence vaut « J'ai terminé » (Forme arrêtée, planche 5) ; hors
    // envie, elle rend « J'ai terminé » plein (`surFin`, P16/S2).
    if (activeOutil && activeOutil.id === 'outil-regarder') {
      return cadreOutil(
        activeOutil,
        <Regarder
          animation={animRegarder}
          onAnimation={setAnimRegarder}
          enEnvie={envie}
          // Fin de séquence en envie : retenue tant que la fenêtre de la pensée est ouverte (P21/S2).
          surTermine={finAutomatique}
          surFin={signalerFin}
        />,
      );
    }

    // « Mes raisons » (P17/S7) : réservé à l'app, absent du registre partagé — câblé ici. Hors envie
    // comme pendant une envie (lancé d'office s'il est en favori) : la carte, puis le cadre commun.
    if (activeOutil && activeOutil.id === OUTIL_MES_RAISONS) {
      return cadreOutil(activeOutil, <OutilMesRaisons onNoter={onOpenMotivations} />);
    }

    // « Mes pensées-pièges » (P19/S2) : réservé à l'app, absent du registre partagé — câblé ici, sur le
    // patron de « Mes raisons » (cadre commun). Hors envie, l'outil complet, à froid : l'écran est tenu
    // ici (`etapePensees`) pour que le « ‹ » ramène à l'écran précédent ; ses renvois (Respirer, la
    // tirelire) s'empilent dessus, comme les gestes des 4D. « J'ai terminé » n'y compte qu'après un geste
    // (pas d'entrée à `EXEMPTES_GESTE`). Pendant une envie — par « Mes réponses » dans « Autre chose ? »
    // comme par l'écran d'une phrase (outil transverse) —, la lecture seule, qui signale sa fin.
    if (activeOutil && activeOutil.id === OUTIL_PENSEES_PIEGES && envie) {
      return cadreOutil(activeOutil, <LectureMesReponses onFin={signalerFin} />);
    }
    if (activeOutil && activeOutil.id === OUTIL_PENSEES_PIEGES) {
      return cadreOutil(
        activeOutil,
        <MesPenseesPieges
          mode="complet"
          objectif={objectif.objectif}
          onOuvrirOutil={ouvrirOutil}
          etape={etapePensees ?? undefined}
          onEtape={setEtapePensees}
        />,
      );
    }

    // « Bouger » : le minuteur partagé, câblé ici (et non par le registre) pour lui passer `onFin`.
    if (activeOutil && activeOutil.interactif === 'bouger') {
      return cadreOutil(
        activeOutil,
        <MinuteurGuide
          outil={activeOutil}
          store={patientStore}
          contexte={{ situationsActives: situationsOutil }}
          onClose={fermer}
          formeApp
          onFin={signalerFin}
        />,
      );
    }

    // « Surfer sur l'envie » (planche 6-A) : nommer d'abord, puis le minuteur partagé, inchangé,
    // avec le mot rappelé au-dessus de lui. Le mot vit le temps de l'outil, jamais enregistré.
    // Câblé ici (et non par le registre) pour passer `onFin` au minuteur.
    if (activeOutil && activeOutil.interactif === 'surfer') {
      const motNomme = nomme?.outil === activeOutil.id ? nomme : null;
      return cadreOutil(
        activeOutil,
        motNomme === null ? (
          <NommerDabord
            titre={activeOutil.titre}
            onCommencer={(mot) => setNomme({ outil: activeOutil.id, mot })}
            onPasser={() => setNomme({ outil: activeOutil.id, mot: null })}
          />
        ) : (
          <>
            {motNomme.mot !== null && (
              <p className={`${envieStyles.rappelMot} texte-saisi`}>
                {RAPPEL_MOT} <strong>{motNomme.mot}</strong>
              </p>
            )}
            <MinuteurGuide
              outil={activeOutil}
              store={patientStore}
              contexte={{ situationsActives: situationsOutil }}
              onClose={fermer}
              formeApp
              onFin={signalerFin}
              mot={motNomme.mot}
            />
          </>
        ),
      );
    }

    if (activeOutil && ActiveOutilComponent) {
      return cadreOutil(
        activeOutil,
        <ActiveOutilComponent
          outil={activeOutil}
          store={patientStore}
          contexte={{ situationsActives: situationsOutil }}
          onClose={fermer}
          formeApp
        />,
      );
    }

    return (
      <div className={`${styles.screen} ${styles.portee}`}>
        {backRow}
        {zoneFavoris}
        {!outilDirect && phraseCourante && (
          <>
            {/* La phrase touchée en titre (P18/S3, planche 7), ses nuances en pastilles facultatives. */}
            <h1 className={styles.titre} ref={titreArriveeRef} tabIndex={-1}>
              {phraseCourante.phrase}
            </h1>
            {accuseIci !== null && (
              <p className={styles.accuse} role="status">
                {accuseOutil(accuseIci)}
              </p>
            )}
            <NuancesPhrase nuances={nuances(phraseCourante.situations)} choisie={nuance} onChoisir={choisirNuance} />
          </>
        )}

        {/* Planche 5 (P16/S5) : « Maintenant » d'abord — la carte avec « Démarrer » sous le titre, le
            principe, puis « Comment faire ⌄ » replié, les autres en lignes — puis « Pour la prochaine
            fois » en lignes. Plus de phrase d'introduction : les deux titres la remplacent. */}
        {blocTemps(TITRE_MAINTENANT, 'temps-maintenant', maintenant, carteMaintenant, true)}
        {blocTemps(TITRE_PROCHAINE_FOIS, 'temps-prochaine-fois', prochaineFois, cartePlusTard, false)}
      </div>
    );
  }

  // Les deux modules en tête, côte à côte, là où était « Mes motivations » (P17/S7 ; maquette P17/S4,
  // planche 6 (a)). Ouverts à tous, quel que soit l'objectif.
  // à revalider (Thibault) : titre et phrase de l'entrée « Mes motivations »
  const entreeMotivations = (
    <div className={styles.entreesModules}>
      <button type="button" className={`${styles.entreeMotivations} card`} onClick={onOpenMotivations}>
        <span className={styles.entreeTitre}>Mes motivations</span>
        <span className={styles.entreeTexte}>Mes raisons de changer, et où j'en suis.</span>
      </button>
      {onOpenCraintes && (
        <button type="button" className={`${styles.entreeMotivations} card`} onClick={onOpenCraintes}>
          <span className={styles.entreeTitre}>{TITRE_CRAINTES}</span>
          <span className={styles.entreeTexte}>{SOUS_TITRE_CRAINTES}</span>
        </button>
      )}
      {/* « Si j'ai un écart » en entrée directe (P18/S3, planche 8) : le plan de secours, ouvert seul. */}
      <button
        type="button"
        className={`${styles.entreeMotivations} ${styles.entreeEcart} card`}
        onClick={() => ouvrirOutil(OUTIL_ECART)}
      >
        <span className={styles.entreeTitre}>{TITRE_ECART}</span>
        <span className={styles.entreeTexte}>{SOUS_TITRE_ECART}</span>
      </button>
    </div>
  );

  // « Mes favoris » (P12/S10, planche 7) : l'outil s'ouvre par `ouvrirOutil`, le chemin de « Pour vous ».
  // Hors envie seulement depuis P16/S7 : pendant une envie, les favoris sont les pastilles de « Autre chose ? ».
  const blocFavoris = (
    <BlocFavoris
      outils={favorisListe}
      onOuvrir={ouvrirOutil}
      onRetirer={basculerFavori}
    />
  );

  // Mode envie (P16/S7) : on arrive ici par « Dire ce qui se passe › », depuis l'exercice. Rien à trier :
  // la raison rappelée, puis les sept phrases — ni « Pour vous », ni favoris, ni question.
  if (envie) {
    return (
      <div className={`${styles.screen} ${styles.portee}`}>
        {/* La barre du bas cachée pendant l'envie (P18/S3, T3) : le chemin de retour vers l'exercice. */}
        {onRevenirExercice && (
          <div className={styles.backRow}>
            <RevenirExercice onRevenir={onRevenirExercice} />
          </div>
        )}
        {zoneFavoris}
        <EnteteEnvie raisons={raisons} />
        <h1 className={styles.titre} ref={titreArriveeRef} tabIndex={-1}>
          {TITRE_RACINE_OUTILS}
        </h1>
        <ListePhrases onOuvrir={ouvrirPhrase} />
        {/* Sans raison notée : une ligne discrète, rien de plus (L3-tenir-ajouts.md §K). */}
        {raisons.length === 0 && (
          <p className={envieStyles.ligneBas}>
            <button type="button" className={envieStyles.lien} onClick={onOpenMotivations}>
              {NOTER_MES_RAISONS}
            </button>
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`${styles.screen} ${styles.portee}`}>
      {/* Retour d'un outil ouvert depuis « Pour vous » ou « Mes favoris », après « J'ai terminé » (planche 1-A). */}
      {accuseIci !== null && (
        <p className={styles.accuse} role="status">
          {accuseOutil(accuseIci)}
        </p>
      )}
      {zoneFavoris}

      {pourVous.length > 0 && (
        <section className={`${styles.pourVous} card`} aria-labelledby="pour-vous-titre">
          <h2 id="pour-vous-titre" className={styles.pourVousTitre}>
            Pour vous
          </h2>
          <div id="pour-vous-corps" className={styles.pourVousCorps}>
            {/* à revalider (Thibault) : d'où vient la sélection, et ce qu'elle n'est pas */}
            <p className={styles.pourVousTexte}>
              D'après vos réponses, ces outils pourraient vous aider en premier. Ce n'est pas une prédiction : tous
              les autres restent à votre disposition, juste en dessous.
            </p>
            <ul className={styles.pourVousListe}>
              {pourVous.map((outil) => (
                <li key={outil.id}>
                  <button type="button" className={styles.pourVousOutil} onClick={() => ouvrirOutil(outil.id)}>
                    <span className={styles.pourVousOutilTitre}>{outil.titre}</span>
                    <span className={styles.pourVousOutilAccroche}>{outilPourApp(outil).accroche}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {entreeMotivations}

      <h1 className={styles.titre} ref={titreArriveeRef} tabIndex={-1}>
        {TITRE_RACINE_OUTILS}
      </h1>
      {/* Sous le titre, au-dessus des phrases (planche 7). */}
      {blocFavoris}

      {/* Les sept phrases (P16/S5, T2 ; planche 4). */}
      <ListePhrases onOuvrir={ouvrirPhrase} />

      {/* En bas, repliée (P18/S3, planche 8) : tous les outils, rangés en deux temps. */}
      <TousLesOutils ouvert={tousOuverts} onBasculer={() => setTousOuverts(!tousOuverts)} onOuvrir={ouvrirOutil} />
    </div>
  );
}
