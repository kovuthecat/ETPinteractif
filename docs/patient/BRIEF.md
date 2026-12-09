# Brief — app patient sevrage tabagique

Sous-projet autonome du dépôt (décision `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`).
Elle partage avec la consultation les outils, fiches et illustrations du thème tabac
(`src/content/tabac/`) : une correction médicale se fait une seule fois pour les deux.

## À qui elle sert

Deux usages, et elle ne suppose **jamais** qu'une consultation a eu lieu :
- **prolonger une consultation** : le patient retrouve chez lui, par le QR d'une fiche ou du livret,
  ce qui a été vu ensemble ;
- **être remise à un patient jamais vu** par un autre soignant : elle doit se comprendre seule.

## Ce qu'elle fait aujourd'hui (fin du lot L0)

- Une app installable sur le téléphone (« Ajouter à l'écran d'accueil »), qui s'ouvre sans réseau
  après une première visite. Une nouvelle version s'applique au lancement suivant, jamais en cours d'usage.
- Quatre espaces : **Aujourd'hui** (raccourcis envie, cigarette notée) · **Comprendre** (les
  substituts) · **Mes outils** (les situations et leurs outils) · **Mon parcours** (le carnet,
  « Mes données »).
- Les données restent sur l'appareil ; elles portent un numéro de version, pour évoluer sans perte.
  « Mes données » permet d'enregistrer une sauvegarde dans un fichier, de la restaurer (elle
  **remplace** les données présentes, après confirmation) et de tout effacer.

## Ce qu'elle ne fait pas

- Pas d'IA conversationnelle (reportée, `PROJECT_BRIEF.md`, Version 2) : le compagnon sera scripté.
- Pas de vidéo : les futurs dossiers sont des récits animés intégrés, sans fichier ni lien externe.
- Pas de réseau, pas de compte, rien ne quitte l'appareil.
- Pas de balance décisionnelle (R9).
- Le profil issu des auto-tests (lots suivants) **suggère sans jamais imposer** : rien n'est
  verrouillé, aucun parcours fermé.

## Invariants (repris de `CLAUDE.md`)

- Persistance locale (`localStorage`) autorisée pour l'app patient : jamais de réseau ; prévoir
  l'effacement et le repli si le stockage est indisponible.
- Local-first / hors-ligne : pas de dépendance réseau au runtime.
- Pile runtime figée : aucune dépendance runtime ajoutée (`qrcode` est une devDependency d'outillage,
  utilisée par un seul script).
- Exactitude médicale : contenu sourcé ; en cas de doute, signaler plutôt qu'inventer.
- Le bundle patient n'importe aucun module de consultation.

## Où elle vit

- **Adresse de test** : `https://etp-interactif.vercel.app/patient/` (sous-chemin du déploiement de la
  consultation). L'adresse remise à de vrais patients se décidera à la diffusion.
- **Nom provisoire** « Mon aide à l'arrêt » : un seul fichier, `src/patient/identite.ts`.
- **QR** : image statique `public/qr/patient.png`, encodant `PATIENT_APP_URL`
  (`src/content/patientAppUrl.ts`). Si l'adresse change : `npm run qr:patient`, puis commiter l'image.

## Feuille de route

Lots L1 à L5 : voir la décision du 2026-12-09 (elle seule fait foi, rien n'est recopié ici).

## Points ouverts

- Droits d'usage des questionnaires (CDS, Horn, Q-MAT) : à lever avant L1.
- Statut réglementaire du « protocole d'exploration » (dispositif médical logiciel) : à lever avant L2.
- Nom et adresse définitifs : avant diffusion.
- Comportement sur iPhone (hors-ligne, données de l'onglet Safari vs app installée, téléchargement
  de la sauvegarde) : à confirmer par l'essai sur téléphone décrit dans `plans/P2/S3.md`.
