import { useCallback, useEffect, useRef, useState } from 'react';
import { trouverDossier } from '../content/tabac/dossiers';
import { OUTILS } from '../content/tabac/outils';
import { favorisCourants } from './favoris/favoris';
import { choisirExercice } from './outils/exerciceEnvie';
import NoterCigarette, { AccuseNote } from './carnet/NoterCigarette';
import PatientCarnet from './carnet/PatientCarnet';
import type { EcartNote } from './compagnon/regles';
import Aujourdhui from './espaces/Aujourdhui';
import BarreOnglets from './espaces/BarreOnglets';
import Fiche from './compagnon/Fiche';
import LecteurDossier from './dossiers/LecteurDossier';
import MesDonnees from './espaces/MesDonnees';
import EcranCompagnon from './monCompagnon/EcranCompagnon';
import MonParcours from './espaces/MonParcours';
import Reglages from './espaces/Reglages';
import PageSources from './sources/PageSources';
import JeDepasseMesCraintes from './craintes/JeDepasseMesCraintes';
import ParcoursMotivations from './motivations/ParcoursMotivations';
import MonObjectif from './objectif/MonObjectif';
import MesVictoires from './progression/MesVictoires';
import EcranTest from './profil/EcranTest';
import MonProfil from './profil/MonProfil';
import PatientSubstituts from './substituts/PatientSubstituts';
import Protocole from './substituts/Protocole';
import PatientSituations, { OUTIL_ECART } from './situations/PatientSituations';
import { initialiserDonnees } from './lib/donnees';
import { presentationAMontrer } from './ouverture/etat';
import Presentation, { type FinPresentation } from './ouverture/Presentation';
import {
  ACCUEIL,
  allerDansDossier,
  allerDansPresentation,
  barreVisible,
  changerEspace,
  changerExercice,
  direCeQuiSePasse,
  estRacine,
  etatOuAccueil,
  lectureDe,
  lireEtat,
  ouvrirCarnet,
  ouvrirComprendre,
  ouvrirDossier,
  ouvrirEnvie,
  ouvrirEspace,
  ouvrirFiche,
  ouvrirMesVictoires,
  ouvrirModule,
  ouvrirMonObjectif,
  ouvrirNoter,
  ouvrirOutil,
  ouvrirSousEcran,
  retourExercice,
  retourFinEnvie,
  retourFinPresentation,
  titrePage,
  type Espace,
  type Nav,
  type SousEcran,
} from './navigation';
import styles from './PatientApp.module.css';

function PatientApp() {
  // Amorçage du magasin de données : UNE fois, synchrone, avant le premier rendu des écrans
  // (qui lisent `localStorage` dans leurs propres initialiseurs). Idempotent, ne lève jamais.
  const [etatDonnees] = useState(() => initialiserDonnees());
  /**
   * La porte de la présentation (P12/S14, R1) : décidée UNE fois, au lancement, juste après
   * l'amorçage, puis gardée en mémoire — jamais abonnée aux changements de données : « Tout
   * effacer » en cours de séance ne la fait pas surgir ; elle revient au lancement suivant, faute de
   * marque. Stockage indisponible : montrée à chaque lancement, jamais deux fois dans une séance.
   */
  const [presentationOuverte, setPresentationOuverte] = useState(() => presentationAMontrer(etatDonnees));
  const [nav, setNav] = useState<Nav>(() => etatOuAccueil(window.history.state));
  /** Entrée de base à écrire une fois revenu en arrière (changement d'onglet depuis un sous-écran). */
  const enAttente = useRef<Nav | null>(null);
  /** Fin de la présentation au-delà du premier écran : la porte se ferme au retour sur l'entrée de base. */
  const fermerAuRetour = useRef(false);
  /**
   * Fin d'une envie vers un autre écran (P18/S5 : « Noter cette cigarette », « Mon plan de secours ») : on
   * remonte d'abord à l'écran d'où « Envie » a été touché, puis ce rappel empile le nouvel écran sur lui
   * — rien de l'envie ne reste dans la pile. Le rappel reçoit l'écran atteint.
   */
  const apresEnvie = useRef<((arrivee: Nav) => Nav) | null>(null);

  useEffect(() => {
    // Premier chargement : état absent ou d'un ancien format → Aujourd'hui est l'entrée de base
    // (le premier « précédent » quitte l'app).
    if (!lireEtat(window.history.state)) window.history.replaceState(ACCUEIL, '');
    const onPop = (e: PopStateEvent) => {
      const cible = enAttente.current;
      if (cible) {
        enAttente.current = null;
        window.history.replaceState(cible, '');
        if (fermerAuRetour.current) {
          fermerAuRetour.current = false;
          setPresentationOuverte(false);
        }
        setNav(cible);
        return;
      }
      const suite = apresEnvie.current;
      if (suite) {
        apresEnvie.current = null;
        const entree = suite(etatOuAccueil(e.state));
        window.history.pushState(entree, '');
        setNav(entree);
        return;
      }
      setNav(etatOuAccueil(e.state));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    // Présentation à la première ouverture : son écran, quel que soit l'état (absent = le premier).
    document.title = titrePage(presentationOuverte ? { ...nav, presentation: nav.presentation ?? 0 } : nav);
    window.scrollTo(0, 0);
  }, [nav, presentationOuverte]);

  /**
   * Comment la présentation s'est terminée (un objectif choisi, ou « Plus tard ») : dit une fois sur
   * Aujourd'hui, où elle mène — même mécanique que l'accusé ci-dessous. En mémoire seulement.
   */
  const [sortie, setSortie] = useState<{ fin: FinPresentation; arrivee: Nav | null } | null>(null);
  useEffect(() => {
    setSortie((s) => {
      if (s === null) return null;
      if (s.arrivee === null) return { ...s, arrivee: nav };
      return s.arrivee === nav ? s : null;
    });
  }, [nav]);

  /**
   * L'accusé d'une cigarette notée (P12/S9, planche 5-A) : posé à « Ajouter » (`arrivee: null`), il
   * se fixe sur l'écran où l'on revient, et vit le temps de cet écran — le premier écran suivant
   * l'oublie. En mémoire seulement, jamais dans l'historique.
   */
  const [accuse, setAccuse] = useState<{ ecart: EcartNote; arrivee: Nav | null } | null>(null);
  useEffect(() => {
    setAccuse((a) => {
      if (a === null) return null;
      if (a.arrivee === null) return nav.noter ? a : { ...a, arrivee: nav };
      return a.arrivee === nav ? a : null;
    });
  }, [nav]);

  /** Empile une entrée d'historique (sous-écran ou raccourci vers un autre espace). */
  const empiler = useCallback((entree: Nav) => {
    window.history.pushState(entree, '');
    setNav(entree);
  }, []);

  /**
   * « Envie » (P16/S7) : les favoris sont lus au moment du toucher, l'exercice choisi s'ouvre d'emblée
   * (une seule entrée). Déjà en mode envie : rien.
   */
  const lancerEnvie = () => {
    const suivant = ouvrirEnvie(nav, choisirExercice(favorisCourants(), OUTILS));
    if (suivant !== nav) empiler(suivant);
  };

  /**
   * Quitte l'envie pour un autre écran (fin d'envie, après « Pas cette fois ») : remonte à l'écran d'où
   * « Envie » a été touché (`retourFinEnvie`), puis empile `construire(arrivee)` dessus ; « précédent »
   * ramène alors à cet écran, pas à l'exercice. Entrée de départ introuvable : on empile sur l'écran courant.
   */
  const sortirDeLEnvieVers = (construire: (arrivee: Nav) => Nav) => {
    const retour = retourFinEnvie(nav);
    if (retour > 0) {
      apresEnvie.current = construire;
      back(retour);
    } else empiler(construire(nav));
  };

  /** Remplace l'entrée courante (« Autre chose ? » pendant une envie : pas d'entrée par exercice essayé). */
  const remplacer = useCallback((entree: Nav) => {
    window.history.replaceState(entree, '');
    setNav(entree);
  }, []);

  const ouvrir = useCallback((sous: SousEcran) => empiler(ouvrirSousEcran(nav, sous)), [empiler, nav]);
  const aller = useCallback((espace: Espace) => empiler(ouvrirEspace(nav, espace)), [empiler, nav]);

  /** Remonte de `n` entrées. */
  const back = useCallback((n = 1) => window.history.go(-n), []);

  /** Onglet : revient à l'entrée de base, qu'on remplace par la racine de l'espace choisi. */
  const choisirEspace = useCallback(
    (espace: Espace) => {
      const { retour, cible } = changerEspace(nav, espace);
      if (retour === 0) {
        window.history.replaceState(cible, '');
        setNav(cible);
      } else {
        enAttente.current = cible;
        back(retour);
      }
    },
    [nav, back],
  );

  /**
   * Fin de la présentation (première ouverture ; la marque est déjà écrite) : retour à l'entrée de
   * base, remplacée par Aujourd'hui — « précédent » quitte alors l'app, jamais un écran de la
   * présentation. La porte se ferme à l'arrivée, pour qu'aucun écran de la présentation rouverte ne
   * s'affiche entre-temps.
   */
  const terminerPresentation = (fin: FinPresentation) => {
    setSortie({ fin, arrivee: null });
    if (nav.idx === 0) {
      setPresentationOuverte(false);
      window.history.replaceState(ACCUEIL, '');
      setNav(ACCUEIL);
    } else {
      fermerAuRetour.current = true;
      enAttente.current = ACCUEIL;
      back(nav.idx);
    }
  };

  /** La présentation rouverte depuis « À propos » : « Fermer » ramène d'où l'on vient. */
  const fermerPresentation = () => {
    const retour = retourFinPresentation(nav);
    if (retour > 0) back(retour);
    else choisirEspace(nav.espace);
  };

  // Dossier ouvert dans Comprendre : sa position de lecture vient de la navigation.
  const lecture = nav.espace === 'comprendre' ? lectureDe(nav) : null;
  const dossierOuvert = lecture !== null && nav.dossier !== undefined ? trouverDossier(nav.dossier) : undefined;
  /** La présentation, à la première ouverture (porte ouverte) ou rouverte depuis « À propos ». */
  const presentation = presentationOuverte ? 'premiere' : nav.presentation !== undefined ? 'revue' : null;
  /** La barre du bas : absente pendant la présentation, un dossier en plein écran, un outil ouvert. */
  const avecBarre = barreVisible(nav, presentationOuverte);

  // La zone de l'accusé est montée sur l'écran d'arrivée dès le retour, vide, puis remplie : son
  // contenu est ainsi annoncé (`role="status"`). Hors d'une saisie, rien n'est monté.
  // Aujourd'hui, Mon parcours et le carnet lui font une place ; ailleurs (une envie lancée de Comprendre ou
  // d'Outils, puis « Pas cette fois »), il se pose au-dessus de l'écran.
  const placeAccuse = nav.espace === 'aujourdhui' || (nav.espace === 'parcours' && (nav.carnet === true || estRacine(nav)));
  const ouvrirPlanDeSecours = () => empiler(ouvrirOutil(nav, OUTIL_ECART));
  const accuseIci =
    accuse !== null && !nav.noter && (accuse.arrivee === null || accuse.arrivee === nav) ? (
      <AccuseNote
        accuse={accuse.arrivee === nav ? accuse.ecart : null}
        horsEcran={!placeAccuse}
        onOuvrirPlan={ouvrirPlanDeSecours}
        onOuvrirFiche={(id) => empiler(ouvrirFiche(nav, id))}
      />
    ) : undefined;
  /** « Ajouter » sur l'écran Noter : la cigarette est gardée, on revient d'où l'on vient avec l'accusé. */
  const apresNote = (ecart: EcartNote) => {
    setAccuse({ ecart, arrivee: null });
    back(1);
  };

  return (
    <div className={styles.app}>
      {etatDonnees.etat === 'donnees-plus-recentes' && (
        // à revalider (Thibault)
        <p role="status" className={styles.bandeau}>
          Vos données viennent d'une version plus récente de l'application.
        </p>
      )}
      <main className={avecBarre || presentation !== null ? styles.contenu : `${styles.contenu} ${styles.sansReserve}`}>
        {presentation !== null && (
          <Presentation
            mode={presentation}
            ecran={nav.presentation ?? 0}
            onAller={(ecran) => empiler(allerDansPresentation(nav, ecran))}
            onPrecedent={() => back(1)}
            onTerminer={terminerPresentation}
            onFermer={fermerPresentation}
          />
        )}
        {presentation === null && !placeAccuse && accuseIci}
        {presentation === null && nav.espace === 'aujourdhui' && (
          <Aujourdhui
            onNoter={() => empiler(ouvrirNoter(nav))}
            accuse={accuseIci}
            onOuvrirFiche={(id) => empiler(ouvrirFiche(nav, id))}
            onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
            onOuvrirDossier={(id) => empiler(ouvrirDossier(nav, id))}
            onOuvrirParcours={() => aller('parcours')}
            onOuvrirComprendre={(cible) => empiler(ouvrirComprendre(nav, cible))}
            onOuvrirModule={(module) => empiler(ouvrirModule(nav, module))}
            onOuvrirMonObjectif={(vers) => empiler(ouvrirMonObjectif(nav, vers))}
            onOuvrirVictoires={() => empiler(ouvrirMesVictoires(nav))}
            depuisPresentation={sortie !== null && (sortie.arrivee === null || sortie.arrivee === nav) ? sortie.fin : undefined}
          />
        )}
        {presentation === null && nav.espace === 'comprendre' &&
          (nav.section ? (
            <Protocole
              section={nav.section}
              onBack={() => back(1)}
              onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
            />
          ) : dossierOuvert && lecture ? (
            <LecteurDossier
              // Une entrée d'historique = un écran neuf : focus sur son titre, quiz repris à zéro.
              key={nav.idx}
              dossier={dossierOuvert}
              etat={lecture}
              onAller={(suite) => empiler(allerDansDossier(nav, suite))}
              onPrecedent={() => back(1)}
              onQuitter={() => choisirEspace('comprendre')}
              onOuvrirLien={(cible) => (cible === 'securite' ? ouvrir({ section: 'limites' }) : aller('parcours'))}
              onOuvrirDossier={(id) => empiler(ouvrirDossier(nav, id))}
            />
          ) : nav.fiche ? (
            <Fiche
              ficheId={nav.fiche}
              onBack={() => back(1)}
              onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
              onOuvrirSection={(section) => ouvrir({ section })}
            />
          ) : (
            <PatientSubstituts
              liste={nav.liste ?? null}
              onOpenListe={(liste) => ouvrir({ liste })}
              forme={nav.forme ?? null}
              onOpenForme={(forme) => ouvrir({ forme })}
              onBack={() => back(1)}
              onOpenSection={(section) => ouvrir({ section })}
              onOpenFiche={(fiche) => ouvrir({ fiche })}
              onOpenDossier={(id) => empiler(ouvrirDossier(nav, id))}
            />
          ))}
        {/* Les deux modules (P17/S7) : leurs étapes restent internes (la maquette ne demande pas une
            entrée d'historique par étape) ; « précédent » sort du module. */}
        {presentation === null && nav.espace === 'outils' && nav.motivations && <ParcoursMotivations onBack={() => back(1)} />}
        {presentation === null && nav.espace === 'outils' && nav.craintes && (
          <JeDepasseMesCraintes
            onBack={() => back(1)}
            onOuvrirRenvoi={(renvoi) =>
              empiler(renvoi.type === 'outil' ? ouvrirOutil(nav, renvoi.id) : ouvrirDossier(nav, renvoi.id))
            }
          />
        )}
        {presentation === null && nav.espace === 'outils' && !nav.motivations && !nav.craintes && (
          <PatientSituations
            // Le mode envie remonte l'écran à chaque entrée ou sortie du mode : l'échelle repart
            // sans valeur, rien d'un parcours ne passe au suivant. Pendant l'envie, l'écran reste
            // monté d'une entrée à l'autre (« Autre chose ? », les phrases) : l'échelle garde sa valeur.
            key={nav.envie ? 'envie' : 'outils'}
            envie={nav.envie === true}
            // Fin du parcours d'une envie : retour à l'écran du raccourci (le mode s'arrête) ;
            // entrée de départ introuvable → Aujourd'hui, comme un changement d'onglet.
            onFinEnvie={() => {
              const retour = retourFinEnvie(nav);
              if (retour > 0) back(retour);
              else choisirEspace('aujourdhui');
            }}
            onChangerExercice={(id) => remplacer(changerExercice(nav, id))}
            onDireCeQuiSePasse={() => empiler(direCeQuiSePasse(nav))}
            // « Revenir à mon exercice » (P18/S3, T3) : sur un écran empilé dans l'envie, on remonte
            // jusqu'à l'exercice laissé ; le mode envie reste. Rien à retrouver : pas de bouton.
            onRevenirExercice={retourExercice(nav) > 0 ? () => back(retourExercice(nav)) : undefined}
            // Fin d'une envie après « Pas cette fois » (P18/S5, planche 6) : on remonte d'où « Envie » a été
            // touché, puis « Noter une cigarette » (moment dit pendant l'envie touché d'avance) ou le plan
            // de secours s'empile dessus — « précédent » ramène à cet écran, pas à l'exercice.
            onNoterCigarette={(moment) => sortirDeLEnvieVers((arrivee) => ouvrirNoter(arrivee, moment))}
            onOuvrirPlanDeSecours={() => sortirDeLEnvieVers((arrivee) => ouvrirOutil(arrivee, OUTIL_ECART))}
            onBack={() => choisirEspace('aujourdhui')}
            onNavigate={() => empiler(ouvrirCarnet(nav))}
            onOuvrirGuideSubstituts={() => empiler(ouvrirComprendre(nav, { liste: 'substituts' }))}
            phrase={nav.phrase ?? null}
            outil={nav.outil ?? null}
            onOpenPhrase={(phrase) => ouvrir({ phrase })}
            onOpenOutil={(outil) => ouvrir({ outil })}
            onCloseOutil={() => back(1)}
            onOpenMotivations={() => ouvrir({ motivations: true })}
            onOpenCraintes={() => ouvrir({ craintes: true })}
            // Outil ouvert sans phrase : pas d'entrée « phrase » à remonter, on empile la racine de
            // Mes outils (les sept phrases) ; « précédent » ramène à l'outil. En mode envie, un outil
            // sans phrase vient de la racine en mode envie : on y remonte, le mode reste.
            onOtherSituation={() =>
              nav.phrase ? back(nav.outil ? 2 : 1) : nav.envie ? back(1) : aller('outils')
            }
          />
        )}
        {presentation === null &&
          nav.espace === 'parcours' &&
          (nav.test ? (
            <EcranTest test={nav.test} onBack={() => back(1)} />
          ) : nav.monObjectif ? (
            <MonObjectif vers={nav.vers} onBack={() => back(1)} />
          ) : nav.victoires ? (
            <MesVictoires onBack={() => back(1)} />
          ) : nav.compagnon ? (
            <EcranCompagnon onBack={() => back(1)} />
          ) : nav.profil ? (
            <MonProfil
              onBack={() => back(1)}
              onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
              onOuvrirTest={(test) => ouvrir({ test })}
            />
          ) : nav.donnees ? (
            <MesDonnees onBack={() => back(1)} />
          ) : nav.sources ? (
            <PageSources onBack={() => back(1)} />
          ) : nav.reglages ? (
            // Derrière la roue (P16/S4) : profil et données s'empilent sur les Réglages,
            // « précédent » y ramène, puis à Mon parcours.
            <Reglages
              onBack={() => back(1)}
              onOuvrirProfil={() => ouvrir({ profil: true })}
              onOuvrirDonnees={() => ouvrir({ donnees: true })}
              onRevoirPresentation={() => empiler(allerDansPresentation(nav, 0))}
              onOuvrirSources={() => ouvrir({ sources: true })}
            />
          ) : nav.noter ? (
            <NoterCigarette
              // Le moment dit pendant l'envie, touché d'avance (P18/S5) ; sans moment, aucune pastille.
              moment={nav.moment}
              onBack={() => back(1)}
              onNotee={apresNote}
              onOuvrirPlan={ouvrirPlanDeSecours}
              onOuvrirFiche={(id) => empiler(ouvrirFiche(nav, id))}
            />
          ) : nav.carnet ? (
            <PatientCarnet
              onBack={() => back(1)}
              onNoter={() => empiler(ouvrirNoter(nav))}
              accuse={accuseIci}
              // L'outil proposé pour le moment le plus fréquent de la semaine (P18/S5).
              onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
            />
          ) : (
            <MonParcours
              onNoter={() => empiler(ouvrirNoter(nav))}
              onOuvrirCarnet={() => empiler(ouvrirCarnet(nav))}
              accuse={accuseIci}
              onOuvrirReglages={() => ouvrir({ reglages: true })}
              onOuvrirMonObjectif={(vers) => empiler(ouvrirMonObjectif(nav, vers))}
              onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
              onOuvrirComprendre={(cible) => empiler(ouvrirComprendre(nav, cible))}
              onOuvrirVictoires={() => ouvrir({ victoires: true })}
              onOuvrirCompagnon={() => ouvrir({ compagnon: true })}
              onOuvrirDossier={(id) => empiler(ouvrirDossier(nav, id))}
              onOuvrirModule={(module) => empiler(ouvrirModule(nav, module))}
            />
          ))}
      </main>
      {avecBarre && (
        // « Envie » EMPILE l'exercice choisi sur l'écran courant (on ne change pas d'onglet) : la fin
        // de l'envie ramène d'où l'on vient (réponse du 2026-12-15).
        <BarreOnglets actif={nav.espace} onChange={choisirEspace} onEnvie={lancerEnvie} />
      )}
    </div>
  );
}

export default PatientApp;
