import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { surChangementDonnees } from '../lib/storage';
import type { EtatObjectif, Jour } from '../objectif/objectif';
import { epinglerIndicateur, MAX_INDICATEURS, retirerIndicateur } from './gestes';
import { useSourcesIndicateurs } from './useSourcesIndicateurs';
import { valeursIndicateurs } from './valeursIndicateurs';
import {
  CHOISIR_MES_REPERES,
  EPINGLER,
  PAS_ENCORE_DE_VALEUR,
  reperesAffiches,
  SOUS_TITRE_CHOIX_REPERES,
  SUR_L_ACCUEIL,
  TITRE_CHOIX_REPERES,
  TROIS_REPERES_AU_PLUS,
} from './victoires';
import styles from './progression.module.css';

/**
 * « Choisir mes repères » demande à Mon parcours de s'ouvrir sur la liste : un drapeau d'une seule
 * visite, en mémoire (rien n'est écrit sur l'appareil), levé par l'appel qui l'a posé.
 */
let demande = false;

/** Aujourd'hui : « Choisir mes repères ». Appelé juste avant d'ouvrir Mon parcours. */
export function demanderChoixReperes(): void {
  demande = true;
}

function consommerDemande(): boolean {
  const d = demande;
  demande = false;
  return d;
}

interface ChoixReperesProps {
  objectif: EtatObjectif;
  jour: Jour;
}

/**
 * Dans Mon parcours : les repères que l'objectif courant propose, chacun avec ce qu'il dit
 * aujourd'hui et de quoi l'épingler sur l'accueil ou l'en retirer (`L3-tenir-ajouts.md` §N ; maquette
 * `L3-tenir-ajouts.html`, planche 1, variante C). Trois au plus ; au quatrième, l'écran dit qu'il
 * faut en retirer un et n'en retire aucun. Sans objectif, rien : l'accueil reste celui d'avant.
 * Replié par défaut ; sous son titre, « Choisir mes repères » (P18, planche 4 : le lien a quitté
 * Aujourd'hui pour vivre ici), qui l'ouvre.
 */
export default function ChoixReperes({ objectif, jour }: ChoixReperesProps) {
  const { gestes, proposes, sources, modifier } = useSourcesIndicateurs(objectif, jour);
  const [ouvert, setOuvert] = useState(false);
  const [refus, setRefus] = useState(false);
  const corps = useRef<HTMLDetailsElement>(null);

  /** La demande, lue une seule fois : l'effet rejoué par StrictMode ne la retrouverait plus. */
  const demandee = useRef<boolean | null>(null);

  useEffect(() => {
    if (demandee.current === null) demandee.current = consommerDemande();
    if (!demandee.current) return;
    setOuvert(true);
    // Après le retour en haut de page que PatientApp fait à chaque changement d'écran.
    const minuteur = window.setTimeout(() => corps.current?.scrollIntoView({ block: 'start' }), 50);
    return () => window.clearTimeout(minuteur);
  }, []);

  // Effacement ou restauration depuis « Mes données » : le message de refus n'a plus d'objet.
  useEffect(() => surChangementDonnees(() => setRefus(false)), []);

  if (proposes.length === 0) return null;

  const epingles = reperesAffiches(gestes.indicateurs, proposes);
  const lignes = valeursIndicateurs(proposes, sources);

  const basculer = (id: (typeof proposes)[number]) => {
    if (epingles.includes(id)) {
      setRefus(false);
      modifier((e) => retirerIndicateur(e, id));
    } else if (epingles.length >= MAX_INDICATEURS) {
      setRefus(true);
    } else {
      setRefus(false);
      modifier((e) => epinglerIndicateur(e, id, proposes));
    }
  };

  return (
    <details
      ref={corps}
      className={`card ${styles.choix}`}
      open={ouvert}
      onToggle={(e) => setOuvert(e.currentTarget.open)}
    >
      <summary className={styles.choixTitre}>
        <span className={styles.choixTete}>
          <span>{TITRE_CHOIX_REPERES}</span>
          <span className={styles.choixSous}>{CHOISIR_MES_REPERES}</span>
        </span>
        <ChevronDown size={20} aria-hidden="true" className={styles.choixChevron} />
      </summary>
      <div className={styles.choixCorps}>
        <p className={styles.petit}>{SOUS_TITRE_CHOIX_REPERES}</p>
        <ul className={styles.choixListe}>
          {lignes.map((l) => {
            const epingle = epingles.includes(l.id);
            return (
              <li key={l.id} className={styles.choixLigne}>
                <div className={styles.choixTexte}>
                  <span className={styles.choixLibelle}>{l.libelle}</span>
                  <span className={l.valeur === null ? styles.choixVide : styles.choixValeur}>
                    {l.valeur ?? PAS_ENCORE_DE_VALEUR}
                  </span>
                </div>
                <button
                  type="button"
                  className={`btn ${epingle ? 'btn--primary' : 'btn--ghost'} ${styles.epingle}`}
                  aria-label={`${epingle ? SUR_L_ACCUEIL : EPINGLER} : ${l.libelle}`}
                  onClick={() => basculer(l.id)}
                >
                  {epingle ? SUR_L_ACCUEIL : EPINGLER}
                </button>
              </li>
            );
          })}
        </ul>
        {refus && (
          <p className={styles.refus} role="status">
            {TROIS_REPERES_AU_PLUS}
          </p>
        )}
      </div>
    </details>
  );
}
