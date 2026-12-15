# Prompt OpenEvidence — app patient, outil Respirer (P16/S3, arbitrage 1 c)

Posé le 2026-12-15, une seule requête, deux sous-questions groupées. Sert l'item « bulle d'info » des
deux rythmes de `RespirationGuidee.tsx` (cohérence cardiaque 5 s / 5 s ; 4-7-8). Arbitrage : voir
`docs/patient/L3-respirer.md`.

## Prompt

Contexte : application d'éducation thérapeutique pour des personnes en sevrage tabagique, utilisée
pendant une envie de fumer. Un exercice de respiration guidée propose deux rythmes : (A) respiration
5 secondes d'inspiration / 5 secondes d'expiration, sans pause (« cohérence cardiaque ») ; (B) rythme
4-7-8 (inspirer 4 s, retenir 7 s, expirer 8 s).

Cadre : ce sont des messages d'éducation, jamais des posologies ni des promesses de résultat. Les
chiffres (durées, fréquences) servent à concevoir un texte qualitatif court et ne sont pas présentés
comme un effet garanti. Signale toute transposition hasardeuse (autre population que des adultes en
sevrage tabagique, autre contexte que l'envie de fumer, étude sur la méditation ou la respiration en
pleine conscience plutôt que sur un rythme compté). Cite les recommandations et les essais, avec leur
niveau de preuve ; dis explicitement quand il n'y a aucune preuve.

Questions :

1. Existe-t-il une preuve, chez l'adulte (idéalement fumeur ou en sevrage), qu'un rythme de respiration
   lente à environ 6 cycles par minute (5 s / 5 s) a un intérêt propre : sur l'anxiété, la tension
   ressentie, la variabilité de la fréquence cardiaque, ou sur l'envie de fumer elle-même ? Quel
   niveau de preuve, quelles limites ?
2. Même question pour le rythme 4-7-8 : existe-t-il une preuve d'un intérêt propre, distinct de la
   respiration lente en général ? Existe-t-il une mise en garde documentée sur la rétention du souffle
   (7 secondes) chez certaines personnes (essoufflement, anxiété marquée, maladie respiratoire ou
   cardiaque) ?

Aucune donnée personnelle de patient dans cette question.
