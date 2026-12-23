# ROADMAP.md

Dernière mise à jour : 2026-12-23 — `clôture P23`

## Vision

Un **support d'ETP interactif et non-linéaire** pour la consultation, sobre et visuel, où le soignant
illustre ses explications module par module. Multi-thèmes à terme ; premier thème = sevrage tabagique.

## Phase 0 — Cadrage (en cours)

- [x] Décisions structurantes (usage, navigation, données, stack) — voir `DECISIONS.md`
- [x] Création des fichiers de contexte
- [ ] Cadrage précis du **contenu des modules** (voir `docs/contenu-modules.md`)
- [ ] Choix de l'identité visuelle / ton (sobre, clinique, rassurant)

## MVP (Phase 1)

- [ ] Scaffolding Vite + React + TS, organisation feature-first par module
- [ ] **Carte/menu central** des modules (non-linéaire, libre)
- [ ] **Moteur de module générique** (coquille réutilisable : titre, contenu interactif, retour à la carte)
- [ ] Modules cadrés (détail dans `docs/contenu-modules.md`), interactifs à manipulation libre :
  - [ ] Les composantes de l'addiction (carte d'orientation)
  - [ ] La nicotine : cinétique & seuils (bac à sable — preuve de concept)
  - [ ] Utilisation des substituts & titration du patch (toutes formes + vapoteuse)
  - [ ] La nicotine n'est pas le toxique
  - [ ] Le piège du soulagement
  - [ ] Gérer le craving (4D)
- [ ] Build statique + test hors-ligne sur tablette

## Version 1

- [ ] Modules complémentaires (bénéfices de l'arrêt, gestion du craving, balance décisionnelle,
      économies, vapotage, rechute…) — cf. `docs/contenu-modules.md`
- [ ] Sources médicales affichables par module (références HAS / Tabac Info Service)
- [ ] Fiche récap **imprimable et éphémère** (non stockée) à remettre au patient (optionnel)

## Version 2 / idées futures

- [~] **2e thème ETP — diabète** : moteur multi-thèmes livré et thème scaffoldé (2026-07-08, vide,
      `enConstruction: true`) ; cadrage clinique en cours avec Thibault (cf. `docs/diabete/00-global.md`,
      4/8 modules déjà spécifiés) ; reste à finaliser les modules 5-8, transmettre à Claude Design puis
      implémenter les modules.
- [ ] Mode plein écran / présentation
- [ ] Accessibilité renforcée (gros contrastes, taille de police réglable)

## App patient « En chemin » — version de test CPTS

Jalon et ordre des lots : `PROJECT_BRIEF.md` (« Roadmap / jalons ») et les décisions qu'il cite.

- [x] Illustrations validées le 2026-12-19 intégrées dans l'app patient — livré P20 (2026-12-19)
- [x] Noter une pensée-piège sur le moment (envie, carnet) + libellé de l'échelle d'envie — livré P21 (2026-12-20) (`docs/decisions/2026-12-20-app-patient-noter-pensee-sur-le-moment.md`)
- [x] Corrections de l'audit du 2026-12-22 (textes cliniques, écrans, sources, fiches à relire) — livré P22 (2026-12-22) (`docs/decisions/2026-12-22-app-patient-corrections-audit.md`)
- [x] Corrections avant la présentation à la CPTS (sécurité, langage, moments clés, page soignants) — livré P23 (2026-12-23) · `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`
- [ ] Après la présentation : écran « Pour mon rendez-vous », tentatives passées, craintes plus directes, pas à 1, 3 et 6 mois, taille du texte réglable, lecture plus facile — cadré → `docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`
- [ ] À proposer à la CPTS comme la suite : annuaire local et pilote — à cadrer après la séance

## Critères avant ajout de feature

- Complexité proportionnée, maintenance acceptable, contexte projet maîtrisé.
- Découpable en tâches Claude Code ciblées, documentable dans `PROJECT_MAP.md`.
- Ne casse pas la généricité multi-thèmes ni le principe « zéro donnée stockée ».

## À éviter pour l'instant

- Stockage de données patient, comptes, suivi longitudinal.
- Parcours auto-adaptatif / profilage imposé.
- Dépendances lourdes (frameworks d'animation complexes) tant que du CSS/SVG simple suffit.
