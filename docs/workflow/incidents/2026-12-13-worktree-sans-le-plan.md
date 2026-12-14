# Incident workflow — 2026-12-13 — worktree sans le plan

- Projet : ETPinteractif (copie isolée agent-ac359b93c40436d5d) · Workflow : v0.70.0 (manifest.json) · Plan : P14/S1/T1
- Environnement : sous-agent en worktree isolé (vague parallèle), session cloud
- Étape : lancement de la session : ouverture de plans/P14/S1.md · Nature : environnement

## Symptôme

La copie isolée ouverte pour la session (branche `worktree-agent-ac359b93c40436d5d`) ne contenait pas
`plans/P14/` : `plans/P14/S1.md` introuvable au premier geste. Le worktree partait de `0d8f644`
(`origin/main`, plan P13), alors que le plan P14 vit sur la branche de l'orchestrateur
`claude/eager-lamport-947kt0` (`index.md` le déclare : « Ce plan vit sur la branche
`claude/eager-lamport-947kt0`, pas sur `main` »). Second manque, du même lancement : pas de
`node_modules` dans la copie, N0 rouge d'emblée (`Cannot find type definition file for 'node'`).

## Preuve

- `git log --oneline -1` au lancement : `0d8f644 plan(P13): …` ; `git branch -a --contains 4a5c04b`
  (commit du plan P14) : `claude/eager-lamport-947kt0` seulement.
- `git merge-base --is-ancestor HEAD claude/eager-lamport-947kt0` : vrai (avance rapide possible).
- Premier `node .claude/workflow/bin/n0.mjs` : build et test FAIL faute de dépendances installées.

## Sur place

Avance rapide de la branche du worktree sur `claude/eager-lamport-947kt0` (`git merge --ff-only`,
15 commits, aucun conflit possible), puis `npm ci`. La session a ensuite déroulé S1 normalement. À
corriger côté moteur : ouvrir la copie isolée depuis la branche qui porte le plan (celle de
l'orchestrateur), pas depuis `origin/main`, et y installer les dépendances (ou le dire au prompt).

**Récidive, P14/S2** (copie `agent-a864af4022360d3ed`, vague 2) : même départ de `0d8f644`, sans
`plans/P14/` ni `node_modules` ; même remède (`git merge --ff-only claude/eager-lamport-947kt0`,
avance rapide jusqu'à `8314ffa`, puis `npm ci`). Le défaut moteur n'est donc pas ponctuel : il touche
chaque copie isolée de ce plan.
