## 2026-12-09 — App patient sevrage : sous-projet autonome du dépôt, et feuille de route d'enrichissement

Brief : Hors périmètre v1 (profilage : exclusion limitée à la consultation) · Roadmap / Version 2 (feuille de route app patient ; compagnon IA reporté) · À éviter pour l'instant (profilage)
Règles : inchangées

### Ce que ça change

- **L'app patient devient un produit à part entière, sans quitter ce dépôt.** Elle aura son nom, son
  adresse web, son déploiement et son propre brief ; elle continue de partager avec la consultation
  les outils, les fiches et les illustrations du thème tabac. Une correction médicale se fait donc
  une seule fois pour les deux.
- **Elle doit servir deux usages** : prolonger une consultation (QR, livret) **et** être remise à un
  patient qui ne vous a jamais vu, par un autre soignant. Elle ne suppose donc jamais qu'une
  consultation a eu lieu.
- **Auto-tests libres, profil qui suggère.** Les tests (dépendance, raisons de fumer, motivation)
  sont facultatifs et refaisables. Leur résultat met en avant des outils, conseils et dossiers
  « pour vous » ; rien n'est verrouillé. L'exclusion « pas de profilage imposé ni de parcours
  auto-adaptatif » reste entière côté consultation, et reste vraie dans l'app sous cette forme :
  jamais imposé, jamais de parcours fermé.
- **Compagnon scripté seulement.** Des conseils situationnels écrits d'avance, choisis par règles à
  partir du profil et du carnet. Pas d'IA conversationnelle : elle est reportée (signal plus bas).
- **« Vidéos » = récits animés intégrés.** Des dossiers en écrans courts, illustrés, animés en
  SVG/CSS, avec quiz. Pas de fichier vidéo, pas de lien externe : tout marche hors-ligne.
- **Rien ne change aux invariants** : aucune donnée ne quitte l'appareil, aucun réseau au runtime,
  aucune dépendance runtime ajoutée, balance décisionnelle toujours écartée (R9).

Ce que tu verras : une app installable sur le téléphone, qui s'ouvre sans réseau, organisée en
quatre espaces (aujourd'hui · comprendre · mes outils · mon parcours), livrée lot par lot, chaque
lot étant utilisable seul. Revers assumés : pas de dialogue libre, pas de vraie vidéo avec voix, et
chaque lot à contenu médical attend ta validation avant câblage — c'est toi le goulot.

### Feuille de route (lots, dans l'ordre recommandé)

Chaque lot = un plan (`/nouveau-plan`). Un lot à contenu médical s'ouvre par la collecte de preuve
(skill `recherche-preuve-etp`) puis la gate G1 (validation Thibault du doc d'autorité).

| Lot | Ce que le patient gagne | Contenu médical à valider |
| --- | --- | --- |
| **L0 — Socle** | App installable et hors-ligne (manifest + service worker écrit à la main), navigation à 4 espaces, magasin de données versionné (profil, export, effacement), brief propre `docs/patient/`, URL définitive et QR réel | aucun |
| **L1 — Se comprendre** | Auto-tests, page « mon profil » expliquée, outil « mes motivations » (raisons, valeurs, importance/confiance — sans balance) | oui |
| **L2 — Agir** | Mémo substituts enrichi + « protocole d'exploration » (essayer, observer, ajuster avec repères de sous/surdosage), compagnon scripté relié au carnet et aux 13 outils | oui (le plus sensible) |
| **L3 — Tenir** | Gamification : jalons santé et économies, défis choisis, collection de victoires — tolérante au faux pas (jamais de compteur remis à zéro punitif) | léger (jalons de bénéfices) |
| **L4 — Apprendre** | Dossiers animés + quiz, par thème | oui (volume le plus gros) |
| **L5 — Diffuser** | Page « pour les soignants », kit de remise (QR, affichette), mentions légales, revue d'accessibilité | non |

Pourquoi cet ordre : L1 produit le profil dont L2 et L3 se nourrissent ; L4, le plus gourmand en
contenu à valider, peut avancer en parallèle dès L0 fait. Ordre contestable au plan : si la
diffusion presse, L5 remonte après L1.

### Base de méthodes visée (à confirmer par le circuit de preuve — rien ici n'est encore sourcé)

- **Auto-tests** : Fagerström (FTCD) et sa forme courte HSI, Cigarette Dependence Scale (CDS-12 /
  CDS-5), questionnaire de Horn (raisons de fumer — validation psychométrique plus faible, à
  présenter comme aide à la réflexion, pas comme mesure), Q-MAT (motivation à l'arrêt).
- **Motivations** : principes de l'entretien motivationnel (échelles importance/confiance,
  discours-changement), affirmation des valeurs.
- **Substituts** : recommandations HAS, revues Cochrane sur les substituts nicotiniques
  (association de formes, adaptation de dose).
- **Compagnon et outils** : intentions d'implémentation (« si… alors… », déjà en place), gestion de
  l'envie, prévention de la rechute (le faux pas n'est pas la rechute).
- **Gamification** : théorie de l'autodétermination (autonomie, compétence, lien) ; preuve
  d'efficacité propre limitée — à dire honnêtement dans le doc d'autorité.

### Alternatives écartées

- Projet indépendant (nouveau dépôt) — écarté : outils et contenus copiés puis divergents.
- IA cadrée dès maintenant — écartée : backend, coût, propos de santé hors de l'appareil.
- Liens vidéo externes / fichiers vidéo embarqués — écartés : réseau, ou poids et production.
- Parcours guidé imposé à l'entrée — écarté : barrière, et contraire au « choix libre ».

### Idée reportée

Compagnon IA cadré → `PROJECT_BRIEF.md`, Version 2. Signal de réouverture : le compagnon scripté
est en usage réel et des patients butent sur ses limites, **et** un cadre d'hébergement conforme
aux données de santé est identifié.

### Impact IA

Les plans de lots lisent ce fichier. Le code neuf vit sous `src/patient/` ; le contenu partagé reste
sous `src/content/tabac/`. Le bundle patient n'importe toujours aucun module de consultation.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | demande du 2026-12-09 ; app actuelle : 4 écrans, ni test, ni profil, ni jalon |
| résultat visé | READY | feuille de route ci-dessus, 4 arbitrages tranchés par Thibault |
| vérification | READY | par lot : N0 (tests de logique : scores, règles du compagnon, jalons) + G1 contenu |
| périmètre | READY | `src/patient/**`, `src/content/tabac/**`, `patient.html`, `vite.config.ts` |
| cohérence | OPEN | trois points, ci-dessous |

`OPEN` restantes :

1. **Droits d'usage des questionnaires** (CDS, Horn, Q-MAT, versions françaises validées) —
   *recherche* (`lecteur-doc` / circuit de preuve), à lever avant le plan L1.
   **Levé le 2026-12-09 par décision de Thibault** : la recherche n'a trouvé aucune autorisation écrite
   (`docs/patient/droits-questionnaires.md`) ; Thibault décide de les utiliser en considérant l'usage
   admis, et en prend la responsabilité. Tous ne seront pas retenus : le CDS est privilégié pour la
   dépendance (il reprend les questions utiles d'autres tests). Choix des tests : au cadrage de L1.
   **Précision du même jour** : tests retenus CDS, Horn, Q-MAT (Fagerström abandonné). Ils ne sont
   pas forcément repris tels quels : leurs questions peuvent être intégrées en tout ou en partie, à
   différents endroits de l'app, sous forme interactive. Conséquence à tenir au plan : un score validé
   n'existe que si tous les items d'un test sont posés dans leur formulation d'origine ; une reprise
   partielle donne des repères par réponse, pas un score.
   **Forme arrêtée (Thibault, 2026-12-09) — mixte** : les questions des tests sont réparties dans
   l'app, et la personne peut aussi choisir de passer un test en entier dans une section dédiée. Les
   deux voies alimentent **le même moteur** (une réponse par item, d'où qu'elle vienne). Le score
   global importe peu : il n'est affiché que si la personne a choisi de faire le test sous sa forme de
   test. Le profil et les suggestions se fondent sur les réponses, pas sur le score.
2. **Statut réglementaire du « protocole d'exploration »** : un outil qui suggère une dose
   personnalisée peut relever du règlement européen sur les dispositifs médicaux (logiciel DM). En
   rester à des repères généraux et à l'auto-observation l'évite probablement — *recherche* puis
   *décision* (Thibault), à lever avant le plan L2.
   **Levé le 2026-12-09 par décision de Thibault** : l'outil ne suggère pas de dose, il explique
   seulement comment la moduler. À tenir au plan L2 : aucun calcul, aucune dose proposée, aucune règle
   du compagnon qui aboutisse à un chiffre.
   **Précisé le même soir, après la collecte de preuve** (`docs/patient/L2-agir.md` §H) : l'app
   explique l'ajustement par quart ou demi-patch et le retrait ou la diminution du patch au coucher
   en cas de mauvaise tolérance nocturne — des recommandations de modulation dans un sens ou dans
   l'autre, jamais une dose. Thibault juge les RCP trop restrictifs et déconnectés de l'usage réel et
   des recommandations (HAS 2014) ; la découpe est hors AMM, assumée sous sa responsabilité. Les règles
   du compagnon font remonter des fiches et des outils génériques, sans constat sur la personne.
3. **Nom de l'app et hébergement/URL** — *décision* et *tâche* (Thibault), à lever pendant L0.

### Amendement du 2026-12-09 — arbitrages rendus au découpage de L0 (plan `plans/P2/`)

La `OPEN` n° 3 (nom et hébergement) est levée ainsi, par Thibault :

- **Hébergement : sous-chemin du déploiement existant**, `https://etp-interactif.vercel.app/patient/`,
  pour le développement et le test par des collègues. L'adresse à remettre à de vrais patients se
  décidera au moment de la diffusion (une app publiée sur un store sera peut-être plus simple). L0 ne
  livre donc pas une « URL définitive » mais une **adresse de test réelle**, et un QR qui y mène.
- **Nom : provisoire.** « Mon aide à l'arrêt » reste en place en attendant un nom plus accrocheur ; il
  vit dans un seul fichier (`src/patient/identite.ts`) pour se changer en une édition.
- **Import d'une sauvegarde : remplacement** des données présentes, après confirmation — pas de fusion.
- **Mise à jour de l'app installée : au prochain lancement** (jamais en cours d'usage).
- **Outil `qrcode` en devDependency** : il sert au seul script qui régénère l'image du QR, et n'entre
  jamais dans l'app livrée (exception d'outillage de l'invariant 3).
- **Entrée déplacée** : `patient.html` devient `patient/index.html`, pour que le mode hors-ligne se
  limite au dossier `/patient/` et ne touche jamais la consultation.
