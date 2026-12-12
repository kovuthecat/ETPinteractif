# Plan P9 — Le compagnon sur maquette : neuf choix appliqués, animations passives   (rédigé par Opus)

Workflow : v0.70.0
Preuve N0 : requise
Parallèle : oui
Dépend de : P8 (validation de la vague 2 à donner)

## Objectif d'ensemble
Appliquer à la maquette `design/maquettes/compagnon.html` les neuf choix tranchés par Thibault le 2026-12-12, et ajouter les petites animations passives du compagnon (il respire, il oscille). À la fin, la page publiée montre le compagnon tel que la décision le veut : deux compagnons par famille dans un style d'aplats, huit détails par famille, la carte « Plus tard », la place en tête sous les deux gestes, l'annonce sobre, les chiffres masqués dans Mon parcours, et le message quand tous les détails sont choisis. Ce plan ne touche pas à `src/`. Les choix sont dans `docs/decisions/2026-12-12-app-patient-compagnon-choix-de-la-maquette.md`.

**Risques du plan** :
- (comportemental, déclaré) On suppose que deux compagnons par famille se distinguent assez à un mètre pour un vrai choix. Ce serait réfuté si Thibault ne les différencie pas à l'écran ; le choix reviendrait alors à un nouveau dessin, pas à un nouveau plan.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1 | Dessins : style, croissance, six compagnons, huit détails | Opus | high | — | — | `design/maquettes/compagnon.html` | [x] 2026-12-12 |
| [S2](S2.md) | T2 | Écrans, animations passives et message des détails épuisés | Opus | high | — | S1 | `design/maquettes/compagnon.html` | [x] 2026-12-12 |
| [S3](S3.md) | T3 | Republication en Artifact et lien dans le brief | Sonnet | medium | — | S2 | `docs/patient/BRIEF.md` | [ ] |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance, après la validation de P8).
  *Pourquoi maintenant* : les écrans de S2 posent les dessins ; les dessins d'abord évitent de composer des écrans autour de formes qui vont changer.
  - **S1** — Les trois familles passent au style d'aplats doux (deux ou trois teintes), gardent une même taille à chaque stade et ne changent que de forme. Deux compagnons par famille, et un catalogue de huit détails par famille : on verra six compagnons et vingt-quatre détails dans la page.
- **Vague 2** : S2 (après S1).
  *Pourquoi maintenant* : ce sont les écrans qui disent où le compagnon vit ; ils ne se composent qu'une fois les dessins arrêtés.
  - **S2** — Le compagnon est proposé en carte sur Aujourd'hui, « Plus tard » le range dans Mon parcours, il se place en tête sous les deux gestes, l'annonce de niveau reste sobre, Mon parcours masque les chiffres sans masquer le compagnon. Il respire et oscille doucement, sans rien demander à la personne. Quand tous les détails sont choisis, l'écran dit que le niveau monte sans rien débloquer.
- **Vague 3 — validation-humaine** : S3 (après S2).
  *Pourquoi maintenant* : la maquette republiée est ce que Thibault juge ; le jugement des neuf choix (`docs/patient/VALIDATION.md`, bloc P9) se rend à l'arrêt de cette vague, avant toute suite.
  - **S3** — La maquette est republiée au même lien, et le brief renvoie vers la nouvelle version. Thibault l'ouvre et rend son jugement dans `docs/patient/VALIDATION.md`.
- **Vague 4 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits de code à rattraper : chaque session a commité les siens.
