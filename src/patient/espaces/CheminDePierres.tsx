import type { CSSProperties, ReactNode } from 'react';

/**
 * Le bandeau « chemin de pierres » (P16/S1 ; maquette `design/maquettes/bandeau-accueil.html`,
 * piste A, choisie le 2026-12-15) : trois pierres qui montent vers la droite, la pousse de l'icône
 * de l'app sur la dernière, deux petits cailloux au-delà — sur le papier nu, image fixe, décorative
 * (`aria-hidden`). Les formes viennent de l'icône (`public/patient/icons/icone.svg` : galet à deux
 * tons, tige et deux feuilles) ; les couleurs, des jetons (`--color-text` très atténué pour les
 * pierres, `--color-surface` pour leur reflet, `--color-confort` pour la pousse) : le mode sombre les
 * suivra.
 *
 * Ouvre Aujourd'hui (le nom de l'app, la date en sous-titre) ; P16/S4 le reprend en tête de Mon
 * parcours (`enfants` : la roue des réglages, posée en haut à droite).
 */
interface CheminDePierresProps {
  /** Le titre de l'écran (`h1`). */
  titre: string;
  /** Au-dessus du titre, en petites capitales (la date du jour sur Aujourd'hui). */
  sousTitre?: string;
  /** Posé en haut à droite, au-dessus du dessin (la roue de Mon parcours). */
  enfants?: ReactNode;
  /** Le compagnon, tout en haut à gauche, à l'entrée du chemin ; le texte se décale pour lui laisser la place. */
  compagnon?: ReactNode;
}

/**
 * Un galet à la forme de ceux de l'icône, centré en (`cx`, `cy`), de demi-largeur `rx` et de
 * demi-hauteur `ry` : le contour entier, puis le reflet du dessus (le même haut, un bas relevé).
 * Coordonnées de l'icône ramenées à un galet unité (largeur 2, hauteur 2).
 */
function galet(cx: number, cy: number, rx: number, ry: number): { corps: string; reflet: string } {
  const p = (x: number, y: number) => `${+(cx + x * rx).toFixed(2)} ${+(cy + y * ry).toFixed(2)}`;
  const haut = `M${p(-1, 0.136)}C${p(-1, -0.49)} ${p(-0.573, -1)} ${p(-0.047, -1)}C${p(0.531, -1)} ${p(1, -0.49)} ${p(1, 0.136)}`;
  return {
    corps: `${haut}C${p(1, 0.614)} ${p(0.559, 1)} ${p(-0.019, 1)}C${p(-0.545, 1)} ${p(-1, 0.614)} ${p(-1, 0.136)}Z`,
    reflet: `${haut}C${p(1, 0.302)} ${p(0.559, 0.439)} ${p(-0.019, 0.439)}C${p(-0.545, 0.439)} ${p(-1, 0.302)} ${p(-1, 0.136)}Z`,
  };
}

/** Les trois pierres, de la plus proche (en bas, la plus grosse) à la plus lointaine. */
const PIERRES = [galet(220, 100, 34, 11.5), galet(270, 79, 27, 9), galet(312, 60, 21, 7.5)];

/** Largeur réservée au compagnon (64 px de dessin + 8 px de souffle). */
const DECALAGE_COMPAGNON = 72;

const STYLES: Record<'bandeau' | 'dessin' | 'texte' | 'titre' | 'enfants' | 'compagnon', CSSProperties> = {
  compagnon: { position: 'absolute', top: 0, left: 0 },
  bandeau: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: 8,
    minHeight: 112,
  },
  dessin: { position: 'absolute', inset: 0, width: '100%', height: '100%' },
  texte: { position: 'relative' },
  titre: { position: 'relative', margin: 0, fontSize: 30, fontWeight: 600, lineHeight: 1.15 },
  enfants: { position: 'absolute', top: 0, right: 0 },
};

export default function CheminDePierres({ titre, sousTitre, enfants, compagnon }: CheminDePierresProps) {
  const decale: CSSProperties | undefined = compagnon ? { paddingLeft: DECALAGE_COMPAGNON } : undefined;
  return (
    <div style={STYLES.bandeau}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 360 120"
        preserveAspectRatio="xMaxYMax meet"
        style={STYLES.dessin}
      >
        {PIERRES.map(({ corps, reflet }, i) => (
          <g key={i}>
            <path d={corps} style={{ fill: 'var(--color-text)', fillOpacity: i === 1 ? 0.13 : 0.18 }} />
            <path d={reflet} style={{ fill: 'var(--color-surface)', fillOpacity: 0.45 }} />
          </g>
        ))}
        <circle cx={338} cy={45} r={3} style={{ fill: 'var(--color-text)', fillOpacity: 0.13 }} />
        <circle cx={350} cy={37} r={2.2} style={{ fill: 'var(--color-text)', fillOpacity: 0.13 }} />
        {/* La pousse de l'icône, posée sur la dernière pierre (tige, feuille sombre, feuille claire). */}
        <g transform="translate(312 54) scale(0.35)">
          <path
            d="M0 0C-3 -28 7 -45.5 4 -70"
            style={{ fill: 'none', stroke: 'var(--color-confort-strong)', strokeWidth: 14, strokeLinecap: 'round' }}
          />
          <path d="M2 -58Q-34 -118 -84 -104Q-56 -50 2 -58Z" style={{ fill: 'var(--color-confort-strong)' }} />
          <path d="M6 -66Q44 -130 96 -114Q66 -58 6 -66Z" style={{ fill: 'var(--color-confort)' }} />
        </g>
      </svg>
      {compagnon && <div style={STYLES.compagnon}>{compagnon}</div>}
      {sousTitre !== undefined ? (
        <span className="eyebrow" style={{ ...STYLES.texte, ...decale }}>
          {sousTitre}
        </span>
      ) : (
        <span />
      )}
      <h1 style={{ ...STYLES.titre, ...decale }}>{titre}</h1>
      {enfants !== undefined && <div style={STYLES.enfants}>{enfants}</div>}
    </div>
  );
}
