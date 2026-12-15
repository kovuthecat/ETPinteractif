/**
 * Les écrans de « Je dépasse mes craintes », sans état ni effet : chacun reçoit tout par ses props, et
 * `JeDepasseMesCraintes.tsx` les enchaîne et écrit sur l'appareil. Ce découpage sert aux tests (un écran
 * s'appelle comme une fonction, et son arbre se lit sans navigateur).
 *
 * Pas de balance décisionnelle (R9) : aucun écran ne fait lister ce que le tabac apporte, ne met en
 * regard des avantages et des inconvénients, ne compte rien. Chaque écran peut être passé.
 */
import { ArrowLeft, ChevronRight, Plus } from 'lucide-react';
import { NUMEROS_AIDE, lignesAide, type SegmentAide } from '../pointDuJour/etatPointDuJour';
import { MAX_CRAINTE_LIBRE, MAX_LIGNE } from './craintes';
import type { QuandEnParler } from './contenu';
import {
  AMORCE_CRAINTE,
  ANNULER,
  AUCUNE_CHOISIE,
  AUCUNE_CRAINTE,
  CHOISIR_D_AUTRES,
  CHOIX_CONSIGNE,
  CHOIX_SOUS_CONSIGNE,
  COMMENCER,
  CONTINUER,
  ECRIRE_LA_MIENNE,
  GARDER,
  INTRODUCTION,
  INTRODUCTION_DOUCE,
  LIBELLE_CHAMP_CRAINTE,
  LIBELLE_CHAMP_LIGNE,
  PLUS_TARD,
  PREFERE_PASSER,
  RETIRER_CRAINTE,
  RETOUR,
  REVENIR,
  SOUS_JE_FERAI,
  TEMPS_AIDE,
  TEMPS_EN_PARLER,
  TEMPS_JE_FERAI,
  TEMPS_SAIT,
  TITRE_MA_CRAINTE,
  TITRE_MES_CRAINTES,
  TITRE_MODULE,
} from './textes';
import styles from './craintes.module.css';

/** Le titre de chaque écran reçoit le focus quand l'écran change (voir `JeDepasseMesCraintes`). */
export const ATTRIBUT_TITRE = 'data-titre-ecran';

function Retour({ onClick }: { onClick: () => void }) {
  return (
    <div className={styles.retourRangee}>
      <button type="button" className="btn btn--ghost" onClick={onClick}>
        <ArrowLeft size={16} aria-hidden="true" />
        {RETOUR}
      </button>
    </div>
  );
}

function Titre({ children }: { children: string }) {
  return (
    <h1 className={styles.titre} tabIndex={-1} {...{ [ATTRIBUT_TITRE]: '' }}>
      {children}
    </h1>
  );
}

// ---------------------------------------------------------------------------------------
// 1. L'introduction
// ---------------------------------------------------------------------------------------

export interface PropsIntroduction {
  onRetour: () => void;
  onCommencer: () => void;
  onPlusTard: () => void;
}

export function Introduction({ onRetour, onCommencer, onPlusTard }: PropsIntroduction) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{TITRE_MODULE}</Titre>
      {INTRODUCTION.map((phrase) => (
        <p key={phrase} className={styles.texte}>
          {phrase}
        </p>
      ))}
      <p className={styles.doux}>{INTRODUCTION_DOUCE}</p>
      <div className={styles.actions}>
        <button type="button" className="btn btn--primary" onClick={onCommencer}>
          {COMMENCER}
        </button>
        <button type="button" className="btn btn--tertiary" onClick={onPlusTard}>
          {PLUS_TARD}
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// 2. Le choix
// ---------------------------------------------------------------------------------------

export interface PropsChoix {
  /** Les huit craintes de la liste, dans l'ordre, avec ce qui est coché. */
  craintes: readonly { id: string; libelle: string; cochee: boolean }[];
  /** Vrai dès qu'une crainte est cochée ou écrite : « Continuer » apparaît. */
  peutContinuer: boolean;
  onRetour: () => void;
  onBasculer: (id: string) => void;
  onEcrire: () => void;
  onContinuer: () => void;
  /** « Aucune de ces craintes » et « Je préfère passer » : on sort, rien n'est retenu de plus. */
  onSortir: () => void;
}

export function ChoixCraintes({
  craintes,
  peutContinuer,
  onRetour,
  onBasculer,
  onEcrire,
  onContinuer,
  onSortir,
}: PropsChoix) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{CHOIX_CONSIGNE}</Titre>
      <p className={styles.doux}>{CHOIX_SOUS_CONSIGNE}</p>
      <ul className={styles.liste}>
        {craintes.map((c) => (
          <li key={c.id}>
            <label className={`${styles.ligne}${c.cochee ? ` ${styles.ligneCochee}` : ''}`}>
              <input type="checkbox" checked={c.cochee} onChange={() => onBasculer(c.id)} />
              <span className={styles.texteLigne}>{c.libelle}</span>
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className={`btn btn--ghost ${styles.ajouter}`} onClick={onEcrire}>
        <Plus size={16} aria-hidden="true" />
        {ECRIRE_LA_MIENNE}
      </button>
      {peutContinuer && (
        <button type="button" className="btn btn--primary" onClick={onContinuer}>
          {CONTINUER}
        </button>
      )}
      <div className={styles.actions}>
        <button type="button" className="btn btn--tertiary" onClick={onSortir}>
          {AUCUNE_CRAINTE}
        </button>
        <button type="button" className="btn btn--tertiary" onClick={onSortir}>
          {PREFERE_PASSER}
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// 3. Mes craintes
// ---------------------------------------------------------------------------------------

export interface PropsMesCraintes {
  /** Ce que la personne a cochées (dans l'ordre de la liste) puis écrites ; `ligne` : l'aperçu de ce qu'elle ferait. */
  craintes: readonly { cle: string; libelle: string; ligne: string }[];
  onRetour: () => void;
  onOuvrir: (cle: string) => void;
  onEcrire: () => void;
  onChoisirAutres: () => void;
}

export function MesCraintes({ craintes, onRetour, onOuvrir, onEcrire, onChoisirAutres }: PropsMesCraintes) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{TITRE_MES_CRAINTES}</Titre>
      {craintes.length === 0 ? (
        <p className={styles.doux}>{AUCUNE_CHOISIE}</p>
      ) : (
        <ul className={styles.liste}>
          {craintes.map((c) => (
            <li key={c.cle}>
              <button type="button" className={styles.ouvrir} onClick={() => onOuvrir(c.cle)}>
                <span className={styles.texteLigne}>
                  {c.libelle}
                  {c.ligne !== '' && <small className={styles.apercu}>{c.ligne}</small>}
                </span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" className={`btn btn--ghost ${styles.ajouter}`} onClick={onEcrire}>
        <Plus size={16} aria-hidden="true" />
        {ECRIRE_LA_MIENNE}
      </button>
      <button type="button" className="btn btn--tertiary" onClick={onChoisirAutres}>
        {CHOISIR_D_AUTRES}
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// 4. Une crainte ouverte
// ---------------------------------------------------------------------------------------

function Segment({ segment }: { segment: SegmentAide }) {
  if (typeof segment === 'string') return <>{segment}</>;
  return (
    <a className={styles.numero} href={segment.tel}>
      {segment.affichage}
    </a>
  );
}

/** La ligne d'urgence (3114, 15, 112) composée par l'app avec ses numéros vérifiés, sans la ligne de Tabac Info Service. */
function lignesUrgence(): SegmentAide[][] {
  return lignesAide().filter((ligne) => !ligne.includes(NUMEROS_AIDE.tabacInfoService));
}

export interface PropsCrainteOuverte {
  libelle: string;
  sait: readonly string[];
  aide: string;
  /** Titre du bouton de renvoi (celui de l'outil ou du dossier, déjà écrit dans l'app) ; absent : pas de bouton. */
  renvoiTitre?: string;
  onRenvoi?: () => void;
  quandEnParler?: QuandEnParler;
  invite: string;
  /** Ce que la personne a déjà écrit, relu à chaque ouverture. */
  ligne: string;
  /** Appelé à chaque saisie : l'écriture sur l'appareil se fait à chaque fois. */
  onLigne: (texte: string) => void;
  /** Ligne fixe en bas (« Tabac Info Service… ») ; omise sur une crainte écrite, dont la réponse la donne déjà. */
  ligneFixe?: string;
  /** Crainte écrite par la personne : un lien « Retirer cette crainte » apparaît. */
  onRetirer?: () => void;
  onRetour: () => void;
  onGarder: () => void;
  onRevenir: () => void;
}

export function CrainteOuverte({
  libelle,
  sait,
  aide,
  renvoiTitre,
  onRenvoi,
  quandEnParler,
  invite,
  ligne,
  onLigne,
  ligneFixe,
  onRetirer,
  onRetour,
  onGarder,
  onRevenir,
}: PropsCrainteOuverte) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{libelle}</Titre>

      <section className={styles.temps} aria-labelledby="craintes-sait">
        <h2 id="craintes-sait" className={styles.tempsTitre}>
          {TEMPS_SAIT}
        </h2>
        {sait.map((phrase) => (
          <p key={phrase} className={styles.texte}>
            {phrase}
          </p>
        ))}
      </section>

      <section className={styles.temps} aria-labelledby="craintes-aide">
        <h2 id="craintes-aide" className={styles.tempsTitre}>
          {TEMPS_AIDE}
        </h2>
        <p className={styles.texte}>{aide}</p>
        {renvoiTitre !== undefined && onRenvoi && (
          <button type="button" className={`btn btn--ghost ${styles.renvoi}`} onClick={onRenvoi}>
            {renvoiTitre}
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        )}
      </section>

      {quandEnParler && (
        <section className={styles.temps} aria-labelledby="craintes-parler">
          <h2 id="craintes-parler" className={styles.tempsTitre}>
            {TEMPS_EN_PARLER}
          </h2>
          {quandEnParler.paragraphes.map((phrase) => (
            <p key={phrase} className={styles.texte}>
              {phrase}
            </p>
          ))}
          {quandEnParler.alerteCrise &&
            lignesUrgence().map((segments, i) => (
              <p key={i} className={`${styles.texte} ${styles.urgence}`}>
                {segments.map((segment, j) => (
                  <Segment key={j} segment={segment} />
                ))}
              </p>
            ))}
        </section>
      )}

      <section className={styles.temps} aria-labelledby="craintes-ferai">
        <h2 id="craintes-ferai" className={styles.tempsTitre}>
          {TEMPS_JE_FERAI}
        </h2>
        <p className={styles.doux}>{SOUS_JE_FERAI}</p>
        <textarea
          className={styles.champ}
          rows={3}
          maxLength={MAX_LIGNE}
          value={ligne}
          placeholder={invite}
          aria-label={LIBELLE_CHAMP_LIGNE}
          onChange={(e) => onLigne(e.target.value)}
        />
      </section>

      {ligneFixe !== undefined && <p className={styles.fixe}>{ligneFixe}</p>}

      <div className={styles.pied}>
        <button type="button" className="btn btn--tertiary" onClick={onRevenir}>
          {REVENIR}
        </button>
        <button type="button" className="btn btn--primary" onClick={onGarder}>
          {GARDER}
        </button>
      </div>
      {onRetirer && (
        <button type="button" className="btn btn--tertiary" onClick={onRetirer}>
          {RETIRER_CRAINTE}
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// 5. Écrire sa crainte
// ---------------------------------------------------------------------------------------

export interface PropsEcrire {
  valeur: string;
  onChange: (texte: string) => void;
  onGarder: () => void;
  onAnnuler: () => void;
  onRetour: () => void;
}

export function EcrireCrainte({ valeur, onChange, onGarder, onAnnuler, onRetour }: PropsEcrire) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{TITRE_MA_CRAINTE}</Titre>
      <form
        className={styles.formulaire}
        onSubmit={(e) => {
          e.preventDefault();
          onGarder();
        }}
      >
        <textarea
          className={styles.champ}
          rows={3}
          maxLength={MAX_CRAINTE_LIBRE}
          value={valeur}
          placeholder={AMORCE_CRAINTE}
          aria-label={LIBELLE_CHAMP_CRAINTE}
          onChange={(e) => onChange(e.target.value)}
        />
        <button type="submit" className="btn btn--primary" disabled={valeur.trim() === ''}>
          {GARDER}
        </button>
        <button type="button" className="btn btn--tertiary" onClick={onAnnuler}>
          {ANNULER}
        </button>
      </form>
    </div>
  );
}
