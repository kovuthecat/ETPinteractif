import { useEffect, useId, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, ChevronDown, ChevronRight, Plus, Settings } from 'lucide-react';
import { lireEntrees } from '../carnet/entreesCarnet';
import { entreesSur7Jours, type CarnetEntry } from '../lib/carnetSynthese';
import { surChangementDonnees } from '../lib/storage';
import { NUMEROS_A_PROPOS, TITRE_A_PROPOS } from '../compagnon/aPropos';
import { estEcartApresArret } from '../compagnon/regles';
import Defis from '../defis/Defis';
import { ImageCompagnon } from '../monCompagnon/ChoixCompagnon';
import CompagnonEnTete from '../monCompagnon/CompagnonEnTete';
import { CHANGER_DE_COMPAGNON, CHOISIR_MON_COMPAGNON } from '../monCompagnon/EcranCompagnon';
import { useVueCompagnon } from '../monCompagnon/useCompagnon';
import { TITRE_REGLAGES, type CibleComprendre, type ModuleOutils } from '../navigation';
import { enregistrerPrix, type Jour, type Objectif, type SaisiePrix } from '../objectif/objectif';
import { RepereReflexion } from '../objectif/RepereAccueil';
import RepereArrete from '../objectif/RepereArrete';
import RepereDiminue from '../objectif/RepereDiminue';
import ReperePrepare from '../objectif/ReperePrepare';
import { dureeArretPrecedent } from '../objectif/regles';
import Reprise from '../objectif/Reprise';
import { CHANGER_D_OBJECTIF, CHOISIR_MON_OBJECTIF, ECRITURE_IMPOSSIBLE, monArretPrecedent } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import Bulle from '../ouverture/Bulle';
import { LignePremiersPas } from '../ouverture/CartePremiersPas';
import CarteNiveau from '../progression/CarteNiveau';
import ChoixReperes from '../progression/ChoixReperes';
import { reglerAffichagePoints, type EtatProgression } from '../progression/gestes';
import MesRemarques from '../progression/MesRemarques';
import { CarteEnvies } from '../progression/MesVictoires';
import { progression } from '../progression/points';
import { useProgression } from '../progression/useProgression';
import CheminDePierres from './CheminDePierres';
import styles from './MonParcours.module.css';

// ---------------------------------------------------------------------------------------
// Le chemin de pierres (P16/S4) : logique pure, testée (`renduParcours.test.tsx`)
// ---------------------------------------------------------------------------------------

/**
 * Les trois rubriques du chemin, dans l'ordre (décision du 2026-12-22, « Écrans » point 7) : « À
 * essayer » et le compagnon n'y sont plus, ce sont deux cartes repliées dessous.
 */
export const PIERRES = ['objectif', 'carnet', 'fait'] as const;
export type Pierre = (typeof PIERRES)[number];

/** `ici` : le prochain pas (pierre claire) ; `faite` : son geste a eu lieu (pierre verte) ; `a-venir` sinon. */
export type EtatPierre = 'ici' | 'faite' | 'a-venir';

/**
 * L'état de chaque pierre, d'après les gestes déjà faits : `faite` dès que son geste a eu lieu au
 * moins une fois ; `ici` pour la première pierre qui attend encore un geste — l'objectif tant qu'il
 * n'y en a pas (il n'est jamais « fait » sans lui), sinon la première non faite ; aucune `ici` quand
 * toutes sont faites ; `a-venir` pour les autres.
 */
export function etatPierres(faites: Readonly<Record<Pierre, boolean>>): Record<Pierre, EtatPierre> {
  const ici = PIERRES.find((p) => !faites[p]);
  const etats = {} as Record<Pierre, EtatPierre>;
  for (const p of PIERRES) etats[p] = p === ici ? 'ici' : faites[p] ? 'faite' : 'a-venir';
  return etats;
}

/**
 * Le geste de chaque pierre a-t-il eu lieu au moins une fois ? L'objectif : choisi. Le carnet : une
 * cigarette notée ou une journée sans tabac marquée. « Ce que j'ai fait » : un outil mené au bout ou
 * une envie traversée. Lecture seule : rien n'est écrit ni compté ici.
 */
export function pierresFaites(donnees: {
  objectif: Objectif | null;
  journeesSansTabac: readonly string[];
  entreesCarnet: readonly CarnetEntry[];
  gestes: Pick<EtatProgression, 'outils' | 'enviesTraversees'>;
}): Record<Pierre, boolean> {
  return {
    objectif: donnees.objectif !== null,
    carnet: donnees.entreesCarnet.length > 0 || donnees.journeesSansTabac.length > 0,
    fait: Object.keys(donnees.gestes.outils).length > 0 || donnees.gestes.enviesTraversees > 0,
  };
}

/**
 * La date et l'heure de la plus récente cigarette du carnet qui est un écart après l'arrêt
 * (`estEcartApresArret` : jamais une cigarette du jour même de l'arrêt) ; une saisie datée du futur
 * ou illisible ne compte pas. Sert aux seuls repères « En cours » de la frise (décision du
 * 2026-12-23, point 9). Lecture seule.
 */
export function dernierEcartNote(
  entrees: readonly CarnetEntry[],
  objectif: Objectif | null,
  dateArret: Jour | undefined,
  maintenant: Date,
): Date | undefined {
  let dernier: Date | undefined;
  for (const saisie of entrees) {
    // `lireEntrees` ne filtre pas les formes retouchées à la main : sans date, rien à comparer.
    if (typeof saisie.dateHeure !== 'string' || !estEcartApresArret(saisie, objectif, dateArret)) continue;
    const quand = new Date(saisie.dateHeure);
    if (!(quand.getTime() <= maintenant.getTime())) continue;
    if (dernier === undefined || quand > dernier) dernier = quand;
  }
  return dernier;
}

/**
 * Ce que la marque d'une pierre dit à l'œil (coche, halo), dit au seul lecteur d'écran : ces mots ne
 * s'affichent plus, le chemin ne se lit pas comme une liste de tâches. « À venir » ne se dit pas.
 */
export const MOT_ETAT_PIERRE: Record<Exclude<EtatPierre, 'a-venir'>, string> = {
  ici: 'Prochain pas',
  faite: 'Fait',
};

/** Les titres des deux premières rubriques (décision du 2026-12-22, « Écrans » point 7). */
export const MON_OBJECTIF = 'Mon objectif';
export const MON_CARNET = 'Mon carnet';

/** Le titre de la carte repliée des premiers pas et du défi (mot de P18, planche 4). */
export const A_ESSAYER = 'À essayer';

/** Le titre de la carte repliée du compagnon. */
export const MON_COMPAGNON = 'Mon compagnon';

/** Le titre de la rubrique de ce qui est fait (mot de la maquette, planche 7 ; P18, planche 4). */
export const CE_QUE_J_AI_FAIT = "Ce que j'ai fait";

/** La phrase en tête de la carte du compagnon, dépliée (mot de la maquette de P16, planche 7). */
// à revalider (Thibault)
export const IL_GRANDIT_AVEC_VOS_PAS = 'Il grandit avec vos pas.';

// ---------------------------------------------------------------------------------------
// L'écran
// ---------------------------------------------------------------------------------------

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
  /** L'accusé d'une cigarette notée depuis cette racine, au retour (`AccuseNote`), sous le bandeau. */
  accuse?: ReactNode;
  /** Un premier pas qui mène à un dossier de Comprendre (P12/S14). */
  onOuvrirDossier?: (dossierId: string) => void;
  /** Un premier pas qui ouvre « Mes motivations » ou « Je dépasse mes craintes » (P17/S7). */
  onOuvrirModule?: (module: ModuleOutils) => void;
  /** La ligne des points de la carte du compagnon dépliée d'emblée (rendus de test) ; repliée par défaut. */
  pointsDeplies?: boolean;
}

/**
 * Espace Mon parcours, racine, en chemin de pierres (P16/S4), rangé en trois rubriques (P22/S8 ;
 * planche 7-A de `design/maquettes/audit-2026-12.html`).
 *
 * Au retour de « Noter une cigarette », son accusé, sous le bandeau (P23/S10).
 * Sous le bandeau (le titre de l'espace, la roue des réglages — Mon profil, Mes données et « À
 * propos » sont derrière elle, écran `Reglages` —, le dessin des pierres sous le titre), trois
 * pierres reliées par un trait :
 *  1. « Mon objectif » — « Choisir mon objectif » tant qu'il n'y en a pas ; ensuite « Changer
 *     d'objectif » et le repère de l'objectif déclaré (P7/S9) ; pour « j'ai arrêté », le lien « J'ai
 *     repris » (P23/S11) ; puis la durée de l'arrêt précédent, s'il y en a un, quel que soit l'objectif ;
 *  2. « Mon carnet » (P12/S9 — le carnet a son écran, comme la saisie) ;
 *  3. « Ce que j'ai fait » : seulement ce qui est fait — les envies traversées avec l'entrée vers
 *     « Mes victoires » (P7/S14) ; rien encore, la phrase d'attente et « J'ai tenu face à une envie,
 *     sans l'app › » (`CarteEnvies`).
 * La pierre claire est le prochain pas, les vertes ce qui est fait (`etatPierres`).
 *
 * Dessous, deux cartes repliées (`CarteRepliee`) :
 *  - « À essayer » : les premiers pas (P12/S14) et le défi (un à la fois, P7/S12) ; sans objectif, pas
 *    de carte ;
 *  - « Mon compagnon », figure principale, niveau et points repliés (`CarteNiveau`) — après le premier
 *    point (ou un compagnon déjà choisi) ; avant, pas de carte.
 * Puis le choix des repères de l'accueil (P7/S15), « Ce que j'ai remarqué », les numéros d'aide (en
 * permanence, réponse G1 n° 7). Sans objectif : aucun repère, ni premier pas, ni défi.
 * Une cigarette notée ne change ni les points, ni le niveau, ni le compteur ; seuls les repères des
 * trois premiers jours de la frise disent « En cours » pendant 72 h (`dernierEcartNote`).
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
  onOuvrirModule,
  pointsDeplies,
}: MonParcoursProps) {
  const { etat, jour, ecritureImpossible, modifier, reprendre } = useObjectif();
  const { etat: gestes, contexte, modifier: modifierGestes } = useProgression();
  const { etat: memoire, vue } = useVueCompagnon();
  const [entrees, setEntrees] = useState(lireEntrees);
  // Effacement ou restauration depuis « Mes données » : le carnet repart du disque.
  useEffect(() => surChangementDonnees(() => setEntrees(lireEntrees())), []);
  const [aEcrit, setAEcrit] = useState(false);
  /** Toute écriture depuis un repère passe par ici : la ligne « pas enregistré » ne suit qu'un geste. */
  const ecrire = (transformation: Parameters<typeof modifier>[0]) => {
    modifier(transformation);
    setAEcrit(true);
  };
  const enregistrerChiffres = (saisie: SaisiePrix) => ecrire((e) => enregistrerPrix(e, saisie));

  const etats = etatPierres(
    pierresFaites({
      objectif: etat.objectif,
      journeesSansTabac: etat.journeesSansTabac,
      entreesCarnet: entrees,
      gestes,
    }),
  );
  const prog = progression(gestes, contexte.journeesSansTabac);
  const arretPrecedent = dureeArretPrecedent(etat);
  /** Niveau et compagnon après le premier point (P18, planche 4) ; un compagnon déjà choisi reste. */
  const montrerCompagnon = prog.points > 0 || memoire.choisi !== null;

  return (
    <div className={styles.screen}>
      {/* Le bandeau d'Aujourd'hui (P16/S1), son dessin sous le titre ; la roue des réglages en haut à droite. */}
      <CheminDePierres
        titre="Mon parcours"
        dessinSousLeTitre
        compagnon={
          memoire.choisi !== null && (
            <CompagnonEnTete id={memoire.choisi} choisis={memoire.details[memoire.choisi] ?? []} stade={vue.stade} />
          )
        }
        enfants={
          onOuvrirReglages && (
            <button type="button" className={styles.roue} aria-label={ROUE_LIBELLE} onClick={onOuvrirReglages}>
              <Settings size={22} aria-hidden="true" />
            </button>
          )
        }
      />
      {/* Au retour de « Noter une cigarette » (P23/S10) : sous le bandeau, vu sans défiler. */}
      {accuse}
      {/* La bulle de l'espace, à la première arrivée (P22/S10). */}
      <Bulle espace="parcours" />
      <ol className={styles.chemin}>
        <PierreDuChemin pierre="objectif" etat={etats.objectif} titre={MON_OBJECTIF}>
          {etat.objectif === null ? (
            // Le prochain pas, tant qu'il n'y a pas d'objectif : une carte entière à toucher.
            <button type="button" className={`card ${styles.choisirObjectif}`} onClick={() => onOuvrirMonObjectif()}>
              {CHOISIR_MON_OBJECTIF}
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          ) : etat.objectif === 'reflexion' ? null : (
            // Lien discret, au-dessus du repère (L3 §B point 5). « Je n'y suis pas encore » : son
            // repère porte déjà « Changer de réponse » (P18), pas de second lien vers le même écran.
            <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={() => onOuvrirMonObjectif()}>
              {CHANGER_D_OBJECTIF}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          )}
          {/* « J'ai repris » (P23/S11), pour « j'ai arrêté » ; monté quel que soit l'objectif : après un
              changement de cap, la durée tenue se dit ici. */}
          <Reprise
            entree="main"
            etat={etat}
            jour={jour}
            ecritureImpossible={ecritureImpossible}
            modifier={modifier}
            reprendre={reprendre}
          />
          {/* Le repère de l'objectif (une seule branche montée). */}
          {etat.objectif === 'arrete' && (
            <RepereArrete
              etat={etat}
              jour={jour}
              dernierEcart={dernierEcartNote(entrees, etat.objectif, etat.dateArret, new Date())}
              onEnregistrerPrix={enregistrerChiffres}
            />
          )}
          {etat.objectif === 'diminue' && (
            <RepereDiminue etat={etat} jour={jour} modifier={ecrire} onOuvrirComprendre={onOuvrirComprendre} />
          )}
          {etat.objectif === 'prepare' && <ReperePrepare etat={etat} jour={jour} modifier={ecrire} />}
          {/* « Je n'y suis pas encore » (P18, planche 2) : le même repère qu'Aujourd'hui, sans date ni chiffre. */}
          {etat.objectif === 'reflexion' && <RepereReflexion onChangerReponse={() => onOuvrirMonObjectif()} />}
          {arretPrecedent !== undefined && <p className={styles.arretPrecedent}>{monArretPrecedent(arretPrecedent)}</p>}
          {aEcrit && ecritureImpossible && (
            <p className={styles.ecritureImpossible} role="status">
              {ECRITURE_IMPOSSIBLE}
            </p>
          )}
        </PierreDuChemin>
        <PierreDuChemin pierre="carnet" etat={etats.carnet} titre={MON_CARNET}>
          <CarteCarnet entrees={entrees} onNoter={onNoter} onOuvrirCarnet={onOuvrirCarnet} />
        </PierreDuChemin>
        <PierreDuChemin pierre="fait" etat={etats.fait} titre={CE_QUE_J_AI_FAIT}>
          {/* Les envies traversées et « Mes victoires › », ou la phrase d'attente : avec ou sans objectif. */}
          <CarteEnvies onOuvrirVictoires={onOuvrirVictoires} />
        </PierreDuChemin>
      </ol>
      {/* Sous le chemin, deux cartes repliées (P22/S8). */}
      {etat.objectif !== null && (
        <CarteRepliee carte="defi" titre={A_ESSAYER}>
          {/* « Mes premiers pas › », au-dessus du défi (P12/S14). */}
          <LignePremiersPas
            key={`premiers-pas-${etat.objectif}`}
            objectif={etat.objectif}
            etat={etat}
            jour={jour}
            onOuvrirMonObjectif={onOuvrirMonObjectif}
            onOuvrirOutil={onOuvrirOutil}
            onOuvrirComprendre={onOuvrirComprendre}
            onOuvrirDossier={onOuvrirDossier}
            onOuvrirModule={onOuvrirModule}
          />
          {/* Un défi à la fois (P7/S12) ; « je n'y suis pas encore », aucun défi. */}
          {etat.objectif !== 'reflexion' && (
            <Defis
              key={etat.objectif}
              objectif={etat.objectif}
              onOuvrirOutil={onOuvrirOutil}
              onOuvrirComprendre={onOuvrirComprendre}
              onOuvrirMonObjectif={onOuvrirMonObjectif}
              datePrevue={etat.datePrevue}
            />
          )}
        </CarteRepliee>
      )}
      {montrerCompagnon && (
        <CarteRepliee carte="compagnon" titre={MON_COMPAGNON}>
          {/* Le compagnon en figure principale ; niveau et points repliés (les gestes valent pour tous). */}
          <CarteNiveau
            phrase={IL_GRANDIT_AVEC_VOS_PAS}
            progression={prog}
            afficher={gestes.afficherPoints}
            onReglage={(afficher) => modifierGestes((e) => reglerAffichagePoints(e, afficher))}
            deplieeAuDepart={pointsDeplies}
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
        </CarteRepliee>
      )}
      {/* Les repères de l'accueil, à épingler (P7/S15) ; sans objectif, rien. */}
      <ChoixReperes objectif={etat} jour={jour} />
      {/* Les phrases « Ce que j'ai remarqué » ; rien tant qu'il n'y en a aucune. */}
      <MesRemarques />
      <NumerosAide />
    </div>
  );
}

interface PierreDuCheminProps {
  pierre: Pierre;
  etat: EtatPierre;
  /** Le titre de la rubrique. */
  titre: string;
  children: ReactNode;
}

/**
 * Une rubrique du chemin : la marque à gauche du trait (claire pour le prochain pas, verte et cochée
 * pour ce qui est fait, estompée sinon), son titre — l'état dit au seul lecteur d'écran —, puis son
 * contenu.
 */
function PierreDuChemin({ pierre, etat, titre, children }: PierreDuCheminProps) {
  return (
    <li className={styles.pierre} data-pierre={pierre} data-etat-pierre={etat}>
      <span className={styles.marque} aria-hidden="true">
        {etat === 'faite' && <Check size={14} strokeWidth={3} />}
      </span>
      {etat !== 'a-venir' && <span className={styles.masque}>{MOT_ETAT_PIERRE[etat]}</span>}
      <h2 className={`eyebrow ${styles.pierreTitre}`}>{titre}</h2>
      {children}
    </li>
  );
}

interface CarteReplieeProps {
  carte: 'defi' | 'compagnon';
  titre: string;
  /** Dépliée d'emblée (rendus de test) ; repliée par défaut. */
  deplieeAuDepart?: boolean;
  children: ReactNode;
}

/**
 * Une carte repliée sous le chemin : son titre, qui déplie son contenu. Le contenu reste monté,
 * seulement caché : `Defis` compte « Choisir ma date d'arrêt » à l'arrivée sur l'écran, carte repliée
 * ou non.
 */
export function CarteRepliee({ carte, titre, deplieeAuDepart = false, children }: CarteReplieeProps) {
  const id = useId();
  const [depliee, setDepliee] = useState(deplieeAuDepart);
  return (
    <section data-carte-repliee={carte}>
      <h2 className={styles.replieeTitre}>
        <button
          type="button"
          className={`card ${styles.replieeBouton}`}
          aria-expanded={depliee}
          aria-controls={`${id}-corps`}
          onClick={() => setDepliee((d) => !d)}
        >
          <span>{titre}</span>
          {depliee ? <ChevronDown size={20} aria-hidden="true" /> : <ChevronRight size={20} aria-hidden="true" />}
        </button>
      </h2>
      <div id={`${id}-corps`} hidden={!depliee}>
        <div className={styles.replieeCorps}>{children}</div>
      </div>
    </section>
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
  /** Les entrées du carnet, lues par l'écran (elles disent aussi si la pierre du carnet est faite). */
  entrees: readonly CarnetEntry[];
  onNoter?: () => void;
  onOuvrirCarnet?: () => void;
}

/**
 * L'entrée du carnet sur la racine de Mon parcours (planche 4, sous-question : une carte), sous le
 * titre de sa rubrique : le nombre de cigarettes notées sur les sept derniers jours (dès une seule, les mêmes sept
 * jours glissants que les tendances du carnet, `entreesSur7Jours`), puis « + Noter une cigarette »
 * et « Voir mon carnet › ». Le carnet lui-même, tendances et historique, est sur son écran.
 */
function CarteCarnet({ entrees, onNoter, onOuvrirCarnet }: CarteCarnetProps) {
  const n = entreesSur7Jours([...entrees], new Date()).length;

  return (
    <div className={`card ${styles.carnet}`}>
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
    </div>
  );
}
