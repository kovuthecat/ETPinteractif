# Numéros d'aide — 3114, 15, 112, 39 89 : vérification sur des pages officielles

Date de lecture : 2026-12-11 (toutes les pages ci-dessous).
Objet : lever le point 1 de « Ce qui reste à chercher » de `docs/patient/L3-tenir-ajouts.md` §Z (le
3114 n'apparaissait dans aucune source française du dépôt) et vérifier les trois autres numéros que
le point du jour et « À propos » afficheront (arbitrage n° 7, plan P7/S5/T3, affichage en S13 et S14).
Ce fichier est un relevé : il dit ce que disent les pages, il ne propose aucune phrase pour l'app.

Règle de lecture de ce fichier :

- tout ce qui est entre guillemets « … » est recopié de la page citée ;
- **méthode** : pages lues par le sous-agent `lecteur-doc` (outil WebFetch). Cet outil renvoie une
  extraction du texte de la page par un modèle, pas le HTML brut : les citations sont celles de
  l'extraction, **à revérifier mot à mot sur la page avant d'en recopier une dans l'app** (le sens,
  le numéro, la gratuité et les horaires ne sont pas en cause, la ponctuation peut l'être) ;
- **relecture mot à mot du 2026-12-12** : les cinq pages citées ont été rouvertes dans un
  navigateur et chaque citation de ce fichier comparée au texte de la page (texte du DOM, sans
  extraction par un modèle). Toutes sont exactes, ponctuation et apostrophes comprises ; la réserve
  ci-dessus est levée. Seul ajout : la phrase du 112 sur l'Union européenne, désormais citée ;
- sources admises par le plan : site du 3114, ministère chargé de la santé, Santé publique France,
  Tabac Info Service ; une page d'un autre site public est notée **[repli]** ;
- aucune donnée du projet ni d'un patient dans les requêtes.

## Synthèse

| Numéro | Ce qu'il est | Gratuit | Horaires | Page lue | Verdict |
| --- | --- | --- | --- | --- | --- |
| 3114 | numéro national de prévention du suicide | oui | 24 h/24, 7 j/7 | 3114.fr (site du numéro) | **Vérifié** |
| 15 | Samu (aide médicale urgente) | oui | 24 h/24, 7 j/7 | service-public.gouv.fr **[repli]** | **Vérifié, source de repli** |
| 112 | numéro d'urgence, oriente vers le bon service | oui | 24 h/24, 7 j/7 | service-public.gouv.fr **[repli]** | **Vérifié, source de repli** |
| 39 89 | ligne téléphonique de Tabac Info Service | service gratuit ; l'appel peut coûter le prix d'un appel local | du lundi au samedi, de 8 h à 20 h | tabac-info-service.fr | **Vérifié, avec nuance sur le coût de l'appel** |

Lecture : aucun des quatre numéros n'est « non vérifié ». Pour le 15 et le 112, aucune des quatre
sources admises par le plan ne les porte dans les pages lues (le site du ministère de la santé a
renvoyé une page anti-robot) : ils sont vérifiés sur la fiche de Service-Public.fr (site officiel de
l'administration française, DILA), hors de la liste du plan. Ils sont déjà affichés par l'app dans
les signes d'urgence de L2 (`src/content/tabac/modulation.ts`, `SIGNES_URGENCE`).

## 3114

- **Adresse** : https://3114.fr (page d'accueil, lue en entier)
- **Date de la page** : non datée (pied de page : « Tous droits réservés @ 2026 »)
- **Le numéro et ce qu'il est** : « Le 3114, numéro national de prévention du suicide »
- **Gratuité** : « Le 3114 est accessible 24h/24 et 7j/7, gratuitement, en France entière. »
- **Horaires** : même phrase ; et « Nous sommes là pour vous répondre, 24h/24, 7j/7. »
- **Nuance écrite sur la page** : aucune.
- **Verdict** : **vérifié** — numéro, gratuité et horaires écrits par le site du numéro.

## 15

- **Pages admises lues sans résultat** : https://www.santepubliquefrance.fr/ (accueil : aucune mention
  du 15) ; https://sante.gouv.fr (page de vérification anti-robot, aucun contenu lu : **injoignable**
  pour la lecture automatique) ; 3114.fr et tabac-info-service.fr ne traitent pas des numéros
  d'urgence.
- **Adresse [repli]** : https://www.service-public.gouv.fr/particuliers/vosdroits/F33954 (lue en
  entier)
- **Date de la page** : pas de date de mise à jour ; « Vérifié le 03 décembre 2026 »
- **Le numéro et ce qu'il est** : « Samu (service d'aide médicale urgente), par exemple en cas de
  malaise cardiaque, en composant le 15 »
- **Gratuité** : « Tous les appels vers ces numéros sont gratuits et géolocalisés. »
- **Horaires** : « Les services sont joignables 24 heures sur 24 et 7 jours sur 7. »
- **Verdict** : **vérifié, sur une source de repli** (Service-Public.fr, hors des quatre sites du
  plan).

## 112

- **Pages admises** : mêmes recherches que pour le 15, sans résultat.
- **Adresse [repli]** : même fiche, https://www.service-public.gouv.fr/particuliers/vosdroits/F33954
- **Date de la page** : « Vérifié le 03 décembre 2026 »
- **Le numéro et ce qu'il est** : « Dans tous les cas, vous pouvez aussi composer le 112. Vous serez
  alors orienté vers le bon service selon votre cas. » Et : « Le 112 est utilisable dans tous les
  pays de l'Union européenne. » (phrase relevée à la relecture du 2026-12-12).
- **Gratuité** : « Tous les appels vers ces numéros sont gratuits et géolocalisés. »
- **Horaires** : « Les services sont joignables 24 heures sur 24 et 7 jours sur 7. »
- **Verdict** : **vérifié, sur une source de repli** (même réserve que pour le 15).

## 39 89

- **Adresse** : https://www.tabac-info-service.fr/je-me-fais-accompagner/le-39-89 (lue en entier)
- **Date de la page** : non affichée
- **Le numéro et ce qu'il est** : « C’est la ligne téléphonique de Tabac info service. »
- **Gratuité** : « C’est un service gratuit alors appelez-nous ! »
- **Horaires** : « Vous pouvez appeler quand vous voulez du lundi au samedi, de 8h à 20h. »
- **Nuance, coût de l'appel** : https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/prix-de-l-appel-au-3989
  (réponse « Prix de l'appel au 39 89 », lue en entier, non datée) : l'appel « est gratuit depuis la
  plupart des téléphones » (forfaits avec appels illimités) et, pour les autres, « il ne vous en
  coûtera que le prix d'un appel local ».
- **Verdict** : **vérifié** — le service est gratuit, l'appel ne l'est pas toujours ; il n'est
  joignable ni la nuit ni le dimanche. « Gratuit, jour et nuit » ne vaut que pour le 3114, le 15 et
  le 112.

## Pages en échec

- https://sante.gouv.fr : page de vérification anti-robot, aucun contenu lu.
- https://www.service-public.gouv.fr/particuliers/vosdroits/F1138 : HTTP 404 (adresse essayée puis
  abandonnée).
