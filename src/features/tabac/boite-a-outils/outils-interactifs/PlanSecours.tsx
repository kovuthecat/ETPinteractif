import { useState } from 'react';
import { Check, ChevronLeft, Phone } from 'lucide-react';
import type { OutilInteractifProps } from './types';
import styles from './PlanSecours.module.css';

/**
 * Outil interactif « Si j'ai un écart — le plan de secours » (`outil-faux-pas`, OI9,
 * plans/outils-interactifs-2026-07/S6.md). Une carte d'action immédiate (pas une fiche à
 * lire) : les 3 gestes du `proposition` de l'outil, cochables sans persistance (geste
 * d'urgence, éphémère — l'écart et sa gestion ne sont pas des données à conserver), le
 * contact 39 89 mis en avant, et le rappel des raisons d'arrêter déjà saisies ailleurs.
 */

type GesteKey = 'jeter' | 'appeler' | 'relire';

// Verbatim, extrait (sans reformulation) de `outil.proposition` (outils.ts) :
// « Préparez, avant le jour J, un plan de secours en 3 gestes : 1. Je me débarrasse de ce
// qui reste (paquet, briquet). 2. J'appelle quelqu'un — un proche, mon soignant, le 39 89.
// 3. Je relis mes raisons. » — isolés en 3 items cochables (même texte, mise en
// forme différente). Le premier geste suit le texte atténué de P18 (planche 10) : l'outil ne
// redit pas « Je jette immédiatement » quand la fiche dit « Je me débarrasse de ce qui reste ».
const GESTES: { id: GesteKey; texte: string }[] = [
  { id: 'jeter', texte: 'Je me débarrasse de ce qui reste (paquet, briquet).' },
  { id: 'appeler', texte: "J'appelle quelqu'un — un proche, mon soignant, le 39 89." },
  { id: 'relire', texte: 'Je relis mes raisons.' },
];

/** Texte de la consultation quand aucune raison n'est notée ; l'app patient passe le sien
 *  (le module « Mon plan d'arrêt » n'y existe pas) — le composant ne détecte pas le bundle. */
const TEXTE_RAISONS_VIDES_CONSULTATION = "Notez vos raisons dans « Mon plan d'arrêt ».";

/** Forme de l'app (planche 5-A) : ce que dit l'encart des raisons quand Mes motivations est vide. */
const TEXTE_RAISONS_VIDES_APP = 'Aucune raison notée pour l\'instant.';

interface PlanSecoursProps extends OutilInteractifProps {
  /** Phrase affichée tant qu'aucune raison n'est transmise. */
  texteRaisonsVides?: string;
  /**
   * Forme de l'app : mène à « Mes motivations » (sort de l'outil sans le compter). Les raisons
   * viennent de `contexte.raisons`, lues par l'app, jamais écrites ici.
   */
  onOuvrirMotivations?: () => void;
}

export default function PlanSecours({
  outil,
  contexte,
  onClose,
  texteRaisonsVides = TEXTE_RAISONS_VIDES_CONSULTATION,
  formeApp = false,
  onOuvrirMotivations,
}: PlanSecoursProps) {
  // Attribut `data-outil` posé dans la forme de l'app seulement : la consultation n'en voit rien.
  const app = (nom: string) => (formeApp ? { 'data-outil': nom } : undefined);
  // Non persistant à dessein (cf. décision S6/OI9) : cocher « fait » est un geste
  // d'urgence du moment, pas une donnée à conserver entre deux ouvertures de l'outil.
  const [faits, setFaits] = useState<Set<GesteKey>>(new Set());

  function toggleFait(id: GesteKey) {
    setFaits((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const raisons = contexte?.raisons ?? [];

  return (
    <div className={styles.module}>
      <button type="button" className={styles.backBtn} onClick={onClose} data-sortie-outil="">
        <ChevronLeft aria-hidden="true" /> Retour aux outils
      </button>

      <div className={`${styles.bandeau} callout`}>
        <p className={styles.bandeauTitre}>{outil.accroche}</p>
        <p className={styles.bandeauCorps}>{outil.principe}</p>
      </div>

      <div className={styles.gestes}>
        {GESTES.map((g, i) => {
          const fait = faits.has(g.id);
          return (
            <label
              key={g.id}
              className={`${styles.geste}${fait ? ` ${styles.gesteFait}` : ''}`}
            >
              <input
                type="checkbox"
                className={styles.gesteInput}
                checked={fait}
                onChange={() => toggleFait(g.id)}
              />
              <span className={styles.gesteBadge} aria-hidden="true">
                {fait ? <Check size={22} /> : i + 1}
              </span>
              <span className={styles.gesteTexte}>{g.texte}</span>
            </label>
          );
        })}
      </div>

      {/* Forme de l'app (planche 5-A, D12) : le numéro s'appelle d'un appui, sur une ligne. */}
      {formeApp ? (
        <div {...app('appel')}>
          <p>Tabac Info Service</p>
          <a className="btn btn--primary" href="tel:3989" data-appel="">
            <Phone size={18} aria-hidden="true" />
            Appeler le 39 89
          </a>
        </div>
      ) : (
        <div className={`${styles.contact} fiche-contact`}>
          <Phone aria-hidden="true" />
          <p>Tabac Info Service</p>
          <span className="fiche-contact-numero">39 89</span>
        </div>
      )}

      <div className={styles.raisonsBlock}>
        <span className="eyebrow">Mes raisons</span>
        {raisons.length > 0 ? (
          <ul className={styles.raisonsList}>
            {raisons.map((raison) => (
              <li key={raison}>{raison}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.raisonsVide} {...app('lisible')}>
            {formeApp ? TEXTE_RAISONS_VIDES_APP : texteRaisonsVides}
          </p>
        )}
        {formeApp && onOuvrirMotivations && (
          <button type="button" className="btn btn--ghost" onClick={onOuvrirMotivations} {...app('ouvrir')}>
            Ouvrir Mes motivations ›
          </button>
        )}
      </div>
    </div>
  );
}
