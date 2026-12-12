# Plan P8 — Maquette du compagnon de l'app patient   (rédigé par Opus)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-12
Parallèle : oui

## Objectif d'ensemble
Te mettre sous les yeux le compagnon décidé le 2026-12-12, pour que tu tranches sur pièce ce que la
décision a laissé ouvert : le style des dessins, le nombre de compagnons par famille, la taille du
catalogue de détails, la place du compagnon à l'écran et les trois propositions de Claude (choix
jamais imposé, compagnon visible même chiffres masqués, ce qui se passe quand tous les détails sont
choisis). À la fin de ce plan, une page de maquette publiée montre les trois familles dans leurs cinq
stades, leurs détails et leurs moments dans l'app, avec tes cases à cocher et « Copier mes choix ».
Ce plan ne touche pas à `src/` : tes choix seront l'entrée du plan du code.

**Risques du plan** :
- (comportemental, déclaré) On suppose que des dessins SVG faits par Claude peuvent porter
  l'attachement que vise la décision. Ce serait réfuté si tu juges les trois styles trop pauvres pour
  ça. Le choix te reviendrait alors (illustrateur, ou jeu de dessins sous licence libre), par une
  décision écrite avant le plan du code.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Dessiner les compagnons | Opus | high | — | — | `design/maquettes/compagnon.html` | [x] 2026-12-12 |
| [S2](S2.md) | T1 | Le compagnon dans l'app, et publication | Opus | high | — | S1 | `design/maquettes/compagnon.html` `docs/patient/BRIEF.md` | [x] 2026-12-12 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance).
  *Pourquoi maintenant* : les écrans de S2 posent les dessins de S1 ; dessiner d'abord évite de
  composer des écrans autour de formes provisoires. Le parallèle activé reste donc sans effet ici.
  - **S1** — Les dessins du compagnon, dans un fichier de maquette pas encore publié : trois styles
    à départager, les trois familles (être vivant, plante, forme abstraite) dans leurs cinq stades,
    un ou deux compagnons par famille, et un catalogue de détails à choisir après le niveau 5. Tu les
    verras à la vague suivante, dans la page publiée.
- **Vague 2 — validation-humaine · validée** : S2 (après S1).
  *Pourquoi maintenant* : c'est la page que tu coches ; tout ce que tu as à juger y est réuni, pour
  un seul arrêt.
  - **S2** — La page complète, publiée et ouverte pour toi. Aux dessins s'ajoutent les écrans : la
    carte qui propose un compagnon (avec « Plus tard »), sa place sur Aujourd'hui, l'annonce « il a
    grandi », le choix d'un détail après le niveau 5, l'écran après une cigarette notée, le
    changement de compagnon et les chiffres masqués dans Mon parcours. Le lien est noté dans le brief
    de l'app patient.
- **Vague 3 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
