/**
 * Contrôle des textes patient du protocole de modulation (plans/P4, `L2-agir.md` §H et §I).
 *
 * Module ordinaire (pas un fichier de test) : `modulation.test.ts` l'utilise, et les écrans
 * ou fiches qui écrivent leurs propres textes l'importent pour les contrôler de la même façon.
 *
 * Ce que l'app ne dit jamais : une dose (aucun chiffre en mg), un seuil de consommation,
 * une marque, un constat sur la personne ou son traitement, une promesse d'efficacité.
 */

export interface Interdit {
  /** Libellé court de la règle enfreinte, lisible dans un message de test. */
  regle: string;
  motif: RegExp;
}

export const INTERDITS: readonly Interdit[] = [
  // Aucune dose : ni chiffre en mg, ni dose de départ, cible ou plafond.
  { regle: 'valeur en mg', motif: /\d\s*mg\b|\bmg\b|milligramme/i },
  { regle: 'dose de départ, cible ou maximale', motif: /\bdoses?\s+(?:de\s+départ|initiale|cible|maximale)/i },
  { regle: 'plafond', motif: /\bplafond|au-delà\s+d['’]un\s+patch/i },
  // Aucun chiffre d'efficacité.
  { regle: 'pourcentage', motif: /\d\s*%|pour\s+cent/i },
  { regle: 'risque relatif', motif: /\bRR\b|risque\s+relatif/i },
  // Aucune marque : les substituts sont des médicaments, citer une marque expose à la publicité.
  {
    regle: 'marque',
    motif:
      /nicopatch|niquitin|nicorette|nicopass|nicotinell|nicotine\s+eg|zonnic|habitrol|microtab|champix|zyban|chantix/i,
  },
  // Aucun constat sur la personne ou son traitement (l'app ne les connaît pas).
  {
    regle: 'tournure d’observation',
    motif:
      /\b(?:votre|vos?)\s+(?:envies?|cigarettes?|doses?|patchs?|traitements?|signes|symptômes|sommeil|manque|niveau)\b/i,
  },
  { regle: 'tournure d’observation', motif: /dont\s+vous\s+avez\s+besoin/i },
  // Aucun seuil de consommation.
  { regle: 'seuil de consommation', motif: /cig\s*\/\s*j|cigarettes?\s*(?:par|\/)\s*jour|[<>≥≤]\s*\d+\s*cigarettes?/i },
  // Warfarine : absente de tous les RCP lus (`L2-agir.md` §I).
  { regle: 'warfarine', motif: /warfarine/i },
  // Conseil de forme : l'app ne prescrit pas une combinaison.
  { regle: 'conseil de forme', motif: /prenez\s+un\s+patch\s+et\s+une\s+gomme/i },
  // L'app informe, elle ne traite pas (`L2-agir.md` §I, présentation de l'app).
  {
    regle: 'promesse de traitement',
    motif: /supprime[a-z]*\s+l['’]envie|vous\s+aide[a-z]*\s+à\s+arrêter|cette\s+application\s+vous\s+aide/i,
  },
];

export interface Infraction {
  regle: string;
  extrait: string;
}

/** Infractions d'une chaîne : liste vide si le texte respecte toutes les règles. */
export function controlerTexte(texte: string): Infraction[] {
  const infractions: Infraction[] = [];
  for (const { regle, motif } of INTERDITS) {
    const trouve = motif.exec(texte);
    if (trouve) infractions.push({ regle, extrait: trouve[0] });
  }
  return infractions;
}

/** Toutes les chaînes d'une valeur (chaîne, tableau, objet, imbriqués), clés ignorées. */
export function aplatirTextes(valeur: unknown): string[] {
  if (typeof valeur === 'string') return [valeur];
  if (Array.isArray(valeur)) return valeur.flatMap(aplatirTextes);
  if (valeur !== null && typeof valeur === 'object') {
    return Object.values(valeur as Record<string, unknown>).flatMap(aplatirTextes);
  }
  return [];
}

/** Contrôle toutes les chaînes d'une valeur ; chaque infraction nomme le texte fautif. */
export function controlerTextes(valeur: unknown): Array<Infraction & { texte: string }> {
  return aplatirTextes(valeur).flatMap((texte) =>
    controlerTexte(texte).map((infraction) => ({ ...infraction, texte })),
  );
}
