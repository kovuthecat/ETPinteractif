import { useId, useState } from 'react';
import type { Item } from './banque';
import styles from './Question.module.css';

interface Props {
  item: Item;
  /** Réponse brute actuelle (nombre saisi, ou indice du choix) ; `undefined` : pas encore de réponse. */
  valeur?: number;
  /** Rend la valeur choisie. Le composant n'écrit rien lui-même : l'appelant décide (réponse isolée ou passation en cours). */
  onChange: (valeur: number) => void;
}

/**
 * Affiche UN item d'un test avec son texte et son mode de réponse d'origine : curseur 0–100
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
      {item.mode === 'curseur' && <Curseur idTexte={idTexte} valeur={valeur} onChange={onChange} />}
      {item.mode === 'nombre' && (
        <Nombre idTexte={idTexte} unite={item.unite} valeur={valeur} onChange={onChange} />
      )}
      {item.mode === 'choix' && <Choix item={item} valeur={valeur} onChange={onChange} />}
    </fieldset>
  );
}

function Curseur({
  idTexte,
  valeur,
  onChange,
}: {
  idTexte: string;
  valeur?: number;
  onChange: (valeur: number) => void;
}) {
  return (
    <div className={styles.curseur}>
      <input
        type="range"
        className={styles.range}
        min={0}
        max={100}
        step={1}
        value={valeur ?? 50}
        aria-labelledby={idTexte}
        aria-valuetext={valeur === undefined ? 'pas encore de réponse' : String(valeur)}
        onChange={(e) => onChange(Number(e.currentTarget.value))}
        // Sans réponse, le curseur est posé à 50 sans l'être vraiment : un appui sans déplacement le valide.
        onPointerUp={(e) => {
          if (valeur === undefined) onChange(Number(e.currentTarget.value));
        }}
      />
      <div className={styles.bornes} aria-hidden="true">
        <span>0</span>
        <span>100</span>
      </div>
      <p className={styles.valeur} aria-live="polite">
        {valeur === undefined ? 'Déplacez le curseur pour répondre' : `Votre réponse : ${valeur}`}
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
