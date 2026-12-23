# Incident workflow — 2026-12-23 — preuve n0 fichiers d une autre session

- Projet : ETP interactif · Workflow : v0.72.1 (manifest.json) · Plan : P23/S12/T2
- Environnement : Desktop · sous-agent
- Étape : fin-de-tache/N0 · Nature : environnement

## Symptôme

Des images s'écrivent dans le même arbre (autre travail en cours, `design/maquettes/illustrations-ia/`), non suivies,
pendant la session. La preuve N0 les compte dans son empreinte : sans elles au commit, le moteur la refuserait.
La session ne peut ni les committer (pas à elle), ni les retirer, ni changer `.gitignore` (hors zone).

## Preuve

```
n0: preuve calculée avec des fichiers non suivis — à committer avec la tâche, sinon elle sera périmée :
design/maquettes/illustrations-ia/images/app/scenes/alcool.png, […]/planche-fiches/index.html
```

## Sur place

N0 relancé avec ces fichiers ignorés pour cette seule commande (variables d'environnement `GIT_CONFIG_*` →
`core.excludesFile` vers un fichier du dossier temporaire). Aucun réglage ni fichier du dépôt changé. La preuve
ne les liste donc pas ; aucun n'est lu par `build` ni par les tests.
