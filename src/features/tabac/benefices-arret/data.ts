/**
 * Données du module « Ce que l'arrêt répare » (plan approfondissement-tabac/S5.md).
 * Registre positif et factuel : on ne montre jamais l'organe malade, seulement ce qui
 * va mieux. Zones passées à SilhouetteCorps + chronologie des jalons de l'arrêt.
 */

import { JALONS_ARRET, type JalonArret } from '../../../content/tabac/jalons';

export type ZoneId = 'cerveau' | 'bouche' | 'coeur' | 'poumons' | 'sang' | 'peau' | 'jambes';

export interface ZoneDef {
  id: ZoneId;
  label: string;
  x: number;
  y: number;
  r: number;
  /** Libellé utilisé par IllustrationSlot (id `benef-<zone>`) et le panneau de détail. */
  illustrationLabel: string;
}

// Ancres en POURCENTAGES (0–100) de l'illustration carrée `silhouette-corps.png` — mode
// hotspot de SilhouetteCorps (bodyImage). x = position horizontale, y = verticale ; r = rayon
// d'emprise du hotspot en px (≥ 22 → cible tactile ≥ 44 px). Calées à l'œil sur la silhouette
// anatomique (repère : ancres diabète SILHOUETTE_ANCHORS).
// à revalider (Thibault) — calage visuel des 7 zones sur les organes de l'illustration.
// Ordre du tableau = ordre chronologique croissant de la 1ère échéance concernant chaque zone
// (A4 : 20 min → 8h → 24h → 48h → 2 sem.–3 mois → 5 ans), pour que la page ET le livret
// (qui itère `ZONES`, cf. livretSections.tsx) présentent les zones dans cet ordre.
export const ZONES: ZoneDef[] = [
  { id: 'coeur', label: 'Cœur', x: 47, y: 26, r: 24, illustrationLabel: 'Cœur soulagé' },
  { id: 'sang', label: 'Sang & vaisseaux', x: 33, y: 40, r: 22, illustrationLabel: 'Sang mieux oxygéné' },
  { id: 'poumons', label: 'Poumons', x: 55, y: 23, r: 22, illustrationLabel: 'Poumons qui respirent' },
  { id: 'bouche', label: 'Goût & odorat', x: 50, y: 14, r: 22, illustrationLabel: 'Goût et odorat retrouvés' },
  { id: 'peau', label: 'Peau', x: 67, y: 45, r: 22, illustrationLabel: 'Peau qui s’éclaircit' },
  { id: 'jambes', label: 'Jambes & circulation', x: 46, y: 66, r: 30, illustrationLabel: 'Jambes qui repartent' },
  { id: 'cerveau', label: 'Cerveau', x: 50, y: 6, r: 22, illustrationLabel: 'Cerveau apaisé' },
];

export const ZONES_BY_ID: Record<ZoneId, ZoneDef> = Object.fromEntries(
  ZONES.map((z) => [z.id, z]),
) as Record<ZoneId, ZoneDef>;

export interface Jalon extends JalonArret {
  zones: ZoneId[];
  /** Override par zone pour le panneau de détail (A4) : évite le doublon quand un même jalon
   *  concerne plusieurs zones dont le bénéfice diffère (ex. peau vs jambes). Si absent pour
   *  une zone, `beneficesDeZone` retombe sur `texte`. */
  textesParZone?: Partial<Record<ZoneId, string>>;
}

// Échéances et textes communs : contenu partagé `src/content/tabac/jalons.ts` (P7/S5), lu aussi
// par l'app patient. Ici, seulement ce qui est propre à la consultation, rattaché par échéance :
// les zones de la silhouette et les textes par zone.
const ZONES_PAR_ECHEANCE: Record<string, ZoneId[]> = {
  '20 minutes': ['coeur'],
  '8 heures': ['sang'],
  '24 heures': ['poumons', 'coeur'],
  '48 heures': ['bouche'],
  '72 heures': ['poumons'],
  '2 semaines à 3 mois': ['jambes', 'peau'],
  '1 à 9 mois': ['poumons'],
  '1 an': ['coeur'],
  '5 ans': ['cerveau', 'bouche'],
  '10 à 15 ans': ['poumons', 'coeur'],
};

const TEXTES_PAR_ZONE_PAR_ECHEANCE: Record<string, Partial<Record<ZoneId, string>>> = {
  // A4 — doublon Peau/Jambes : le panneau de détail de chaque zone affichait le même texte
  // (jalon partagé). Textes distincts par zone, au-delà de la phrase sourcée du jalon
  // // à revalider (Thibault) — source Tabac Info Service / OMS non trouvée pour le détail
  // par zone, à confirmer avant mise en prod. Consultation seule : l'app patient ne les lit pas.
  '2 semaines à 3 mois': {
    jambes:
      'La circulation sanguine périphérique s’améliore : la marche et l’effort prolongé deviennent plus faciles, le risque vasculaire diminue.',
    peau: 'Le teint s’éclaircit, la peau retrouve de l’éclat et la cicatrisation redevient plus rapide.',
  },
};

export const JALONS: Jalon[] = JALONS_ARRET.map((jalon) => {
  const zones = ZONES_PAR_ECHEANCE[jalon.echeance];
  if (!zones) throw new Error(`Jalon sans zone de silhouette : « ${jalon.echeance} »`);
  const textesParZone = TEXTES_PAR_ZONE_PAR_ECHEANCE[jalon.echeance];
  return textesParZone ? { ...jalon, zones, textesParZone } : { ...jalon, zones };
});

export const DERNIER_JALON_INDEX = JALONS.length - 1;

export interface BeneficeZone {
  jalonIndex: number;
  echeance: string;
  texte: string;
}

/** Dérive, pour une zone donnée, tous les bénéfices qui la concernent (ordre chronologique). */
export function beneficesDeZone(zoneId: ZoneId): BeneficeZone[] {
  return JALONS.reduce<BeneficeZone[]>((acc, jalon, index) => {
    if (jalon.zones.includes(zoneId)) {
      acc.push({
        jalonIndex: index,
        echeance: jalon.echeance,
        texte: jalon.textesParZone?.[zoneId] ?? jalon.texte,
      });
    }
    return acc;
  }, []);
}
