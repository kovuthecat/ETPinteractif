# Plan P9 — Le compagnon sur maquette : neuf choix appliqués, animations passives   (rédigé par Opus)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-12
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
| [S3](S3.md) | T3 | Republication en Artifact et lien dans le brief | Sonnet | medium | — | S2 | `docs/patient/BRIEF.md` | [x] |
| [S4](S4.md) | T4 | Animations passives propres à chaque famille | Opus | high | — | S2 | `design/maquettes/compagnon.html` | [x] 2026-12-12 |
| [S5](S5.md) | T5 | Republication de la maquette corrigée et lien dans le brief | Sonnet | medium | — | S4 | `docs/patient/BRIEF.md` | [x] 2026-12-12 |
| [S6](S6.md) | T6 | La plante ondule seule : le sol et les racines restent fixes | Opus | high | — | S4 | `design/maquettes/compagnon.html` | [x] 2026-12-12 |
| [S7](S7.md) | T7 | Republication de la maquette corrigée une seconde fois | Sonnet | medium | — | S6 | `docs/patient/BRIEF.md` | [x] 2026-12-12 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1** : S1 (aucune dépendance, après la validation de P8).
  *Pourquoi maintenant* : les écrans de S2 posent les dessins ; les dessins d'abord évitent de composer des écrans autour de formes qui vont changer.
  - **S1** — Les trois familles passent au style d'aplats doux (deux ou trois teintes), gardent une même taille à chaque stade et ne changent que de forme. Deux compagnons par famille, et un catalogue de huit détails par famille : on verra six compagnons et vingt-quatre détails dans la page.
- **Vague 2** : S2 (après S1).
  *Pourquoi maintenant* : ce sont les écrans qui disent où le compagnon vit ; ils ne se composent qu'une fois les dessins arrêtés.
  - **S2** — Le compagnon est proposé en carte sur Aujourd'hui, « Plus tard » le range dans Mon parcours, il se place en tête sous les deux gestes, l'annonce de niveau reste sobre, Mon parcours masque les chiffres sans masquer le compagnon. Il respire et oscille doucement, sans rien demander à la personne. Quand tous les détails sont choisis, l'écran dit que le niveau monte sans rien débloquer.
- **Vague 3** : S3 (après S2).
  *Pourquoi maintenant* : la maquette doit être publiée pour que Thibault la voie ; c'est en la regardant qu'il a demandé la correction de la vague 4.
  - **S3** — La maquette est republiée au même lien, et le brief renvoie vers la nouvelle version.
- **Vague 4 — remédiation de S2 (ajoutée le 2026-12-12)** : S4 (après S3).
  *Pourquoi maintenant* : Thibault a demandé, en regardant la maquette republiée, une animation propre à chaque famille au lieu d'un mouvement commun ; la corriger avant son jugement lui évite de juger un rendu qui va changer.
  - **S4** — L'être vivant respire et se balance à peine, la plante oscille depuis sa base, la forme pulse sans bouger d'ensemble ; chaque famille a son mouvement, et le texte de la page le dit. Les gens qui préfèrent moins de mouvement voient toujours un compagnon immobile.
- **Vague 5** : S5 (après S4).
  *Pourquoi maintenant* : la maquette corrigée doit être publiée pour que Thibault la voie ; c'est en la regardant qu'il a signalé le défaut corrigé à la vague 6.
  - **S5** — La maquette corrigée est republiée au même lien, et le brief en donne la date.
- **Vague 6 — remédiation de S4 (ajoutée le 2026-12-12)** : S6 (après S5).
  *Pourquoi maintenant* : Thibault a vu, sur la maquette republiée, le sol et les racines de la plante onduler avec elle ; la corriger avant son jugement lui évite de juger un défaut connu.
  - **S6** — Seule la tige de la plante ondule depuis son pied ; le sol, la terre en coupe et les racines restent fixes, pour les deux plantes à tous les niveaux. L'être vivant et la forme ne changent pas.
- **Vague 7 — validation-humaine · validée** : S7 (après S6).
  *Pourquoi maintenant* : la maquette corrigée est ce que Thibault juge ; le jugement des neuf choix et des mouvements (`docs/patient/VALIDATION.md`, bloc P9) se rend à l'arrêt de cette vague, avant toute suite.
  - **S7** — La maquette corrigée est republiée au même lien, et le brief en donne la date. Thibault l'ouvre, regarde chaque famille bouger, et rend son jugement dans `docs/patient/VALIDATION.md`.
- **Vague 8 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de commits de code à rattraper : chaque session a commité les siens.
