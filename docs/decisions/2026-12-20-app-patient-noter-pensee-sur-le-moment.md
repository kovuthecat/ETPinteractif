# App patient : noter une pensée-piège sur le moment (envie, carnet) et clarifier l'échelle d'envie

Brief : inchangé
Règles : inchangées

- Date : 2026-12-20
- Statut : décidée (Thibault, options recommandées, le 2026-12-20) — textes neufs et rendu à trancher sur maquette puis G1
- Amende : `docs/decisions/2026-12-19-app-patient-pensees-pieges.md` (ajoute deux entrées de saisie, ne défait rien)

## Ce que ça change

- **En pleine envie**, un bouton « noter une pensée-piège » ouvre une **fenêtre par-dessus
  l'exercice** : on écrit la pensée qui pousse à fumer, on referme, et l'exercice (la respiration, par
  exemple) n'a pas été quitté. **On n'y écrit que la pensée**, pas de réponse : la réponse se prépare
  à froid, dans l'outil, comme décidé le 2026-12-19.
- **Dans le carnet**, « Noter une cigarette » gagne un champ facultatif pour la pensée qui a précédé
  la cigarette. Elle reste **visible sur cette cigarette** (utile pour la relire avec le soignant) et
  elle est **copiée dans l'outil**. Les deux copies vivent ensuite séparément : effacer l'une
  n'efface pas l'autre.
- **L'outil « Mes pensées-pièges »** reçoit ces pensées comme les pensées qu'on écrit soi-même
  (« libres »), sans réponse. Son récapitulatif signale qu'il y en a **« à préparer »** — sans ce
  repère, elles resteraient invisibles, puisque le récapitulatif ne montre que les pensées qui ont une
  réponse.
- **L'échelle d'envie** dit enfin ce qu'elle mesure : « Votre envie de fumer, en ce moment ?
  (facultatif) », avec 0 = aucune et 10 = très forte sous les cases des deux bouts. Ce texte remplace
  aussi l'autre libellé de la même question (« Votre envie, en ce moment ? »).

Rien ne change pour la consultation. Les données restent sur l'appareil.

## Pourquoi

- Une pensée-piège surgit au moment de l'envie ou juste avant une cigarette. Si elle n'est pas notée
  là, elle est oubliée avant la séance « à froid ». La noter sans y répondre reste dans le cadre de
  la défusion choisi le 2026-12-19 : on remarque la pensée sans la discuter. La réponse demande de la
  disponibilité, ce qui manque en pleine envie.
- Une fenêtre plutôt qu'un changement de page : quitter l'exercice en pleine envie casse ce qui
  aide.
- « Votre envie, là ? » ne dit ni de quoi on parle (envie de fumer) ni le sens de l'échelle. Ce
  libellé restait d'ailleurs à relire (`docs/patient/VALIDATION.md`, liste de relecture P18).

## Faits sur lesquels ça repose (lecture du code, 2026-12-20, `78583f5`)

- Une pensée libre sans réponse existe déjà dans les données (`src/patient/pensees/pensees.ts`,
  `ajouterPenseeLibre`) : **pas de nouveau format** pour l'outil. Une pensée n'a ni date ni origine,
  et on n'en ajoute pas.
- Une pensée notée deux fois avec le même texte n'est gardée qu'une fois (dédoublonnage existant).
- Une cigarette du carnet (`CarnetEntry`, `src/patient/lib/carnetSynthese.ts`) gagne un champ
  facultatif. Les anciennes entrées sans ce champ restent valides.
- L'app patient n'a pas encore de fenêtre propre. `FicheOverlay` et `useModalFocus`
  (`src/components/`) existent et peuvent servir de point de départ.
- La valeur de l'échelle d'envie n'est jamais enregistrée : seul le texte change.

## Écarté

- Préparer la réponse dans la fenêtre : demande trop d'effort en pleine envie et contredirait le
  « à froid » du 2026-12-19.
- Une seule entrée (envie seule ou carnet seul) : on perdrait l'un des deux moments où la pensée
  surgit.
- Garder la pensée du carnet dans l'outil seulement : la cigarette ne montrerait plus ce qui l'a
  précédée.
- « Quelle est la force de votre envie de fumer ? » : plus long, sans gain de clarté.

## Suite

1. Maquette en Artifact (`design/maquettes/`) : le bouton et la fenêtre en envie (texte libre seul
   ou pastilles des neuf pensées + texte libre), le champ du carnet, le repère « à préparer » de
   l'outil, l'échelle et ses repères.
2. G1 des textes neufs (bouton, consigne de la fenêtre, champ du carnet, repère, libellé de
   l'échelle). Les ajouter au doc d'autorité `docs/patient/pensees-pieges.md`, et
   `docs/patient/L3-tenir-ajouts.md` pour l'échelle.
3. `/nouveau-plan`.

## État final de la grille

| Dimension | État | Preuve / résolution |
| --- | --- | --- |
| problème concret | READY | demande explicite de Thibault, 2026-12-20 |
| résultat visé | READY | les quatre points de « Ce que ça change » |
| vérification | READY | tests unitaires des transitions (`pensees.ts`, carnet) + N1 + N2 au téléphone |
| périmètre | READY | app patient seule ; `pensees/`, `envie/`, `carnet/` |
| cohérence | OPEN | forme de la fenêtre (texte libre seul ou pastilles) et textes → **décision** sur maquette, puis G1 (Thibault) |
