# VALIDATION — app patient (N2 uniquement)

> Jugement humain en attente (esthétique, UX, ton, clinique) pour l'app patient. Mêmes règles que
> `VALIDATION.md` à la racine : rien de ce qu'un navigateur constate seul, et un bloc entièrement
> `[x]` se supprime.

## P23 — corrections avant la présentation à la CPTS (2026-12-23)

Décision : `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`. Les textes validés en G1 (`docs/patient/textes-p23.md`) ne sont pas repris. La passe d'ensemble (S12) a joué les quatre parcours au navigateur à 360 × 640, les boutons côte à côte à 320 px, les écrans neufs en sombre : il reste ce qu'un navigateur ne tranche pas.

À juger **au téléphone**, en navigation privée.

### 1. À confirmer (trois points laissés ouverts à la relecture des textes)

- [ ] **Le libellé « Relecture »** (à la place de « Relue par », qui aurait affirmé une relecture qui n'a pas eu lieu) suivi de « Comité de relecture à créer au sein de la CPTS » — « À propos » et bas de la page soignants.
- [ ] **La phrase du dessin** : sous le patch à régler, « Ce dessin illustre la méthode : il ne limite pas le nombre de patchs qu'un soignant peut prescrire. » ; sur la page soignants, qui n'a pas de dessin, « Ce plafond ne vaut que pour l'app : il ne limite pas le nombre de patchs qu'un soignant peut prescrire. » Les deux tournures conviennent-elles ?
- [ ] **« Contact : Sera renseigné au déploiement »** s'affiche tel quel (« À propos » et page soignants) : le montrer à la CPTS ainsi, ou retirer la ligne tant qu'il n'y a pas de contact ?

### 2. Jugements au téléphone

Patch et « Les limites » :
- [ ] **Les trois phrases autour du patch** (au plafond : « C'est le maximum à régler seul… », puis « Ce dessin illustre… », puis « En cas de doute, voyez votre soignant. ») : se lisent-elles bien ensemble, ou se répètent-elles ?
- [ ] **Clinique — « impression de malaise, tête qui tourne »** (signe d'excès, « Observer ») se distingue-t-il assez de « malaise » (appelez le 15, « Les limites ») ?
- [ ] **Clinique — le geste de la vapoteuse** n'a plus d'écran depuis qu'elle est sortie de la liste des formes (tirer lentement, bouffées longues et espacées ; vapoter dès les premiers signes ; réduire le dosage plus tard ; matériel aux normes UE/AFNOR) : le remettre dans le dossier, ou s'en passer ?

« Qui est derrière l'app » et « Sources » :
- [ ] **Les quatre mentions suffisent-elles** pour présenter l'app à la CPTS ?
- [ ] **La page « Sources »** (« À propos » → « Sources ») : lisible repliée, ou trop longue ?

Premier lancement et « Plus tard » :
- [ ] **« Plus tard » contouré**, au dernier écran de la présentation : pousse-t-il à ne pas répondre ?

Mes motivations :
- [ ] **La carte vide** (« Passer » partout, sans rien noter) : que vaut « Une seule raison suffit. » pour qui n'en a écrit aucune, et « Repasser par les trois temps » pour qui n'est pas passé ?

« Envie » :
- [ ] **La phrase sur la forme rapide** en tête de l'exercice, avec « Voir le geste » et les plans : aide-t-elle, ou retarde-t-elle l'exercice ?

Jour de l'arrêt, cigarette notée, reprise :
- [ ] **« C'est parti. Une journée à la fois, et une envie à la fois. »** sonne-t-il juste ce jour-là ?
- [ ] **La version courte à la troisième cigarette du jour** (« C'est noté. Vous pouvez encore choisir ce que vous faites de la prochaine envie. ») : le ton reste-t-il juste ?
- [ ] **« En cours » à la place d'« Atteint »** (Mon parcours, après une cigarette notée) se lit-il comme une perte ? Le message dit « vos repères restent » pendant que les premiers repères changent : les deux se lisent-ils ensemble ?
- [ ] **La question « Où en êtes-vous ? »** (trois jours de cigarettes sur sept) arrive-t-elle trop tôt, trop tard ?
- [ ] **Le lien gris « J'ai repris »** sous « Changer d'objectif » : trop visible pour qui tient ?

Page des soignants :
- [ ] **Imprimer `/soignants.html`** (pas fait : aucune imprimante en session) : une seule feuille A4, lisible, et le QR code reconnu par un téléphone ?

### 3. Ce qui reste dû et n'est pas fait (décision, point 31)

À annoncer en séance comme « à faire », jamais comme fait : avis écrit sur le statut de dispositif médical · second relecteur médical · essai sur un vrai téléphone (iPhone, hors ligne), à faire **avant de remettre la version de test aux collègues** · essai par de vrais patients.

## P22 — corrections de l'audit (2026-12-22)

Décision : `docs/decisions/2026-12-22-app-patient-corrections-audit.md`. Les textes validés en G1 ce jour-là (points 9 à 16 et les nouveaux noms) ne sont pas repris. Passe d'ensemble de S9 jouée au navigateur à 360 × 640, les écrans à boutons côte à côte aussi à 320 px : il reste ce qu'un navigateur ne tranche pas.

À juger **au téléphone, à 360 × 640**, en navigation privée (qui a déjà ouvert l'app ne voit ni la présentation ni les bulles).

### 1. Textes à relire (aucune relecture)

Chaque phrase est citée mot pour mot, avec son écran.

- [ ] **Les trois bulles**, à la première arrivée, avec leur bouton « Compris » :
  - Aujourd'hui : « Au centre de la barre, « Envie » lance tout de suite un exercice. »
  - Comprendre : « Les substituts, des situations courantes et de courts dossiers pour comprendre ce qui se passe. »
  - Mon parcours : « Votre objectif, votre carnet, et le chemin déjà fait. Pour tout effacer : la roue, puis « Mes données ». »
- [ ] **Aujourd'hui, une fois le point du jour répondu** : « Le point du jour : c'est noté. » (« C'est noté. » seul, sous « Noter une cigarette », se lisait comme une cigarette notée).
- [ ] **Clinique — sous la question du délai** (CDS-12, et « Une question pour mieux vous connaître ») : « Ce délai est le repère le plus parlant de la dépendance physique. » Juste ? Et lisible avant de répondre sans influencer la réponse ?
- [ ] **Sous le curseur 0–100** : « 0 : pas du tout » et « 100 : extrêmement » aux deux bouts (le nouveau libellé ne disait plus ce qu'ils valent) ; « Déplacez le curseur pour répondre » tant que rien n'est posé, puis « Votre réponse : » suivi du chiffre ; dit au seul lecteur d'écran : « pas encore de réponse ».
- [ ] **Clinique — titre « Ce qui pèse le plus pour vous »** (résultat du CDS-12 et « Mon profil »), une phrase par question, trois au plus à l'écran :
  - 0–100 : « Votre dépendance à la cigarette, telle que vous la ressentez »
  - cigarettes par jour : « Le nombre de cigarettes fumées dans une journée »
  - délai : « La première cigarette, peu de temps après le réveil »
  - arrêter serait… : « L'idée d'arrêter pour de bon, qui vous paraît difficile »
  - besoin irrésistible : « Le besoin de fumer après quelques heures sans cigarette »
  - stressé(e) : « Le stress à l'idée de manquer de cigarettes »
  - avant de sortir : « Vous assurer d'avoir des cigarettes sur vous avant de sortir »
  - prisonnier(ère) : « Le sentiment d'être prisonnier(ère) des cigarettes »
  - je fume trop : « Le sentiment de trop fumer »
  - tout laisser tomber : « Tout laisser tomber, parfois, pour aller chercher des cigarettes »
  - tout le temps : « Le sentiment de fumer tout le temps »
  - malgré les risques : « Fumer malgré les risques pour votre santé »
- [ ] **Clinique — titre « Ce que la cigarette vous apporte surtout »** (résultat du Horn et « Mon profil »), une phrase par dimension, deux au plus à l'écran :
  - stimulation : « Un coup de fouet, pour rester éveillé(e) ou retrouver votre entrain »
  - plaisir du geste : « Le plaisir du geste : allumer une cigarette, la tenir, regarder la fumée »
  - relaxation : « Un moment de détente et de plaisir »
  - anxiété-soutien : « Un soutien quand vous êtes contrarié(e), mal à l'aise ou que vous avez le cafard »
  - besoin absolu : « De quoi calmer le manque, quand l'envie devient irrésistible »
  - habitude acquise : « Une habitude, presque sans y penser »
- [ ] **Les phrases autour des résultats** :
  - CDS-12 : « Ce n'est pas une note : c'est ce qui ressort de vos réponses. »
  - Horn : « Ce n'est pas une prédiction : ces réponses servent seulement à repérer des situations à explorer. »
  - toutes réponses égales : « Dans vos réponses, rien ne ressort plus que le reste. »
- [ ] **« Questionnaire » remplace « test »** (« Mon profil » et les écrans des questionnaires) : « Questionnaire de Horn » · « Les questionnaires, en entier » · « Passer le questionnaire » · « Repasser le questionnaire » · « Votre profil se construit à partir de vos réponses, au fil des questions. Il est encore vide : vous pouvez aussi passer un questionnaire en entier, plus bas. » · « Le questionnaire n'a pas pu être enregistré. Vérifiez que chaque question a une réponse, puis réessayez. »
- [ ] **Les sources** (fin de dossier et de fiche, puis « À propos » → « Sources ») : « D'après : » · « Sources » · « Les sources citées à la fin des dossiers et des fiches. »
- [x] **Les cinq fiches neuves** (G1) : relues et validées par Thibault le 2026-12-22, devenues six (alcool et cannabis séparés). Texte validé : `docs/patient/fiches-a-relire-2026-12.md`. Codées le 2026-12-22.
- [ ] **Les six fiches à l'écran** (« Comprendre » → « Situations courantes », en fin de liste) : un seul paragraphe de cinq ou six phrases, se lit-il bien ? Leurs images sont validées sur planche (2026-12-23) : au téléphone, les vignettes se reconnaissent-elles dans la liste, et les patchs de plus en plus petits se lisent-ils bien « baisser peu à peu », pas « découper son patch » ?

### 2. Jugements au téléphone

Présentation :
- [ ] **La bienvenue** porte l'accueil et la vie privée : est-ce trop de texte pour un premier écran ?
- [ ] **Clinique — le 15 et le 112** : ils étaient dans la même phrase que le 3114, ils sortent avec elle de l'écran « Où trouver de l'aide » (ils restent sur Mon parcours). Voulu, ou garder « En cas de danger immédiat : le 15 ou le 112. » ?

Aujourd'hui et les bulles :
- [ ] **Trois bulles, est-ce trop ?**
- [ ] **Une seule carte « Ensuite » suffit-elle**, ou cache-t-on trop derrière « Voir le reste » ?
- [ ] **Avec « Mon prochain pas » au-dessus, « Ensuite » n'est pas visible à l'arrivée** : il faut faire défiler (la carte du pas est haute). Avec une carte plus courte, une victoire par exemple, elle se voit. Est-ce gênant ?
- [ ] **Le point du jour prend presque tout l'écran** une fois montré avec ses deux questions. Trop ?

« Envie » (toucher « Envie » ; puis Outils → « Tous les outils » → Respirer, pour comparer) :
- [ ] **Le départ immédiat** laisse-t-il le temps de comprendre quoi faire ?
- [ ] **« J'ai terminé » avant la fin des deux minutes, sans avoir rien touché dans l'exercice** : la suite de l'envie s'affiche, mais Respirer n'est pas compté dans Mon parcours. Avant, toucher « Démarrer l'exercice » suffisait à le compter ; les 4D ont déjà ce comportement. Faut-il compter Respirer dès qu'il est lancé par « Envie » ?

Questionnaires (Mon parcours → la roue → « Mon profil ») :
- [ ] **Le curseur sans valeur** (rond en pointillés au milieu) : se comprend-il ? Qui veut répondre 50 doit bouger le curseur puis revenir au milieu.
- [ ] **Le titre « CDS-12 »** reste à l'écran, alors que sa première question n'est plus celle du questionnaire validé : le garder, ou un nom en mots ?

Sources et textes cliniques :
- [ ] **La ligne « D'après : … »**, en petit corps gris : assez discrète, et encore lisible ?
- [ ] **La liste est-elle juste ?** La table est dans `src/patient/sources/sources.ts`, chaque entrée dit de quel document elle vient.
- [ ] **Sans source, donc sans ligne** : « Les envies liées à un moment précis » et « Quand la confiance manque ». Les laisser ainsi, ou leur chercher une source ? (Aucun dossier n'est dans ce cas.)
- [ ] **Clinique — les cinq fiches « D'après : HAS, 2014 »** (réveil, fin de journée, sommeil, écart, faire le point) : la recommandation soutient leur point principal, pas chaque phrase. Acceptable ?
- [ ] **Clinique — les phrases ajoutées** sur les médicaments et le vapotage prolongé s'appuient sur ta décision du 2026-12-22, sur aucune référence des documents : à sourcer ?

Ajuster mon patch (Comprendre → « Ajuster au quotidien » → « Ajuster », cocher « L'envie de fumer persiste », puis trois hausses) :
- [ ] **Le rappel** (« Vous pouvez en parler à un soignant si vous avez besoin d'aide pour ajuster. ») s'affiche sous le patch, en texte ordinaire, juste au-dessus de « En cas de doute, voyez votre soignant. » : se remarque-t-il sans alarmer ? Les deux phrases l'une sous l'autre se répètent-elles ?
- [ ] **Clinique — la portée du compte** : il repart de zéro à chaque ouverture de l'écran, comme décidé (rien n'est enregistré). Quelqu'un qui monte d'un quart tous les trois jours, en rouvrant l'écran à chaque fois, ne verra donc pas le rappel. Acceptable ?

Noms, barre et Mon parcours :
- [ ] **« Les cinq formes » et « Ajuster au quotidien »** se comprennent-ils sans le mot « substituts » à côté ? Sous le premier, la ligne d'avant est restée : « Cinq formes, et comment utiliser chacune. » — elle répète le titre ; y mettre « substituts » réglerait les deux.
- [ ] **Le compagnon replié se remarque-t-il encore ?** Il reste visible en petit à côté du titre ; ses détails à choisir et son niveau demandent un toucher.
- [ ] **« Accueil »** dans la barre, alors que les textes et la décision parlent d'« Aujourd'hui » : naturel ?

### 3. Choix pris sans toi

- [ ] **« Elle ne fixe pas la dose »** à la bienvenue, et non « votre dose » : le contrôle des textes de l'app refuse « votre dose ».
- [ ] **La dernière case de la barre dit « Parcours »** et l'écran qu'elle ouvre « Mon parcours » (les planches 5 et 8 de la maquette se croisaient).
- [ ] **Trois bulles** (Aujourd'hui, Comprendre, Mon parcours), d'après ta remarque « peut-être d'autres bulles d'explication ? » : leur nombre et leur place ont été choisis au cadrage.
- [ ] **Respirer garde son bouton « Démarrer l'exercice » depuis Outils** ; le départ sans geste ne vaut que par « Envie ».
- [ ] **La bulle est posée sous le titre, dans la page**, pas au-dessus de la barre avec un voile et une pointe vers « Envie » comme sur la maquette : là, elle cachait la carte principale. Revers : elle ne montre pas le bouton du doigt, et pousse la suite de l'écran de 137 px tant qu'elle n'est pas fermée.
- [ ] **Une bulle non fermée reste** : quitter l'écran ou toucher « Envie » ne la ferme pas, seul « Compris » le fait.
- [ ] **« Où en êtes-vous ? » reste en dernier** à la présentation, après l'aide, et non en deuxième comme sur la maquette (planche 4) : choisir ou « Plus tard » termine la présentation, l'écran d'aide aurait été sauté.
- [ ] **Le logo de la bienvenue passe de 120 à 64 px de haut**, pour que l'écran tienne sans défiler. Trop petit ?
- [ ] **Une question de profil par jour, pas une par visite.** Avant, revenir sur Aujourd'hui en posait une autre. Revers : avec les autres écrans retirés, le profil se remplit plus lentement, sauf à faire les questionnaires en entier.
- [ ] **« Très mal » au point du jour** : la carte ne part pas, elle montre l'aide (3114, 15, 112) toute la journée ; la suite est derrière « Voir le reste ».
- [ ] **Une victoire gagnée en répondant** au point du jour ne surgit pas tout de suite : elle s'annonce à la visite suivante.
- [ ] **Le nom du rythme et sa consigne passent sous « Pause »** quand l'exercice part seul (comme sur ta maquette, planche 1-A). Laissés au-dessus, ils poussaient « Pause » derrière « J'ai terminé ». La consigne se lit donc en faisant défiler un peu.
- [ ] **« Dire ce qui se passe » suspend l'exercice** : au retour, il reprend au temps qui restait, sur une inspiration. La fenêtre « Noter une pensée-piège », elle, le laisse tourner.
- [ ] **Le départ seul vaut pendant toute l'envie** : aussi quand on revient à Respirer par « Autre chose ? », par une phrase ou par « Se détendre » des 4D.
- [ ] **Une réponse qui dit le contraire n'est jamais citée** (« Plutôt pas d'accord », « Plutôt facile »… au CDS-12 ; « Jamais » partout au Horn) : la liste peut n'avoir qu'une ligne, ou céder la place à la phrase neutre.
- [ ] **« Mon profil » rappelle le résultat en mots** sous chaque questionnaire déjà passé : utile, ou trop long ?
- [ ] **Une année par organisme** aux sources : la plus récente des pages datées citées par le texte (Tabac Info Service sort donc en « 2021 », « 2022 » ou « 2026 » selon le dossier).
- [ ] **La carte du défi s'appelle « À essayer »**, pas « Mon défi » comme sur la maquette : elle contient aussi « Mes premiers pas », et pour « Je n'y suis pas encore » il n'y a pas de défi du tout. Revers : le mot « défi » ne se voit plus sans déplier.
- [ ] **Les cases de la barre n'ont plus la même largeur** : à 13 px, « Comprendre » (79 px) ne tenait pas dans une case égale (72 px). « Envie » est donc un peu à droite du milieu (13 px à 360 px de large).
- [ ] **La coche verte et la pierre claire restent** devant les trois rubriques de Mon parcours, sans leurs mots (« Fait », « Prochain pas »), dits au seul lecteur d'écran.
- [ ] **Les deux cartes se replient** quand on quitte Mon parcours : au retour d'un outil ouvert depuis le défi, il faut la rouvrir.

## P21 — Noter une pensée-piège sur le moment, l'échelle d'envie relibellée (2026-12-20)

À juger **au téléphone, à 360 × 640**, sur des écrans que tu as choisis sur maquette (`design/maquettes/pensee-sur-le-moment.html`) : ici ne sont gardés que des jugements d'aspect, de ton et de place. Les textes sont validés en G1 (`docs/patient/pensees-pieges.md` § « Noter une pensée sur le moment »). Décision : `docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`. Ce bloc remplace aussi les trois lignes des blocs « P16 » qui demandaient de juger l'ancien libellé « Votre envie, là ? (si vous voulez) ».

- [ ] **La fenêtre en pleine envie** — en pleine respiration (ou « Regarder » qui défile), « Noter une pensée-piège » ouvre une feuille en bas, sur un voile, l'exercice encore visible au-dessus : est-elle calme et lisible, ou ressent-on une alerte, une interruption ? La consigne (« Notez la pensée qui vous pousse à fumer, telle qu'elle vient. Vous y répondrez plus tard, à tête reposée. ») suffit-elle, ou le champ seul paraît-il nu ? Le voile assombrit-il trop l'exercice qui continue derrière ?
- [ ] **La ligne « Pensée notée dans « Mes pensées-pièges ». »** — elle prend la place du bouton après « Garder » : en vert avec une coche, elle passe sur deux lignes à 360 px (coupée après « pensées- »). Se lit-elle comme un accusé calme ? La coupure gêne-t-elle ? Revoir le bouton quand on change d'exercice par une pastille (la ligne est attachée à l'exercice) : logique, ou déroutant ?
- [ ] **La longueur du formulaire « Noter une cigarette »** — le champ de la pensée vient en dernier, après les sept moments, « Contexte » et « Ressenti » : à 360 × 640 il faut faire défiler pour l'atteindre. Le trouve-t-on, ou un champ facultatif en bas de page passe-t-il inaperçu ? La ligne d'aide (« Elle sera aussi ajoutée à « Mes pensées-pièges », pour y préparer une réponse. ») se comprend-elle sans avoir ouvert l'outil ?
- [ ] **« Pensée — » dans le carnet** — la ligne sous « Contexte », « Ressenti » et « C'était plutôt » : se lit-elle bien sur la cigarette, à relire avec le soignant ?
- [ ] **Le repère dans l'outil** — « 2 pensées à préparer › » en tête de « Mes pensées-pièges », sur fond doux, avec son chevron : se remarque-t-il sans pousser ? Il ne se voit que sur le récapitulatif, qui s'ouvre d'office seulement quand une pensée a déjà une réponse : tant que rien n'a de réponse, l'outil s'ouvre sur le choix, où les pensées notées sont déjà cochées sous « Et », sans repère. Cela suffit-il, ou faut-il le montrer aussi sur le choix ? Il compte toutes les pensées choisies sans réponse, y compris celles cochées dans la liste (l'app ne sait pas d'où vient une pensée) : acceptable ?
- [ ] **Les repères de l'échelle** — « aucune » sous le 0 et « très forte » sous le 10, la question sur deux lignes avec « (facultatif) » plus doux, au début de l'envie comme sous « Et maintenant ? » : se lit-elle d'un coup d'œil, sans suggérer qu'il y aurait un bon score ? Aucune couleur sur l'échelle, comme voulu.
- [ ] **Le clavier du téléphone** — la feuille se pose au-dessus du clavier (hauteur visible du téléphone) : sur un vrai téléphone, le champ et « Garder » restent-ils visibles quand le clavier s'ouvre ? (Seule une fenêtre rétrécie l'a simulé.)

Choix pris sans toi (aspect, l'option la plus sobre, aux bilans de `plans/P21/S2.md` ; S1 et S3 n'en ont consigné aucun) :

- [ ] **Pas de « ✕ » en tête de la feuille** (la maquette en dessinait un) : « Fermer » et Échap suffisent, un mot par effet. Faut-il le rendre ?
- [ ] **Toucher le voile ne ferme pas la fenêtre** : un brouillon ne se perd pas d'un geste maladroit en pleine envie. Attendu, ou on cherche à la fermer en touchant à côté ?
- [ ] **Changer d'exercice par une pastille efface la ligne** : revenu au premier exercice par une autre pastille, le bouton est de retour (« jusqu'à la fin de l'exercice », comme décidé). Bon compromis ?
- [ ] **La ligne en vert (`confort-strong`)** avec la coche à gauche : la bonne couleur pour un accusé, ou trop « réussite » ?

## P20 — Les illustrations validées, dans l'app (2026-12-19)

À juger **au téléphone**, en largeur 360 à 375 px. Les 94 images validées le 2026-12-19 sont dans l'app (décision : `docs/decisions/2026-12-19-app-patient-integration-illustrations.md`) ; la consultation n'a pas changé. Chemins : Outils (cartes des situations), Comprendre › Mes substituts (fiche de chaque forme), Bien utiliser mes substituts, Les fiches, les sept dossiers, et la présentation du premier lancement.

**Clinique — relecture des images**

- [ ] **Anatomie** — `reb-d1` (buste, cœur, vaisseaux et poumons en transparence douce ; sert aussi `reb-d3`) et `nef-b1` (nicotine vers le cerveau, fumée vers poumons et cœur) : justes pour un tabacologue ? Si une image est refusée, son dessin vectoriel revient depuis l'historique git (avant le commit `refactor(patient): dessins de dossiers remplacés par une image retirés du code`).
- [ ] **Les images de « Bien utiliser mes substituts » ne suggèrent-elles aucune dose ?** Le test qui gardait les anciens dessins (pas de patchs alignés évoquant une posologie) a été retiré avec eux : seule cette relecture le remplace.

**Carrousel des substituts**

- [ ] **Le carrousel aide-t-il à comprendre le geste ?** Une image et une légende par étape, cinq formes ; à faire défiler au doigt.
- [ ] **Les légendes sont-elles justes et lisibles ?** Mot pour mot celles de la décision ; aucune ne contredit `substituts.ts`. Écart pris sans toi : pas de gestion propre des flèches du clavier (le test de la passe d'ensemble P18 l'interdit dans `src/patient/`) ; la piste défile aux flèches par le navigateur.

**Netteté et harmonie**

- [ ] **Netteté des images** : pictos des 18 outils (64 px) et des 6 produits (72 px), vignettes des fiches (44 px), scènes des fiches et du protocole, bandeaux de présentation, écrans de dossier : nets sur ton téléphone ? Harmonieux d'une carte à l'autre ?
- [ ] **Hauteur des écrans de dossier** — mesure : à 335 px de large, une image faisait 224 px de haut, un dessin vectoriel 205 px, et `reb-d4` (bandeau de trois images, 768 × 257) 112 px, soit un saut de 50 % entre deux écrans du dossier « Ce que l'arrêt répare ». Choix pris sans toi, comme le plan le prévoyait : tous les écrans de dossier ont la même hauteur (cadre 3:2, 224 px), l'image ou le dessin y est contenu sans déformation. Conséquences à juger : environ 9 px de marge au-dessus et au-dessous des dessins vectoriels ; `reb-d4` posé au milieu d'un cadre plus haut que lui (56 px de crème de part et d'autre). Les cinq dessins non retouchés (`psd-a2`, `psd-a4`, `reb-d5`, `pdp-p2`, `alt-m2`) restent sur un cadre blanc, les images et les 13 schémas retouchés sur du crème : l'écart se voit-il d'un écran à l'autre ?
- [ ] **« 39 89 »** — posé en HTML sur l'écran vierge du téléphone (`fpr-f7`, `pdp-p8`, `alt-m7`), à 8 % de la largeur de l'image, en gras, encre sombre : lisible à bout de bras, bien centré sur l'écran ?

**Textes de remplacement des images de dossier (`alt`)**

- [ ] **Six textes ajustés** — repris de l'ancien dessin, sauf pour les six écrans servis par l'image d'un autre, où le texte décrit maintenant ce que l'image montre : `alt-m5` (chemin à rampes, sans la vague), `fpr-f0` (escalier sans porte), `alt-m4` (flacon sur une étagère haute, cadenas ; sans feuille ni croix verte), `pdp-p8` et `alt-m7` (téléphone et main tendue, sans cabinet ni ordonnance), `reb-d3` (silhouette, cœur et poumons en transparence, sans voile de gris).
- [ ] **Alt qui décrit un mouvement que l'image fixe ne montre pas** — pour les 26 autres, repris mot pour mot : certains décrivent une animation (`reb-d1` : « se voilent de gris l'un après l'autre ; puis la couleur revient », `nef-b1` : « une cigarette se dédouble », `psd-a3` : « l'aiguille descend ») alors que l'image est fixe. Décision prise, comme décidé ; à reprendre si ce décalage gêne.

**Les 13 schémas animés retouchés au trait d'encre**

À regarder bouger, un par un : `psd-a5`, `psd-a6` (Pourquoi c'est si dur), `nef-b2`, `nef-b5`, `nef-b6`, `nef-b7` (Nicotine et fumée), `fpr-f1`, `fpr-f2`, `fpr-f6` (Un écart, et après ?), `pdp-p1`, `pdp-p5` (Et le poids ?), `vap-v2`, `vap-v5` (La vapoteuse). Dessins adoptés : `design/maquettes/schemas-vecteurs/` ; l'image fixe de chacun reproduit `build.py`. Personne ne les a encore vus jouer.

- [ ] **Le mouvement garde-t-il son sens avec le nouveau dessin ?** Chaque mouvement d'avant est reposé sur l'objet équivalent du dessin retouché.
- [ ] **Choix pris sans toi, là où le dessin retouché n'a pas le même nombre d'objets** :
  - `nef-b6` : la cigarette a cinq creux au lieu de quatre ; la cinquième flamme s'allume au même pas que les autres, à mesure que le tracé se dessine.
  - `fpr-f2` : cinq pas au lieu de quatre ; ils paraissent du bas vers le haut, les deux du haut, côte à côte, ensemble.
  - `fpr-f6` : quatre galets dans le sac ; trois arrivent chacun du bout de son sentier, le quatrième y est déjà.
  - `nef-b7` : les trois traits verts arrivent avec la pastille ; `psd-a5` : avec le verre d'eau.
  - `pdp-p5` : le carnet de régime, absent de l'image fixe, est redessiné au trait pour le temps où il pèse sur le plateau.
  - `vap-v5` : la flamme est dessinée à sa petite taille finale ; elle grandit puis revient à elle (mêmes proportions qu'avant).
  - `nef-b6` (test) : 7 flammes au lieu de 6 dans la règle « plus rares sous le patch, jamais absentes ».

## P19 — Mes pensées-pièges (S1 à S3, 2026-12-19)

À juger **au téléphone, à 360 × 640**, sur des écrans que tu as choisis sur maquette (`design/maquettes/pensees-pieges.html`) : ici ne sont gardés que des jugements de lecture, de ton et de place. Décision : `docs/decisions/2026-12-19-app-patient-pensees-pieges.md` ; textes validés en G1 : `docs/patient/pensees-pieges.md`.

- [ ] **La longueur de la liste** — neuf pensées en quatre groupes sur un seul écran, sans limite de cases (seule l'introduction dit « deux ou trois au plus ») : se parcourt-elle sans lasser ? Lire neuf pensées qui poussent à fumer, d'un trait, peut-il faire monter l'envie (le doc d'autorité s'en méfie) — la liste devrait-elle se replier par groupe ?
- [ ] **Le ton des réponses lues seul** — une carte « Quand je me dis : … je peux me répondre : … » se comprend-elle sans avoir fait l'outil, sans le soignant ? Les réponses proposées sonnent-elles comme de la défusion (« je remarque la pensée »), jamais comme une contestation ou une leçon ? Une réponse qui contient déjà des guillemets (« Je connais la pensée « juste une ». … ») s'affiche entre d'autres guillemets sur la carte : lisible, ou à alléger ?
- [ ] **« Mes réponses » en pleine envie** — l'échelle de l'envie et « J'ai terminé » restent visibles au-dessus et au-dessous des cartes (patron de « Mes raisons »), alors que la planche 3 de la maquette les montrait sans : léger écart pris sans toi. Se lit-elle bien à cet endroit, ou encombre-t-elle ? Quand « Mes raisons » est l'exercice en cours, « Mes réponses » passe en tête des pastilles (« Autre chose ? ») : bon ordre ? En favori, la pastille « Mes réponses » porte l'étoile de l'outil : gênant ?
- [ ] **La place de l'outil sur les écrans de phrase** — « Mes pensées-pièges » est transverse et voisin de « Mes plans SI… ALORS… » : sur chacun des écrans de phrase et dans « Pour la prochaine fois », est-il à sa place, ou trop présent / trop caché ? Sa carte n'a ni image ni niveau de preuve : manque-t-elle ?
- [ ] **Mots nouveaux à revalider** (`// à revalider (Thibault)`) — dans `src/patient/pensees/textes.ts` : « Suivant », « Pensée 2 sur 2 », « Ajouter une pensée », « Et » (le titre du groupe où l'on écrit la sienne), « Retour », et l'état vide de « Mes réponses » (« Aucune réponse n'est encore gardée. Vous pouvez en préparer depuis Outils, dans « Mes pensées-pièges ». ») ; dans `src/content/tabac/outils.ts`, le principe, la proposition et la consigne de la fiche de l'outil (reprises de l'introduction du doc, que le doc ne donne pas pour ces champs) ; dans « Mes données », « Tout effacer » dit maintenant « pensées-pièges » (`src/patient/espaces/MesDonnees.tsx`).
- [ ] **Les deux gestes de la réponse** — « Modifier » et « Ajouter une pensée » font la même action dans le code (`choisir`) : faut-il les distinguer, ou n'en garder qu'un ? Et choisir une réponse proposée vide le champ libre, si bien que taper ensuite remplace la proposition : cohérent avec « une seule réponse », ou à revoir ? (`src/patient/pensees/MesPenseesPieges.tsx`, `src/patient/pensees/ecrans.tsx`)

## P18/S8 — les corrections de la revue, jugements à rendre (2026-12-18)

À juger **au téléphone, à 360 × 640** : aucune session de P18 n'a vu un écran dans un navigateur (le serveur de prévisualisation sert le dépôt principal, pas la copie de travail de la session) ; le parcours de premier lancement a été **joué en rendu de test** (`src/patient/passeEnsembleP18.test.ts` : présentation, objectif, Aujourd'hui, Envie, phrase, outil, « J'ai terminé », Mon parcours, pour « Je n'y suis pas encore » et « Je prépare »), mais **ni vu ni mesuré**. Ce que seul un navigateur constate — débordement à 360 px, hauteur des jeux avec leur consigne, chevauchement de la barre du bas, erreurs de console, rendu en sombre — reste à constater (`/verif-visuelle`) et n'est pas listé ici. Maquette : `design/maquettes/corrections-revue.html` ; décision : `docs/decisions/2026-12-18-app-patient-corrections-revue.md`. Les blocs « P18/S1 » et « P18/S2 » ci-dessous gardent leurs jugements.

**Clinique — relecture des cinq textes atténués (S4) et d'une ligne nouvelle (S6)**, à relire avec le regard d'un tabacologue ; le principe est « dire moins, jamais autre chose », aucun chiffre nouveau :

- [ ] **Substituts** — le texte de l'outil (`outil-substituts`) dit moins qu'avant : dit-il encore assez pour qu'on s'en serve, sans promesse ? **Resté tel quel, hors de la planche 10** : sa proposition dit encore « fait disparaître les signes de manque » (`src/content/tabac/outils.ts`) — à trancher.
- [ ] **« Mes plans SI… ALORS… »** — le texte et l'étiquette « Recommandé par les experts en tabacologie » : l'étiquette est-elle juste pour ce qu'on dit désormais ?
- [ ] **Respirer** — la consigne « Inspirez et expirez lentement, 5 secondes chacun, quelques minutes. », sans « Autre rythme » ; le 4-7-8 a quitté l'app (la consultation garde son sélecteur à deux rythmes).
- [ ] **Plan de secours** — « Je me débarrasse de ce qui reste (paquet, briquet). » (la fiche et l'outil disent maintenant la même chose, correctif de S8). **Resté tel quel** : la consigne de la fiche (`outil-faux-pas.consigneFiche`) dit encore « je jette le paquet », hors planche 10 ; de même `src/features/tabac/idees-recues/data.ts` (consultation) — à trancher.
- [ ] **4D** — la courbe sans repère de temps, le minuteur qui compte le temps passé, la fin « quand on veut » : dit-on assez, trop peu ?
- [ ] **Substituts, la ligne de pleine envie** — « Si un professionnel vous a conseillé une forme rapide (gomme, pastille, spray), c'est le moment de la prendre. » : **texte médical nouveau**, validé par Thibault sur la maquette (planche 9), pas relu en G1 ; juste dans la bouche d'une app ?

**Remarque « un seul style d'outil de respiration »** (planche 11) — lue comme **un seul rythme** (5 s / 5 s). Si elle visait autre chose (un seul dessin, un seul écran), le dire. **À lister, pas corrigé** : la bulle d'info de Respirer finit toujours par « Choisissez le rythme qui vous convient. » (`src/patient/respirer/textes.ts`, autorité `docs/patient/L3-respirer.md`, verrouillée par un test) — elle laisse croire à un choix qui n'existe plus dans l'app.

**Ton et lisibilité**

- [ ] **« Rien ne presse ici »** et les libellés en voix patient des situations (« Je m'ennuie · J'ai le moral en baisse », « Le café · Après manger · La pause… », « L'envie est très forte · Je suis irritable… ») : le ton est-il juste ? Les libellés se comprennent-ils sans l'ancien nom ?
- [ ] **« Mon prochain pas »** (S2) — un seul pas, son rang, « Voir tous mes premiers pas » : se lit-il d'un coup d'œil ? **Mon parcours au premier jour** : assez rempli, ou trop vide ?
- [ ] **S3 — « Qu'est-ce qui se passe ? » en un toucher** : le groupe de pastilles « Préciser ce qui se passe » et « Tout » (par défaut) se comprennent-ils ? « Si j'ai un écart » en entrée directe, sous-titre « Le plan de secours. » ; « Changer un détail, maintenant » dit-il bien le geste ? « Revenir à mon exercice », bouton discret pendant une envie : se trouve-t-il, et la barre du bas cachée gêne-t-elle ?
- [ ] **S4 — le cadre des outils** : « Terminer l'exercice » (Respirer, 4D), « Jouer » / « Regarder » proposés par Détourner, la courbe statique, la consigne de Respirer, la ligne « passées » du minuteur : tout se lit-il ? « J'ai terminé » ne compte l'outil qu'après un geste — un geste « trop discret » (lecture seule) laisse-t-il l'outil non compté sans que la personne comprenne ?
- [ ] **S5 — après une cigarette** : « Noter cette cigarette dans mon carnet » et, pour « J'ai arrêté », « Mon plan de secours › » sont-ils proposés avec assez de douceur (pas de reproche) ? **L'insistance des propositions après un écart** : le carnet dit « Le plus souvent cette semaine : … » et propose l'outil qui va avec — trop insistant, ou juste ? Les **sept pastilles « C'était plutôt… »** se lisent-elles à 360 px, et **la vitesse du formulaire du carnet** (heure, moment, texte) est-elle assez rapide en pleine envie ?
- [ ] **S6 — Bouger guidé assis** (5 × 10 s serrer, 10 s relâcher) : **le rythme** convient-il ? **La présentation de l'exercice** (principe affiché une fois) est-elle claire ? **Les jeux** avec leur ligne de consigne tiennent-ils dans la hauteur à 360 × 640 (à mesurer) ? **Les moments du SI** (« je prends mon café », « je viens de manger », « c'est la pause »…) couvrent-ils les cas, et la phrase d'explication au-dessus du formulaire se lit-elle ? **La tirelire** pour « J'ai arrêté » (« Depuis le 2 décembre : environ 96 € de côté ») : la formule « environ » rassure-t-elle, et pour qui diminue « si vous arrêtiez » se comprend-il ?
- [ ] **S7 — Mes motivations, Je dépasse mes craintes** : « Suivant » n'est plus caché par la barre du bas ; l'introduction des craintes fondue dans le premier écran : lit-on encore ce qu'est le module ?
- [ ] **Mots nouveaux à revalider** — les nouveaux textes de P18 marqués `// à revalider (Thibault)`, dont les listes sont dans les bilans de `plans/P18/S1.md` à `S7.md` : à repasser une fois les écrans vus.

## P18/S2 — Aujourd'hui un pas à la fois, Mon parcours aux titres exacts (2026-12-18)

À juger au téléphone (S8 rassemble). Maquette : `design/maquettes/corrections-revue.html`, planches 3 et 4.

- [ ] **Aujourd'hui, « je prépare » avec une date** — le compte à rebours en tête, puis « Mon prochain pas » (un seul pas, « 2 sur 5 », « Voir tous mes premiers pas », « Ne plus afficher ici ») : l'écran dit-il bien « où j'en suis, et quoi faire ensuite » ? La coche des pas faits, dans la liste dépliée, se lit-elle ?
- [ ] **Mon parcours au premier jour** — « Fait », « Prochain pas », « À essayer », « Ce que j'ai fait » avec la phrase d'attente, ni niveau ni compagnon : paraît-il trop vide (revers dit sur la planche 4) ?
- [ ] **« J'ai tenu face à une envie, sans l'app ›»** en simple lien sous la phrase d'attente (un bouton discret, comme avant, une fois une victoire obtenue) : assez visible ?

## P18/S1 — « Je n'y suis pas encore », présentation, 3114 (2026-12-18)

À juger au téléphone (S8 rassemble). Décision : `docs/decisions/2026-12-18-app-patient-corrections-revue.md` ; textes : `docs/patient/premier-lancement.md` §A et §B4.

- [ ] **Le ton du repère** — « Je n'y suis pas encore » / « Prenez le temps qu'il faut. Rien ne presse ici. » / « Changer de réponse › », sur Aujourd'hui et dans Mon parcours (à la place du compte à rebours) : rassurant, ou trop vague ? « Rien ne presse ici » peut-il se lire comme « l'app ne sert à rien tant que je n'ai pas décidé » ?
- [ ] **La carte des quatorze jours** — « Où en êtes-vous aujourd'hui ? » sous la carte du moment, les quatre réponses, sans « Plus tard » (elle ne revient que dans quatorze jours de toute façon) : discrète comme voulu, ou ressentie comme une relance (revers dit sur la planche 2) ?
- [ ] **Choix sobres pris sans arrêt** (à confirmer) : après « Je n'y suis pas encore », **aucune phrase de renvoi** vers un professionnel ; **aucune phrase de passage** (« C'est noté. … ») vers ou depuis elle ; **aucun repère à épingler** (« Choisir mes repères » absent) ; dans « Mes motivations », la question du premier temps reste « Pourquoi fumer moins ou arrêter, pour vous ? » (celle de « je prépare » et « je diminue ») — juste pour qui n'a rien décidé ?
- [ ] **« Plus tard » en lien discret** — sur la carte d'Aujourd'hui (à la présentation, P23 l'a contouré) : se trouve-t-il encore ?

## P17 — Mes motivations et Je dépasse mes craintes (S5 à S8, 2026-12-15)

À juger **au téléphone, à 360 × 640** : aucune session n'a eu de navigateur, rien n'a été vu à l'écran. Ce bloc ne garde que des jugements (ton, lisibilité, UX) ; ce qu'un navigateur constate seul (débordement à 360 px, erreurs de console, rendu en sombre) est au backlog, `docs/backlog-revues.md`, plan P17. Choix de maquette appliqués : `docs/decisions/2026-12-15-app-patient-motivations-guidees-et-craintes.md` (« Choix de maquette ») ; détail : bilans de `plans/P17/S5.md` à `S8.md`.

- [ ] **Pour bien commencer, à quatre et cinq pas** — la carte d'Aujourd'hui et sa ligne dans Mon parcours, avec « Écrire mes raisons » (4e) et « Répondre à ce qui m'inquiète » (5e, « je prépare » et « je diminue ») : la carte reste-t-elle lisible avec cinq pas, « Quelques premiers pas… » sonne-t-il juste, le début paraît-il trop long (revers assumé de la décision) ?
- [ ] **« Mes raisons » à l'envie, la carte** — en favori, « Envie » l'ouvre : trois raisons en tête avec leurs mots, les autres dessous, en entier. Se lit-elle d'un coup d'œil au moment de l'envie ? Les raisons du dessous, plus petites, se lisent-elles ou encombrent-elles ? Sans raison mise en avant (temps 3 passé, ou une seule raison), toutes sont en tête à égalité : juste, ou faut-il en mettre une ? Sans raison notée : la ligne « Noter mes raisons » seule suffit-elle ?
- [ ] **« Mes raisons » à l'envie, la place** — sans favori, en tête de « Autre chose ? » après Respirer : bon endroit ? Elle figure aussi dans « Maintenant » de chaque situation : gênant ? Pas d'image sur sa carte d'outil (aucune illustration) : manque-t-elle ? « J'ai terminé » reste discret pendant qu'on relit ses raisons : se trouve-t-il ?
- [ ] **Mes outils, les deux entrées côte à côte** — « Mes motivations » et « Je dépasse mes craintes » en tête de la racine : se lisent-elles bien côte à côte (le second titre passe sur deux lignes), ou faut-il les empiler ? « Ce qu'on sait, ce qui aide. » dit-il ce que fait le module ?
- [ ] **« Mes motivations », le parcours** — explorer (le champ libre d'abord, puis les six domaines à ouvrir, les suggestions retouchables), préciser (un écran par raison), le plus important (trois au plus), puis la carte et « Modifier » : le rythme tient-il sans peser ? « Passer » à chaque temps se voit-il ? Le ton est-il celui d'une aide à la réflexion, sans promesse ni leçon ? Pour « J'ai arrêté », la question du premier temps change (§A1) : sonne-t-elle juste ?
- [ ] **« Je dépasse mes craintes »** — l'introduction, le choix (plusieurs craintes cochées, consigne au singulier « Laquelle compte le plus pour vous aujourd'hui ? » sur des cases multiples : se comprend-elle ?), « Mes craintes », une crainte ouverte, la sienne écrite. La fiche du stress est plus longue que les autres (« quand en parler » et les numéros d'aide) : trop, ou à sa place ? « Aucune de ces craintes » et « Je préfère passer » font le même geste : l'un des deux suffit-il ? Le ton de « ce qu'on sait » et « ce qui aide » rassure-t-il sans promettre ?
- [ ] **Retour d'un renvoi** — depuis une crainte, un renvoi vers un outil ou un dossier puis retour : on revient à l'introduction du module (ou à la liste de ses craintes), pas à la crainte quittée — acceptable ?
- [ ] **Mots à revalider** (`// à revalider (Thibault)`) : l'accroche (« Ce qui compte pour vous, avec vos mots, à relire au moment d'une envie. »), le principe, la proposition et la consigne de « Mes raisons » (`src/content/tabac/outils.ts`) ; « Ce qu'on sait, ce qui aide. » sous « Je dépasse mes craintes » ; « Retour », « Ajouter » et deux noms de champ lus par le lecteur d'écran (`src/patient/motivations/textes.ts`) ; « Continuer », « Mes craintes », « Choisir d'autres craintes », le texte de la liste vide et « Retirer cette crainte » (`src/patient/craintes/textes.ts`) ; dans « Mes données », « Tout effacer » dit maintenant « craintes ».

## P16 — la refonte de l'enveloppe, vue d'ensemble (passe S9, 2026-12-15)

À juger **au téléphone, à 360 × 640** : aucune session du plan n'a eu de navigateur, rien n'a été vu à l'écran. Ce bloc garde ce que les quatre arrêts n'ont pas tranché (les jugements des sessions S2, S4, S5 et S6 n'avaient pas été reportés ici), puis les mots à revalider, puis ce qui ne se juge que sur l'appareil. Les blocs « P16/S1 », « P16/S7 » et « P16/S8 » ci-dessous gardent les leurs. Décision : `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`.

- [ ] **L'outil en plein écran** — « J'ai terminé » en pastille discrète : se trouve-t-elle sans gêner ? Un outil où l'on écrit (« Mes plans SI… ALORS… ») en plein écran, champ et pastille ensemble : se saisit-il au pouce ? Les onze outils sans fin définie gardent la pastille discrète jusqu'au bout : acceptable, ou faut-il le bouton plein d'emblée pour eux ?
- [ ] **« Regarder » en plein écran** — la scène garde sa limite de hauteur d'avant (`max-height: calc(100dvh - 260px)`, `regarder.module.css`) : elle ne remplit pas encore les 640 px de la maquette. Assez grande, ou à agrandir ?
- [ ] **Outils, la racine** — « Qu'est-ce qui se passe ? » et les sept phrases avec leur icône : se lisent-elles d'un coup d'œil ? Déplier ses situations sur place (plutôt qu'ouvrir un écran) convient-il ? Les sept icônes disent-elles leur phrase ?
- [ ] **Une situation, « Maintenant » puis « Pour la prochaine fois »** — la phrase d'introduction d'avant a disparu (« Voici ce qui peut vous aider… ») : manque-t-elle ? Une situation où « Maintenant » est longue (« Envie irrépressible », sept outils) : la liste reste-t-elle parcourable ? Sur Stress, Respirer en tête et « Mes plans SI… ALORS… » en bas : le bon ordre ?
- [ ] **Mon parcours en chemin** — le trait, les pierres et leur respiration à 360 px ; la pierre claire (prochain pas) et les pierres vertes (fait) se comprennent-elles sans explication ? Le compagnon, figure principale de sa pierre : assez présent ? « Ce que j'ai fait » regroupe-t-il les bons blocs (premiers pas, défi, envies traversées) ? Points et niveaux repliés derrière « Niveau n · afficher mes points » : trop cachés, ou juste ?
- [ ] **Derrière la roue** — « Réglages » est-il le bon nom ? Mon profil et Mes données à un toucher de plus (derrière la roue) : gênant ? Les numéros d'aide restent en bas de Mon parcours, hors de la roue : bon endroit ?
- [ ] **Respirer, la bascule** — « Passer en 4-7-8 » / « Passer en 5 s / 5 s » : les libellés se comprennent-ils, le bouton se trouve-t-il ? Les deux bulles « i » (textes validés en G1) : se lisent-elles bien dans la page ? Respirer se rouvre-t-il sur le dernier rythme, sans surprise ?
- [ ] **Les mots nouveaux à revalider** (tous marqués `// à revalider (Thibault)` dans le code ; listés ici écran par écran) :
  - la barre : « Envie » (case centrale), « Outils » et « Parcours » (libellés courts) ;
  - Aujourd'hui : la phrase lue par le lecteur d'écran sous « Noter une cigarette » (« Ajoutez-la à votre carnet de suivi en quelques secondes. ») ;
  - Mon parcours : « Prochain pas », « Fait », « À venir » (lus au lecteur d'écran), « Ce que j'ai fait », « Il grandit avec vos pas. », « afficher mes points », « Réglages » ;
  - Outils : « Qu'est-ce qui se passe ? », « Maintenant », « Pour la prochaine fois », le mot « Retour » (il remplace « Accueil » et « Autre situation »), la phrase de « Pour vous » (« D'après vos réponses, ces outils pourraient vous aider en premier. Ce n'est pas une prédiction… ») ;
  - Respirer : les libellés de la bascule (voir plus haut) ;
  - l'envie : « Autre chose ? », « Dire ce qui se passe », « en favori » (détaillés dans le bloc « P16/S7 »).
- [ ] **Sous le pouce, la barre à cinq cases** — « Envie » au centre, ni trop gros ni noyé, atteignable d'une main ; les quatre autres cases assez larges à 360 px (détails de forme : bloc « P16/S1 »).
- [ ] **Une envie, en situation** — vécue pour de vrai (ou jouée comme telle), un toucher sur « Envie » : l'exercice qui part est-il celui qu'on veut à ce moment-là ? L'enchaînement exercice, fin d'envie, retour d'où l'on vient laisse-t-il le temps de respirer ?
- [ ] **Le sombre, réellement** — téléphone en sombre, de nuit : le brun se lit-il comme une version de nuit de l'app ? (détails : bloc « P16/S8 »).

## Mode sombre (P16/S8, 2026-12-15)

Téléphone réglé en sombre (le sombre suit le réglage du téléphone, rien d'autre), à 360 × 640. Feuille : `src/patient/sombre.css` ; contrastes calculés par `src/patient/sombre.test.ts`. N1 non joué (session en arrière-plan, copie isolée) : rien n'a été vu à l'écran.

- [ ] Écran par écran — Aujourd'hui, Comprendre (une fiche, un dossier avec dessin), Outils (sept phrases, une situation, un outil ouvert, Respirer, Regarder, Jouer), Mon parcours (chemin, compagnon sur son cartouche), Réglages, Mes données : le brun du fond (`oklch(20% 0.012 60)`) se lit-il comme la version de nuit de l'app, sans virer au gris ?
- [ ] Les boutons pleins (bleu éclairci, texte brun foncé — la maquette, planche 8) : le bouton « Envie » de la barre, les boutons principaux ; se lisent-ils comme des boutons ?
- [ ] Les cartouches clairs : compagnon, images des outils et des substituts, vignettes des dossiers, esquisses de la présentation ; les cadres blancs des fiches et des dossiers. Éblouissent-ils trop ?
- [ ] L'ambre inchangé : le « + » de « Noter une cigarette », les pastilles des signes du manque (texte ambre clair sur teinte ambre).
- [ ] Les jeux : plateaux sombres, cases vides d'« Emboîter » et cases fermées de « Relier » un cran plus claires que le plateau (en clair, un cran plus foncées) — se comprennent-elles ?
- [ ] Repasser en clair : rien n'a bougé. Ouvrir la consultation (même en sombre) : identique.
- [ ] Restes hors zone, illisibles en sombre (à trancher, voir le bilan de `plans/P16/S8.md`) : boutons du patch de « Ajuster » (substituts), coche des gestes faits de « Mon plan de secours », titre « Détendre » de « Surfer la vague ».

## L'envie en un toucher (P16/S7, 2026-12-15)

Le parcours entier, au téléphone à 360 × 640 : toucher « Envie » lance l'exercice tout de suite (premier favori parmi les sept lancés d'office, sinon Respirer) ; en haut l'échelle 0-10 facultative, en bas « Autre chose ? » ; à la fin, les mêmes questions qu'avant, puis retour à l'écran d'où l'on vient. Mots nouveaux, marqués `// à revalider (Thibault)` (`src/patient/envie/textes.ts`). N1 non joué (session en arrière-plan, sans navigateur) : rien n'a été vu à l'écran.

- [ ] « Envie » **sans favori** : Respirer part-il assez vite, sur le dernier rythme choisi (5 s / 5 s la première fois) ? Le bouton de bascule (« Passer en 4-7-8 ») et la bulle « i » se trouvent-ils sans chercher ?
- [ ] « Envie » avec un **favori lancé d'office** (ex. les 4D) : c'est lui qui part. Avec un **favori où l'on écrit** (ex. « Une semaine d'observation ») : il ne part jamais, Respirer (ou le favori lancé d'office suivant) part à sa place. Ce choix se comprend-il ?
- [ ] **L'échelle** (onze cases, 0 · 5 · 10 écrits ; son libellé a été remplacé en P21 et se juge dans le bloc « P21 ») : se laisse-t-elle ignorer ? Une case touchée de nouveau se décoche (choix de code) : utile, ou déroutant ?
- [ ] **« Autre chose ? »** : le titre et « Dire ce qui se passe › » sur une ligne, les pastilles (titres entiers) sur une ligne qui défile de côté — choix de code pour que l'exercice garde la place. Gêne-t-il l'exercice à 360 × 640 ? Faut-il des noms courts (« Les 4D ») plutôt que les titres entiers ? L'étoile des favoris se voit-elle ?
- [ ] **Respirer dans la page**, hors envie aussi : plus de fenêtre ; à la fin de la séance, « J'ai terminé » passe au plein dans le pied (Respirer n'a plus son propre bouton). Le passage se remarque-t-il ?
- [ ] « Dire ce qui se passe › » : la raison rappelée, puis les sept phrases, la barre du bas visible ; ni « Pour vous », ni favoris, ni « Mes motivations », ni question. Trop dépouillé, ou juste ?
- [ ] Les mots nouveaux : « Autre chose ? », « Dire ce qui se passe », et « en favori » (lu par le lecteur d'écran après le nom d'un exercice étoilé).

## Enveloppe refaite : barre du bas, Aujourd'hui (P16/S1, 2026-12-15)

À l'écran, au téléphone à 360 × 640 : la barre du bas (Aujourd'hui · Comprendre · **Envie** · Outils · Parcours) et l'accueil (chemin de pierres, date, une carte du moment, « Noter une cigarette », « Ensuite »). Décision : `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md`. Mots écrits hors du doc, marqués `// à revalider (Thibault)`. N1 non joué (session en arrière-plan, sans navigateur).

- [ ] La barre à 360 px : les cinq libellés lisibles, « Envie » au centre ni trop gros ni noyé ; le mot « Envie » et la boussole ; les libellés courts « Outils » et « Parcours ».
- [ ] Le chemin de pierres (trois galets et la pousse de l'icône, en haut à droite du bandeau) : formes, place, hauteur ; la date en toutes lettres au-dessus du nom de l'app.
- [ ] L'ordre de la carte du moment (objectif · pour bien commencer · suivi · choisir un compagnon · annonce · point du jour · à lire · question) : la bonne carte vient-elle en premier ?
- [ ] L'accueil tient-il sans défiler à 360 × 640, carte la plus longue comprise (« Où en êtes-vous ? », « Choisir un compagnon ») ?
- [ ] La présentation (écran 2 et `GESTE_ENVIE`, `src/patient/ouverture/textes.ts`) parle encore de « J'ai une envie de fumer » sur Aujourd'hui, qui n'y est plus : texte validé, non touché ici, à réécrire.

## Outil « Jouer » (P13, 2026-12-14)

À essayer **au téléphone, d'une main, à 360 px de large** : Mes outils → une situation → la carte « Jouer » → « Démarrer », et de même en pleine envie (« J'ai une envie de fumer »). Les quatre jeux sont disponibles ; **un jeu jugé raté se retire seul**, sans toucher aux trois autres : `disponible: false` dans son `index.ts` (`src/patient/jouer/<jeu>/`). Texte et mots validés en G1 : `docs/patient/L3-jouer.md`. Aucun geste n'a été joué sur un vrai appareil : la passe d'écran a émulé le toucher.

- [ ] **Dessin en miroir** — agréable d'une main à 360 px ? Le trait suit-il le doigt sans décrocher, et la page reste-t-elle immobile ? Rien ne ressemble-t-il à une défaite (surface sans but, « Effacer » seul) ? Envie de recommencer ? Signal des sources à garder en tête : le tracé en miroir est une tâche de laboratoire qui frustre ; ici rien à réussir, est-ce que cela se sent ?
- [ ] **Relier d'un trait** — agréable d'une main ? Le trait répond-il au doigt, repasser sur son trait pour revenir en arrière se découvre-t-il seul (aucun bouton, aucune ligne ne l'explique) ? Une grille, trop facile ou trop longue ? Une case coincée sans mot ressemble-t-elle à une défaite ? Envie de recommencer ?
- [ ] **Tuiles à pivoter** — agréable d'une main ? Une tuile bien placée ne montre rien avant la fin : trop discret, ou juste ? Le motif qui se referme (un réseau de bandes relié, pas des boucles) se comprend-il comme un but ? Rien ne ressemble-t-il à une défaite ? Envie de recommencer ?
- [ ] **Emboîter** — agréable d'une main ? Glisser une pièce du bac : la pièce flotte-t-elle au bon endroit au-dessus du doigt, sans le cacher ? Le toucher puis la case, comme repli ? La grille qui se remplit mais où une pièce (parfois d'une seule case) rentre toujours : rien ne ressemble-t-il à une défaite ? Envie de recommencer ?
- [ ] **L'écran de choix** — la liste de quatre lignes (aperçu, nom, ligne du geste), « À quoi voulez-vous jouer ? » et « Comptez environ 3 minutes. Vous pouvez arrêter quand vous voulez. » : se lisent-ils d'un coup d'œil, sans pousser à rester ?
- [ ] **La fin d'une partie** (Relier, Tuiles) — le motif achevé passe au vert, seul, avec « Une autre grille » ; aucun mot de réussite. Suffit-il, ou manque-t-il un signe que c'est fini ?
- [ ] **Le repère des trois minutes** — « Trois minutes. Vous pouvez continuer, ou terminer. », une fois, discrète, sous le jeu : se remarque-t-elle sans gêner ? Dite deux fois avec la ligne de l'écran de choix (revers accepté) : redondant ?
- [ ] **La carte « Jouer »** lue sur le téléphone — le texte (principe, « Comment faire ») ; l'absence d'étiquette de niveau de preuve ; la carte sans dessin (elle porte le titre à la place d'une image) : tient-elle à côté des autres outils ?

## P15 — « En chemin » et l'outil « Regarder » (2026-12-14)

À regarder et à écouter **sur un vrai téléphone** : l'écran d'accueil, Mes outils → une situation → « Regarder » → « Démarrer » (ou le raccourci « J'ai une envie de fumer »). Aucune session n'a vu ni entendu cet outil sur un téléphone ; rien ci-dessous n'est un verdict. Une animation jugée ratée se retire par son drapeau `disponible` (dans son `index.ts`, sous `src/patient/regarder/`), sans toucher aux autres. Textes : `docs/patient/L3-regarder.md` ; sons : `docs/patient/sons-regarder.md`.

- [ ] Icône : la pousse sur trois pierres, **sur l'écran d'accueil du téléphone** (après « Ajouter à l'écran d'accueil ») : se reconnaît-elle, le dessin tient-il dans le cercle sur Android ?
- [ ] Icône, **dans l'onglet à 20 px** (la pousse devient un point) : lisible, ou à simplifier encore ?
- [ ] Le nom « En chemin » en italique à empattements, dans l'en-tête de la présentation (22 px, graisse 600) : lisible et juste ?
- [ ] « La vague », à 360 px : agréable ? assez riche ? fluide (le bateau, la houle, l'écume) ? Les reflets du soleil sont volontairement plus calmes que sur la maquette.
- [ ] « Le ciel qui se dégage », à 360 px : agréable ? assez riche ? fluide (dix-sept nuages) ? **N'évoque-t-il pas la fumée ?** Le moulinet tourne-t-il trop vite pendant l'averse (environ deux tours par seconde) ?
- [ ] « Le lever du jour », à 360 px : agréable ? assez riche ? fluide (étoiles, lucioles, brume) ? Le ciel passe-t-il sans à-coup de la nuit au jour ?
- [ ] « Les ronds dans l'eau », à 360 px : agréable ? assez riche ? fluide ? Les anneaux se voient-ils sans trop contraster ? Le battement d'ailes de la libellule est-il gênant ?
- [ ] « Les pierres », à 360 px : agréable ? assez riche ? fluide ? Le balancement après une pose ou un toucher est-il doux ? Toucher la pile n'importe où (pas seulement sur les pierres) la balance : à garder ?
- [ ] Son « vagues » (boucle de « La vague »), **au haut-parleur d'un téléphone** : agréable ? la reprise de la boucle (environ toutes les 50 s) s'entend-elle ?
- [ ] Son « pluie » puis « oiseaux » (« Le ciel ») : agréable ? le passage de l'une aux autres se fait-il sans trou ni à-coup ? La reprise des boucles s'entend-elle ?
- [ ] Son « oiseaux » et la nappe douce (« Le lever du jour ») : agréables ? la nappe monte-t-elle avec la lumière sans gêner ? La reprise s'entend-elle ?
- [ ] Son « ruisseau » et le carillon (« Les ronds ») : agréables ? une note à chaque rond, y compris ceux qui naissent seuls : trop, ou juste ? La reprise s'entend-elle ?
- [ ] Son « vent » et la note de chaque pierre posée (« Les pierres ») : agréables ? les sept notes qui montent plaisent-elles ? La reprise s'entend-elle ?
- [ ] La nappe et le carillon se jugent à part des enregistrements : fabriqués par le code, ils n'ont pas de reprise, mais leur timbre se juge à l'oreille.
- [ ] **Sur iPhone** : avec « son allumé » retenu, le son démarre-t-il dès qu'on touche une animation (sans autre geste) ? **Téléphone en mode silencieux**, l'app se tait : est-ce bien ce que tu veux (voulu pour éviter un son inattendu en public) ?
- [ ] Les ronds et les pierres, **le toucher d'une main** (pouce) : la réponse est-elle agréable, le rond naît-il sous le doigt, la pile se balance-t-elle sans jamais tomber ?
- [ ] **Mouvement réduit** (réglage « réduire les animations » du téléphone) : chaque animation montre-t-elle des images fixes lisibles, avec leur phrase, et le fondu entre deux images (0,35 s) est-il doux ? Le toucher ne répond plus sur les ronds et les pierres : voulu ?
- [ ] L'écran de choix : les cinq tuiles (vignette, nom, ligne) tiennent-elles sans défiler à 360 × 640 ? « Chaque séquence dure 3 minutes. Vous pouvez arrêter quand vous voulez. » : bien placé ?

## Compagnons redessinés (P14, 2026-12-13)

À l'écran : Aujourd'hui (carte « Choisir un compagnon », compagnon en tête), Mon parcours (carte du niveau, « Changer de compagnon »), les vingt-quatre options. Ni les mouvements ni les dessins n'ont été vus dans un navigateur (aucune session n'en dispose). Dessins : `src/patient/monCompagnon/dessins/generes/` (générés, jamais retouchés à la main) ; mouvements : `dessins/mouvements.module.css` ; noms et descriptions : `catalogue.ts`.

- [ ] Les mouvements : visibles, à la bonne vitesse et à la bonne ampleur, compagnon par compagnon (signalés une fois comme invisibles sur la maquette) ? S'arrêtent-ils tous quand le téléphone demande moins de mouvement ?
- [ ] Couleurs calculées inégales : la grenouille tire sur le brun, le hérisson se différencie peu entre ses couleurs. À garder, ou à reprendre ?
- [ ] Décors communs à une famille, mal assortis à certains dessins : la barrière avec le lotus, les nuages avec l'arc-en-ciel. À garder, ou à reprendre ?
- [ ] Les accessoires du papillon sont très petits : lisibles en tête d'Aujourd'hui (96 px) ?
- [ ] Les huit détails cumulés (trois accessoires, deux couleurs, trois décors) : rendu chargé, ou encore lisible, en tête (96 px) et dans Mon parcours (64 px) ?
- [ ] Le pont (famille des lieux) : un peu plat, ou convenable ?
- [ ] Les premiers stades, petits : lisibles dans une case de la grille de choix et en tête d'Aujourd'hui ?
- [ ] La carte « Choisir un compagnon » sur Aujourd'hui, longue de huit rangées ; les quatre titres de famille, dont le mot « Lieux » : trouve-t-elle sa place, et les titres parlent-ils ?
- [ ] Noms et descriptions (`catalogue.ts`) lus par un lecteur d'écran : se comprennent-ils sans voir le dessin ?
- [ ] La rosace : qui avait l'anneau (n° 3) voit maintenant des perles, conformément à ton choix du 2026-12-13 : à confirmer à l'écran.
- [ ] Le poids de l'app patient mesuré en S2 : 865,83 Ko brut / 149,00 Ko gzip (avant : 395,59 / 106,65 ; seuil d'arrêt du plan : 1 000 Ko). Acceptable, ou à alléger (nombres non arrondis de la source, `1.7600000000000002`, en cause pour une part) ?
- [ ] Contrôle d'écran N1 non joué en S2 (pas de navigateur intégré) : `/patient/` à 360 px, compagnon en tête, carte du niveau, écran « Changer de compagnon » (24 options) ; aucune erreur console, dessins présents (stade 1 compris), mouvement visible en tête et immobile dans la grille, aucun débordement horizontal.

## P12 — Ouverture, Mon parcours, favoris, illustrations, dossiers neufs (2026-12-13)

À l'écran : la présentation de première ouverture (appareil neuf), Aujourd'hui (carte « Pour bien commencer »), Mon parcours (racine, « Mes premiers pas »), « Noter une cigarette », « Mon carnet de suivi », Mes outils (étoile, « Mes favoris », mode envie), Comprendre → « Les fiches », le protocole, les sept dossiers. N1 joué à 375 × 812 et 360 × 640 (bilan de `plans/P12/S18.md`). Les textes neufs sont marqués `à revalider (Thibault)` dans le code.

- [ ] (S14) Présentation, premier lancement (six écrans, plein écran, ni « Passer » ni barre des espaces) : se lit-elle sans peser ; son caractère obligatoire est-il supportable ?
- [ ] (S14) Présentation, écran 5 « Où trouver de l'aide » : « idées noires » à la place d'« idées de mort » (remarque de Thibault, point clinique à revalider) : le bon mot, dit à cet endroit ?
- [ ] (S14) Présentation rouverte (« À propos » → « Revoir la présentation ») : le compteur « n sur 5 » (déduit, la maquette ne le dessinait pas) convient-il ?
- [ ] (S14) Appareil qui a déjà des données : la présentation ne s'ouvre pas (règle « toute clé `etp.*` hors version et marque », plus large que « objectif ou carnet ») : à garder ?
- [ ] (S14) Aujourd'hui après « Plus tard » : la phrase « Cette question reviendra. Vous pouvez aussi répondre dans Mon parcours. », dite sur Aujourd'hui (planche 2 A) : bien placée ?
- [ ] (S14) Aujourd'hui, carte « Pour bien commencer » (trois pas, « Ranger dans Mon parcours ») : le ton et la place donnent-ils envie de commencer sans presser ? Dans Mon parcours, la ligne « Mes premiers pas » juste au-dessus du défi en cours : le voisinage des deux se comprend-il ?
- [ ] (S9) Mon parcours, racine allégée, au téléphone : la longueur et l'ordre des cartes (le défi et le niveau ont descendu d'une carte). Pour « j'ai arrêté », la carte « Mon carnet de suivi » n'arrive qu'après la longue frise « Mes repères » (vers 1 550 px à 360 × 640) : « juste sous le repère de l'objectif » est-il tenu ?
- [ ] (S9) « Noter une cigarette » et « Mon carnet de suivi » : un geste de moins pour noter, la longueur des deux écrans ; l'accusé « C'est noté : la cigarette est dans votre carnet. » à l'arrivée ; la phrase après un écart pour qui a arrêté, moins remarquée parmi les cartes d'Aujourd'hui.
- [ ] (S18) « Noter une cigarette » ouvert depuis Aujourd'hui : l'onglet « Mon parcours » est surligné dans la barre (le bouton d'Aujourd'hui y emmène, et « Retour » ramène à Aujourd'hui). Gênant ?
- [ ] (S9) Phrase de l'écran « Noter une cigarette » quand l'appareil refuse l'écriture : « Cette cigarette n'a pas pu être enregistrée sur cet appareil : elle reste dans votre carnet jusqu'à ce que vous fermiez l'app. » (texte neuf) : claire, sans alarmer ?
- [ ] (S10) Favoris : l'étoile se trouve-t-elle (sur la carte de l'outil dans une situation, dans la barre de l'outil ouvert) ? Libellés neufs : « Mes favoris », « Ajouter aux favoris » / « Retirer des favoris », les deux phrases d'annonce (ajout, retrait), la phrase de stockage refusé.
- [ ] (S10) Mode envie (« J'ai une envie de fumer ») : « Mes favoris » en tête, sous le curseur, gêne-t-il l'accès aux situations ? À 360 × 640 avec deux favoris, les premières situations arrivent au bord du pli (y = 562 pour 576 visibles).
- [ ] (S11) Les sept fiches, dans Comprendre → « Les fiches » : chaque dessin dit-il sa fiche, l'ensemble tient-il à côté des dossiers ? À regarder : « Un sommeil perturbé » (quatre nuits sous une loupe), « Un moment précis », et la vignette de « Quand faire le point » (la plus chargée à 44 px).
- [ ] (S18) « Un sommeil perturbé » : le dessin repart d'une image vide (environ 0,4 s) à chaque cycle de 9 s avant de se recomposer. Gênant, ou naturel ?
- [ ] (S12) Les six sections du protocole : chaque dessin dit-il sa section sans suggérer une dose ? « Observer », « Ajuster » (une balance, une flamme d'un côté, un patch de l'autre : se lit-elle comme un dosage ?), « Idées fausses » (bulle claire et fil démêlé en image fixe ; la coche verte peut-elle sembler valider l'idée fausse ?).
- [ ] (S15) Les douze reprises (A3, B1, B3, B4, D1, D3, F3, F4, F6, F7, Respirer, 4D) : chacune corrige-t-elle la remarque de Thibault ; sous « réduire les animations », chacune est-elle immobile et lisible ?
- [ ] (S18) « Ce que l'arrêt répare », écrans D1 et D3 sous « réduire les animations » : l'image fixe de D1 montre des organes roses en bonne santé alors que l'écran dit que le tabac les abîme (le voile gris n'existe qu'en mouvement) ; D1 et D3 fixes se ressemblent presque. À juger.
- [ ] (S15) Respirer (cercle qui ralentit en fin de souffle) et 4D (cercle plus grand, « Inspirez… » / « Expirez… » toutes les 5 s) : plus lisibles, ou trop discrets ? Sous « réduire les animations », les mots seuls guident-ils assez ?
- [ ] (S16) « Et le poids ? » (huit écrans, neuf pour qui diminue) : les dessins disent-ils leur écran, le dossier tient-il à côté des autres ? Le texte de l'écran A5 et la phrase 3 de l'écran A6 (« preuve à compléter ») à relire.
- [ ] (S17) « La vapoteuse pour arrêter » écran B6 (« Les précautions ») : l'enfant sous l'étagère, et l'image fixe qui ne montre que le placard fermé et son cadenas, disent-ils « hors de portée des enfants » sans suggérer qu'on s'en sert devant eux ?
- [ ] (S17) « Hypnose, acupuncture et autres » : les points d'interrogation tracés (écrans 1 et 2) disent-ils « pas prouvé » sans dire « ça ne marche pas » ? Écran 4 (C4), l'enfant sous l'étagère : même question que B6.
- [ ] (S16, S17) Comprendre → « Les dossiers » : sept tuiles, la septième (« Hypnose, acupuncture et autres », titre sur trois lignes) seule sur la dernière rangée ; les trois vignettes neuves se lisent-elles ?

## Défauts de la revue des outils soldés (2026-12-13, hors plan)

À l'écran : Respirer jusqu'au bout, « Noter une cigarette » d'Aujourd'hui, « Ouvrir mon carnet » du journal, la carte « Traiter le manque — les substituts », Mes données. N1 joué à 360 px (Respirer compté après « J'ai terminé », arrivée au titre du carnet, renvoi vers « Mes substituts »).

- [ ] Respirer : à la fin, « Recommencer » en contour puis « ✓ J'ai terminé » plein, dessous. Le bon ordre et le bon poids ? « J'ai terminé » n'existe qu'à la fin des 2 minutes : fermer avant ne compte pas. Acceptable ?
- [ ] Textes neufs, marqués « à revalider » : consigne du test de Horn « Touchez la réponse qui vous correspond le mieux, de « Toujours » à « Jamais ». » (remplace « Entourez le chiffre… ») ; bouton « Voir le guide des substituts » ; Mes données → « Tout effacer » liste ce qui est effacé (objectif, carnet, outils, motivations, réponses, parcours, compagnon, dossiers lus).
- [ ] « Casser la routine » : le champ de chaque rituel est une zone de deux lignes (une idée reprise se lit en entier). Trop haute à l'œil ?

## P11 — L4 « Apprendre » : les outils refaits (2026-12-12)

À l'écran : Mes outils (racine, une situation, chacun des quatorze outils), la fin d'un outil, le « 4D » et sa carte. N1 joué à 360 et 412 px à la passe d'ensemble (bilan de `plans/P11/S16.md`) : aucune erreur de console, aucun débordement horizontal, focus visible au clavier. Les textes viennent de `docs/patient/L4-apprendre.md` §C (« 4D ») ; ceux écrits hors du doc sont marqués `// à revalider (Thibault)`. Rien ci-dessous n'est un verdict : ce sont les jugements à rendre.

- [ ] (S9) Le cadre commun d'un outil, comparé aux planches 1-A et 2-A de la maquette : barre haute « ‹ Retour » + titre, pied fixe « ✓ J'ai terminé » avec « L'outil compte dans Mon parcours. ». Le pied, juste au-dessus de la barre d'onglets, gêne-t-il la saisie ou la lecture ?
- [ ] (S9) Le « 4D » dans l'app : s'ouvre sur l'exercice lancé, « L'exercice dure 3 minutes. », aucune durée de l'envie ; l'encart « En parler — Tabac Info Service » et « Appeler le 39 89 » sous « Préparer ma carte › » : bien placés, ou trop bas ?
- [ ] (S9) Surfaces voisines qui disent encore une durée ou une promesse sur l'envie (listées, non corrigées, hors de la zone du plan) : `src/features/tabac/idees-recues/data.ts` (carte `vf-vague`, « vague de quelques minutes… retombe d'elle-même », visible en consultation), `src/patient/compagnon/fiches.ts` (fiche `fiche-envies-soir`), `docs/BRIEF_TABAC.md`, `src/patient/progression/Badge.tsx` (commentaire). À corriger, ou à garder ?
- [ ] (S11) Les minuteurs et les listes à cocher refaits, comparés aux planches 3-A à 7-A : consigne d'abord, un seul départ ; saisie au pouce (champs lisibles sans zoom, pied fixe) ; « décocher retire » (cocher puis décocher enlève l'élément du plan) ; la tirelire s'ouvre vide (« — » tant qu'aucun chiffre n'est saisi).
- [ ] (S11) Texte hors maquette : dans « Casser la routine », pas de case par rituel ; le « Comment faire ⌄ » est replié partout. Acceptable ?
- [ ] (S16) Constats de la passe d'ensemble, à juger (aucun n'a été corrigé) : « Mes plans SI… ALORS… » montre la puce « Ennui » choisie **et** un champ déjà rempli « Ennui » (doublon) ; sur l'écran d'une situation, l'accusé « C'est noté : … » de l'outil précédent reste au-dessus d'une idée nouvellement choisie ; la carte « Bouger » dit que l'effet « persiste 20 à 30 minutes après l'effort », près du mot « envie » (durée hors du « 4D ») ; « Mes motivations » : la piste de l'échelle n'occupe qu'environ 206 px sur 286, avec une colonne de valeur vide ; la position de défilement reste d'un onglet à l'autre.

## P11 — L4 « Apprendre » : les quatre dossiers (2026-12-12)

À l'écran : Comprendre → « Les dossiers » (quatre tuiles, « Lu » sous un dossier lu), chaque dossier écran par écran, « Un quiz, si vous voulez », la fin. N1 joué à 360 et 412 px : les quatre dossiers en entier avec leur quiz, chaque animation puis avec « réduire les animations » (27 illustrations lisibles à l'image finale), le retour du téléphone, le lien de sécurité, « Mes données » (sauvegarde, effacement, restauration de la marque « Lu »). Textes : `src/content/tabac/dossiers/`, dessins : `src/patient/dossiers/illustrations/`. Les quiz 2, 3 et 4 n'ont pas été relus à la gate G1 et portent « à revalider (Thibault) ». Rien ci-dessous n'est un verdict.

- [ ] (S12) Dossier « Pourquoi c'est si dur » : le rythme de lecture (sept écrans, deux à trois minutes ?), « Suivant » plutôt que glisser, le ton du quiz (une question par écran, un choix faux grisé avec son retour, aucune note) ; les illustrations aident-elles ou distraient-elles ? Quiz 1, marqué « à revalider ».
- [ ] (S13) « Nicotine et fumée », écran B6 : dit-il exactement ce qui a été validé (la variante B6-b, mot pour mot), ni plus ni moins ? Le dessin (dents de scie de la cigarette avec une flamme à chaque creux, ligne douce du patch avec deux flammes plus petites, jamais aucune) ne montre aucun récepteur ni saturation.
- [ ] (S13) Écran B4 : des salves de clés sur des serrures, et **une serrure nouvelle qui apparaît** (« le cerveau s'adapte »). L'image de l'idée validée, mais elle évoque des récepteurs plus nombreux, que le doc garde hors de l'écran : à juger.
- [ ] (S13) Écran B7 : la flamme surgit puis se calme **sans disparaître** à l'arrivée de la pastille (« aide à calmer », pas « supprime »). Lien de sécurité au bas de B7 : à 360 px, le texte défile sous les boutons et le lien est à demi sous la barre du bas au premier regard (atteignable).
- [ ] (S13) « Ce que l'arrêt répare » (cinq écrans) : informe-t-il sans effrayer (aucun rouge d'alerte, le cœur est d'un corail doux ; D1 voile de gris puis rend la couleur) ? L'équilibre risques / bénéfices tient-il **sans** l'écran « Sur 100 personnes » ni l'écran sur la diminution ? Pour « j'ai arrêté », le bouton « Mes repères » en fin de dossier mène à Mon parcours : est-ce le bon endroit ?
- [ ] (S13) Trois choix à trancher (non codés, texte au doc) : (1) écran « Sur 100 personnes » — « environ une sur deux » avec pictogramme, ou « jusqu'à la moitié » sans pictogramme ; (2) l'écran « Et si je diminue ? » et la question 3.3 du quiz sont retenus par le contrôle de contenu (motif « cigarettes par jour ») : (a) resserrer la règle à un seuil chiffré (recommandé), (b) réécrire les phrases sans « par jour », (c) laisser le dossier sans ces deux éléments.
- [ ] (S14) « Un écart, et après ? » : le ton juste après une cigarette, ni dramatique ni léger (écrans « C'est fréquent », « Deux choses vraies à la fois ») ; l'écran F3 où la silhouette rate une marche et se rattrape (le seul dessin où un mouvement « descend » un instant) ; F0 où l'escalier descend vers une porte **sans le mot « arrêt »** ; F4 où la petite flamme se calme sans s'éteindre ; F7 qui écrit « 39 89 ».
- [ ] (S14) L'exercice des valeurs est clos (aucun écran, aucun message à juger) : rien à valider.
- [ ] (S16) Constats de la passe d'ensemble, à juger : depuis la carte d'Aujourd'hui, le lien de retour d'un dossier dit « ‹ Comprendre » et ramène à Comprendre (pas à Aujourd'hui) ; après un bon choix au quiz, l'explication du choix faux fait plus tôt apparaît dessous (l'ordre peut gêner) ; les dessins s'effacent environ une à deux secondes au redémarrage d'une boucle d'animation (neuf secondes).

## P11 — L4 « Apprendre » : dossiers mis en avant (2026-12-12)

À l'écran : Comprendre (bloc « Pour vous » en tête) et Aujourd'hui (carte « À lire aujourd'hui » avec un dossier). N1 joué à 360 px avec trois jeux de réponses (aucune ; `cds-3` à 10 minutes + « toujours » à un item d'habitude de Horn + confiance 2 ; « toujours » à « pour vous détendre » seul), puis un dossier proposé lu jusqu'au bout (il quitte le bloc et la carte, reste parmi les tuiles avec « Lu »). Rien ci-dessous n'est un verdict.

- [ ] (S15) Les suggestions se remarquent-elles sans s'imposer : le bloc « Pour vous » en tête de Comprendre (dossiers seuls, aucune phrase) fait doublon voulu avec les tuiles.
- [ ] (S15) La carte « À lire aujourd'hui » avec un dossier reste-t-elle lisible : trois lignes, l'étiquette « Dossier » (badge de 12,5 px), les cibles à 44 px.
- [ ] (S15) Le mot « Dossier » (mot de la maquette, marqué « à revalider »).

## P10/S4 — Les détails du compagnon après le niveau 5 (2026-12-12)

À l'écran : Aujourd'hui (carte « Nouveau niveau » au niveau 6 et suivants : « Choisissez un détail », puis « Détail choisi : … » ; au niveau 14, la phrase d'épuisement) ; Mon parcours (carte du niveau, choix des détails dus, chiffres affichés ou masqués). N1 joué à 360 et 320 px (bilan de `plans/P10/S4.md`). Textes : `src/patient/monCompagnon/textes.ts`.

- [ ] Le trio dans la carte d'annonce (trois options d'environ 64 px, sous-titrées « Couleur », « Accessoire », « Décor », sur fond vert) : trop discret, ou à sa place ?
- [ ] « Choisissez un détail » dans Mon parcours, sous le compagnon, points masqués : la carte reste-t-elle sobre (réglage, « Changer de compagnon », puis le trio) ?
- [ ] Le ton du message d'épuisement « Il n'y a plus de détail à choisir pour ce compagnon : il reste tel qu'il est. », dit en gras dans l'annonce du niveau 14, ou dans Mon parcours sous « Détail choisi » quand le huitième y est choisi.
- [ ] Textes hors maquette : « Détail choisi : une couleur, ajouté à votre compagnon. » et « … un décor, … » (déclinés de « un accessoire ») ; après le choix, la ligne « Détail choisi » remplace la phrase des gestes dans l'annonce, comme sur la planche 7.

## P10/S3 — Le compagnon dans les écrans (2026-12-12)

À l'écran : Aujourd'hui (carte « Choisir un compagnon », puis le compagnon en tête) ; Mon parcours (carte du niveau, ligne « Choisir mon compagnon › » / « Changer de compagnon › » et son écran). N1 joué à 360 et 320 px (bilan de `plans/P10/S3.md`). Textes : `src/patient/monCompagnon/CarteChoixCompagnon.tsx`, `EcranCompagnon.tsx`.

- [ ] Aujourd'hui avec le compagnon en tête (environ 96 px, sous les deux gestes) : sobre, ou en concurrence avec les gestes ? À 320 px, les deux gestes restent dans le premier écran (bas des gestes à 241 px sur 700).
- [ ] La carte « Choisir un compagnon » sur un accueil déjà chargé (sous les repères, une annonce et la carte de suivi, au-dessus du point du jour) : trouve-t-elle sa place ?
- [ ] La phrase de l'écran « Changer de compagnon », écrite sans chiffre pour rester vraie points masqués : « Celui que vous choisissez arrive au même stade que celui-ci. Rien ne se perd : si vous revenez à celui-ci, il revient tel quel, avec ses détails. » (la maquette disait « au niveau 3, comme celui-ci »).

## P9 — Choix de maquette du compagnon (2026-12-12)

Les neuf choix sont tranchés par Thibault (`docs/decisions/2026-12-12-app-patient-compagnon-choix-de-la-maquette.md`) ; ce bloc porte le jugement à rendre sur la maquette republiée, pas les choix. La vague 2 de P8 n'est pas validée par ce bloc.

- [ ] Croissance (même taille, forme qui change) : d'un stade au suivant, la progression se voit-elle sans que le compagnon paraisse grandir ou rétrécir ?
- [ ] Carte « Plus tard » sur Aujourd'hui : la carte est-elle facile à écarter, et « Plus tard » range-t-il bien le choix dans Mon parcours ?
- [ ] Place en tête, sous les deux gestes : le compagnon ne fait-il pas concurrence aux gestes ?
- [ ] Annonce de niveau dans la carte existante : sobre, ou trop discrète pour être remarquée ?
- [ ] Mon parcours, chiffres masqués : le compagnon sans chiffre se lit-il comme un progrès, ou comme un vide ?
- [ ] Niveau qui monte sans rien débloquer, et l'écran le dit : le message est-il clair et sans reproche ?

## P2 — Socle de l'app patient (2026-12-09)

Tous les textes ajoutés sont marqués `// à revalider (Thibault)`. N1 non fait (pas de navigateur in-app) : parcours (a)-(d) de S2 et 320 px, `/patient/` et `consultation.html` pour S3, bloc QR en consultation pour S4.

- [ ] Barre de quatre onglets : libellés, icônes, répartition des écrans, sobriété d'« Aujourd'hui ».
- [ ] « Mes données » : clarté des messages de restauration ; téléchargement du fichier sur Android et iPhone (onglet et app installée).
- [ ] App installable : icônes (éclair violet, version « maskable »), protocole téléphone Android/iPhone décrit dans le bilan de `plans/P2/S3.md`, essai hors-ligne réel (aperçu puis arrêt du serveur).
- [ ] QR d'une fiche imprimée : scanné, mène à l'app de test ; relecture de `docs/patient/BRIEF.md`.

## P4/S4 — L2 « Agir » : compagnon, fiches, « À propos » (2026-12-09)

Tous les textes du lot sont marqués `// à revalider (Thibault)` et se relisent à l'écran (fin de vague 3). N1 fait au navigateur in-app (carte, fiche, renvois, retour, 360 px, carnet abîmé, « À propos »).

- [ ] Tableau « règle → fiche » de `plans/P4/S2.md`, relu ligne à ligne : chaque couple est-il juste avant comme après l'arrêt de la personne ?
- [ ] Les sept fiches (`src/patient/compagnon/fiches.ts`), lues à l'écran dans Comprendre, « Toutes les fiches ». Écran « Ajuster mon patch » (S3) : se comprend-il seul, les deux listes de signes inquiètent-elles, « quand demander conseil » alarme-t-il trop ou pas assez ?
- [ ] Titre de la carte « À lire aujourd'hui » ; la carte gêne-t-elle l'accueil (avec trois éléments, à 360 px) ?
- [ ] Les trois phrases d'« À propos » (`src/patient/compagnon/aPropos.ts`) ; le relevé des textes de présentation et ce qu'il faut en changer (voir le bilan de `plans/P4/S4.md`) ; `docs/patient/BRIEF.md` relu.

## P7/S5 — Jalons corrigés (2026-12-11)

Relecture clinique des cinq jalons réécrits (arbitrage n° 9), un par un, pour la consultation et l'app patient à la fois. Avant / après, source de chaque affirmation et alternatives : `docs/patient/L3-tenir-ajouts.md` §R, « Les jalons corrigés ». Texte dans `src/content/tabac/jalons.ts` ; à l'écran : consultation, thème tabac, module « Ce que l'arrêt répare ». Les cinq autres jalons sont inchangés.

- [ ] 24 heures : « Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée. » (infarctus retiré). Garder la phrase sur le mucus, que le rapport Q2 documente à 1 mois et non à 24 h, ou la retirer ?
- [ ] 48 heures : « Le goût et l'odorat reviennent peu à peu. » (terminaisons nerveuses retirées).
- [ ] 72 heures : « Respirer devient plus facile : les bronches se relâchent. » (énergie retirée). Garder « se relâchent », écrire « commencent à se relâcher » (Tabac Info Service), ou retirer la seconde moitié ?
- [ ] 5 ans : proposition (« … se rapproche de celui d'une personne n'ayant jamais fumé … diminue. », dans le code) ou alternative (« Entre 5 et 15 ans après l'arrêt, le risque d'accident vasculaire cérébral rejoint … », OMS Europe) ?
- [ ] 10 à 15 ans : proposition (« … se rapprochent de ceux des personnes n'ayant jamais fumé. », dans le code) ou alternative (« À 15 ans, le risque de maladie coronarienne rejoint … ; l'espérance de vie se rapproche peu à peu … ») ? Et « de moitié » pour le poumon, ou « environ de moitié » (OMS, rapport Q2) ?

## L3 — Aujourd'hui (2026-12-11)

À l'écran : Aujourd'hui — sa disposition a été refaite en P16/S1 (bloc ci-dessus) ; restent ici les critères du contenu des cartes. Textes : `src/patient/objectif/textes.ts`, `cartesSuivi.ts`, `src/patient/pointDuJour/etatPointDuJour.ts`, `src/patient/progression/victoires.ts` ; ceux écrits hors du doc sont marqués `// à revalider (Thibault)`. N1 joué à 360 et 320 px (voir les bilans de `plans/P7/S10.md`, `S13.md`, `S15.md`).

- [ ] (S15) La carte composée de repères : lignes « libellé · valeur » (« Depuis mon arrêt · 13 jours », « Non dépensés · 122 € »…), et le lien « Choisir mes repères ». Quand aucun repère n'est épinglé, le repère d'accueil habituel reste seul, avec ce lien. Se lit-elle comme un tableau de bord ou comme une liste ?
- [ ] (S15) Annonces, une seule à la fois, une fois par victoire ou par niveau : « Nouvelle victoire » (libellé de la victoire, « Mes victoires », « OK ») et « Nouveau niveau » (« Niveau 3 », « Gagné par vos gestes : 9 envies traversées, 6 outils essayés, 3 défis. »), le niveau d'abord. Aucune annonce de niveau si l'on a masqué ses points. Ton juste, ou trop « jeu » ?
- [ ] (S15) Textes écrits hors du doc (à relire) : « Choisir mes repères », « OK », « Nouvelle victoire », « Nouveau niveau », et la phrase « Gagné par vos gestes : … » (qui ne cite que les trois sortes de gestes comptés).
- [ ] (S8) La carte se lit-elle comme une question et non comme un classement (trois réponses de même poids, chacune avec sa ligne) ?
- [ ] (S8) Les deux phrases de renvoi, dites une fois juste après la réponse, sonnent-elles comme un outil de plus et non comme une condition ?
- [ ] (S8) « Mon arrêt : aujourd'hui » (repère, le jour de l'arrêt), « …, aujourd'hui » / « dans 1 jour » (date prévue), « En ce moment » (écran Mon objectif), et la ligne « Votre réponse n'a pas pu être enregistrée sur cet appareil : elle compte jusqu'à ce que vous fermiez l'app. ».
- [ ] (S6) Après « Plus tard », la carte « Où en êtes-vous ? » revient le lendemain (seuil inventé, marqué `// à revalider (Thibault)`).
- [ ] (S6) Le rappel de l'arrêt, une fois montré, reste visible le jour même jusqu'à une réponse, puis se tait 30 jours même sans réponse.
- [ ] (S10) Le rappel de l'arrêt après 3 journées sans tabac déclarées : insistant ou juste ? (carte « Des journées sans tabac, c'est déjà s'entraîner… », « Préparer un arrêt » · « Pas maintenant »)
- [ ] (S10) La carte du jour choisi, date passée sans réponse : la même carte, sans un mot de plus. Pèse-t-elle ?
- [ ] (S10) Les trois réponses du jour choisi sont empilées pleine largeur, « J'arrête aujourd'hui » en bouton plein : cela pousse-t-il vers l'arrêt ? Faut-il trois boutons de même poids ?
- [ ] (S10) « Choisir une autre date » ouvre sur place le champ de date (avec « Je ne sais pas encore ») ; « Je diminue pour l'instant » ouvre « Mon objectif » sur « je diminue », qui redemande le chiffre.
- [ ] (S10) Question de la semaine : une seule question, pré-remplie avec la dernière réponse ; la phrase « C'est noté. Le dire chaque semaine… » reste affichée jusqu'à la sortie de l'écran, puis la carte disparaît. Le chiffre vaut au moins 1 (comme à la carte « Où en êtes-vous ? ») : une personne à 0 par jour passe par « J'ai arrêté ».
- [ ] (S10) Garde ajoutée hors de la règle de S6 : le rappel de l'arrêt ne se montre pas le jour même où « je diminue » vient d'être choisi (journées déjà déclarées, retour de « j'ai arrêté »), il vient dès le lendemain. À garder ?
- [ ] (S13) Le message devant « Très mal » lu à l'écran, à côté des numéros : « Arrêter ou diminuer peut rendre l'humeur plus fragile pendant un temps. Si vous vous sentez très mal, ou depuis plusieurs jours, parlez-en à votre médecin. » puis « Si vous avez des idées de mort : appelez le 3114, gratuit, jour et nuit. En cas de danger immédiat : le 15 ou le 112. » puis « Pour parler de votre tabac : Tabac Info Service, 39 89. » Les quatre numéros sont vérifiés (P7/S5) : aucune recomposition de phrase n'a été nécessaire.
- [ ] (S13) La présence d'un numéro de prévention du suicide dans une app de tabac (arbitrage n° 7 : peut surprendre).
- [ ] (S13) Écrit hors du doc : le bouton « Valider » (réponse à une seule question suffisante), le lien « Pas aujourd'hui », et « C'est noté. » dit dans la carte après la réponse. Choix de code : après « Très mal », le message et les numéros restent affichés toute la journée (la réponse du jour est gardée) ; le lendemain, rien. À garder, ou seulement le temps de la visite ?
- [ ] (S13) Les numéros s'appellent d'un appui (`tel:`) : lien de 32 px de haut dans la phrase, pas 44. Suffisant pour un numéro d'urgence ?

## L3 — Mon parcours (2026-12-11)

À l'écran : Mon parcours (objectif, repères, défis, niveau, envies traversées, carnet, « Ce que j'ai remarqué », « À propos ») ; Mon parcours → « Changer d'objectif » ; Mon parcours → « Choisir mes repères ». Textes : `src/patient/objectif/textes.ts`, `src/patient/defis/registreDefis.ts` (libellés de `L3-tenir.md` §F, mot pour mot), `src/patient/progression/` ; ceux écrits hors du doc sont marqués `// à revalider (Thibault)`. N1 joué à 360 et 320 px dans les quatre états (sans objectif, je prépare, je diminue, j'ai arrêté).

- [ ] (S15) Le choix des repères : section repliée « Ce que je veux voir en ouvrant l'app » (« Choisissez jusqu'à trois repères. Vous pourrez changer quand vous voulez. »), un bouton « Épingler » par repère proposé pour l'objectif, « Sur l'accueil » quand il l'est. Se trouve-t-elle sans chercher, et se comprend-elle sans mode d'emploi ?
- [ ] (S15) Textes écrits hors du doc, à relire : « Épingler », « Sur l'accueil », le refus du quatrième (« Trois repères au plus sur l'accueil : retirez-en un pour en ajouter un autre. »), « pas encore de valeur » (repère sans valeur à montrer) et les libellés des onze repères (« Depuis mon arrêt », « Prochain repère », « Au départ · cette semaine », « Journées sans tabac », « Mon arrêt », « Non dépensés », « Envies traversées », « Mon défi », « Une de mes raisons », « Mon niveau », « Dernière victoire »).
- [ ] (S15) Le choix est gardé même quand l'objectif change : en passant de « j'ai arrêté » à « je diminue », seuls les repères qui ont un sens s'affichent (jamais la frise ni la durée pour qui diminue ou prépare), et le choix d'avant revient au retour. Voulu, ou faut-il l'effacer au changement d'objectif ?
- [ ] (S15) Constaté à la passe d'ensemble : pour « je prépare » et « je diminue », l'introduction du carnet dit « Notez chaque cigarette pour mieux repérer vos moments à risque, à votre rythme. » (`PatientCarnet.tsx`, texte validé de L2, partagé avec « j'ai arrêté »). Le mot « risque » est dans la liste des mots de santé évités pour ces deux objectifs (`textes.test.ts`) : garder la phrase (elle parle de moments, non de santé), ou la reformuler (« …repérer vos moments difficiles… ») ?
- [ ] (S6) Économies en euros : « par mois, au rythme de la semaine », arrondi à la dizaine, pour qui diminue ou prépare (suivi activé) ; cumul depuis la date d'arrêt, arrondi à l'euro, pour qui a arrêté (`src/patient/objectif/regles.ts`, `economies`). Le mode et les arrondis vous conviennent-ils ?
- [ ] (S8) Les six phrases de passage (L3 §E), lues à l'écran ; « C'est noté. » dit dès que l'objectif est touché, avant « Valider ».
- [ ] (S8) Le lien « Changer d'objectif » au-dessus du carnet : se trouve-t-il sans se faire remarquer ?
- [ ] (S8) « Depuis quand ? » propose la date d'arrêt déjà donnée quand il y en a une (aller-retour arrêté → diminue → arrêté), sinon aujourd'hui ; depuis « je prépare », la date prévue si elle est passée (§E). Le doc dit « aujourd'hui par défaut » pour « je diminue → j'ai arrêté » : garder la date d'origine, ou proposer aujourd'hui ?
- [ ] (S9) « J'ai arrêté » — les dix jalons lus dans la frise, dont les cinq corrigés par S5 (24 h, 48 h, 72 h, 5 ans, 10 à 15 ans ; leurs questions sont dans le bloc P7/S5 ci-dessus). Titre « Mes repères » et phrase en tête « Ces repères décrivent ce qui se passe quand on ne fume plus. ».
- [ ] (S9) « J'ai arrêté » — l'invitation à donner ses chiffres, texte nouveau : « Pour calculer l'argent que vous ne dépensez plus, l'app a besoin de vos chiffres. » · bouton « Donner mes chiffres » · champs « Cigarettes par jour, avant l'arrêt », « Prix du paquet, en euros », « Cigarettes par paquet » (20 proposé) avec l'aide « Tabac à rouler : le nombre de cigarettes que vous roulez avec un paquet. » · « Enregistrer mes chiffres » · « Modifier mes chiffres ». Pour qui diminue : « Pour traduire ces cigarettes en moins en euros, l'app a besoin du prix de votre paquet. »
- [ ] (S9) Le cumul en euros et son arrondi : « 156 € non dépensés » (13 jours × 20 cigarettes × 0,60 €), arrondi à l'euro ; « environ 110 € de moins par mois », arrondi à la dizaine. Le jour même de l'arrêt, aucun montant ne s'affiche (jamais « 0 € »).
- [ ] (S9) « Je diminue » — l'écran quand le chiffre a monté (ex. 15 au départ, 18 cette semaine) : seulement les deux chiffres et leurs dates, puis les journées sans tabac. Neutre, ou froid ?
- [ ] (S9) « Je diminue » — le bloc « Ce que montre la recherche », replié par défaut, une fois ouvert (trois phrases de L3 §B point 3).
- [ ] (S9) « Je diminue » — formes écrites hors du doc : « par jour au départ » / « par jour cette semaine » (maquette), « 0 journée sans tabac » tant qu'aucune n'est notée, les choix « Aujourd'hui · Hier · Un autre jour » sous « Quelle journée ? », le titre « Les substituts pendant qu'on fume encore ».
- [ ] (S9) « Je prépare » — « Déplacer la date » (maquette) ; « aujourd'hui » le jour même au lieu de « dans 0 jour » ; « Suivre mes cigarettes jusqu'à la date » ouvre directement la question « En ce moment, combien de cigarettes par jour, à peu près ? » (fait au plus court : pas d'écran à part, pas de moyen de désactiver le suivi).
- [ ] (S12) Les libellés des défis, lus à l'écran pour chacun des trois objectifs : sonnent-ils comme une proposition et non comme un devoir ? (« Prévenir l'entourage » gardé, G1 n° 12.)
- [ ] (S12) La place de la carte des défis dans Mon parcours : sous le repère, au-dessus de la tendance du carnet. Trop haut, trop présente ?
- [ ] (S12) Titres et boutons écrits hors du doc : « Un défi à essayer » (défi proposé), « Mon défi » (défi en cours), « Choisir ce défi », « Un autre », « Je l'ai fait », « Changer de défi », « Défis faits », « Ouvrir « <outil> » ».
- [ ] (S12) Quand un défi relève de deux outils du doc (« Casser la routine » et « Laisser passer la vague » pour « un moment sans tabac »), un seul est lié : « Casser la routine ». Le bon choix ?
- [ ] (S12) La phrase juste après une cigarette notée par qui a arrêté : « C'est noté. Un écart n'efface pas le chemin fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie. » et le lien « Lire « Un écart après l'arrêt » ». Se lit-elle bien à chaud ?
- [ ] (S12) « Au plus une fois par jour » est appliqué par jour de la cigarette notée : la première cigarette d'un jour donné après l'arrêt dit la phrase, les suivantes du même jour se taisent. À garder, ou une fois par jour de calendrier quel que soit le jour noté ?
- [ ] (S12) Une cigarette notée le jour même de l'arrêt n'est jamais un écart (la comparaison est au jour, pas à l'heure). À garder ?
- [ ] (S14) Le niveau : « Niveau 3 », « 86 points », jauge vers le suivant, « Prochain niveau à 175 points ». Trop « froid » (un score) ? Le réglage « Afficher mes points et niveaux » sous la carte suffit-il à qui n'en veut pas ?
- [ ] (S14) Sans aucun geste : « Niveau 1 », « 0 point », jauge vide, « Prochain niveau à 25 points » ; la carte des envies titrée « Envies traversées » avec le bouton, sans « 0 envie ». Le « 0 point » culpabilise-t-il ?
- [ ] (S14) Écrit hors du doc : le sous-titre « Autant de fois où vous vous êtes entraîné(e) à laisser passer une envie. », le lien « Mes victoires › ».
- [ ] (S14) « Ce que j'ai remarqué » : la plus récente en tête, avec sa date ; « Modifier » / « Effacer » (effacement confirmé dans la ligne : « Effacer cette phrase ? »). Placé sous le carnet, au-dessus d'« À propos » : le bon endroit ?
- [ ] (S14) « À propos » : les deux phrases d'aide du point du jour, avec 3114, 15, 112, 39 89 en liens d'appel, après les trois phrases existantes.

## L3 — Mes outils (2026-12-11)

À l'écran : Aujourd'hui → « J'ai une envie de fumer » → Mes outils en mode envie ; puis un outil, sa barre « Retour » · « J'ai terminé », et la fin d'envie. Textes : `src/patient/envie/textes.ts`, recopiés du doc (un test le vérifie) ; ceux écrits hors du doc sont listés dans `TEXTES_A_REVALIDER`. Essai hors ligne réel (aperçu, puis arrêt du serveur) : voir le bloc P2 ; à la passe d'ensemble, l'app déjà ouverte continue de fonctionner sans réseau, mais le service worker n'a pas pu s'enregistrer dans le navigateur in-app, donc le rechargement hors ligne n'est pas vérifié.

- [ ] (S11) En pleine envie, la raison (« Vous avez noté : « … » ») puis le curseur « Votre envie, en ce moment ? » retardent-ils l'accès aux situations ? (« Pour vous » et « Mes motivations » restent entre eux et les situations.)
- [ ] (S11) Le curseur sans valeur : tant qu'on n'a pas touché, la piste est vide (pas de bouton, pas de chiffre). Se comprend-il comme « à régler » ?
- [ ] (S11) La barre d'un outil, dans l'app patient : « Retour » et « J'ai terminé » (bouton plein) remplacent « Accueil » / « Autre situation » sur l'écran de l'outil (ils restent sur l'écran de la situation). « J'ai terminé » à côté du retour se comprend-il ?
- [ ] (S11) Le nombre d'écrans entre la fin de l'outil et le retour, en mode envie : 1) « Et maintenant ? », « 6 → 3 » et sa phrase, puis la question « vous l'avez laissée passer ? » sur le même écran ; 2) la phrase de la réponse et « Ce que j'ai remarqué ». Puis retour à Aujourd'hui (l'écran du raccourci) : est-ce la bonne destination ?
- [ ] (S11) « Oui » et « Pas cette fois » ont le même poids (deux boutons à contour) : voulu, pour que « Pas cette fois » ne se lise pas comme un échec.
- [ ] (S11) « Surfer sur l'envie » : l'écran « nommer d'abord » (« Qu'est-ce qui vient avec elle ? », « Nommez-le, simplement. », tension · ennui · colère · fatigue, ou un mot écrit), puis le minuteur partagé, inchangé, avec « Ce qui vient avec l'envie : <mot> » au-dessus. Il faut encore appuyer sur « Démarrer » après « Commencer » (le minuteur partagé ne démarre pas seul), et les invites ne reprennent pas le mot (planche 6-A non réalisable sans modifier `MinuteurGuide.tsx`). Acceptable ?
- [ ] (S11) Formes écrites hors du doc : « Ou avec vos mots… », « Commencer », « Je ne sais pas » (maquette, planche 6-A), « Ce qui vient avec l'envie : ».

## L3 — Mes victoires (2026-12-11)

À l'écran : Mon parcours → « Mes victoires ». Textes : `src/patient/progression/victoires.ts`, `MesVictoires.tsx` ; ceux écrits hors du doc sont marqués `// à revalider (Thibault)`. N1 joué à 360-375 px (voir le bilan de `plans/P7/S14.md`).

- [ ] (S7) Seuils des victoires, repris du doc (inventés, `src/patient/progression/victoires.ts`) : envies 1 · 5 · 10 · 25 · 50 · 100 ; outils (premier ; 3, 5, 8 différents ; un outil 10 fois) ; défis 1 · 3 · 5 · 10 ; journées sans tabac 1 · 3 · 7 · 15 · 30 ; écologie 100 · 500 · 1 000 · 5 000. La première vient-elle assez vite, les suivantes s'espacent-elles bien ?
- [ ] (S7) Deux libellés écrits sur le modèle du doc, qui ne les donnait pas mot pour mot : « Première journée sans tabac notée » (palier 1) ; « 1 000 cigarettes en moins : autant de mégots en moins. » (avec espace insécable).
- [ ] (S14) Les badges (dessins simples au trait, un par famille : vague, boîte à outils, fanion, soleil, cadeau, feuille) : lisibles, assez distincts, pas enfantins ? Badge vide en pointillés pour « Prochaine ».
- [ ] (S14) Les libellés et les seuils des victoires, lus dans « Mes victoires » (ceux de §L recopiés) ; le mot « Prochaine » au-dessus du badge vide.
- [ ] (S14) La famille « Écologie » et ses deux cumuls : « D'après vos chiffres, environ N cigarettes en moins. », « Soit environ X litres d'eau, d'après l'estimation de l'OMS (3,7 litres par cigarette, sur tout son cycle de vie). », « Et environ Y kg de CO2, d'après l'estimation de l'OMS (14 grammes par cigarette, sur tout son cycle de vie). » ; puis l'information du ministère retenue : « Un mégot peut mettre plus de dix ans à se dégrader. » (l'autre, « jusqu'à 500 litres d'eau », écartée : elle se lirait comme un troisième chiffre en litres). Ton juste, ou trop de chiffres ?
- [ ] (S14) Déclarer une somme depuis « Mes victoires » (rangée « Se récompenser », bouton « J'ai mis de l'argent de côté » → « Montant mis de côté » → « Garder » → « C'est noté. », puis « Mis de côté en tout : 5 € ») plutôt que depuis la tirelire : compréhensible ?
- [ ] (S14) « Ma récompense est à portée » n'est jamais proposée : la tirelire ne garde aucune somme à atteindre (sa récompense est un texte libre), et le plan interdit toute valeur par défaut. À ajouter plus tard un champ « somme visée » dans la tirelire ?

## Hors plan — deux phrases issues de la lecture d'Allen Carr (2026-12-18)

Textes validés en G1 le 2026-12-18 ; emplacements tranchés le même jour. N1 joué au navigateur in-app (aucune erreur console). Docs : `L3-tenir-ajouts.md` §J point 3, `L3-tenir.md` §A point 5.

- [ ] Fin d'envie : « Penser à la cigarette est normal, même souvent… » au-dessus de « Cette envie, vous l'avez laissée passer sans fumer ? », dans la même carte et au même corps que la question. Se distingue-t-elle assez de la question, ou la charge-t-elle ?
- [ ] « Je prépare un arrêt », question de la date : « Inutile d'attendre une période sans souci… » sous « Quelle date choisissez-vous ? ». Sous les boutons reste « Choisir une date donne un repère pour se préparer. Elle se change quand vous voulez. » : deux phrases voisines sur la date, est-ce une de trop ?

## Hors plan — l'écran « Envie » sur un téléphone court (2026-12-22)

Suite de l'audit du 2026-12-22. Sous 720 px de haut, le cercle passe à 144 px et les espaces se serrent. Depuis P22, « Envie » lance l'exercice seul : le bouton « Démarrer l'exercice » ne concerne plus qu'Outils → Respirer (« Prêt·e ? » y est masqué).

- [ ] Le cercle à 144 px au lieu de 180 : encore assez grand pour suivre le souffle, téléphone tenu à la main ?
- [ ] À voir sur un vrai téléphone ; les autres exercices lancés par « Envie » n'ont pas été mesurés.
