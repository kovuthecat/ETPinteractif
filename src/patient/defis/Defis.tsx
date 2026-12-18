import { useEffect, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import { OUTILS } from '../../content/tabac/outils';
import type { CibleComprendre } from '../navigation';
import type { Jour, Objectif } from '../objectif/objectif';
import { ECRITURE_IMPOSSIBLE } from '../objectif/textes';
import { ecrireProgression, lireProgression } from '../progression/gestes';
import { surChangementDonnees } from '../lib/storage';
import {
  changerDeDefi,
  choisirDefi,
  compterDateChoisie,
  defiEnCours,
  defiPropose,
  DEFIS,
  defisFaits,
  ecrireDefis,
  jeLaiFait,
  lireDefis,
  type Defi,
  type EtatDefis,
} from './registreDefis';
import styles from './Defis.module.css';

interface DefisProps {
  /** Objectif déclaré ; sans objectif, ou « je n'y suis pas encore », aucun défi (rien n'est rendu). */
  objectif: Objectif | null;
  /** Ouvre un outil de Mes outils (par identifiant). */
  onOuvrirOutil: (outilId: string) => void;
  /** Ouvre un écran de Comprendre (« Bien utiliser mes substituts »). */
  onOuvrirComprendre: (cible: CibleComprendre) => void;
  /** Ouvre l'écran « Mon objectif », avec un objectif ouvert d'emblée si `vers` est donné. */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  /** Date d'arrêt choisie (`useObjectif`), reçue en prop pour que la carte suive un changement sur le même écran. */
  datePrevue?: Jour | null;
}

/** État gardé en mémoire après une écriture refusée ; `null` = le disque fait foi (modèle : `useObjectif`). */
let enMemoire: EtatDefis | null = null;

function lireCourant(): EtatDefis {
  return enMemoire ?? lireDefis();
}

/** Texte du lien vers l'outil (ou l'écran) d'un défi ; `null` si le défi n'en a pas. */
function lienDuDefi(defi: Defi): { titre: string } | null {
  const lien = defi.lien;
  if (lien === null) return null;
  if (lien.type === 'comprendre' || lien.type === 'objectif') return { titre: lien.titre };
  const trouve = OUTILS.find((o) => o.id === lien.id);
  return trouve === undefined ? null : { titre: trouve.titre };
}

/**
 * Les défis de Mon parcours (P7/S12/T1), sous le repère de l'objectif : un défi proposé que la
 * personne choisit ou change (« Un autre »), puis, une fois choisi, son libellé, le lien vers son
 * outil, « Je l'ai fait » et « Changer de défi ». Les défis faits sont rappelés dessous, sans date
 * ni total mis en avant. Un seul défi à la fois ; changer d'objectif met de côté, sans un mot, le
 * défi en cours de l'autre objectif.
 */
export default function Defis({
  objectif,
  onOuvrirOutil,
  onOuvrirComprendre,
  onOuvrirMonObjectif,
  datePrevue,
}: DefisProps) {
  const [etat, setEtat] = useState<EtatDefis>(lireCourant);
  /** Rang du défi proposé ; « Un autre » l'avance. Repart de zéro quand l'objectif change (clé du composant). */
  const [rang, setRang] = useState(0);
  const [ecritureImpossible, setEcritureImpossible] = useState(false);

  // Effacement complet ou restauration depuis « Mes données » : la mémoire est oubliée, le disque fait foi.
  useEffect(
    () =>
      surChangementDonnees(() => {
        enMemoire = null;
        setEtat(lireDefis());
        setRang(0);
        setEcritureImpossible(false);
      }),
    [],
  );

  // « Choisir ma date d'arrêt » pris, puis la date choisie : le défi est compté fait, une seule fois.
  // On relit l'état courant (pas la fermeture) : un second passage de l'effet ne recompte rien.
  useEffect(() => {
    if (objectif === null) return;
    const courant = lireCourant();
    const suite = compterDateChoisie(courant, lireProgression(), objectif, datePrevue);
    if (!suite.fait) return;
    const geste = ecrireProgression(suite.progression);
    const resultat = ecrireDefis(suite.defis);
    enMemoire = resultat.ok ? null : suite.defis;
    setEtat(suite.defis);
    setEcritureImpossible(!resultat.ok || !geste.ok);
  }, [objectif, datePrevue, etat]);

  // Sans objectif, ou un objectif sans défi (« je n'y suis pas encore », P18) : rien.
  if (objectif === null || DEFIS[objectif].length === 0) return null;

  const faits = defisFaits(etat);
  const enCours = defiEnCours(objectif, etat, datePrevue);

  function appliquer(suivant: EtatDefis, progressionOk = true) {
    const resultat = ecrireDefis(suivant);
    enMemoire = resultat.ok ? null : suivant;
    setEtat(suivant);
    setEcritureImpossible(!resultat.ok || !progressionOk);
  }

  function choisir(defi: Defi) {
    if (objectif === null) return;
    appliquer(choisirDefi(etat, objectif, defi.id));
  }

  function changer() {
    if (objectif === null) return;
    appliquer(changerDeDefi(etat, objectif));
  }

  function fait() {
    if (objectif === null) return;
    const suite = jeLaiFait(etat, lireProgression(), objectif);
    if (!suite.fait) return;
    const geste = ecrireProgression(suite.progression);
    appliquer(suite.defis, geste.ok);
    setRang(0);
  }

  function ouvrir(defi: Defi) {
    if (defi.lien === null) return;
    if (defi.lien.type === 'outil') onOuvrirOutil(defi.lien.id);
    else if (defi.lien.type === 'objectif') onOuvrirMonObjectif(defi.lien.vers);
    else onOuvrirComprendre(defi.lien.cible);
  }

  const propose = enCours === undefined ? defiPropose(objectif, etat, rang, datePrevue) : undefined;
  const montre = enCours ?? propose;
  const lien = montre === undefined ? null : lienDuDefi(montre);

  return (
    <section className={`${styles.defis} card`} aria-labelledby="defis-titre">
      {/* à revalider (Thibault) : titres et boutons de la carte des défis (N2) */}
      <h2 id="defis-titre" className={styles.titre}>
        {/* « Un défi », sous la pierre « À essayer » (P18, planche 4) : plus « Un défi à essayer ». */}
        {enCours === undefined ? 'Un défi' : 'Mon défi'}
      </h2>

      {montre !== undefined && <p className={styles.libelle}>{montre.libelle}</p>}

      {lien !== null && montre !== undefined && (
        <button type="button" className={`btn btn--tertiary ${styles.lien}`} onClick={() => ouvrir(montre)}>
          Ouvrir « {lien.titre} »
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}

      {enCours === undefined && propose !== undefined && (
        <div className={styles.actions}>
          <button type="button" className="btn btn--primary" onClick={() => choisir(propose)}>
            Choisir ce défi
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => setRang((r) => r + 1)}>
            Un autre
          </button>
        </div>
      )}

      {enCours !== undefined && (
        <div className={styles.actions}>
          <button type="button" className="btn btn--primary" onClick={fait}>
            <Check size={16} aria-hidden="true" />
            Je l'ai fait
          </button>
          <button type="button" className="btn btn--ghost" onClick={changer}>
            Changer de défi
          </button>
        </div>
      )}

      {ecritureImpossible && (
        <p className={styles.ecritureImpossible} role="status">
          {ECRITURE_IMPOSSIBLE}
        </p>
      )}

      {faits.length > 0 && (
        <div className={styles.faits}>
          <h3 className={styles.faitsTitre}>Défis faits</h3>
          <ul className={styles.faitsListe}>
            {faits.map((d) => (
              <li key={d.id} className={styles.fait}>
                <Check size={16} aria-hidden="true" className={styles.faitCoche} />
                <span>{d.libelle}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
