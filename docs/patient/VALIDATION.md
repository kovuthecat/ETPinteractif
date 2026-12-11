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

## P7/S6 — L3 : règles de l'objectif déclaré (2026-12-11)

Rien à l'écran dans cette session : à juger quand Mon parcours et Aujourd'hui les montreront (vague 4).

- [ ] Économies en euros : « par mois, au rythme de la semaine », arrondi à la dizaine, pour qui diminue ou prépare (suivi activé) ; cumul depuis la date d'arrêt, arrondi à l'euro, pour qui a arrêté (`src/patient/objectif/regles.ts`, `economies`). Le mode et les arrondis vous conviennent-ils ?
- [ ] Après « Plus tard », la carte « Où en êtes-vous ? » revient le lendemain (seuil inventé, marqué `// à revalider (Thibault)`).
- [ ] Le rappel de l'arrêt, une fois montré, reste visible le jour même jusqu'à une réponse, puis se tait 30 jours même sans réponse.
