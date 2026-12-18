import { useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Dossier } from '../../content/tabac/dossiers';
import { SECTIONS_PROTOCOLE, type SectionId } from '../../content/tabac/modulation';
import { FORMES_DATA, type FormeId } from '../../content/tabac/substituts';
import { lireCarnet } from '../carnet/lireCarnet';
import { toutesLesFiches } from '../compagnon/fiches';
import { dossiersProposes } from '../compagnon/regles';
import { Illustration } from '../dossiers/illustrations';
import ListeDossiers from '../dossiers/ListeDossiers';
import { useDossiersLus } from '../dossiers/useDossiersLus';
import { IllustrationPatient } from '../illustrations';
import { lireMotivations } from '../motivations/motivations';
import type { ListeComprendre } from '../navigation';
import { useObjectif } from '../objectif/useObjectif';
import QuestionRepartie from '../questions/QuestionRepartie';
import { useReponses } from '../tests/useReponses';
import { LIGNE_FORME_RAPIDE } from './formeRapide';
import styles from './PatientSubstituts.module.css';

/** Titre du bloc des dossiers mis en avant, en tête du sommaire (« Forme arrêtée » §7 ; même mot que Mes outils). */
export const TITRE_POUR_VOUS = 'Pour vous';

/**
 * Le texte partagé avec la consultation renvoie à la titration (« , cf. titration) ») : côté patient,
 * ce renvoi devient un lien vers l'écran « Ajuster mon patch ». Le texte lu reste le même.
 */
const RENVOI_TITRATION = /^(.*?,\s*)(cf\. titration)(\).*)$/s;

function ItemAvecRenvoi({ texte, onOuvrirAjuster }: { texte: string; onOuvrirAjuster: () => void }): ReactNode {
  const trouve = RENVOI_TITRATION.exec(texte);
  if (!trouve) return texte;
  const [, avant, lien, apres] = trouve;
  return (
    <>
      {avant}
      <button type="button" className={styles.lien} onClick={onOuvrirAjuster}>
        {lien}
      </button>
      {apres}
    </>
  );
}

interface PatientSubstitutsProps {
  /** Liste ouverte depuis le sommaire (état porté par PatientApp, pour l'historique du navigateur). */
  liste: ListeComprendre | null;
  onOpenListe: (liste: ListeComprendre) => void;
  /** Fiche ouverte (état porté par PatientApp, pour l'historique du navigateur). */
  forme: string | null;
  onOpenForme: (forme: FormeId) => void;
  /** « Retour » d'une liste ou d'une fiche de forme : remonte d'une entrée d'historique. */
  onBack: () => void;
  /** Ouvre une section du protocole (état porté par PatientApp, pour l'historique du navigateur). */
  onOpenSection: (section: SectionId) => void;
  /** Ouvre une fiche du compagnon (état porté par PatientApp, pour l'historique du navigateur). */
  onOpenFiche: (ficheId: string) => void;
  /**
   * Ouvre un dossier (état porté par PatientApp, pour l'historique du navigateur). Absent : le
   * sommaire ne montre pas les dossiers (rendus isolés des autres écrans).
   */
  onOpenDossier?: (dossierId: string) => void;
  /**
   * Pleine envie (P18/S6) : la liste « Mes substituts » dit d'abord qu'une forme rapide conseillée par un
   * professionnel, c'est le moment de la prendre. Absent ou faux : l'écran est celui d'avant.
   */
  enEnvie?: boolean;
}

const FORME_IDS = Object.keys(FORMES_DATA) as FormeId[];

/**
 * Illustration locale, propre à l'app patient : `IllustrationSlot` (src/features/tabac/components/)
 * n'est pas importée ici pour ne jamais faire dépendre le bundle patient de l'arbre
 * `src/features/**` (contrainte dure du plan aide-patient, cf. index.md §Architecture cible).
 * Deux usages, deux images distinctes (E1) :
 * - `variant="produit"` → `public/illustrations/tabac/produit-<forme>.png` (visuel produit carré,
 *   lisible à 72 px, grille « Mes substituts »).
 * - `variant="schema"` → `public/illustrations/tabac/substitut-<forme>.png` (schéma multi-étapes,
 *   même convention que TechniqueIllustration côté consultation, écran de détail).
 * Fallback discret si l'image n'existe pas encore pour une forme.
 */
function FormeIllustration({
  forme,
  label,
  variant,
}: {
  forme: FormeId;
  label: string;
  variant: 'produit' | 'schema';
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={styles.illustrationFallback} role="img" aria-label={label}>
        <span>{label}</span>
      </div>
    );
  }

  const fichier = variant === 'produit' ? `produit-${forme}` : `substitut-${forme}`;

  return (
    <img
      src={`${import.meta.env.BASE_URL}illustrations/tabac/${fichier}.png`}
      alt={label}
      className={styles.illustration}
      onError={() => setErrored(true)}
    />
  );
}

const CHIFFRES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'];

/** Nombre en lettres (« six »), pour que les sous-titres suivent la longueur des listes. */
function enLettres(n: number): string {
  return CHIFFRES[n] ?? String(n);
}

function majuscule(texte: string): string {
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

/** Confiance et carnet : lus une fois, à l'arrivée sur le sommaire (comme la carte d'Aujourd'hui). */
function lireConfianceEtCarnet(): { confiance: number | undefined; carnet: ReturnType<typeof lireCarnet> } {
  try {
    return { confiance: lireMotivations().confiance, carnet: lireCarnet() };
  } catch {
    return { confiance: undefined, carnet: [] };
  }
}

/**
 * « Pour vous » en tête de Comprendre (L4-apprendre.md §I et « Forme arrêtée » §7, planche 6 A) :
 * les dossiers que la table des suggestions met en avant (`dossiersProposes`, mêmes entrées que la
 * carte d'Aujourd'hui), non lus, dans l'ordre de la table ; vignette, titre, chevron. Aucune phrase,
 * ni sous le titre ni sous un dossier : rien ne dit pourquoi. Rien à proposer : rien n'est rendu. Les
 * dossiers proposés restent aussi à leur place dans les tuiles, dessous (rien n'est retiré).
 */
function PourVous({ onOuvrir }: { onOuvrir: (dossierId: string) => void }) {
  const { valeurs } = useReponses();
  const { etat: objectif } = useObjectif();
  const { etat: dossiersLus } = useDossiersLus();
  const [{ confiance, carnet }] = useState(lireConfianceEtCarnet);

  let dossiers: Dossier[] = [];
  try {
    dossiers = dossiersProposes({
      valeurs,
      confiance,
      carnet,
      maintenant: new Date(),
      objectif: objectif.objectif,
      dateArret: objectif.dateArret,
      dossiersLus,
    });
  } catch {
    // Une lecture qui échouerait ne met rien en avant plutôt que de planter Comprendre.
  }
  if (dossiers.length === 0) return null;

  return (
    <section className={`${styles.pourVous} card`} aria-labelledby="comprendre-pour-vous-titre">
      <h2 id="comprendre-pour-vous-titre" className={styles.pourVousTitre}>
        {TITRE_POUR_VOUS}
      </h2>
      <ul className={styles.pourVousListe}>
        {dossiers.map((dossier) => (
          <li key={dossier.id}>
            <button type="button" className={styles.pourVousDossier} onClick={() => onOuvrir(dossier.id)}>
              <Illustration id={dossier.vignette} cadre={false} />
              <span className={styles.pourVousDossierTitre}>{dossier.titre}</span>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Retour({ onBack }: { onBack: () => void }) {
  return (
    <button type="button" className={`btn btn--ghost ${styles.back}`} onClick={onBack}>
      <ChevronLeft size={18} aria-hidden="true" />
      Retour
    </button>
  );
}

/**
 * Écran patient de Comprendre : un sommaire à trois entrées (« Mes substituts », « Bien utiliser mes
 * substituts », « Les fiches »), chacune ouvrant sa liste en sous-écran empilé ; la fiche d'une forme
 * est un détail de « Mes substituts ». Auto-portant (lisible sans soignant à côté). Contenu clinique
 * repris tel quel de `src/content/tabac/substituts.ts` ; seul l'habillage est ajouté ici.
 */
export default function PatientSubstituts({
  liste,
  onOpenListe,
  forme: formeOuverte,
  onOpenForme,
  onBack,
  onOpenSection,
  onOpenFiche,
  onOpenDossier,
  enEnvie = false,
}: PatientSubstitutsProps) {
  const selectedForme = FORME_IDS.find((f) => f === formeOuverte) ?? null;

  if (selectedForme) {
    const forme = FORMES_DATA[selectedForme];
    return (
      <div className={styles.screen}>
        <Retour onBack={onBack} />
        <h1 className={styles.titre}>{forme.label}</h1>
        <div className={styles.illustrationWrap}>
          <FormeIllustration forme={selectedForme} label={forme.label} variant="schema" />
        </div>
        <section className={`${styles.panel} ${styles.panelBonnes}`}>
          <h2 className={styles.panelTitle}>À faire</h2>
          <ul className={styles.panelList}>
            {forme.bonnesPratiques.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>
        <section className={`${styles.panel} ${styles.panelErreurs}`}>
          <h2 className={styles.panelTitle}>À éviter</h2>
          <ul className={styles.panelList}>
            {forme.erreurs.map((item, idx) => (
              <li key={idx}>
                <ItemAvecRenvoi texte={item} onOuvrirAjuster={() => onOpenSection('ajuster')} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }

  if (liste === 'substituts') {
    return (
      <div className={styles.screen}>
        <Retour onBack={onBack} />
        <h1 className={styles.titre}>Mes substituts</h1>
        {/* à revalider (Thibault) : phrase de cadrage auto-portante (patient seul, pas de soignant présent) */}
        {/* Pleine envie : la forme rapide d'abord, avant de chercher laquelle revoir (P18/S6). */}
        {enEnvie && (
          <p className={styles.formeRapide} data-substituts="forme-rapide">
            {LIGNE_FORME_RAPIDE}
          </p>
        )}
        <p className={styles.intro}>
          Choisissez le substitut qu'on a vu ensemble pour revoir comment l'utiliser.
        </p>
        <div className={styles.grid}>
          {FORME_IDS.map((forme) => (
            <button key={forme} type="button" className={styles.card} onClick={() => onOpenForme(forme)}>
              <span className={styles.cardIllustration}>
                <FormeIllustration forme={forme} label={FORMES_DATA[forme].label} variant="produit" />
              </span>
              <span className={styles.cardLabel}>{FORMES_DATA[forme].label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (liste === 'protocole') {
    return (
      <div className={styles.screen}>
        <Retour onBack={onBack} />
        <h1 className={styles.titre}>Bien utiliser mes substituts</h1>
        <ul className={styles.protocoleListe}>
          {SECTIONS_PROTOCOLE.map((section) => (
            <li key={section.id}>
              <button type="button" className={styles.sectionCard} onClick={() => onOpenSection(section.id)}>
                <span className={styles.sectionTexte}>
                  <span className={styles.sectionTitre}>{section.titre}</span>
                  <span className={styles.sectionAccroche}>{section.accroche}</span>
                </span>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (liste === 'fiches') {
    // Toutes les fiches du compagnon, pour tout le monde : ce que la carte d'Aujourd'hui met en
    // avant n'est jamais réservé.
    return (
      <div className={styles.screen}>
        <Retour onBack={onBack} />
        <h1 className={styles.titre}>Les fiches</h1>
        <ul className={styles.protocoleListe}>
          {toutesLesFiches().map((fiche) => (
            <li key={fiche.id}>
              <button type="button" className={styles.sectionCard} onClick={() => onOpenFiche(fiche.id)}>
                <span className={styles.ficheGauche}>
                  <IllustrationPatient id={fiche.illustration} vignette />
                  <span className={styles.sectionTexte}>
                    <span className={styles.sectionTitre}>{fiche.titre}</span>
                  </span>
                </span>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Sommaire : les trois contenus d'un regard. Les nombres se calculent depuis les listes.
  // à revalider (Thibault) : titres et sous-titres des trois entrées
  const entrees: { liste: ListeComprendre; titre: string; sousTitre: string }[] = [
    { liste: 'substituts', titre: 'Mes substituts', sousTitre: `${majuscule(enLettres(FORME_IDS.length))} formes, et comment utiliser chacune.` },
    { liste: 'protocole', titre: 'Bien utiliser mes substituts', sousTitre: 'Associer, observer, ajuster, dans le temps.' },
    {
      liste: 'fiches',
      titre: 'Les fiches',
      sousTitre: `${majuscule(enLettres(toutesLesFiches().length))} situations : le matin, le sommeil, après une cigarette…`,
    },
  ];
  return (
    <div className={styles.screen}>
      <h1 className={styles.titre}>Comprendre</h1>
      {/* Les dossiers mis en avant, au-dessus des trois entrées (« Forme arrêtée » §7) ; sans rappel
          d'ouverture (rendus isolés), ni bloc ni tuiles. */}
      {onOpenDossier && <PourVous onOuvrir={onOpenDossier} />}
      <ul className={styles.protocoleListe}>
        {entrees.map((entree) => (
          <li key={entree.liste}>
            <button type="button" className={styles.sectionCard} onClick={() => onOpenListe(entree.liste)}>
              <span className={styles.sectionTexte}>
                <span className={styles.sectionTitre}>{entree.titre}</span>
                <span className={styles.sectionAccroche}>{entree.sousTitre}</span>
              </span>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {/* Les dossiers, en tuiles sous les trois entrées (L4, « Forme arrêtée » §6) ; une tuile ouvre
          directement le dossier, sans écran de liste. Registre vide : rien. */}
      {onOpenDossier && <ListeDossiers onOuvrir={onOpenDossier} />}
      {/* Questions sur la dépendance, au sommaire seulement ; ne rend rien quand il n'y en a plus. */}
      <div className={styles.question}>
        <QuestionRepartie test="cds" />
      </div>
    </div>
  );
}
