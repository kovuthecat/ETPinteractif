import { useEffect, useRef, useState } from 'react';
import BoutonSon from './BoutonSon';
import { creerHorloge } from './horloge';
import { DESCENTE_S, type LecteurSon } from './lecteurSon';
import { DUREE_SEQUENCE_MS, creerGardeFin, etatSequence, finDeSequence, texteDePhrase, type FinSequence } from './sequence';
import { TEXTES, nomAnimation } from './textes';
import { progressionAffichee, type DefAnimation, type PoigneeSon, type SceneProps } from './types';
import styles from './regarder.module.css';

/** Intervalle de mise à jour de la barre, de la phrase et des niveaux du son (ms). */
const PAS_MS = 250;

/** La fin hors envie : `fin-titre` puis `fin-hors-suite`, d'un seul bloc (planche 5). */
const TEXTE_FIN = `${TEXTES['fin-titre']} ${TEXTES['fin-hors-suite']}`;

/** Le texte sur le voile : la phrase de l'étape, ou la phrase de fin hors envie (planche 5). */
export function texteAffiche(
  def: DefAnimation,
  t: number,
  duree: number,
  fin: FinSequence,
  mouvementReduit: boolean,
): string {
  if (fin === 'phrase-de-fin') return TEXTE_FIN;
  const { phrase } = etatSequence(t, duree, def.phrases);
  return phrase ? texteDePhrase(phrase, mouvementReduit) : '';
}

/** Mouvement réduit : aucune note (planche 6 : les notes suivent un mouvement, absent ici). */
export function poigneePourScene(son: PoigneeSon, mouvementReduit: boolean): PoigneeSon {
  return mouvementReduit ? { note: () => {}, nappe: son.nappe } : son;
}

interface VueSequenceProps {
  def: DefAnimation;
  /** 0 à 1 : la barre mesure la séquence, jamais l'envie. */
  progression: number;
  texte: string;
  sonAllume: boolean;
  onBasculerSon: () => void;
  scene: SceneProps;
}

/**
 * Ce que montre une animation ouverte (Forme arrêtée, planches 2 et 4), sans état : la scène ; la
 * barre fine en haut de l'image ; en bas de l'image, le bouton du son (à droite) puis la phrase sur
 * son voile clair. Rien ne se cache ni ne se rappelle au toucher ; aucun bouton de pause.
 */
export function VueSequence({ def, progression, texte, sonAllume, onBasculerSon, scene }: VueSequenceProps) {
  const Scene = def.Scene;
  return (
    <section className={styles.sequence} data-regarder="sequence" data-animation={def.id} aria-label={nomAnimation(def.id)}>
      <div className={styles.scene}>
        <Scene {...scene} />
        <div className={styles.haut} aria-hidden="true">
          <div className={styles.barre}>
            <i className={styles.remplissage} style={{ width: `${(progression * 100).toFixed(1)}%` }} />
          </div>
        </div>
        <div className={styles.bas}>
          <BoutonSon allume={sonAllume} onBasculer={onBasculerSon} />
          <p className={styles.phrase} aria-live="polite" data-regarder="phrase">
            {texte}
          </p>
        </div>
      </div>
    </section>
  );
}

interface CadreSequenceProps {
  def: DefAnimation;
  /** Ouvert pendant une envie : la fin de la séquence vaut « J'ai terminé ». */
  enEnvie: boolean;
  surTermine: () => void;
  /** La séquence est allée au bout, envie ou non : appelé une fois (« J'ai terminé » passe au plein, P16/S2). */
  surFin?: () => void;
  mouvementReduit: boolean;
  hasard: () => number;
  son: PoigneeSon;
  sonAllume: boolean;
  /** Le bouton du son, avec la progression montrée (les fonds repartent à leur niveau). */
  onBasculerSon: (progression: number) => void;
  /** Le lecteur de l'animation ouverte, s'il existe. */
  lecteur: () => LecteurSon | null;
  /** L'instant présent (ms) ; `performance.now` par défaut. */
  maintenant?: () => number;
  duree?: number;
}

function maintenantParDefaut(): number {
  return globalThis.performance?.now() ?? 0;
}

/**
 * La séquence d'une animation (P15/S8 ; Forme arrêtée, planches 4 et 5) : une horloge à pause, la
 * barre, la phrase, les niveaux du son, la fin.
 *  - Page cachée : l'horloge se met en pause et le son se suspend ; au retour, l'horloge reprend et
 *    le son ne reprend que s'il était allumé. La séquence ne peut pas finir dans la poche.
 *  - Fin pendant une envie : le son descend, et `surTermine()` est appelé **une seule fois**.
 *  - Fin hors envie : la phrase de fin, l'animation continue ; rien ne se ferme seul.
 */
export default function CadreSequence({
  def,
  enEnvie,
  surTermine,
  surFin,
  mouvementReduit,
  hasard,
  son,
  sonAllume,
  onBasculerSon,
  lecteur,
  maintenant = maintenantParDefaut,
  duree = DUREE_SEQUENCE_MS,
}: CadreSequenceProps) {
  const [horloge] = useState(() => creerHorloge(maintenant));
  const [garde] = useState(creerGardeFin);
  const [t, setT] = useState(0);

  useEffect(() => {
    const id = globalThis.setInterval(() => setT(horloge.temps()), PAS_MS);
    return () => globalThis.clearInterval(id);
  }, [horloge]);

  useEffect(() => {
    const doc = (globalThis as { document?: Document }).document;
    if (!doc) return;
    const suivre = () => {
      if (doc.visibilityState === 'hidden') {
        horloge.pause();
        lecteur()?.suspendre();
      } else {
        horloge.reprendre();
        lecteur()?.reprendre();
      }
      setT(horloge.temps());
    };
    if (doc.visibilityState === 'hidden') suivre();
    doc.addEventListener('visibilitychange', suivre);
    return () => doc.removeEventListener('visibilitychange', suivre);
  }, [horloge, lecteur]);

  const etat = etatSequence(t, duree, def.phrases);
  const fin = finDeSequence(enEnvie, etat.finie);
  const montree = progressionAffichee(def.fixe, etat.progression, mouvementReduit);

  // Les fonds suivent l'image montrée (planche 3 ; en mouvement réduit, l'image fixe de l'étape).
  useEffect(() => {
    lecteur()?.niveaux(montree);
  }, [montree, lecteur]);

  // Pendant une envie, la séquence vue en entier vaut « J'ai terminé » — une seule fois.
  useEffect(() => {
    if (!garde(fin)) return;
    lecteur()?.couper(DESCENTE_S);
    surTermine();
  }, [fin, garde, lecteur, surTermine]);

  // La séquence au bout (envie ou non) : signalée une fois, sans rien fermer ni couper.
  const surFinRef = useRef(surFin);
  surFinRef.current = surFin;
  useEffect(() => {
    if (etat.finie) surFinRef.current?.();
  }, [etat.finie]);

  return (
    <VueSequence
      def={def}
      progression={etat.progression}
      texte={texteAffiche(def, t, duree, fin, mouvementReduit)}
      sonAllume={sonAllume}
      onBasculerSon={() => onBasculerSon(montree)}
      scene={{ temps: horloge.temps, duree, mouvementReduit, hasard, son: poigneePourScene(son, mouvementReduit) }}
    />
  );
}
