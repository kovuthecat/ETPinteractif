import { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, Minus, Plus } from 'lucide-react';
import type { OutilInteractifProps } from './types';
import {
  calculerEconomies,
  dateEnToutesLettres,
  economiesDepuis,
  jourLocal,
  normaliserCigsParPaquet,
  parseEntree,
} from './tirelireCalcul';
import styles from './Tirelire.module.css';

/**
 * Outil interactif « Se récompenser — la tirelire » (`outil-recompense`, OI6,
 * plans/outils-interactifs-2026-07/S3.md). Remplace le stub posé en S1 : calculette
 * d'économies (jour/semaine/mois/an) + champ de récompense libre, persistée pour la
 * fiche via `store` (bundle-agnostique, comme `VagueCraving`/`RespirationGuidee`).
 *
 * Gate G3 tranché (2026-07-21) : prix du paquet par défaut 12 €, 20 cigarettes/paquet.
 * Arrondis calendaires : voir `tirelireCalcul.ts` (mois = 30 jours, année = 365 jours).
 */

const DEFAULT_CIGS_PAR_JOUR = 10;
const DEFAULT_PRIX_PAQUET = 12; // Gate G3 — à confirmer, donnée susceptible de dater
const DEFAULT_CIGS_PAR_PAQUET = 20; // Gate G3

// Sentence extraite verbatim du `principe` de `outil-recompense` (NE PAS reformuler) :
// « ... Ce n'est pas du luxe, c'est une stratégie. »
const RAPPEL_PRINCIPE = "Ce n'est pas du luxe, c'est une stratégie.";

function formatEuro(value: number, decimales: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(value);
}

interface ChampNumeriqueProps {
  label: string;
  /** `null` : champ vide (forme de l'app seulement — la personne n'a pas encore donné son chiffre). */
  valeur: number | null;
  /** Amorce d'un champ vide (forme de l'app). */
  placeholder?: string;
  /** Un champ vidé redevient `null` au lieu de garder sa dernière valeur (forme de l'app). */
  videPossible?: boolean;
  /** Attribut `data-outil` posé sur la mention lisible, forme de l'app seulement. */
  formeApp?: boolean;
  suffixe?: string;
  step: number;
  min?: number;
  /** décimales conservées à la saisie (arrondi). */
  decimales?: number;
  /** affiche toujours `decimales` décimales (montants en euros) ; sinon, valeur brute. */
  fixe?: boolean;
  /** message lié au champ (aria-describedby), annoncé aux lecteurs d'écran. */
  annonce?: string;
  onChange: (v: number | null) => void;
}

function afficher(valeur: number, decimales: number, fixe: boolean): string {
  return (fixe && decimales > 0 ? valeur.toFixed(decimales) : String(valeur)).replace('.', ',');
}

/** Contrôle « gros » (S3 étape 1) : boutons ± (cible ≥ 44px) + saisie directe possible. */
function ChampNumerique({
  label,
  valeur,
  placeholder,
  videPossible = false,
  formeApp = false,
  suffixe,
  step,
  min = 0,
  decimales = 0,
  fixe = false,
  annonce,
  onChange,
}: ChampNumeriqueProps) {
  // Brouillon de saisie : garde « 6, » ou « » tel que tapé tant que le champ est actif, pour
  // que la virgule décimale puisse être saisie ; il disparaît à la sortie du champ.
  const [brouillon, setBrouillon] = useState<string | null>(null);
  const descId = annonce ? `${label.replace(/\s+/g, '-')}-annonce` : undefined;
  return (
    <div className={styles.champ}>
      <span className={styles.champLabel}>{label}</span>
      <div className={styles.champControles}>
        <button
          type="button"
          className={styles.champBtn}
          onClick={() => {
            setBrouillon(null);
            if (valeur === null) return;
            onChange(Math.max(min, Number((valeur - step).toFixed(2))));
          }}
          aria-label={`Diminuer ${label}`}
        >
          <Minus aria-hidden="true" />
        </button>
        <input
          type="text"
          inputMode="decimal"
          className={styles.champInput}
          value={brouillon ?? (valeur === null ? '' : afficher(valeur, decimales, fixe))}
          placeholder={placeholder}
          onChange={(e) => {
            setBrouillon(e.target.value);
            if (e.target.value.trim() === '') {
              if (videPossible) onChange(null);
              return;
            }
            const parsed = parseEntree(e.target.value, valeur ?? 0);
            const facteur = 10 ** decimales;
            onChange(Math.max(min, Math.round(parsed * facteur) / facteur));
          }}
          onBlur={() => setBrouillon(null)}
          aria-label={label}
          aria-describedby={descId}
        />
        {suffixe && (
          <span className={styles.champSuffixe} {...(formeApp ? { 'data-outil': 'lisible' } : undefined)}>
            {suffixe}
          </span>
        )}
        <button
          type="button"
          className={styles.champBtn}
          onClick={() => {
            setBrouillon(null);
            onChange(Number(((valeur ?? 0) + step).toFixed(2)));
          }}
          aria-label={`Augmenter ${label}`}
        >
          <Plus aria-hidden="true" />
        </button>
      </div>
      {annonce && (
        <p id={descId} role="status">
          {annonce}
        </p>
      )}
    </div>
  );
}

/** `null` : pas encore donné (forme de l'app seulement ; la consultation a toujours ses valeurs de départ). */
interface Etat {
  cigsParJour: number | null;
  prixPaquet: number | null;
  cigsParPaquet: number;
  recompense: string;
}

/**
 * Chiffres que l'app connaît déjà (Mon objectif), lus par l'app et passés ici : la tirelire ne les
 * écrit jamais. Chacun est facultatif ; un chiffre absent laisse son champ vide.
 */
export interface ValeursDepartTirelire {
  cigsParJour?: number;
  prixPaquet?: number;
  cigsParPaquet?: number;
  /**
   * Qui a arrêté : le jour de son arrêt (`AAAA-MM-JJ`). La tirelire dit alors la somme déjà gardée depuis
   * ce jour (P18/S6). Sans cette date (ou date à venir), aucune somme passée n'est annoncée.
   */
  depuisLe?: string;
  /** Qui n'a pas arrêté (diminue, prépare, réfléchit) : le calcul est une hypothèse, il dit « si vous arrêtiez ». */
  siArret?: boolean;
}

interface TirelireProps extends OutilInteractifProps {
  /** Forme de l'app : d'où partent les compteurs quand la tirelire n'a encore rien enregistré. */
  valeursDepart?: ValeursDepartTirelire;
  /**
   * Forme de l'app : le jour d'aujourd'hui (`AAAA-MM-JJ`), injecté pour compter les jours depuis l'arrêt.
   * Absent : le jour du téléphone, lu au rendu — jamais une date figée dans le code.
   */
  aujourdhui?: string;
}

/** Une valeur enregistrée sous forme de texte : vide ou illisible → `null` (forme de l'app). */
function nombreOuNull(brut: string | undefined): number | null {
  if (brut === undefined || brut.trim() === '') return null;
  const n = parseEntree(brut, Number.NaN);
  return Number.isNaN(n) ? null : n;
}

function strictementPositif(n: number | undefined): number | null {
  return n !== undefined && Number.isFinite(n) && n > 0 ? n : null;
}

const ETAT_DEFAUT: Etat = {
  cigsParJour: DEFAULT_CIGS_PAR_JOUR,
  prixPaquet: DEFAULT_PRIX_PAQUET,
  cigsParPaquet: DEFAULT_CIGS_PAR_PAQUET,
  recompense: '',
};

/** Les trois chiffres d'un calcul sont donnés. */
function complet(e: Etat): e is Etat & { cigsParJour: number; prixPaquet: number } {
  return e.cigsParJour !== null && e.prixPaquet !== null;
}

function ligneSynthese(e: Etat & { cigsParJour: number; prixPaquet: number }): string {
  const eco = calculerEconomies(e.cigsParJour, e.prixPaquet, e.cigsParPaquet);
  const base = `~${formatEuro(eco.parMois, 0)}/mois économisés (~${formatEuro(eco.parAn, 0)}/an)`;
  return e.recompense.trim() ? `${base} → récompense prévue : ${e.recompense.trim()}` : base;
}

export default function Tirelire({
  outil,
  store,
  onClose,
  formeApp = false,
  valeursDepart,
  aujourdhui,
}: TirelireProps) {
  const paramsKey = `${outil.id}.params`;
  // Attribut `data-outil` posé dans la forme de l'app seulement : la consultation n'en voit rien.
  const app = (nom: string) => (formeApp ? { 'data-outil': nom } : undefined);

  // Forme de l'app (planche 6-A) : jamais un chiffre que la personne n'a pas donné. Départ, dans cet
  // ordre : ce que la tirelire a déjà enregistré ; sinon Mon objectif ; sinon des champs vides.
  const depart: Etat = {
    cigsParJour: strictementPositif(valeursDepart?.cigsParJour),
    prixPaquet: strictementPositif(valeursDepart?.prixPaquet),
    cigsParPaquet: strictementPositif(valeursDepart?.cigsParPaquet) ?? DEFAULT_CIGS_PAR_PAQUET,
    recompense: '',
  };
  const [repris, setRepris] = useState(
    () => formeApp && store.get(paramsKey).length !== 4 && (depart.cigsParJour !== null || depart.prixPaquet !== null),
  );

  // Lecture dans l'initialiseur (P1/S7) : l'état de départ vient du store injecté, sans effet
  // de montage — donc aucune écriture des valeurs par défaut (StrictMode rejoue les effets).
  const [etat, setEtat] = useState<Etat>(() => {
    const saved = store.get(paramsKey);
    if (formeApp) {
      if (saved.length !== 4) return depart;
      return {
        cigsParJour: nombreOuNull(saved[0]),
        prixPaquet: nombreOuNull(saved[1]),
        cigsParPaquet: normaliserCigsParPaquet(parseEntree(saved[2], DEFAULT_CIGS_PAR_PAQUET)).valeur,
        recompense: saved[3] ?? '',
      };
    }
    if (saved.length !== 4) return ETAT_DEFAUT;
    return {
      cigsParJour: parseEntree(saved[0], DEFAULT_CIGS_PAR_JOUR),
      prixPaquet: parseEntree(saved[1], DEFAULT_PRIX_PAQUET),
      cigsParPaquet: normaliserCigsParPaquet(parseEntree(saved[2], DEFAULT_CIGS_PAR_PAQUET)).valeur,
      recompense: saved[3] ?? '',
    };
  });
  const [avanceOuvert, setAvanceOuvert] = useState(false);
  const [paquetCorrige, setPaquetCorrige] = useState(false);

  // Persistance (S3 étape 4) : une ligne de synthèse pour la fiche (clé = `outil.id`, même
  // mécanisme que `BoiteAOutilsModule` → `consultationStore.get(outil.id)`) + les paramètres
  // bruts (clé dérivée). Écrite uniquement sur une modification venue de l'utilisateur.
  const modifier = (patch: Partial<Etat>) => {
    const suivant = { ...etat, ...patch };
    setEtat(suivant);
    setRepris(false);
    // Sans les deux chiffres, aucune somme : la ligne de synthèse reste vide (forme de l'app seulement).
    store.setList(outil.id, complet(suivant) ? [ligneSynthese(suivant)] : []);
    store.setList(paramsKey, [
      String(suivant.cigsParJour ?? ''),
      String(suivant.prixPaquet ?? ''),
      String(suivant.cigsParPaquet),
      suivant.recompense,
    ]);
  };

  const { cigsParJour, prixPaquet, cigsParPaquet, recompense } = etat;
  const eco = useMemo(
    () => (cigsParJour === null || prixPaquet === null ? null : calculerEconomies(cigsParJour, prixPaquet, cigsParPaquet)),
    [cigsParJour, prixPaquet, cigsParPaquet],
  );

  // Forme de l'app (P18/S6) : pour qui a arrêté, la somme déjà gardée depuis sa date d'arrêt, à partir des
  // chiffres de l'écran ; pour qui n'a pas arrêté, le calcul se lit « si vous arrêtiez ».
  const jourDuJour = aujourdhui ?? jourLocal(new Date());
  const depuis =
    formeApp && cigsParJour !== null && prixPaquet !== null
      ? economiesDepuis(cigsParJour, prixPaquet, cigsParPaquet, valeursDepart?.depuisLe, jourDuJour)
      : null;

  return (
    <div className={styles.module}>
      <button type="button" className={styles.backBtn} onClick={onClose} data-sortie-outil="">
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      <p className={styles.intro} {...app('lisible')}>
        {outil.accroche}
      </p>

      {/* Forme de l'app : d'où viennent les chiffres, tant que la personne n'y a pas touché. */}
      {repris && <p {...app('repris')}>Repris de Mon objectif</p>}

      <div className={`${styles.entreesCard} card`}>
        <ChampNumerique
          label="Cigarettes par jour"
          valeur={cigsParJour}
          step={formeApp ? 1 : 0.5}
          decimales={1}
          formeApp={formeApp}
          videPossible={formeApp}
          placeholder={formeApp ? 'Combien par jour ?' : undefined}
          onChange={(v) => modifier({ cigsParJour: v })}
        />
        <ChampNumerique
          label="Prix du paquet"
          valeur={prixPaquet}
          suffixe="€"
          step={0.5}
          decimales={2}
          fixe
          formeApp={formeApp}
          videPossible={formeApp}
          placeholder={formeApp ? 'En euros' : undefined}
          onChange={(v) => modifier({ prixPaquet: v })}
        />

        <button
          type="button"
          className={styles.avanceToggle}
          onClick={() => setAvanceOuvert((v) => !v)}
          aria-expanded={avanceOuvert}
        >
          <ChevronDown aria-hidden="true" className={avanceOuvert ? styles.chevronOuvert : undefined} />
          Cigarettes par paquet ({cigsParPaquet})
        </button>
        {avanceOuvert && (
          <ChampNumerique
            label="Cigarettes par paquet"
            valeur={cigsParPaquet}
            step={1}
            formeApp={formeApp}
            annonce={paquetCorrige ? 'Un paquet compte au moins 1 cigarette : la valeur a été ramenée à 1.' : undefined}
            onChange={(v) => {
              const n = normaliserCigsParPaquet(v ?? 0);
              setPaquetCorrige(n.corrige);
              modifier({ cigsParPaquet: n.valeur });
            }}
          />
        )}
      </div>

      {depuis !== null && valeursDepart?.depuisLe !== undefined && (
        <p className={styles.recompenseLabel} {...app('depuis')}>
          Depuis le {dateEnToutesLettres(valeursDepart.depuisLe, jourDuJour)} : environ {formatEuro(depuis.somme, 0)} de
          côté.
        </p>
      )}
      {formeApp && valeursDepart?.siArret === true && eco !== null && (
        <p className={styles.recompenseLabel} {...app('si-arret')}>
          Si vous arrêtiez, voici ce que vous garderiez.
        </p>
      )}

      <div className={styles.paliers}>
        <div className={`${styles.palier} card`}>
          <span className={styles.palierLabel} {...app('lisible')}>
            Par jour
          </span>
          <span className={styles.palierValeur}>{eco ? formatEuro(eco.parJour, 2) : '—'}</span>
        </div>
        <div className={`${styles.palier} card`}>
          <span className={styles.palierLabel} {...app('lisible')}>
            Par semaine
          </span>
          <span className={styles.palierValeur}>{eco ? formatEuro(eco.parSemaine, 2) : '—'}</span>
        </div>
        <div className={`${styles.palier} card`}>
          <span className={styles.palierLabel} {...app('lisible')}>
            Par mois
          </span>
          <span className={styles.palierValeur}>{eco ? formatEuro(eco.parMois, 0) : '—'}</span>
        </div>
        <div className={`${styles.palier} ${styles.palierAn} card`} {...app('palier-an')}>
          <span className={styles.palierLabel} {...app('lisible')}>
            Par an
          </span>
          <span className={styles.palierValeur} {...app('valeur-an')}>
            {eco ? formatEuro(eco.parAn, 0) : '—'}
          </span>
        </div>
      </div>
      {formeApp && eco === null && <p {...app('invite')}>Entrez vos chiffres pour voir la somme.</p>}

      <label className={styles.recompenseBloc}>
        <span className={styles.recompenseLabel}>Ma récompense</span>
        <input
          type="text"
          className={styles.recompenseInput}
          value={recompense}
          onChange={(e) => modifier({ recompense: e.target.value })}
          placeholder="Ce que je m'offre avec cette somme…"
        />
      </label>

      <p className={styles.aparte} {...app('lisible')}>
        {RAPPEL_PRINCIPE}
      </p>
    </div>
  );
}
