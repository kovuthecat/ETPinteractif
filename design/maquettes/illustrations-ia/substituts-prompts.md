# Substituts — images par étape générées par ChatGPT (série test)

Ces images remplacent les schémas multi-étapes `substitut-<forme>.png`. Chaque étape a son image.
L'app les fait défiler. La légende est portée par l'app : les images ne contiennent aucun texte.

Le style ne copie pas les illustrations existantes. Il dérive des jetons de l'app patient
(`src/styles/tokens.css`). Les étapes viennent de `src/content/tabac/substituts.ts`
(`bonnesPratiques`, et `erreurs` pour l'image « à éviter » du spray).

## Brief de style (envoyé une fois, en tête de conversation)

Je prépare une série d'illustrations pour une application d'aide à l'arrêt du tabac, destinée aux
patients. Chaque image montre UNE étape d'utilisation d'un substitut nicotinique. Les images défilent
une par une sur un téléphone, avec une légende écrite par l'application à côté.

Objectif de compréhension : un patient qui lit mal ou qui est fatigué doit comprendre le geste en
3 secondes, même sur une image de 320 pixels de large. Une seule idée par image. Le geste est montré
en grand, et le cadrage est serré sur ce qui compte (la main, la bouche, la peau).

Style, calé sur l'application :
- illustration éditoriale médicale douce, semi-réaliste et chaleureuse, rassurante, jamais
  dramatique ;
- anatomie juste : des mains à cinq doigts bien dessinés, des visages expressifs mais simples ;
- un contour fin brun très foncé (#2A1F19), des aplats doux et un très léger grain de papier, sans
  photoréalisme ni 3D brillante ;
- une palette limitée : fond papier crème chaud uni (#F9F3EA), peau naturelle, vêtements neutres
  (avoine, beige), bleu doux #2F6B85 pour les objets neutres, vert #5B9461 pour « le bon geste »,
  ambre #D9A441 pour l'attente ou le temps. Le rouge #B94A3A est réservé aux gestes à éviter ;
- un seul personnage récurrent dans toute la série, **non genré** : une personne adulte d'une
  cinquantaine d'années, d'apparence androgyne, cheveux courts châtain grisonnant, traits neutres, ni
  maquillage ni bijoux, haut ample couleur avoine ;
- un format carré 1:1, le sujet centré avec une marge, car l'image sera recadrée dans une carte à
  coins arrondis ;
- aucun texte, chiffre, lettre ni logo. Les produits sont génériques, sans marque.

## Étapes (une image chacune)

| # | Substitut | Étape (le message à faire comprendre) |
|---|---|---|
| patch-1 | Patch | Le matin au réveil, la personne pose un patch sur le haut de son bras et le lisse avec la paume. Lumière douce du matin. |
| patch-2 | Patch | Le patch reste en place jour et nuit : la personne dort paisiblement, le patch visible sur le bras. |
| patch-3 | Patch | Le lendemain matin, la personne pose le nouveau patch à un autre endroit (l'autre bras). L'ancien emplacement est marqué en pointillé. |
| gomme-1 | Gomme | La personne mâche lentement la gomme, quelques fois seulement, avec calme. |
| gomme-2 | Gomme | La personne « gare » la gomme contre l'intérieur de la joue et attend environ deux minutes (une petite horloge ambre, sans chiffres). |
| gomme-3 | Gomme | La personne recommence ce cycle « mâcher, puis garder contre la joue » pendant environ une demi-heure (deux flèches en boucle). |
| pastille-1 | Pastille | La personne place la pastille sous la langue ou contre la joue. Vue en coupe ou en transparence de la bouche, très lisible. |
| pastille-2 | Pastille | La personne laisse fondre la pastille en la déplaçant d'un côté à l'autre de la bouche, sans la croquer (flèche aller-retour). |
| sublingual-1 | Comprimé sublingual | La personne place le petit comprimé sous la langue (vue de face, langue relevée). |
| sublingual-2 | Comprimé sublingual | Bouche fermée et détendue, la personne laisse fondre le comprimé quelques minutes, sans croquer ni avaler. |
| spray-1 | Spray buccal | La personne tient le spray un peu de côté et pulvérise sur l'intérieur de la joue. |
| spray-2 | Spray buccal | La personne répartit le produit sur l'intérieur des joues en bougeant la langue, la bouche fermée. |
| spray-3 | Spray buccal | À ÉVITER : viser le fond de la gorge ou inhaler. Le même geste, marqué d'un symbole d'interdiction rouge #B94A3A. |
| vapoteuse-1 | Vapoteuse | La personne tire lentement une longue bouffée, détendue. |
| vapoteuse-2 | Vapoteuse | La personne espace ses bouffées, quelques minutes entre chacune (horloge ambre sans chiffres, posture calme). |

## Méthode

Une seule conversation ChatGPT, pour que le personnage et le style restent les mêmes d'une image à
l'autre. Le premier message porte le brief et la première image. Les suivants disent « même style,
même personnage », puis l'étape.

## Résultat (2026-12-19)

- 15 images dans `images/` (PNG 1254 px, ~2,3 Mo, tels que livrés) ; essais écartés suffixés `-essai1`
  ou `-rejet-genre`. Copies WebP 640 px (~45 Ko) dans `planche/img/`.
- Planche de jugement (carrousel par substitut, choix dans la page) :
  https://claude.ai/artifact/4UJhjGYjP4sLwe9L9eRWfH — source `planche/index.html`.
- Reprises qui valent règle pour une prochaine série : montrer l'objet (la gomme invisible ne se
  comprend pas) ; un encart rond en coupe pour tout ce qui se passe dans la bouche ; vert réservé au
  bon geste, jamais sur un geste à éviter ; fond crème uni sans décor ; personnage non genré nommé
  « la personne » dans chaque message.
- Envoi : par l'extension Pilote (T-056, T-057 du dépôt `extension-firefox`), un seul accord pour la
  série. Les messages réellement envoyés diffèrent un peu de `substituts-messages.md` (encarts ajoutés).
