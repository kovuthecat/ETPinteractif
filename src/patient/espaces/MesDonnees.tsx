import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { ChevronLeft, Download, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { exporterDonnees, importerDonnees } from '../lib/donnees';
import { effacerDonneesPatient } from '../lib/storage';
import styles from './MesDonnees.module.css';

interface MesDonneesProps {
  /** Retour à Mon parcours (géré par PatientApp). */
  onBack: () => void;
}

type Bloc = 'sauvegarde' | 'restauration' | 'effacement';
type Message = { bloc: Bloc; type: 'ok' | 'erreur'; texte: string };

// à revalider (Thibault) : tous les textes de cet écran (cadrage, confirmations, résultats)
const MESSAGES_ERREUR = {
  format: "Ce fichier n'est pas une sauvegarde de l'application.",
  'version-trop-recente': 'Cette sauvegarde vient d\'une version plus récente : mettez l\'application à jour.',
  stockage: "L'enregistrement a échoué, vos données actuelles n'ont pas été modifiées.",
} as const;

/** Date du jour en heure locale, `AAAA-MM-JJ`. */
function dateDuJour(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * Écran « Mes données » : enregistrer une sauvegarde (fichier), restaurer une sauvegarde,
 * tout effacer. Tout reste sur l'appareil : le fichier est fabriqué en mémoire puis proposé au
 * téléchargement, le fichier restauré est lu localement — aucune requête réseau, aucune exception
 * (stockage indisponible : les trois actions restent affichées et rendent un message).
 */
export default function MesDonnees({ onBack }: MesDonneesProps) {
  const [message, setMessage] = useState<Message | null>(null);
  /** Contenu lu d'un fichier choisi, en attente de la confirmation de remplacement. */
  const [aRestaurer, setARestaurer] = useState<unknown>(undefined);
  const [confirmeEffacement, setConfirmeEffacement] = useState(false);
  const champFichier = useRef<HTMLInputElement>(null);
  const enAttente = aRestaurer !== undefined;

  function sauvegarder() {
    setMessage(null);
    try {
      const contenu = JSON.stringify(exporterDonnees(), null, 2);
      const nom = `mes-donnees-tabac-${dateDuJour()}.json`;
      const url = URL.createObjectURL(new Blob([contenu], { type: 'application/json' }));
      const lien = document.createElement('a');
      lien.href = url;
      lien.download = nom;
      document.body.appendChild(lien);
      lien.click();
      lien.remove();
      // Révoquée après coup : certains navigateurs mobiles lisent l'URL après le clic.
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage({ bloc: 'sauvegarde', type: 'ok', texte: `Sauvegarde enregistrée dans le fichier ${nom}. Gardez-la en lieu sûr.` });
    } catch {
      setMessage({ bloc: 'sauvegarde', type: 'erreur', texte: "La sauvegarde n'a pas pu être créée." });
    }
  }

  async function fichierChoisi(event: ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0];
    // Remis à zéro pour pouvoir rechoisir le même fichier une seconde fois.
    event.target.value = '';
    setConfirmeEffacement(false);
    setARestaurer(undefined);
    setMessage(null);
    if (!fichier) return;
    try {
      setARestaurer(JSON.parse(await fichier.text()));
    } catch {
      setMessage({ bloc: 'restauration', type: 'erreur', texte: MESSAGES_ERREUR.format });
    }
  }

  function confirmerRestauration() {
    const resultat = importerDonnees(aRestaurer);
    setARestaurer(undefined);
    setMessage(
      resultat.ok
        ? { bloc: 'restauration', type: 'ok', texte: 'Sauvegarde restaurée : vos données ont été remplacées.' }
        : { bloc: 'restauration', type: 'erreur', texte: MESSAGES_ERREUR[resultat.motif] },
    );
  }

  function toutEffacer() {
    effacerDonneesPatient();
    setConfirmeEffacement(false);
    setMessage({ bloc: 'effacement', type: 'ok', texte: 'Vos données ont été effacées.' });
  }

  /** Zone d'annonce propre à un bloc (toujours présente : une zone `status` doit exister avant son contenu). */
  function statut(bloc: Bloc) {
    const courant = message?.bloc === bloc ? message : null;
    return (
      <p
        role="status"
        className={`${styles.resultat}${courant?.type === 'erreur' ? ` ${styles.resultatErreur}` : ''}`}
      >
        {courant?.texte ?? ''}
      </p>
    );
  }

  return (
    <div className={styles.screen}>
      <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
        <ChevronLeft size={18} aria-hidden="true" />
        Retour
      </button>
      <h1 className={styles.titre}>Mes données</h1>
      <p className={styles.intro}>
        Vos données restent sur cet appareil. Une sauvegarde vous permet de les retrouver si vous
        changez de téléphone.
      </p>

      <div className={styles.confidentiel}>
        <ShieldCheck size={20} aria-hidden="true" />
        <p className={styles.confidentielText}>
          Rien n'est envoyé ni partagé : la sauvegarde est un fichier que vous gardez vous-même.
        </p>
      </div>

      <section className={`${styles.bloc} card`} aria-labelledby="md-sauvegarder">
        <h2 id="md-sauvegarder" className={styles.blocTitre}>Enregistrer une sauvegarde</h2>
        <p className={styles.blocTexte}>Crée un fichier avec tout ce que vous avez noté dans l'application.</p>
        <button type="button" className="btn btn--primary" onClick={sauvegarder}>
          <Download size={16} aria-hidden="true" />
          Enregistrer une sauvegarde
        </button>
        {statut('sauvegarde')}
      </section>

      <section className={`${styles.bloc} card`} aria-labelledby="md-restaurer">
        <h2 id="md-restaurer" className={styles.blocTitre}>Restaurer une sauvegarde</h2>
        <p className={styles.blocTexte}>Choisissez un fichier de sauvegarde enregistré plus tôt.</p>
        <input
          ref={champFichier}
          type="file"
          accept="application/json,.json"
          className={styles.champCache}
          tabIndex={-1}
          onChange={fichierChoisi}
        />
        {enAttente ? (
          <div className={styles.confirmRow} role="group" aria-label="Confirmer la restauration">
            <span className={styles.confirmText}>
              Cette sauvegarde remplacera tout ce qui est enregistré sur cet appareil.
            </span>
            <button type="button" className="btn btn--ghost" onClick={() => setARestaurer(undefined)}>
              Annuler
            </button>
            <button type="button" className="btn btn--primary" onClick={confirmerRestauration}>
              Oui, restaurer
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn--ghost" onClick={() => champFichier.current?.click()}>
            <Upload size={16} aria-hidden="true" />
            Restaurer une sauvegarde
          </button>
        )}
        {statut('restauration')}
      </section>

      <section className={`${styles.bloc} card`} aria-labelledby="md-effacer">
        <h2 id="md-effacer" className={styles.blocTitre}>Tout effacer</h2>
        {/* à revalider (Thibault) : l'effacement vide toutes les clés de l'app (`storage.ts`,
            préfixe `etp.`), pas seulement carnet, outils et récompense comme le disait l'ancien texte.
            Mot neuf (P19/S3) : « pensées-pièges », les réponses de « Mes pensées-pièges ». */}
        <p className={styles.blocTexte}>
          Supprime de cet appareil tout ce que l'application y a gardé : objectif, carnet, outils, motivations,
          craintes, pensées-pièges, réponses aux questions, parcours, compagnon et dossiers lus.
        </p>
        {confirmeEffacement ? (
          <div className={styles.confirmRow} role="group" aria-label="Confirmer l'effacement">
            <span className={styles.confirmText}>
              Effacer tout ce que l'application a gardé sur cet appareil ? Cela ne peut pas être annulé.
            </span>
            <button type="button" className="btn btn--ghost" onClick={() => setConfirmeEffacement(false)}>
              Annuler
            </button>
            <button type="button" className={`btn ${styles.btnDanger}`} onClick={toutEffacer}>
              Oui, tout effacer
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`btn btn--ghost ${styles.effacerBtn}`}
            onClick={() => {
              setMessage(null);
              setARestaurer(undefined);
              setConfirmeEffacement(true);
            }}
          >
            <Trash2 size={16} aria-hidden="true" />
            Effacer toutes mes données
          </button>
        )}
        {statut('effacement')}
      </section>

    </div>
  );
}
