import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { FormeId } from '../../content/tabac/substituts';
import ImagePatient from '../images/ImagePatient';
// Extensions écrites : `EtapesSubstitut.tsx` et `etapesSubstitut.ts` ne diffèrent que par la casse, et un
// disque insensible à la casse (Windows) résoudrait l'un pour l'autre sans elles.
import { ETAPES_SUBSTITUT } from './etapesSubstitut.ts';
import styles from './PatientSubstituts.module.css';

interface EtapesSubstitutProps {
  forme: FormeId;
  /** Nom lisible de la forme, repris dans le nom accessible de la section. */
  nom: string;
}

/**
 * Carrousel des étapes d'un substitut (plan P20/S2, maquette `design/maquettes/illustrations-ia/planche/index.html`) :
 * une étape par largeur de piste (défilement à aimantation), une image décorative et sa légende numérotée,
 * puis précédent, compteur, suivant. L'étape courante se déduit du défilement, au doigt comme aux boutons ;
 * la piste est focusable, les flèches du clavier la font défiler d'elles-mêmes.
 */
export default function EtapesSubstitut({ forme, nom }: EtapesSubstitutProps) {
  const etapes = ETAPES_SUBSTITUT[forme];
  const piste = useRef<HTMLDivElement>(null);
  const [courante, setCourante] = useState(0);

  const lireIndex = (): number => {
    const el = piste.current;
    if (!el) return 0;
    const i = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    return Math.min(etapes.length - 1, Math.max(0, i));
  };

  const aller = (sens: -1 | 1) => {
    const el = piste.current;
    if (!el) return;
    const i = Math.min(etapes.length - 1, Math.max(0, lireIndex() + sens));
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduit ? 'auto' : 'smooth' });
  };

  return (
    <section className={styles.etapes} aria-label={`Étapes : ${nom}`}>
      <div
        ref={piste}
        className={styles.piste}
        role="group"
        tabIndex={0}
        aria-label={`Étapes de ${nom}, à faire défiler`}
        onScroll={() => setCourante(lireIndex())}
      >
        {etapes.map((etape, i) => (
          <figure key={etape.fichier} className={styles.etape}>
            <ImagePatient famille="substituts" nom={etape.fichier} alt="" className={styles.etapeImage} />
            <figcaption className={styles.etapeLegende}>
              {`${i + 1}. ${etape.legende}`}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.etapesNav}>
        <button
          type="button"
          className={styles.etapesBouton}
          aria-label="Étape précédente"
          disabled={courante === 0}
          onClick={() => aller(-1)}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <span className={styles.etapesCompteur} aria-live="polite">
          {`Étape ${courante + 1} / ${etapes.length}`}
        </span>
        <button
          type="button"
          className={styles.etapesBouton}
          aria-label="Étape suivante"
          disabled={courante >= etapes.length - 1}
          onClick={() => aller(1)}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
