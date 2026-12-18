import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import Compagnon, { lirePropositions } from '../compagnon/Compagnon';
import { NOM_APP } from '../identite';
import CarteChoixCompagnon from '../monCompagnon/CarteChoixCompagnon';
import CompagnonEnTete from '../monCompagnon/CompagnonEnTete';
import { choisirCompagnon, reporterChoix } from '../monCompagnon/etat';
import { useVueCompagnon } from '../monCompagnon/useCompagnon';
import CartesSuivi from '../objectif/CartesSuivi';
import ChoixObjectif from '../objectif/ChoixObjectif';
import { noterRevueMontree, type Jour, type Objectif } from '../objectif/objectif';
import { RepereReflexion } from '../objectif/RepereAccueil';
import { carteObjectifDue } from '../objectif/regles';
import { ECRITURE_IMPOSSIBLE, passage, PHRASE_PLUS_TARD, renvoiSurAujourdhui } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import { carteAMontrer, lireSourcesPas, rangerPremiersPas, usePremiersPas } from '../ouverture/etat';
import type { FinPresentation } from '../ouverture/Presentation';
import { CartePremiersPas } from '../ouverture/CartePremiersPas';
import { ACCUSE_RANGE } from '../ouverture/premiersPas';
import type { CibleComprendre, ModuleOutils } from '../navigation';
import { lirePointDuJour } from '../pointDuJour/etatPointDuJour';
import PointDuJour from '../pointDuJour/PointDuJour';
import Annonce from '../progression/Annonce';
import Indicateurs from '../progression/Indicateurs';
import { useProgression } from '../progression/useProgression';
import QuestionRepartie from '../questions/QuestionRepartie';
import { lireEtat as lireReponses, valeursDe } from '../tests/reponses';
import CheminDePierres from './CheminDePierres';
import { carteDuMoment, sousLigne, type IdCarte } from './carteDuMoment';
import styles from './Aujourdhui.module.css';

interface AujourdhuiProps {
  /** « Noter une cigarette » : ouvre directement l'écran de saisie « Noter une cigarette » (P12/S9). */
  onNoter: () => void;
  /** L'accusé d'une cigarette notée depuis l'accueil, au retour (`AccuseNote`), sous sa ligne. */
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

// à revalider (Thibault) : libellé de la ligne qui déplie les autres cartes
export const ENSUITE = 'Ensuite';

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
 * Espace Aujourd'hui : l'accueil (P16/S1, planche 1 de `design/maquettes/patient-canevas.html` ;
 * P18/S2, planche 3 de `design/maquettes/corrections-revue.html`). De haut en bas : le bandeau
 * (chemin de pierres, date du jour, nom de l'app) · **en tête**, le repère de l'objectif choisi (le
 * compte à rebours de « Je prépare un arrêt ») · **une** carte, celle du moment (`carteDuMoment` : la
 * première des huit qui a quelque chose à montrer — « Mon prochain pas » au premier jour) · la ligne
 * « Noter une cigarette » et son accusé · la ligne « Ensuite », qui déplie les autres cartes dues,
 * dans le même ordre. « Choisir mes repères » n'est plus ici : il vit dans Mon parcours.
 *
 * La carte est choisie au montage et ne change pas pendant la visite : répondre au point du jour ou
 * choisir un détail dans l'annonce laisse son accusé lisible à sa place. Elle se recalcule à la
 * visite suivante. Exception : « Où en êtes-vous ? » répondue, la phrase de renvoi prend sa place.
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
  const { etat, jour, ecritureImpossible, modifier, choisir, passerCarte } = useObjectif();
  /** La réponse donnée pendant cette visite : sa phrase de renvoi se dit une fois, à la place de la carte. */
  const [reponse, setReponse] = useState<{ objectif: Objectif; de: Objectif | null } | null>(() =>
    depuisPresentation !== undefined && depuisPresentation !== 'plus-tard' ? depuisPresentation : null,
  );
  /** « Plus tard » sur le dernier écran de la présentation : sa phrase se dit une fois, ici. */
  const [plusTardDit] = useState(() => depuisPresentation === 'plus-tard');
  // « Où en êtes-vous ? » du premier choix (aucun objectif) : elle prend la place de tout le reste.
  // Pour « je n'y suis pas encore », la carte des quatorze jours ne prend la place de rien (`moment.revue`).
  const due = etat.objectif === null && carteObjectifDue(etat, jour);
  const reflexion = etat.objectif === 'reflexion';
  const { etat: memoire, vue, modifier: modifierCompagnon } = useVueCompagnon();
  const { etat: gestes, contexte } = useProgression();
  const premiersPas = usePremiersPas();
  /** « Ne plus afficher ici » pendant cette visite : l'accusé se dit une fois, à la place de la carte. */
  const [rangeIci, setRangeIci] = useState(false);
  /** « Ensuite » déplié : replié à chaque arrivée, jamais gardé. */
  const [deplie, setDeplie] = useState(false);
  const [date] = useState(() => dateDuJour(new Date()));
  /** Ce que l'appareil sait des pas faits, lu à l'arrivée : la carte du moment et « Mon prochain pas » le partagent. */
  const [sourcesPas] = useState(() => lireSourcesPas(etat));

  // La carte du moment, choisie UNE fois, à l'arrivée sur l'écran (état initial paresseux, comme
  // `Compagnon` et `QuestionRepartie` figent leurs propositions).
  const [moment] = useState(() => {
    const reponses = lireReponses();
    return carteDuMoment({
      objectif: etat,
      jour,
      premiersPas,
      sourcesPas,
      vueCompagnon: vue,
      progression: gestes,
      contexteVictoires: contexte,
      pointDuJour: lirePointDuJour(),
      propositions: lirePropositions(etat.objectif, etat.dateArret, onOuvrirDossier !== undefined),
      valeurs: valeursDe(reponses),
      questionsPassees: reponses.questionsPassees,
    });
  });

  /** La carte des quatorze jours, une fois répondue pendant cette visite : elle part. */
  const [revueRepondue, setRevueRepondue] = useState(false);
  // Montrée : le délai de quatorze jours repart d'aujourd'hui (elle reste lisible pendant la visite,
  // la carte du moment étant figée à l'arrivée ; elle ne revient pas à la visite suivante).
  useEffect(() => {
    if (moment.revue) modifier(noterRevueMontree);
  }, [moment.revue, modifier]);

  /** Une carte, à sa place : chacune décide encore seule de ce qu'elle rend pendant la visite. */
  const carte = (id: IdCarte): ReactNode => {
    switch (id) {
      case 'objectif':
        return (
          due && (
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
          )
        );
      case 'premiersPas':
        // « Mon prochain pas », jusqu'à ce qu'elle soit retirée ; puis l'accusé, une fois.
        return etat.objectif !== null && carteAMontrer(premiersPas, etat.objectif) ? (
          <CartePremiersPas
            objectif={etat.objectif}
            etat={etat}
            jour={jour}
            sources={{ ...sourcesPas, datePrevue: etat.datePrevue }}
            onOuvrirMonObjectif={onOuvrirMonObjectif}
            onOuvrirOutil={onOuvrirOutil}
            onOuvrirComprendre={onOuvrirComprendre}
            onOuvrirDossier={onOuvrirDossier}
            onOuvrirModule={onOuvrirModule}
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
              onObjectifChoisi={(objectif, de) => setReponse({ objectif, de })}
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
        return <PointDuJour />;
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
        return <QuestionRepartie />;
    }
  };

  return (
    <div className={styles.container}>
      <CheminDePierres
        titre={NOM_APP}
        sousTitre={date}
        compagnon={
          memoire.choisi !== null && (
            <CompagnonEnTete id={memoire.choisi} choisis={memoire.details[memoire.choisi] ?? []} stade={vue.stade} />
          )
        }
      />
      {/* En tête, les repères (P18, planche 3 : le compte à rebours d'abord) — seulement une fois
          l'objectif choisi et sa question passée. « Je n'y suis pas encore » : son repère fixe, sans
          date ni chiffre. « Choisir mes repères » n'est plus ici (Mon parcours). */}
      {!due && etat.objectif !== null && (
        <div className={styles.reperes}>
          {reflexion ? (
            <RepereReflexion onChangerReponse={() => onOuvrirMonObjectif()} />
          ) : (
            <Indicateurs etat={etat} jour={jour} onOuvrirParcours={onOuvrirParcours} />
          )}
        </div>
      )}
      {/* La carte du moment, et ce qui se dit à sa place : la phrase de « Plus tard » (sortie de la
          présentation), la phrase après une réponse sur l'objectif. Vide : pas de marge fantôme. */}
      <div className={styles.moment} data-carte={moment.carte ?? undefined}>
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
        {/* Au retour de « Noter une cigarette » : « C'est noté », ou la phrase après un écart (planche 5-A). */}
        <div className={styles.accuse}>{accuse}</div>
        {moment.ensuite.length > 0 && (
          <button
            type="button"
            className={styles.rang}
            aria-expanded={deplie}
            aria-controls={deplie ? 'aujourdhui-ensuite' : undefined}
            onClick={() => setDeplie((d) => !d)}
          >
            <span className={styles.rangTexte}>
              <span className={styles.rangTitre}>{ENSUITE}</span>
              <span className={styles.rangSous}>{sousLigne(moment.noms)}</span>
            </span>
            <span className={styles.compte}>
              {moment.ensuite.length}
              <ChevronRight size={20} aria-hidden="true" className={deplie ? styles.ouvert : styles.chevron} />
            </span>
          </button>
        )}
      </div>
      {deplie && (
        <div id="aujourdhui-ensuite" className={styles.ensuite}>
          {moment.ensuite.map((id) => (
            <div key={id} className={styles.ensuiteCarte}>
              {carte(id)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
