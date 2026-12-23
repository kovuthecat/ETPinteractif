/**
 * Dossier 6 — « La vapoteuse pour arrêter » (plan P12, S17).
 *
 * Autorité : `docs/patient/L4-apprendre-suite.md`, §B (écrans B1 à B8 et quiz B-1 à B-4, **texte
 * validé** à la gate G1 du 2026-12-13). Chaque phrase est recopiée MOT POUR MOT, un paragraphe par
 * phrase ; ses sources sont dans le doc, à côté d'elle. Ne rien reformuler ici sans repasser par le
 * doc : `src/patient/dossiers/rendu.test.tsx` vérifie que chaque texte s'y trouve tel quel.
 *
 * Identifiants : ceux du doc (`v1` à `v8` pour les écrans B1 à B8, illustrations `vap-v1` à
 * `vap-v7`, vignette `vap-vignette` ; B8 reprend le dessin de L4 A7, `psd-a7`, comme le doc le dit). Les huit écrans valent pour les trois objectifs : aucune
 * restriction par objectif, aucun écran propre à « je diminue » (B3, B4 et B7 le disent dans leur
 * texte, rien n'y est promis à la diminution seule).
 *
 * Aucun lien : le lien de sécurité de B8 (n° 6 c) est retiré, il est réservé au dossier des
 * substituts (décision 2026-12-23, n° 16). Le texte de B8 renvoie à un professionnel.
 *
 * Aucun chiffre sauf le 39 89 de B8 (décision n° 3 a : aucun chiffre d'efficacité).
 */
import type { Dossier } from './types';

export const VAPOTEUSE: Dossier = {
  id: 'vapoteuse',
  titre: 'La vapoteuse pour arrêter',
  vignette: 'vap-vignette',
  ecrans: [
    {
      id: 'v1',
      titre: 'Pour qui',
      texte: [
        'La vapoteuse s\'adresse aux personnes qui fument et veulent arrêter.',
        'Pour qui ne fume pas, elle n\'apporte rien : elle expose à la nicotine, qui rend dépendant.',
      ],
      illustration: 'vap-v1',
    },
    {
      id: 'v2',
      titre: 'Rien n\'y brûle, mais pas zéro risque',
      texte: [
        'La vapoteuse chauffe un liquide au lieu de brûler du tabac : il n\'y a pas de combustion.',
        'Elle expose ainsi à beaucoup moins de substances toxiques que la cigarette.',
        'Elle n\'est pas sans risque pour autant, et ses effets après de nombreuses années ne sont pas encore connus.',
      ],
      illustration: 'vap-v2',
    },
    {
      id: 'v3',
      titre: 'Ce qu\'elle apporte pour arrêter',
      texte: [
        'Dans les études, passer complètement à la vapoteuse a aidé plus de personnes à arrêter de fumer que les substituts nicotiniques.',
        'Beaucoup de personnes qui arrêtent ainsi continuent de vapoter longtemps.',
        'Le but final reste de se passer aussi de la vapoteuse, sans se presser.',
        'Les personnes de ces études étaient aussi accompagnées.',
        'En France, les autorités de santé recommandent d\'abord les substituts ; si l\'on choisit la vapoteuse, elles conseillent de se faire accompagner.',
      ],
      illustration: 'vap-v3',
    },
    {
      id: 'v4',
      titre: 'Vapoter et fumer à la fois',
      texte: [
        'Fumer moins en vapotant peut être une étape.',
        'Mais il n\'existe pas de petite dose sans risque pour le cœur : le but reste de ne plus fumer du tout.',
        'Mieux vaut donc que la période où l\'on fait les deux reste aussi courte que possible.',
      ],
      illustration: 'vap-v4',
    },
    {
      id: 'v5',
      titre: 'Bien l\'utiliser',
      texte: [
        'Vapotez à chaque envie de fumer, plutôt qu\'en continu toute la journée.',
        'Mieux vaut un dosage qui calme vraiment l\'envie : trop faible, il pousse à tirer plus souvent et à reprendre une cigarette.',
        'Nausées, vertiges ou cœur qui s\'emballe peuvent signaler un dosage trop fort.',
      ],
      illustration: 'vap-v5',
    },
    {
      id: 'v6',
      titre: 'Les précautions',
      texte: [
        'Gardez flacons et appareil hors de portée des enfants : le liquide est dangereux s\'il est avalé.',
        'N\'ajoutez rien au liquide, ne modifiez pas l\'appareil, et achetez les liquides en France.',
        'Et évitez de vapoter près des enfants.',
      ],
      illustration: 'vap-v6',
    },
    {
      id: 'v7',
      titre: 'Ensuite, arrêter la vapoteuse',
      texte: [
        'Une fois l\'arrêt du tabac bien installé, on peut envisager d\'arrêter aussi la vapoteuse.',
        'Le plus important reste de ne pas refumer.',
        'On peut réduire peu à peu, et un professionnel peut proposer des aides.',
      ],
      illustration: 'vap-v7',
    },
    {
      id: 'v8',
      titre: 'Se faire aider',
      texte: [
        'Pour choisir le matériel et le dosage, ou si vous avez une maladie ou un traitement en cours, demandez conseil avant de commencer, à un professionnel ou dans une boutique spécialisée.',
        'Être accompagné par un professionnel augmente les chances de réussir son arrêt : parlez-en à un médecin, une sage-femme, un infirmier ou un pharmacien, ou appelez Tabac Info Service au 39 89.',
      ],
      // La même que L4 A7 (un chemin en montée, deux rampes de part et d'autre) : le doc le dit (B8),
      // comme D7 le fait déjà dans le dossier 3. La seule illustration reprise d'un autre dossier.
      illustration: 'psd-a7',
    },
  ],
  // Quiz B-1 à B-4, validé en propre (G1 du 2026-12-13). Le choix juste est `c1` dans chaque question
  // (le ✔ du doc) ; l'ordre d'affichage des choix varie.
  quiz: [
    {
      id: 'q1',
      enonce: 'À qui s\'adresse la vapoteuse ?',
      choix: [
        {
          id: 'c2',
          texte: 'À tout le monde, puisqu\'elle est moins dangereuse que la cigarette.',
          juste: false,
          retour:
            'Pas tout à fait : moins dangereuse que fumer ne veut pas dire sans risque. Elle s\'adresse aux personnes qui fument et veulent arrêter.',
        },
        {
          id: 'c1',
          texte: 'Aux personnes qui fument et veulent arrêter.',
          juste: true,
          retour: 'Oui : pour qui ne fume pas, elle n\'apporte rien et expose à la nicotine, qui rend dépendant.',
        },
      ],
    },
    {
      id: 'q2',
      enonce: 'Léa vapote, et fume encore quelques cigarettes. Qu\'est-ce qui est le plus juste ?',
      choix: [
        {
          id: 'c1',
          texte: 'C\'est une étape possible, mais le but est d\'arrêter complètement la cigarette.',
          juste: true,
          retour:
            'Oui : il n\'existe pas de petite dose sans risque pour le cœur. Mieux vaut que cette période reste aussi courte que possible.',
        },
        {
          id: 'c2',
          texte: 'Elle a presque arrêté.',
          juste: false,
          retour: 'Pas tout à fait : même un petit nombre de cigarettes reste nocif pour le cœur. Le bénéfice vient de l\'arrêt complet de la cigarette.',
        },
        {
          id: 'c3',
          texte: 'Elle peut continuer ainsi aussi longtemps qu\'elle veut.',
          juste: false,
          retour:
            'Pas tout à fait : aucune durée n\'a été montrée sans risque. Mieux vaut passer complètement à la vapoteuse, et un professionnel peut l\'aider.',
        },
      ],
    },
    {
      id: 'q3',
      enonce: 'Par rapport à la cigarette, la vapoteuse…',
      choix: [
        {
          id: 'c2',
          texte: '… est sans danger.',
          juste: false,
          retour:
            'Pas tout à fait : elle n\'est pas sans risque, et ses effets à long terme ne sont pas encore connus. Elle reste moins dangereuse que de fumer.',
        },
        {
          id: 'c3',
          texte: '… est aussi dangereuse.',
          juste: false,
          retour: 'Pas tout à fait : rien n\'y brûle, et elle expose à beaucoup moins de substances toxiques que la cigarette.',
        },
        {
          id: 'c1',
          texte: '… expose à beaucoup moins de substances toxiques, sans être sans risque.',
          juste: true,
          retour: 'Oui : rien n\'y brûle. Mais ses effets après de nombreuses années ne sont pas encore connus.',
        },
      ],
    },
    {
      id: 'q4',
      enonce: 'Sami ne fume plus depuis plusieurs mois grâce à la vapoteuse. Et ensuite ?',
      choix: [
        {
          id: 'c2',
          texte: 'Il doit l\'arrêter tout de suite, quitte à refumer.',
          juste: false,
          retour: 'Pas tout à fait : le plus important est de ne pas refumer. Arrêter la vapoteuse vient ensuite, quand l\'arrêt du tabac est bien installé.',
        },
        {
          id: 'c1',
          texte: 'Il peut envisager d\'arrêter aussi la vapoteuse, sans refumer.',
          juste: true,
          retour:
            'Oui : une fois l\'arrêt du tabac bien installé, on peut réduire peu à peu, avec l\'aide d\'un professionnel si besoin. Le plus important reste de ne pas refumer.',
        },
        {
          id: 'c3',
          texte: 'Il peut fumer de temps en temps, puisqu\'il vapote.',
          juste: false,
          retour: 'Pas tout à fait : il n\'existe pas de petite dose sans risque pour le cœur. Le but reste de ne plus fumer du tout.',
        },
      ],
    },
  ],
};
