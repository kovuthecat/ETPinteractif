import { useCallback, useEffect, useRef, useState } from 'react';
import { trouverDossier } from '../content/tabac/dossiers';
import { ID_TITRE_CARNET } from './carnet/PatientCarnet';
import Aujourdhui from './espaces/Aujourdhui';
import BarreOnglets from './espaces/BarreOnglets';
import Fiche from './compagnon/Fiche';
import LecteurDossier from './dossiers/LecteurDossier';
import { pleinEcran } from './dossiers/lecture';
import MesDonnees from './espaces/MesDonnees';
import EcranCompagnon from './monCompagnon/EcranCompagnon';
import MonParcours from './espaces/MonParcours';
import MesMotivations from './motivations/MesMotivations';
import MonObjectif from './objectif/MonObjectif';
import MesVictoires from './progression/MesVictoires';
import EcranTest from './profil/EcranTest';
import MonProfil from './profil/MonProfil';
import PatientSubstituts from './substituts/PatientSubstituts';
import Protocole from './substituts/Protocole';
import PatientSituations from './situations/PatientSituations';
import { initialiserDonnees } from './lib/donnees';
import {
  ACCUEIL,
  allerDansDossier,
  changerEspace,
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
  ouvrirMonObjectif,
  ouvrirOutil,
  ouvrirSousEcran,
  retourFinEnvie,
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
  const [nav, setNav] = useState<Nav>(() => etatOuAccueil(window.history.state));
  /** Entrée de base à écrire une fois revenu en arrière (changement d'onglet depuis un sous-écran). */
  const enAttente = useRef<Nav | null>(null);

  useEffect(() => {
    // Premier chargement : état absent ou d'un ancien format → Aujourd'hui est l'entrée de base
    // (le premier « précédent » quitte l'app).
    if (!lireEtat(window.history.state)) window.history.replaceState(ACCUEIL, '');
    const onPop = (e: PopStateEvent) => {
      const cible = enAttente.current;
      if (cible) {
        enAttente.current = null;
        window.history.replaceState(cible, '');
        setNav(cible);
        return;
      }
      setNav(etatOuAccueil(e.state));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    document.title = titrePage(nav);
    // Arrivée au carnet (D29) : son titre en haut de l'écran, focus dessus ; sinon, en haut.
    const titreCarnet = nav.espace === 'parcours' && nav.carnet ? document.getElementById(ID_TITRE_CARNET) : null;
    if (titreCarnet) {
      titreCarnet.scrollIntoView({ block: 'start' });
      titreCarnet.focus({ preventScroll: true });
    } else window.scrollTo(0, 0);
  }, [nav]);

  /** Empile une entrée d'historique (sous-écran ou raccourci vers un autre espace). */
  const empiler = useCallback((entree: Nav) => {
    window.history.pushState(entree, '');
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

  // Dossier ouvert dans Comprendre : sa position de lecture vient de la navigation. Plein écran
  // pendant les écrans, la proposition et le quiz : la barre des espaces revient à la fin.
  const lecture = nav.espace === 'comprendre' ? lectureDe(nav) : null;
  const dossierOuvert = lecture !== null && nav.dossier !== undefined ? trouverDossier(nav.dossier) : undefined;
  const sansBarre = dossierOuvert !== undefined && lecture !== null && pleinEcran(lecture);

  return (
    <div className={styles.app}>
      {etatDonnees.etat === 'donnees-plus-recentes' && (
        // à revalider (Thibault)
        <p role="status" className={styles.bandeau}>
          Vos données viennent d'une version plus récente de l'application.
        </p>
      )}
      <main className={styles.contenu}>
        {nav.espace === 'aujourdhui' && (
          <Aujourdhui
            onEnvie={() => empiler(ouvrirEnvie(nav))}
            onNoter={() => empiler(ouvrirCarnet(nav))}
            onOuvrirFiche={(id) => empiler(ouvrirFiche(nav, id))}
            onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
            onOuvrirDossier={(id) => empiler(ouvrirDossier(nav, id))}
            onOuvrirParcours={() => aller('parcours')}
            onOuvrirMonObjectif={(vers) => empiler(ouvrirMonObjectif(nav, vers))}
            onOuvrirVictoires={() => empiler(ouvrirMesVictoires(nav))}
          />
        )}
        {nav.espace === 'comprendre' &&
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
        {nav.espace === 'outils' && nav.motivations && <MesMotivations onBack={() => back(1)} />}
        {nav.espace === 'outils' && !nav.motivations && (
          <PatientSituations
            // Le mode envie remonte l'écran à chaque entrée ou sortie du mode : le curseur repart
            // sans valeur, rien d'un parcours ne passe au suivant.
            key={nav.envie ? 'envie' : 'outils'}
            envie={nav.envie === true}
            // Fin du parcours d'une envie : retour à l'écran du raccourci (le mode s'arrête) ;
            // entrée de départ introuvable → Aujourd'hui, comme un changement d'onglet.
            onFinEnvie={() => {
              const retour = retourFinEnvie(nav);
              if (retour > 0) back(retour);
              else choisirEspace('aujourdhui');
            }}
            onBack={() => choisirEspace('aujourdhui')}
            onNavigate={() => empiler(ouvrirCarnet(nav))}
            onOuvrirGuideSubstituts={() => empiler(ouvrirComprendre(nav, { liste: 'substituts' }))}
            situation={nav.situation ?? null}
            outil={nav.outil ?? null}
            onOpenSituation={(situation) => ouvrir({ situation })}
            onOpenOutil={(outil) => ouvrir({ outil })}
            onCloseOutil={() => back(1)}
            onOpenMotivations={() => ouvrir({ motivations: true })}
            // Outil ouvert sans situation : pas d'entrée « situation » à remonter, on empile la
            // liste des situations (racine de Mes outils) ; « précédent » ramène à l'outil.
            // En mode envie, un outil sans situation vient de la racine en mode envie (« Pour
            // vous ») : on y remonte, le mode reste.
            onOtherSituation={() =>
              nav.situation ? back(nav.outil ? 2 : 1) : nav.envie ? back(1) : aller('outils')
            }
          />
        )}
        {nav.espace === 'parcours' &&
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
          ) : (
            <MonParcours
              onOuvrirDonnees={() => ouvrir({ donnees: true })}
              onOuvrirProfil={() => ouvrir({ profil: true })}
              onOuvrirMonObjectif={(vers) => empiler(ouvrirMonObjectif(nav, vers))}
              onOuvrirOutil={(id) => empiler(ouvrirOutil(nav, id))}
              onOuvrirComprendre={(cible) => empiler(ouvrirComprendre(nav, cible))}
              onOuvrirVictoires={() => ouvrir({ victoires: true })}
              onOuvrirCompagnon={() => ouvrir({ compagnon: true })}
            />
          ))}
      </main>
      {!sansBarre && <BarreOnglets actif={nav.espace} onChange={choisirEspace} />}
    </div>
  );
}

export default PatientApp;
