import { useCallback, useEffect, useRef, useState } from 'react';
import { trouverDossier } from '../../content/tabac/dossiers';
import { OUTILS } from '../../content/tabac/outils';
import { surChangementDonnees } from '../lib/storage';
import { CRAINTES, LIGNE_FIXE_AIDE, REPONSE_CRAINTE_LIBRE, trouverCrainte, type Renvoi } from './contenu';
import {
  ajouterCrainteLibre,
  basculerCrainte,
  changerLigne,
  cleLibre,
  ecrireCraintes,
  ligneDe,
  lireCraintes,
  retirerCrainteLibre,
  type Craintes,
} from './craintes';
import { ATTRIBUT_TITRE, ChoixCraintes, CrainteOuverte, EcrireCrainte, MesCraintes } from './ecrans';

/**
 * Les écrans du module, un à la fois. `ouverte` porte la clé de la crainte : l'identifiant d'une crainte
 * de la liste, ou `cleLibre(texte)` pour une crainte écrite par la personne.
 */
export type Etape =
  | { nom: 'introduction' } // ancienne étape, relue comme `choix` (l'accueil est en tête du choix)
  | { nom: 'choix' }
  | { nom: 'liste' }
  | { nom: 'ouverte'; cle: string }
  | { nom: 'ecrire' };

interface JeDepasseMesCraintesProps {
  /** Sortie du module : « Retour », « Plus tard », « Je préfère passer », « Aucune de ces craintes ». */
  onBack: () => void;
  /** Ouvre l'outil ou le dossier d'un renvoi ; le branchement est celui de l'app (S7). */
  onOuvrirRenvoi: (renvoi: Renvoi) => void;
  /** Étape pilotée de l'extérieur ; absente, le module garde la sienne. */
  etape?: Etape;
  onEtape?: (etape: Etape) => void;
}

/** Le titre déjà écrit dans l'app pour un renvoi ; `undefined` si l'outil ou le dossier n'existe plus. */
export function titreRenvoi(renvoi: Renvoi): string | undefined {
  return renvoi.type === 'outil'
    ? OUTILS.find((o) => o.id === renvoi.id)?.titre
    : trouverDossier(renvoi.id)?.titre;
}

function etapeDepart(c: Craintes): Etape {
  return c.cochees.length + c.libres.length > 0 ? { nom: 'liste' } : { nom: 'choix' };
}

function cleEtape(e: Etape): string {
  if (e.nom === 'ouverte') return `ouverte:${e.cle}`;
  return e.nom === 'introduction' ? 'choix' : e.nom;
}

/**
 * « Je dépasse mes craintes » : le choix, sous le texte d'accueil (plusieurs craintes cochées, ou la sienne), la
 * liste de ses craintes, puis, pour chacune, ce qu'on sait, ce qui aide et une ligne facultative « ce que
 * je ferai ». Tout est gardé sur l'appareil à chaque saisie, relu à chaque changement global des données
 * (effacement, restauration). Aucun écran ne fait lister ce que le tabac apporte (R9).
 */
export default function JeDepasseMesCraintes({ onBack, onOuvrirRenvoi, etape, onEtape }: JeDepasseMesCraintesProps) {
  const [etat, setEtat] = useState<Craintes>(() => lireCraintes());
  const courant = useRef(etat);
  const [etapeInterne, setEtapeInterne] = useState<Etape>(() => etapeDepart(etat));
  const [brouillon, setBrouillon] = useState('');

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
        courant.current = lireCraintes();
        setEtat(courant.current);
      }),
    [],
  );

  /** Écrit à chaque changement, depuis l'état le plus récent (jamais un état périmé de l'écran). */
  const maj = useCallback((fn: (c: Craintes) => Craintes) => {
    courant.current = fn(courant.current);
    ecrireCraintes(courant.current);
    setEtat(courant.current);
  }, []);

  // Le titre du nouvel écran reçoit le focus (pas à l'ouverture du module).
  const premiere = useRef(true);
  const repere = cleEtape(etapeActive);
  useEffect(() => {
    if (premiere.current) {
      premiere.current = false;
      return;
    }
    document.querySelector<HTMLElement>(`[${ATTRIBUT_TITRE}]`)?.focus();
  }, [repere]);

  const choisies = [
    ...CRAINTES.filter((c) => etat.cochees.includes(c.id)).map((c) => ({
      cle: c.id,
      libelle: c.libelle,
      ligne: ligneDe(etat, c.id),
    })),
    ...etat.libres.map((texte) => ({ cle: cleLibre(texte), libelle: texte, ligne: ligneDe(etat, cleLibre(texte)) })),
  ];

  const apresEcriture: Etape = choisies.length > 0 ? { nom: 'liste' } : { nom: 'choix' };

  switch (etapeActive.nom) {
    // Le texte d'accueil est en tête du premier écran : une étape `introduction` mémorisée s'y rouvre.
    case 'introduction':
    case 'choix':
      return (
        <ChoixCraintes
          craintes={CRAINTES.map((c) => ({ id: c.id, libelle: c.libelle, cochee: etat.cochees.includes(c.id) }))}
          peutContinuer={choisies.length > 0}
          onRetour={() => (choisies.length > 0 ? aller({ nom: 'liste' }) : onBack())}
          onBasculer={(id) => maj((c) => basculerCrainte(c, id))}
          onEcrire={() => aller({ nom: 'ecrire' })}
          onContinuer={() => aller({ nom: 'liste' })}
          onSortir={onBack}
        />
      );

    case 'liste':
      return (
        <MesCraintes
          craintes={choisies}
          onRetour={onBack}
          onOuvrir={(cle) => aller({ nom: 'ouverte', cle })}
          onEcrire={() => aller({ nom: 'ecrire' })}
          onChoisirAutres={() => aller({ nom: 'choix' })}
        />
      );

    case 'ecrire':
      return (
        <EcrireCrainte
          valeur={brouillon}
          onChange={setBrouillon}
          onGarder={() => {
            if (brouillon.trim() === '') return;
            maj((c) => ajouterCrainteLibre(c, brouillon));
            setBrouillon('');
            aller({ nom: 'liste' });
          }}
          onAnnuler={() => {
            setBrouillon('');
            aller(apresEcriture);
          }}
          onRetour={() => {
            setBrouillon('');
            aller(apresEcriture);
          }}
        />
      );

    case 'ouverte': {
      const cle = etapeActive.cle;
      const crainte = trouverCrainte(cle);
      const texteLibre = etat.libres.find((t) => cleLibre(t) === cle);
      // Une clé qui ne désigne plus rien (donnée restaurée entre-temps) : retour à la liste, sans erreur.
      if (!crainte && texteLibre === undefined) {
        return (
          <MesCraintes
            craintes={choisies}
            onRetour={onBack}
            onOuvrir={(c) => aller({ nom: 'ouverte', cle: c })}
            onEcrire={() => aller({ nom: 'ecrire' })}
            onChoisirAutres={() => aller({ nom: 'choix' })}
          />
        );
      }
      const renvoi = crainte?.renvoi;
      const titre = renvoi ? titreRenvoi(renvoi) : undefined;
      const versListe = () => aller({ nom: 'liste' });
      return (
        <CrainteOuverte
          libelle={crainte ? crainte.libelle : (texteLibre as string)}
          sait={crainte ? crainte.sait : REPONSE_CRAINTE_LIBRE.sait}
          aide={crainte ? crainte.aide : REPONSE_CRAINTE_LIBRE.aide}
          renvoiTitre={titre}
          onRenvoi={renvoi && titre !== undefined ? () => onOuvrirRenvoi(renvoi) : undefined}
          quandEnParler={crainte?.quandEnParler}
          invite={crainte ? crainte.invite : REPONSE_CRAINTE_LIBRE.invite}
          ligne={ligneDe(etat, cle)}
          onLigne={(texte) => maj((c) => changerLigne(c, cle, texte))}
          ligneFixe={crainte ? LIGNE_FIXE_AIDE : undefined}
          onRetirer={
            texteLibre !== undefined
              ? () => {
                  maj((c) => retirerCrainteLibre(c, texteLibre));
                  versListe();
                }
              : undefined
          }
          onRetour={versListe}
          onGarder={versListe}
          onRevenir={versListe}
        />
      );
    }
  }
}
