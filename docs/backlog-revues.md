# Backlog des revues de plans clos (P1 à P3)

Déplacé depuis `TASKS.md` le 2026-12-11 (plafond de lignes). Ces tâches restent **à faire** : rien
n'est tranché ni abandonné. Même convention que `TASKS.md` ; une ligne faite se supprime ici.

## Revue du plan P3 (clos 2026-12-09) — 0 bloquant, backlog versé
- [ ] Texte de la consigne du Horn (« Entourez le chiffre… », reprise du papier) à adapter à l'interface · modèle: Sonnet, effort: low
- [ ] Message d'aide des tests : liste des prescripteurs et remboursement à sourcer · modèle: Sonnet, effort: low
- [ ] `reponses.ts` : remonter l'échec d'écriture (l'accusé « c'est noté » s'affiche même sans stockage) ; « Pour vous » non rafraîchi avant la visite suivante · modèle: Sonnet, effort: medium
- [ ] Mineurs : `Question.tsx` `Nombre` vidé non propagé ; `SOUVENT_OU_TOUJOURS` non relié à `banque.ts` ; liste `cds/horn/qmat` dupliquée (`MonProfil`, `navigation`) ; `MesMotivations` clé `key={i}` et raison libre égale à une graine ; `QuestionRepartie.valider` ignore `ok: false` · modèle: Sonnet, effort: low

## Revue du plan P2 (clos 2026-12-09) — 0 bloquant, backlog versé
- [ ] `donnees.ts` : après un échec d'écriture rétabli, `notifierChangementDonnees()` n'est pas appelé ; `exporterDonnees` rend une sauvegarde vide si le stockage est indisponible, indiscernable d'un carnet vide · modèle: Sonnet, effort: medium
- [ ] `storage.ts` : `effacerDonneesPatient` appelle `localStorage.removeItem` direct (pas `supprimerBrut`) ; alias `surEffacementDonnees` à retirer après migration de `usePatientStore` · modèle: Sonnet, effort: low
- [ ] `PatientCarnet.tsx:68` : abonnement `surChangementDonnees` inopérant tant que le carnet est démonté pendant « Mes données » ; `MesDonnees.tsx` sans test (N1 seul) · modèle: Sonnet, effort: low
- [ ] `vite/pwaPatient.ts` (`controlerPrecache`) et `scripts/generer-qr-patient.mjs` extraient par regex (page d'entrée, adresse) : fragile si la forme change · modèle: Sonnet, effort: low
- [ ] `package-lock.json` a perdu les champs `libc` (régénération avec un autre npm) : à régénérer avec le npm de l'équipe · modèle: Sonnet, effort: low

## Revue du plan P1 (clos 2026-10-08) — backlog versé (bloquant levé le 2026-12-10)
- [ ] Focus visible : `outline: none` sans remplacement subsiste (cardio Traitements, Soulagement, Cholesterol, Manger…) et écrase le `:focus-visible` global · modèle: Sonnet, effort: low
- [ ] Doublons à factoriser : curseurs clavier nicotine/soulagement et assiettes diabète/cardio, panneau d'effet des deux Traitements, `NIVEAU_LABELS` · modèle: Sonnet, effort: medium
- [ ] Notes mineures : titre vide Motivation hors bouton OK ; récapitulatif Plan d'arrêt dupliqué du livret ; `--color-text-soft` = `--color-text-faint` ; focus après effacement patient ; regex « cf. titration » ; `.texte-saisi` inutilisée ; « Fait » du Suivi conservé après changement de fréquence · modèle: Sonnet, effort: low
