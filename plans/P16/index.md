# Plan P16 — App patient : refonte de l'enveloppe (barre, accueil, envie, outils, parcours, sombre)

Workflow : v0.70.0
Preuve N0 : requise
Clos : 2026-12-15
Parallèle : oui

## Objectif d'ensemble
Coder la maquette validée le 2026-12-15 (`design/maquettes/patient-canevas.html`, choix dans
`docs/patient/BRIEF.md`, trois paragraphes datés du 2026-12-15). Seule l'enveloppe change : le contenu
médical, les règles et les textes validés restent ceux d'aujourd'hui. À la fin de ce plan, ce qui
n'est pas vrai aujourd'hui :
- la barre du bas a cinq cases, « Envie » au centre, visible depuis tous les espaces ; un toucher lance
  un exercice (le premier favori parmi les sept outils qui se lancent d'office, sinon Respirer) ;
- Aujourd'hui s'ouvre sur le chemin de pierres, montre une seule carte, et range le reste sous « Ensuite » ;
- Outils s'ouvre sur sept phrases à la première personne ; une situation montre « Maintenant », puis
  « Pour la prochaine fois » (le défaut D7 est réglé) ;
- un outil ouvert prend tout l'écran ; « J'ai terminé » est discret, puis plein à la fin de l'exercice ;
- Respirer passe d'un rythme à l'autre par un bouton, avec une bulle d'info par rythme, et se rouvre
  sur le dernier rythme choisi (D25 est réglé) ;
- Mon parcours est un chemin de pierres, les réglages sont derrière une roue, le compagnon est la
  figure principale, points et niveaux sont repliés ;
- l'app suit le mode sombre du téléphone ; la consultation est identique à aujourd'hui.

Ce plan **revient sur quatre décisions antérieures** : le compagnon « en tête sous les deux gestes »
(P10), les points et niveaux visibles d'office (choix du 2026-12-11), l'ordre de Mon parcours (P12),
le cadre commun des outils avec barre d'onglets (P11). S1 les consigne dans `docs/decisions/`.

Les données déjà enregistrées (favoris, objectif, progression, compagnon) se retrouvent telles
quelles : aucune clé n'est renommée ni migrée ; une seule clé s'ajoute (le rythme de Respirer).

Tu es arrêté quatre fois, après chaque lot visible, pour juger à l'écran ; à la vague 1 tu relis
aussi le texte des deux bulles de Respirer. Les mots nouveaux de la maquette (« Ensuite »,
« Maintenant », « Autre chose ? »…) sont posés marqués « à revalider » et listés à chaque arrêt ;
seules les sept phrases des situations sont validées (ta réponse du 2026-12-15).

**Risques du plan** :
- (comportemental, déclaré) Chaque session tourne sans navigateur : les preuves sont des tests de
  logique et de rendu en texte ; ce qui se voit (débordement à 360 px, pierre claire, bandeau) se
  juge à tes arrêts. Réfuté si un écran est cassé à l'arrêt : correctif dans la session concernée.
- (comportemental, déclaré) Les couleurs sombres dérivées des jetons doivent rester lisibles (rapport
  de contraste 4,5 au moins). Gardé par un test qui calcule les paires, couleurs en dur comprises ;
  l'agrément se juge à ton œil, vague 4. Réfuté à l'arrêt : seules les valeurs de la feuille sombre bougent.
- (comportemental, isolé) Respirer est aujourd'hui une fenêtre posée par-dessus l'écran ; S6 lui donne
  une forme « dans la page » derrière une option que seule l'app active. Réfuté si la consultation
  change : son test de rendu (`renduConsultation.test.tsx`) passe au rouge.
- (lisible, déclaré) Le texte des bulles de Respirer se sourcerait avec les rapports déjà au dépôt.
  Réfuté si S3 ne trouve pas de source : la bulle se réduit à décrire le rythme, sans dire d'intérêt,
  et S3 te le dit à l'arrêt.
- (lisible, déclaré) Entre S1 et S7, le bouton « Envie » ouvre encore l'ancien écran d'envie (curseur,
  puis situations) : état de passage voulu, dit à l'arrêt de la vague 1.

## Sessions
| Session | Tâches | Titre | Modèle | Effort | Env. | Dépend de | Zone modifiée | Statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [S1](S1.md) | T1-T3 | Décision écrite, barre du bas à cinq cases, Aujourd'hui en une carte | Opus | high | — | — | `docs/decisions/2026-12-15-app-patient-refonte-enveloppe.md` `DECISIONS.md` `src/patient/PatientApp.tsx` `src/patient/PatientApp.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/espaces/BarreOnglets.tsx` `src/patient/espaces/BarreOnglets.module.css` `src/patient/espaces/Aujourdhui.tsx` `src/patient/espaces/Aujourdhui.module.css` `src/patient/espaces/CheminDePierres.tsx` `src/patient/espaces/carteDuMoment.ts` `src/patient/espaces/carteDuMoment.test.ts` `src/patient/espaces/renduAujourdhui.test.tsx` `src/patient/progression/Annonce.tsx` `src/patient/pointDuJour/PointDuJour.tsx` `src/patient/compagnon/Compagnon.tsx` `src/patient/questions/QuestionRepartie.tsx` `src/patient/objectif/CartesSuivi.tsx` | [x] 2026-12-15 |
| [S2](S2.md) | T1-T2 | L'outil ouvert en plein écran, « J'ai terminé » discret puis plein | Opus | high | — | — | `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/situations/CadreOutil.tsx` `src/patient/situations/CadreOutil.module.css` `src/patient/situations/renduOutils.test.tsx` `src/features/tabac/boite-a-outils/VagueCraving.tsx` `src/features/tabac/boite-a-outils/outils-interactifs/MinuteurGuide.tsx` | [x] 2026-12-15 |
| [S3](S3.md) | T1 | Texte des deux bulles d'info de Respirer, sourcé | Sonnet | medium | — | — | `docs/patient/L3-respirer.md` | [x] 2026-12-15 |
| [S4](S4.md) | T1-T2 | Mon parcours en chemin de pierres, réglages derrière une roue | Opus | high | — | S1 | `src/patient/espaces/MonParcours.tsx` `src/patient/espaces/MonParcours.module.css` `src/patient/espaces/Reglages.tsx` `src/patient/espaces/Reglages.module.css` `src/patient/espaces/renduParcours.test.tsx` `src/patient/progression/CarteNiveau.tsx` `src/patient/progression/progression.module.css` `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` | [x] 2026-12-15 |
| [S5](S5.md) | T1-T2 | Situations : sept phrases, puis « Maintenant » et « Pour la prochaine fois » | Sonnet | high | — | S1, S2 | `src/patient/situations/PatientSituations.tsx` `src/patient/situations/PatientSituations.module.css` `src/patient/situations/phrases.ts` `src/patient/situations/phrases.test.ts` `src/patient/situations/renduOutils.test.tsx` `src/patient/outils/tempsOutils.ts` `src/patient/outils/tempsOutils.test.ts` | [x] 2026-12-15 |
| [S6](S6.md) | T1-T2 | Respirer : forme dans la page, bascule de rythme, bulles, rythme retenu | Sonnet | high | — | S1, S3 | `src/components/RespirationGuidee.tsx` `src/components/RespirationGuidee.module.css` `src/components/RespirationGuidee.test.tsx` `src/patient/respirer/rythme.ts` `src/patient/respirer/rythme.test.ts` `src/patient/respirer/textes.ts` | [x] 2026-12-15 |
| [S7](S7.md) | T1-T2 | L'envie en un toucher | Opus | high | — | S4, S5, S6 | `src/patient/navigation.ts` `src/patient/navigation.test.ts` `src/patient/PatientApp.tsx` `src/patient/outils/exerciceEnvie.ts` `src/patient/outils/exerciceEnvie.test.ts` `src/patient/envie/EcranEnvie.tsx` `src/patient/envie/EnteteEnvie.tsx` `src/patient/envie/envie.module.css` `src/patient/envie/textes.ts` `src/patient/envie/textes.test.ts` `src/patient/envie/rendu.test.ts` `src/patient/situations/PatientSituations.tsx` `src/patient/situations/CadreOutil.tsx` `src/patient/situations/CadreOutil.module.css` `src/patient/situations/renduOutils.test.tsx` `src/patient/situations/respiration.test.tsx` | [x] 2026-12-15 |
| [S8](S8.md) | T1-T2 | Mode sombre, dérivé des jetons actuels | Opus | high | — | S7 | `src/patient/sombre.css` `src/patient/sombre.test.ts` `src/patient/main.tsx` `patient/index.html` `src/patient/` | [x] 2026-12-15 |
| [S9](S9.md) | T1-T2 | Passe d'ensemble, documents à jour, jugements consignés | Sonnet | high | — | S8 | `docs/patient/BRIEF.md` `docs/patient/CARTE.md` `docs/patient/VALIDATION.md` `docs/backlog-revues.md` `PROJECT_MAP.md` `src/patient/` | [x] 2026-12-15 |

<!-- Statut : [ ] à faire · [x] fait, revue sans bloquant · [x]! fait, revue à bloquant non trié -->

## Ordonnancement
- **Vague 1 — validation-humaine · validée** : S1 · S2 · S3 (aucune dépendance, fichiers disjoints).
  *Pourquoi maintenant* : ce sont les trois choses qui n'attendent aucune de tes réponses de contenu ; la barre et le plein écran fixent le cadre dans lequel tout le reste se pose, et le texte des bulles doit être relu avant que Respirer soit touché.
  - **S1** — La barre du bas passe à cinq cases : « Envie » au centre, en bleu, « Outils » et « Parcours » en libellés courts. Aujourd'hui s'ouvre sur le chemin de pierres avec la date, montre une seule carte (celle du moment), puis « Noter une cigarette » et une ligne « Ensuite » qui déplie le reste ; « J'ai une envie de fumer » et le compagnon en tête n'y sont plus. « Envie » ouvre encore l'ancien écran d'envie, jusqu'à la vague 3.
  - **S2** — Un outil ouvert prend tout l'écran, sans barre du bas : on sort par « ‹ ». « J'ai terminé » est une petite pastille en bas, qui devient un bouton plein à la fin de l'exercice pour Regarder, les 4D, Bouger et Surfer (Respirer suit à la vague 3) ; pour les onze autres outils, il reste discret.
  - **S3** — Un document à relire en clinicien : la phrase de chacune des deux bulles de Respirer (5 s / 5 s et 4-7-8), avec sa source et les formulations écartées. Rien ne change dans l'app.
- **Vague 2 — validation-humaine · validée** : S4 (après S1) · S5 (après S1, S2) · S6 (après S1, S3).
  *Pourquoi maintenant* : chacune reprend un fichier que la vague 1 vient de stabiliser, et l'envie en un toucher a besoin des trois : le rangement des outils, la roue des réglages hors de son chemin, et Respirer capable de vivre dans la page.
  - **S4** — Mon parcours devient un chemin de pierres sous le même dessin qu'Aujourd'hui : la pierre claire dit le prochain pas, les pierres vertes ce qui est fait. Une roue en haut ouvre Mon profil, Mes données et À propos. Le compagnon est la figure de sa pierre ; points et niveaux se déplient d'un toucher. Les numéros d'aide restent visibles sur la page.
  - **S5** — Outils s'ouvre sur « Qu'est-ce qui se passe ? » et sept lignes avec icône ; chacune ouvre ses situations. L'écran d'une situation montre « Maintenant » (le premier outil avec « Démarrer », les autres en lignes), puis « Pour la prochaine fois » : sur Stress, Respirer est en tête et « Mes plans SI… ALORS… » est en bas.
  - **S6** — Rien de visible seul : Respirer sait désormais s'afficher dans la page plutôt qu'en fenêtre, passer d'un rythme à l'autre par un bouton, montrer la bulle d'info validée et retenir le dernier rythme choisi. Tu le verras à la vague 3 ; la consultation ne change pas.
- **Vague 3 — validation-humaine · validée** : S7 (après S4, S5, S6).
  *Pourquoi maintenant* : c'est le premier moment où le rangement des outils, le plein écran et le nouveau Respirer existent ensemble ; avant, « Envie » ne pouvait qu'ouvrir l'ancien écran.
  - **S7** — Un toucher sur « Envie » lance l'exercice : le premier favori parmi les sept outils lancés d'office, sinon Respirer (sur le dernier rythme choisi, avec son bouton de bascule et sa bulle). En haut, une échelle de 0 à 10 qu'on peut ignorer ; en bas, « Autre chose ? » avec d'autres exercices et « Dire ce qui se passe › » vers les sept phrases. À la fin, les mêmes questions qu'aujourd'hui, puis on revient à l'écran d'où l'on venait.
- **Vague 4 — validation-humaine · validée** : S8 (après S7).
  *Pourquoi maintenant* : le sombre se règle sur les écrans définitifs ; le faire plus tôt aurait obligé à le refaire après chaque vague.
  - **S8** — Téléphone réglé en sombre : fond brun très foncé, jamais noir, mêmes teintes ; les dessins gardent leurs couleurs sur un cartouche clair ; l'ambre de « Noter une cigarette » et des signes du manque ne change pas. En clair, rien ne bouge ; la consultation non plus.
- **Vague 5** : S9 (après S8).
  *Pourquoi maintenant* : c'est le premier moment où toute l'enveloppe est en place.
  - **S9** — L'ensemble relu de bout en bout par les tests et une lecture du code, les petits défauts corrigés, les autres listés ; les documents décrivent l'app telle qu'elle est (D7 et D25 fermés au backlog) ; ce qu'il te reste à juger au téléphone est dans `docs/patient/VALIDATION.md`.
- **Vague 6 — clôture** : contexte (`STATUS.md`, `TASKS.md`, `VALIDATION.md`) et push. Pas de
  commits de code à rattraper : chaque session a commité les siens.
