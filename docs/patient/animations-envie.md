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

### Planche en version 4 — icône au propre (P15/S1, 2026-12-14)

- Planche : https://claude.ai/artifact/NghSSpL5gSFaLowzu8AE9Q (même lien, mis à jour) · source
  `design/maquettes/logo-patient.html` (version 4). Les dessins y sont des SVG autonomes (tableau
  `ICONES` du script : aucune police, aucun filtre, aucun dégradé), que S7 convertit en PNG.
- Police vérifiée dans le fichier : `public/fonts/SourceSerif4-latin.woff2` **n'a pas d'italique**
  (axes graisse 200–900 et taille optique 8–60, angle d'italique 0, 122 360 octets) ; l'italique
  actuelle est penchée par le navigateur. Le fichier d'italique de la même famille (paquet
  `@fontsource-variable/source-serif-4`, jeu latin, dont le fichier droit est identique octet pour
  octet à celui du dépôt) pèse 130 188 octets (environ 127 Ko).

Questions posées (recommandation pré-cochée entre parenthèses) :

1. **Dessin de l'icône** : A l'esquisse au propre (galets ombrés, pousse fine) · B la pousse plus
   grande (aplats sans ombre) · C le dessin de A sur fond bleu. (B)
2. **À 20 px, dans l'onglet** : version simplifiée pour l'onglet (deux pierres, pousse grossie, cadrage
   resserré) · dessin entier partout. (version simplifiée)
3. **Écriture du nom** : vraie italique (fichier à ajouter, environ 127 Ko) · italique penchée par le
   navigateur (aucun fichier). (vraie italique)
4. **Titre du premier écran** (aujourd'hui « Bienvenue dans Sans filtre ») : « Bienvenue » ·
   « Bienvenue sur En chemin » · « Bienvenue dans l'application En chemin » · « En chemin :
   bienvenue ». (« Bienvenue »)

### Choix de Thibault — 2026-12-14 (planche en version 4)

Rendus à l'arrêt de la vague 2 du plan P15, consignés par P15/S6. Thibault n'a pas suivi la
recommandation de la question 1 (B) : il retient A.

| Question | Choix |
|---|---|
| Dessin de l'icône | **A. L'esquisse au propre** — dessin `ICONES.A` du script de la maquette (galets ombrés, pousse fine) |
| Icône à 20 px, dans l'onglet | **version simplifiée pour l'onglet** : deux pierres et une pousse grossie, cadrage resserré — dessin `ICONES.simpleClair` (la version simplifiée de A dans la maquette) ; le dessin entier `ICONES.A` partout ailleurs |
| Écriture du nom | **vraie italique** : **fichier de police italique ajouté** (Source Serif 4 italique, jeu latin, paquet `@fontsource-variable/source-serif-4`, 130 188 octets, environ 127 Ko) — **licence à vérifier avant intégration** (aucun fichier de licence des polices n'est dans le dépôt) |
| Titre du premier écran | **« Bienvenue »** (mot pour mot ; remplace « Bienvenue dans Sans filtre ») |

Pour P15/S7 : les trois SVG à extraire sont `ICONES.A` (icône, et base de l'icône masquable) et
`ICONES.simpleClair` (favicon de l'app) ; le fichier d'italique entre sous `public/fonts/` et dans la
déclaration `@font-face` existante, après vérification de sa licence.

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
  (skill `recherche-preuve-etp`, gate G1). *Fait pour l'outil « Regarder » le 2026-12-14 :
  `docs/patient/L3-regarder.md` (texte validé, G1 du 2026-12-14) fait foi, pas la maquette.*
- **Technique de dessin** : la maquette peint en `<canvas>` ; la décision du 2026-12-09 prévoit du
  SVG/CSS pour les dossiers animés. À trancher au cadrage.
- **Place dans l'app**, lien avec les outils existants (surf de l'envie) et avec les mini-jeux.
- **Toucher** : les ronds dans l'eau et les pierres réagissent au doigt dans la maquette.
- **Ciel** : vérifier que les nuages gris n'évoquent pas la fumée. *Tranché le 2026-12-14 :
  nuages d'averse, pas de fumée (`docs/patient/L3-regarder.md`, « Forme arrêtée », planche 7).*
