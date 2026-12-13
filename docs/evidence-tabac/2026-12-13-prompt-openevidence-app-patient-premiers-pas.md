# Prompt OpenEvidence — app patient sevrage, textes d'ouverture et de premiers pas (R1, R2)

> Posé le 2026-12-13 en une requête (CLI Interface-OE), accord de Thibault pour une requête exactement.
> Besoin : textes neufs pour (R1) une présentation de l'app à la première ouverture et (R2) un petit
> parcours « comment débuter » après le choix de l'objectif. Réponse brute :
> `docs/evidence-tabac/2026-12-13-rapport-openevidence-app-patient-premiers-pas.md`.
> Déjà établi, non redemandé (rapports L3 du 2026-12-10 et du 2026-12-11) : réduire n'annule pas les
> risques, compensation par auto-titration, réduction sans intention d'arrêt, substituts pendant qu'on
> fume, surfer sur l'envie, auto-compassion après un écart, points et badges, jalons de l'arrêt,
> soutien de l'entourage, accompagnement par un professionnel. Le prompt se pose d'un bloc, sur une
> seule ligne ; le texte ci-dessous en est la version lisible (retours à la ligne remplacés par des espaces).

## Prompt

Contexte : application d'éducation thérapeutique gratuite, en français, pour des adultes fumeurs en France, utilisée seule par la personne sur son téléphone, sans soignant présent, sans réseau et sans collecte de données. La personne déclare elle-même son objectif : « je diminue » (réduire sans viser l'arrêt complet, au moins pour l'instant), « je prépare un arrêt » ou « j'ai arrêté ». L'app ne suggère aucune dose. Ce sont des messages d'éducation, jamais des posologies. Les chiffres servent à concevoir des repères qualitatifs et ne sont pas affichés à la personne : dis-moi lesquels pourraient l'être et lesquels ne devraient pas l'être. Signale toute transposition hasardeuse (essai encadré par un soignant vers une app utilisée seule ; fumeurs non quotidiens vers fumeurs quotidiens ; autre addiction ou autre population vers le tabac). Cite les recommandations (HAS 2014 « Arrêt de la consommation de tabac », Société francophone de tabacologie, Santé publique France / Tabac Info Service, NICE NG209 et PH45, USPSTF 2021, OMS) et les revues Cochrane et essais clés. Si aucune étude n'existe, dis-le nettement plutôt que d'extrapoler. Pour chaque point, donne une formulation grand public que la preuve soutient et une formulation à éviter. Déjà établi et à ne pas redemander : réduire n'annule pas les risques, compensation par auto-titration, surfer sur l'envie, auto-compassion après un écart, jalons de l'arrêt, soutien de l'entourage. Questions :

1. Les tout premiers jours d'une personne qui prépare un arrêt : quelles premières actions ont une preuve (fixer une date d'arrêt, observer sa consommation, prévoir substituts et situations à risque, prévenir un proche, contacter une aide) ? Dans quel ordre les proposer ? Combien en proposer à la fois sans décourager ?
2. Même question pour une personne qui diminue sans date d'arrêt : quelles premières actions sont étayées, et que peut-on honnêtement dire de la diminution comme étape ?
3. Même question pour une personne qui vient d'arrêter : qu'est-ce qui compte dans les premiers jours (envies, manque, substituts, écart) ?
4. Un parcours d'accueil (« onboarding ») dans une application de santé utilisée seule : quel effet connu sur l'usage et l'abandon ? Quelle longueur ? Obligatoire ou passable ? Que doit-il dire (ce que l'app est et n'est pas, confidentialité, où trouver de l'aide) ?
5. Fixer d'emblée un premier petit objectif atteignable : quelle preuve dans l'arrêt du tabac (auto-efficacité), et quels risques (échec précoce, culpabilité) ?
