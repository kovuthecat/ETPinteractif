import { useState } from 'react';
import { ChevronDown, ChevronRight, DatabaseBackup, UserRound } from 'lucide-react';
import PatientCarnet from '../carnet/PatientCarnet';
import { A_PROPOS, NUMEROS_A_PROPOS, TITRE_A_PROPOS } from '../compagnon/aPropos';
import Defis from '../defis/Defis';
import { ImageCompagnon } from '../monCompagnon/ChoixCompagnon';
import { CHANGER_DE_COMPAGNON, CHOISIR_MON_COMPAGNON } from '../monCompagnon/EcranCompagnon';
import { useVueCompagnon } from '../monCompagnon/useCompagnon';
import type { CibleComprendre } from '../navigation';
import { enregistrerPrix, type Objectif, type SaisiePrix } from '../objectif/objectif';
import RepereArrete from '../objectif/RepereArrete';
import RepereDiminue from '../objectif/RepereDiminue';
import ReperePrepare from '../objectif/ReperePrepare';
import { CHANGER_D_OBJECTIF, CHOISIR_MON_OBJECTIF, ECRITURE_IMPOSSIBLE } from '../objectif/textes';
import { useObjectif } from '../objectif/useObjectif';
import CarteNiveau from '../progression/CarteNiveau';
import ChoixReperes from '../progression/ChoixReperes';
import { reglerAffichagePoints } from '../progression/gestes';
import MesRemarques from '../progression/MesRemarques';
import { CarteEnvies } from '../progression/MesVictoires';
import { progression } from '../progression/points';
import { useProgression } from '../progression/useProgression';
import styles from './MonParcours.module.css';

interface MonParcoursProps {
  /** Ouvre l'écran « Mes données » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirDonnees: () => void;
  /** Ouvre l'écran « Mon profil » (sous-écran de Mon parcours, géré par PatientApp). */
  onOuvrirProfil: () => void;
  /** Ouvre l'écran « Mon objectif », avec un objectif ouvert d'emblée si `vers` est donné. */
  onOuvrirMonObjectif: (vers?: Objectif) => void;
  /** Ouvre un outil de Mes outils (posé pour les blocs de S9 ; empile l'écran). */
  onOuvrirOutil: (outilId: string) => void;
  /** Ouvre un écran de Comprendre : liste, forme, section ou fiche (posé pour les blocs de S9). */
  onOuvrirComprendre: (cible: CibleComprendre) => void;
  /** Ouvre l'écran « Mes victoires » (sous-écran de Mon parcours, P7/S14) ; absent : pas d'entrée. */
  onOuvrirVictoires?: () => void;
  /** Ouvre l'écran « Choisir mon compagnon » / « Changer de compagnon » (P10/S3) ; absent : pas de ligne. */
  onOuvrirCompagnon?: () => void;
}

/**
 * Espace Mon parcours : le lien vers « Mon objectif », le repère de l'objectif déclaré (P7/S9),
 * au-dessus de la tendance du carnet, puis les défis (un à la fois, P7/S12), le niveau et le
 * compteur d'envies traversées avec l'entrée vers « Mes victoires » (P7/S14), le choix des repères
 * de l'accueil (P7/S15), le carnet de suivi,
 * l'accès à « Mon profil » et à « Mes données », puis, en bas, « Ce que j'ai remarqué » (les phrases
 * gardées en fin d'envie) et « À propos » : ce que l'app est et ne démontre pas, et les numéros
 * d'aide, replié par défaut (texte : `aPropos.ts`). Sans objectif : aucun repère ni défi.
 * Le carnet ouvre la fiche sur l'écart (`onOuvrirComprendre`) après une cigarette notée par qui a
 * arrêté ; une cigarette notée ne change ni les points, ni le niveau, ni le compteur.
 */
export default function MonParcours({
  onOuvrirDonnees,
  onOuvrirProfil,
  onOuvrirMonObjectif,
  onOuvrirOutil,
  onOuvrirComprendre,
  onOuvrirVictoires,
  onOuvrirCompagnon,
}: MonParcoursProps) {
  const { etat, jour, ecritureImpossible, modifier } = useObjectif();
  const { etat: gestes, contexte, modifier: modifierGestes } = useProgression();
  const { etat: memoire, vue } = useVueCompagnon();
  const [aEcrit, setAEcrit] = useState(false);
  /** Toute écriture depuis un repère passe par ici : la ligne « pas enregistré » ne suit qu'un geste. */
  const ecrire = (transformation: Parameters<typeof modifier>[0]) => {
    modifier(transformation);
    setAEcrit(true);
  };
  const enregistrerChiffres = (saisie: SaisiePrix) => ecrire((e) => enregistrerPrix(e, saisie));

  return (
    <>
      <PatientCarnet
        onOuvrirFiche={(ficheId) => onOuvrirComprendre({ fiche: ficheId })}
        entete={
          <>
            <div className={styles.acces}>
              <button type="button" className="btn btn--ghost" onClick={onOuvrirProfil}>
                <UserRound size={16} aria-hidden="true" />
                Mon profil
              </button>
              <button type="button" className="btn btn--ghost" onClick={onOuvrirDonnees}>
                <DatabaseBackup size={16} aria-hidden="true" />
                Mes données
              </button>
            </div>
            {/* Lien discret, au-dessus du carnet (L3 §B point 5). */}
            <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={() => onOuvrirMonObjectif()}>
              {etat.objectif === null ? CHOISIR_MON_OBJECTIF : CHANGER_D_OBJECTIF}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
            {/* Le repère de l'objectif, au-dessus de la tendance du carnet (une seule branche montée). */}
            {etat.objectif === 'arrete' && (
              <RepereArrete etat={etat} jour={jour} onEnregistrerPrix={enregistrerChiffres} />
            )}
            {etat.objectif === 'diminue' && (
              <RepereDiminue etat={etat} jour={jour} modifier={ecrire} onOuvrirComprendre={onOuvrirComprendre} />
            )}
            {etat.objectif === 'prepare' && <ReperePrepare etat={etat} jour={jour} modifier={ecrire} />}
            {/* Un défi à la fois, sous le repère (P7/S12) ; sans objectif, aucun défi. */}
            {etat.objectif !== null && (
              <Defis
                key={etat.objectif}
                objectif={etat.objectif}
                onOuvrirOutil={onOuvrirOutil}
                onOuvrirComprendre={onOuvrirComprendre}
                onOuvrirMonObjectif={onOuvrirMonObjectif}
                datePrevue={etat.datePrevue}
              />
            )}
            {/* Niveau et envies traversées : avec ou sans objectif (les gestes valent pour tous). Le
                compagnon s'y tient, avec sa ligne de choix ou de changement, chiffres masqués compris. */}
            <CarteNiveau
              progression={progression(gestes, contexte.journeesSansTabac)}
              afficher={gestes.afficherPoints}
              onReglage={(afficher) => modifierGestes((e) => reglerAffichagePoints(e, afficher))}
              compagnon={
                memoire.choisi !== null && (
                  <ImageCompagnon id={memoire.choisi} choisis={memoire.details[memoire.choisi] ?? []} stade={vue.stade} animer />
                )
              }
              ligneCompagnon={
                onOuvrirCompagnon && (
                  <button type="button" className={`btn btn--tertiary ${styles.lienObjectif}`} onClick={onOuvrirCompagnon}>
                    {memoire.choisi === null ? CHOISIR_MON_COMPAGNON : CHANGER_DE_COMPAGNON}
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                )
              }
            />
            <CarteEnvies onOuvrirVictoires={onOuvrirVictoires} />
            {/* Les repères de l'accueil, à épingler (P7/S15) ; sans objectif, rien. */}
            <ChoixReperes objectif={etat} jour={jour} />
            {aEcrit && ecritureImpossible && (
              <p className={styles.ecritureImpossible} role="status">
                {ECRITURE_IMPOSSIBLE}
              </p>
            )}
          </>
        }
      />
      <div className={styles.apropos}>
        {/* Les phrases « Ce que j'ai remarqué », sous le carnet ; rien tant qu'il n'y en a aucune. */}
        <MesRemarques />
        <details className={styles.aproposBloc}>
          <summary className={styles.aproposTitre}>
            <span>{TITRE_A_PROPOS}</span>
            <ChevronDown size={20} aria-hidden="true" className={styles.aproposChevron} />
          </summary>
          <div className={styles.aproposCorps}>
            {A_PROPOS.map((phrase) => (
              <p key={phrase} className={styles.aproposPhrase}>
                {phrase}
              </p>
            ))}
            {/* Les numéros d'aide, en permanence (réponse G1 n° 7) : chacun s'appelle d'un appui. */}
            {NUMEROS_A_PROPOS.map((ligne, i) => (
              <p key={i} className={styles.aproposPhrase}>
                {ligne.map((segment, j) =>
                  typeof segment === 'string' ? (
                    segment
                  ) : (
                    <a key={j} className={styles.numero} href={segment.tel}>
                      {segment.affichage}
                    </a>
                  ),
                )}
              </p>
            ))}
          </div>
        </details>
      </div>
    </>
  );
}
