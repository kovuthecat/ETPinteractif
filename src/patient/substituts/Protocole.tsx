import { useState, type ReactNode } from 'react';
import { ChevronLeft, ArrowRight } from 'lucide-react';
import TitrationPatch from '../../components/TitrationPatch';
import {
  PHRASE_DECOUPE,
  SECTIONS_PROTOCOLE,
  SIGNES_URGENCE,
  type Bloc,
  type SectionId,
} from '../../content/tabac/modulation';
import { IllustrationPatient, ILLUSTRATION_SECTION } from '../illustrations';
import {
  PHRASE_DESSIN,
  PHRASE_DOUTE,
  PHRASE_PLAFOND,
  PHRASE_RAPPEL_SOIGNANT,
  PROPS_TITRATION_PATIENT,
  SUIVI_VIDE,
  plafondAtteint,
  rappelAtteint,
  suivreGeste,
} from './titrationPatient';
import { titreEcranSection } from './titresSections';
import styles from './Protocole.module.css';

interface ProtocoleProps {
  section: SectionId;
  /** « Retour » : remonte d'une entrée d'historique (état porté par PatientApp). */
  onBack: () => void;
  /** Un bloc « renvoi-outil » ouvre l'outil dans Mes outils (la navigation empile l'entrée). */
  onOuvrirOutil: (outilId: string) => void;
}

/** Une liste, avec son titre éventuel ; `ordonnee` : les puces se lisent dans l'ordre. */
function Liste({ bloc, className }: { bloc: Extract<Bloc, { type: 'liste' }>; className?: string }) {
  const Balise = bloc.ordonnee ? 'ol' : 'ul';
  return (
    <section className={className ?? styles.liste}>
      {bloc.titre && <h2 className={styles.listeTitre}>{bloc.titre}</h2>}
      <Balise className={bloc.ordonnee ? styles.ordonnee : styles.puces}>
        {bloc.items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </Balise>
    </section>
  );
}

/** Rendu générique d'un bloc, sans connaître le contenu. */
function BlocRendu({
  bloc,
  onOuvrirOutil,
  classeListe,
}: {
  bloc: Bloc;
  onOuvrirOutil: (outilId: string) => void;
  classeListe?: string;
}) {
  switch (bloc.type) {
    case 'paragraphe':
      return <p className={styles.paragraphe}>{bloc.texte}</p>;
    case 'liste':
      return <Liste bloc={bloc} className={classeListe} />;
    case 'renvoi-outil':
      return (
        <button type="button" className={styles.renvoi} onClick={() => onOuvrirOutil(bloc.outilId)}>
          <span>{bloc.libelle}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      );
  }
}

/** Les listes de signes de « observer » se lisent côte à côte (ou l'une sous l'autre en étroit). */
function CorpsObserver({ corps, onOuvrirOutil }: { corps: Bloc[]; onOuvrirOutil: (id: string) => void }) {
  const rendu: ReactNode[] = [];
  for (let i = 0; i < corps.length; i++) {
    const bloc = corps[i];
    if (bloc.type !== 'liste') {
      rendu.push(<BlocRendu key={i} bloc={bloc} onOuvrirOutil={onOuvrirOutil} />);
      continue;
    }
    // Regroupe les listes qui se suivent.
    const groupe: Array<Extract<Bloc, { type: 'liste' }>> = [bloc];
    while (corps[i + 1]?.type === 'liste') {
      i += 1;
      groupe.push(corps[i] as Extract<Bloc, { type: 'liste' }>);
    }
    rendu.push(
      <div key={i} className={styles.deuxListes}>
        {groupe.map((liste, idx) => (
          <Liste key={idx} bloc={liste} className={styles.listeSigne} />
        ))}
      </div>,
    );
  }
  return <>{rendu}</>;
}

/** « Idées fausses » : l'idée en tête, le fait dessous, par paires. */
function CorpsIdeesFausses({ corps }: { corps: Bloc[] }) {
  const paires: Array<[string, string]> = [];
  for (let i = 0; i + 1 < corps.length; i += 2) {
    const idee = corps[i];
    const fait = corps[i + 1];
    if (idee.type === 'paragraphe' && fait.type === 'paragraphe') paires.push([idee.texte, fait.texte]);
  }
  return (
    <>
      {paires.map(([idee, fait], idx) => (
        <div key={idx} className={styles.idee}>
          <p className={styles.ideeTitre}>{idee}</p>
          <p className={styles.paragraphe}>{fait}</p>
        </div>
      ))}
    </>
  );
}

/** « Les limites » : les signes d'urgence en évidence, le reste en texte courant. */
function CorpsLimites({ corps, onOuvrirOutil }: { corps: Bloc[]; onOuvrirOutil: (id: string) => void }) {
  return (
    <>
      {corps.map((bloc, idx) =>
        bloc.type === 'liste' && bloc.titre === SIGNES_URGENCE.urgence.titre ? (
          <section key={idx} className={`${styles.urgence} alert`} role="alert">
            <h2 className={styles.listeTitre}>{bloc.titre}</h2>
            <ul className={styles.puces}>
              {bloc.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        ) : (
          <BlocRendu key={idx} bloc={bloc} onOuvrirOutil={onOuvrirOutil} />
        ),
      )}
    </>
  );
}

/**
 * « Ajuster » : les règles et la phrase sur la découpe, puis le patch manipulable (non contrôlé : rien
 * n'est retenu en quittant l'écran), ce que le dessin ne dit pas, la phrase de doute et la précaution pour
 * les enfants. Sous le patch, une phrase au plus : au plafond, le renvoi au soignant (sauf signes d'excès
 * cochés : l'alerte du patch parle déjà) ; avant le plafond, le rappel après trois hausses de suite.
 * Exporté pour le test, qui y joue les gestes.
 */
export function CorpsAjuster({ corps, onOuvrirOutil }: { corps: Bloc[]; onOuvrirOutil: (id: string) => void }) {
  const [suivi, setSuivi] = useState(SUIVI_VIDE);
  const [exces, setExces] = useState(false);
  let phrase: string | null = null;
  if (plafondAtteint(suivi.dose)) phrase = exces ? null : PHRASE_PLAFOND;
  else if (rappelAtteint(suivi.gestes)) phrase = PHRASE_RAPPEL_SOIGNANT;
  const regles = corps.find((b) => b.type === 'liste');
  const decoupe = corps.find((b) => b.type === 'paragraphe' && b.texte === PHRASE_DECOUPE);
  const reste = corps.filter((b) => b !== regles && b !== decoupe);
  return (
    <>
      {regles && <BlocRendu bloc={regles} onOuvrirOutil={onOuvrirOutil} />}
      {decoupe && <BlocRendu bloc={decoupe} onOuvrirOutil={onOuvrirOutil} />}
      <div className={styles.patch}>
        <TitrationPatch
          {...PROPS_TITRATION_PATIENT}
          onChange={(dose) => setSuivi((precedent) => suivreGeste(precedent, dose))}
          onExcesChange={setExces}
        />
        {/* La zone est là dès l'arrivée, vide : un lecteur d'écran n'annonce que ce qui y entre. */}
        <div aria-live="polite">
          {phrase && (
            <p className={styles.paragraphe} style={{ marginTop: 'var(--space-md)' }}>
              {phrase}
            </p>
          )}
        </div>
      </div>
      <p className={styles.paragraphe}>{PHRASE_DESSIN}</p>
      <p className={styles.doute}>{PHRASE_DOUTE}</p>
      {reste.map((bloc, idx) => (
        <BlocRendu key={idx} bloc={bloc} onOuvrirOutil={onOuvrirOutil} />
      ))}
    </>
  );
}

/**
 * Écran d'une section du protocole : un composant unique, qui rend n'importe quelle section à partir
 * de `modulation.ts`. Aucun texte médical n'est écrit ici ; seules les particularités de mise en page
 * de `observer`, `limites`, `ajuster` et `idees-fausses` sont codées. Chaque section porte son
 * illustration (`ILLUSTRATION_SECTION`, côté app : le contenu ne connaît pas ses images).
 */
export default function Protocole({ section: id, onBack, onOuvrirOutil }: ProtocoleProps) {
  const section = SECTIONS_PROTOCOLE.find((s) => s.id === id);
  if (!section) return null;

  let corps: ReactNode;
  switch (section.id) {
    case 'observer':
      corps = <CorpsObserver corps={section.corps} onOuvrirOutil={onOuvrirOutil} />;
      break;
    case 'limites':
      corps = <CorpsLimites corps={section.corps} onOuvrirOutil={onOuvrirOutil} />;
      break;
    case 'ajuster':
      corps = <CorpsAjuster corps={section.corps} onOuvrirOutil={onOuvrirOutil} />;
      break;
    case 'idees-fausses':
      corps = <CorpsIdeesFausses corps={section.corps} />;
      break;
    default:
      corps = section.corps.map((bloc, idx) => (
        <BlocRendu key={idx} bloc={bloc} onOuvrirOutil={onOuvrirOutil} />
      ));
  }

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>{titreEcranSection(section.id)}</h1>
      {/* Le dessin de la section, décoratif, juste sous le titre — avant le corps, donc jamais entre
          le titre du bloc d'alerte des limites et son texte. */}
      <IllustrationPatient id={ILLUSTRATION_SECTION[section.id]} />
      <p className={styles.intro}>{section.accroche}</p>
      {corps}
    </div>
  );
}
