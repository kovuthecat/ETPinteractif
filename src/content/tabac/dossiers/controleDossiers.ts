/**
 * Contrôles de contenu des dossiers de l'app patient (plan P11, S10 ; `docs/patient/L4-apprendre.md`
 * §0, §G et §J). Module ordinaire sur le modèle de `../controleTextes.ts` : `controleDossiers.test.ts`
 * l'applique à chaque entrée de `DOSSIERS`, et S12 à S14 l'ont donc pour garde-fou en écrivant.
 *
 * Ce que l'app ne dit jamais dans un dossier (en plus des `INTERDITS` communs : dose, pourcentage,
 * marque, tournure d'observation…) : un pronostic, une catégorie de personne, la durée d'une envie
 * ou d'un manque, un mot d'examen (note, score, bravo, « faux »).
 */
import { INTERDITS, type Interdit } from '../controleTextes';
import type { Dossier, QuestionQuiz } from './types';

/**
 * Interdits propres à L4 (section J du doc). Volontairement étroits : un motif trop large
 * condamnerait un texte validé (« Ce n'est pas un échec », « faux pas », « faire le point »).
 */
export const INTERDITS_L4: readonly Interdit[] = [
  // Aucun pronostic : ni risque personnel, ni années de vie, ni prédiction de rechute.
  {
    regle: 'pronostic',
    motif:
      /\bvotre\s+risque|\bvos\s+chances\b|\b(?:années?|ans)\s+de\s+vie\b|\bvous\s+(?:allez|risquez\s+de)\s+(?:rechuter|échouer)|\bvous\s+rechuterez/i,
  },
  // Aucune catégorie de personne.
  {
    regle: 'catégorie de personne',
    motif:
      /\bgros\s+fumeurs?|\bfumeurs?\s+(?:occasionnels?|réguliers?|légers?|lourds?)|\bfemmes?\s+enceintes?|\bgrossesse|\benceintes?\b|\bpersonnes?\s+âgées?/i,
  },
  // Aucune durée d'une envie : ni « 3 à 5 minutes », ni « l'envie dure N », ni une envie chiffrée en minutes.
  {
    regle: 'durée d’une envie',
    motif:
      /\b\d+\s*(?:à|ou|-|–)\s*\d+\s*minutes?|\bl['’]envie\s+(?:dure|passe\s+en)\s+\d|\b(?:envie|vague)\b[^.!?]{0,40}\b\d+\s*minutes?/i,
  },
  // Aucune durée fixe du manque, aucun délai de retour des récepteurs (« 6 à 12 semaines », « 21 jours »).
  {
    regle: 'durée fixe du manque',
    motif: /\b\d+\s*(?:à|ou|-|–)\s*\d+\s*(?:jours|semaines|mois)\b|\b21\s+jours\b/i,
  },
  // Aucune étiquette collée à la personne après une cigarette (dossier 4) : ni « craqué », ni « rechuté »,
  // ni « échoué » ou « votre échec », ni « retour à zéro », ni « tout gâché / tout est perdu ». Étroit
  // exprès : « Ce n'est pas un échec », « faux pas » et le distracteur « Chaque échec rapproche… »
  // sont des textes validés. (Pas de `\b` après une lettre accentuée : il ne fonctionne pas en JS sans `u`.)
  {
    regle: 'étiquette sur la personne',
    motif:
      /\bcraqu(?:é|ée|és|ées|er|ons|ez|e|age)(?![a-zà-ÿ])|\brechut(?:é|ée|és|ées)(?![a-zà-ÿ])|\b(?:avez|ai|a|as|êtes|suis|est)\s+(?:échoué|échoue)(?![a-zà-ÿ])|\b(?:votre|mon|son|ton)\s+échec(?![a-zà-ÿ])|\b(?:en|un)\s+échec\s+(?:personnel|complet|total)|\bretour\s+(?:à\s+(?:la\s+case\s+départ|zéro)|au\s+point\s+de\s+départ)|\btout\s+(?:est\s+)?(?:gâché|perdu)(?![a-zà-ÿ])|\bvous\s+avez\s+tout\s+gâché/i,
  },
  // Aucun mot d'examen : ni note, ni score, ni « bravo », ni « faux ». « Faux pas » (dossier 4) passe.
  {
    regle: 'mot d’examen',
    motif:
      /\bbravo\b|\bfélicitations?\b|\bscore\b|\b(?:bonnes?|mauvaises?)\s+réponses?\b|\bréponses?\s+(?:fausses?|incorrectes?|erronées?)|(?:^|[.!?:]\s+)faux\b(?!\s+pas)|\b(?:votre|une|la)\s+note\b|\bnote\s+(?:de|finale)\b|\b\d+\s*\/\s*\d+\b/i,
  },
];

/** Un manquement : la règle enfreinte, l'endroit du dossier, et l'extrait fautif s'il y en a un. */
export interface Manquement {
  regle: string;
  /** Où : « écran a1 », « quiz q2 · retour du choix c3 »… */
  ou: string;
  extrait?: string;
}

/** Doublons d'une liste d'identifiants (chacun rendu une fois). */
function doublons(ids: readonly string[]): string[] {
  const vus = new Set<string>();
  const repetes = new Set<string>();
  for (const id of ids) {
    if (vus.has(id)) repetes.add(id);
    vus.add(id);
  }
  return [...repetes];
}

/** Infractions d'un texte : les `INTERDITS` communs, puis ceux de L4. */
function infractionsTexte(texte: string): Array<{ regle: string; extrait: string }> {
  const sortie: Array<{ regle: string; extrait: string }> = [];
  for (const { regle, motif } of [...INTERDITS, ...INTERDITS_L4]) {
    const trouve = motif.exec(texte);
    if (trouve) sortie.push({ regle, extrait: trouve[0] });
  }
  return sortie;
}

function manquementsQuestion(q: QuestionQuiz): Manquement[] {
  const ou = `question ${q.id}`;
  const m: Manquement[] = [];
  if (q.choix.length < 2) m.push({ regle: 'question à moins de deux choix', ou });
  if (q.choix.filter((c) => c.juste).length !== 1) {
    m.push({ regle: 'question sans exactement un choix juste', ou });
  }
  for (const id of doublons(q.choix.map((c) => c.id))) {
    m.push({ regle: 'identifiant en double', ou, extrait: id });
  }
  for (const c of q.choix) {
    if (c.retour.trim() === '') m.push({ regle: 'choix sans retour', ou: `${ou} · choix ${c.id}` });
  }
  return m;
}

/** Les textes d'un dossier, chacun avec l'endroit où il s'affiche (titres, écrans, énoncés, choix, retours). */
function textesDuDossier(d: Dossier): Array<{ ou: string; texte: string }> {
  const t: Array<{ ou: string; texte: string }> = [{ ou: 'titre du dossier', texte: d.titre }];
  for (const e of d.ecrans) {
    t.push({ ou: `écran ${e.id} · titre`, texte: e.titre });
    e.texte.forEach((phrase, i) => t.push({ ou: `écran ${e.id} · texte ${i + 1}`, texte: phrase }));
  }
  for (const q of d.quiz) {
    t.push({ ou: `question ${q.id} · énoncé`, texte: q.enonce });
    for (const c of q.choix) {
      t.push({ ou: `question ${q.id} · choix ${c.id}`, texte: c.texte });
      t.push({ ou: `question ${q.id} · retour du choix ${c.id}`, texte: c.retour });
    }
  }
  return t;
}

/** Manquements d'un dossier : liste vide s'il respecte toutes les règles. */
export function controlerDossier(d: Dossier): Manquement[] {
  const m: Manquement[] = [];
  if (d.ecrans.length === 0) m.push({ regle: 'dossier sans écran', ou: `dossier ${d.id}` });

  for (const id of doublons(d.ecrans.map((e) => e.id))) {
    m.push({ regle: 'identifiant en double', ou: `dossier ${d.id} · écrans`, extrait: id });
  }
  for (const id of doublons(d.quiz.map((q) => q.id))) {
    m.push({ regle: 'identifiant en double', ou: `dossier ${d.id} · questions`, extrait: id });
  }
  for (const e of d.ecrans) {
    if (e.texte.every((phrase) => phrase.trim() === '')) {
      m.push({ regle: 'écran sans texte', ou: `écran ${e.id}` });
    }
  }
  for (const q of d.quiz) m.push(...manquementsQuestion(q));

  for (const { ou, texte } of textesDuDossier(d)) {
    for (const { regle, extrait } of infractionsTexte(texte)) {
      m.push({ regle: `texte interdit : ${regle}`, ou, extrait });
    }
  }
  return m;
}

/** Contrôle d'ensemble du registre : chaque dossier, plus les identifiants de dossier en double. */
export function controlerRegistre(dossiers: readonly Dossier[]): Manquement[] {
  const m: Manquement[] = [];
  for (const id of doublons(dossiers.map((d) => d.id))) {
    m.push({ regle: 'identifiant en double', ou: 'registre des dossiers', extrait: id });
  }
  for (const d of dossiers) m.push(...controlerDossier(d));
  return m;
}
