# Textes neufs du plan P23 — relus et validés par Thibault (G1, 2026-12-23)

Autorité des phrases neuves codées par P23 : **se recopient mot pour mot**, les tests les comparent à ce fichier.
Origine : `design/maquettes/relecture-p23-2026-12.html` (points 1 à 19, validés tels quels). Les textes des points
1 à 15 de la décision (découpe, 3114, « Très mal »…) restent dans
`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md` ; ils ne sont pas recopiés ici.

« 12 » est un exemple : la durée est calculée (« 1 jour » au singulier ; 0 jour : phrase et ligne absentes).

## 1. Premier écran

Remplace la première phrase de « Bienvenue ». Le reste de l'écran ne change pas.

- **Phrase** :
  > Que vous ayez décidé ou non d'arrêter, cette application réunit des informations et des outils, à votre rythme.

## 2. Après « Plus tard »

La personne voit le même accueil que « Je n'y suis pas encore », sans que l'app enregistre une réponse qu'elle n'a pas donnée.

Choix : **Le lendemain, comme aujourd'hui**.

## 3. Mon premier jour

S'affiche dès que la personne touche « J'arrête aujourd'hui », et reste sur l'accueil jusqu'au soir. Cocher ne sert qu'à elle : rien n'est compté.

- **Titre** :
  > Mon premier jour

- **Encouragement** :
  > C'est parti. Une journée à la fois, et une envie à la fois.

- **Geste 1** :
  > Le patch est posé, si j'en utilise un.

- **Geste 2** :
  > J'ai mes gommes ou mes pastilles sur moi, si on m'en a conseillé.

- **Geste 3** :
  > Tabac, briquet et cendrier sont hors de vue.

- **Geste 4** :
  > Quelqu'un sait que j'arrête aujourd'hui.

## 4. Premiers pas sur les substituts

Trois pas renvoient à des pages à lire (« Prévoir mes aides », par exemple). Rien n'y prouve une action : aujourd'hui, une simple visite les coche.

Choix : **Un bouton « C'est fait » que la personne touche elle-même**.

- **Bouton** :
  > C'est fait

## 5. Première cigarette notée de la journée

Pour qui a arrêté. La phrase est déjà validée et ne change pas ; elle passe en haut de l'écran, avec un accès direct au plan de secours.

Déjà validé, inchangé : « C'est noté. Un écart n'efface pas le chemin fait : vos repères restent. Ce qui compte maintenant, c'est la prochaine envie. »

- **Bouton** :
  > Ouvrir mon plan de secours

## 6. Cigarettes suivantes, le même jour

Version courte, avec le même bouton.

- **Phrase** :
  > C'est noté. Vous pouvez encore choisir ce que vous faites de la prochaine envie.

## 7. « J'ai repris » : quand l'app le propose

Après des cigarettes notées trois jours différents sur sept.

- **Titre** :
  > Où en êtes-vous ?

- **Phrase** :
  > Vous avez noté des cigarettes plusieurs jours cette semaine. Ça arrive souvent, et ce que vous avez appris reste.

- **Choix 1** :
  > Je continue mon arrêt

- **Choix 2** :
  > Je choisis une nouvelle date

- **Choix 3** :
  > Je diminue pour l'instant

- **Choix 4** :
  > Pas maintenant

## 8. « J'ai repris » : à la main

Un lien dans Mon parcours, pour qui n'a rien noté. L'app demande depuis quand, puis propose les mêmes choix.

- **Lien** :
  > J'ai repris

- **Phrase** :
  > Reprendre arrive souvent, et ce que vous avez appris reste.

- **Question** :
  > Depuis quand ?

## 9. Ce que l'app garde de la tentative

La durée va de la date d'arrêt au premier des jours où des cigarettes ont été notées cette semaine-là, ou au jour donné à la main. « 12 » est un exemple.

- **Phrase** :
  > Vous avez tenu 12 jours. Ce chemin reste à vous.

- **Ligne dans Mon parcours** :
  > Mon arrêt précédent : 12 jours

## 10. « Pas maintenant » et « Je continue »

Choix : **Après sept jours**.

## 11. « Noter une cigarette »

Deux pastilles de plus après « C'était plutôt… ». Le texte libre reste sur l'appareil.

- **Pastille** :
  > avec de l'alcool

- **Pastille** :
  > autre chose

- **Champ sous « autre chose »** :
  > Avec vos mots, si vous voulez

## 12. « SI… ALORS… »

Un moment de plus dans la liste. « Autre » y existe déjà : la personne peut écrire son propre moment.

- **Moment** :
  > je bois de l'alcool

## 13. La phrase de trente secondes

À dire en consultation, en remettant le QR code.

- **Titre de la page** :
  > « En chemin » : une app pour accompagner l'arrêt du tabac entre deux rendez-vous

- **Phrase** :
  > « En chemin » est une application gratuite, à garder sur votre téléphone. Elle aide à préparer un arrêt, à passer une envie, à bien utiliser les substituts et à noter où l'on en est. Rien n'est envoyé : ce que vous écrivez reste sur votre appareil.

## 14. Ce qu'elle fait, ce qu'elle ne fait pas

- **Elle fait** :
  > Un exercice dès que l'envie monte.
  >
  > Des explications sur chaque forme de substitut et son geste.
  >
  > Des dossiers courts, avec leurs sources.
  >
  > Un carnet, des objectifs, des plans pour les moments difficiles.

- **Elle ne fait pas** :
  > Elle ne pose pas de diagnostic, ne prescrit pas et ne choisit pas la dose de départ.
  >
  > Elle ne remplace pas votre suivi.
  >
  > Elle ne vous transmet rien et ne prévient personne si le patient va mal.
  >
  > Elle n'a pas fait l'objet d'un essai : les applications utilisées seules n'ont pas d'efficacité démontrée sur l'arrêt.

## 15. Position sur la découpe et le plafond

L'app part toujours d'un patch entier affiché : le plafond vaut donc deux patchs, quelle que soit l'ordonnance.

- **Texte** :
  > Le patient peut ajuster son patch par quart ou par demi, selon ce qu'il ressent. Les notices ne prévoient pas la découpe. Un accord d'experts réuni par la HAS l'admet (argumentaire d'octobre 2014, p. 267).
  >
  > L'app s'arrête à deux patchs, puis renvoie vers vous. Ce plafond est un choix de prudence de l'auteur : la HAS ne fixe pas de maximum. Si vous prescrivez deux patchs ou plus, réglez la dose avec le patient.

## 16. Position sur la nuit

Vous avez choisi de ne pas changer « Gardez-le la nuit ». La question viendra : voici une réponse à corriger si elle ne dit pas votre position.

- **Texte** :
  > L'app conseille de garder le patch la nuit, pour éviter le manque au réveil, et de le retirer au coucher si le sommeil est perturbé. La notice des patchs 16 h demande de les retirer au coucher : si vous en prescrivez un, précisez la consigne au patient.

## 17. Quand le revoir, et pour qui rester prudent

La fréquence vient de la HAS (2014, grade B). Les situations sont celles où l'app demande déjà un avis avant d'ajuster seul.

- **Suivi** :
  > La HAS recommande un suivi chaque semaine au début, puis chaque mois pendant trois à six mois. L'app ne le remplace pas.

- **À voir avec vous d'abord** :
  > Grossesse ou allaitement, moins de 18 ans, problème cardiaque récent, trouble psychique suivi, épilepsie, maladie sévère des reins ou du foie.
  >
  > Traitement par théophylline, clozapine, olanzapine, insuline, méthadone ou ropinirole : l'arrêt du tabac peut changer leur effet.

- **Moins adaptée** :
  > Personnes peu à l'aise avec la lecture ou sans smartphone : l'app est surtout écrite.

## 18. Tout effacer

- **Texte** :
  > Dans Mon parcours, toucher la roue, puis « Mes données », puis « Tout effacer ». Rien n'est gardé ailleurs.

## 19. Qui est derrière l'app

En tête d'« À propos » et en bas de la page soignants. Une ligne sans contenu ne s'affiche pas.

- **Écrite par** :
  > Thibault Galland, Infirmier en Pratique Avancée, Pathologies Chroniques Stabilisées ; Prévention et Polypathologies Courantes en Soins Primaires
- **Relecture** :
  > Comité de relecture à créer au sein de la CPTS
- **Financement** :
  > Aucun pour l'instant
- **Contact** :
  > Sera renseigné au déploiement

La « dernière relecture médicale » n'a pas été renseignée : la ligne n'existe pas, et aucune date ne s'invente.
Le libellé « Relue par » de la page est devenu « Relecture » : le comité n'existe pas encore, « Relue par » aurait
affirmé une relecture qui n'a pas eu lieu. **À confirmer par Thibault.**

## 20. Le dessin du patch n'est pas une limite

Remarque de Thibault, saisie au point 19 et rattachée au plafond (point 15) : « Noter que ce n'est qu'une
illustration de la méthode, pas une limite du nombre de patchs. » Le plafond du réglage reste (décision, point 1).
Phrase ajoutée sous le patch à régler et sur la page soignants, **formulation à confirmer par Thibault** :

- **Phrase sous le patch à régler** : « Ce dessin illustre la méthode : il ne limite pas le nombre de patchs qu'un soignant peut prescrire. »
- **Phrase de la page soignants**, qui n'a pas de dessin (reformulée après P23, à la demande de Thibault, 2026-12-23) :
  > Ce plafond ne vaut que pour l'app : il ne limite pas le nombre de patchs qu'un soignant peut prescrire.
