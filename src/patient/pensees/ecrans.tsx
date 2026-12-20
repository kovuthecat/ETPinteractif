/**
 * Les écrans de « Mes pensées-pièges », sans état ni effet : chacun reçoit tout par ses props, et
 * `MesPenseesPieges.tsx` les enchaîne et écrit sur l'appareil. Ce découpage sert aux tests (un écran
 * s'appelle comme une fonction, et son arbre se lit sans navigateur).
 *
 * Défusion, jamais contestation ; pas de balance décisionnelle (R9) ; chaque écran et chaque carte finit
 * sur la réponse, jamais sur la pensée (lire une liste de pensées qui poussent à fumer peut faire monter
 * l'envie : le doc d'autorité le dit).
 */
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type { Carte } from './pensees';
import { MAX_PENSEE_LIBRE, MAX_REPONSE } from './pensees';
import {
  AJOUTER_UNE_PENSEE,
  AUCUNE_REPONSE_GARDEE,
  AUTRE_PENSEE,
  GARDER,
  INVITE_REPONSE,
  JE_PEUX_ME_REPONDRE,
  MODIFIER,
  QUAND_JE_ME_DIS,
  RAPPEL_REPONSE,
  RETOUR,
  SUIVANT,
  TITRE_GROUPE_AUTRE,
  TITRE_MES_REPONSES,
  TITRE_MODULE,
  penseeSurTotal,
  penseesAPreparer,
} from './textes';
import styles from './pensees.module.css';

/** Le titre de chaque écran reçoit le focus quand l'écran change (voir `MesPenseesPieges`). */
export const ATTRIBUT_TITRE = 'data-titre-ecran';

/** « ‹ Retour » : seulement si l'appelant en donne le geste (dans un cadre d'outil, la barre porte le « ‹ »). */
function Retour({ onClick }: { onClick?: () => void }) {
  if (!onClick) return null;
  return (
    <div className={styles.retourRangee}>
      <button type="button" className="btn btn--ghost" onClick={onClick}>
        <ChevronLeft size={18} aria-hidden="true" />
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
// 1. Choisir : l'introduction, puis une seule liste, les quatre groupes l'un sous l'autre
// ---------------------------------------------------------------------------------------

export interface PropsChoisir {
  /** L'introduction (la variante « Je n'y suis pas encore » est choisie par l'appelant). */
  introduction: string;
  groupes: readonly {
    id: string;
    titre: string;
    pensees: readonly { id: string; texte: string; cochee: boolean }[];
  }[];
  /** Les pensées écrites par la personne : toujours cochées ; décocher en retire la pensée et sa réponse. */
  libres: readonly string[];
  /** Le champ « avec mes mots » est ouvert sur cet écran. */
  ecritureOuverte: boolean;
  brouillon: string;
  /** Vrai dès qu'une pensée est cochée ou écrite : « Suivant » apparaît. */
  peutContinuer: boolean;
  onRetour?: () => void;
  onBasculer: (id: string) => void;
  onRetirerLibre: (texte: string) => void;
  onOuvrirEcriture: () => void;
  onBrouillon: (texte: string) => void;
  onAjouterLibre: () => void;
  onContinuer: () => void;
}

export function Choisir({
  introduction,
  groupes,
  libres,
  ecritureOuverte,
  brouillon,
  peutContinuer,
  onRetour,
  onBasculer,
  onRetirerLibre,
  onOuvrirEcriture,
  onBrouillon,
  onAjouterLibre,
  onContinuer,
}: PropsChoisir) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{TITRE_MODULE}</Titre>
      <p className={styles.texte}>{introduction}</p>

      {groupes.map((groupe) => (
        <section key={groupe.id} className={styles.groupe} aria-labelledby={`pensees-${groupe.id}`}>
          <h2 id={`pensees-${groupe.id}`} className={styles.groupeTitre}>
            {groupe.titre}
          </h2>
          <ul className={styles.liste}>
            {groupe.pensees.map((p) => (
              <li key={p.id}>
                <label className={`${styles.ligne}${p.cochee ? ` ${styles.ligneCochee}` : ''}`}>
                  <input type="checkbox" checked={p.cochee} onChange={() => onBasculer(p.id)} />
                  <span className={styles.texteLigne}>{p.texte}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className={styles.groupe} aria-labelledby="pensees-autre">
        <h2 id="pensees-autre" className={styles.groupeTitre}>
          {TITRE_GROUPE_AUTRE}
        </h2>
        {libres.length > 0 && (
          <ul className={styles.liste}>
            {libres.map((texte) => (
              <li key={texte}>
                <label className={`${styles.ligne} ${styles.ligneCochee}`}>
                  <input type="checkbox" checked onChange={() => onRetirerLibre(texte)} />
                  <span className={styles.texteLigne}>{texte}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
        {ecritureOuverte ? (
          <form
            className={styles.formulaire}
            onSubmit={(e) => {
              e.preventDefault();
              onAjouterLibre();
            }}
          >
            <textarea
              className={styles.champ}
              rows={2}
              maxLength={MAX_PENSEE_LIBRE}
              value={brouillon}
              aria-label={AUTRE_PENSEE}
              onChange={(e) => onBrouillon(e.target.value)}
            />
            <button type="submit" className="btn btn--primary" disabled={brouillon.trim() === ''}>
              {GARDER}
            </button>
          </form>
        ) : (
          <button type="button" className={`btn btn--ghost ${styles.ajouter}`} onClick={onOuvrirEcriture}>
            <Plus size={16} aria-hidden="true" />
            {AUTRE_PENSEE}
          </button>
        )}
      </section>

      {peutContinuer && (
        <button type="button" className="btn btn--primary" onClick={onContinuer}>
          {SUIVANT}
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// 2. Répondre : une pensée par écran
// ---------------------------------------------------------------------------------------

export interface PropsRepondre {
  /** Rang de la pensée parmi celles qu'on a choisies (1 = la première) et leur nombre. */
  rang: number;
  total: number;
  pensee: string;
  /** Les réponses proposées à cette pensée (aucune pour une pensée écrite par la personne). */
  propositions: readonly { texte: string; renvoi?: { id: string; titre: string } }[];
  /** La réponse gardée : une des propositions, ou ce que la personne a écrit. */
  reponse: string;
  /** Appelé à chaque choix ou saisie : l'écriture sur l'appareil se fait à chaque fois. `''` retire la réponse. */
  onReponse: (texte: string) => void;
  onRenvoi: (idOutil: string) => void;
  onGarder: () => void;
  onRetour?: () => void;
}

export function Repondre({
  rang,
  total,
  pensee,
  propositions,
  reponse,
  onReponse,
  onRenvoi,
  onGarder,
  onRetour,
}: PropsRepondre) {
  const choisie = propositions.some((p) => p.texte === reponse);
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      {total > 1 && <p className={styles.doux}>{penseeSurTotal(rang, total)}</p>}
      <h1 className={styles.gras} tabIndex={-1} {...{ [ATTRIBUT_TITRE]: '' }}>
        {QUAND_JE_ME_DIS}
      </h1>
      <p className={styles.citation}>{`« ${pensee} »`}</p>
      <p className={styles.gras}>{JE_PEUX_ME_REPONDRE}</p>

      {propositions.length > 0 && (
        <ul className={styles.liste}>
          {propositions.map((p) => {
            const cochee = p.texte === reponse;
            return (
              <li key={p.texte} className={styles.propositions}>
                <label className={`${styles.ligne}${cochee ? ` ${styles.ligneCochee}` : ''}`}>
                  <input type="checkbox" checked={cochee} onChange={() => onReponse(cochee ? '' : p.texte)} />
                  <span className={styles.texteLigne}>{p.texte}</span>
                </label>
                {p.renvoi && (
                  <button
                    type="button"
                    className={`btn btn--ghost ${styles.renvoi}`}
                    onClick={() => onRenvoi((p.renvoi as { id: string }).id)}
                  >
                    {p.renvoi.titre}
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <p className={styles.doux}>{INVITE_REPONSE}</p>
      <textarea
        className={styles.champ}
        rows={3}
        maxLength={MAX_REPONSE}
        value={choisie ? '' : reponse}
        aria-label={INVITE_REPONSE}
        onChange={(e) => onReponse(e.target.value)}
      />
      <p className={styles.doux}>{RAPPEL_REPONSE}</p>

      <button type="button" className={`btn btn--primary ${styles.lien}`} onClick={onGarder}>
        {GARDER}
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------------------
// 3. Les cartes : récapitulatif (« Mes pensées-pièges ») et lecture (« Mes réponses »)
// ---------------------------------------------------------------------------------------

/** Une carte par pensée gardée, qui finit sur la réponse. */
function ListeCartes({ cartes }: { cartes: readonly Carte[] }) {
  return (
    <ul className={styles.liste}>
      {cartes.map((c) => (
        <li key={`${c.pensee}\n${c.reponse}`} className={styles.carte}>
          <p className={styles.doux}>{`${QUAND_JE_ME_DIS} « ${c.pensee} »`}</p>
          <p className={styles.doux}>{JE_PEUX_ME_REPONDRE}</p>
          <p className={styles.citation}>{`« ${c.reponse} »`}</p>
        </li>
      ))}
    </ul>
  );
}

export interface PropsRecapitulatif {
  cartes: readonly Carte[];
  /** Le nombre de pensées choisies sans réponse : au-dessus de zéro, la ligne « N pensées à préparer » est en tête. */
  nbAPreparer: number;
  /** Ouvre la première de ces pensées sur l'écran de réponse, puis la suivante. */
  onPreparer: () => void;
  onRetour?: () => void;
  /** « Modifier » : revient au choix des pensées, d'où on peut aussi reprendre chaque réponse. */
  onModifier: () => void;
  onAjouter: () => void;
}

export function Recapitulatif({ cartes, nbAPreparer, onPreparer, onRetour, onModifier, onAjouter }: PropsRecapitulatif) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <div className={styles.enteteTitre}>
        <Titre>{TITRE_MODULE}</Titre>
        <button type="button" className="btn btn--tertiary" onClick={onModifier}>
          {MODIFIER}
        </button>
      </div>
      {nbAPreparer > 0 && (
        // Jamais une pensée affichée ici : le récapitulatif finit sur des réponses (le repère ne fait que les compter).
        <button type="button" className={styles.preparer} onClick={onPreparer}>
          <span>{penseesAPreparer(nbAPreparer)}</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      )}
      <ListeCartes cartes={cartes} />
      <button type="button" className={`btn btn--ghost ${styles.ajouter}`} onClick={onAjouter}>
        {AJOUTER_UNE_PENSEE}
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export interface PropsLecture {
  cartes: readonly Carte[];
  onRetour?: () => void;
}

/** « Mes réponses » : les cartes à relire en pleine envie ; rien à écrire. */
export function Lecture({ cartes, onRetour }: PropsLecture) {
  return (
    <div className={styles.screen}>
      <Retour onClick={onRetour} />
      <Titre>{TITRE_MES_REPONSES}</Titre>
      {cartes.length === 0 ? <p className={styles.doux}>{AUCUNE_REPONSE_GARDEE}</p> : <ListeCartes cartes={cartes} />}
    </div>
  );
}
