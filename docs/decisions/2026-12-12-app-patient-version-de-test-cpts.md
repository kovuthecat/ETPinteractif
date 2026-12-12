## 2026-12-12 — App patient : la « version de test CPTS », ce qu'elle contient et dans quel ordre

Brief : Roadmap / Version 2 (jalon « version de test CPTS » de l'app patient)
Règles : inchangées

### Ce que ça change

- **Le prochain but du projet est une version de l'app patient que les collègues de la CPTS
  peuvent tester eux-mêmes** : l'essayer, la remettre à quelques patients volontaires, puis décider
  ensemble d'une diffusion plus large. Pas de date fixée : c'est le contenu qui fixe la date.
- **Seule l'app patient est concernée.** L'outil de consultation (tabac, diabète, cardio) devra être
  largement retravaillé avant d'être présenté ; ce sera le chantier suivant, une fois l'app patient
  finie. D'ici là, il ne reçoit que des corrections.
- **Ce que la version doit contenir** (rien n'est « à venir » à la présentation) :
  1. le compagnon qui grandit avec les niveaux, codé ;
  2. une amélioration de l'esthétique et de l'ergonomie des outils existants ;
  3. l'outil « 4D » ;
  4. des outils qui ont fait leurs preuves dans d'autres apps (candidats déjà repérés :
     psychologie positive quotidienne, auto-compassion après un écart — chacun passe d'abord par le
     circuit de preuve, `docs/decisions/2026-12-11-app-patient-idees-transposees-de-kwit.md`) ;
  5. des suggestions selon le profil étendues aux contenus et aux fiches (aujourd'hui : les outils
     dans « Pour vous », les fiches par la carte du compagnon) ;
  6. les dossiers animés avec quiz (lot L4) ;
  7. ce qu'il faut pour que des collègues testent : le lot L5 (page « pour les soignants », kit de
     remise QR et affichette, mentions légales, revue d'accessibilité), plus l'essai hors ligne sur
     téléphone, iPhone compris.
- **Ordre retenu (Thibault)** : le compagnon et l'ergonomie d'abord, menés de front ; puis 4D,
  nouveaux outils et suggestions étendues ; L4 ensuite, sa collecte de preuve pouvant démarrer plus
  tôt ; L5 et la recette sur téléphone en dernier, juste avant de remettre l'app aux collègues.
- **La liste reste ouverte** (Thibault) : une idée neuve peut y entrer en cours de route. Revers
  assumé : sans date ni liste fermée, rien ne borne la fin ; c'est à Thibault de dire « c'est prêt ».
- **L'ajustement du patch par quart ou demi-patch reste dans l'app, et se dit** : la page « pour les
  soignants » expose qu'il est hors AMM, appuyé sur la HAS 2014 et assumé par Thibault, pour que la
  CPTS décide en connaissance de cause avant que d'autres soignants remettent l'app.

Ce que tu verras ensuite : deux plans qui démarrent l'un après l'autre ou en parallèle — le code du
compagnon (dès que tu as donné tes neuf choix sur sa maquette) et un chantier « ergonomie des
outils » qui commence par une revue de l'app au navigateur et une maquette, avant tout code.

### Contexte

L'app patient a ses lots L0 à L3 codés (P2 à P7) et la maquette du compagnon est republiée (P9),
en attente des choix de Thibault. La feuille de route du 2026-12-09 rangeait L5 « Diffuser » en
dernier, « sauf si la diffusion presse ». La diffusion ne presse pas (pas de date), mais elle a
maintenant une forme : un test par les collègues de la CPTS, puis une décision collective.

### Alternatives envisagées

- **Compagnon seul d'abord, ergonomie ensuite** (recommandation de Claude : le compagnon est prêt à
  coder) — Thibault préfère mener les deux de front.
- **Ergonomie d'abord, compagnon ensuite** — écartée : la maquette du compagnon refroidirait.
- **Version courte** (compagnon, 4D, ergonomie, kit ; L4 et nouveaux outils après le test, nourris
  des retours des collègues) — écartée : Thibault veut L4 dans la version montrée.
- **Liste fermée jusqu'au test** (recommandation de Claude) — écartée par Thibault.
- **Retirer l'ajustement par quart/demi-patch pour la version de test**, ou en faire un simple point
  d'ordre du jour — écartés : le contenu reste, la page soignants l'expose.

### Raison du choix

Ce qui décidera la diffusion, c'est l'usage réel par d'autres soignants ; il faut donc une app qu'ils
puissent remettre sans Thibault à côté. D'où L5 et la recette sur téléphone en sortie obligatoire,
quel que soit l'ordre du reste. Mener compagnon et ergonomie de front est possible parce qu'ils
touchent des écrans différents (Aujourd'hui et Mon parcours pour l'un, les écrans d'outils pour
l'autre).

### Conséquences

- Le plan du code du compagnon (`TASKS.md`, décision `2026-12-12-app-patient-compagnon-qui-evolue.md`)
  reste suspendu aux neuf choix de Thibault sur la maquette P9.
- Le chantier ergonomie se cadre avant son plan : revue d'usage des outils au navigateur in-app,
  liste des défauts, maquette publiée avec cases à cocher, choix de Thibault, puis plan.
- Risque de collision : si la refonte touche le style commun (boutons, cartes), le compagnon codé en
  même temps devra être repris. Le plan qui démarre en second vérifie l'état de l'autre.
- Le contenu médical neuf (nouveaux outils, L4, textes de la page soignants) passe par la collecte de
  preuve et la gate G1 : Thibault reste le goulot.
- L'outil de consultation n'entre dans aucun plan d'ici la version de test, sauf correction.

### Impact IA

Les plans de cette série lisent ce fichier et la feuille de route du 2026-12-09. Le code reste sous
`src/patient/` et `src/content/tabac/` ; le bundle patient n'importe aucun module de consultation.

### Grille de préparation — état final

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | demande du 2026-12-12 : présenter l'app patient à la CPTS pour décider d'une diffusion |
| résultat visé | READY | contenu en sept points et ordre ci-dessus, arbitrés par Thibault |
| vérification | OPEN | le critère « c'est prêt » n'existe pas (liste ouverte, pas de date) |
| périmètre | READY | app patient seule ; consultation gelée sauf correction |
| cohérence | OPEN | points 2 et 3 ci-dessous |

`OPEN` restantes :

1. **Critère de fin de la version de test** — *décision* (Thibault), à reprendre au cadrage de L5 :
   sans liste fermée, c'est lui qui déclare la version prête.
2. **Nom et adresse remis aux collègues** — *décision* et *tâche* (Thibault), à lever dans L5 :
   l'adresse de test actuelle peut suffire à un test entre collègues ; l'adresse définitive se décide
   après la décision de la CPTS.
3. **Périmètre de l'ergonomie** — *recherche* (revue d'usage au navigateur in-app) puis *décision*
   (Thibault sur maquette), à lever avant le plan du chantier ergonomie.
