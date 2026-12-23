import { Fragment, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import { lireEntrees } from '../carnet/entreesCarnet';
import Compagnon, { lirePropositions } from '../compagnon/Compagnon';
import { NOM_APP } from '../identite';
import { premierJour } from '../jourJ/etatJourJ';
import PremierJour from '../jourJ/PremierJour';
import CarteChoixCompagnon from '../monCompagnon/CarteChoixCompagnon';
import CompagnonEnTete from '../monCompagnon/CompagnonEnTete';
import { detailChoisi } from '../monCompagnon/textes';
import { choisirCompagnon, reporterChoix } from '../monCompagnon/etat';
import { useVueCompagnon } from '../monCompagnon/useCompagnon';
import CartesSuivi from '../objectif/CartesSuivi';
import ChoixObjectif from '../objectif/ChoixObjectif';
import { noterRevueMontree, type Jour, type Objectif } from '../objectif/objectif';
import { RepereReflexion } from '../objectif/RepereAccueil';
import stylesRepere from '../objectif/ChoixObjectif.module.css';
import { carteObjectifDue, finDeReprise } from '../objectif/regles';
import Reprise from '../objectif/Reprise';
import { SEMAINE_NOTEE } from '../objectif/textesCartesSuivi';
import {
  CHOISIR_MON_OBJECTIF,
  ECRITURE_IMPOSSIBLE,
  passage,
  PHRASE_PLUS_TARD,
  renvoiSurAujourdhui,
  REPERE_REFLEXION,
} from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import { carteAMontrer, rangerPremiersPas, usePremiersPas } from '../ouverture/etat';
import Bulle from '../ouverture/Bulle';
import type { FinPresentation } from '../ouverture/Presentation';
import { CartePremiersPas, useSourcesPas } from '../ouverture/CartePremiersPas';
import { ACCUSE_RANGE } from '../ouverture/premiersPas';
import type { CibleComprendre, ModuleOutils } from '../navigation';
import { aRepondu, lirePointDuJour } from '../pointDuJour/etatPointDuJour';
import PointDuJour from '../pointDuJour/PointDuJour';
import Annonce from '../progression/Annonce';
import Indicateurs from '../progression/Indicateurs';
import { useProgression } from '../progression/useProgression';
import QuestionRepartie, { questionFaiteLe } from '../questions/QuestionRepartie';
import { lireEtat as lireReponses, valeursDe } from '../tests/reponses';
import CheminDePierres from './CheminDePierres';
import { aMontrer, carteDuMoment, joursDEcart, plusTardAujourdhui, resteAFaire, type IdCarte, type SourcesCarte } from './carteDuMoment';
import styles from './Aujourdhui.module.css';

interface AujourdhuiProps {
  /** « Noter une cigarette » : ouvre directement l'écran de saisie « Noter une cigarette » (P12/S9). */
  onNoter: () => void;
  /** L'accusé d'une cigarette notée depuis l'accueil, au retour (`AccuseNote`), sous le bandeau. */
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
  /** Un pas de « Pour bien commencer » qui ouvre « Mes motivations » ou « Je dépasse mes craintes ». */
  onOuvrirModule?: (module: ModuleOutils) => void;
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

/** La date du jour en toutes lettres, pour le bandeau : « Mardi 15 décembre ». */
export function dateDuJour(date: Date): string {
  const texte = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

// Décision du 2026-12-22, « Écrans » point 3 : l'intertitre de la carte suivante, et le lien qui déplie les autres
export const ENSUITE = 'Ensuite';
export const VOIR_LE_RESTE = 'Voir le reste';
// à revalider (Thibault) : l'accusé du point du jour une fois sa carte partie. Il le nomme : « C'est noté. »
// seul, sous « Noter une cigarette », se lirait comme une cigarette notée.
export const POINT_DU_JOUR_NOTE = "Le point du jour : c'est noté.";

interface PhraseApresChoixProps {
  objectif: Objectif;
  de: Objectif | null;
  dateArret?: Jour;
  jour: Jour;
  ecritureImpossible: boolean;
}

/**
 * Juste après une réponse à « Où en êtes-vous ? », une fois : la phrase d'après le passage s'il y en
 * a une (§E), la phrase de renvoi d'Aujourd'hui (`renvoiSurAujourdhui` : plus le bandeau de l'arrêt,
 * P18, planche 3), la ligne d'écriture impossible. Rien à dire : rien de rendu.
 */
function PhraseApresChoix({ objectif, de, dateArret, jour, ecritureImpossible }: PhraseApresChoixProps) {
  const apres = de !== objectif ? passage(de, objectif)?.apres : undefined;
  const renvoi = renvoiSurAujourdhui(objectif);
  if (!renvoi && !(apres && dateArret) && !ecritureImpossible) return null;
  return (
    <div className={styles.confirmation} role="status">
      {apres && dateArret && <p className={styles.confirmationApres}>{apres(dateArret, jour)}</p>}
      {renvoi && <p className={styles.confirmationRenvoi}>{renvoi}</p>}
      {ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
    </div>
  );
}

/**
 * Après « Plus tard » (P23/S9) : la phrase du repère de « je n'y suis pas encore », sans son libellé — la
 * personne ne l'a pas dit —, et « Choisir mon objectif » à la place de « Changer de réponse ».
 */
function ReperePlusTard({ onChoisir }: { onChoisir: () => void }) {
  return (
    <button type="button" className={`card ${stylesRepere.repere}`} data-repere="plus-tard" onClick={onChoisir}>
      <span className={stylesRepere.repereTexte}>{REPERE_REFLEXION}</span>
      <span className={stylesRepere.repereLien}>
        {CHOISIR_MON_OBJECTIF}
        <ChevronRight size={18} aria-hidden="true" />
      </span>
    </button>
  );
}

/**
 * Espace Aujourd'hui : l'accueil (P16/S1, planche 1 de `design/maquettes/patient-canevas.html` ;
 * P18/S2, planche 3 de `design/maquettes/corrections-revue.html`). De haut en bas : le bandeau
 * (chemin de pierres, date du jour, nom de l'app) · au retour de « Noter une cigarette », son accusé
 * (P23/S10) · **en tête**, le repère de l'objectif choisi (le
 * compte à rebours de « Je prépare un arrêt ») · le jour de l'arrêt, « Mon premier jour » (P23/S9) ·
 * **une** carte, celle du moment (`carteDuMoment` : la première des neuf qui a quelque chose à montrer —
 * « Mon prochain pas » au premier jour, le jour choisi pour arrêter quand il arrive) · la ligne
 * « Noter une cigarette » · sous « Ensuite », **une** carte dépliée, la première chose
 * encore à faire, et « Voir le reste » qui déplie les suivantes (P22/S7, planche 3 de
 * `design/maquettes/audit-2026-12.html`). « Choisir mes repères » n'est plus ici : il vit dans Mon parcours.
 *
 * La carte est choisie au montage et ne change pas pendant la visite : répondre au point du jour ou
 * choisir un détail dans l'annonce laisse son accusé lisible à sa place. Elle se recalcule à la
 * visite suivante. Exceptions : « J'ai repris » (P23/S11) part dès la réponse, la durée tenue se dit à sa
 * place après un changement de cap ; « Où en êtes-vous ? » répondue, la phrase de renvoi prend sa place ;
 * remise à « Plus tard », les pas de « je n'y suis pas encore » la prennent (P23/S9), sans rien écrire.
 * La suite, elle, se vide pendant la visite (`resteAFaire`) : une chose faite part aussitôt, la suivante
 * prend sa place et reçoit le focus.
 *
 * « J'ai une envie de fumer » n'est plus ici (bouton « Envie » de la barre du bas), ni le compagnon
 * en tête (il vit dans Mon parcours) : décision du 2026-12-15, qui défait celle de P10.
 */
export default function Aujourdhui({
  onNoter,
  onOuvrirFiche,
  onOuvrirOutil,
  onOuvrirDossier,
  onOuvrirParcours,
  onOuvrirComprendre,
  onOuvrirModule,
  onOuvrirMonObjectif,
  onOuvrirVictoires,
  accuse,
  depuisPresentation,
}: AujourdhuiProps) {
  const { etat, jour, ecritureImpossible, modifier, choisir, reprendre, passerCarte } = useObjectif();
  /** La réponse donnée pendant cette visite : sa phrase de renvoi se dit une fois, à la place de la carte. */
  const [reponse, setReponse] = useState<{ objectif: Objectif; de: Objectif | null } | null>(() =>
    depuisPresentation !== undefined && depuisPresentation !== 'plus-tard' ? depuisPresentation : null,
  );
  /** « Plus tard » sur le dernier écran de la présentation : sa phrase se dit une fois, ici. */
  const [plusTardDit] = useState(() => depuisPresentation === 'plus-tard');
  /** « J'arrête aujourd'hui » touché pendant cette visite : « Mon premier jour » reçoit le focus. */
  const [arretTouche, setArretTouche] = useState(false);
  // « Où en êtes-vous ? » du premier choix (aucun objectif) : elle prend la place de tout le reste.
  // Pour « je n'y suis pas encore », la carte des quatorze jours ne prend la place de rien (`moment.revue`).
  const due = etat.objectif === null && carteObjectifDue(etat, jour);
  const reflexion = etat.objectif === 'reflexion';
  const plusTard = plusTardAujourdhui(etat, jour);
  const { etat: memoire, vue, modifier: modifierCompagnon } = useVueCompagnon();
  const details = memoire.choisi === null ? [] : (memoire.details[memoire.choisi] ?? []);
  const { etat: gestes, contexte } = useProgression();
  const premiersPas = usePremiersPas();
  /** « Ne plus afficher ici » pendant cette visite : l'accusé se dit une fois, à la place de la carte. */
  const [rangeIci, setRangeIci] = useState(false);
  /** « Voir le reste » déplié : replié à chaque arrivée, jamais gardé. */
  const [deplie, setDeplie] = useState(false);
  const [date] = useState(() => dateDuJour(new Date()));
  /** Ce que l'appareil sait des pas faits, « C'est fait » suivi : la carte du moment et « Mon prochain pas » le partagent. */
  const sourcesPas = useSourcesPas(etat);

  // Lus à l'arrivée, puis tenus à jour par leur carte (`onFait`) : le point du jour et la question.
  const [pointDuJour, setPointDuJour] = useState(() => ({ etat: lirePointDuJour(), ecritureImpossible: false }));
  const [question, setQuestion] = useState(() => ({ etat: lireReponses(), accuse: '' }));
  const [propositions] = useState(() => lirePropositions(etat.objectif, etat.dateArret, onOuvrirDossier !== undefined));
  /** Le carnet ne change pas pendant la visite : noter une cigarette quitte l'écran. */
  const [joursEcart] = useState(() => joursDEcart(lireEntrees(), etat));
  const sources: SourcesCarte = {
    objectif: etat,
    jour,
    joursEcart,
    premiersPas,
    sourcesPas,
    vueCompagnon: vue,
    progression: gestes,
    contexteVictoires: contexte,
    pointDuJour: pointDuJour.etat,
    propositions,
    valeurs: valeursDe(question.etat),
    questionsPassees: question.etat.questionsPassees,
    questionFaite: questionFaiteLe(question.etat, jour),
  };

  // La carte du moment, choisie UNE fois, à l'arrivée sur l'écran (état initial paresseux, comme
  // `Compagnon` et `QuestionRepartie` figent leurs propositions).
  const [moment] = useState(() => carteDuMoment(sources));

  /** Ce qui reste de la suite du jour, recalculé à chaque geste : une chose faite n'y est plus. */
  const reste = resteAFaire(moment.ensuite, sources);
  /** La dernière chose faite dans la suite, et la place qu'elle y avait : son accusé, s'il y en a un, s'y dit. */
  const [faite, setFaite] = useState<{ id: IdCarte; rang: number } | null>(null);
  const [arrivee] = useState(() => ({ semaine: etat.semaine?.date, details: details.length }));
  const suiteRef = useRef<HTMLDivElement>(null);
  const avant = useRef({ reste, pointDuJour });

  // Une chose faite (ou « Très mal » répondu, qui montre l'aide à sa place) : le bouton touché a
  // disparu, le focus passe sur la carte qui a pris la place, ou sur l'accusé quand il ne reste rien.
  // Un focus encore en place (le geste venait d'ailleurs) n'est jamais volé.
  const cleReste = reste.join(' ');
  useEffect(() => {
    const { reste: ancien, pointDuJour: ancienPoint } = avant.current;
    avant.current = { reste, pointDuJour };
    const partie = ancien.find((id) => !reste.includes(id));
    const touchee = partie ?? (pointDuJour !== ancienPoint ? 'pointDuJour' : undefined);
    if (touchee === undefined || !ancien.includes(touchee)) return;
    const rang = ancien.indexOf(touchee);
    if (partie !== undefined) setFaite({ id: partie, rang });
    const suite = suiteRef.current;
    if (suite === null || (document.activeElement !== null && document.activeElement !== document.body)) return;
    const cartes = suite.querySelectorAll<HTMLElement>('[data-suite]');
    const cible = cartes[Math.min(rang, cartes.length - 1)] ?? suite;
    cible.focus({ preventScroll: true });
    if (cible.getBoundingClientRect().top < 0) (cible === cartes[0] ? suite : cible).scrollIntoView({ block: 'start' });
    // `reste` est un tableau neuf à chaque rendu : `cleReste` le résume dans les dépendances.
  }, [cleReste, pointDuJour]);

  /** « Je continue mon arrêt » ou « Pas maintenant » : la carte est partie, le focus va à la suivante. */
  const [reprisePassee, setReprisePassee] = useState(false);
  const momentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!reprisePassee) return;
    const suivante = suiteRef.current?.querySelector<HTMLElement>('[data-suite]') ?? momentRef.current;
    suivante?.focus({ preventScroll: true });
  }, [reprisePassee]);

  /** L'accusé de la dernière chose faite dans la suite ; `null` : passée, ou rien à en dire. */
  const accuseSuite = (): string | null => {
    switch (faite?.id) {
      case 'pointDuJour':
        return aRepondu(pointDuJour.etat, jour) ? POINT_DU_JOUR_NOTE : null;
      case 'question':
        return question.accuse;
      case 'suivi':
        return etat.semaine?.date === jour && arrivee.semaine !== jour ? SEMAINE_NOTEE : null;
      case 'annonce':
        return details.length > arrivee.details ? detailChoisi(details[details.length - 1]) : null;
      case 'premiersPas':
        // Le jour de l'arrêt, « Mon prochain pas » est dans la suite : retirée d'ici, l'accusé s'y dit.
        return rangeIci ? ACCUSE_RANGE : null;
      default:
        return null;
    }
  };
  const accuseDit = accuseSuite();
  const accuseNonEcrit =
    (faite?.id === 'pointDuJour' && pointDuJour.ecritureImpossible) || (faite?.id === 'suivi' && ecritureImpossible);
  /** L'accusé, rendu après `rang` cartes de la suite : la place de la chose faite. */
  const accuseApres = (rang: number): ReactNode =>
    accuseDit !== null &&
    faite?.rang === rang && (
      <p className={styles.phrase} role="status">
        {accuseDit}
        {accuseNonEcrit && ` ${ECRITURE_IMPOSSIBLE}`}
      </p>
    );

  /** La carte des quatorze jours, une fois répondue pendant cette visite : elle part. */
  const [revueRepondue, setRevueRepondue] = useState(false);
  // Montrée : le délai de quatorze jours repart d'aujourd'hui (elle reste lisible pendant la visite,
  // la carte du moment étant figée à l'arrivée ; elle ne revient pas à la visite suivante).
  useEffect(() => {
    if (moment.revue) modifier(noterRevueMontree);
  }, [moment.revue, modifier]);

  /** Ce que reçoit la carte des premiers pas, quel que soit l'objectif. */
  const pourLesPas = {
    etat,
    jour,
    sources: sourcesPas,
    onOuvrirMonObjectif,
    onOuvrirOutil,
    onOuvrirComprendre,
    onOuvrirDossier,
    onOuvrirModule,
  };

  /**
   * Une carte, à sa place : chacune décide encore seule de ce qu'elle rend pendant la visite.
   * `depliee` : la carte « Ensuite » montre le contenu de la chose, pas une ligne à ouvrir.
   */
  const carte = (id: IdCarte, depliee = false): ReactNode => {
    switch (id) {
      case 'objectif':
        return due ? (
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
          plusTard && aMontrer('premiersPas', sources) && <CartePremiersPas objectif="reflexion" {...pourLesPas} />
        );
      case 'reprise':
        return (
          <Reprise
            entree="due"
            etat={etat}
            jour={jour}
            fin={finDeReprise(joursEcart, jour)}
            ecritureImpossible={ecritureImpossible}
            modifier={modifier}
            reprendre={reprendre}
            onPassee={() => setReprisePassee(true)}
          />
        );
      case 'premiersPas':
        if (plusTard) return <CartePremiersPas objectif="reflexion" {...pourLesPas} />;
        // « Mon prochain pas », jusqu'à ce qu'elle soit retirée ; puis l'accusé, une fois.
        return etat.objectif !== null && carteAMontrer(premiersPas, etat.objectif) ? (
          <CartePremiersPas
            objectif={etat.objectif}
            {...pourLesPas}
            onRanger={() => {
              rangerPremiersPas(etat.objectif!);
              setRangeIci(true);
            }}
          />
        ) : (
          rangeIci && (
            <p className={styles.phrase} role="status">
              {ACCUSE_RANGE}
            </p>
          )
        );
      case 'suivi':
        // « Je n'y suis pas encore » : aucune carte de suivi (ni date, ni chiffre de la semaine).
        return (
          etat.objectif !== null &&
          !reflexion && (
            <CartesSuivi
              etat={etat}
              jour={jour}
              ecritureImpossible={ecritureImpossible}
              modifier={modifier}
              choisir={choisir}
              onOuvrirMonObjectif={onOuvrirMonObjectif}
              onObjectifChoisi={(objectif, de) => {
                setReponse({ objectif, de });
                setArretTouche(objectif === 'arrete');
              }}
            />
          )
        );
      case 'choixCompagnon':
        return (
          !due &&
          vue.choixAProposer && (
            <CarteChoixCompagnon
              etat={memoire}
              stade={vue.stade}
              onChoisir={(id) => modifierCompagnon((e) => choisirCompagnon(e, id))}
              onPlusTard={() => modifierCompagnon(reporterChoix)}
            />
          )
        );
      case 'annonce':
        // Une annonce à la fois (nouveau niveau, sinon nouvelle victoire).
        return <Annonce onOuvrirVictoires={onOuvrirVictoires} />;
      case 'pointDuJour':
        return (
          <PointDuJour
            deplie={depliee}
            onFait={(suivant, refusee) => setPointDuJour({ etat: suivant, ecritureImpossible: refusee })}
          />
        );
      case 'aLire':
        return (
          <Compagnon
            onOuvrirFiche={onOuvrirFiche}
            onOuvrirOutil={onOuvrirOutil}
            onOuvrirDossier={onOuvrirDossier}
            objectif={etat.objectif}
            dateArret={etat.dateArret}
          />
        );
      case 'question':
        return <QuestionRepartie depliee={depliee} onFait={(suivant, accuseQuestion) => setQuestion({ etat: suivant, accuse: accuseQuestion })} />;
    }
  };

  return (
    <div className={styles.container}>
      <CheminDePierres
        titre={NOM_APP}
        sousTitre={date}
        compagnon={
          memoire.choisi !== null && (
            <CompagnonEnTete id={memoire.choisi} choisis={details} stade={vue.stade} />
          )
        }
      />
      {/* Au retour de « Noter une cigarette » (P23/S10) : sous le bandeau, vu sans défiler. */}
      <div className={styles.accuse}>{accuse}</div>
      {/* La bulle du bouton « Envie », à la première arrivée (P22/S10). */}
      <Bulle espace="aujourdhui" occupe={moment.carte === 'choixCompagnon'} />
      {/* En tête, les repères (P18, planche 3 : le compte à rebours d'abord) — seulement une fois
          l'objectif choisi et sa question passée. « Je n'y suis pas encore » : son repère fixe, sans
          date ni chiffre ; après « Plus tard », le même sans le libellé. « Choisir mes repères » n'est plus
          ici (Mon parcours). */}
      {!due && etat.objectif !== null && (
        <div className={styles.reperes}>
          {reflexion ? (
            <RepereReflexion onChangerReponse={() => onOuvrirMonObjectif()} />
          ) : (
            <Indicateurs etat={etat} jour={jour} onOuvrirParcours={onOuvrirParcours} />
          )}
        </div>
      )}
      {plusTard && (
        <div className={styles.reperes}>
          <ReperePlusTard onChoisir={() => onOuvrirMonObjectif()} />
        </div>
      )}
      {/* Le jour de l'arrêt (P23/S9), jusqu'au soir : hors de la carte du moment, figée à l'arrivée, alors que
          « J'arrête aujourd'hui » peut venir d'être touché. */}
      {premierJour(etat, jour) && (
        <div className={styles.premierJour}>
          <PremierJour jour={jour} prendreFocus={arretTouche} />
        </div>
      )}
      {/* La carte du moment, et ce qui se dit à sa place : la phrase de « Plus tard » (sortie de la
          présentation), la phrase après une réponse sur l'objectif. Vide : pas de marge fantôme. */}
      <div ref={momentRef} tabIndex={-1} className={styles.moment} data-carte={moment.carte ?? undefined}>
        {plusTardDit && !due && etat.objectif === null && (
          <p className={styles.phrase} role="status">
            {PHRASE_PLUS_TARD}
          </p>
        )}
        {!due && etat.objectif !== null && reponse !== null && reponse.objectif === etat.objectif && (
          <PhraseApresChoix
            objectif={reponse.objectif}
            de={reponse.de}
            dateArret={etat.dateArret}
            jour={jour}
            ecritureImpossible={ecritureImpossible}
          />
        )}
        {moment.carte !== null && carte(moment.carte)}
      </div>
      {/* « Je n'y suis pas encore », tous les quatorze jours : discrète, juste après la carte du moment
          (P18, planche 2), les quatre réponses ; elle part une fois répondue. */}
      {moment.revue && !revueRepondue && (
        <div className={styles.moment} data-carte="revue">
          <ChoixObjectif
            etat={etat}
            jour={jour}
            variante="revue"
            onValider={(objectif, saisie) => {
              const de = etat.objectif;
              choisir(objectif, saisie);
              setRevueRepondue(true);
              setReponse({ objectif, de });
            }}
          />
        </div>
      )}
      <div className={styles.rangs}>
        {/* à revalider (Thibault) : résumé du geste, pour le lecteur d'écran */}
        <button type="button" className={styles.rang} onClick={onNoter}>
          <span className={styles.rangTexte}>
            <span className={styles.rangTitre}>Noter une cigarette</span>
            <span className={styles.masque}>Ajoutez-la à votre carnet en quelques secondes.</span>
          </span>
          {/* L'ambre reste sur son signe (planche 8). */}
          <span className={styles.plus} aria-hidden="true">
            <Plus size={20} strokeWidth={2.4} />
          </span>
        </button>
      </div>
      {/* La suite du jour (P22/S7, planche 3 A) : une carte dépliée, les suivantes derrière « Voir le
          reste » — absentes de la page tant qu'il n'est pas ouvert. */}
      {moment.ensuite.length > 0 && (
        <div ref={suiteRef} tabIndex={-1} className={styles.suite}>
          {reste.length > 0 && <h2 className={styles.suiteTitre}>{ENSUITE}</h2>}
          {accuseApres(0)}
          {reste.length > 0 && (
            <div key={reste[0]} tabIndex={-1} className={styles.suiteCarte} data-suite={reste[0]}>
              {carte(reste[0], true)}
            </div>
          )}
          {accuseApres(1)}
          {reste.length > 1 && (
            <button
              type="button"
              className={styles.voirReste}
              aria-expanded={deplie}
              aria-controls={deplie ? 'aujourdhui-reste' : undefined}
              onClick={() => setDeplie((d) => !d)}
            >
              {VOIR_LE_RESTE}
              <ChevronRight size={20} aria-hidden="true" className={deplie ? styles.ouvert : styles.chevron} />
            </button>
          )}
          {reste.length > 1 && deplie && (
            <div id="aujourdhui-reste" className={styles.reste}>
              {reste.slice(1).map((id, i) => (
                <Fragment key={id}>
                  <div tabIndex={-1} className={styles.suiteCarte} data-suite={id}>
                    {carte(id)}
                  </div>
                  {accuseApres(i + 2)}
                </Fragment>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
