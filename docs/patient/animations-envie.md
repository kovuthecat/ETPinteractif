# Animations pour laisser passer l'envie — choix de maquette

Idée **non cadrée** (ni décision, ni plan) : des séquences animées de 2 à 3 minutes, à regarder
pendant qu'une envie passe, en parallèle des mini-jeux de distraction. Ce fichier garde les choix
faits sur maquette pour le cadrage à venir.

- Planche d'animations : https://claude.ai/artifact/17eJG9FEaiDJC8Zk67PA9o · source `design/maquettes/animations-envie.html` (version 3)
- Banc d'écoute des sons : https://claude.ai/artifact/Qw97Vuv9PfbB5SxGJBoqPP · source `design/maquettes/sons-envie.html`

## Choix de Thibault — 2026-12-13

| Question | Choix |
|---|---|
| Animations à garder | les cinq : la vague, le ciel qui se dégage, le lever du jour, les ronds dans l'eau, les pierres |
| Temps qui reste | une barre discrète |
| Phrases à l'écran | oui, des phrases courtes |
| Fin de séquence | demander si l'envie est passée |

Retours en cours de maquette : le souffle est écarté (doublon avec l'outil de respiration) ; la
richesse visuelle est une exigence (éléments qui transitent, variété, mouvement, jeux d'équilibre).

## Logo de l'app — même plan (demande de Thibault, 2026-12-14)

- Planche : https://claude.ai/artifact/NghSSpL5gSFaLowzu8AE9Q · source `design/maquettes/logo-patient.html` (version 2)
- Premier tour (six pistes) : Thibault retient **les pierres et la plante**, et veut retravailler le nom
  autour du parcours, du chemin, de l'apprentissage, de l'accompagnement.
- Deuxième tour : cinq icônes pierres et plante, neuf noms. Choix **attendus** (icône, nom, écriture du nom).
- Finalistes de Thibault (2026-12-14) : « En chemin », « OnMyWay », « Petits cailloux » (écho voulu à
  Petit BamBou) ; variante ajoutée : « Cailloux ». Planche en version 3.
- Premier coup d'œil par recherche web, **pas une vérification** : aucune app « En chemin » trouvée ;
  au moins deux apps « OnMyWay » existent ; aucune app « Petit caillou » trouvée, mais Petit BamBou est
  une marque déposée du même domaine. Restent à interroger : INPI, magasins d'applications, adresse web.
- État actuel : les icônes de `public/patient/icons/` sont le logo par défaut de Vite (éclair violet),
  tirées de `public/favicon.svg`.

### Choix de Thibault — 2026-12-14 (planche en version 3)

| Question | Choix |
|---|---|
| Icône | la pousse sur les pierres (symbole `logo-cairnpousse` de la maquette) |
| Nom | **En chemin** · « Cailloux » gardé en réserve |
| Écriture du nom | italique à empattements |

À faire dans le plan : redessiner l'icône proprement (esquisse aujourd'hui), vérifier sa lecture à
20 px (la pousse y devient un point), produire les fichiers de `public/patient/icons/` et
`public/favicon.svg`, changer `NOM_APP` et `NOM_COURT` dans `src/patient/identite.ts`, et vérifier
« En chemin » à l'INPI et dans les magasins d'applications avant la diffusion.

## Son — choix de Thibault, 2026-12-14 (écoute sur ordinateur seulement)

| Question | Choix |
|---|---|
| Vagues, pluie, vent | l'enregistrement (B) à chaque fois |
| Sons fabriqués à garder | nappe douce, carillon (le souffle guidé n'est pas retenu) |
| Sons enregistrés à garder | ruisseau, oiseaux (le feu n'est pas retenu) |
| Source pour l'app | mixte : fabriqué par le code pour ce qui suit l'animation, enregistré en fond |

Conséquences à traiter au cadrage :
- Cinq boucles enregistrées retenues (vagues, pluie, vent, ruisseau, oiseaux), soit environ 1,3 Mo
  aux réglages de la maquette, alors que l'option « mixte » en annonçait une ou deux.
- Vagues et pluie sont sous licence CC BY : leurs auteurs doivent être cités dans l'app (« À propos »).
- Les enregistrements de la maquette durent 30 s (15 s pour le vent) : boucles plus longues à prévoir.
- Reste à écouter sur le haut-parleur d'un téléphone, l'usage réel.

## Encore ouvert

- **Phrases** : toutes provisoires dans la maquette, à valider médicalement avant tout code
  (skill `recherche-preuve-etp`, gate G1).
- **Technique de dessin** : la maquette peint en `<canvas>` ; la décision du 2026-12-09 prévoit du
  SVG/CSS pour les dossiers animés. À trancher au cadrage.
- **Place dans l'app**, lien avec les outils existants (surf de l'envie) et avec les mini-jeux.
- **Toucher** : les ronds dans l'eau et les pierres réagissent au doigt dans la maquette.
- **Ciel** : vérifier que les nuages gris n'évoquent pas la fumée.
