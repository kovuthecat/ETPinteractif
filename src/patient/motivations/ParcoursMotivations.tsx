import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { surChangementDonnees } from '../lib/storage';
import { lireObjectif, type Objectif } from '../objectif/objectif';
import CarteMesRaisons from './CarteMesRaisons';
import { DOMAINES, DOMAINE_AUTRE_CHOSE } from './domaines';
import MesMotivations from './MesMotivations';
import {
  cocher,
  decocher,
  ecrireMotivations,
  essentiellesDe,
  lireMotivations,
  mettreEnAvant,
  motsDe,
  peutMettreEnAvant,
  precisionDe,
  preciser,
  renommer,
  retirerDeLEssentiel,
  type Motivations,
} from './motivations';
import {
  AJOUTER,
  A_CHAMP,
  A_PISTES,
  A_QUESTION,
  A_QUESTION_ARRETE,
  A_TITRE,
  A_UNE_SEULE,
  B_AIDES,
  B_CHAMP,
  B_EXEMPLE,
  B_FACULTATIF,
  B_QUESTION,
  B_TITRE,
  C_AU_PLUS,
  C_CONSIGNE,
  C_FIN,
  C_NOMBRE,
  C_TITRE,
  E_AIDES,
  E_INTRO,
  NOM_CHAMP_LIBRE,
  NOM_SUGGESTION,
  PASSER,
  REPASSER,
  RETOUR,
  SUIVANT,
  TITRE_MODULE,
} from './textes';
import styles from './MesMotivations.module.css';

/**
 * Où en est la personne dans « Mes motivations ». Un objet simple, pour que S7 puisse le ranger
 * dans l'historique de navigation (une étape = un retour arrière) sans réécrire l'écran.
 * - `explorer` : « Ce qui compte pour vous » ;
 * - `preciser` : « Avec vos mots », pour la raison de rang `rang` dans `raisons` ;
 * - `essentiel` : « Le plus important » (seulement s'il y a au moins deux raisons) ;
 * - `carte` : la carte « Mes raisons » ; `apresParcours` montre la phrase sur les aides (§E). Atteinte
 *   ainsi sans raison notée (« Passer » au premier temps), elle est vide : « Une seule raison suffit. » ;
 * - `modifier` : l'écran d'avant P17, inchangé.
 */
export type EtapeMotivations =
  | { temps: 'explorer' }
  | { temps: 'preciser'; rang: number }
  | { temps: 'essentiel' }
  | { temps: 'carte'; apresParcours?: boolean }
  | { temps: 'modifier' };

/** Entrée du module (arbitrage 1, (a)) : la carte pour qui a déjà des raisons, sinon le parcours. */
export function etapeDEntree(m: Motivations): EtapeMotivations {
  return m.raisons.length > 0 ? { temps: 'carte' } : { temps: 'explorer' };
}

/** Fin du deuxième temps : « Le plus important » s'il y a au moins deux raisons, sinon la carte. */
function apresPreciser(n: number): EtapeMotivations {
  return n >= 2 ? { temps: 'essentiel' } : { temps: 'carte', apresParcours: true };
}

/**
 * Étape affichable pour ces données : un rang qui ne désigne plus de raison (raisons retirées
 * entre-temps) passe à la suite ; un temps qui n'a plus lieu d'être (carte ou précision sans
 * raison) ramène au premier temps. Une exception : la carte atteinte au bout du parcours
 * (`apresParcours`) reste affichée sans raison, pour que « Passer » mène quelque part.
 */
export function normaliserEtape(e: EtapeMotivations, m: Motivations): EtapeMotivations {
  const n = m.raisons.length;
  if (e.temps === 'modifier' || e.temps === 'explorer') return e;
  if (n === 0) return e.temps === 'carte' && e.apresParcours ? e : { temps: 'explorer' };
  if (e.temps === 'preciser') return e.rang >= 0 && e.rang < n ? e : apresPreciser(n);
  if (e.temps === 'essentiel' && n < 2) return { temps: 'carte', apresParcours: true };
  return e;
}

/** « Suivant » et « Passer » (l'écriture est faite à chaque saisie) ; `null` = quitter le module. */
export function etapeSuivante(etape: EtapeMotivations, m: Motivations): EtapeMotivations | null {
  const e = normaliserEtape(etape, m);
  const n = m.raisons.length;
  switch (e.temps) {
    case 'explorer':
      // §A1 : « Passer » mène à la suite. Sans raison, « préciser » et « le plus important » n'ont
      // pas de sens : c'est la carte, vide (décision 2026-12-23, n° 16).
      return n > 0 ? { temps: 'preciser', rang: 0 } : { temps: 'carte', apresParcours: true };
    case 'preciser':
      return e.rang + 1 < n ? { temps: 'preciser', rang: e.rang + 1 } : apresPreciser(n);
    case 'essentiel':
      return { temps: 'carte', apresParcours: true };
    case 'modifier':
      return { temps: 'carte' };
    case 'carte':
      return null;
  }
}

/** « Retour » ; `null` = quitter le module. */
export function etapePrecedente(etape: EtapeMotivations, m: Motivations): EtapeMotivations | null {
  const e = normaliserEtape(etape, m);
  const n = m.raisons.length;
  switch (e.temps) {
    case 'explorer':
      return n > 0 ? { temps: 'carte' } : null;
    case 'preciser':
      return e.rang > 0 ? { temps: 'preciser', rang: e.rang - 1 } : { temps: 'explorer' };
    case 'essentiel':
      return { temps: 'preciser', rang: n - 1 };
    case 'modifier':
      return { temps: 'carte' };
    case 'carte':
      // La carte vide n'a rien à garder : « Retour » ramène au premier temps, d'où il quitte.
      return n > 0 ? null : { temps: 'explorer' };
  }
}

interface ParcoursMotivationsProps {
  /** Sortie du module (« précédent »). */
  onBack: () => void;
  /** Étape pilotée de l'extérieur (historique, S7). Absente : état interne, entrée par `etapeDEntree`. */
  etape?: EtapeMotivations;
  /** Prévient de chaque changement d'étape (piloté ou non). */
  onEtape?: (etape: EtapeMotivations) => void;
  /** Objectif déclaré ; absent : lu sur l'appareil. Seul « J'ai arrêté » change un texte (§A1). */
  objectif?: Objectif | null;
}

/**
 * « Mes motivations » en parcours guidé (P17/S5 ; `motivations-guidees.md` §A à §E ; maquette
 * P17/S4, planche 1) : explorer, préciser, garder l'essentiel, puis la carte « Mes raisons » ;
 * « Modifier » ouvre l'écran d'avant, gardé tel quel. Chaque écran se passe. Chaque saisie est
 * écrite aussitôt sur l'appareil : quitter à mi-parcours ne perd rien, rouvrir retrouve tout.
 */
export default function ParcoursMotivations({ onBack, etape: etapePilotee, onEtape, objectif }: ParcoursMotivationsProps) {
  const [m, setM] = useState<Motivations>(() => lireMotivations());
  // Miroir synchrone de l'état : deux saisies rapprochées partent chacune de la précédente.
  const courant = useRef(m);
  const [etapeInterne, setEtapeInterne] = useState<EtapeMotivations>(() => etapeDEntree(courant.current));
  const [objectifLu] = useState<Objectif | null>(() => lireObjectif().objectif);
  const obj = objectif === undefined ? objectifLu : objectif;

  const relire = useCallback(() => {
    courant.current = lireMotivations();
    setM(courant.current);
  }, []);
  useEffect(() => surChangementDonnees(relire), [relire]);

  const brute = etapePilotee ?? etapeInterne;
  // L'écran « Modifier » écrit de son côté : on relit en le quittant (seulement : sans stockage,
  // relire à chaque étape effacerait ce qui n'est gardé qu'en mémoire).
  const tempsPrecedent = useRef(brute.temps);
  useEffect(() => {
    if (tempsPrecedent.current === 'modifier' && brute.temps !== 'modifier') relire();
    tempsPrecedent.current = brute.temps;
  }, [brute.temps, relire]);

  /** Écriture à chaque saisie (comme `maj` de `MesMotivations`), d'abord sur l'appareil. */
  const maj = useCallback((fn: (x: Motivations) => Motivations) => {
    const suivant = fn(courant.current);
    if (suivant === courant.current) return;
    courant.current = suivant;
    ecrireMotivations(suivant);
    setM(suivant);
  }, []);

  function aller(e: EtapeMotivations | null) {
    if (e === null) {
      onBack();
      return;
    }
    if (etapePilotee === undefined) setEtapeInterne(e);
    onEtape?.(e);
  }

  const etape = normaliserEtape(brute, m);
  const suivant = () => aller(etapeSuivante(etape, m));

  if (etape.temps === 'modifier') {
    return <MesMotivations onBack={() => aller({ temps: 'carte' })} libelleRetour={RETOUR} />;
  }

  let contenu: ReactNode = null;
  switch (etape.temps) {
    case 'explorer':
      contenu = (
        <Explorer
          motivations={m}
          question={obj === 'arrete' ? A_QUESTION_ARRETE : A_QUESTION}
          onCocher={(r) => maj((x) => cocher(x, r))}
          onDecocher={(r) => maj((x) => decocher(x, r))}
          onRenommer={(a, n) => maj((x) => renommer(x, a, n))}
          onSuivant={suivant}
        />
      );
      break;
    case 'preciser': {
      const raison = m.raisons[etape.rang];
      contenu = (
        <Preciser
          key={`${etape.rang}-${raison}`}
          raison={raison}
          precision={precisionDe(m, raison)}
          onPreciser={(t) => maj((x) => preciser(x, raison, t))}
          onSuivant={suivant}
        />
      );
      break;
    }
    case 'essentiel':
      contenu = (
        <Essentiel
          motivations={m}
          onMettreEnAvant={(r) => maj((x) => mettreEnAvant(x, r))}
          onRetirer={(r) => maj((x) => retirerDeLEssentiel(x, r))}
          onSuivant={suivant}
        />
      );
      break;
    case 'carte':
      contenu = (
        <>
          <h1 className={styles.titre}>{TITRE_MODULE}</h1>
          <CarteMesRaisons motivations={m} onModifier={() => aller({ temps: 'modifier' })} />
          {m.raisons.length === 0 && <p className={styles.consigne}>{A_UNE_SEULE}</p>}
          {etape.apresParcours && <p className={styles.aidesPreuves}>{E_AIDES}</p>}
          <button type="button" className={styles.lien} onClick={() => aller({ temps: 'explorer' })}>
            {REPASSER} ›
          </button>
        </>
      );
      break;
  }

  return (
    <div className={styles.screen}>
      <div className={styles.backRow}>
        <button type="button" className="btn btn--ghost" onClick={() => aller(etapePrecedente(etape, m))}>
          <ChevronLeft size={18} aria-hidden="true" />
          {RETOUR}
        </button>
      </div>
      {contenu}
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// Les trois temps
// ---------------------------------------------------------------------------------------

interface PiedProps {
  onPasser: () => void;
  onSuivant: () => void;
  libelle?: string;
  desactive?: boolean;
}

/** « Passer » à gauche, l'action à droite (maquette, planche 1). */
function Pied({ onPasser, onSuivant, libelle = SUIVANT, desactive = false }: PiedProps) {
  return (
    <div className={`${styles.pied} ${styles.piedMarge}`}>
      <button type="button" className={styles.lien} onClick={onPasser}>
        {PASSER}
      </button>
      <button type="button" className="btn btn--primary" disabled={desactive} onClick={onSuivant}>
        {libelle}
      </button>
    </div>
  );
}

interface ExplorerProps {
  motivations: Motivations;
  question: string;
  onCocher: (raison: string) => void;
  onDecocher: (raison: string) => void;
  onRenommer: (ancienne: string, nouvelle: string) => void;
  onSuivant: () => void;
}

/** Une suggestion retouchée dans ce passage : ce qui est tapé, ce qui est gardé. */
interface Retouche {
  affiche: string;
  gardee: string;
}

/**
 * Premier temps (§A1, §A2) : le champ libre d'abord, puis les domaines comme des pistes qui
 * s'ouvrent au toucher. Une graine se coche telle quelle (texte partagé avec la consultation) ; une
 * suggestion cochée devient un champ, retouchable avant d'être gardée.
 */
function Explorer({ motivations: m, question, onCocher, onDecocher, onRenommer, onSuivant }: ExplorerProps) {
  const [nouvelle, setNouvelle] = useState('');
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [retouches, setRetouches] = useState<Record<string, Retouche>>({});
  const champ = useRef<HTMLInputElement>(null);
  const idQuestion = useId();

  const domaine = DOMAINES.find((d) => d.id === ouvert) ?? null;
  const gardee = (s: string) => retouches[s]?.gardee ?? s;
  const dansLaPiste = domaine ? [...domaine.graines, ...domaine.suggestions.map(gardee)] : [];
  const retenues = m.raisons.filter((r) => !dansLaPiste.includes(r));

  function ajouterLibre() {
    const t = nouvelle.trim();
    if (!t) return;
    onCocher(t);
    setNouvelle('');
  }

  function basculerSuggestion(s: string) {
    const r = gardee(s);
    if (m.raisons.includes(r)) {
      onDecocher(r);
      setRetouches((avant) => {
        const reste = { ...avant };
        delete reste[s];
        return reste;
      });
    } else {
      onCocher(s);
    }
  }

  function retoucher(s: string, texte: string) {
    const avant = gardee(s);
    const t = texte.trim();
    let garde = avant;
    if (t !== '' && (t === avant || !m.raisons.includes(t))) {
      onRenommer(avant, t);
      garde = t;
    }
    setRetouches((r) => ({ ...r, [s]: { affiche: texte, gardee: garde } }));
  }

  return (
    <>
      <h1 className={styles.titre}>{TITRE_MODULE}</h1>
      <p className={styles.intro}>{E_INTRO}</p>
      <h2 className={styles.tempsTitre}>{A_TITRE}</h2>
      <p id={idQuestion} className={styles.consigne}>
        {question}
      </p>
      <form
        className={styles.ajout}
        onSubmit={(e) => {
          e.preventDefault();
          ajouterLibre();
        }}
      >
        <input
          ref={champ}
          type="text"
          className={styles.champ}
          maxLength={80}
          value={nouvelle}
          placeholder={A_CHAMP}
          aria-label={NOM_CHAMP_LIBRE}
          onChange={(e) => setNouvelle(e.target.value)}
        />
        <button type="submit" className="btn btn--primary" disabled={nouvelle.trim() === ''}>
          <Plus size={16} aria-hidden="true" />
          {AJOUTER}
        </button>
      </form>

      {retenues.length > 0 && (
        <ul className={styles.liste}>
          {retenues.map((r, i) => (
            <li key={`${r}-${i}`}>
              <label className={`${styles.ligne} ${styles.ligneCochee}`}>
                <input type="checkbox" checked onChange={() => onDecocher(r)} />
                <span className={styles.texteLigne}>{r}</span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <p className={styles.doux}>{A_PISTES}</p>
      <div className={styles.puces}>
        {DOMAINES.map((d) => (
          <button
            key={d.id}
            type="button"
            className={`${styles.puce}${ouvert === d.id ? ` ${styles.pucePleine}` : ''}`}
            aria-pressed={ouvert === d.id}
            onClick={() => setOuvert((o) => (o === d.id ? null : d.id))}
          >
            {d.nom}
          </button>
        ))}
        <button
          type="button"
          className={styles.puce}
          onClick={() => {
            setOuvert(null);
            champ.current?.focus();
          }}
        >
          {DOMAINE_AUTRE_CHOSE}
        </button>
      </div>

      {domaine && (
        <ul className={`${styles.liste} ${styles.pistes}`} aria-label={domaine.nom}>
          {domaine.graines.map((g) => {
            const coche = m.raisons.includes(g);
            return (
              <li key={g}>
                <label className={`${styles.ligne}${coche ? ` ${styles.ligneCochee}` : ''}`}>
                  <input type="checkbox" checked={coche} onChange={() => (coche ? onDecocher(g) : onCocher(g))} />
                  <span>{g}</span>
                </label>
              </li>
            );
          })}
          {domaine.suggestions.map((s) => {
            const r = gardee(s);
            const coche = m.raisons.includes(r);
            if (!coche) {
              return (
                <li key={s}>
                  <label className={styles.ligne}>
                    <input type="checkbox" checked={false} onChange={() => basculerSuggestion(s)} />
                    <span className={styles.texteLigne}>{s}</span>
                  </label>
                </li>
              );
            }
            return (
              <li key={s}>
                <div className={`${styles.ligne} ${styles.ligneCochee}`}>
                  <input type="checkbox" checked aria-label={r} onChange={() => basculerSuggestion(s)} />
                  <input
                    type="text"
                    className={styles.champRetouche}
                    maxLength={80}
                    value={retouches[s]?.affiche ?? r}
                    aria-label={NOM_SUGGESTION}
                    onChange={(e) => retoucher(s, e.target.value)}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <p className={styles.doux}>{A_UNE_SEULE}</p>
      <Pied onPasser={onSuivant} onSuivant={onSuivant} desactive={m.raisons.length === 0} />
    </>
  );
}

interface PreciserProps {
  raison: string;
  precision: string;
  onPreciser: (texte: string) => void;
  onSuivant: () => void;
}

/** Deuxième temps (§B) : un écran par raison retenue ; la précision est gardée à côté de la raison. */
function Preciser({ raison, precision, onPreciser, onSuivant }: PreciserProps) {
  const idQuestion = useId();
  return (
    <>
      <h2 className={styles.tempsTitre}>{B_TITRE}</h2>
      <div className={`${styles.raisonRappel} card`}>
        <p className={styles.citation}>«&nbsp;{raison}&nbsp;»</p>
      </div>
      <p id={idQuestion} className={styles.questionTemps}>
        {B_QUESTION}
      </p>
      <ul className={styles.aides}>
        {B_AIDES.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <p className={styles.exemple}>{B_EXEMPLE}</p>
      <textarea
        className={styles.note}
        rows={3}
        maxLength={300}
        value={precision}
        placeholder={B_CHAMP}
        aria-labelledby={idQuestion}
        onChange={(e) => onPreciser(e.target.value)}
      />
      <p className={styles.doux}>{B_FACULTATIF}</p>
      <Pied onPasser={onSuivant} onSuivant={onSuivant} />
    </>
  );
}

interface EssentielProps {
  motivations: Motivations;
  onMettreEnAvant: (raison: string) => void;
  onRetirer: (raison: string) => void;
  onSuivant: () => void;
}

/** Troisième temps (§C) : une à trois raisons en tête de la carte ; aucun classement, aucune note. */
function Essentiel({ motivations: m, onMettreEnAvant, onRetirer, onSuivant }: EssentielProps) {
  const [deTrop, setDeTrop] = useState(false);
  const essentielles = essentiellesDe(m);

  function basculer(r: string) {
    if (essentielles.includes(r)) {
      onRetirer(r);
      setDeTrop(false);
    } else if (peutMettreEnAvant(m, r)) {
      onMettreEnAvant(r);
      setDeTrop(false);
    } else {
      setDeTrop(true);
    }
  }

  return (
    <>
      <h2 className={styles.tempsTitre}>{C_TITRE}</h2>
      <p className={styles.consigne}>{C_CONSIGNE}</p>
      <p className={styles.doux}>{C_NOMBRE}</p>
      <ul className={styles.liste}>
        {m.raisons.map((r, i) => {
          const coche = essentielles.includes(r);
          return (
            <li key={`${r}-${i}`}>
              <label className={`${styles.ligne}${coche ? ` ${styles.ligneCochee}` : ''}`}>
                <input type="checkbox" checked={coche} onChange={() => basculer(r)} />
                <span className={styles.texteLigne}>{motsDe(m, r)}</span>
              </label>
            </li>
          );
        })}
      </ul>
      {deTrop && (
        <p className={styles.accuse} role="status">
          {C_AU_PLUS}
        </p>
      )}
      <Pied onPasser={onSuivant} onSuivant={onSuivant} libelle={C_FIN} />
    </>
  );
}
