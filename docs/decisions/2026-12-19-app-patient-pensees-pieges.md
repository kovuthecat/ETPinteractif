# App patient : l'outil « Mes pensées-pièges »

Brief : inchangé — le brief de l'app patient, `docs/patient/BRIEF.md`, est mis à jour par P19/S3
Règles : inchangées

- Date : 2026-12-19
- Statut : décidée (Thibault : option A le 2026-12-19, G1 du doc d'autorité et choix sur maquette le même jour)
- Plan : `plans/P19/index.md`

## Contexte

La lecture du livre d'Allen Carr (2026-12-18) a montré que l'app est riche en TCC comportementale et
presque vide de TCC cognitive. Deux requêtes OpenEvidence (`docs/evidence-tabac/2026-12-18-*`) ont
établi : quatre familles de pensées (anticipatoires, soulageantes, permissives, sur l'envie) ; aucun
essai d'un module « pensée → réponse préparée » seul ; appui le plus proche, le format « si… alors »
et l'acceptation de l'ACT par application ; défusion et contestation à la Beck à ne pas mélanger.

## Décision

1. **Un outil à part** de l'app patient, « Mes pensées-pièges », fait à froid : la personne coche des
   pensées (neuf en quatre groupes, ou la sienne), choisit ou écrit une réponse à chacune, garde un
   récapitulatif. Construit sur la **défusion**, jamais la contestation (« un seul cadre »).
2. **Textes** : `docs/patient/pensees-pieges.md`, validé en G1, recopié mot pour mot.
3. **Choix sur maquette** (`design/maquettes/pensees-pieges.html`) : une seule liste en quatre groupes ;
   **aucune limite à l'écran** au-delà de trois pensées (seule la consigne le dit) ; une pensée par
   écran de réponse ; récapitulatif en cartes qui finissent sur la réponse.
4. **Rangement** : dans Outils, « Pour la prochaine fois », juste après « Mes plans “SI… ALORS…” ». Pour
   y figurer, l'outil est une entrée `reserveApp` du catalogue `src/content/tabac/outils.ts`, comme
   « Mes raisons » : la consultation la filtre et ne change pas.
5. **En pleine envie** : une pastille « Mes réponses » dans « Autre chose ? », juste après « Mes
   raisons », seulement si au moins une réponse est gardée ; elle ouvre les cartes en lecture. L'outil
   n'est jamais lancé d'office.

## Règles à tenir

- Pas de balance décisionnelle (R9), aucun mot qui juge la pensée, aucune consigne de suppression,
  aucun chiffre, aucune promesse.
- Une pensée sans réponse n'apparaît ni dans le récapitulatif ni dans « Mes réponses ».
- Données sur l'appareil seulement (clé sous `etp.patient.`), effaçables avec le reste.

## Ce que ça défait

Rien. Ajoute un outil au catalogue (dix-huit outils rangés au lieu de dix-sept).
