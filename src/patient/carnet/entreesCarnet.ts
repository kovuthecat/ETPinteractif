/**
 * Écriture du carnet de suivi (P12/S9) : l'écran « Noter une cigarette » et l'écran du carnet,
 * désormais séparés, passent tous deux par ici. Le format gardé ne change pas (`CLE_CARNET`, un
 * tableau d'entrées, la plus récente ajoutée en tête).
 *
 * **Écriture impossible** (stockage indisponible ou plein) : les entrées suivent quand même, en
 * mémoire, pour la session (repli de l'invariant n° 1, sur le modèle de `useObjectif`) — sans quoi
 * une cigarette notée disparaîtrait en revenant au carnet, qui relit à son ouverture. L'appelant
 * reçoit `ok: false` et le dit à l'écran. Effacement ou restauration depuis « Mes données » : la
 * mémoire est oubliée, le disque fait foi.
 */
import { ecartNote, type EcartNote } from '../compagnon/regles';
import { estMoment, penseeACopier, texteMomentLibre, type CarnetEntry } from '../lib/carnetSynthese';
import { noterPensee } from '../pensees/pensees';
import { lireBrut, readJSON, surChangementDonnees, writeJSON } from '../lib/storage';
import type { EtatObjectif } from '../objectif/objectif';
import type { SaisieCigarette } from './FormulaireCigarette';
import { CLE_CARNET } from './lireCarnet';

/** Entrées gardées en mémoire après une écriture refusée ; `null` = le disque fait foi. */
let enMemoire: CarnetEntry[] | null = null;

// Abonné dès le chargement du module, donc avant les écrans : ceux-ci relisent après l'oubli.
surChangementDonnees(() => {
  enMemoire = null;
});

function genId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** Les entrées du carnet : la mémoire de la session si une écriture a été refusée, sinon le disque. */
export function lireEntrees(): CarnetEntry[] {
  return enMemoire ?? readJSON<CarnetEntry[]>(CLE_CARNET, []);
}

/**
 * Écrit les entrées, puis relit la valeur brute pour savoir si l'écriture a tenu (comme
 * `ecrireObjectif`). Refusée : elles restent en mémoire pour la session. Ne lève jamais.
 */
export function ecrireEntrees(entrees: CarnetEntry[]): { ok: boolean } {
  const attendu = JSON.stringify(entrees);
  writeJSON(CLE_CARNET, entrees);
  let ok: boolean;
  try {
    ok = lireBrut(CLE_CARNET) === attendu;
  } catch {
    ok = false;
  }
  enMemoire = ok ? null : entrees;
  return { ok };
}

/**
 * Ce qu'une saisie donne une fois rangée : date telle quelle, contexte et ressenti sans espaces autour,
 * le moment seulement s'il est connu (P18/S5), son texte libre seulement sous « autre chose » (P23/S6) et
 * la pensée seulement si elle n'est pas vide (P21/S3) — sans moment ni pensée, l'entrée garde la forme d'avant.
 */
function ranger(saisie: SaisieCigarette): Omit<CarnetEntry, 'id'> {
  const momentLibre = texteMomentLibre(saisie.moment, saisie.momentLibre);
  return {
    dateHeure: saisie.dateHeure,
    contexte: saisie.contexte.trim(),
    ressenti: saisie.ressenti.trim(),
    ...(estMoment(saisie.moment) ? { moment: saisie.moment } : {}),
    ...(momentLibre !== undefined ? { momentLibre } : {}),
    ...(saisie.pensee.trim() !== '' ? { pensee: saisie.pensee.trim() } : {}),
  };
}

/**
 * Copie dans « Mes pensées-pièges » la pensée d'une cigarette notée ou modifiée, si elle est neuve
 * (`penseeACopier`) ; `noterPensee` dédoublonne. Indépendante de l'écriture du carnet : une écriture
 * refusée pour le carnet ne prive pas l'outil de la pensée.
 */
function copierPenseeVersOutil(avant: string | undefined, apres: string | undefined): void {
  const texte = penseeACopier(avant, apres);
  if (texte !== null) noterPensee(texte);
}

/** Résultat d'une cigarette neuve notée. */
export interface CigaretteNotee {
  entree: CarnetEntry;
  /** Pour « j'ai arrêté », le premier écart de son jour ou un suivant : la phrase à dire en dépend. */
  ecart: EcartNote;
  /** `false` : l'appareil a refusé l'écriture, l'entrée ne vit que pour la session. */
  ok: boolean;
}

/**
 * Note une cigarette neuve (écran « Noter une cigarette ») : en tête du carnet, et dit quel
 * écart elle est (`ecartNote`) — calculé ici seulement, jamais pour une modification.
 */
export function noterCigarette(saisie: SaisieCigarette, objectif: Pick<EtatObjectif, 'objectif' | 'dateArret'>): CigaretteNotee {
  const autres = lireEntrees();
  const entree: CarnetEntry = { id: genId(), ...ranger(saisie) };
  const ecart = ecartNote({ objectif: objectif.objectif, dateArret: objectif.dateArret, autres, saisie: entree });
  const { ok } = ecrireEntrees([entree, ...autres]);
  copierPenseeVersOutil(undefined, entree.pensee);
  return { entree, ecart, ok };
}

/**
 * Modifie une entrée existante (sur place, dans le carnet) : jamais de phrase après un écart. Un moment
 * décoché pendant la modification est retiré de l'entrée (elle est reconstruite, pas fusionnée).
 */
export function modifierCigarette(entrees: CarnetEntry[], id: string, saisie: SaisieCigarette): CarnetEntry[] {
  return entrees.map((entree) => (entree.id === id ? { id: entree.id, ...ranger(saisie) } : entree));
}

/**
 * La saisie que le formulaire rouvre pour modifier une entrée : tous ses champs, la pensée comprise
 * (sans elle, changer l'heure d'une cigarette effacerait sa pensée, `modifierCigarette` reconstruisant l'entrée).
 */
export function saisieDepuisEntree(entree: CarnetEntry): SaisieCigarette {
  return {
    dateHeure: entree.dateHeure,
    contexte: entree.contexte,
    ressenti: entree.ressenti,
    moment: entree.moment,
    momentLibre: entree.momentLibre,
    pensee: entree.pensee ?? '',
  };
}

/**
 * « Enregistrer » une modification : les entrées à jour, et la pensée copiée dans l'outil seulement si son
 * texte a changé par rapport à celle de l'entrée (P21/S3) — re-enregistrer sans y toucher ne copie rien.
 */
export function modifierEtCopier(entrees: CarnetEntry[], id: string, saisie: SaisieCigarette): CarnetEntry[] {
  const ancienne = entrees.find((entree) => entree.id === id)?.pensee;
  const suivantes = modifierCigarette(entrees, id, saisie);
  copierPenseeVersOutil(ancienne, saisie.pensee);
  return suivantes;
}
