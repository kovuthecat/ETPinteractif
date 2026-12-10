# VALIDATION.md — jugement humain en attente (N2 uniquement)

> Ce fichier ne contient que du N2 : jugement esthétique/UX/clinique. Ce qu'un navigateur peut
> constater seul (rendu correct, élément présent/absent, comportement d'écran) est du **N1** —
> vérifié par Claude via `/verif-visuelle`, jamais consigné ici. Cf. `WORKFLOW.md` §6.
> Plafond racine : 60 lignes (appliqué par hook). Portée : transverse + thème **tabac**.
> Diabète → `docs/diabete/VALIDATION.md` · Cardio → `docs/cardio/VALIDATION.md`.
> **Purge** : supprimer un bloc entièrement `[x]`. Un écran réécrit remplace ses anciens critères.

## Revue-prod-2026-07 (2026-07-21) — tabac + app patient

- [ ] RP1 : dans `patient/index.html`, chaque archétype d'outil (SI-ALORS, tirelire, checklist, minuteur,
      plan de secours, phrase de refus, journal, 4D, respiration) s'affiche à la place de la liste
      (pas de scroll) et fonctionne ; mobile (~375px) sans casse de la barre de navigation.
- [ ] RP2 : « Mon plan d'arrêt » réduit à stratégie/date + « Si j'ai un écart » ; le livret complet
      imprimé reste entier (substituts/situations/raisons/4D/contacts) ; « + autre » dans
      Composantes repris dans le livret.
- [ ] RP3 : QR (livret + fiches) ne promet plus de reprise personnalisée ; champs « + autre »
      validés au blur sans perte de saisie.
- [ ] RP4 : Composantes sans débordement/scroll horizontal ; cadran Motivation insensible au simple
      tap ; libellé Alimentation cohérent avec l'interaction ; « Voir l'effet » Traitements déclenché
      dès la classe choisie ; en-têtes alignés à onglets multiples.
- [ ] RP6 : silhouette « Ce que l'arrêt répare » allume l'organe sans clic ; tableau « Mes raisons »
      perçu comme zone d'ajout ; titres longs de la boîte à outils non tronqués.

## Enrichissement-visuel-2026-07 (2026-07-23) — écran de sélection de thème (transverse)

- [ ] Grille de 3 cartes (tabac/diabète/cardio) équilibrée desktop/tablette/mobile, icône-signature
      par thème, alignée en haut de carte (pas centrée/bottom).

## Sélection de thème + accueil (cadre transverse)

- [ ] Lisible à ~1 m : typographies larges, contrastes élevés, cibles cliquables ≥ 44 px.
- [ ] Couleurs sémantiques cohérentes (vert confort / rouge toxique / ambre vigilance / bleu nav) ;
      `prefers-reduced-motion` respecté.
- [ ] Zéro persistance côté consultation : recharger la page ramène à l'accueil.
- [ ] Aucun débordement horizontal sur écran large, tablette, mobile.

## P1/S9 — Focus, cibles, contraste (2026-10-08)

- [ ] Texte secondaire (descriptions de cartes, légendes) plus foncé : la hiérarchie avec le texte principal reste-t-elle lisible ? Anneau de focus à ~1 m visible ?

## P1/S5 et S7 — Tabac et app patient (2026-10-08)

- [ ] L'icône de repli de « L'horizon retrouvé » tient-elle à côté des illustrations des autres étapes ?
- [ ] Récapitulatif du Plan d'arrêt : lisible à ~1 m, densité acceptable ?
- [ ] App patient : place et formulation du bouton d'effacement des données, à l'accueil.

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
