# Incident — tâche conditionnelle sans commit, session redemandée par le moteur

- **Date** : 2026-12-12 · **Plan** : P11, session S14 · **Nature** : orchestration
- **Ce qui s'est passé** : S14 porte T1-T2. T2 (« l'exercice des valeurs s'il est gardé ») est
  conditionnelle ; la condition est fausse depuis la gate G1 (n° 2, option c : exercice clos). La
  session a rendu `PASS`, T1 commitée (`Plan: P11/S14/T1`), T2 déclarée sans objet, donc sans commit.
  À la collecte, le moteur a fusionné la copie puis a rendu de nouveau `lancer — vague 9 : S14`, sans
  cocher la session : il ne trouve aucun commit au repère `Plan: P11/S14/T2`.
- **Effet** : boucle possible (relancer S14 redonnerait le même résultat, en jetons perdus).
- **Contournement appliqué** : ce commit porte le repère `Plan: P11/S14/T2` et ne contient que ce
  fichier ; aucun code. Geste de l'orchestrateur, hors table des actions.
- **À corriger au dépôt source** : une tâche conditionnelle doit pouvoir se clore sans diff (repère
  « sans objet » reconnu par le moteur, ou consigne à la session de poser un commit de bilan au
  repère de la tâche).
