# Brief — app patient sevrage tabagique

Sous-projet autonome du dépôt (décision `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`).
Elle partage avec la consultation les outils, fiches et illustrations du thème tabac
(`src/content/tabac/`) : une correction médicale se fait une seule fois pour les deux. Les illustrations de l'app
patient sont, elles, les images validées le 2026-12-19, propres à l'app et servies hors ligne
(`docs/decisions/2026-12-19-app-patient-integration-illustrations.md`).

## À qui elle sert

Deux usages, et elle ne suppose **jamais** qu'une consultation a eu lieu :
- **prolonger une consultation** : le patient retrouve chez lui, par le QR d'une fiche ou du livret,
  ce qui a été vu ensemble ;
- **être remise à un patient jamais vu** par un autre soignant : elle doit se comprendre seule.

## Ce qu'elle fait aujourd'hui (fin des plans P13 et P15)

> Depuis le plan P16 (2026-12-15), la **disposition** des écrans d'entrée a changé (barre à cinq cases,
> Aujourd'hui, Outils, Mon parcours, outil en plein écran) : voir « Codé par le plan P16 » plus bas. Les
> puces ci-dessous décrivent le contenu ; là où elles parlent d'une disposition d'avant, P16 fait foi.
> Depuis le plan P17 (2026-12-15), « Mes motivations » est un parcours guidé et « Je dépasse mes craintes »
> s'ajoute : voir leurs deux puces et « Codé par le plan P17 » plus bas.
> Depuis le plan P19 (2026-12-19), l'outil « Mes pensées-pièges » s'ajoute aux outils (dix-huit rangés) : voir sa
> puce et « Codé par le plan P19 » plus bas.
> Depuis le plan P21 (2026-12-20), on peut noter une pensée-piège sur le moment (en pleine envie, ou en notant une
> cigarette) et l'échelle d'envie dit ce qu'elle mesure : voir les puces « Noter une cigarette », « Mes
> pensées-pièges », « En pleine envie » et « Codé par le plan P21 » plus bas.
> Depuis le plan P22 (2026-12-22), la présentation tient en trois écrans, des bulles expliquent le reste, six noms
> changent, Mon parcours a trois rubriques, « Envie » lance la respiration seule, les questionnaires rendent leur
> résultat en mots et les dossiers et fiches citent leurs sources : voir « Codé par le plan P22 » plus bas.
> Depuis le plan P23 (2026-12-23), le patch a un plafond, « Envie » rappelle le traitement, le jour de l'arrêt et la
> reprise ont leur moment, la vapoteuse est à part et l'app dit qui en répond : voir les puces « Le jour de
> l'arrêt », « Après une cigarette notée », « J'ai repris » et « Codé par le plan P23 » plus bas.

- Une app installable sur le téléphone (« Ajouter à l'écran d'accueil »), qui s'ouvre sans réseau
  après une première visite. Une nouvelle version s'applique au lancement suivant, jamais en cours d'usage.
- Quatre espaces : **Aujourd'hui** (la carte du moment, « Noter une cigarette », une seule carte
  « Ensuite » et « Voir le reste » ; « Une question pour mieux vous connaître » n'est posée que là) ·
  **Comprendre** (« Les cinq formes » puis « La vapoteuse » à part, « Ajuster au quotidien », « Situations courantes », « Pour
  comprendre ») · **Outils** (les situations et leurs outils, « Mes favoris », « Mes motivations »,
  « Je dépasse mes craintes », un bloc « Pour vous ») · **Mon parcours** (trois rubriques : « Mon
  objectif », « Mon carnet », « Ce que j'ai fait » ; puis « À essayer » et « Mon compagnon », repliées ;
  « Mon profil », « Mes données » et « À propos » derrière la roue). La barre du bas dit « Accueil ·
  Comprendre · Envie · Outils · Parcours ».
- **La première ouverture** : sur un appareil neuf, une présentation de trois écrans, plein écran (ni
  « Passer », ni barre des espaces ; « Précédent » et « Suivant » en bas, « Précédent » absent du
  premier) : la bienvenue et la vie privée (« Que vous ayez décidé ou non d'arrêter, cette application
  réunit des informations et des outils, à votre rythme. », puis « Elle ne fixe pas la dose : elle vous
  aide à l'ajuster, avec votre soignant. ») ; où trouver de l'aide (les médicaments sur ordonnance, le 39 89 en lien
  d'appel ; le 3114 n'y est plus, il reste sur Mon parcours et après « Très mal ») ; « Où en
  êtes-vous ? », ses quatre réponses et « Plus tard » (bouton contouré). « Plus tard » n'enregistre
  aucune réponse : la personne voit ce jour-là le même accueil que « Je n'y suis pas encore », et la
  question revient le lendemain. Un objectif ouvre sur place sa question de suite
  (la date avec « Je ne sais pas encore » à côté de « Valider », ou le chiffre), puis l'app s'ouvre sur
  Aujourd'hui. Elle ne revient pas aux ouvertures suivantes, mais **revient après « Tout effacer »**
  (l'appareil est comme neuf). En bas d'« À propos », « Revoir la présentation » la rouvre en deux
  écrans, avec « Fermer », sans toucher à ce qui est gardé. Un appareil qui avait déjà des données ne
  la voit pas. Ensuite, **trois bulles**, vues une seule fois, à la première arrivée sur Aujourd'hui,
  Comprendre et Mon parcours ; « Compris » les ferme.
- **Comment débuter** : après le premier choix d'objectif, Aujourd'hui porte une carte « Mon prochain
  pas » avec des premiers pas propres à l'objectif (« je prépare », « je diminue », « j'ai
  arrêté ») : trois choisis le 2026-12-13, puis deux modules ajoutés par P17, **« Écrire mes raisons »**
  (4e pas, les trois objectifs) et **« Répondre à ce qui m'inquiète »** (5e pas, « je prépare » et « je
  diminue » seulement : pas de craintes proposées d'office à « j'ai arrêté »), soit cinq pas, quatre pour
  « j'ai arrêté ». La phrase d'entrée ne dit aucun nombre (« Quelques premiers pas… »). Chacun ouvre
  l'écran qu'il nomme (Mon objectif, un outil, un dossier, une section du protocole, l'un des deux
  modules). Proposés d'office, jamais imposés : rien ne bloque la suite, et les deux modules restent
  ouverts à tous depuis Outils. Depuis P23, un pas se coche quand la chose est faite (outil terminé ou
  rempli, d'où qu'on y vienne), jamais sur une simple visite ; les trois pas qui renvoient à une page à
  lire se cochent par « C'est fait ». « Ne plus afficher ici » retire la carte d'Aujourd'hui (« C'est rangé : vos premiers
  pas restent dans Mon parcours. ») ; les pas restent dans Mon parcours, à la ligne « Mes premiers
  pas », qui les déplie sur place, juste au-dessus du défi. Changer d'objectif propose ceux du nouvel
  objectif ; qui avait déjà un objectif avant ce plan n'a pas de carte. Pour « je prépare », choisir
  la date marque le premier pas fait, et le défi « Choisir ma date d'arrêt » (proposé tant qu'aucune
  date n'est choisie) se compte fait dès qu'elle l'est.
- **Mon parcours et ses deux écrans** : la racine descend de haut en bas — le bandeau et la roue des
  réglages · « Mon objectif » (« Changer d'objectif › », le repère) · « Mon carnet » (le nombre de
  cigarettes notées sur sept jours glissants ; « Noter une cigarette » ; « Voir mon carnet › ») · « Ce
  que j'ai fait » (les envies traversées et « Mes victoires », ou la phrase d'attente) · la carte
  repliée « À essayer » (« Mes premiers pas › » et le défi) · la carte repliée « Mon compagnon » · le
  choix des repères · « Ce que j'ai remarqué » · les numéros d'aide. Le carnet entier ne vit plus dans
  la racine.
  - **« Noter une cigarette »**, écran à part, ouvert par Aujourd'hui, par la carte et par le carnet :
    « ‹ Retour » (rien n'est noté), la saisie préremplie à maintenant (date et heure, contexte,
    ressenti, et en dernier, facultative, « Une pensée juste avant ? » : 120 caractères au plus, avec sa
    ligne d'aide), « Ajouter » et « Annuler », la mention de confidentialité. Depuis P23, deux moments de
    plus, « avec de l'alcool » et « autre chose » (un champ libre sous lui). La pensée reste sur la
    cigarette (« Pensée — … » dans le carnet) et **une copie part dans « Mes pensées-pièges »** (l'ajouter ou
    la modifier la copie ; ré-enregistrer sans y toucher ne copie rien, pour qu'une pensée retirée de
    l'outil n'y revienne pas ; supprimer la cigarette n'enlève rien à l'outil). Après « Ajouter », retour
    d'où l'on vient avec « C'est noté : la cigarette est dans votre carnet. » ; pour qui a arrêté, voir
    « Après une cigarette notée » ci-dessous. Si l'appareil refuse l'écriture,
    l'écran reste, le dit, et la cigarette vit en mémoire le temps de la séance.
  - **« Mon carnet de suivi »**, écran à part : « ‹ Retour », la phrase du carnet, la confidentialité,
    les tendances des sept derniers jours (dès cinq saisies), « Noter une cigarette », l'historique avec
    « Effacer le carnet » (confirmé), « Modifier » sur place sous l'entrée. L'outil « Une semaine
    d'observation » y mène par « Ouvrir mon carnet ».
- **Le jour de l'arrêt** (P23) : la date venue, « J'arrête aujourd'hui » est la première carte de
  l'accueil ; la toucher affiche « Mon premier jour » jusqu'au soir : un mot d'encouragement et quatre
  gestes à cocher (patch posé, gommes ou pastilles sur soi, tabac hors de vue, quelqu'un prévenu). Cocher
  ne sert qu'à la personne : rien n'est compté.
- **Après une cigarette notée** (P23), pour qui a arrêté : le message est en haut de l'écran d'arrivée,
  visible sans défiler, avec « Ouvrir mon plan de secours » ; la première du jour dit la phrase validée
  sur l'écart, les suivantes une version courte. Pendant 72 h, les repères des trois premiers jours disent
  « En cours » au lieu de « Atteint » ; compteur de jours, victoires et autres repères ne reculent pas.
- **« J'ai repris »** (P23) : après des cigarettes notées trois jours différents sur sept, l'accueil demande
  « Où en êtes-vous ? » (continuer, choisir une nouvelle date, diminuer pour l'instant, pas maintenant) ;
  « Pas maintenant » et « Je continue » la font revenir sept jours plus tard. La même chose se dit à la
  main, par le lien « J'ai repris » de Mon parcours, qui demande « Depuis quand ? ». La durée de la
  tentative précédente est gardée et dite (« Mon arrêt précédent : 12 jours »). Le seuil de trois jours
  est de bon sens, sans étude : l'app compte des saisies, elle ne conclut rien sur la personne.
- **Les favoris** : une étoile marque un outil, sur sa carte dans l'écran d'une situation et dans la
  barre de l'outil ouvert (« Ajouter aux favoris » / « Retirer des favoris », mêmes états aux deux
  endroits). Marquer n'est pas essayer : cela ne compte pas comme un outil. Dans Mes outils, « Mes
  favoris » se tient sous le titre « Agir face à une situation », dans l'ordre du marquage ; sans
  favori, rien ne s'affiche. En mode envie (« J'ai une envie de fumer »), il passe **en tête, sous le
  curseur**, déplié, avant « Pour vous » et les situations. Un outil que « Pour vous » propose reste
  dans « Pour vous » et n'est pas répété dans « Mes favoris » ; « Pour vous » ne lit pas les favoris,
  seulement les réponses aux questionnaires de « Se comprendre » (jamais un score, ni le carnet).
  Les favoris sont gardés sur le téléphone, sauvegardés, restaurés et effacés avec le reste ; stockage
  refusé : une phrase le dit. Revers connus : à 360 px, un titre long se termine par « … » dans la
  barre de l'outil, et dès deux favoris les situations passent sous le pli en mode envie.
- **Le protocole « Ajuster au quotidien »** (L2), six écrans dans Comprendre, **chacun avec son
  dessin** (animé d'un mouvement léger, une image fixe sous « réduire les animations ») : pourquoi
  associer deux formes ; reconnaître un manque ou un excès de nicotine (les listes de la HAS, jamais un
  signe seul comme preuve) ; ajuster ; ce qui se passe dans la durée (une cigarette, la durée, diminuer,
  reprendre) ; les limites (quand demander conseil, médicaments dont l'effet change à l'arrêt, signes
  d'alerte) ; les idées fausses.
- **Ajuster son patch** : l'écran montre un patch entier et quatre boutons (+ ¼, + ½, − ¼, − ½) ;
  cocher « l'envie persiste » ou « signes d'excès » dit dans quel sens aller. L'app ne retient rien
  de ce réglage. L'ajustement par quart ou demi-patch est contraire aux notices (découpe hors AMM) :
  décision assumée par Thibault, rappelée dans `L2-agir.md` §H. Depuis P22, après trois hausses de suite, une phrase
  propose d'en parler à un soignant (rien n'est enregistré : le compte repart à chaque ouverture de l'écran).
  Depuis P23, le réglage **s'arrête à un patch de plus** que le point de départ (« C'est le maximum à régler
  seul… ») ; une phrase dit que le dessin n'est pas une limite à ce qu'un soignant prescrit. Ce plafond est
  un choix de prudence, sans source : la HAS ne fixe pas de maximum.
- **Le compagnon** : sur Aujourd'hui, une carte « À lire aujourd'hui » propose au plus trois fiches,
  outils ou dossiers, choisis par des règles (réponses de L1, confiance, heure des cigarettes notées sur
  sept jours) ; elle n'apparaît pas s'il n'y a rien à proposer et ne dit jamais pourquoi. Les treize fiches
  restent toutes lisibles dans Comprendre, pour tout le monde ; les sept premières portent **leur dessin** en tête
  de l'écran et en vignette dans la liste « Situations courantes » (SVG en aplats doux, animé d'un mouvement
  léger, cycle de 9 s ; image fixe sous « réduire les animations »).
- **Sept dossiers à lire** (L4, puis P12), sous « Pour comprendre » dans Comprendre. Chacun est un court récit
  illustré et animé, lu **un écran à la fois** (« Précédent » / « Suivant », le retour du téléphone
  recule d'un écran), sans vidéo ni lien externe ; avec « réduire les animations » activé sur le
  téléphone, les dessins s'arrêtent sur leur image finale, lisible. Les titres définitifs :
  - **« Pourquoi c'est si dur »** (sept écrans) : ce qu'est la dépendance et pourquoi arrêter demande plus que de la volonté ;
  - **« Nicotine et fumée »** (huit écrans) : ce que fait la nicotine, ce que fait la fumée, et pourquoi
    un substitut aide à calmer l'envie sans la supprimer ; un lien vers les ressources de sécurité au bon
    écran ;
  - **« Ce que l'arrêt répare »** (cinq écrans) : les risques et les bénéfices dits sans menace
    ni pronostic personnel (l'écran « Sur 100 personnes » et l'écran sur la diminution ne sont pas dans
    l'app : voir « Points ouverts » en fin de document) ; pour qui a arrêté, un bouton « Mes repères » ouvre la frise de Mon parcours ;
  - **« Un écart, et après ? »** (sept écrans, huit pour qui diminue, qui commence par « Si vous
    diminuez ») : une cigarette après l'arrêt n'est ni un échec ni un retour à zéro. Le dossier ne lit
    ni le carnet ni la date d'arrêt ;
  - **« Et le poids ? »** (huit écrans, neuf pour qui diminue, qui commence par « Si vous diminuez » :
    les études ne disent pas ce qui se passe pour le poids quand on diminue ; quiz de quatre questions) :
    la prise de poids est fréquente, pas obligatoire, et surtout dans les premiers mois ; mieux vaut
    des repas réguliers qu'un régime strict pendant l'arrêt ; fumer n'est pas une façon sûre de la
    contrôler ; quand en parler à un médecin ;
  - **« La vapoteuse pour arrêter »** (huit écrans, quiz de quatre) : pour qui, ce qu'elle apporte
    pour arrêter, l'usage simultané avec la cigarette, bien l'utiliser, les précautions (enfants,
    liquide), puis l'arrêter à son tour ; se faire aider ;
  - **« Hypnose, acupuncture et autres »** (sept écrans, quiz de quatre) : l'hypnose, l'acupuncture, l'auriculothérapie
    et le laser, les huiles essentielles et les plantes : leur efficacité pour arrêter n'est pas prouvée
    (« pas prouvé » ne veut pas dire inefficace) ; ce qui a fait ses preuves ; comment essayer sans
    promesse de résultat ; se faire aider.
- **Un quiz, si l'on veut** : à la fin de chaque dossier, « Un quiz, si vous voulez » (ou « Plus tard »).
  Une question par écran ; un choix qui n'est pas le bon se grise et dit pourquoi, on peut en prendre un
  autre ; le bon choix ouvre « Question suivante » ou « Terminer ». **Aucune note, aucun total, aucun
  « bravo » ni « faux »** : le quiz aide à retenir, il ne juge pas.
- **Ce que l'app retient d'un dossier** : seulement qu'il a été lu jusqu'au dernier écran, et le jour de la
  première lecture. Le mot « Lu » s'affiche discrètement sous sa tuile ; ni compteur, ni coche de
  progression, ni point. Les réponses du quiz ne sont jamais gardées. Ces marques partent dans la
  sauvegarde de « Mes données », sont remplacées par une restauration et disparaissent avec « Tout effacer ».
- **Dossiers mis en avant** : dans Comprendre, un bloc « Pour vous » en tête (les dossiers seuls, sans
  phrase) ; sur Aujourd'hui, la carte « À lire aujourd'hui » peut porter un dossier, marqué « Dossier ».
  Règle : l'app ne dit **jamais pourquoi** un dossier est proposé, et **rien n'est retiré** — les sept
  tuiles restent toutes dans Comprendre (la septième seule sur sa rangée). Les trois derniers ne
  sont pas encore proposés par « Pour vous » ni « À lire aujourd'hui » (voir « Pas encore »). Un dossier lu jusqu'au bout quitte le bloc et la carte, et reste
  parmi les tuiles. Mon profil ne mentionne pas les dossiers (il ne propose que des outils).
- **Les outils, refaits pour le téléphone** : les outils de Mes outils s'ouvrent dans un cadre commun,
  une barre haute (« ‹ Retour » et le titre) et un pied fixe « ✓ J'ai terminé » (« L'outil compte dans Mon
  parcours »), saisie au pouce et champs lisibles sans zoom. En consultation, les mêmes outils s'affichent
  comme avant. Une réserve : le temps de **Respirer** ne compte pas encore comme un outil terminé (voir
  « Points ouverts » en fin de document).
- **« Jouer », le quinzième outil** (P13, réservé à l'app : ni la boîte à outils de la consultation ni
  le livret ne le montrent). Une carte comme les autres outils, proposée sous toutes les situations et
  dans le raccourci « envie », sans ligne de niveau de preuve (aucune étude ne porte sur ces jeux) et
  sans dessin propre : à défaut d'image, la carte porte le titre. Son texte dit « une aide pour passer un
  moment difficile, pas un traitement », jamais une promesse sur l'envie ni sur l'arrêt. « Démarrer »
  ouvre un écran de choix (quatre lignes, un aperçu, le nom et le geste en une phrase), dans le même
  cadre que les autres outils. **Quatre jeux, tous disponibles**, sans son et d'une main : **Dessin en
  miroir** (on trace au doigt, le trait se répète huit fois en symétrie ; trois teintes, « Effacer » ;
  rien à réussir) · **Relier d'un trait** (un seul trait de case en case sur 6 × 6, quelques cases
  fermées ; repasser sur son trait revient en arrière) · **Tuiles à pivoter** (5 × 5, un toucher tourne
  une tuile d'un quart de tour jusqu'à ce que le motif se referme) · **Emboîter** (poser des pièces sur
  6 × 6 en les glissant du bac, ou au toucher puis à la case ; une ligne ou une colonne pleine
  s'efface ; il reste toujours au moins une pièce qui rentre). Relier et Tuiles se terminent : le motif
  achevé passe au vert, seul, avec « Une autre grille » (une grille neuve, toujours faisable) ; les deux
  autres n'ont pas de fin. **Règles tenues** : aucune défaite, aucun score, aucun chiffre, aucun mot de
  félicitation ; rien n'est gardé sur le téléphone (un dessin ou une grille disparaît à la sortie) ;
  trois minutes sont proposées (« Comptez environ 3 minutes ») et jamais imposées : à trois minutes une
  phrase discrète, « Trois minutes. Vous pouvez continuer, ou terminer. », paraît une seule fois dans un
  jeu et part au premier toucher ou après quelques secondes. « ‹ Retour » ramène au choix puis sort de
  l'outil, sans rien compter ; « ✓ J'ai terminé » le compte comme les autres outils. En pleine envie, le
  curseur d'avant, la phrase d'après et la question de l'envie traversée sont ceux du parcours « envie »
  (l'envie traversée et ses points sont comptés comme avant). Sous « réduire les animations », tout
  change d'un coup, sans fondu. Texte et mots : `docs/patient/L3-jouer.md` (validés en G1 le
  2026-12-14) ; jugement « agréable au téléphone » : `docs/patient/VALIDATION.md`.
- **Le « 4D » corrigé** : il ouvre sur l'exercice, dit « L'exercice dure 3 minutes. », et ne donne plus
  aucune durée de l'envie elle-même (le texte validé de L4 ; la carte à imprimer est corrigée de même).
- **Dix-huit outils, dont « Regarder », « Mes raisons » et « Mes pensées-pièges »** (plan P15, 2026-12-14 ; « Mes raisons » :
  plan P17, voir la puce « Mes motivations » ; « Mes pensées-pièges » : plan P19, voir sa puce) : les quatorze d'origine,
  plus « Jouer » (plan P13, `docs/patient/L3-jouer.md`), « Regarder », « Mes raisons » et « Mes pensées-pièges », tous
  quatre réservés à l'app (absents de la consultation et du livret). « Regarder » est proposé sous toutes les situations et en pleine envie ;
  il n'affiche aucune ligne de niveau de preuve. Texte, phrases et mots des écrans :
  `docs/patient/L3-regarder.md` (qui fait foi). Code : `src/patient/regarder/`.
  - **Ce qu'il fait, en trois lignes** : « Démarrer » ouvre un choix de cinq animations de trois minutes
    (la vague, le ciel qui se dégage, le lever du jour, les ronds dans l'eau, les pierres) ; chacune
    montre une scène calme, une barre fine de progression et des phrases courtes, et se quitte à tout
    moment (« ‹ Retour » ramène au choix, sans rien compter). Les ronds et les pierres répondent au
    doigt, jamais nécessairement. Pendant une envie, la séquence vue en entier mène au curseur « après »
    du parcours envie, sans un mot ; hors envie, une phrase de fin, l'animation continue, « J'ai
    terminé » sort. Aucune phrase ne dit combien dure une envie. Sous « réduire les animations »,
    chaque animation est une suite d'images fixes avec les mêmes phrases.
  - **Le son** : coupé à l'ouverture ; un bouton « Son coupé / Son allumé » (en bas à droite de l'image)
    l'allume. Le choix « son allumé » est la seule chose retenue sur le téléphone, clé
    `etp.patient.son`, sauvegardée et effacée avec le reste. Cinq boucles enregistrées (vagues, pluie,
    vent, ruisseau, oiseaux ; mp3 mono, environ 50 s, 1,43 Mo en tout, plafond de poids gardé par
    `vite/poidsSons.test.ts`), enchaînées en fondu croisé, avec une nappe douce et des notes fabriquées
    par le code ; sources, auteurs et licences : `docs/patient/sons-regarder.md`, auteurs cités dans
    « À propos ». Sur iPhone, le bouton silencieux coupe tout (voulu). Fichiers servis par le site
    lui-même et mis en cache hors ligne.
  - **Retirer une animation** : son drapeau `disponible` (dans son `index.ts`), sans toucher aux autres.
- **Animations reprises** (P12) : douze dessins animés redessinés d'après les remarques de Thibault, avec
  l'ordre de ce qui bouge revu (« Pourquoi c'est si dur » : la jauge du manque ; « Nicotine et fumée » :
  le cerveau et la fumée, la boîte, les serrures qui s'ajoutent ; « Ce que l'arrêt répare » : la
  silhouette ; « Un écart, et après ? » : le pas de côté, le patch, les tentatives, la main). Dans l'app
  seulement : le cercle de « Respirer » ralentit en fin de souffle (`ease-in-out`), et le cercle de
  « Se détendre » du « 4D » est plus grand, avec « Inspirez… » / « Expirez… » toutes les 5 s. Sous
  « réduire les animations », chaque dessin est une image fixe lisible ; les deux cercles s'arrêtent
  et les mots guident seuls. La consultation garde le rendu d'avant, à l'octet près. Les dessins des
  dossiers sont dans `src/patient/dossiers/illustrations/`, ceux des fiches et du protocole dans
  `src/patient/illustrations/`.
- **À propos** : derrière la roue de Mon parcours. En tête, depuis P23, « Qui est derrière l'app »
  (écrite par, relecture, financement, contact) ; puis trois phrases où l'app se dit d'information et
  d'éducation, sans essai à son appui, et dit que rien ne quitte le téléphone. S'y ouvre la page « Sources »
  (titre, organisme, date et site de chaque document) ;
  chaque dossier et chaque fiche finit par « D'après : … » (deux fiches sans source établie n'ont pas la ligne).
- **Se comprendre** : trois questionnaires (dépendance CDS-12, raisons de fumer de Horn, motivation Q-MAT),
  que l'on peut passer **en entier** depuis « Mon profil » ou dont on répond aux questions **une à une**,
  sur Aujourd'hui seulement, une par jour (P22). Une réponse vaut une réponse, d'où qu'elle vienne ; une
  question répondue n'est jamais reposée, une question passée revient plus tard.
- **Mon profil** : ce que disent les réponses, en clair, et les outils qu'elles mettent en avant. Aucun
  score n'est montré (P22) : un questionnaire passé en entier rend son résultat en mots (CDS-12 : ce qui
  pèse le plus, trois phrases au plus ; Horn : les deux dimensions dominantes ; Q-MAT : les réponses une à
  une, jamais de total). La question 0–100 du CDS-12 est réécrite et son curseur n'a pas de valeur posée.
- **Pour vous** : en tête de Mes outils, les outils liés aux réponses de la personne. Ils sont remontés,
  jamais retirés : toutes les situations et tous leurs outils restent accessibles.
- **Mes motivations** (parcours guidé, plan P17) : trois temps, chacun passable — **explorer** (« Ce qui
  compte pour vous » : un champ libre d'abord, puis six domaines comme pistes à ouvrir, des suggestions
  retouchables), **préciser** (« Avec vos mots » : un écran par raison retenue, ce que ça changerait
  concrètement), **garder l'essentiel** (« Le plus important » : une à trois raisons mises en avant, rien
  n'est classé ni noté). Il donne la carte **« Mes raisons »** : les raisons mises en avant en tête, les
  autres dessous, chacune dans les mots de la personne (sa précision si elle en a écrit une, sinon la raison
  telle quelle), **en entier**, sans troncature ; pour qui a déjà des raisons, c'est l'entrée du module, avec
  « Modifier » (l'écran d'avant P17, gardé : raisons à cocher, deux échelles de 0 à 10 — importance,
  confiance — et leurs questions de relance, inchangées) et « Repasser par les trois temps ». Rien ne se
  perd : chaque saisie est écrite sur l'appareil ; décocher une raison la retire de l'essentiel mais garde
  ce qui en a été écrit (recochée, la précision revient, la raison ne redevient pas essentielle d'elle-même).
  **À l'envie**, « Mes raisons » est un outil à part rangé dans « Maintenant », lancé d'office s'il est en
  favori (« Envie » l'ouvre alors) : toutes ses raisons, sans « Modifier » ; sans raison notée, la ligne
  « Noter mes raisons » renvoie à Mes motivations. Les textes sont une aide à la réflexion : les études ne
  montrent pas qu'un travail de motivation fait seul aide à arrêter (`docs/patient/L1-se-comprendre.md` §E),
  et l'app ne le promet pas. Jamais de balance décisionnelle (R9). Textes : `docs/patient/motivations-guidees.md`.
- **Je dépasse mes craintes** (plan P17) : une introduction, puis le choix — on coche une ou plusieurs
  craintes parmi huit (« Laquelle compte le plus pour vous aujourd'hui ? », « Vous pourrez en choisir
  d'autres. »), ou on écrit la sienne ; « Mes craintes » les liste. Chacune ouvre trois temps : **ce qu'on
  sait**, **ce qui aide** (avec un renvoi vers un outil ou un dossier de l'app, jamais réécrit ici) et une
  ligne à soi, facultative, **« ce que je ferai »** ; trois d'entre elles (le stress, les moments à soi,
  ne pas y arriver) portent en plus « quand en parler », celle du stress avec les numéros d'aide (3114, 15,
  112). Une crainte écrite reçoit la réponse générique du doc d'autorité et se retire ; décocher une crainte
  garde sa ligne.
  Les craintes sans source sérieuse ne s'affichent pas (la liste des écartées est dans le doc). Gardé sur
  l'appareil (clé `etp.patient.craintes`), sauvegardé et effacé avec le reste de « Mes données ». Jamais de
  « ce que le tabac m'apporte », d'avantages ni d'inconvénients, de promesse (« vous ne grossirez pas »),
  de compte ni de note. Textes : `docs/patient/craintes.md`.
- **Mes pensées-pièges** (plan P19, 2026-12-19) : un outil à froid, rangé dans « Pour la prochaine fois » juste après
  « Mes plans “SI… ALORS…” ». Une introduction (une variante pour « Je n'y suis pas encore »), puis une seule liste de
  neuf pensées en quatre groupes (« Ce que j'en attends », « Pour faire passer un malaise », « Juste cette fois », « Sur
  l'envie elle-même »), plus « Une autre pensée : je l'écris avec mes mots. » ; on coche celles qu'on reconnaît, sans
  limite à l'écran (seule la consigne dit « deux ou trois au plus »). Chaque pensée cochée a son écran : « Quand je me
  dis : … je peux me répondre : », des réponses à cocher (une seule) ou ses propres mots ; deux réponses renvoient à
  « Respirer pour redescendre » et à « Se récompenser — la tirelire », et « Je diminue » reçoit en plus « Est-ce celle que j'avais
  prévue ? » sur « Juste une, ça ne compte pas. ». Le récapitulatif est une carte par pensée qui finit sur la réponse ;
  une pensée sans réponse n'y figure pas. Depuis P21, une pensée notée sur le moment (en envie ou au carnet) y entre
  comme une pensée écrite, sans réponse : une ligne « 2 pensées à préparer » (« 1 pensée à préparer » au singulier) tient
  la tête du récapitulatif, sans jamais montrer la pensée, et les ouvre l'une après l'autre sur l'écran de réponse.
  **En pleine envie**, « Autre chose ? » propose « Mes réponses » juste après
  « Mes raisons » dès qu'une réponse est gardée, et l'ouvre en lecture ; l'outil n'est jamais lancé d'office. Construit
  sur la défusion (on remarque la pensée), jamais sur la contestation ; jamais de balance décisionnelle (R9), de mot qui
  juge la pensée, de chiffre ni de promesse. Gardé sur l'appareil (clé `etp.patient.pensees`), sauvegardé et effacé avec le
  reste de « Mes données ». Décision : `docs/decisions/2026-12-19-app-patient-pensees-pieges.md` ; textes :
  `docs/patient/pensees-pieges.md`.
- **En pleine envie** (plan P21, 2026-12-20) : depuis P23, en tête de l'exercice, qui part toujours seul,
  le rappel de la forme rapide avec « Voir le geste » et les plans « SI… ALORS… » de la personne ; en fin
  d'exercice, « Fermer ». L'échelle de l'exercice, facultative et jamais enregistrée, demande « Votre
  envie de fumer, en ce moment ? (facultatif) » avec « aucune » sous le 0 et « très forte » sous le 10, au début comme à la
  fin de l'envie (« Et maintenant ? »). Sous elle, sur tous les exercices, « Noter une pensée-piège » ouvre une **fenêtre par-dessus
  l'exercice**, qui continue derrière (la respiration, le minuteur, « Regarder » ne s'arrêtent pas ni ne repartent) : un
  champ seul (120 caractères), « Garder » · « Fermer » ; on n'y écrit que la pensée, la réponse se prépare à froid dans
  l'outil. Après « Garder », la ligne « Pensée notée dans « Mes pensées-pièges ». » prend la place du bouton, tant que c'est
  le même exercice (elle survit à « Dire ce qui se passe », pas à un autre exercice ni à la fin de l'envie). Une fin
  automatique de « Regarder » attend que la fenêtre soit fermée. La saisie dans la fenêtre ne compte pas pour un geste de
  l'exercice (« J'ai terminé » ne compte pas pour une pensée notée). Décision :
  `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md` ; textes : `docs/patient/pensees-pieges.md` §
  « Noter une pensée sur le moment » et `docs/patient/L3-tenir-ajouts.md` §J point 1.
- Les données restent sur l'appareil ; elles portent un numéro de version, pour évoluer sans perte.
  « Mes données » permet d'enregistrer une sauvegarde dans un fichier, de la restaurer (elle
  **remplace** les données présentes, après confirmation) et de tout effacer.

## Ce qu'elle ne fait pas

- Pas d'IA conversationnelle (reportée, `PROJECT_BRIEF.md`, Version 2) : le compagnon est scripté.
- Pas de vidéo : les dossiers sont des récits illustrés et animés intégrés, sans fichier ni lien externe.
- Pas de réseau, pas de compte, rien ne quitte l'appareil.
- Pas de balance décisionnelle (R9) : ni dans « Mes motivations », « Je dépasse mes craintes » ni « Mes pensées-pièges »
  (jamais « ce que le tabac m'apporte », jamais avantages et inconvénients en regard, jamais un compte).
  Aucune promesse non plus (« vous ne grossirez pas », « vos raisons vous feront tenir ») ; les deux modules
  se disent une aide à la réflexion.
- **Pas encore** : « Pour vous » et « À lire aujourd'hui » ne proposent pas les trois derniers dossiers
  (leurs règles restent à écrire et à relire) ; les liens de « Et le poids ? » (A3, A6) et de « Hypnose,
  acupuncture et autres » (C5) vers un outil ne sont pas câblés ; deux points de « Et le poids ? »
  portent « preuve à compléter ».
- Le profil issu des questionnaires **suggère sans jamais imposer** : rien n'est verrouillé, aucun
  parcours fermé.
- **Ce que L1 n'affiche jamais** : un palier ou une catégorie de dépendance ou de motivation, un
  pronostic (« vos chances de réussir »), un « type de fumeur », une dose ou une forme de substitut
  conseillée, une courbe de score dans le temps.
- **Ce que L2 n'affiche jamais** : une dose en mg, une dose de départ ou cible, un plafond en mg ou en
  nombre prescrit (le seul plafond est relatif, celui du réglage depuis P23) ; un constat
  sur la personne ou son traitement (« vos envies persistent malgré le patch ») : l'app ne le connaît
  pas et ne le demande pas ; une marque de substitut ; une phrase qui dit pourquoi une fiche est
  proposée. Le compagnon ne lit du carnet que l'heure des cigarettes notées.
- **Ce que L4 n'affiche jamais** : une dose, un dosage, une marque de substitut ; un pronostic (« votre
  risque », des années de vie gagnées, un pourcentage de rechute) ; une catégorie de personne (« gros
  fumeur », « femme enceinte »…) ; la durée d'une envie ou du manque, un délai de retour des récepteurs ;
  un score ou un commentaire de quiz (note, total, « bravo », « faux ») ; une phrase qui dit pourquoi un
  dossier est proposé ; un bénéfice de santé, un pourcentage ou un jalon pour qui diminue ; un seuil de
  cigarettes ou un nombre de tentatives ; « sans danger » pour la nicotine, « le patch sature vos
  récepteurs », « apaise la dépendance » ; une photo choc ou une menace sans l'écran de ressources qui la
  suit ; une balance décisionnelle ; une étiquette sur la personne (« craqué », « rechuté », « échec »,
  « retour à zéro »). Un contrôle automatique des textes de dossiers en garde une partie
  (`src/content/tabac/dossiers/controleDossiers.ts`).
- Pas d'exercice des valeurs : reporté de L1 à L4, puis **clos** à la relecture de L4 (G1 du
  2026-12-12, `docs/patient/L4-apprendre.md` §E) — aucun effet démontré dans une app utilisée seule,
  et un signal défavorable dans l'essai sur mobile. Il n'est ni dans un dossier ni ailleurs : rien à
  jouer, rien à valider.

## Invariants (repris de `CLAUDE.md`)

- Persistance locale (`localStorage`) autorisée pour l'app patient : jamais de réseau ; prévoir
  l'effacement et le repli si le stockage est indisponible.
- Local-first / hors-ligne : pas de dépendance réseau au runtime.
- Pile runtime figée : aucune dépendance runtime ajoutée (`qrcode` est une devDependency d'outillage,
  utilisée par un seul script).
- Exactitude médicale : contenu sourcé ; en cas de doute, signaler plutôt qu'inventer.
- Le bundle patient n'importe aucun module de consultation.

## Où elle vit

- **Page pour les soignants** (P23) : `https://etp-interactif.vercel.app/soignants.html`, A4 à imprimer, avec le
  QR de l'app.
- **Adresse de test** : `https://etp-interactif.vercel.app/patient/` (sous-chemin du déploiement de la
  consultation). L'adresse remise à de vrais patients se décidera à la diffusion.
- **Nom** : « En chemin », écrit en italique à empattements (Thibault, 2026-12-14 ; remplace
  « Sans filtre » ; « Cailloux » est gardé en réserve) : un seul fichier, `src/patient/identite.ts`.
  **À vérifier par Thibault avant la diffusion, hors dépôt : que « En chemin » est libre (INPI et
  magasins d'applications).** Icône : la pousse sur trois pierres (`public/patient/icons/`, sources SVG
  `icone.svg`, `icone-masquable.svg`, `favicon.svg` ; PNG fabriqués d'après elles, commandes de
  conversion en commentaire dans `vite/pwaPatient.ts`) ; la consultation garde son icône.
- **QR** : image statique `public/qr/patient.png`, encodant `PATIENT_APP_URL`
  (`src/content/patientAppUrl.ts`). Si l'adresse change : `npm run qr:patient`, puis commiter l'image.

## Feuille de route

Lots L1 à L5 : voir la décision du 2026-12-09 (elle seule fait foi, rien n'est recopié ici).

Maquette de L3 « Tenir » : https://claude.ai/artifact/BXEgQR9pmaUGQdWLbGMumy · source
`design/maquettes/L3-tenir.html`. Choix de Thibault (2026-12-10), variante A partout : durée depuis
la date d'arrêt · frise des jalons dans le temps · un seul défi à la fois · après une cigarette
notée, une phrase et la fiche sur l'écart. Ces choix ont été faits avant l'exigence ci-dessous et
sont à reprendre au cadrage de L3 pour la personne qui diminue.

Maquette des écrans existants : https://claude.ai/artifact/9boePtkXVsqcud4UpEXTr6 · source
`design/maquettes/patient-existant.html`. Choix de Thibault (2026-12-10), pas encore codés :
Aujourd'hui, deux gestes côte à côte et question repliée · la question de test, une ligne repliée
qui s'ouvre au toucher · Comprendre, un sommaire à trois entrées · Mes outils, écran actuel gardé ·
Mon parcours, la tendance des sept derniers jours d'abord et « noter » en un bouton.

Maquette des états « je diminue » et « je prépare un arrêt » de L3 :
https://claude.ai/artifact/Nk64UCXBfU5vjuYhJDF7Fi · source `design/maquettes/L3-tenir-etats.html`.
Cinq planches : la carte « Où en êtes-vous ? », Mon parcours pour qui diminue, la question de la
semaine, Mon parcours pour qui prépare un arrêt (hypothèse du cadrage, point ouvert n° 2), le
changement d'objectif. Choix de Thibault (2026-12-11), variante A sur les cinq planches, sans
remarque :
1. **La carte « Où en êtes-vous ? »** : sous les deux gestes d'Aujourd'hui (envie, cigarette notée),
   trois réponses visibles, choisies d'un appui sans quitter l'écran ; on peut la passer, elle
   revient (libellé du bouton : celui du doc d'autorité, §A). Une fois l'objectif choisi, elle laisse un repère sur Aujourd'hui (pour qui diminue :
   le chiffre de la semaine et celui du départ). L'ordre des réponses suit la réponse G1 n° 9 (je
   prépare un arrêt, je diminue, j'ai arrêté), quel que soit l'ordre dessiné.
2. **Mon parcours, « je diminue »** : les deux chiffres déclarés en tête, côte à côte (par jour au
   départ, par jour cette semaine), puis une carte des journées sans tabac déclarées, avec de quoi en
   ajouter une ; la tendance des sept derniers jours du carnet vient dessous, à côté des chiffres,
   jamais leur source.
3. **La question de la semaine** : une carte sur Aujourd'hui, une fois par semaine, « combien par
   jour en ce moment ? », pré-remplie avec la dernière réponse, à valider ou à remettre à plus tard ;
   une journée sans tabac se déclare à tout moment depuis Mon parcours (hier, aujourd'hui ou un autre
   jour).
4. **Mon parcours, « je prépare un arrêt »** : la date prévue et le temps qui reste, avec de quoi la
   déplacer ; le chiffre de la semaine ; un défi de préparation à la fois, qui mène à un écran
   existant, les défis faits rappelés dessous. Précision G1 n° 2 : le chiffre hebdomadaire est
   **proposé**, activé par la personne, pas montré d'office comme sur la planche.
5. **Changer d'objectif** : un écran « Mon objectif », à un appui de Mon parcours, qui réunit les
   trois objectifs et la date (« depuis quand ? », aujourd'hui par défaut, pour « j'ai arrêté ») ; le
   retour à « je diminue » dit que rien n'est effacé et redemande aussitôt le chiffre du moment.

Maquette des huit ajouts du 2026-12-11 : https://claude.ai/artifact/1sp9AYBeUEX5mAurCVXpD8 · source
`design/maquettes/L3-tenir-ajouts.html`. Six planches : l'accueil composé, l'envie mesurée avant et
après, les victoires par familles, les niveaux et points (barème complet sous chaque variante : la
planche qui porte une décision), le point du jour, « Surfer sur l'envie » approfondi. Les mots sont
ceux de `docs/patient/L3-tenir-ajouts.md`. Choix de Thibault (2026-12-11) : planche 1, C (épinglé
depuis Mon parcours) ; planche 2, A (curseur en tête de Mes outils, retour à la fin de l'outil) ;
planche 3, B (familles en rangées dans Mon parcours, avec un badge SVG par victoire) ; planche 4, A
(cinq niveaux, les gestes qui coûtent pèsent plus), **sans limite de niveau** ; planche 5, A (ligne
repliée sur Aujourd'hui, liste des réponses dans Mon parcours) ; planche 6, A (nommer d'abord, puis le
minuteur qui reprend le mot). Les niveaux sont montrés par **un compagnon** que la personne choisit
(être vivant, plante ou forme abstraite) : il grandit du niveau 1 au niveau 5, puis chaque niveau
donne un détail à choisir ; il n'a pas de voix à lui, et en changer ne fait rien perdre. Cadré le
2026-12-12 (`docs/decisions/2026-12-12-app-patient-compagnon-qui-evolue.md`). Maquette du
compagnon : https://claude.ai/artifact/KxXin8fv2d9d2ndWMpNQTE (version republiée le 2026-12-12,
plan P9, S1-S7 : six compagnons, neuf choix, animations propres à chaque famille, la plante ondule depuis le pied de sa tige) · source
`design/maquettes/compagnon.html`. Neuf planches : le style, la croissance, un ou deux compagnons
par famille, les détails, le choix (avec « Plus tard »), sa place sur Aujourd'hui, les moments
(niveau, détail, cigarette notée), Mon parcours (changer de compagnon, chiffres masqués), tous les
détails choisis. Choix de Thibault : faits le 2026-12-12
(`docs/decisions/2026-12-12-app-patient-compagnon-choix-de-la-maquette.md`, avec les précisions pour
le code tranchées au découpage du plan P10). Maquette des compagnons redessinés (2026-12-13,
retenue) : https://claude.ai/artifact/MMjjXHVqGhsYEZWLb5Mj8Y · source
`design/maquettes/compagnon-v2.html` : vingt-quatre compagnons (six par famille, dont une
quatrième famille proposée, les « lieux »), cinq stades chacun, un mouvement passif et huit détails
par compagnon (trois accessoires propres à lui, deux couleurs, trois décors communs à sa famille). Retenue en entier par Thibault le 2026-12-13
(`docs/decisions/2026-12-13-app-patient-compagnons-redessines.md`) ; câblée dans l'app par le plan
P14 (voir « Le compagnon est codé » plus bas) ; les mouvements restent à juger à l'écran.

Maquette des écrans d'outils refaits (plan P11) : https://claude.ai/artifact/HznfyAqkVsjyS7VKbFSjL9 ·
source `design/maquettes/outils-patient.html`. Huit planches, chacune répondant à des défauts nommés
de la revue au navigateur (`docs/patient/revue-outils-2026-12.md`, D1 à D45), avec sous chaque
variante son coût (habillage seul, apparence de l'outil dans l'app, ou variante patient du
composant) : le cadre commun d'un outil, le « 4D » avec son texte validé (L4 §C), les minuteurs
guidés (dont D24, le seul défaut bloquant), les listes à cocher, les outils où l'on écrit, la
tirelire et Mes motivations, la racine de Mes outils et l'écran d'une situation, boutons et cartes.
Choix de Thibault : faits le 2026-12-12 (arrêt de la vague 4 du plan P11) — **variante A sur les huit
planches, sans aucune remarque** (ni par planche, ni générale) ; texte copié depuis la maquette :
commit `3ff6dcf`. Chaque choix est écrit ci-dessous pour être codé tel quel, avec son **coût**, qui
dit comment le coder sans changer la consultation (`plans/P11/S9.md`, T3) : *habillage seul* → rien
hors de `src/patient/` ; *apparence de l'outil dans l'app* → une classe de portée côté patient et,
au besoin, un attribut `data-…` sur le composant partagé ; *variante patient du composant* → une prop
optionnelle du composant partagé, dont la valeur par défaut rend le HTML d'avant. Les mots
d'habillage que la planche retenue montrait comme exemples sont repris mot pour mot (choisis sans
remarque). « D<n> » renvoie aux défauts de la revue (`docs/patient/revue-outils-2026-12.md`).

1. **Le cadre commun d'un outil** (les quatorze outils ; codé par S9) — *retour en haut, « J'ai
   terminé » en pied fixe.* En haut, une barre fixe : « ‹ Retour » (sort sans compter) et le titre de
   l'outil. En bas, au-dessus de la barre d'onglets, un pied fixe : le bouton plein « ✓ J'ai
   terminé » (sort en comptant), avec dessous « L'outil compte dans Mon parcours. ». Ni la barre ni
   le pied ne défilent. Dans l'app, « Retour aux outils » et le « Fermer » du journal sont masqués :
   un seul mot par effet. Après « J'ai terminé » hors envie : arrivée **en haut** de l'écran de la
   situation, une ligne « C'est noté : « <titre de l'outil> » compte dans Mon parcours. », focus sur
   le titre de l'écran d'arrivée (de même à la sortie par « Retour »). En envie, l'enchaînement du
   parcours (curseur après l'outil) ne change pas. Règle D1, D2, D3, D4, D9, D30. *Coût : habillage
   seul (barre, pied, accusé, focus) + apparence de l'outil dans l'app (deux boutons masqués).*
   Remarque : aucune.
2. **Le « 4D »** (S9) — *un seul départ : l'outil s'ouvre sur l'exercice lancé.* Dans l'app, l'écran
   de repos est sauté : « Démarrer » sur la carte de la situation lance le décompte (l'introduction
   de la vague reste sur cette carte). Pendant l'exercice : « Laissez passer la vague », la vague, le
   décompte, « L'exercice dure 3 minutes. », les quatre D en quatre grands boutons (deux sur deux),
   « Touchez un D pour agir — il aide à tenir pendant le pic de l'envie », « Pause » ; un D ouvert
   montre sa carte sous la grille. À la fin du décompte : « Fin de l'exercice. », le texte de fin,
   « Recommencer » (qui reçoit le focus ; la fin est annoncée au lecteur d'écran), le lien
   « Préparer ma carte › », puis l'encart « En parler — Tabac Info Service » et son bouton « Appeler
   le 39 89 » (lien `tel:`). Lancer n'est pas compter : seul « J'ai terminé » compte. Mots : le
   tableau validé de `L4-apprendre.md` §C. La carte « Ma carte anti-envie » ouverte dans l'app :
   « Imprimer » et « Fermer » dans le pied de la carte, sur fond propre ; l'étape 3 « Pendant ce
   temps : » enchaîne sur les parades ; ni « Fiche générée en consultation — rien n'est enregistré. »
   ni le QR et sa phrase. La consultation garde son écran de repos, sa carte et ses lignes. Règle D5,
   D11, D12, D15 à D20. *Coût : variante patient du composant (`VagueCraving.tsx` : écran de repos
   sauté, carte et numéro à la fin, option qui retire les deux lignes de consultation de la carte) +
   apparence de l'outil dans l'app (contrastes, D en grille, pied de la carte).* Remarque : aucune.
3. **Les minuteurs guidés : Bouger, Surfer, Respirer** (S11) — *consigne d'abord, un seul départ, une
   fin dans la feuille.* Bouger s'ouvre sur sa consigne (« Marchez d'un bon pas… »), puis un seul
   bouton « ▶ Démarrer · 10:00 », le principe dessous. Surfer garde sa forme de L3 (nommer d'abord,
   puis le minuteur qui reprend le mot) : « Commencer » lance le minuteur, sans second « Démarrer ».
   Dans l'app, « Arrêter » disparaît, « Pause » reste, « Retour » sort ; la durée est lisible (sans
   transparence). La Respiration, feuille plein écran, porte à la fin de l'exercice, sous
   « Recommencer », un bouton « ✓ J'ai terminé » qui la compte (D24, le seul défaut bloquant) ; la
   croix reste la sortie sans compter. Son rythme à l'ouverture : en attente (ci-dessous). Règle D5,
   D11, D22, D23, D24, D26 (D25 : voir « En attente »). *Coût : variante patient du composant —
   `MinuteurGuide.tsx` (consigne avant le départ, départ à « Commencer », « Arrêter » retiré) et
   `src/components/RespirationGuidee.tsx` (bouton de fin dans la feuille ; voir « À rattacher »).*
   Remarque : aucune.
4. **Les listes à cocher : place nette, routine, mains et bouche, anti-ennui** (S11) — *l'ajout juste
   au-dessus du champ, les suggestions hors du champ.* Une idée ajoutée devient une case de la liste,
   cochée, suivie de « (mon idée) », placée juste au-dessus du champ d'ajout, qui reste à l'écran ;
   le champ et « Ajouter » passent à la ligne plutôt que de dépasser la colonne. Routine : sous chaque
   rituel, la suggestion se lit en entier (« Idée · … »), avec « Reprendre cette idée » qui la recopie
   dans le champ ; le champ (« Ce que je change… ») est vide, à 16 px. Noms de famille à 14 px ; le
   compteur « n / 10 choisis » de l'anti-ennui reste visible en haut. Règle D8, D10, D14, D27, D28,
   D37. *Coût : variante patient du composant (`OutilChecklist.tsx` : place de l'ajout, suggestions
   hors du champ).* Remarque : aucune.
5. **Les outils où l'on écrit : plans « si… alors », journal, phrase de refus, plan de secours**
   (S11) — *chaque outil mène quelque part.* Plans : le « SI » arrive prérempli avec la situation
   d'où l'on vient ; « Mes plans (n) » en haut, où le nouveau plan se voit ; « Ajouter ce plan »
   désactivé en a l'air (règle de la planche 8) et dit dessous ce qui manque : « Choisissez d'abord
   une parade. » (dessiné), ou « Choisissez d'abord une situation. » quand c'est le « SI » qui manque
   (piste de la revue, D31). Plan de secours : l'encart « Tabac Info Service » et son bouton
   « Appeler le 39 89 » (`tel:`, sur une ligne) ; sous « Mes raisons », les raisons notées dans Mes
   motivations (lues, jamais écrites), sinon « Aucune raison notée pour l'instant. », et le bouton
   « Ouvrir Mes motivations › ». Journal : « Ouvrir mon carnet » arrive dans Mon parcours **au
   carnet**, « Noter une cigarette » visible (voir « À rattacher »). Pastilles des plans et phrases de
   refus à 14 px. Règle D10, D12, D29, D31, D32, D38. *Coût : variante patient du composant
   (`PlansSiAlors.tsx` : SI prérempli, liste en haut ; `PlanSecours.tsx` : raisons et bouton vers Mes
   motivations) + habillage seul (journal : défilement) + apparence de l'outil dans l'app (bouton
   désactivé, numéro, tailles).* Remarque : aucune.
6. **La tirelire et Mes motivations** (S11) — *les chiffres de la personne, ou des champs vides.* La
   tirelire n'affiche jamais un chiffre que la personne n'a pas donné. Valeurs de départ, dans cet
   ordre : celles que la tirelire a déjà enregistrées ; sinon celles de Mon objectif — cigarettes par
   jour : `cigarettesParJourAvant()` (`src/patient/objectif/regles.ts`), prix et contenu du paquet :
   `prixPaquet`, `cigsParPaquet` — avec la ligne « Repris de Mon objectif » au-dessus des compteurs,
   qui restent modifiables (le « · modifier » de la planche, ce sont eux : aucun écran de plus) ; sinon
   des champs vides (« Combien par jour ? », « En euros »), les quatre résultats en « — » et « Entrez
   vos chiffres pour voir la somme. ». Ce que la tirelire enregistre ne change pas, et elle n'écrit
   jamais dans Mon objectif. Le « + » des cigarettes ajoute une cigarette entière ; résultats en deux
   sur deux ; libellés sans transparence. Mes motivations : les deux curseurs prennent l'aspect du
   curseur d'envie ; non réglé, un curseur n'a ni pouce ni piste remplie, avec « À régler : touchez la
   piste » ; marges de 16 px ; raisons en cartes cochables ; « + Une autre raison » entier à 360 px.
   Règle D11, D34, D35, D36, D41, D45. *Coût : variante patient du composant (`Tirelire.tsx` : valeurs
   de départ reçues de l'app, pas d'une demi-cigarette) + apparence de l'outil dans l'app (résultats,
   libellés) + habillage seul (Mes motivations).* Remarque : aucune.
7. **La racine de Mes outils et l'écran d'une situation** (S11, dans `src/patient/situations/` et
   `src/patient/envie/`) — *les situations d'abord, « Pour vous » replié en mode envie ; l'outil et son
   bouton dans le premier écran.* En mode envie, sous le curseur, « Pour vous » tient en une ligne
   repliée (« Pour vous · n outils › ») qui s'ouvre au toucher, puis la question des situations et les
   situations ; hors mode envie, la racine ne change pas. Sur une situation, la carte du premier outil
   porte « ▶ Démarrer » sous son titre, dans le premier écran, puis son principe et « Comment faire
   ⌄ » ; dessous, « Autres idées pour cette situation » en liste verticale de titres entiers à 14 px.
   La carte « Traiter le manque — les substituts » mène au guide des substituts de Comprendre (voir
   « À rattacher ») ; la piste du curseur d'envie va d'un bout à l'autre de son échelle ; les images
   d'outils ont un texte alternatif vide (le titre est écrit à côté). Règle D5, D6, D10, D13 (en
   partie), D39, D40. *Coût : habillage seul.* Remarque : aucune. La planche montre l'outil qui agit
   tout de suite en tête (sur Stress, « Respirer pour redescendre » avant les plans), mais en renvoie
   la règle « à vos choix », qui ne l'ont pas écrite : l'ordre des outils ne change pas (D7, liste
   ci-dessous).
8. **Boutons et cartes** (règles posées par S9, appliquées par S9 et S11) — *règles propres aux écrans
   d'outils* (Mes outils et ses outils, nulle part ailleurs) : **bouton qui compte** plein, couleur de
   navigation, ≥ 44 px, texte 16 px ; **bouton de sortie** en contour ou lien, jamais plein, à
   l'opposé du bouton qui compte ; **bouton désactivé** pâle, sans ombre, avec la phrase qui dit quoi
   faire ; **bouton d'appel** plein, « Appeler le 39 89 », sur une ligne, le numéro restant écrit ;
   **pastille et petit texte** : texte foncé sur fond pâle (contraste ≥ 4,5 : 1), aucune transparence,
   ≥ 14 px (pastilles « Signes physiques du manque » comprises). Aujourd'hui, Comprendre, Mon
   parcours, le compagnon et la consultation ne changent pas ; aucune ligne de `src/styles/global.css`
   n'est modifiée. Règle D2, D10, D11, D12, D31. *Coût : habillage seul + apparence de l'outil dans
   l'app (une feuille propre aux écrans d'outils).* Remarque : aucune.

**Outils dont la structure change** — ils demandent une variante patient, c'est-à-dire une prop
optionnelle du composant partagé, à défaut inchangé : le « 4D » (`VagueCraving.tsx`, S9) ; Bouger et
Surfer (`MinuteurGuide.tsx`, S11) ; Respirer (`src/components/RespirationGuidee.tsx`, S11, voir « À
rattacher ») ; les quatre listes à cocher (`OutilChecklist.tsx`, S11) ; les plans « si… alors »
(`PlansSiAlors.tsx`, S11) ; le plan de secours (`PlanSecours.tsx`, S11) ; la tirelire
(`Tirelire.tsx`, S11). Les autres (journal, phrase de refus, substituts, Mes motivations) ne changent
que d'habillage ou d'apparence.

**À rattacher par l'orchestrateur** — trois choix que la zone d'aucune session ne permet de coder
(sans rattachement, S11 code le reste de sa planche et les liste à son bilan) :
- **Respiration, fin dans la feuille (D24, bloquant)** : `src/components/RespirationGuidee.tsx` ne
  reçoit que `onClose` et `dureeSeconde` ; le bouton de fin demande une prop optionnelle (défaut :
  rendu d'avant, consultation inchangée). Ce fichier est hors de la zone de S11, dont la fiche dit
  « aucune modification ». Issue proposée : zone de S11 étendue à ce fichier.
- **Journal, arrivée au carnet (D29)** : Mon parcours s'ouvre aujourd'hui en haut
  (`src/patient/PatientApp.tsx`, `window.scrollTo(0, 0)`). Y arriver au carnet demande
  `PatientApp.tsx` (à S12 dans la même vague) ou `src/patient/carnet/` / `src/patient/espaces/`, que
  la preuve de S11 veut inchangés.
- **Substituts, renvoi au guide de Comprendre (D39)** : `onNavigate` de `PatientSituations` ne connaît
  que le carnet ; le renvoi demande un rappel câblé dans `PatientApp.tsx` — même cas que D29.

**Réglé depuis (plan P16, 2026-12-15) : un bouton passe d'un rythme à l'autre, l'app s'ouvre sur le dernier
rythme choisi (5 s / 5 s la première fois) ; ce qui suit est l'historique.** **En attente (outils)** — **le rythme de la Respiration à l'ouverture, dans l'app** (D25). La planche
3-A l'ouvre sur 4-7-8, le rythme que décrivent ses textes (la fiche, la consigne, le plan « je respire
(4-7-8) »), avec ce revers : plus exigeant (retenir 7 secondes) pour qui est essoufflé ou très tendu.
Le dépôt des choix le note « non tranché : un choix de contenu, pas de forme ». Issues : (i) 4-7-8
par défaut dans l'app, comme dessiné ; (ii) garder 5 s / 5 s et reprendre les textes qui annoncent
4-7-8 (un texte à valider). Tant que ce n'est pas tranché, S11 ne change pas le rythme par défaut
(5 s / 5 s, l'existant) et D25 reste ouvert ; le bouton de fin (D24) se code sans attendre.

**Défauts de la revue non traités par la maquette** — ils restent au backlog ; S16 les verse dans
`TASKS.md` :
- **D7** — **réglé par le plan P16 (S5)** : l'écran d'une situation montre « Maintenant » (l'outil qui
  agit tout de suite en tête), puis « Pour la prochaine fois » ; rangement dans la décision du 2026-12-15.
- **D42** — la consigne du test de Horn reprise du papier (« Entourez le chiffre… ») : texte à
  réécrire pour l'écran, à valider à part (planche 7).
- **D43** — l'accusé « Merci, c'est noté. » en bas de la racine : la planche dit « à sa place » sans
  dire où ; l'accusé remplace déjà la question, et son composant
  (`src/patient/questions/QuestionRepartie.tsx`) n'est dans la zone d'aucune session.
- **D44** — « Ce que j'ai remarqué » : les trois amorces ne donnent pas le focus au champ (exclu par la
  maquette, mineur).
- **D13, en partie** — des images allégées : de nouveaux fichiers sous `public/illustrations/tabac/`,
  hors de toute zone (le texte alternatif vide, lui, est traité planche 7).
- **D25** — **réglé par le plan P16 (S6)** : bascule de rythme, dernier rythme retenu (5 s / 5 s la première fois).
- **Constat annexe** de la revue : « Mes données » dit effacer « le carnet, les outils et la
  récompense » alors qu'il efface aussi progression, motivations et réponses (hors écrans d'outils).

**Le compagnon est codé (plan P10, 2026-12-12 ; redessiné par le plan P14, 2026-12-13).** Sur Aujourd'hui, une carte propose de le choisir
parmi vingt-quatre, rangés en quatre familles (êtres vivants, plantes, formes, lieux) — jamais imposé :
« Plus tard » range le choix dans Mon parcours ; choisi, il se tient en
tête sous les deux gestes et dans la carte du niveau de Mon parcours, d'où l'on en change sans rien
perdre. Il change de forme aux niveaux 1 à 5 (les premiers stades peuvent être petits) et a un
mouvement propre, immobile si le téléphone demande moins de mouvement ; après, chaque niveau donne un
détail à choisir dans l'annonce de niveau ou dans Mon parcours, points masqués compris : huit par
compagnon (trois accessoires et deux couleurs à lui, trois décors communs à sa famille, peints derrière
lui) ; quand les huit sont choisis, l'écran le dit une fois. Un compagnon et des détails déjà choisis
se retrouvent : même compagnon redessiné, mêmes numéros (la rosace n'a plus son anneau au n° 3 : des
perles). Les dessins sont générés (`npm run generer:compagnons`), jamais retouchés à la main. Tout
reste sur le téléphone (clé `etp.patient.compagnon`, sauvegardée et effacée avec le reste). Code :
`src/patient/monCompagnon/` — à ne pas confondre avec `src/patient/compagnon/`, la carte « À lire
aujourd'hui ».

**État du code de L3 « Tenir » (fin du plan P7, 2026-12-11).** Codés, dans l'app : les choix de la
maquette de L3 (variante A : durée depuis la date d'arrêt, frise des jalons, un seul défi à la fois,
phrase et fiche après une cigarette notée) ; les cinq planches des états « je diminue » et « je
prépare » (carte « Où en êtes-vous ? », Mon parcours selon l'objectif, question de la semaine,
changement d'objectif) ; les six planches des huit ajouts : l'accueil composé (planche 1, C : jusqu'à
trois repères épinglés depuis Mon parcours, sous les deux gestes, avec l'annonce d'une victoire ou
d'un niveau, une fois chacune), l'envie mesurée avant et après (2), les victoires par familles avec
leurs badges (3), les niveaux et points sans limite de niveau (4), le point du jour (5), « Surfer sur
l'envie » en deux temps (6). Le compagnon qui évolue avec les niveaux est codé depuis (plan P10,
ci-dessus). Le « 4D » corrigé est livré avec le plan P11 (voir « Ce qu'elle fait aujourd'hui »). Jugements humains en attente : `docs/patient/VALIDATION.md`, un bloc par écran.

**Exigence posée le 2026-12-10 (Thibault)** : l'app prend en compte la phase de diminution de la
consommation sans sevrage total, qui est parfois l'objectif de la personne. Elle ne suppose donc
plus que l'arrêt complet est le but de tous. L'objectif est **demandé à la personne**, parmi les
premières cartes d'Aujourd'hui : « je diminue », « je prépare un arrêt », « j'ai arrêté ». Qui
diminue voit un chiffre qu'il donne lui-même chaque semaine et ses journées sans tabac, jamais un
jalon de santé ni un pourcentage. Cadrage clos :
`docs/decisions/2026-12-10-app-patient-l3-tenir-cadrage-clos.md` (elle seule fait foi).

**Ajouts à L3 décidés le 2026-12-11 (Thibault)**, après analyse de Kwit et des apps évaluées : envies
traversées comptées, envie mesurée avant et après l'outil, victoires par familles (dont écologie,
sous réserve de sources), ses propres raisons au moment de l'envie, une phrase après l'épisode,
niveaux et points jamais retirés, indicateurs de l'accueil choisis par la personne, point du jour
facultatif ; « Surfer sur l'envie » à approfondir. Détail, reports et refus :
`docs/decisions/2026-12-11-app-patient-idees-transposees-de-kwit.md` (elle seule fait foi).

**Le plan P12 (ouverture, Mon parcours, favoris, animations, illustrations, dossiers neufs) est codé
et joué à l'écran** : ce qu'il livre est décrit plus haut, « Ce qu'elle fait aujourd'hui ». Sources :
maquette de l'ouverture, de Mon parcours et des favoris
(https://claude.ai/artifact/BfnqbpGnpzwAH2ei7bdHiW, `design/maquettes/premier-lancement.html`) ;
maquette des animations et des illustrations (https://claude.ai/artifact/FcVnqv3QDjvn4we27JMKv2,
`design/maquettes/animations-illustrations.html`) ; choix de Thibault du 2026-12-13, recopiés dans
`docs/patient/choix-maquettes-p12.md` ; textes de la présentation et des premiers pas :
`docs/patient/premier-lancement.md` §G ; dossiers neufs : `docs/patient/L4-apprendre.md`. Les mots que
la maquette montrait « provisoires » sont ceux de l'app, marqués `à revalider (Thibault)` dans le code :
ils se jugent à l'écran (`docs/patient/VALIDATION.md`).

**Regarder — maquette** (plan P15, S3 ; **choix faits le 2026-12-14**, reportés dans
`docs/patient/L3-regarder.md` § « Forme arrêtée », qui fait foi ; texte et phrases validés en G1 le
même jour, dans le même doc ; choix du logo dans `docs/patient/animations-envie.md`) :
https://claude.ai/artifact/59rRwsGLWiCjekkuzKgp2L · source `design/maquettes/regarder.html` (sons :
`design/maquettes/sons-envie/`). Ce qui entoure les cinq animations de l'outil « Regarder »
(`docs/decisions/2026-12-14-app-patient-regarder-logo-nom.md`), en cadres de 360 × 640 avec la barre
« ‹ Retour » et le pied « ✓ J'ai terminé » ; les phrases de la maquette restent provisoires, celles
du doc font foi. Questions posées (une réponse recommandée cochée d'avance pour chacune ; les
réponses sont dans « Forme arrêtée », pas ici) :
1. *La carte et l'écran de choix* — l'image de la carte (la vague fixe · les cinq en petit) ; l'écran
   de choix (liste · grille) ; les vignettes (fixes · animées lentement) ; l'ordre (toujours le même ·
   la dernière regardée en tête) ; « ‹ Retour » pendant une animation (ramène au choix · sort de
   l'outil, à aligner sur « Jouer »).
2. *Le son* — la place du bouton (sur l'image en bas à droite · dans la barre du haut · une ligne sous
   l'image) ; ce qu'il dit (icône et mot · icône seule) ; quand « allumé » a été retenu (le son monte
   en 2 s · pareil plus une ligne de 3 s) ; un réglage de volume (non · un curseur). Le son se tait
   quand l'iPhone est en silencieux (voulu).
3. *Quelle boucle pour quelle animation* — la vague, le ciel, le lever du jour, les ronds (et si le
   carillon sonne aussi pour les ronds qui naissent seuls), les pierres (une note par pierre posée ;
   le fond : vent, ruisseau ou rien).
4. *Pendant la séquence* — la barre (en haut · en bas de l'image) ; la place des phrases (sur l'image
   · sous l'image) ; leur rythme (une par étape · 8 s puis l'image seule) ; un toucher (ne change rien
   · rappelle barre, bouton et phrase effacés).
5. *La fin de la séquence* — pendant une envie (curseur « après » tout de suite · une phrase et un
   bouton qui y mène) ; hors envie (une phrase, l'animation continue, « J'ai terminé » sort · un écran
   « Encore » · l'animation recommence).
6. *Mouvement réduit* — des images fixes et les phrases · très lent, sans éléments qui passent.
7. *L'œil* — le ciel nuageux évoque-t-il la fumée ?

Maquette du plan P13 (outil « Jouer ») : https://claude.ai/artifact/8nzPaUYsNa9mFyzacPcQH3 · source
`design/maquettes/jouer.html` · choix de Thibault : faits le 2026-12-14, reportés dans
`docs/patient/L3-jouer.md` § Forme arrêtée (qui fait foi ; texte de l'outil et mots des écrans
validés en G1 le même jour, dans le même doc).

Maquette « l'actuel et la proposition » (2026-12-15, hors plan) :
https://claude.ai/artifact/7AJpby72c2ssohJxaHzn4a · source `design/maquettes/patient-canevas.html`.
Huit planches, l'écran actuel à gauche et la proposition à droite. **Choix de Thibault, premier tour
(2026-12-15)** : la proposition est retenue sur les huit planches, **mais dans l'esthétique actuelle**
(papier chaud, titres à empattements, bleu de navigation ; la palette bleutée dessinée d'abord est
abandonnée) :
1. Aujourd'hui : une carte du moment, le reste sous « Ensuite » ; un bandeau en image en tête.
2. Barre du bas : bouton « Envie » au centre, libellés « Outils » et « Parcours ».
3. L'envie : un toucher lance un exercice — le premier favori **parmi les outils qui agissent tout de
   suite**, sinon Respirer (un favori où l'on écrit n'est jamais lancé d'office) ; la mesure « avant »
   est une échelle facultative sur l'écran de l'exercice.
4. Les situations : sept phrases à la première personne, qui ouvrent leurs situations.
5. L'écran d'une situation : « Maintenant » d'abord, « Pour la prochaine fois » ensuite (règle D7).
6. L'outil ouvert : plein écran, sans onglets ; « J'ai terminé » discret d'abord, plein à la fin.
7. Mon parcours : un chemin de pierres, les réglages derrière une roue ; le compagnon en figure
   principale, points et niveaux repliés par défaut.
8. Clair et sombre, tous deux dérivés de l'esthétique actuelle.
La maquette republiée (deuxième tour) redessine ces choix dans l'esthétique actuelle. **En attente** :
le verdict de chaque planche, le bandeau (fixe, selon l'heure, ou aucun), les dessins en mode sombre,
l'ambre de « Noter une cigarette ». Les mots nouveaux sont provisoires (aucun n'est passé en G1), le
rangement des outils en deux temps est un choix de contenu à faire (codé depuis : voir « Codé par le plan P16 »).

Maquette du bandeau d'Aujourd'hui (2026-12-15) :
https://claude.ai/artifact/KcQxuc28GmvRKp8PfbyMzK · source `design/maquettes/bandeau-accueil.html`.
Le paysage de collines du deuxième tour est écarté par Thibault. Cinq pistes, en clair et en sombre.
**Choix de Thibault (2026-12-15), sans remarque : A, le chemin de pierres** — trois pierres et la
pousse de l'icône, sur le papier nu, image fixe ; le même dessin ouvre Mon parcours. Reporté dans la
maquette principale (republiée) ; l'esquisse reste à redessiner proprement au moment de coder.

**Deuxième tour de la maquette principale, choix de Thibault (2026-12-15) : les huit planches sont
« bonnes pour le plan ».** Une seule remarque, planche 4 : **une icône sur chaque carte de phrase**,
pour lire d'un coup d'œil (reportée dans la maquette, icônes de `lucide-react`, déjà dans l'app).
Planche 8 : en mode sombre, **les dessins gardent leurs couleurs claires, posés sur un cartouche
clair** ; **l'ambre reste tel qu'il est** sur « Noter une cigarette » et les signes du manque. La
maquette est la référence du chantier ; codée ensuite par le plan P16. Avant de coder,
trois choix de contenu reviennent à Thibault : ranger les seize outils entre « Maintenant » et « Pour
la prochaine fois » (ce rangement décide aussi quel favori peut être lancé d'office) ; relire en G1 les
sept phrases des situations et leurs regroupements ; le rythme de Respirer (D25), lancé d'office sans
favori. Ce chantier revient sur des décisions antérieures, à dire dans son plan : le compagnon « en
tête sous les deux gestes » (P10), les points et niveaux visibles (choix du 2026-12-11), l'ordre de Mon
parcours (P12), le cadre commun des outils avec onglets (P11).

**Codé par le plan P16 (2026-12-15).** Seule l'enveloppe a changé ; contenu médical, règles et textes
validés sont ceux d'avant, aucune clé de stockage renommée (une seule s'ajoute, `etp.patient.respirer`,
le rythme de Respirer), la consultation identique (instantanés non régénérés ; trois composants partagés
gagnent une prop facultative). Fait : la barre du bas à cinq cases (« Envie » au centre) ; Aujourd'hui
(chemin de pierres, date, une carte du moment, « Noter une cigarette », « Ensuite ») ; l'outil ouvert en
plein écran, « J'ai terminé » discret puis plein ; Outils en sept phrases, puis « Maintenant » et « Pour la
prochaine fois » (D7 réglé) ; Respirer dans la page, bascule de rythme, bulle d'info, dernier rythme retenu
(D25 réglé) ; « Envie » en un toucher (échelle facultative, « Autre chose ? », retour d'où l'on vient) ; Mon
parcours en chemin de pierres, réglages derrière une roue, compagnon en figure principale, points repliés ;
le sombre qui suit le téléphone. Les trois réponses de contenu (rangement des seize outils, sept phrases,
Respirer) et les quatre décisions défaites : `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`.
**Reste ouvert** : aucun écran n'a été vu dans un navigateur (jugements au téléphone :
`docs/patient/VALIDATION.md`, blocs « P16 ») ; les mots nouveaux marqués `// à revalider (Thibault)` ; le
texte de la présentation (`GESTE_ENVIE`, écran 2) parle encore de « J'ai une envie de fumer » sur Aujourd'hui ;
l'ordre des deux boutons de rythme dans la feuille de la consultation (4-7-8 avant cohérence cardiaque) ;
`monCompagnon/CompagnonEnTete.tsx`, plus monté nulle part.

**Codé par le plan P17 (2026-12-15).** Décision : `docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`
(« Choix de maquette » : les choix de Thibault sur la maquette). Ordre suivi : preuve (trois requêtes OpenEvidence, rapports
dans `docs/evidence-tabac/`), textes relus en G1 (`craintes.md`, `motivations-guidees.md`), maquette publiée, code. Fait : « Mes
motivations » en parcours guidé et la carte « Mes raisons » (`src/patient/motivations/`) ; « Je dépasse mes craintes »
(`src/patient/craintes/`) ; cinq premiers pas (quatre pour « j'ai arrêté ») ; « Mes raisons » en outil réservé à l'app, rangé
dans « Maintenant », lancé d'office en favori ; les deux entrées côte à côte en tête de la racine d'Outils. Rien ne change pour
ce qui était déjà là : la clé `etp.patient.motivations` est enrichie (`essentielles`, `precisions`), ni renommée, ni vidée, ni
migrée, et l'ancienne forme se relit à l'identique ; une seule clé s'ajoute, `etp.patient.craintes` ; la consultation est
identique (instantanés non régénérés, `outils.ts` gagne une entrée `reserveApp`). Passe d'ensemble de S8 :
`src/patient/passeEnsembleP17.test.ts`. **Reste ouvert** : aucun écran n'a été vu dans un navigateur (jugements au téléphone :
`docs/patient/VALIDATION.md`, bloc « P17 ») ; les mots marqués `// à revalider (Thibault)` ; le point des lecteurs de raisons
(`docs/backlog-revues.md`, plan P17) ; et **savoir si ça sert** — l'app ne collecte rien, on ne le saura que par les retours des
patients et des collègues de la CPTS.

**Corrections de la revue critique du 2026-12-18 (plan P18).** Maquette : https://claude.ai/artifact/NKhfRmaszNB84KLnHzhk3y ·
source `design/maquettes/corrections-revue.html` (onze planches, toutes les recommandations retenues, sauf une remarque
en planche 11). Décision : `docs/decisions/2026-12-18-app-patient-corrections-revue.md`. Fait : quatre réponses à « Où en
êtes-vous ? » (« Je n'y suis pas encore » en premier) ; Aujourd'hui un pas à la fois ; Mon parcours en chemin aux titres
exacts ; « Qu'est-ce qui se passe ? » en un toucher, libellés en voix patient ; le carnet à sept moments, « Mon carnet »
partout ; la fin d'envie à onze cases et la cigarette notée ; cinq textes médicaux atténués ; un seul rythme de respiration ;
« J'ai terminé » qui ne compte qu'après un geste ; l'intérieur des outils ; un seul style de retour « ‹ ». Passe d'ensemble :
`src/patient/passeEnsembleP18.test.ts`. **Reste ouvert** : aucun écran n'a été vu dans un navigateur (jugements au téléphone :
`docs/patient/VALIDATION.md`, bloc « P18/S8 ») ; les cinq textes atténués et la ligne « forme rapide » des substituts à relire
en clinique ; trois restes de « jeter » / « fait disparaître » hors de la planche 10 (listés dans ce bloc).

**Codé par le plan P19 (2026-12-19).** Décision : `docs/decisions/2026-12-19-app-patient-pensees-pieges.md` ; maquette
`design/maquettes/pensees-pieges.html`. Fait : l'outil « Mes pensées-pièges » (`src/patient/pensees/`), entrée `reserveApp` du
catalogue partagé (la consultation la filtre, instantané inchangé) rangée après « Mes plans “SI… ALORS…” » ; la pastille « Mes
réponses » en pleine envie. Une seule clé s'ajoute, `etp.patient.pensees`. Passe d'ensemble :
`src/patient/passeEnsembleP19.test.ts`, et le parcours joué au navigateur in-app à 375 px (Outils → l'outil → « Mes réponses » en
envie → « Tout effacer »). **Reste ouvert** : les jugements au téléphone (`docs/patient/VALIDATION.md`, bloc « P19 — Mes
pensées-pièges ») et les mots marqués `// à revalider (Thibault)` ; et **savoir si ça sert** — aucun essai ne porte sur un
module « pensée → réponse préparée » seul (`docs/evidence-tabac/2026-12-18-*`), l'app ne collecte rien.

**Codé par le plan P21 (2026-12-20).** Décision : `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md` ;
maquette : https://claude.ai/artifact/3WSjiKzbdvDDt1QmM3bQop · source `design/maquettes/pensee-sur-le-moment.html` (six
planches, toutes les recommandations retenues, sans remarque ; textes validés en G1 sans reformulation). Textes :
`docs/patient/pensees-pieges.md` § « Noter une pensée sur le moment » et `docs/patient/L3-tenir-ajouts.md` §J point 1
(amendement du 2026-12-20). Fait : dans l'outil, `noterPensee` (la seule porte d'écriture dans `etp.patient.pensees` pour
les deux entrées neuves) et `aPreparer`, la ligne « N pensée(s) à préparer » en tête du récapitulatif et l'étape `preparer`
(`src/patient/pensees/`) ; en pleine envie, l'échelle relibellée avec ses deux repères et « Noter une pensée-piège » avec sa
fenêtre (`src/patient/envie/NoterPensee.tsx`, branchée dans `situations/PatientSituations.tsx`) ; dans le carnet, le champ « Une
pensée juste avant ? » gardé sur la cigarette (`CarnetEntry.pensee`, facultatif) et copié dans l'outil
(`src/patient/carnet/`). Aucune clé ne s'ajoute et aucune n'est migrée : une cigarette sans `pensee` reste valide, la clé
`etp.patient.pensees` garde sa forme, et la valeur de l'échelle n'est toujours jamais enregistrée ; la consultation ne
change pas. Passe d'ensemble : `src/patient/passeEnsembleP21.test.ts` (une pensée suivie de l'envie ou du carnet jusqu'à sa
réponse, les deux vies séparées de la pensée de la cigarette et de celle de l'outil, la même pensée par deux entrées, la
sauvegarde, la restauration et « Tout effacer »), et le parcours joué au navigateur in-app à 360 × 640 (envie, respiration
puis « Regarder » jusqu'à sa fin automatique avec la fenêtre ouverte, cigarette notée avec pensée, l'outil et son repère,
l'échelle au début et à la fin). **Reste ouvert** : les jugements au téléphone (`docs/patient/VALIDATION.md`, bloc « P21 ») et
**savoir si ça sert** — l'app ne collecte rien.

**Codé par le plan P22 (2026-12-22).** Décision : `docs/decisions/2026-12-22-app-patient-corrections-audit.md`, prise après un
audit joué au navigateur à 360 × 640 ; maquette : https://claude.ai/artifact/J9dCAPWLdBECLVWacuW744 · source
`design/maquettes/audit-2026-12.html`. Fait : « Envie » lance la respiration sans autre geste ; Aujourd'hui montre une
seule carte « Ensuite » ; la présentation tient en trois écrans, suivie de trois bulles ; six noms changent et la barre
dit « Accueil » ; la question de profil n'est plus posée que sur Aujourd'hui ; Mon parcours a trois rubriques ; sept
textes cliniques sont corrigés ou ajoutés ; les questionnaires rendent leur résultat en mots ; dossiers et fiches citent
leurs sources. Une seule clé s'ajoute, `etp.patient.bulles` ; la consultation ne change pas. Six fiches
rédigées pendant le plan puis validées y sont entrées après lui (`docs/patient/fiches-a-relire-2026-12.md`). Passe d'ensemble :
`src/patient/passeEnsembleP22.test.ts`, et le parcours joué au navigateur in-app à 360 × 640 puis 320 px. **Reste
ouvert** : les phrases non relues et les jugements au téléphone (`docs/patient/VALIDATION.md`, bloc « P22 ») ; les
défauts relevés (`docs/backlog-revues.md`, plan P22).

**Codé par le plan P23 (2026-12-23).** Décision :
`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`, prise après une revue par six relecteurs
**simulés** (cela ne remplace pas de vrais patients) ; textes neufs : `docs/patient/textes-p23.md`. Fait, avant
la présentation à la CPTS : le plafond du patch et la découpe dite hors notice ; le 3114 partout où il est
question d'idées suicidaires et « Très mal » reformulé ; méthadone et ropinirole aux médicaments ; « Les cinq
formes », la vapoteuse à part ; les sources détaillées et « Qui est derrière l'app » ; la forme rapide et les
plans à l'envie ; le jour de l'arrêt, la cigarette notée, « J'ai repris » ; l'accueil après « Plus tard » ; les
premiers pas cochés sur l'action réelle ; « avec de l'alcool » et « autre chose » ; une **page A4 pour les
soignants**. La consultation ne change que sur la phrase du repère « 20 minutes » (« La pression artérielle et
la fréquence cardiaque baissent. »). Passe d'ensemble : `src/patient/passeEnsembleP23.test.ts`, et quatre
parcours joués au navigateur in-app à 360 × 640 et 320 px. **Reste ouvert** : trois points à confirmer et les
jugements au téléphone (`docs/patient/VALIDATION.md`, bloc « P23 ») ; les défauts relevés
(`docs/backlog-revues.md`, plan P23) ; et, **pas faits** : avis écrit sur le statut de dispositif médical,
second relecteur médical, essai sur un vrai téléphone, essai par de vrais patients. Reportés après la séance :
écran « Pour mon rendez-vous », tentatives passées, craintes, repères à 1, 3 et 6 mois, taille du texte,
résumé des dossiers, annuaire local et pilote.

## Points ouverts

- Aucune date d'arrêt n'existe dans l'app avant L3 : le carnet enregistre des cigarettes sans savoir si
  la personne a arrêté, d'où les règles du compagnon qui ne lisent que l'heure des saisies, et les
  fiches sur l'écart ou le sommeil qu'aucune règle ne déclenche.
- Relecture des textes de présentation de l'app (nom, exergue d'Aujourd'hui, introductions, manifeste
  d'installation) : jamais « traitement », jamais « supprime l'envie de fumer », jamais une promesse
  de résultat (`L2-agir.md` §I) ; relevé fait en fin de L2, c'est Thibault qui tranche.
- Adresse définitive : avant diffusion. Le nom « En chemin » est retenu ; reste la vérification INPI et
  magasins d'applications, à faire par Thibault (voir « Où elle vit »).
- **Fin du lot L4 — ce qui n'est pas dans l'app** (détail : `docs/patient/L4-apprendre.md`, « En attente »,
  et le bilan de `plans/P11/S16.md`) :
  - dans le dossier « Ce que l'arrêt répare », l'écran « Sur 100 personnes » (forme du chiffre à choisir)
    et l'écran « Et si je diminue ? » ne sont pas codés ; la question « Marc » du quiz non plus. Les deux
    phrases sur la diminution sont refusées par le contrôle de contenu commun (motif « cigarettes par
    jour ») : trois issues posées à Thibault (resserrer la règle, réécrire les phrases, ou s'en passer) ;
  - les phrases marquées « à revalider » et le texte des quiz (non relu en G1) restent à relire à
    l'écran.
- **Les deux modules sont faits** (plan P17, 2026-12-15 ; décision
  `docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md`) : « Mes motivations » en
  parcours guidé avec la carte « Mes raisons », et « Je dépasse mes craintes », tous deux premiers pas
  proposés d'office et passables, ouverts à tous depuis Outils (voir « Codé par le plan P17 »). Textes
  validés en G1 le 2026-12-15 (`docs/patient/craintes.md`, `docs/patient/motivations-guidees.md`) ; choix
  de maquette de Thibault faits (place de la carte à l'envie, trois raisons au plus en tête, cinq pas lisibles,
  rangement dans Outils). Maquette (P17/S4) : https://claude.ai/artifact/Vjq2L6EyXUX3ANqQbZs9wi · source
  `design/maquettes/motivations-craintes.html`. Reste : leurs jugements à l'écran
  (`docs/patient/VALIDATION.md`, bloc « P17 »).
- **Savoir si ça sert** (P17) : les deux modules sont une aide à la réflexion, sans preuve qu'ils aident à
  arrêter quand on les fait seul ; l'app ne collecte rien. On ne le saura que par les retours des patients
  et des collègues de la CPTS — à recueillir à la diffusion, hors de l'app.
- Comportement sur iPhone (hors-ligne, données de l'onglet Safari vs app installée, téléchargement
  de la sauvegarde) : à confirmer par l'essai sur téléphone décrit dans `plans/P2/S3.md`.
