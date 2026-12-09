/**
 * Petit util localStorage typé pour l'app patient (E3c, revue-chrome-2026-07).
 *
 * Persistance locale autorisée UNIQUEMENT côté bundle patient (cf. CLAUDE.md, invariant #1
 * amendé) : les données du patient (ex. dose de titration, carnet) restent sur son appareil,
 * jamais de réseau. Garde SSR / mode privé : si `localStorage` est indisponible ou lève
 * (quota dépassé, navigation privée qui bloque l'accès…), on retombe silencieusement sur le
 * fallback / on ignore l'écriture — l'outil doit rester utilisable en mémoire, jamais planter.
 */

function hasStorage(): boolean {
  try {
    return typeof localStorage !== 'undefined';
  } catch {
    return false;
  }
}

/** Lit une valeur JSON depuis localStorage ; renvoie `fallback` si absente, invalide ou stockage indisponible. */
export function readJSON<T>(key: string, fallback: T): T {
  if (!hasStorage()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Écrit une valeur JSON dans localStorage ; no-op silencieux si le stockage est indisponible/plein. */
export function writeJSON<T>(key: string, value: T): void {
  if (!hasStorage()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Stockage indisponible (mode privé, quota) : on continue en mémoire, jamais de crash.
  }
}

/** Préfixe commun de toutes les clés de l'app patient (`etp.patient.*`, `etp.tabac.*`). */
export const PREFIXE_DONNEES_PATIENT = 'etp.';

/** `true` si `localStorage` existe (ne garantit pas que les accès réussiront). */
export function stockageDisponible(): boolean {
  return hasStorage();
}

/**
 * Accès bruts, qui LÈVENT si le stockage est indisponible ou en erreur (contrairement à
 * `readJSON`/`writeJSON`) : pour la sauvegarde/restauration, qui doivent savoir si ça a échoué.
 */
export function lireBrut(cle: string): string | null {
  if (!hasStorage()) throw new Error('Stockage indisponible');
  return localStorage.getItem(cle);
}

export function ecrireBrut(cle: string, valeur: string): void {
  if (!hasStorage()) throw new Error('Stockage indisponible');
  localStorage.setItem(cle, valeur);
}

export function supprimerBrut(cle: string): void {
  if (!hasStorage()) throw new Error('Stockage indisponible');
  localStorage.removeItem(cle);
}

/** Liste les clés `etp.*` présentes ; lève si le stockage est indisponible. */
export function listerClesDonnees(): string[] {
  if (!hasStorage()) throw new Error('Stockage indisponible');
  const cles: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const cle = localStorage.key(i);
    if (cle !== null && cle.startsWith(PREFIXE_DONNEES_PATIENT)) cles.push(cle);
  }
  return cles;
}

const ecouteursChangement = new Set<() => void>();

/**
 * Abonne un miroir en mémoire aux changements globaux des données (effacement complet ou
 * restauration) : il doit se vider puis relire le disque. Renvoie le désabonnement.
 */
export function surChangementDonnees(rappel: () => void): () => void {
  ecouteursChangement.add(rappel);
  return () => {
    ecouteursChangement.delete(rappel);
  };
}

/** Ancien nom, conservé (utilisé par `usePatientStore` et les écrans). */
export const surEffacementDonnees = surChangementDonnees;

/** Prévient les miroirs en mémoire que les données du disque viennent de changer en bloc. */
export function notifierChangementDonnees(): void {
  ecouteursChangement.forEach((rappel) => rappel());
}

/**
 * Efface TOUTES les données locales de l'app patient (clés `etp.*`), les autres clés du
 * domaine restent. Tolère un stockage indisponible (repli silencieux), puis prévient les
 * miroirs en mémoire (sinon leur prochain `setList` réécrirait les anciennes valeurs).
 */
export function effacerDonneesPatient(): void {
  try {
    listerClesDonnees().forEach((cle) => localStorage.removeItem(cle));
  } catch {
    // Stockage indisponible : rien à effacer côté disque, on continue.
  }
  notifierChangementDonnees();
}
