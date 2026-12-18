import { useId, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { enregistrerGestes } from '../envie/parcours';
import { PHRASE_OUI } from '../envie/textes';
import { ECRITURE_IMPOSSIBLE } from '../objectif/textes';
import Badge from './Badge';
import { deposerSomme } from './gestes';
import { useProgression } from './useProgression';
import {
  ATTENTE_VICTOIRES,
  INFORMATION_ECOLOGIE,
  J_AI_LAISSE_PASSER,
  J_AI_MIS_DE_COTE,
  enEuros,
  montantSaisi,
  NOMS_FAMILLES,
  SOUS_TITRE_ENVIES,
  libelleEnviesTraversees,
  textesEcologie,
  victoiresObtenues,
  victoiresParFamille,
  type Famille,
} from './victoires';
import styles from './progression.module.css';

export const TITRE_MES_VICTOIRES = 'Mes victoires';
/** à revalider (Thibault) : mot devant le badge vide de la prochaine victoire. */
export const PROCHAINE = 'Prochaine';

interface CarteEnviesProps {
  /** Ouvre l'écran « Mes victoires » ; absent : pas d'entrée. */
  onOuvrirVictoires?: () => void;
}

/**
 * Le compteur d'envies traversées, dans Mon parcours (§J point 4) : « 9 envies traversées » et son
 * sous-titre fixe ; « J'ai tenu face à une envie, sans l'app » (même enregistrement et même phrase
 * qu'en fin de parcours d'une envie, S11) ; l'entrée vers « Mes victoires ». Le total seul, cumulé :
 * ni par jour, ni par semaine, ni record. À zéro, aucun « 0 » : le bouton et l'entrée seulement.
 *
 * Tant qu'aucune victoire n'est obtenue (P18, planche 4 : « Ce que j'ai fait » ne montre que ce qui
 * est fait), la phrase d'attente et le lien « J'ai tenu face à une envie, sans l'app › » seuls.
 */
export function CarteEnvies({ onOuvrirVictoires }: CarteEnviesProps) {
  const { etat, contexte } = useProgression();
  const [note, setNote] = useState(false);
  const [ecritureImpossible, setEcritureImpossible] = useState(false);
  const n = etat.enviesTraversees;

  function laisserPasser() {
    const resultat = enregistrerGestes([{ type: 'envie' }]);
    setNote(true);
    setEcritureImpossible(!resultat.ok);
  }

  if (victoiresObtenues(etat, contexte).length === 0) {
    return (
      <section className={`${styles.carte} card`} data-attente-victoires>
        <p className={styles.petit}>{ATTENTE_VICTOIRES}</p>
        <button type="button" className={`btn btn--tertiary ${styles.lien}`} onClick={laisserPasser}>
          {J_AI_LAISSE_PASSER}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
        {note && ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
      </section>
    );
  }

  return (
    <section className={`${styles.carte} card`} aria-labelledby="envies-traversees">
      {n > 0 ? (
        <>
          <h2 id="envies-traversees" className={styles.compteur}>
            {libelleEnviesTraversees(n)}
          </h2>
          <p className={styles.petit}>{SOUS_TITRE_ENVIES}</p>
        </>
      ) : (
        // à revalider (Thibault) : tant qu'aucune envie n'est traversée, le nom de la famille seul (aucun « 0 »).
        <h2 id="envies-traversees" className={styles.eyebrow}>
          {NOMS_FAMILLES.envies}
        </h2>
      )}
      <div className={styles.actions}>
        <button type="button" className="btn btn--ghost" onClick={laisserPasser}>
          {J_AI_LAISSE_PASSER}
        </button>
      </div>
      {note && (
        <p className={styles.phrase} role="status">
          {PHRASE_OUI}
        </p>
      )}
      {note && ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
      {onOuvrirVictoires && (
        <button type="button" className={`btn btn--tertiary ${styles.lien}`} onClick={onOuvrirVictoires}>
          {TITRE_MES_VICTOIRES}
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      )}
    </section>
  );
}

/** Une famille sur sa rangée : les victoires obtenues (badge plein), puis la prochaine (badge vide). */
function RangeeFamille({ famille, enDessous }: { famille: Famille; enDessous?: ReactNode }) {
  const idTitre = `famille-${famille.id}`;
  return (
    <section className={`${styles.famille} card`} aria-labelledby={idTitre}>
      <h2 id={idTitre} className={styles.familleNom}>
        {famille.nom}
      </h2>
      <ul className={styles.badges}>
        {famille.obtenues.map((v) => (
          <li key={v.id} className={styles.victoire}>
            <Badge famille={famille.id} plein libelle={v.libelle} />
            <span className={styles.victoireLibelle} aria-hidden="true">
              {v.libelle}
            </span>
          </li>
        ))}
        {famille.prochaine !== null && (
          <li className={`${styles.victoire} ${styles.victoireProchaine}`}>
            <span className={styles.prochaine}>{PROCHAINE}</span>
            <Badge famille={famille.id} plein={false} libelle={famille.prochaine.libelle} />
            <span className={styles.victoireLibelle} aria-hidden="true">
              {famille.prochaine.libelle}
            </span>
          </li>
        )}
      </ul>
      {enDessous}
    </section>
  );
}

/**
 * Déclarer une somme mise de côté, dans la rangée « Se récompenser » (P7/S14, T2) : autour de la
 * tirelire sans la modifier (`Tirelire.tsx` est partagé avec la consultation). « J'ai mis de
 * l'argent de côté » → un montant → un dépôt enregistré (`deposerSomme` : le total grandit, un
 * dépôt de plus, 1 point). « Ma récompense est à portée » n'est jamais proposée : la tirelire ne
 * garde aucune somme à atteindre (voir `contexteVictoires`).
 */
function DeclarerDepot() {
  const { etat, ecritureImpossible, modifier } = useProgression();
  const [ouvert, setOuvert] = useState(false);
  const [saisie, setSaisie] = useState('');
  const [note, setNote] = useState(false);
  const idChamp = useId();
  const montant = montantSaisi(saisie);

  function garder() {
    if (montant === null) return;
    modifier((e) => deposerSomme(e, montant));
    setSaisie('');
    setOuvert(false);
    setNote(true);
  }

  return (
    <div className={styles.depot}>
      {/* à revalider (Thibault) : total déclaré, libellé du champ, boutons */}
      {etat.sommeMiseDeCote > 0 && <p className={styles.petit}>Mis de côté en tout : {enEuros(etat.sommeMiseDeCote)}</p>}
      {ouvert ? (
        <form
          className={styles.depotForm}
          onSubmit={(e) => {
            e.preventDefault();
            garder();
          }}
        >
          <label className={styles.depotLabel} htmlFor={idChamp}>
            Montant mis de côté
          </label>
          <div className={styles.depotLigne}>
            <input
              id={idChamp}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              className={`${styles.depotChamp} texte-saisi`}
              value={saisie}
              onChange={(e) => setSaisie(e.target.value)}
            />
            <span aria-hidden="true">€</span>
          </div>
          <div className={styles.actions}>
            <button type="submit" className="btn btn--primary" disabled={montant === null}>
              Garder
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setOuvert(false);
                setSaisie('');
              }}
            >
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.actions}>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setOuvert(true);
              setNote(false);
            }}
          >
            {J_AI_MIS_DE_COTE}
          </button>
        </div>
      )}
      {note && (
        <p className={styles.phrase} role="status">
          C'est noté.
        </p>
      )}
      {note && ecritureImpossible && <p className={styles.ecritureImpossible}>{ECRITURE_IMPOSSIBLE}</p>}
    </div>
  );
}

interface MesVictoiresProps {
  /** Retour (« précédent »). */
  onBack: () => void;
}

/**
 * « Mes victoires » (sous-écran de Mon parcours ; maquette `L3-tenir-ajouts.html`, planche 3,
 * variante B : les familles en rangées, un badge SVG par victoire). Six familles au plus, dans
 * l'ordre de `victoires.ts` ; une famille non proposée n'apparaît que si elle a déjà une victoire.
 * Une victoire obtenue ne se perd jamais, quel que soit l'objectif. Aucun total de victoires, aucun
 * « 0 » : à zéro geste, chaque famille montre seulement sa prochaine victoire.
 *
 * Écologie (réponse G1 n° 3) : les deux cumuls « environ », attribués à l'OMS, et une information
 * générale du ministère avec sa source — seulement quand des cigarettes en moins se calculent
 * depuis les chiffres de la personne.
 */
export default function MesVictoires({ onBack }: MesVictoiresProps) {
  const { etat, contexte } = useProgression();
  const familles = victoiresParFamille(etat, contexte);
  const eco = textesEcologie(contexte.cigarettesEnMoins);

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>{TITRE_MES_VICTOIRES}</h1>
      {etat.enviesTraversees > 0 && <p className={styles.sousTitre}>{libelleEnviesTraversees(etat.enviesTraversees)}</p>}

      {familles.map((famille) => (
        <RangeeFamille
          key={famille.id}
          famille={famille}
          enDessous={
            famille.id === 'recompense' ? (
              <DeclarerDepot />
            ) : famille.id === 'ecologie' && eco !== null ? (
              <div className={styles.ecologie}>
                <p className={styles.petit}>{eco.cigarettes}</p>
                {eco.cumuls.map((cumul) => (
                  <p key={cumul} className={styles.petit}>
                    {cumul}
                  </p>
                ))}
                <p className={styles.information}>
                  {INFORMATION_ECOLOGIE.texte} <span className={styles.source}>({INFORMATION_ECOLOGIE.source})</span>
                </p>
              </div>
            ) : undefined
          }
        />
      ))}
    </div>
  );
}
