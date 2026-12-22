# App patient : corrections de l'audit du 2026-12-22 (textes cliniques et écrans)

Brief : inchangé
Règles : inchangées

- Date : 2026-12-22
- Statut : décidée (Thibault, sur maquette, le 2026-12-22) ; textes validés en G1 le même jour (voir « Maquette — retour »)
- Périmètre : app patient « En chemin » seule. La consultation est hors revue (Thibault, 2026-12-22).

## Ce que ça change

- **Toucher « Envie » lance l'exercice de respiration sans autre geste.** L'échelle d'envie ne change pas.
- **Aujourd'hui** montre une seule carte « Ensuite » et un lien « Voir le reste », à la place du tiroir.
- **La présentation passe de six écrans à trois** ; des bulles, vues une fois, expliquent le reste sur place.
- **Six noms changent**, « Mon parcours » se dit pareil partout, la barre du bas dit « Accueil ».
- **« Une question pour mieux vous connaître »** n'est plus posée que sur Aujourd'hui.
- **Mon parcours** passe à trois rubriques.
- **Sept textes cliniques** sont corrigés ou ajoutés (patch, trop de nicotine, médicaments, vapoteuse,
  humeur, accueil), les **questionnaires** rendent leur résultat en mots, et chaque dossier et fiche
  **cite ses sources**.
- **Cinq fiches** sont préparées en document à relire ; elles n'entrent pas dans l'app par ce plan.

Rien ne change pour la consultation. Les données restent sur l'appareil.

## Pourquoi

Audit du 2026-12-22, joué au navigateur à 360 × 640 (parcours « Je prépare un arrêt ») et relu dans
le code pour le contenu. Trois constats portent la décision :
- l'app dit « ni dose ni avis médical » et propose pourtant d'ajuster un patch par quarts, sans butée ;
- plusieurs phrases sont plus affirmatives que les données (« sans danger », vapoteuse, humeur vue
  comme risque seulement), et les médicaments sur ordonnance ne sont jamais cités ;
- l'entrée dans l'app est longue (six écrans), le tiroir « Ensuite » se lit mal, et des noms voisins
  désignent des choses différentes.

## Maquette — retour (Thibault, 2026-12-22)

Maquette : `design/maquettes/audit-2026-12.html` (Artifact
https://claude.ai/artifact/J9dCAPWLdBECLVWacuW744).

### Écrans

1. **Envie** : l'exercice part seul à l'ouverture (A).
2. **Échelle d'envie** : inchangée, onze cases sur une rangée (C).
3. **Aujourd'hui** : une seule carte « Ensuite » et un lien « Voir le reste » (A).
4. **Présentation** : trois écrans — bienvenue et vie privée, « Où en êtes-vous ? », « Où trouver de
   l'aide » (A). « Je ne sais pas encore » à côté de « Valider ». Remarque : « A avec peut-être
   d'autres bulles d'explication ? » — retenu : trois bulles, chacune vue une seule fois, à la
   première arrivée sur Aujourd'hui (le bouton « Envie »), sur Comprendre (ce qu'on y trouve) et sur
   Mon parcours (la roue, où l'on efface ses données). Choix pris au cadrage du plan, à juger au téléphone.
5. **Noms** (tous retenus) : « Mes substituts » → « Les six formes » · « Bien utiliser mes substituts »
   → « Ajuster au quotidien » · « Les fiches » → « Situations courantes » · « Les dossiers » → « Pour
   comprendre » · « Mon parcours » partout dans les titres et les textes (la barre : voir point 8) · « Donner mon chiffre de la semaine » →
   « Combien de cigarettes par jour cette semaine ? ».
6. **« Une question pour mieux vous connaître »** : un seul emplacement, Aujourd'hui (A).
7. **Mon parcours** : trois rubriques (Mon objectif · Mon carnet · Ce que j'ai fait), défi et
   compagnon en cartes repliées, décor décalé sous le titre (A).
8. **Barre du bas** : « Accueil · Comprendre · Envie · Outils · Parcours », libellés à 13 px (A).
   Les planches 5 et 8 se croisent : la dernière case dit « Parcours » (planche 8, dessinée à
   l'échelle) et l'écran qu'elle ouvre s'intitule « Mon parcours ». Choix pris au cadrage, à juger.

### Textes (G1)

9. **Accueil**, validé. Écrit « Elle ne fixe pas **la** dose : elle vous aide à l'ajuster, avec votre
   soignant. » (« la » au lieu de « votre » : le contrôle des textes de l'app interdit « votre
   dose », tournure d'observation). Suivi de « Elle ne remplace pas un professionnel de santé. »
10. **Phrase d'entrée d'« Ajuster mon patch »** : pas d'ajout.
11. **Butée**, après **trois** hausses de suite, reformulée par Thibault : « Vous pouvez en parler à un
    soignant si vous avez besoin d'aide pour ajuster. »
12. **Découpe**, reformulée par Thibault : « La plupart des patchs se découpent, mais certains font
    exception : demandez à votre pharmacien. »
13. **Trop de nicotine**, validé : « En avoir trop est rare. Les signes sont désagréables et passent
    en revenant à l'étape précédente. Les signes qui demandent un avis rapide sont dans « Les
    limites ». »
14. **Médicaments**, validé : « Il existe aussi des médicaments sur ordonnance pour arrêter de fumer.
    Votre médecin peut vous dire s'ils vous conviennent. » Aucun nom de molécule ni de marque.
15. **Vapoteuse**, validé, après la phrase actuelle : « Beaucoup de personnes qui arrêtent ainsi
    continuent de vapoter longtemps. Le but final reste de se passer aussi de la vapoteuse, sans se
    presser. »
16. **Humeur**, validé, à la place de la première phrase : « Les premières semaines, l'humeur peut
    être plus fragile : c'est un signe de manque, et il passe. Ensuite, les personnes qui ont arrêté
    se sentent en général moins anxieuses et moins tristes qu'avant. » La suite et le 3114 restent.
    Le 3114 sort de la présentation ; il reste dans « À propos » et après « Très mal ».
17. **Questionnaires** (quatre principes retenus) : CDS-12 rendu en mots ; Horn en exploration, deux
    dimensions dominantes, sans « sur 15 » ; le délai avant la première cigarette dit comme repère ;
    question 0–100 réécrite « À quel point vous sentez-vous dépendant(e) de la cigarette ? », curseur
    sans valeur posée. Les phrases de restitution restent à écrire : elles seront à relire.
18. **Sources** : une ligne « D'après : … » en fin de chaque dossier et fiche ; une page « Sources »
    dans « À propos ».
19. **Fiches à préparer** (les cinq) : obtenir ses substituts · durée du traitement · gestes des
    formes orales · grossesse · alcool et cannabis.

## Ce qui reste hors de cette décision

- Les phrases des trois bulles, des restitutions de questionnaires et des cinq fiches n'ont pas été
  relues : elles se relisent après coup (`docs/patient/VALIDATION.md`, et le document des fiches).
- Aucune requête OpenEvidence n'est accordée par cette décision.
- Non retenus de l'audit : dose de départ et plafond du patch, test de Fagerström entier.

## Suite

`/nouveau-plan` (P22).

## État final de la grille

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | audit du 2026-12-22, constats listés dans « Pourquoi » |
| résultat visé | READY | les huit points de « Ce que ça change » |
| vérification | READY | tests de rendu et de logique + N1 au navigateur à 360 × 640 + N2 au téléphone |
| périmètre | READY | app patient seule ; consultation gardée par son instantané |
| cohérence | READY | maquette tranchée et G1 des textes, Thibault, 2026-12-22 |
