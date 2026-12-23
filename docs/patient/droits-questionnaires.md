# Droits d'usage des questionnaires — état de la recherche (2026-12-09)

Point ouvert n° 1 de `docs/decisions/2026-12-09-app-patient-sevrage-sous-projet-et-feuille-de-route.md`,
à lever avant le plan L1. **Levé par décision de Thibault le 2026-12-09** (usage considéré admis, sous sa
responsabilité ; voir la décision). Constat de la recherche, inchangé : aucune source ne donne un droit écrit de reproduire un de ces
questionnaires dans une app. Ce fichier dit ce qui est écrit dans les sources, ce qui en est déduit,
et ce qu'il reste à demander. Ce n'est pas un avis juridique.

## Synthèse

| Questionnaire | Ce que les sources écrivent | Statut pour l'app | À faire |
| --- | --- | --- | --- |
| **CDS-12 / CDS-5** (Etter, Le Houezec, Perneger, 2003) | ePROVIDE : « Copyright : No information ». NCI : auto-administré, « computer and internet based », version française disponible, contact de l'auteur donné. Langue d'origine : français (Suisse). | Inconnu, favorable (voir déduction) | Écrire à J.-F. Etter |
| **Fagerström 6 items et version courte** (Heatherton et al., 1991) | NIDA : « copyrighted by Taylor and Francis Ltd., but may be reproduced without permission ». Une copie NIDA Genetics : « Permission to use this scale for other than research purposes should be obtained from K. O. Fagerstrom ». La HAS le reproduit (outil 2014, © HAS). | Contradictoire | Écrire à K. O. Fagerström, ou s'en passer |
| **Q-MAT** (Légeron, Lagrue, Aubin et al., 2004) | Aucune mention de droits trouvée. Reproduit par la SPLF et Tabac Info Service. | Inconnu | Écrire aux auteurs (H.-J. Aubin) |
| **Test de Horn** (Public Health Service, 1969) | Rien de vérifié, ni sur l'original ni sur la version française. | Inconnu | Chercher l'origine de la version française |
| **Test de Richmond** | Source d'origine non retrouvée. | Inconnu | Écarter, sauf besoin précis |
| **HAD** (contre-exemple) | GL Assessment : copyright, licence gérée avec Mapi Research Trust. | Licence payante | Ne pas utiliser |

## Écart au libellé d'origine (2026-12-22)

L'item 1 du CDS-12 n'est plus affiché dans sa formulation d'origine : l'app écrit « À quel point vous
sentez-vous dépendant(e) de la cigarette ? » (décision de Thibault,
`docs/decisions/2026-12-22-app-patient-corrections-audit.md`, « Textes », point 17 ; texte d'origine
dans `L1-banque-items.md` §1). L'app utilise donc une version modifiée du questionnaire : à dire si l'on
écrit à J.-F. Etter, et à ne pas présenter comme le CDS-12 validé.

## Public visé : les cigarettes roulées comptent (2026-12-23)

La question posée avant le questionnaire n'est pas celle de ses auteurs : l'app l'a écrite. Elle dit
désormais « manufacturées ou roulées » (`docs/decisions/2026-12-23-app-patient-corrections-avant-cpts.md`,
point 16). L'étude d'origine (Etter, Le Houezec, Perneger, 2003) recrutait des « fumeurs de cigarettes »,
sans condition vue sur le type ; aucune donnée propre aux roulées n'est au dépôt. Si l'on écrit à
J.-F. Etter, le lui demander ; en attendant, ne pas présenter le CDS-12 comme validé chez qui roule ses
cigarettes.

## Ce qui est déduit, pas écrit

- **CDS** : conçu et validé sur internet par son auteur, publié par lui sur stop-tabac.ch, décrit par le
  NCI comme utilisable sur ordinateur. Un usage dans une app gratuite est dans l'esprit de l'outil, mais
  aucune licence ne le dit. Une réponse écrite de l'auteur règle la question.
- **Horn** : une publication du gouvernement fédéral américain n'est en général pas protégée aux
  États-Unis. Cela ne dit rien de la traduction française, qui est une œuvre à part, d'auteur non identifié.
- **Reprise par la HAS, Tabac Info Service ou la SPLF** : indice que l'usage est toléré, pas une
  autorisation transmissible à un tiers.

## Point de contenu relevé au passage (hors droits)

Seuils du Q-MAT selon le document SPLF (2023) : ≤ 6 motivation insuffisante · 7 à 13 moyenne · > 13 bonne
et très bonne. Tabac Info Service donnerait d'autres bornes (non lu en source). Le document SPLF précise
que ce guide d'interprétation « est donné à titre indicatif » et repose sur l'expérience des experts. À
trancher sur l'article d'origine au moment du circuit de preuve.

## Sources lues

- CDS, ePROVIDE : https://eprovide.mapi-trust.org/instruments/cigarette-dependence-scale
- CDS, NCI : https://cancercontrol.cancer.gov/brp/tcrb/measures-guide/cigarette-dependence-scale-12
- CDS, article : https://www.nature.com/articles/1300030
- Fagerström, NIDA : https://cde.nida.nih.gov/instrument/d7c0b0f5-b865-e4de-e040-bb89ad43202b
- Fagerström, NIDA Genetics : https://nidagenetics.org/wp-content/uploads/2022/05/Fagerstrom.pdf
- Fagerström, HAS 2014 : https://www.has-sante.fr/upload/docs/application/pdf/2014-11/outil_tests_fagerstrom.pdf
- Q-MAT, SPLF : https://cdn2.splf.fr/wp-content/uploads/2023/01/outil_motivation-Q-MAT_Legeron-Lagrue_04-01-2023.pdf

Non lus en source primaire (trouvés seulement en résultat de recherche) : pages Tabac Info Service,
fiche ePROVIDE du Fagerström, publication d'origine du test de Horn, article Q-MAT de 2004.
