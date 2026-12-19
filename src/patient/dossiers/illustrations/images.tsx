import type { IdIllustration } from '../../../content/tabac/dossiers';
import ImagePatient from '../../images/ImagePatient';
import styles from './images.module.css';
import type { DessinDossier } from './index';

/**
 * Les images validées des dossiers (plan P20, S4 ; décision
 * docs/decisions/2026-12-19-app-patient-integration-illustrations.md, famille « Dossiers »).
 * 26 fichiers servent 32 identifiants : six écrans empruntent l'image d'un autre identifiant.
 *
 * Le texte de remplacement reprend mot pour mot l'`aria-label` du dessin que l'image remplace.
 * Seules exceptions, les six identifiants servis par l'image d'un autre (`alt-m4`, `alt-m5`,
 * `alt-m7`, `fpr-f0`, `pdp-p8`, `reb-d3`) : le dessin décrivait un objet que cette image ne montre
 * pas (une vague, une porte, une ordonnance…), le texte décrit donc l'image, sans rien ajouter que
 * le texte de l'écran ne dise.
 *
 * `numero` : le seul chiffre des dessins, « 39 89 », se superpose en HTML sur l'écran vierge du
 * téléphone (`fpr-f7` : la même image sert `pdp-p8` et `alt-m7`).
 */
export interface ImageDossier {
  /** Nom du fichier dans `public/patient/illustrations/dossiers/`, sans extension. */
  fichier: string;
  alt: string;
  /** Hauteur du fichier quand elle n'est pas celle de la famille (768 × 512) : `reb-d4` mesure 768 × 257. */
  hauteur?: number;
  /** Texte posé par-dessus l'image, sur l'écran du téléphone. */
  numero?: string;
}

export const IMAGES_DOSSIERS: Readonly<Record<IdIllustration, ImageDossier>> = {
  'psd-a1': { fichier: 'psd-a1', alt: "Un nœud serré se desserre lentement, boucle après boucle, sans jamais se rompre." },
  'psd-a3': { fichier: 'psd-a3', alt: "L'aiguille d'une jauge de nicotine descend ; autour d'une silhouette s'allument un à un de petits signes : un éclair, un nuage, une lune barrée, une assiette ; en dernier, une bulle de conseil marquée d'une croix de pharmacie apparaît." },
  'psd-a7': { fichier: 'psd-a7', alt: "Un chemin en montée ; deux rampes apparaissent le long du chemin, et la silhouette avance d'un pas plus sûr." },
  'nef-b1': { fichier: 'nef-b1', alt: "Une cigarette se dédouble : une petite clé, la nicotine, file vers le cerveau ; un nuage gris, la fumée, descend vers les poumons et le cœur, et les voile de gris." },
  'nef-b3': { fichier: 'nef-b3', alt: "Un cœur bat un peu plus vite à l'arrivée d'une clé de nicotine ; puis une boîte de patchs et de gommes se ferme et monte sur une étagère haute, hors de portée d'un enfant qui lève le bras." },
  'nef-b4': { fichier: 'nef-b4', alt: "Des clés arrivent par salves sur une rangée de serrures ; au fil des salves, une nouvelle serrure apparaît au bout de la rangée." },
  'nef-b8': { fichier: 'nef-b8', alt: "Un escalier qui descend marche par marche ; une silhouette le descend à son rythme, une main posée sur la rampe." },
  'reb-d1': { fichier: 'reb-d1', alt: "Une silhouette : son cœur, ses vaisseaux et ses poumons se voilent de gris l'un après l'autre ; puis la couleur revient doucement, organe par organe." },
  'reb-d3': { fichier: 'reb-d1', alt: "Une silhouette, les yeux fermés : on devine en transparence son cœur et ses poumons, aux couleurs douces." },
  'reb-d4': { fichier: 'reb-d4', hauteur: 257, alt: "Trois images : une respiration qui s'élargit ; une pièce qui tombe dans une tirelire ; une pièce de maison où l'air s'éclaircit." },
  'fpr-f0': { fichier: 'nef-b8', alt: "Un escalier qui descend marche par marche ; une silhouette le descend à son rythme, une main posée sur la rampe." },
  'fpr-f3': { fichier: 'fpr-f3', alt: "Une silhouette monte un escalier, rate une marche, se rattrape aussitôt et continue de monter." },
  'fpr-f4': { fichier: 'fpr-f4', alt: "Un patch, collé de biais sur un bras, reste en place pendant qu'une petite flamme d'envie se calme ; une bulle de dialogue s'ouvre vers une croix de pharmacie." },
  'fpr-f5': { fichier: 'fpr-f5', alt: "Une loupe passe sur une petite scène : une tasse, deux amis, une horloge qui indique une heure tardive ; puis une carte se pose à côté, deux lignes reliées par une flèche : si, alors." },
  'fpr-f7': { fichier: 'fpr-f7', alt: "Un téléphone dont l'écran affiche 39 89 ; une main ouverte sort de l'écran et se tend vers vous.", numero: '39 89' },
  'pdp-p0': { fichier: 'pdp-p0', alt: "Un chemin mène au loin vers une porte, près de laquelle sont posées une assiette et une chaussure de marche ; une silhouette avance sur le chemin et s'arrête à mi-route." },
  'pdp-p3': { fichier: 'pdp-p3', alt: "Une main ouverte se tend vers un bol de grignotage posé sur une table ; le bol s'efface et laisse la place à un verre d'eau." },
  'pdp-p4': { fichier: 'pdp-p4', alt: "Un patch se pose de biais sur un bras ; au-dessus, une bulle qui montre une assiette et une fourchette, la faim, rapetisse sans disparaître." },
  'pdp-p6': { fichier: 'pdp-p6', alt: "Une silhouette marche d'un pas régulier sur un chemin ; sur son passage, de petites flammes d'envie s'éteignent une à une." },
  'pdp-p7': { fichier: 'pdp-p7', alt: "Un cœur bat d'un rythme calme ; à côté, un petit poids se pose sur un plateau, et le cœur garde son rythme." },
  'pdp-p8': { fichier: 'fpr-f7', alt: "Un téléphone dont l'écran affiche 39 89 ; une main ouverte sort de l'écran et se tend vers vous.", numero: '39 89' },
  'vap-v1': { fichier: 'vap-v1', alt: "Deux personnes debout. L'une tient une cigarette grise, et devant elle une vapoteuse s'allume ; devant l'autre, rien ne s'allume." },
  'vap-v3': { fichier: 'vap-v3', alt: "Deux chemins montent côte à côte : l'un est balisé de patchs, l'autre de vapoteuses. Sur chacun, une personne en accompagne une autre, la main tendue." },
  'vap-v4': { fichier: 'vap-v4', alt: "Une cigarette grise et une vapoteuse côte à côte ; la cigarette rapetisse peu à peu jusqu'à s'éteindre, et seule la volute claire de la vapoteuse reste." },
  'vap-v6': { fichier: 'vap-v6', alt: "Une grande personne lève un flacon jusqu'à une étagère haute d'un placard, hors de portée d'un enfant qui regarde en l'air ; la porte du placard se ferme et un cadenas se pose dessus." },
  'vap-v7': { fichier: 'vap-v7', alt: "Un escalier qui descend marche par marche ; une silhouette le descend à son rythme, une main posée sur la rampe, vers une vapoteuse posée sur la dernière marche." },
  'alt-m1': { fichier: 'alt-m1', alt: "Une loupe passe lentement sur une rangée de trois petits objets : une aiguille fine, une goutte, une spirale. Sous chacun, un point d'interrogation clignote doucement." },
  'alt-m3': { fichier: 'alt-m3', alt: "Une oreille stylisée, avec de petits points sur son bord qui s'allument puis s'éteignent l'un après l'autre ; un fin rayon la traverse puis s'efface." },
  'alt-m4': { fichier: 'vap-v6', alt: "Une grande personne range un petit flacon sur une étagère haute d'un placard, hors de portée d'un enfant qui regarde en l'air ; un cadenas ferme la porte." },
  'alt-m5': { fichier: 'psd-a7', alt: "Un chemin en montée, avec deux rampes le long du chemin ; une silhouette, une main posée sur la rampe, regarde le chemin qui monte." },
  'alt-m6': { fichier: 'alt-m6', alt: "Deux chemins se rejoignent en un seul, sur lequel une personne avance ; à droite, une étiquette vierge se décroche d'un panneau et tombe." },
  'alt-m7': { fichier: 'fpr-f7', alt: "Un téléphone dont l'écran affiche 39 89 ; une main ouverte sort de l'écran et se tend vers vous.", numero: '39 89' },
};

function dessinImage({ fichier, alt, hauteur, numero }: ImageDossier): DessinDossier {
  return function DessinImage() {
    return (
      <div className={styles.image}>
        <ImagePatient famille="dossiers" nom={fichier} alt={alt} hauteur={hauteur} className={styles.photo} />
        {numero !== undefined && (
          // L'`alt` dit déjà « 39 89 » : le texte posé par-dessus n'est lu qu'à l'œil.
          <span className={styles.numero} aria-hidden="true">
            {numero}
          </span>
        )}
      </div>
    );
  };
}

/** Identifiant → dessin fait d'une image ; fusionné en dernier dans `ILLUSTRATIONS` (`index.tsx`). */
export const ILLUSTRATIONS_IMAGES: Readonly<Record<IdIllustration, DessinDossier>> = Object.fromEntries(
  Object.entries(IMAGES_DOSSIERS).map(([id, image]) => [id, dessinImage(image)]),
);
