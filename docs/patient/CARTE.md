# Carte de l'app patient

Détail de localisation de `src/patient/**`, déplacé de `PROJECT_MAP.md` (bloc « App d'aide patient
autonome ») le 2026-12-13 pour tenir son plafond. Sert à **trouver** un fichier ; le bloc de
`PROJECT_MAP.md` garde le rôle, les fichiers clés et les vigilances.

Lot L1 « Se comprendre » (CDS-12, test de Horn, Q-MAT) : `src/patient/tests/` (banque d'items, moteur
pur, magasin `reponses.ts`, composant `Question`), `src/patient/profil/` (« Mon profil »),
`src/patient/questions/` (`QuestionRepartie` : une question à la fois, sur Aujourd'hui seulement depuis P22), `src/patient/motivations/`.
Autorité : `docs/patient/L1-se-comprendre.md`, textes d'origine `docs/patient/L1-banque-items.md`.
Lot L2 « Agir » : protocole des substituts (`src/content/tabac/modulation.ts`, `src/patient/substituts/
Protocole.tsx`, « Ajuster mon patch » = `TitrationPatch` en variante patient) ; compagnon (`src/patient/
compagnon/` : `fiches.ts` les treize fiches, `regles.ts` les cinq règles et `proposer`, `Compagnon.tsx`,
`Fiche.tsx`, `aPropos.ts`) ; lecture sûre du carnet : `carnet/lireCarnet.ts`. Autorité : `docs/patient/L2-agir.md`.
Deux dossiers « compagnon », à ne pas confondre (pas de renommage, P10) :
- `src/patient/compagnon/` : la carte « À lire aujourd'hui » (fiches et outils proposés, scriptée, sans dessin).
- `src/patient/monCompagnon/` : le compagnon choisi qui grandit avec les niveaux (P10) — `catalogue.ts`,
  `etat.ts` (clé `etp.patient.compagnon`), `regles.ts` (stade, détails dus et proposés, annonce),
  `dessins/` (`DessinCompagnon.tsx` ; `generes/` : les vingt-quatre compagnons et les décors des
  quatre familles, **générés, à ne pas éditer**, fabriqués par `scripts/generer-compagnons.mjs`
  (`npm run generer:compagnons`) depuis `design/maquettes/compagnon-v2-dessins.cjs` ;
  `mouvements.module.css` : les mouvements ; `formes.tsx` et `details.tsx` n'existent plus), écrans de choix, `ChoixDetail.tsx` (détails après le niveau 5,
  partagé avec `progression/Annonce.tsx` et `progression/CarteNiveau.tsx`), `textes.ts`.
Lot L4 « Apprendre » (P11, P12) : sept dossiers illustrés, lus un écran à la fois, avec un quiz facultatif.
- `src/content/tabac/dossiers/` : le texte des dossiers (`pourquoi-si-dur.ts`, `nicotine-et-fumee.ts`,
  `risques-et-benefices.ts`, `faux-pas-et-rechute.ts`, `prise-de-poids.ts`, `vapoteuse.ts`,
  `methodes-alternatives.ts`, `index.ts` = registre `DOSSIERS`, `types.ts`) et leur
  contrôle de vocabulaire (`controleDossiers.ts` + test : dose, durée d'envie, pronostic, étiquette sur la
  personne…). Contenu partagé, jamais de rendu ; l'identifiant d'un dossier garde son titre de travail.
- `src/patient/dossiers/` : `ListeDossiers.tsx` (les tuiles de Comprendre), `LecteurDossier.tsx` (un écran à
  la fois, une entrée d'historique par écran), `QuizDossier.tsx` + `quiz.ts`, `FinDossier.tsx`,
  `lecture.ts` (position dans le dossier : écrans montrés selon l'objectif, proposition du quiz, fin), `etat.ts` / `useDossiersLus.ts` (clé
  `etp.patient.dossiers` : seuls les dossiers lus jusqu'au dernier écran, avec la date de première lecture ;
  aucune réponse de quiz), `illustrations/` (32 écrans servis par une image, `images.tsx` ; les dessins SVG animés
  restants, un fichier par dossier + `illustrations.module.css`, animations coupées par « réduire les
  animations » ; cadre à hauteur commune 3:2), `textes.ts`, `dossiers.module.css`.
- Suggestions de dossiers : `src/patient/tests/moteur.ts` (table règles → dossiers) et
  `src/patient/compagnon/regles.ts` (carte « À lire aujourd'hui », bloc « Pour vous » de Comprendre).
- Outils refaits pour l'app (cadre commun barre haute + pied « J'ai terminé », `.portee` / `.cadreOutil` dans
  `src/patient/situations/PatientSituations.module.css`) : variantes pilotées par l'attribut `formeApp`
  (`data-liste`, `data-outil`) ; sans cet attribut, rendu inchangé pour la consultation.
- Garde-fou de la consultation : `src/features/tabac/boite-a-outils/outils-interactifs/renduConsultation.test.tsx`
  (+ `__snapshots__/`) fige le HTML des 13 entrées de `OUTILS_INTERACTIFS` tel que la consultation le monte ;
  un instantané ne se régénère (`-u`) que pour un texte validé ou un attribut `data-…` posé pour l'app.
Plan P12 (ouverture, Mon parcours, favoris, illustrations) :
- `src/patient/ouverture/` : `Presentation.tsx` (première ouverture, trois écrans depuis P22 ; rouverte en deux depuis
  « À propos »), `etat.ts` (clés `etp.patient.presentation`, `.premiersPas`, `.bulles`), `CartePremiersPas.tsx` +
  `premiersPas.ts` (« Mon prochain pas », « Mes premiers pas »), `bulles.ts` + `Bulle.tsx` (les trois bulles). Textes :
  `docs/patient/premier-lancement.md` §A (ses passages sur six écrans sont d'avant P22).
- `src/patient/favoris/` (étoile, « Mes favoris » ; clé `.favoris`) · `src/patient/illustrations/` (images
  des treize fiches et des six sections du protocole, `public/patient/illustrations/scenes/`) · `src/patient/carnet/` : écrans « Noter une
  cigarette » et « Mon carnet de suivi », `entreesCarnet.ts` (repli en mémoire).
Autorité : `docs/patient/L4-apprendre.md` (« Forme arrêtée » = ce que le code applique). Vigilance L4 :
jamais de dose, de durée d'envie, de pronostic ni de « pourquoi » d'une suggestion ; le quiz ne retient rien.
Plan P20 (illustrations validées le 2026-12-19 ; décision `docs/decisions/2026-12-19-app-patient-integration-illustrations.md`) :
- `public/patient/illustrations/<famille>/<nom>.webp` : 106 images (`dossiers` 26, `outils` 18, `ouverture` 3,
  `produits` 6, `scenes` 38, `substituts` 15), précachées hors ligne par `vite/pwaPatient.ts`, poids tenu par
  `vite/poidsIllustrations.test.ts`. `src/patient/images/` : `ImagePatient.tsx` (fondu, coupé sous « réduire les
  animations » ; rien si le fichier manque), `adresse.ts` (adresse et taille de chaque famille).
- Branchements : `situations/PatientSituations.tsx` (outils, repli texte), `substituts/PatientSubstituts.tsx` (produits),
  `substituts/EtapesSubstitut.tsx` + `etapesSubstitut.ts` (carrousel : une image et une légende par étape, 15 étapes),
  `illustrations/index.tsx` (scènes des fiches et du protocole), `ouverture/Presentation.tsx` (bandeaux),
  `dossiers/illustrations/images.tsx` (32 identifiants pour 26 fichiers ; « 39 89 » posé en HTML).
- Restent en SVG animé dans les dossiers : les 13 schémas au trait d'encre (classe `.encre`) et les dessins sans image.
Plan P15 (« En chemin », outil « Regarder ») :
- `src/patient/identite.ts` : le nom « En chemin » (`NOM_APP`, `NOM_COURT`), écrit une seule fois.
- `public/patient/icons/` : l'icône de l'app patient (pousse sur trois pierres). Sources SVG : `icone.svg`,
  `icone-masquable.svg`, `favicon.svg` (onglet) ; PNG (192, 512, masquable 512, apple-touch 180) rendus d'après
  ces SVG, commandes de conversion en commentaire dans `vite/pwaPatient.ts`. La consultation garde `public/favicon.svg`.
- `public/patient/sons/` : les cinq boucles mp3 (vagues, pluie, vent, ruisseau, oiseaux) ; sources, auteurs,
  licences et poids : `docs/patient/sons-regarder.md` ; plafond de poids : `vite/poidsSons.test.ts` ; mises en cache
  hors ligne par `vite/pwaPatient.ts` (`DOSSIERS_PUBLICS_PRECACHE`) ; auteurs cités dans `compagnon/aPropos.ts`.
- `src/patient/regarder/` : l'outil. Cadre commun : `Regarder.tsx` (choix, son, lecteur), `ChoixAnimation.tsx`,
  `CadreSequence.tsx` (barre, phrases, fin, page cachée), `BoutonSon.tsx`, `lecteurSon.ts` (Web Audio : boucles en
  fondu croisé, nappe, notes), `preferenceSon.ts` (clé `etp.patient.son`), `sequence.ts` et `horloge.ts` (temps à pause,
  fonctions pures), `toile.ts` (`<canvas>`), `textes.ts` (mots des écrans), `types.ts` (le contrat d'une animation),
  `animations.ts` (la liste, dans l'ordre fixe). Une animation = un dossier : `vague/`, `ciel/`, `jour/`, `ronds/`,
  `pierres/` (`modele.ts` pur et testé, scène `.tsx`, `Vignette.tsx`, `index.ts` avec son drapeau `disponible`).
  `contrat.test.ts` tient les cinq au même contrat. Autorité : `docs/patient/L3-regarder.md`.
Plan P16 (refonte de l'enveloppe, 2026-12-15 ; décision `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`) :
- `src/patient/espaces/` : `BarreOnglets.tsx` (cinq cases, « Envie » au centre, bouton d'action et non espace),
  `CheminDePierres.tsx` (le bandeau commun d'Aujourd'hui et de Mon parcours : trois pierres, la pousse, le titre),
  `carteDuMoment.ts` (fonction pure : la carte du moment et la liste « Ensuite », dans l'ordre de la décision),
  `Aujourdhui.tsx`, `MonParcours.tsx` (depuis P22 : trois rubriques sur le chemin, `etatPierres`, `pierresFaites`, puis
  deux cartes repliées, `CarteRepliee`), `Reglages.tsx`
  (derrière la roue : Mon profil, Mes données, « À propos », d'où s'ouvre « Sources » ; les numéros d'aide restent sur Mon parcours).
- `src/patient/situations/` : `CadreOutil.tsx` (outil ouvert en plein écran, « J'ai terminé » discret puis plein),
  `phrases.ts` (les sept phrases des situations, mot pour mot ; `phrases.test.ts` les compare), `PatientSituations.tsx`
  (racine en sept phrases ; écran d'une situation en « Maintenant » puis « Pour la prochaine fois »).
- `src/patient/outils/` : `tempsOutils.ts` (le rangement des dix-huit outils — seize avant P17, dix-sept avant P19 : huit lancés
  d'office par « Envie » (« Mes raisons » en 2e), des « Maintenant » jamais lancés, et « Pour la prochaine fois », qui compte
  huit outils depuis P19 (« Mes pensées-pièges » juste après « Mes plans SI… ALORS… ») ; le test parcourt `OUTILS`),
  `exerciceEnvie.ts`
  (le premier favori lancé d'office, sinon Respirer ; « Autre chose ? »).
- `src/patient/respirer/` : `rythme.ts` (clé `etp.patient.respirer`, 5 s / 5 s par défaut), `textes.ts` (les deux
  bulles d'info, validées). Le composant partagé `src/components/RespirationGuidee.tsx` gagne des props facultatives
  (forme dans la page, bascule, bulles, `onFin`) ; sans elles, rendu d'avant pour la consultation.
- `src/patient/envie/` : `EcranEnvie.tsx` (l'échelle facultative et « Autre chose ? » sur l'exercice), `EnteteEnvie.tsx` ;
  `parcours.ts` et `FinEnvie.tsx` (les questions de fin, inchangées). « Envie » n'est pas un espace : l'écran
  d'envie s'empile sur l'écran courant (`ouvrirEnvie`, `navigation.ts`) et la fin ramène d'où l'on vient.
- `src/patient/sombre.css` : le mode sombre (jetons redéfinis sous `prefers-color-scheme: dark`), importé par
  `main.tsx` du bundle patient seulement ; `sombre.test.ts` calcule les contrastes et garde la consultation intacte.
- Vigilance : le rangement des outils et les sept phrases sont du contenu validé (jamais retouchés « pour sonner
  mieux ») ; `monCompagnon/CompagnonEnTete.tsx` n'est plus monté (le compagnon vit dans Mon parcours).
Plan P17 (« Mes motivations » guidé, « Je dépasse mes craintes », 2026-12-15 ; décision
`docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`) :
- `src/patient/motivations/` : `motivations.ts` (clé `etp.patient.motivations`, enrichie de `essentielles` et `precisions`
  sans migration ; opérations pures `cocher` / `decocher` / `mettreEnAvant` / `preciser` / `renommer`, `raisonsDeLaCarte`),
  `domaines.ts` (six domaines et leurs suggestions), `textes.ts` (textes validés en G1), `ParcoursMotivations.tsx` (entrée du
  module : la carte pour qui a déjà des raisons, sinon les trois temps ; étapes pilotables par `etape` / `onEtape`),
  `CarteMesRaisons.tsx` (la carte, réutilisée par l'outil « Mes raisons »), `MesMotivations.tsx` (l'écran d'avant P17, gardé
  comme vue « Modifier » : raisons à cocher et deux échelles). Les lecteurs de `raisons` (`envie/EnteteEnvie.tsx`,
  `progression/useSourcesIndicateurs.ts`, `situations/PatientSituations.tsx`, `compagnon/`) n'ont pas changé.
  Autorité : `docs/patient/motivations-guidees.md`.
- `src/patient/craintes/` : `craintes.ts` (clé `etp.patient.craintes` : `cochees`, `libres`, `lignes`), `contenu.ts` (les huit
  craintes, « ce qu'on sait », « ce qui aide », renvoi typé outil ou dossier), `textes.ts`, `ecrans.tsx` (écrans sans état),
  `JeDepasseMesCraintes.tsx` (enchaînement et écriture), `craintes.module.css`. Autorité : `docs/patient/craintes.md`.
- Branchement (S7) : `navigation.ts` (`ouvrirModule`, sous-écrans `motivations` et `craintes` de l'espace Outils),
  `ouverture/premiersPas.ts` (cibles `motivations` et `craintes` ; cinq pas, quatre pour « j'ai arrêté »),
  `ouverture/CartePremiersPas.tsx`, `espaces/Aujourdhui.tsx` et `MonParcours.tsx` (`onOuvrirModule`), `PatientApp.tsx`
  (monte les deux modules), `situations/PatientSituations.tsx` (les deux entrées en tête de la racine d'Outils ;
  `OutilMesRaisons`), `content/tabac/outils.ts` (`outil-mes-raisons`, `reserveApp`), `outils/tempsOutils.ts`.
- Passe d'ensemble : `src/patient/passeEnsembleP17.test.ts` (tableau des premiers pas lu dans la décision, R9 hors des
  deux modules, chaque écran se passe). Vigilance : aucun texte ne met en regard ce que le tabac apporte (R9) ; une
  précision ou une ligne n'est jamais perdue en décochant ; la consultation ne lit rien de ces deux dossiers.
Plan P18 (corrections de la revue critique, 2026-12-18 ; décision `docs/decisions/2026-12-18-app-patient-corrections-revue.md`) :
- `src/patient/objectif/` : `OBJECTIFS` à quatre valeurs (« Je n'y suis pas encore » en premier, `revueLe` : la carte des
  quatorze jours) ; `ouverture/` : présentation à quatre réponses, `premiersPas.ts` (trois pas de réflexion pour la 4e réponse).
- `src/patient/espaces/` : Aujourd'hui un pas à la fois (« Mon prochain pas », son rang, la liste dépliable), Mon parcours en
  chemin aux titres exacts (« Fait », « Prochain pas », « À essayer », « Ce que j'ai fait »).
- `src/patient/situations/libellesPatient.ts` : les noms des situations en voix patient, dans l'app seulement (`phrases.ts` :
  une phrase ouvre d'un toucher les outils de ses situations, pastilles facultatives) ; la consultation garde
  `src/content/tabac/situations.ts` à l'identique. `CadreOutil.tsx` : « J'ai terminé » ne compte qu'après un geste.
- `src/patient/envie/` (onze cases au début et à la fin, « Pas cette fois » : noter la cigarette, plan de secours) ·
  `src/patient/carnet/` + `lib/carnetSynthese.ts` (sept moments « C'était plutôt… », le plus fréquent de la semaine).
- Passe d'ensemble : `src/patient/passeEnsembleP18.test.ts` (aucun ancien mot, aucun « ← », Aujourd'hui et Mon parcours pour
  les quatre objectifs, le premier lancement joué en rendu). Textes : `docs/patient/premier-lancement.md` §B4 et §B5.
Plan P19 (« Mes pensées-pièges », 2026-12-19 ; décision `docs/decisions/2026-12-19-app-patient-pensees-pieges.md`) :
- `src/patient/pensees/` : `contenu.ts` (neuf pensées en quatre groupes, réponses par groupe, la réponse réservée à « je diminue »,
  renvois typés `outil-respiration` et `outil-recompense`), `pensees.ts` (clé `etp.patient.pensees` : `cochees`, `libres`,
  `reponses` gardées par leur texte ; opérations pures ; `cartes(état)`, seule source du récapitulatif, de la lecture et de la
  pastille de l'envie ; `aUneReponseGardee()`), `textes.ts` (les mots d'écran, `A_REVALIDER`), `ecrans.tsx` (écrans sans état :
  choisir, répondre, récapitulatif, lecture), `MesPenseesPieges.tsx` (enchaînement et écriture ; props `mode: 'complet' |
  'lecture'`, `etape` / `onEtape` ; `etapePrecedente` dit où ramène « ‹ »), `pensees.module.css`. Autorité :
  `docs/patient/pensees-pieges.md` (recopié mot pour mot, `textes.test.ts` le vérifie).
- Branchement (S2) : `content/tabac/outils.ts` (`outil-pensees-pieges`, `reserveApp`, inséré juste après `outil-si-alors` : l'écran
  suit l'ordre de `OUTILS` ; la consultation le filtre par `outilsDeConsultation`), `outils/tempsOutils.ts` (huitième de « Pour la
  prochaine fois »), `situations/depart.ts` (`OUTILS_CABLES_APP`), `situations/PatientSituations.tsx` (l'outil complet dans le cadre
  commun ; l'étape est tenue ici pour que « ‹ » ramène pensée par pensée ; en envie, `LectureMesReponses` l'ouvre en lecture et
  signale sa fin), `outils/exerciceEnvie.ts` (`avecMesReponses` : la pastille « Mes réponses » après « Mes raisons », seulement si
  `cartes` n'est pas vide ; la liste de base ne bouge pas).
- Passe d'ensemble : `src/patient/passeEnsembleP19.test.ts` (aucun écran sans issue, aucun mot interdit lu dans les modules, la clé
  exportée et effacée, l'outil ouvert pour chaque objectif). Vigilance : une pensée cochée sans réponse n'apparaît jamais dans les
  cartes ni ne fait apparaître la pastille ; aucune balance décisionnelle (R9) ; « Tout effacer » (`espaces/MesDonnees.tsx`) nomme
  les pensées-pièges.
Plan P21 (noter une pensée-piège sur le moment, échelle d'envie relibellée, 2026-12-20 ; décision `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`) :
- `src/patient/pensees/` : `pensees.ts` gagne `noterPensee(texte)` (la seule porte d'écriture dans `etp.patient.pensees` pour les deux entrées
  neuves : coupe à 120, dédoublonne) et `aPreparer(état)` (les pensées choisies sans réponse non vide, source unique du repère) ;
  `MesPenseesPieges.tsx` gagne l'étape `preparer` (`cles` figée au toucher, `rang`) et `ecrans.tsx` la ligne « N pensée(s) à préparer » en
  tête du récapitulatif ; `textes.ts` porte les textes neufs, dont `penseesAPreparer(n)` (le compteur ne peut pas être une chaîne fixe :
  la liste d'interdits refuse les chiffres).
- `src/patient/envie/NoterPensee.tsx` (nouveau) : le bouton « Noter une pensée-piège », la ligne « Pensée notée… » qui le remplace, et
  `FenetrePensee` (feuille modale en bas sur un voile, `useModalFocus` tel quel). Posé dans l'emplacement `enTete` du cadre
  (`situations/CadreOutil.tsx`), sous `EchelleEnvie`, donc hors de la zone qui compte les gestes. `EcranEnvie.tsx` : l'échelle et ses
  repères `REPERE_MIN` / `REPERE_MAX` (`envie/textes.ts` ; `QUESTION_AVANT` n'existe plus, `QUESTION_ECHELLE` est le seul libellé).
- Branchement : `situations/PatientSituations.tsx` (état d'écran `penseeNoteePour`, l'id de l'exercice ; `finRetenue` : la fin automatique de
  « Regarder » attend la fermeture de la fenêtre ; aucune valeur écrite).
- `src/patient/carnet/` + `lib/carnetSynthese.ts` : `CarnetEntry.pensee?` (facultative, absente si vide), `penseeACopier(avant, après)`,
  `SaisieCigarette.pensee` (obligatoire à dessein : chaque construction de saisie doit la fournir), `saisieDepuisEntree`, `modifierEtCopier`
  (`entreesCarnet.ts`), le champ « Une pensée juste avant ? » en dernier dans `FormulaireCigarette.tsx` et la ligne « Pensée — » dans
  `PatientCarnet.tsx`. La clé `etp.patient.carnetConso` ne change pas.
- Passe d'ensemble : `src/patient/passeEnsembleP21.test.ts` (banc d'essai : chaque geste passe par le composant réel qui le reçoit).
Plan P22 (corrections de l'audit du 2026-12-22 ; décision `docs/decisions/2026-12-22-app-patient-corrections-audit.md`) :
- Présentation en trois écrans (bienvenue et vie privée · « Où trouver de l'aide », sans le 3114 · « Où en êtes-vous ? ») ;
  trois bulles vues une fois (`ouverture/bulles.ts`, `Bulle.tsx` : Aujourd'hui, Comprendre, Mon parcours ; clé
  `etp.patient.bulles` : absente, l'ouverture date d'avant et aucune bulle ne s'affiche).
- Noms : Comprendre montre « Les cinq formes » (« Les six formes » avant P23), « Ajuster au quotidien », « Situations courantes », « Pour comprendre » ;
  la barre dit « Accueil · Comprendre · Envie · Outils · Parcours » à 13 px (cases de largeurs inégales).
- Aujourd'hui : une carte « Ensuite » et « Voir le reste » (`espaces/carteDuMoment.ts`, `Aujourdhui.tsx`) ; la question de
  profil n'est plus posée ailleurs. Mon parcours : « Mon objectif », « Mon carnet », « Ce que j'ai fait », puis « À essayer »
  et « Mon compagnon » repliées.
- « Envie » : Respirer part seul (`departDirect` de `components/RespirationGuidee.tsx` ; « Dire ce qui se passe » le suspend,
  la reprise est tenue par `situations/PatientSituations.tsx`) ; depuis Outils, le bouton de départ reste.
- `src/patient/sources/` : `sources.ts` (la table par dossier et fiche, chaque entrée dit son document d'origine),
  `LigneSources.tsx` (« D'après : … »), `PageSources.tsx` (ouverte par l'historique depuis « À propos »).
- Questionnaires en mots : `tests/moteur.ts` (`dominantsCds`, `dominantesHorn`, `EN_MOTS_*`), `profil/CeQuiRessort.tsx` ;
  curseur sans valeur dans `tests/Question.tsx`. Butée : `substituts/titrationPatient.ts` (rien n'est enregistré).
- Passe d'ensemble : `src/patient/passeEnsembleP22.test.ts` (un cas par point de la décision, lu dans le rendu). Texte
  validé des six fiches du 2026-12-22 : `docs/patient/fiches-a-relire-2026-12.md`.
Plan P23 (corrections avant la présentation à la CPTS, 2026-12-23 ; décision `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md` ;
textes validés `docs/patient/textes-p23.md`, recopiés mot pour mot) :
- Patch : `substituts/titrationPatient.ts` (`PLAFOND_QUARTS` = un patch de plus, `PHRASE_PLAFOND`, `PHRASE_DESSIN`, `PHRASE_COCHER`),
  `components/TitrationPatch.tsx` (props facultatives ; sans elles, la consultation ne change pas), `Protocole.tsx`.
- Vapoteuse : filtrée de la liste dans `substituts/PatientSubstituts.tsx` (`FORMES_DATA` reste partagé) ; « La vapoteuse » ouvre son dossier.
- « Envie » : `situations/AidesEnvie.tsx` (forme rapide, « Voir le geste », mes plans), `situations/CadreOutil.tsx` (« Fermer » en fin).
- Quiz : `dossiers/quizFaits.ts` (en mémoire le temps de la séance : « Faire » ou « Refaire »).
- Jour de l'arrêt : `jourJ/` (`PremierJour.tsx`, `etatJourJ.ts` : clé `etp.patient.jourJ`, `{ jour, gestes }`) ; ordre des cartes
  dans `espaces/carteDuMoment.ts` ; premiers pas cochés sur l'action réelle (`ouverture/`, « C'est fait »).
- Cigarette notée et reprise : `carnet/NoterCigarette.tsx` (`AccuseNote`, en haut de l'écran d'arrivée), `lib/carnetSynthese.ts`
  (« avec de l'alcool », « autre chose », texte libre `momentLibre`), `objectif/Reprise.tsx` (« Où en êtes-vous ? » et « J'ai repris » ;
  `arretPrecedent` et `silences.reprise` dans `objectif/objectif.ts`).
- Qui est derrière l'app : `compagnon/aPropos.ts` (`MENTIONS`) ; « Sources » détaillées : `sources/sources.ts`, `PageSources.tsx`.
- Page des soignants : `public/soignants.html` (A4, servie telle quelle à `/soignants.html`), tenue au texte et à l'adresse par
  `src/content/pageSoignants.test.ts` ; rien ne la génère.
- Passe d'ensemble : `src/patient/passeEnsembleP23.test.ts` (un cas par point, lu dans le rendu ; une donnée d'avant P23 s'ouvre sans perte).

## Détail déplacé depuis PROJECT_MAP.md (purge du 2026-12-20)

Texte d'origine, conservé mot pour mot : `PROJECT_MAP.md` ne garde que le résumé et renvoie ici.

### Lots P17 à P20 (app patient)

P17 : `src/patient/motivations/` (parcours guidé, carte « Mes raisons »), `src/patient/craintes/` (« Je dépasse mes craintes », clé `etp.patient.craintes`) ; jamais de balance décisionnelle (R9).
P19 : `src/patient/pensees/` (outil « Mes pensées-pièges », clé `etp.patient.pensees`, autorité `pensees-pieges.md`) ; entrée réservée `outil-pensees-pieges` du catalogue partagé (`src/content/tabac/outils.ts`, filtrée par la consultation) ; pastille « Mes réponses » de l'envie (`src/patient/outils/exerciceEnvie.ts`).
P20 : images validées (2026-12-19) sous `public/patient/illustrations/<famille>/`, montées par `src/patient/images/` et `dossiers/illustrations/images.tsx`.
P16 : le rangement des outils (`outils/tempsOutils.ts`) et les sept phrases (`situations/phrases.ts`) sont du contenu validé ; `sombre.css` ne s'importe que du bundle patient ; « Envie » n'est pas un espace.
P18 : libellés patient des situations dans `situations/libellesPatient.ts` (la consultation garde ses noms) ; passe d'ensemble `passeEnsembleP18.test.ts`.

Vigilance L1 : jamais de score, palier ni total hors d'un test passé en entier ; règles de sélection dans `tests/moteur.ts` seulement. Vigilance L2 : jamais de dose, de marque ni de constat sur la personne (`controleTextes.ts`) ; règles du compagnon dans `compagnon/regles.ts` seulement (du carnet, l'heure). Vigilance L4 : jamais de dose, de durée d'envie, de pronostic ni de « pourquoi » d'une suggestion ; le quiz ne retient rien.

Deux dossiers « compagnon », à ne pas confondre : `src/patient/compagnon/` (carte « À lire aujourd'hui », fiches et règles, sans dessin) et `src/patient/monCompagnon/` (le compagnon choisi : `catalogue.ts`, `etat.ts`, `regles.ts`, `dessins/` dont `generes/`, généré par `scripts/generer-compagnons.mjs`, ne pas éditer).

### Mini-jeux (`src/patient/jouer/`)

Rôle : l'outil « Jouer » (15e outil, réservé à l'app) : écran de choix, cadre de partie, quatre jeux.
Fichiers clés : `jeux.ts` (liste, drapeau `disponible`) · `Jouer.tsx` · `ChoixJeu.tsx` · `CadrePartie.tsx`
(cadre commun) · `types.ts` (contrat d'une partie, `DefJeu`) · `etat.ts` (état pur, repère des trois
minutes) · `geste.ts` (pointeur) · `textes.ts` (seuls mots) · un dossier par jeu : `miroir/` `relier/`
`tuiles/` `emboiter/` (`index.ts`, règles pures, composant, CSS). Autorité : `docs/patient/L3-jouer.md`.
Vigilance : hors registre partagé (pas d'`interactif`), câblé dans `PatientSituations.tsx` ; `disponible:
false` retire un jeu ; fin de partie par prédicat sur l'état, hasard injecté, rien n'est stocké ;
`reserveApp: true` + `outilsDeConsultation` (boîte, livret) l'écartent de la consultation.
