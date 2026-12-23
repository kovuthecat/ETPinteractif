# Illustrations de l'app patient — série ChatGPT (2026-12-19)

Suite validée de la série des substituts (`substituts-prompts.md`). Même conversation ChatGPT, même
style, même personnage non genré. Périmètre arrêté avec Thibault : les illustrations ; les schémas des
dossiers sont analysés un par un à part (refonte seulement où elle sert, jamais sur une donnée exacte).

## Ce qui est refait

| Lot | Où dans l'app | Taille d'affichage | Forme demandée |
|---|---|---|---|
| 18 pictos d'outils (`outil-<id>`, dont `pensees-pieges` et `mes-raisons` qui n'avaient pas d'image) | carte d'outil, `PatientSituations` | 64 px | 2 planches 3×3, découpées |
| 6 produits (`produit-<forme>`) | carte de forme, `PatientSubstituts` | 72 px (et jusqu'à 328 px) | 1 planche 3×2, découpée |
| 13 dessins d'écran (`src/patient/illustrations/`) | fiches du compagnon, sections du protocole | boîte 320×196 + vignette carrée | 1 image 3:2 chacune, sujet centré |
| 3 esquisses d'ouverture (`p-espaces`, `p-tel`, `p-aide`) | présentation au premier lancement | bandeau 320×96 à 110 | 1 image 3:2, sujet dans la bande centrale |

Non refait : `p-app` (le logo de l'app), les jeux, le compagnon dessiné, les badges, le chemin de pierres
(dessins fonctionnels, animés ou interactifs).

**Revers à arbitrer à l'intégration** : les 13 dessins d'écran sont animés en CSS aujourd'hui (choix du
brief patient). Une image générée est fixe.

## Pictos — règle de style

Un seul objet ou geste par case, sans personnage ni visage, trait brun foncé un peu plus épais que les
scènes, aplats doux de la palette, fond crème uni ; lisible à 64 px : silhouette simple, peu de détails.

| # | Outil | Sujet |
|---|---|---|
| 1 | vague-4d | une vague qui monte, culmine et redescend |
| 2 | si-alors | deux cartes reliées par une flèche verte |
| 3 | pensees-pieges | une bulle de pensée avec un petit hameçon |
| 4 | bouger | une chaussure de marche en mouvement |
| 5 | respiration | un souffle lent en volutes douces |
| 6 | surfer | une planche de surf sur une vague |
| 7 | place-nette | une table rangée, nette, avec un vase |
| 8 | routine | une tasse avec une flèche courbe qui change de direction |
| 9 | mains-bouche | une main qui tient une balle antistress |
| 10 | journal | un carnet ouvert et un crayon |
| 11 | refus | une main ouverte levée, paume en avant, calme |
| 12 | recompense | une tirelire avec une pièce |
| 13 | anti-ennui | une pièce de puzzle et une petite liste cochée sans mots |
| 14 | faux-pas | un pied qui enjambe un petit caillou sur un chemin |
| 15 | substituts | un patch et une gomme côte à côte |
| 16 | jouer | trois petites formes de jeu colorées |
| 17 | regarder | une fenêtre ouverte sur un paysage calme |
| 18 | mes-raisons | une carte pliée avec un cœur |

## Résultat (2026-12-19)

40 images générées : 18 pictos (2 planches 3 × 3), 6 produits (1 planche 3 × 2), 13 scènes, 3 bandeaux.
Planche de jugement : artifact https://claude.ai/artifact/FccFsraDRnv6qJqnjPvvAZ (source `planche-app/`).
Analyse des schémas : `schemas-dossiers-analyse.md`.

- Fichiers : `images/app/outils|produits` (PNG 512 + WebP 256 découpés par `decouper.py`, planche de contrôle
  `_controle-*.png`), `images/app/scenes|ouverture` (PNG d'origine 1536 × 1024).
- À juger en priorité : `faire-le-point` (soignant d'allure féminine → refaire avec le soignant neutre de
  `protocole-limites`), `protocole-ajuster` (le patch ressemble un peu à un biscuit).
- Leçons :
  - **Les planches marchent** pour les pictos : un seul envoi pour neuf images de style homogène.
    Le découpage se fait dans les vides réels, pas sur la grille théorique (les dessins débordent).
  - **Soignant** : préciser « cheveux courts, traits non marqués », sinon il est genré.
  - **La conversation s'alourdit** : vers la 45e image, la page ChatGPT a planté puis rechargé tout
    l'historique. La dernière requête réseau n'est plus alors l'image neuve : la repérer par un
    identifiant de fichier jamais vu. Pour une prochaine série, ouvrir une nouvelle conversation.

## Dérive du personnage et recalage (2026-12-19)

- Constat (Thibault) : « plus ça va plus le personnage rajeunit ». Dans une longue conversation,
  chaque image recopie la précédente plus que l'originale : le personnage est devenu collégien
  (visage rond, grands yeux, cheveux orange vif, sac à dos apparu dans `apres-cigarette`). Une
  correction par le texte seul a surcorrigé (homme barbu).
- Remède : l'outil `upload` de l'extension pilote (T-058, dépôt extension-firefox) joint à CHAQUE
  demande deux images : `images/reference-personnage.jpg` (« Patch, étape 1 » validé, 1024 px) et
  l'image à refaire, avec « garde tout à l'identique, remplace seulement le personnage ». Résultat
  fidèle dès le premier essai, composition conservée.
- À refaire : 7 scènes de l'ancien personnage (mèches grises) et les 16 images de dossiers avec
  personnage. Faites : `apres-cigarette`, `confiance`, `envies-matin`. Gardées : les 15 substituts,
  `faire-le-point`, et les dossiers sans personnage (fpr-f7, psd-a1, nef-b4, pdp-p3, pdp-p7).
- Quota ChatGPT : épuisé après une trentaine d'images dans la journée ; le script s'arrête désormais
  avant de joindre quoi que ce soit si le message de quota est affiché.
- Création d'une image sans original (2026-12-19) : joindre la référence du personnage ET une image
  adoptée de la série comme « exemple de style, ne recopie pas sa composition ». Les cinq images
  ainsi faites (vap-v3, vap-v4, alt-m1, alt-m3, alt-m6) ont été validées du premier coup.
- Pose incohérente d'un personnage vu de dos (« Dans le temps ») : corriger le geste seul ne suffit
  pas, changer l'angle (trois-quarts face) rend l'objet tenu lisible.
- Toutes les illustrations de l'app patient sont validées par Thibault le 2026-12-19.

## Les six fiches du 2026-12-22 (2026-12-23)

- Six scènes générées, validées par Thibault le 2026-12-23 sur la planche
  https://claude.ai/artifact/VeHrECCQYE3UkfHVFKc6ZN (source `planche-fiches/`) : `obtenir-substituts`,
  `duree-substituts`, `gestes-formes-orales`, `grossesse`, `alcool`, `cannabis`. Originaux : `images/app/scenes/`.
- Méthode : une conversation ChatGPT par image, avec la référence du personnage et une scène adoptée
  comme exemple de style. Aucune dérive du personnage ; cinq images bonnes du premier coup.
- Reprise : `cannabis-essai1`, main gauche paume vers nous avec le pouce du mauvais côté (vu par Thibault).
  Vérifier chaque main : droite ou gauche, paume ou dos, puis de quel côté tombe le pouce.
- Ouvrir les onglets ChatGPT un par un : cinq d'un coup ont donné une erreur de chargement.
