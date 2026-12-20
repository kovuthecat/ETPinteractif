import { useCallback, useEffect, useRef, useState } from 'react';
import { OUTILS } from '../../content/tabac/outils';
import { surChangementDonnees } from '../lib/storage';
import type { Objectif } from '../objectif/objectif';
import { GROUPES, reponsesProposees } from './contenu';
import { ATTRIBUT_TITRE, Choisir, Lecture, Recapitulatif, Repondre } from './ecrans';
import {
  aPreparer,
  ajouterPenseeLibre,
  basculerPensee,
  cartes,
  changerReponse,
  choisies,
  ecrirePensees,
  lirePensees,
  reponseDe,
  retirerPenseeLibre,
  type Pensees,
} from './pensees';
import { INTRODUCTION, INTRODUCTION_REFLEXION } from './textes';

/**
 * Les écrans de l'outil, un à la fois :
 * - `choisir` : l'introduction, la liste des pensées, le champ « avec mes mots » ;
 * - `repondre` : une pensée par écran ; `rang` est son rang parmi les pensées choisies (1 = la première) ;
 * - `preparer` : les pensées « à préparer », ouvertes depuis le repère du récapitulatif ; `cles` est leur liste
 *   figée au toucher (un « Garder » à vide ne fait pas boucler sur la même pensée), `rang` la place dans cette liste ;
 * - `recap` : une carte par pensée qui a une réponse.
 */
export type Etape =
  | { nom: 'choisir' }
  | { nom: 'repondre'; rang: number }
  | { nom: 'preparer'; cles: readonly string[]; rang: number }
  | { nom: 'recap' };

/**
 * Où ramène « ‹ » depuis une étape ; `null` = on sort de l'outil. Pure : S2 la lit pour que « ‹ » ramène à
 * l'écran précédent au lieu de fermer l'outil (répondre 2 → répondre 1 → choisir → sortir).
 */
export function etapePrecedente(etape: Etape): Etape | null {
  if (etape.nom === 'repondre') {
    return etape.rang > 1 ? { nom: 'repondre', rang: etape.rang - 1 } : { nom: 'choisir' };
  }
  if (etape.nom === 'preparer') {
    return etape.rang > 1 ? { nom: 'preparer', cles: etape.cles, rang: etape.rang - 1 } : { nom: 'recap' };
  }
  return null;
}

/** Première étape à l'ouverture : les cartes, si des réponses sont déjà gardées ; sinon le choix. */
export function etapeDepart(p: Pensees): Etape {
  return cartes(p).length > 0 ? { nom: 'recap' } : { nom: 'choisir' };
}

function cleEtape(e: Etape): string {
  return e.nom === 'repondre' || e.nom === 'preparer' ? `${e.nom}:${e.rang}` : e.nom;
}

interface MesPenseesPiegesProps {
  /** `complet` : l'outil, dans Outils ; `lecture` : « Mes réponses », les cartes seules, en pleine envie. */
  mode?: 'complet' | 'lecture';
  /** L'objectif déclaré : change l'introduction (« Je n'y suis pas encore ») et propose une réponse en plus (« Je diminue »). */
  objectif?: Objectif | null;
  /** Ouvre un outil de l'app (réponses « respirer » et « récompense ») ; le branchement est celui de l'app (S2). */
  onOuvrirOutil: (idOutil: string) => void;
  /** Sortie de l'outil. Si elle est donnée, chaque écran montre un « ‹ Retour » ; sinon c'est la barre du cadre. */
  onBack?: () => void;
  /** Étape pilotée de l'extérieur ; absente, l'outil garde la sienne. */
  etape?: Etape;
  onEtape?: (etape: Etape) => void;
}

/**
 * « Mes pensées-pièges » : à froid, la personne coche des pensées qu'elle reconnaît (ou écrit la sienne),
 * choisit ou écrit une réponse à chacune, et garde un récapitulatif. Défusion, jamais contestation. Tout est
 * gardé sur l'appareil à chaque saisie, relu à chaque changement global des données (effacement,
 * restauration). En mode `lecture`, seules les cartes se lisent.
 */
export default function MesPenseesPieges({
  mode = 'complet',
  objectif = null,
  onOuvrirOutil,
  onBack,
  etape,
  onEtape,
}: MesPenseesPiegesProps) {
  const [etat, setEtat] = useState<Pensees>(() => lirePensees());
  const courant = useRef(etat);
  const [etapeInterne, setEtapeInterne] = useState<Etape>(() => etapeDepart(etat));
  const [brouillon, setBrouillon] = useState('');
  const [ecritureOuverte, setEcritureOuverte] = useState(false);

  const etapeActive = etape ?? etapeInterne;
  const aller = useCallback(
    (suivante: Etape) => {
      if (onEtape) onEtape(suivante);
      else setEtapeInterne(suivante);
    },
    [onEtape],
  );

  useEffect(
    () =>
      surChangementDonnees(() => {
        courant.current = lirePensees();
        setEtat(courant.current);
      }),
    [],
  );

  /** Écrit à chaque changement, depuis l'état le plus récent (jamais un état périmé de l'écran). */
  const maj = useCallback((fn: (p: Pensees) => Pensees) => {
    courant.current = fn(courant.current);
    ecrirePensees(courant.current);
    setEtat(courant.current);
  }, []);

  // Le titre du nouvel écran reçoit le focus (pas à l'ouverture de l'outil).
  const premiere = useRef(true);
  const repere = cleEtape(etapeActive);
  useEffect(() => {
    if (premiere.current) {
      premiere.current = false;
      return;
    }
    document.querySelector<HTMLElement>(`[${ATTRIBUT_TITRE}]`)?.focus();
  }, [repere]);

  const lesCartes = cartes(etat);
  const mesPensees = choisies(etat);

  if (mode === 'lecture') return <Lecture cartes={lesCartes} onRetour={onBack} />;

  /** « ‹ Retour » de l'écran : l'écran précédent, ou la sortie de l'outil. */
  const retour = onBack
    ? () => {
        const precedente = etapePrecedente(etapeActive);
        if (precedente) aller(precedente);
        else onBack();
      }
    : undefined;

  const choisir = (
    <Choisir
      introduction={objectif === 'reflexion' ? INTRODUCTION_REFLEXION : INTRODUCTION}
      groupes={GROUPES.map((g) => ({
        id: g.id,
        titre: g.titre,
        pensees: g.pensees.map((p) => ({ id: p.id, texte: p.texte, cochee: etat.cochees.includes(p.id) })),
      }))}
      libres={etat.libres}
      ecritureOuverte={ecritureOuverte}
      brouillon={brouillon}
      peutContinuer={mesPensees.length > 0}
      onRetour={retour}
      onBasculer={(id) => maj((p) => basculerPensee(p, id))}
      onRetirerLibre={(texte) => maj((p) => retirerPenseeLibre(p, texte))}
      onOuvrirEcriture={() => setEcritureOuverte(true)}
      onBrouillon={setBrouillon}
      onAjouterLibre={() => {
        if (brouillon.trim() === '') return;
        maj((p) => ajouterPenseeLibre(p, brouillon));
        setBrouillon('');
        setEcritureOuverte(false);
      }}
      onContinuer={() => aller({ nom: 'repondre', rang: 1 })}
    />
  );

  const aPreparerMaintenant = aPreparer(etat);
  const recap = (
    <Recapitulatif
      cartes={lesCartes}
      nbAPreparer={aPreparerMaintenant.length}
      onPreparer={() => aller({ nom: 'preparer', cles: aPreparerMaintenant.map((p) => p.cle), rang: 1 })}
      onRetour={retour}
      onModifier={() => aller({ nom: 'choisir' })}
      onAjouter={() => aller({ nom: 'choisir' })}
    />
  );

  if (etapeActive.nom === 'recap') return recap;

  /** L'écran de réponse d'une pensée : le même pour le parcours « Suivant » et pour le repère « à préparer ». */
  const ecranReponse = (pensee: (typeof mesPensees)[number], rang: number, total: number, onGarder: () => void) => {
    const propositions = pensee.libre
      ? []
      : reponsesProposees(pensee.cle, objectif).map((r) => {
          const titre = r.renvoi ? OUTILS.find((o) => o.id === r.renvoi)?.titre : undefined;
          return { texte: r.texte, renvoi: r.renvoi && titre !== undefined ? { id: r.renvoi, titre } : undefined };
        });
    return (
      <Repondre
        rang={rang}
        total={total}
        pensee={pensee.texte}
        propositions={propositions}
        reponse={reponseDe(etat, pensee.cle)}
        onReponse={(texte) => maj((p) => changerReponse(p, pensee.cle, texte))}
        onRenvoi={onOuvrirOutil}
        onGarder={onGarder}
        onRetour={retour}
      />
    );
  };

  if (etapeActive.nom === 'repondre') {
    const rang = etapeActive.rang;
    const pensee = mesPensees[rang - 1];
    // Un rang qui ne désigne plus rien (donnée restaurée entre-temps) : on retombe sur les cartes, ou sur le choix.
    if (!pensee) {
      return mesPensees.length === 0 ? choisir : recap;
    }
    return ecranReponse(pensee, rang, mesPensees.length, () =>
      aller(rang < mesPensees.length ? { nom: 'repondre', rang: rang + 1 } : { nom: 'recap' }),
    );
  }

  if (etapeActive.nom === 'preparer') {
    const { cles } = etapeActive;
    // Une pensée retirée depuis le toucher (donnée restaurée entre-temps) : on passe à la suivante, ou aux cartes.
    let rang = Math.max(1, etapeActive.rang);
    while (rang <= cles.length && !mesPensees.some((p) => p.cle === cles[rang - 1])) rang++;
    const pensee = mesPensees.find((p) => p.cle === cles[rang - 1]);
    if (!pensee) return recap;
    const rangVu = rang;
    return ecranReponse(pensee, rangVu, cles.length, () =>
      aller(rangVu < cles.length ? { nom: 'preparer', cles, rang: rangVu + 1 } : { nom: 'recap' }),
    );
  }

  return choisir;
}
