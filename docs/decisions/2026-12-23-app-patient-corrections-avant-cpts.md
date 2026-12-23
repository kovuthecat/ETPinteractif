# App patient : corrections et améliorations avant la présentation à la CPTS

Brief : inchangé
Règles : inchangées

- Date : 2026-12-23
- Statut : décidée (Thibault, sur la page de choix, le 2026-12-23)
- Périmètre : app patient « En chemin ». La consultation ne reçoit que le texte partagé du repère « 20 minutes » (point 8).
- Page de choix : `design/maquettes/revue-cpts-2026-12.html` (Artifact https://claude.ai/artifact/7FWiFQYtHoPFsKvKNvPnSb)

Les numéros sont ceux de la page de choix.

## Ce que ça change

**Avant la séance**, le patient verra :
- un réglage du patch qui **s'arrête à un patch de plus** que le point de départ, puis renvoie au soignant ;
- la découpe présentée honnêtement : hors notice, admise par des experts réunis par la HAS ;
- le **3114** partout où il est question d'idées suicidaires, et une réponse à « Très mal » qui n'accuse plus le seul manque ;
- sa gomme et ses plans **dès qu'il touche « Envie »** ; un vrai jour J ; un moment « J'ai repris » ;
- des mots de tous les jours, la vapoteuse à part, des sources retrouvables et **le nom de qui répond de l'app**.

Le soignant reçoit **une page A4** qui dit ce que l'app fait, ne fait pas, et pour qui.

**Après la séance**, présenté comme la suite prévue : écran « Pour mon rendez-vous », tentatives passées, craintes
plus directes, pas à 1, 3 et 6 mois, taille du texte réglable, lecture plus facile, annuaire local et pilote.

## Pourquoi

Revue du 2026-12-23 par six relecteurs simulés et indépendants (patient motivé, hésitant, aux échecs répétés ;
médecin généraliste ; dirigeant de CPTS ; addictologue). Points graves revérifiés à l'écran ou dans le code :
- le réglage du patch n'avait aucune limite (16 patchs atteints) ; trois relecteurs demandaient son retrait ;
- « idées suicidaires » était rangé sous « voyez rapidement un médecin ou un pharmacien » ;
- « À propos » ne nomme personne ;
- l'écran « Envie » ne parle pas du traitement ; après 25 cigarettes en 5 jours, l'accueil dit toujours
  « 10 jours depuis mon arrêt », sans jamais demander où la personne en est.

Limite : des personnages simulés ne remplacent pas de vrais patients.

## Avant la séance

### Textes (G1 : validés mot pour mot, sauf mention)

1. **Plafond du patch** : un patch de plus que le point de départ (4 quarts). Au plafond, les boutons « + »
   s'éteignent et l'écran dit : « C'est le maximum à régler seul. Si l'envie persiste, voyez votre soignant avant
   d'aller plus loin. » Le rappel après trois hausses reste. La limite est relative, l'app ne connaissant pas
   l'ordonnance. **Aucune source ne donne ce chiffre** (la HAS ne fixe pas de maximum) : choix de prudence, à dire
   tel quel. Remplace « sans plafond » (`docs/patient/L2-agir.md` §H n° 2).
2. **Découpe** : « Les notices ne prévoient pas de couper les patchs. Des experts réunis par la HAS l'admettent
   pour ajuster la dose (2014). Certains patchs ne se coupent pas : demandez à votre pharmacien. »
   Source : argumentaire HAS, octobre 2014, chapitre des recommandations, p. 267, accord d'experts : « Il est
   possible de fractionner les doses de patchs […] couper les patchs en deux ou plus. » Absent du livret court des
   recommandations. **Ne jamais écrire « la HAS le recommande ».** Remplace le texte 12 du 2026-12-22.
3. **Patch 16 h / 24 h : ne pas changer**, ni dans l'app ni en consultation. La case « corriger aussi la
   consultation », cochée par défaut sur la page, est sans objet. Voir « Risques assumés ».
4. **« Les limites »** : « Idées suicidaires : appelez le 3114, gratuit, jour et nuit. En danger immédiat : le 15
   ou le 112. » « Humeur très basse » reste dans « Voyez rapidement un médecin ».
5. **« Très mal »** : « Vous n'allez pas bien, et cela compte. Quand on arrête de fumer, l'humeur peut baisser un
   temps, mais ce n'est pas forcément la seule cause. Parlez-en à un médecin, sans attendre que ça dure. » Puis les
   numéros. Remplace le texte 16 du 2026-12-22.
6. **Médicaments** : « Prévenez votre médecin ou votre pharmacien avant d'arrêter, ou si vous fumez nettement
   moins. Ne modifiez rien vous-même. Cette liste n'est pas complète : dites-lui tout ce que vous prenez, surtout un
   traitement psychiatrique. » Ajouter **méthadone** (traitement de substitution aux opiacés) et **ropinirole**
   (maladie de Parkinson) : vérifié, RCP et notices Nicotine EG et Nicopatchlib, base publique des médicaments,
   novembre 2026 ; déjà relevés dans `docs/evidence-tabac/2026-12-09-sources-francaises-L2-rcp.md`.
7. **Maximum des formes orales : ne pas changer.**
8. **20 minutes** : « La pression artérielle et la fréquence cardiaque baissent. » (`jalons.ts`, partagé avec la
   consultation : les deux changent.) Ameli écrit « redeviennent normales », l'OMS Europe « diminuent ».
9. **Repères après une cigarette** : pendant 72 h après une cigarette notée, les repères des trois premiers jours
   disent « En cours » au lieu de « Atteint ». Compteur de jours, victoires et autres repères inchangés. Amende la
   décision G1 n° 10 (`docs/patient/L3-tenir.md`), sans la renverser : aucun compteur ne recule.
10. **Bouger** : « Dix minutes de marche peuvent faire baisser l'envie sur le moment. » Étiquette : « Effet montré
    sur l'envie, à court terme ». Dans l'app patient ; si le texte est partagé, le plan isole la consultation.
11. **Mots de soignant** : « Choisissez la forme que vous utilisez. » · « voir « Ajuster mon patch » » ·
    lipothymies → « impression de malaise, tête qui tourne » · céphalées → « maux de tête » · fébrilité →
    « nervosité, agitation ».
12. **Vapoteuse** sortie de la liste : « Les cinq formes », puis « La vapoteuse » à part, reliée à son dossier.
    Remplace le nom « Les six formes » du 2026-12-22 partout où il s'affiche.
14. **Sources** : titre complet, date et site de l'organisme sur la page « Sources » ; « D'après : … » reste
    courte. L'année 2020 (SPLF et SFT) est juste : publication du 22 octobre 2020.
15. **Faibles revenus** : « Avec la complémentaire santé solidaire et une ordonnance, les substituts remboursables
    sont pris en charge sans rien avancer. » Vérifié : tableau de garanties C2S, janvier 2026, ligne « Sevrage
    tabagique », reste à payer 0 € (complementaire-sante-solidaire.gouv.fr).

### Écrans et comportements

13. **« Qui est derrière l'app »** en tête d'« À propos » : auteur et métier, relecteurs, date de dernière
    relecture, financement, contact. **Contenu à fournir par Thibault** : rien n'a été rempli sur la page.
16. **Petits défauts** : « Faire le quiz » s'il n'a pas été fait · « Ce numéro reste… » · « Plus tard » contouré à
    la présentation · « Passer » dans Mes motivations passe à l'écran suivant · « Cochez d'abord ce que vous
    ressentez » quand « + » est éteint · « Quand demander conseil avant d'ajuster seul » réservé aux pages des
    substituts · « Fermer » en fin d'exercice · CDS-12 ouvert aux cigarettes roulées. Pour ce dernier : l'étude
    d'origine recrutait des « fumeurs de cigarettes » sans condition vue sur le type (Etter, 2003), et aucune donnée
    propre aux roulées n'existe au dépôt. Le résultat ne doit donc rien affirmer de particulier pour elles.
17. **Envie** : la phrase déjà validée (`LIGNE_FORME_RAPIDE`) en tête de l'exercice, avec « Voir le geste » ; les
    plans SI… ALORS… de la personne dès qu'il y en a un. L'exercice démarre toujours seul.
18. **Jour de l'arrêt** : « J'arrête aujourd'hui » passe avant « Mon prochain pas » (`ORDRE_CARTES`,
    `carteDuMoment.ts`). Ensuite un mot d'encouragement et quatre gestes à cocher : patch posé si j'en ai un,
    gommes ou pastilles sur moi, tabac et briquet hors de vue, quelqu'un prévenu.
19. **Après une cigarette notée** : message visible sans défiler, avec le plan de secours ; version courte dès la
    deuxième.
20. **« J'ai repris »** : proposé après des cigarettes notées trois jours différents sur sept, et accessible à la
    main dans Mon parcours. Continuer, nouvelle date, diminuer, ou « Pas maintenant ». La durée de la tentative
    précédente est gardée et affichée. Le seuil est de bon sens, sans étude ; l'app compte des saisies et ne conclut
    rien sur la personne.
21. **« Plus tard »** : même accueil que « Je n'y suis pas encore ». Premier écran : « Que vous ayez décidé ou non
    d'arrêter… ».
24. **« Avec de l'alcool » et « autre »** (texte libre) dans « Noter une cigarette » et « SI… ALORS… ».
27. **Premiers pas** cochés sur l'action réelle, d'où qu'elle vienne, jamais sur une simple visite.
28. **Page pour les soignants**, A4 : phrase de trente secondes, QR, ce que l'app fait et ne fait pas, position sur
    la découpe, le plafond et la nuit, quand rappeler, pour qui ne pas la proposer, comment tout effacer.

Phrases neuves des points 13, 18 à 21, 24, 27 et 28 : **relues et validées par Thibault le 2026-12-23**, à recopier de
`docs/patient/textes-p23.md`. Précisions données à cette relecture :
- **Plafond (1)** : le dessin illustre la méthode, il ne limite pas le nombre de patchs prescrits ; une phrase le dit.
- **« J'ai repris » (20)** : après « Pas maintenant » ou « Je continue », la question revient au bout de sept jours.
- **« Plus tard » (21)** : aucune réponse n'est enregistrée, la question revient le lendemain.
- **Premiers pas (27)** : les trois pas qui renvoient à une page à lire se cochent par « C'est fait ».

## Après la séance

22 « Pour mon rendez-vous » (recopie et compte, sans commenter) · 23 ce que j'ai déjà essayé · 25 craintes : réponse
immédiate et neuvième crainte « remplacer une dépendance par une autre » · 26 tenir à 1, 3 et 6 mois (à sourcer) ·
29 taille du texte réglable · 30 « L'essentiel en trois lignes » par dossier · 32 annuaire local et pilote,
présentés à la CPTS comme la suite.

## Risques assumés par ces choix

- **La consigne « Gardez-le la nuit » vaut pour les deux patchs.** La notice du patch 16 h dit de le retirer au
  coucher. Deux relecteurs l'ont classée bloquante : la question viendra en séance. La page soignants doit donc dire
  la position de l'auteur.
- **Aucun maximum rappelé pour les formes orales**, relevé par le médecin et le patient motivé.
- **Point 31, non prévu avant la séance** : avis écrit sur le statut de dispositif médical, second relecteur
  médical, essai sur un vrai téléphone (iPhone, hors ligne), essai par de vrais patients. À annoncer comme « à
  faire », jamais comme fait. La décision du 2026-12-12 rendait l'essai sur téléphone obligatoire pour la version de
  test **remise aux collègues** : il reste dû avant cette remise, pas avant la présentation.

## Écarté

- Retirer le réglage du patch (demande des trois relecteurs professionnels) : Thibault le garde, avec un plafond.
- Plafond à un demi-patch ou à deux patchs de plus.

## Suite

`/nouveau-plan` (P23), sur la partie « Avant la séance » seulement.

## État final de la grille

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | revue du 2026-12-23, constats dans « Pourquoi » |
| résultat visé | READY | « Ce que ça change », choix de Thibault point par point |
| vérification | READY | tests de logique (plafond, 72 h, trois jours sur sept, ordre des cartes) + N1 à 360 × 640 + N2 au téléphone |
| périmètre | READY | partie « Avant la séance » ; consultation figée sauf le point 8 |
| cohérence | READY | phrases neuves et mentions du point 13 rendues le 2026-12-23 (`docs/patient/textes-p23.md`). La date de la séance reste inconnue, sans effet sur le plan |
