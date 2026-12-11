import { useId, useState, type FormEvent } from 'react';
import type { EtatObjectif, Jour, SaisiePrix } from './objectif';
import { chiffresManquantsEconomies, economies, type ChiffreEconomies } from './regles';
import { lireCigarettes } from './suite';
import {
  AIDE_CIGS_PAR_PAQUET,
  CHAMP_CIGS_AVANT,
  CHAMP_CIGS_PAR_PAQUET,
  CHAMP_PRIX_PAQUET,
  DONNER_MES_CHIFFRES,
  economiesParMois,
  ENREGISTRER_MES_CHIFFRES,
  euros,
  INVITATION_ECONOMIES_ARRETE,
  INVITATION_ECONOMIES_DIMINUE,
  MODIFIER_MES_CHIFFRES,
  NON_DEPENSES,
} from './textes';
import styles from './reperes.module.css';

/** Cigarettes par paquet proposées au premier remplissage (modifiable : tabac à rouler). */
export const CIGS_PAR_PAQUET_PROPOSEES = 20;
/** Prix d'un paquet : au plus 200 € (une faute de frappe, pas un jugement). */
const PRIX_MAX = 200;

/** Prix du paquet saisi (« 12,50 », « 12.5 », « 12 ») ; vide, nul, illisible ou hors bornes → `undefined`. */
export function lirePrixPaquet(saisie: string): number | undefined {
  const t = saisie.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(t)) return undefined;
  const n = Number(t);
  return n > 0 && n <= PRIX_MAX ? n : undefined;
}

/** Cigarettes par paquet : un entier de 1 à 200 (mêmes bornes que les cigarettes par jour). */
export function lireCigsParPaquet(saisie: string): number | undefined {
  return lireCigarettes(saisie);
}

interface EconomiesProps {
  etat: EtatObjectif;
  jour: Jour;
  /** Enregistre les chiffres donnés (`enregistrerPrix`, via `useObjectif().modifier`). */
  onEnregistrer: (saisie: SaisiePrix) => void;
}

/**
 * Les euros non dépensés (G1 n° 5, ajouts G1 n° 12), calculés par `economies()` depuis les
 * chiffres **donnés par la personne** :
 * - « j'ai arrêté » : « 132 € non dépensés », cumul depuis la date d'arrêt ;
 * - « je diminue », « je prépare » (suivi activé) : la phrase « par mois » de L3 §B point 1,
 *   seulement si le chiffre a baissé (sinon rien du tout : ni montant, ni invitation).
 *
 * Sans chiffres : à la place du montant, l'invitation à les donner — jamais les valeurs par défaut
 * de la tirelire ; seul « 20 cigarettes par paquet » est proposé, et modifiable. Tout est donné
 * mais le montant est nul (jour même de l'arrêt) : rien.
 */
export default function Economies({ etat, jour, onEnregistrer }: EconomiesProps) {
  const manquants = chiffresManquantsEconomies(etat);
  const resultat = economies(etat, jour);
  const [ouvert, setOuvert] = useState(false);

  if (manquants === undefined) return null;
  const arrete = etat.objectif === 'arrete';

  if (ouvert || manquants.length > 0) {
    return (
      <div className={`card ${styles.economiesInvitation}`}>
        {!ouvert && (
          <>
            <p className={styles.texte}>{arrete ? INVITATION_ECONOMIES_ARRETE : INVITATION_ECONOMIES_DIMINUE}</p>
            <button type="button" className={`btn btn--ghost ${styles.boutonGauche}`} onClick={() => setOuvert(true)}>
              {DONNER_MES_CHIFFRES}
            </button>
          </>
        )}
        {ouvert && (
          <FormulaireChiffres
            etat={etat}
            manquants={manquants}
            onValider={(saisie) => {
              onEnregistrer(saisie);
              setOuvert(false);
            }}
          />
        )}
      </div>
    );
  }

  if (resultat === undefined) return null;

  return resultat.mode === 'cumul' ? (
    <div className={`card ${styles.chiffreCarte} ${styles.chiffreEuros}`}>
      <p className={styles.chiffre}>
        <span className={styles.chiffreGros}>{euros(resultat.montant)}</span>{' '}
        <span className={styles.chiffreLegende}>{NON_DEPENSES}</span>
      </p>
      <button type="button" className={`btn btn--tertiary ${styles.lienDiscret}`} onClick={() => setOuvert(true)}>
        {MODIFIER_MES_CHIFFRES}
      </button>
    </div>
  ) : (
    <div className={styles.economiesMois}>
      <p className={styles.texte}>{economiesParMois(resultat.montant)}</p>
      <button type="button" className={`btn btn--tertiary ${styles.lienDiscret}`} onClick={() => setOuvert(true)}>
        {MODIFIER_MES_CHIFFRES}
      </button>
    </div>
  );
}

interface FormulaireChiffresProps {
  etat: EtatObjectif;
  /** Chiffres encore absents ; vide = « Modifier mes chiffres » (tous les champs utiles, pré-remplis). */
  manquants: ChiffreEconomies[];
  onValider: (saisie: SaisiePrix) => void;
}

/** Les deux ou trois chiffres des économies. Le chiffre de départ, s'il existe, n'est pas redemandé. */
function FormulaireChiffres({ etat, manquants, onValider }: FormulaireChiffresProps) {
  const id = useId();
  const demandeAvant = manquants.includes('cigsParJourAvant') || (etat.objectif === 'arrete' && etat.depart === undefined);
  const [avant, setAvant] = useState(() => (etat.cigsParJourAvant !== undefined ? String(etat.cigsParJourAvant) : ''));
  const [prix, setPrix] = useState(() =>
    etat.prixPaquet !== undefined ? String(etat.prixPaquet).replace('.', ',') : '',
  );
  const [parPaquet, setParPaquet] = useState(() => String(etat.cigsParPaquet ?? CIGS_PAR_PAQUET_PROPOSEES));

  const nAvant = lireCigarettes(avant);
  const nPrix = lirePrixPaquet(prix);
  const nParPaquet = lireCigsParPaquet(parPaquet);
  const valide = nPrix !== undefined && nParPaquet !== undefined && (!demandeAvant || nAvant !== undefined);

  const soumettre = (e: FormEvent) => {
    e.preventDefault();
    if (!valide) return;
    onValider({
      prixPaquet: nPrix,
      cigsParPaquet: nParPaquet,
      ...(demandeAvant ? { cigsParJourAvant: nAvant } : {}),
    });
  };

  return (
    <form className={styles.formulaire} onSubmit={soumettre} noValidate>
      {demandeAvant && (
        <div className={styles.champBloc}>
          <label className={styles.champLibelle} htmlFor={`${id}-avant`}>
            {CHAMP_CIGS_AVANT}
          </label>
          <input
            id={`${id}-avant`}
            className={styles.champ}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={avant}
            onChange={(e) => setAvant(e.target.value)}
          />
        </div>
      )}
      <div className={styles.champBloc}>
        <label className={styles.champLibelle} htmlFor={`${id}-prix`}>
          {CHAMP_PRIX_PAQUET}
        </label>
        <input
          id={`${id}-prix`}
          className={styles.champ}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
        />
      </div>
      <div className={styles.champBloc}>
        <label className={styles.champLibelle} htmlFor={`${id}-paquet`}>
          {CHAMP_CIGS_PAR_PAQUET}
        </label>
        <input
          id={`${id}-paquet`}
          className={styles.champ}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={parPaquet}
          onChange={(e) => setParPaquet(e.target.value)}
          aria-describedby={`${id}-aide`}
        />
        <p id={`${id}-aide`} className={styles.aide}>
          {AIDE_CIGS_PAR_PAQUET}
        </p>
      </div>
      <button type="submit" className={`btn btn--primary ${styles.boutonGauche}`} disabled={!valide}>
        {ENREGISTRER_MES_CHIFFRES}
      </button>
    </form>
  );
}
