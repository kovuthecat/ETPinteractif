# VALIDATION — app patient (N2 uniquement)

> Jugement humain en attente (esthétique, UX, ton, clinique) pour l'app patient. Mêmes règles que
> `VALIDATION.md` à la racine : rien de ce qu'un navigateur constate seul, et un bloc entièrement
> `[x]` se supprime.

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

## P7/S7 — Gestes, points, niveaux et victoires : les règles (2026-12-11)

Rien à l'écran dans cette session : à juger quand « Mes victoires » existera (S14).

- [ ] Seuils des victoires, repris du doc (inventés, `src/patient/progression/victoires.ts`) : envies 1 · 5 · 10 · 25 · 50 · 100 ; outils (premier ; 3, 5, 8 différents ; un outil 10 fois) ; défis 1 · 3 · 5 · 10 ; journées sans tabac 1 · 3 · 7 · 15 · 30 ; écologie 100 · 500 · 1 000 · 5 000. La première vient-elle assez vite, les suivantes s'espacent-elles bien ?
- [ ] Deux libellés écrits sur le modèle du doc, qui ne les donnait pas mot pour mot : « Première journée sans tabac notée » (palier 1) ; « 1 000 cigarettes en moins : autant de mégots en moins. » (avec espace insécable).

## P7/S5 — Jalons corrigés (2026-12-11)

Relecture clinique des cinq jalons réécrits (arbitrage n° 9), un par un, pour la consultation et l'app patient à la fois. Avant / après, source de chaque affirmation et alternatives : `docs/patient/L3-tenir-ajouts.md` §R, « Les jalons corrigés ». Texte dans `src/content/tabac/jalons.ts` ; à l'écran : consultation, thème tabac, module « Ce que l'arrêt répare ». Les cinq autres jalons sont inchangés.

- [ ] 24 heures : « Le monoxyde de carbone est totalement éliminé. Les poumons commencent à évacuer le mucus et les résidus de fumée. » (infarctus retiré). Garder la phrase sur le mucus, que le rapport Q2 documente à 1 mois et non à 24 h, ou la retirer ?
- [ ] 48 heures : « Le goût et l'odorat reviennent peu à peu. » (terminaisons nerveuses retirées).
- [ ] 72 heures : « Respirer devient plus facile : les bronches se relâchent. » (énergie retirée). Garder « se relâchent », écrire « commencent à se relâcher » (Tabac Info Service), ou retirer la seconde moitié ?
- [ ] 5 ans : proposition (« … se rapproche de celui d'une personne n'ayant jamais fumé … diminue. », dans le code) ou alternative (« Entre 5 et 15 ans après l'arrêt, le risque d'accident vasculaire cérébral rejoint … », OMS Europe) ?
- [ ] 10 à 15 ans : proposition (« … se rapprochent de ceux des personnes n'ayant jamais fumé. », dans le code) ou alternative (« À 15 ans, le risque de maladie coronarienne rejoint … ; l'espérance de vie se rapproche peu à peu … ») ? Et « de moitié » pour le poumon, ou « environ de moitié » (OMS, rapport Q2) ?

## P7/S6 — L3 : règles de l'objectif déclaré (2026-12-11)

Rien à l'écran dans cette session : à juger quand Mon parcours et Aujourd'hui les montreront (vague 4).

- [ ] Économies en euros : « par mois, au rythme de la semaine », arrondi à la dizaine, pour qui diminue ou prépare (suivi activé) ; cumul depuis la date d'arrêt, arrondi à l'euro, pour qui a arrêté (`src/patient/objectif/regles.ts`, `economies`). Le mode et les arrondis vous conviennent-ils ?
- [ ] Après « Plus tard », la carte « Où en êtes-vous ? » revient le lendemain (seuil inventé, marqué `// à revalider (Thibault)`).
- [ ] Le rappel de l'arrêt, une fois montré, reste visible le jour même jusqu'à une réponse, puis se tait 30 jours même sans réponse.

## P7/S8 — Choisir et changer son objectif (2026-12-11)

À l'écran : Aujourd'hui (carte « Où en êtes-vous ? », puis le repère) et Mon parcours → « Changer d'objectif ». Textes : `src/patient/objectif/textes.ts`, ceux du doc non tranchés mot pour mot marqués `// à revalider (Thibault)`. N1 pas encore joué au navigateur (voir le bilan de `plans/P7/S8.md`).

- [ ] La carte se lit-elle comme une question et non comme un classement (trois réponses de même poids, chacune avec sa ligne) ?
- [ ] Les deux phrases de renvoi, dites une fois juste après la réponse, sonnent-elles comme un outil de plus et non comme une condition ?
- [ ] Les six phrases de passage (L3 §E), lues à l'écran ; « C'est noté. » dit dès que l'objectif est touché, avant « Valider ».
- [ ] Le lien « Changer d'objectif » au-dessus du carnet : se trouve-t-il sans se faire remarquer ?
- [ ] Formes écrites hors du doc : « Mon arrêt : aujourd'hui » (repère, le jour de l'arrêt), « …, aujourd'hui » / « dans 1 jour » (date prévue), « En ce moment » (écran Mon objectif), la ligne « Votre réponse n'a pas pu être enregistrée sur cet appareil : elle compte jusqu'à ce que vous fermiez l'app. ».
- [ ] « Depuis quand ? » propose la date d'arrêt déjà donnée quand il y en a une (aller-retour arrêté → diminue → arrêté), sinon aujourd'hui ; depuis « je prépare », la date prévue si elle est passée (§E). Le doc dit « aujourd'hui par défaut » pour « je diminue → j'ai arrêté » : garder la date d'origine, ou proposer aujourd'hui ?

## P7/S10 — Aujourd'hui prend l'initiative : la semaine, le jour choisi, le rappel (2026-12-11)

À l'écran : Aujourd'hui, sous le repère d'accueil, une seule carte à la fois (jour choisi, puis question de la semaine, puis rappel de l'arrêt). Textes : `src/patient/objectif/cartesSuivi.ts`, recopiés du doc, marqués `// à revalider (Thibault)`. N1 pas joué au navigateur (voir le bilan de `plans/P7/S10.md`).

- [ ] Le rappel de l'arrêt après 3 journées sans tabac déclarées : insistant ou juste ? (carte « Des journées sans tabac, c'est déjà s'entraîner… », « Préparer un arrêt » · « Pas maintenant »)
- [ ] La carte du jour choisi, date passée sans réponse : la même carte, sans un mot de plus. Pèse-t-elle ?
- [ ] Les trois réponses du jour choisi sont empilées pleine largeur, « J'arrête aujourd'hui » en bouton plein : cela pousse-t-il vers l'arrêt ? Faut-il trois boutons de même poids ?
- [ ] « Choisir une autre date » ouvre sur place le champ de date (avec « Je ne sais pas encore ») ; « Je diminue pour l'instant » ouvre « Mon objectif » sur « je diminue », qui redemande le chiffre.
- [ ] Question de la semaine : une seule question, pré-remplie avec la dernière réponse ; la phrase « C'est noté. Le dire chaque semaine… » reste affichée jusqu'à la sortie de l'écran, puis la carte disparaît. Le chiffre vaut au moins 1 (comme à la carte « Où en êtes-vous ? ») : une personne à 0 par jour passe par « J'ai arrêté ».
- [ ] Garde ajoutée hors de la règle de S6 : le rappel de l'arrêt ne se montre pas le jour même où « je diminue » vient d'être choisi (journées déjà déclarées, retour de « j'ai arrêté »), il vient dès le lendemain. À garder ?
