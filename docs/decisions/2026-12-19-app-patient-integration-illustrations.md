# App patient : intégrer les illustrations validées (2026-12-19)

Brief : inchangé — le brief de l'app patient, `docs/patient/BRIEF.md`, a été mis à jour par P20/S6

Statut : décidé par Thibault le 2026-12-19 · plan d'exécution : `plans/P20/`.

## Ce qui est décidé

1. **App patient seule.** Les images neuves vivent dans `public/patient/illustrations/<famille>/`.
   - La consultation garde ses PNG de `public/illustrations/tabac/` et son aspect actuel. Ces PNG restent aussi en cache hors ligne pour l'app.
   - Revers accepté : deux jeux d'images coexistent jusqu'à ce que la consultation soit retravaillée.
2. **Aucun recodage.** Les fichiers sont copiés tels quels depuis les planches de jugement : ce sont les pixels exacts qui ont été validés.
   - Sources : `design/maquettes/illustrations-ia/planche-app/img/` et `planche/img/`.
   - Les vignettes des images de dossiers (`d-<id>-vignette.webp`) ne servent pas : la liste des dossiers garde ses 7 vignettes vectorielles.
3. **Affichage.**
   - Un fondu à l'apparition, supprimé sous « réduire les animations ».
   - Une image absente ou illisible n'affiche rien, sans erreur ; les pictos d'outils gardent leur repli texte actuel.
   - Les images décoratives ont `alt=""`. Les images de dossiers reprennent comme texte de remplacement l'`aria-label` du dessin qu'elles remplacent, mot pour mot.
4. **Hors ligne.** `patient/illustrations` entre dans la liste mise en cache par le service worker de l'app (`vite/pwaPatient.ts`). Un test plafonne le poids du dossier à **3 Mio** ; la mesure du 2026-12-19 donne environ 2,4 Mo pour 94 fichiers.
5. **Étapes des substituts incluses.**
   - Le schéma multi-étapes de chaque forme est remplacé par un **carrousel** : une image par étape, avec sa légende. C'est la maquette `design/maquettes/illustrations-ia/planche/index.html`, choix « Intégrer le carrousel dans l'app ».
   - La liste des bonnes pratiques reste inchangée sous le carrousel.
6. **Schémas vectoriels retouchés.**
   - Les 13 dessins de `design/maquettes/schemas-vecteurs/build.py` remplacent ceux du code, avec les mêmes mouvements et le même `aria-label` (`design/maquettes/schemas-vecteurs/LISEZMOI.md`).
   - La flamme d'envie est cernée du trait d'encre partout où elle apparaît dans les dessins de dossiers.
7. **Ouvert, sans bloquer.** La relecture médicale de l'anatomie de `reb-d1` (organes en transparence) et de `nef-b1` (nicotine vers le cerveau) est consignée dans `docs/patient/VALIDATION.md`. Si une image est refusée, le dessin vectoriel revient depuis l'historique git.

## Familles et fichiers

| Famille | Fichiers (`public/patient/illustrations/…`) | Affichée par |
| --- | --- | --- |
| Outils (18) | `outils/<id d'outil>.webp`, 256 px | carte d'outil (`PatientSituations.tsx`) |
| Produits (6) | `produits/produit-<forme>.webp`, 256 px | liste « Mes substituts » |
| Étapes (15) | `substituts/substitut-<forme>-<n>.webp`, 640 px | fiche d'une forme (carrousel) |
| Scènes (13) | `scenes/<id>.webp` 768 × 512, `scenes/<id>-vignette.webp` 256 px | fiches, protocole |
| Présentation (3) | `ouverture/p-espaces.webp`, `p-tel.webp`, `p-aide.webp` | premier lancement (`p-app` reste le logo vectoriel) |
| Dossiers (26 pour 32 dessins) | `dossiers/<id>.webp`, 768 × 512 | écrans de dossier |

Dessins de dossiers servis par une image d'un autre identifiant :

| Dessin | Image |
| --- | --- |
| `alt-m5` | `psd-a7` |
| `fpr-f0` | `nef-b8` |
| `alt-m4` | `vap-v6` |
| `pdp-p8` | `fpr-f7` |
| `alt-m7` | `fpr-f7` |
| `reb-d3` | `reb-d1` |

Le numéro « 39 89 » est superposé en HTML sur l'écran vierge du téléphone pour `fpr-f7`, `pdp-p8` et `alt-m7`, comme dans leur dessin actuel.

Les 26 images de dossiers : `psd-a1` `psd-a3` `psd-a7` `nef-b1` `nef-b3` `nef-b4` `nef-b8` `reb-d1` `reb-d4` `fpr-f3` `fpr-f4` `fpr-f5` `fpr-f7` `pdp-p0` `pdp-p3` `pdp-p4` `pdp-p6` `pdp-p7` `vap-v1` `vap-v3` `vap-v4` `vap-v6` `vap-v7` `alt-m1` `alt-m3` `alt-m6`.

## Légendes des étapes (validées avec les images, à reprendre mot pour mot)

- **Patch**
  1. Le matin au réveil, posez un patch et lissez-le avec la paume.
  2. Gardez-le la nuit, pour ne pas manquer de nicotine au réveil.
  3. Le lendemain, changez de place : jamais deux jours au même endroit.
- **Gomme**
  1. Mâchez lentement, 5 à 6 fois.
  2. Puis gardez la gomme contre la joue environ 2 minutes.
  3. Recommencez ce cycle pendant environ 30 minutes.
- **Pastille**
  1. Placez la pastille contre la joue (ou sous la langue).
  2. Laissez-la fondre en la déplaçant d'un côté à l'autre, sans la croquer.
- **Comprimé sublingual**
  1. Placez le comprimé sous la langue.
  2. Laissez-le fondre quelques minutes, sans le croquer ni l'avaler.
- **Spray buccal**
  1. Spray un peu de côté : pulvérisez sur l'intérieur de la joue.
  2. Répartissez avec la langue sur l'intérieur des joues.
  3. À éviter : viser le fond de la gorge ou inspirer en même temps.
- **Vapoteuse**
  1. Tirez lentement, en bouffées longues.
  2. Espacez les bouffées de quelques minutes.

Ces légendes découlent de `src/content/tabac/substituts.ts` (`bonnesPratiques`, et `erreurs` pour l'étape 3 du spray). Elles ne disent rien de plus que ce fichier.
