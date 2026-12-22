import { useId, useState } from 'react';
import type { Item } from './banque';
import styles from './Question.module.css';

/** Position de départ du curseur sans réponse (le champ HTML en veut une) ; jamais enregistrée. */
const DEPART_CURSEUR = 50;

interface Props {
  item: Item;
  /** Réponse brute actuelle (nombre saisi, ou indice du choix) ; `undefined` : pas encore de réponse. */
  valeur?: number;
  /** Rend la valeur choisie. Le composant n'écrit rien lui-même : l'appelant décide (réponse isolée ou passation en cours). */
  onChange: (valeur: number) => void;
}

/**
 * Affiche UN item d'un test avec le texte et le mode de réponse de la banque : curseur 0–100
 * (`cds-1` seulement), champ numérique, ou boutons radio. Aucune reformulation, aucun écrit.
 */
export function Question({ item, valeur, onChange }: Props) {
  const idTexte = useId();

  return (
    <fieldset className={styles.question}>
      <legend id={idTexte} className={styles.legende}>
        {item.consigne && <span className={styles.consigne}>{item.consigne}</span>}
        <span className={styles.texte}>{item.texte}</span>
      </legend>
      {item.mode === 'curseur' && (
        <Curseur idTexte={idTexte} bornes={item.bornes} valeur={valeur} onChange={onChange} />
      )}
      {item.mode === 'nombre' && (
        <Nombre idTexte={idTexte} unite={item.unite} valeur={valeur} onChange={onChange} />
      )}
      {item.mode === 'choix' && <Choix item={item} valeur={valeur} onChange={onChange} />}
      {item.repere && <p className={styles.repere}>{item.repere}</p>}
    </fieldset>
  );
}

/**
 * Curseur 0–100, sans valeur posée d'avance : tant qu'il n'a pas été déplacé (au doigt ou au clavier),
 * `valeur` reste `undefined`, l'appelant ne reçoit rien et la question n'est pas répondue. Le champ HTML
 * exige une position : le milieu sert de point de départ, jamais de réponse. Le toucher sans le déplacer
 * n'est pas un geste. Exporté pour le test, qui y joue les gestes.
 */
export function Curseur({
  idTexte,
  bornes = ['0', '100'],
  valeur,
  onChange,
}: {
  idTexte: string;
  bornes?: readonly [string, string];
  valeur?: number;
  onChange: (valeur: number) => void;
}) {
  const vide = valeur === undefined;
  const idBornes = `${idTexte}-bornes`;
  return (
    <div className={styles.curseur}>
      <input
        type="range"
        className={styles.range}
        min={0}
        max={100}
        step={1}
        data-vide={vide}
        value={vide ? DEPART_CURSEUR : valeur}
        aria-labelledby={idTexte}
        aria-describedby={idBornes}
        aria-valuetext={vide ? 'pas encore de réponse' : String(valeur)}
        onChange={(e) => onChange(Number(e.currentTarget.value))}
      />
      <div id={idBornes} className={styles.bornes} aria-hidden="true">
        <span>{bornes[0]}</span>
        <span>{bornes[1]}</span>
      </div>
      <p className={styles.valeur} aria-live="polite">
        {vide ? 'Déplacez le curseur pour répondre' : `Votre réponse : ${valeur}`}
      </p>
    </div>
  );
}

function Nombre({
  idTexte,
  unite,
  valeur,
  onChange,
}: {
  idTexte: string;
  unite?: string;
  valeur?: number;
  onChange: (valeur: number) => void;
}) {
  // Saisie en cours : permet un champ vide ou à demi tapé sans rendre de valeur à l'appelant.
  const [saisie, setSaisie] = useState<string | null>(null);
  const affiche = saisie ?? (valeur === undefined ? '' : String(valeur));

  return (
    <div className={styles.nombre}>
      <input
        type="number"
        className={styles.champ}
        inputMode="numeric"
        min={0}
        step={1}
        value={affiche}
        aria-labelledby={idTexte}
        onChange={(e) => {
          const brut = e.currentTarget.value;
          setSaisie(brut);
          const n = Number(brut);
          if (brut.trim() !== '' && Number.isFinite(n) && n >= 0) onChange(n);
        }}
        onBlur={() => setSaisie(null)}
      />
      {unite && <span className={styles.unite}>{unite}</span>}
    </div>
  );
}

function Choix({
  item,
  valeur,
  onChange,
}: {
  item: Item;
  valeur?: number;
  onChange: (valeur: number) => void;
}) {
  return (
    <div className={styles.choix}>
      {item.choix?.map((libelle, indice) => (
        <label key={libelle} className={styles.option} data-choisi={valeur === indice}>
          <input
            type="radio"
            className={styles.radio}
            name={item.id}
            checked={valeur === indice}
            onChange={() => onChange(indice)}
          />
          <span>{libelle}</span>
        </label>
      ))}
    </div>
  );
}
