# Incident workflow — 2026-12-18 — arbre sale bloque push

- Projet : ETP interactif · Workflow : v0.71.0 (manifest.json) · Plan : P18/S4
- Environnement : Desktop · sous-agent
- Étape : orchestrer-plan/collecte S4 · Nature : orchestration

## Symptôme

- Après la collecte de S4 (fusion, coche, N0 committé, push OK), le moteur rend `question` : « arbre non commité : impossible de pousser ».
- Fichier en cause au moment du blocage : `.claude/journal-modeles.jsonl` (une ligne ajoutée par un hook de changement de modèle).
- Le journal était déjà modifié au démarrage de la session (`git status` du contexte initial) et n'avait pas été committé.
- Les collectes de S2 et S3 n'ont pas bloqué : leur sortie moteur ne montre pas la question.

## Preuve

```
git status --short
 M .claude/journal-modeles.jsonl
 M src/features/tabac/boite-a-outils/outils-interactifs/__snapshots__/renduConsultation.test.tsx.snap
```

Le snapshot n'avait qu'un écart de fins de ligne : `git diff --ignore-cr-at-eol` vide.
Moteur (sortie) : `question — arbre non commité : impossible de pousser sans perdre ou masquer ce diff`.

## Sur place

Première occurrence (après S4) : journal committé par l'utilisateur (`afd8bfa`), snapshot restauré (`git checkout --`), relance OK.
Deuxième occurrence (après S5) : seul le snapshot est modifié, fins de ligne seules ; restauré (`git checkout --`), relance OK. Le journal ne bouge pas cette fois.
Troisième (après S6) et quatrième (à la clôture) : même cause, même remède. Pas de blocage après S7 ni S8.
Cause probable : chaque blocage suit la ligne « N0 de S<k> vert » du moteur, donc le `vitest` du N0 réécrit ce `.snap` en CRLF juste avant le push. À corriger côté moteur (restaurer ou ignorer les fichiers réécrits en fins de ligne) ou par `.gitattributes`.
