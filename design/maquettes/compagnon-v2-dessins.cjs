/* Dessins des compagnons, version 2 (maquette). Fonctions pures : (stade 1..5) -> contenu SVG, boîte 64 x 64.
   Style : aplats, sans contour ni dégradé ; chaque teinte a une ombre et un reflet en aplat. */
const DESSINS = (() => {
  const ENCRE = '#4a3b33', SOL = '#e6dccf';
  const f = (d, col, x = '') => `<path d="${d}" fill="${col}" ${x}/>`;
  const s = (d, col, w, x = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, r, col, x2 = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${x2}/>`;
  const e = (x, y, rx, ry, col, rot = 0, x2 = '') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''} ${x2}/>`;
  const g = (t, inner) => `<g transform="${t}">${inner}</g>`;
  const miroir = (inner) => g('translate(64 0) scale(-1 1)', inner);
  const anim = (cls, ox, oy, inner, d = 0) => `<g class="${cls}" style="transform-origin:${ox}px ${oy}px;animation-delay:${-d}s">${inner}</g>`;
  const tige = (inner) => `<g class="tige">${inner}</g>`;
  const ombre = (rx = 20) => e(32, 59, rx, 2.4, SOL);
  /* Feuille ou pétale : base en (x, y), pointe à `len` dans la direction `ang` (0 = vers le haut). Deux tons. */
  const feuille = (x, y, ang, len, w, c1, c2) =>
    g(`translate(${x} ${y}) rotate(${ang})`,
      f(`M0 0C${-w} ${-len * 0.3} ${-w * 0.8} ${-len * 0.8} 0 ${-len}C${w * 0.8} ${-len * 0.8} ${w} ${-len * 0.3} 0 0Z`, c1) +
      f(`M0 0C${w} ${-len * 0.3} ${w * 0.8} ${-len * 0.8} 0 ${-len}Z`, c2));
  const yeux = (x1, x2, y, r = 2.6) => [x1, x2].map((x) => c(x, y, r, ENCRE) + c(x + r * 0.35, y - r * 0.35, r * 0.36, '#fff')).join('');
  const yeuxClos = (x1, x2, y, w = 3) => s(`M${x1 - w} ${y}q${w} ${w * 0.9} ${2 * w} 0M${x2 - w} ${y}q${w} ${w * 0.9} ${2 * w} 0`, ENCRE, 1.7);
  const yeuxRieurs = (x1, x2, y, w = 3) => s(`M${x1 - w} ${y}q${w} ${-w} ${2 * w} 0M${x2 - w} ${y}q${w} ${-w} ${2 * w} 0`, ENCRE, 1.8);
  const sourire = (x, y, w = 3) => s(`M${x - w} ${y}q${w} ${w * 0.8} ${2 * w} 0`, ENCRE, 1.6);
  const joues = (x1, x2, y, col = '#ef8a6a') => c(x1, y, 2.6, col, 'opacity=".45"') + c(x2, y, 2.6, col, 'opacity=".45"');
  const etoile = (x, y, r, col) => {
    const k = r * 0.16;
    return f(`M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`, col);
  };
  const V1 = '#3f8f5c', V2 = '#6db56a', V3 = '#a4d484'; // verts : ombre, plein, lumière

  /* ───────── Plantes ───────── */
  const racines = (n) => {
    const r = ['M32 48q-1 4 0 7', 'M32 50q-5 1 -8 5M32 50q5 1 8 5', 'M32 52q-3 2 -4 5M32 52q3 2 4 5', 'M25.5 53q-4 0 -7 2.5M38.5 53q4 0 7 2.5', 'M27 51.5q-6 -1 -11 1M37 51.5q6 -1 11 1'];
    return s(r.slice(0, n).join(''), '#96704f', 1.3);
  };
  const terre = (n) =>
    f('M5 51Q32 42 59 51Q61 58 56 59.5H8Q3 58 5 51Z', '#c8a582') +
    f('M5 51Q3 58 8 59.5H56Q61 58 59 51Q58 56 54 56.5H10Q6 56 5 51Z', '#b08a66') +
    racines(n) + c(13, 53.5, 1.1, '#b08a66') + c(50, 53, 1, '#dcc3a6') + c(20, 56, 0.9, '#dcc3a6');
  const herbe = (x, y, k = 1) => s(`M${x} ${y}q${-1 * k} ${-4 * k} ${-3 * k} ${-5.5 * k}M${x + 0.5} ${y}q${0.5 * k} ${-4 * k} ${2.5 * k} ${-6 * k}`, V2, 1.3);

  function fleur(st) {
    const R1 = '#ee7f66', R2 = '#f7ab95', J = '#f6c453';
    const tg = (y) => s(`M32 47C31 41 33 ${y + 9} 32 ${y}`, V1, 2.6);
    const F = (x, y, a, l, w) => feuille(x, y, a, l, w, V2, V3);
    const bouton = (x, y, k = 1) => g(`translate(${x} ${y}) scale(${k})`,
      f('M0 -12C4 -8 4.5 -3 0 -0.5C-4.5 -3 -4 -8 0 -12Z', R1) + f('M0 -12C4 -8 4.5 -3 0 -0.5Z', R2) +
      feuille(0, 0.5, -38, 6, 2.4, V1, V2) + feuille(0, 0.5, 38, 6, 2.4, V1, V2));
    let t = '';
    if (st === 1) t = tg(35) + F(32, 36.5, -62, 12.5, 6) + F(32, 36.5, 60, 12.5, 6) + c(32, 35.5, 1.5, V1);
    if (st === 2) t = tg(25) + F(32, 41, -68, 9, 4) + F(32, 41, 66, 9, 4) + F(32, 30, -52, 16, 6.5) + F(32, 30, 50, 16, 6.5) + F(32, 26.5, 4, 8, 3.2);
    if (st === 3) t = tg(14) + F(32, 42, -70, 13, 5.2) + F(32, 38, 68, 14, 5.6) + F(32, 31.5, -58, 16, 6.2) + F(32, 27, 56, 15, 6) + F(32, 20, -48, 11, 4.4) + F(32, 17, 40, 9, 3.6) + F(32, 15.5, -4, 7, 2.8);
    if (st === 4) t = tg(16) + F(32, 42, -70, 15, 6) + F(32, 38, 68, 16, 6.4) + F(32, 31.5, -58, 17, 6.6) + F(32, 27, 56, 16, 6.2) + F(32, 21.5, -50, 11, 4.4) + bouton(32, 16);
    if (st === 5) {
      let p = '';
      for (let k = 0; k < 8; k++) p += g(`rotate(${k * 45} 32 12.5)`, e(32, 6.2, 3.1, 5.6, k % 2 ? R2 : R1));
      t = tg(17) + s('M32 31Q39 28 43.5 22', V1, 2) + F(32, 42, -70, 16, 6.4) + F(32, 38, 68, 17, 6.6) + F(32, 32, -58, 18, 6.8) + F(36, 29.5, 78, 10, 4) + F(32, 24, -52, 11, 4.4) +
        bouton(43.8, 23, 0.72) + p + c(32, 12.5, 3.9, J) + c(32, 12.5, 1.9, '#e0a23a');
    }
    return terre(st) + (st < 3 ? herbe(13, 50) + herbe(52, 49.5, 0.9) : herbe(10, 51, 0.9) + herbe(55, 50.5, 0.8)) + tige(t);
  }

  function arbre(st) {
    const B1 = '#8a5f43', B2 = '#a87d5b', FR = '#f0785a';
    const F = (x, y, a, l, w) => feuille(x, y, a, l, w, V2, V3);
    const couronne = (cs) =>
      cs.map(([x, y, r]) => c(x + 1.2, y + 2, r, V1)).join('') + cs.map(([x, y, r]) => c(x, y, r, '#5fae68')).join('') +
      cs.filter((q) => q[3]).map(([x, y, r]) => c(x - r * 0.28, y - r * 0.3, r * 0.5, '#8fcb7a')).join('');
    const tronc = (d) => f(d, B1) + s('M32.6 45V33', B2, 1, 'opacity=".7"');
    let t = '';
    if (st === 1) {
      t = s('M35 45.5C41 44 41 36 38.5 29', V1, 2.2) + F(38.5, 30, -58, 10, 4.4) + F(38.5, 30, 44, 10, 4.4) +
        g('rotate(-24 30 42)', e(30, 43, 5.2, 6.2, '#d2a06a') + e(28.2, 42.5, 1.2, 3, '#e8c79b') +
          f('M24 40.5Q30 32.5 36 40.5Q30 42.8 24 40.5Z', B1) + s('M30 35.2V33', B1, 1.6));
    }
    if (st === 2) t = s('M32 47C31 40 33 30 32 19', B1, 2.4) + F(32, 41, -62, 10, 4.2) + F(32, 36, 60, 12, 4.8) + F(32, 30, -56, 12, 4.8) + F(32, 25, 54, 11, 4.4) + F(32, 20.5, -30, 10, 4) + F(32, 20, 18, 9, 3.6);
    if (st === 3) t = tronc('M30 47.5Q31 38 30.8 28H33.2Q33 38 34 47.5Z') + couronne([[25, 26, 7.5], [39, 26, 7.5], [32, 15, 8], [32, 22, 11, 1]]);
    if (st === 4) t = tronc('M28.3 47.5Q30.5 38 30 28H34Q33.5 38 35.7 47.5Z') + s('M32 35L23 28M32 33L41 26', B1, 2.4) + couronne([[21, 24, 10], [43, 22.5, 10], [32, 26, 9], [32, 15, 12.5, 1]]);
    if (st === 5) {
      const fr = [[18, 26], [27, 12], [44, 13], [38, 27], [48, 29], [25, 29]].map(([x, y]) => c(x, y, 2.1, FR) + c(x - 0.6, y - 0.7, 0.6, '#f9b7a3')).join('');
      t = tronc('M26 48Q30 40 29.5 28H34.5Q34 40 38 48Q32 46.5 26 48Z') + s('M32 36L22 30M32 34L42 29', B1, 2.6) +
        couronne([[16, 27, 9.5], [48, 27, 9.5], [23, 16, 11, 1], [41, 15, 11], [32, 25, 12.5], [32, 10.5, 8.5, 1]]) + fr;
    }
    return terre(st) + herbe(11, 51, 0.9) + herbe(54, 50.5, 0.8) + tige(t);
  }

  function cactus(st) {
    const C1 = '#45a07c', C2 = '#2f7f63', C3 = '#8fd0ad', PO = '#d98a5f', PD = '#bf7048', PR = '#e8a27c', K1 = '#f27ea0', K2 = '#f9b9cb';
    const pot = `<rect x="18.5" y="42" width="27" height="5.2" rx="2" fill="${PR}"/>` + f('M21 47H43L40.6 57.5Q40.2 59.5 38.2 59.5H25.8Q23.8 59.5 23.4 57.5Z', PO) +
      f('M37.5 47H43L40.6 57.5Q40.2 59.5 38.2 59.5H36Z', PD) + f('M21 47H43L42.7 48.6H21.3Z', PD, 'opacity=".55"');
    const col = (y, w = 13) => s(`M32 44V${y + w / 2}`, C1, w) + s(`M${32 + w * 0.3} 44V${y + w / 2 + 1.5}`, C2, w * 0.2) + s(`M${32 - w * 0.2} 43V${y + w / 2 + 1}`, C3, 1.1) +
      (() => { let p = ''; for (let yy = y + 8; yy < 41; yy += 6.5) p += `M${32 - w / 2 - 0.8} ${yy}l-1.9 -1.1M${32 + w / 2 + 0.8} ${yy}l1.9 -1.1`; return p ? s(p, C2, 0.9) : ''; })();
    const bras = (d, w) => s(d, C1, w);
    const fl = (x, y, k = 1) => { let p = ''; for (let i = 0; i < 5; i++) p += g(`rotate(${i * 72} ${x} ${y})`, e(x, y - 2.6 * k, 1.9 * k, 2.7 * k, i % 2 ? K2 : K1)); return anim('m-pulse', x, y, p + c(x, y, 1.5 * k, '#f6c453'), x / 9); };
    let t = '';
    if (st === 1) t = c(32, 40.5, 8, C1) + s('M32 33.5V42M28 35q-1.5 3 -1.5 7M36 35q1.5 3 1.5 7', C3, 1) + s('M23.5 37l-2 -1M40.5 37l2 -1M32 32.5v-2.2M26.5 33.5l-1.3 -1.8M37.5 33.5l1.3 -1.8', C2, 0.9);
    if (st === 2) t = col(26);
    if (st === 3) t = bras('M32 35H21.5V31', 6.5) + col(15);
    if (st === 4) t = bras('M32 37H20.5V26', 6.5) + s('M20 35V27', C3, 0.9) + bras('M32 32H43.2V26.5', 6) + col(13);
    if (st === 5) t = bras('M32 37H19.5V22', 7) + s('M19 35V23', C3, 0.9) + bras('M32 31H44.2V20', 6.5) + s('M43.7 29V21', C3, 0.9) + col(15) + fl(32, 13, 1.3) + fl(19.5, 18, 0.95) + fl(44.2, 16.4, 0.8);
    return ombre(17) + tige(t) + pot;
  }

  function lotus(st) {
    const E1 = '#a9d3e0', E2 = '#c6e4ec', K1 = '#ee88a9', K2 = '#f7b8cb', K3 = '#fde0e8', J = '#f6c453';
    const eau = e(32, 52, 27.5, 7.6, E1) + e(32, 51, 26.5, 6.6, E2) + s('M9 53q4 1.3 8 0M47 55q4 1.3 8 0M27 56.5q4 1.2 8 0', '#eaf6f9', 1);
    const pad = (x, y, rx, ry, sens = 1) => e(x, y + 0.7, rx, ry, V1) + e(x, y, rx, ry * 0.92, V2) + e(x - rx * 0.2 * sens, y - ry * 0.2, rx * 0.5, ry * 0.42, V3, 0, 'opacity=".7"') +
      f(`M${x} ${y}L${x + rx * 0.9 * sens} ${y + ry * 0.75}L${x + rx * 0.68 * sens} ${y + ry * 1.15}Z`, E2);
    const P = (x, y, a, l, w, c1 = K1, c2 = K2) => feuille(x, y, a, l, w, c1, c2);
    let t = '', pads = '';
    if (st === 1) { pads = pad(28, 50.5, 13, 4.6); t = s('M44 51V44.5', V1, 1.8) + P(44, 46, 0, 11, 4, K1, K2) + feuille(44, 46.5, -34, 5, 2, V1, V2) + feuille(44, 46.5, 34, 5, 2, V1, V2); }
    if (st === 2) { pads = pad(20, 51.5, 11, 3.8, -1) + pad(45, 52.5, 10, 3.4); t = s('M32 51C31.5 46 32.5 42 32 37', V1, 2.2) + P(32, 39, 0, 15, 5.6) + feuille(32, 39.5, -34, 7, 2.6, V1, V2) + feuille(32, 39.5, 34, 7, 2.6, V1, V2); }
    if (st === 3) { pads = pad(17, 51, 11, 3.8, -1) + pad(47, 52, 10.5, 3.6) + pad(32, 55, 8, 2.6); t = s('M32 51C31.5 46 32.5 42 32 37', V1, 2.4) + P(32, 39, -30, 17, 6) + P(32, 39, 30, 17, 6) + P(32, 40, 0, 20, 6.6, K2, K3) + feuille(32, 40.5, -62, 7, 2.6, V1, V2) + feuille(32, 40.5, 62, 7, 2.6, V1, V2); }
    if (st === 4) { pads = pad(16, 51, 11.5, 3.9, -1) + pad(48, 52, 11, 3.7) + pad(32, 55, 8.5, 2.7); t = s('M32 51C31.5 46 32.5 42 32 38', V1, 2.6) + P(32, 39, -58, 18, 6.2) + P(32, 39, 58, 18, 6.2) + P(32, 39, -29, 21, 6.6) + P(32, 39, 29, 21, 6.6) + P(32, 40, 0, 23, 7, K2, K3); }
    if (st === 5) {
      pads = pad(15, 51, 12, 4, -1) + pad(49, 52, 11.5, 3.8) + pad(31, 55.3, 9, 2.8);
      t = s('M32 51C31.5 46 32.5 42 32 38', V1, 2.8) + s('M51 51C51.5 47 50.5 44 51 41', V1, 1.6) + P(51, 42.5, 0, 9, 3.4) +
        P(32, 38, -84, 21, 6.4) + P(32, 38, 84, 21, 6.4) + P(32, 38, -58, 24, 7) + P(32, 38, 58, 24, 7) + P(32, 38, -30, 26, 7.2) + P(32, 38, 30, 26, 7.2) + P(32, 38, 0, 27, 7.4) +
        P(32, 39, -46, 15, 5.4, K2, K3) + P(32, 39, 46, 15, 5.4, K2, K3) + P(32, 39.5, -16, 14, 5, K2, K3) + P(32, 39.5, 16, 14, 5, K2, K3) + c(32, 38.6, 1.8, J);
    }
    return eau + pads + tige(t);
  }

  /* ───────── Êtres vivants ───────── */
  function lutin(st) {
    const A1 = '#f2b872', A2 = '#d98f4e', A3 = '#fbe6c4', R1 = '#ee7f66', R2 = '#f7ab95';
    const pieds = (y) => e(25.5, y, 5.2, 2.9, A2) + e(38.5, y, 5.2, 2.9, A2);
    const corps = (dy = 0) => g(`translate(0 ${dy})`, f('M32 14C43 14 48 24 48 35C48 46 41 52 32 52C23 52 16 46 16 35C16 24 21 14 32 14Z', A1) +
      f('M40.5 16.8C46 21 48 28 48 35C48 46 41 52 32 52C40 49.5 44.5 42 44.5 34C44.5 27 43.5 21 40.5 16.8Z', A2, 'opacity=".4"') + e(32, 42.5, 9.5, 7, A3));
    const visage = (y, m) => joues(21.8, 42.2, y + 5) + yeux(26, 38, y) + m;
    if (st === 1) return ombre(21) + f('M32 21C46 21 53 32 53 42.5C53 52 44 57.5 32 57.5C20 57.5 11 52 11 42.5C11 32 18 21 32 21Z', A1) +
      f('M44 25C50 30 53 36 53 42.5C53 52 44 57.5 32 57.5C42 55 48.5 49 48.5 41C48.5 35 47 29.5 44 25Z', A2, 'opacity=".4"') + e(32, 49.5, 12.5, 6.4, A3) +
      e(25.5, 48, 4.8, 3, A2, -22) + e(38.5, 48, 4.8, 3, A2, 22) + joues(20.5, 43.5, 41) + yeuxClos(25.5, 38.5, 36.5) + sourire(32, 41, 2.2) + feuille(32, 22, 14, 7, 2.8, V2, V3);
    if (st === 2) return ombre(21) + e(24.5, 56, 5.6, 3, A2) + e(39.5, 56, 5.6, 3, A2) +
      f('M32 17C45 17 51 28 51 38.5C51 49 43 55.5 32 55.5C21 55.5 13 49 13 38.5C13 28 19 17 32 17Z', A1) +
      f('M42 20.5C48 25 51 32 51 38.5C51 49 43 55.5 32 55.5C41 53 47 46.5 47 38C47 31 45.5 25 42 20.5Z', A2, 'opacity=".4"') + e(32, 45.5, 11, 7.6, A3) +
      e(14.5, 43, 3, 5.4, A2, 14) + e(49.5, 43, 3, 5.4, A2, -14) + joues(21, 43, 38.5) + yeux(26, 38, 33) + sourire(32, 39) + anim('m-ondule', 32, 17.5, s('M32 17.5V12', V1, 2) + feuille(32, 12.5, 52, 9, 3.6, V2, V3));
    if (st === 3) return ombre() + pieds(54.3) + e(14.8, 38.5, 3.1, 6.2, A2, 22) + e(49.2, 38.5, 3.1, 6.2, A2, -22) + corps() + visage(30, sourire(32, 36)) +
      anim('m-ondule', 32, 14.5, s('M32 14.5V9', V1, 2.1) + feuille(32, 9.8, -56, 9.5, 3.8, V2, V3) + feuille(32, 9.8, 56, 9.5, 3.8, V2, V3));
    if (st === 4) return ombre() + pieds(54.3) + e(13.2, 27.5, 3.2, 7.2, A2, -42) + e(50.8, 27.5, 3.2, 7.2, A2, 42) + corps() + visage(30, sourire(32, 36, 3.6)) +
      anim('m-ondule', 32, 14.5, s('M32 14.5V8.5', V1, 2.1) + feuille(32, 11, -62, 10.5, 4, V2, V3) + feuille(32, 11, 62, 10.5, 4, V2, V3) + f('M32 2C34.6 4.6 34.8 7.6 32 9.4C29.2 7.6 29.4 4.6 32 2Z', R1) + f('M32 2C34.6 4.6 34.8 7.6 32 9.4Z', R2));
    let p = '';
    for (let k = 0; k < 6; k++) p += g(`rotate(${k * 60} 32 7.6)`, e(32, 4, 2.3, 3.3, k % 2 ? R2 : R1));
    return ombre() + pieds(55.3) + e(11.5, 24.5, 3.3, 8.6, A2, -34) + e(52.5, 24.5, 3.3, 8.6, A2, 34) + corps(1) + joues(21.8, 42.2, 36) + yeux(26, 38, 31) + f('M28 35.6Q32 41.4 36 35.6Z', ENCRE) +
      anim('m-ondule', 32, 15.5, s('M32 15.5V10', V1, 2.1) + feuille(32, 13, -64, 11, 4.2, V2, V3) + feuille(32, 13, 64, 11, 4.2, V2, V3) + p + c(32, 7.6, 2.2, '#f6c453'));
  }

  function oiseau(st) {
    const B1 = '#7fb7d9', B2 = '#4f8fbf', B3 = '#e9f4f9', BEC = '#f2a93b', PT = '#e08a3a', CQ = '#f7eedd', CQ2 = '#e2d4ba';
    const bec = (y) => f(`M29.2 ${y}H34.8L32 ${y + 3.9}Z`, BEC) + f(`M32 ${y}H34.8L32 ${y + 3.9}Z`, PT, 'opacity=".5"');
    const pattes = s('M28 50V56M36 50V56M24.8 56.6H30.6M33.4 56.6H39.2', PT, 2.1);
    const corps = (y = 35) => e(32, y, 15.5, 16.2, B1) + f(`M41.5 ${y - 12.5}C46 ${y - 7} 47.5 ${y} 47.5 ${y}C47.5 ${y + 9} 41 ${y + 16.2} 32 ${y + 16.2}C39 ${y + 13} 44 ${y + 7} 44 ${y}C44 ${y - 5} 43.2 ${y - 9} 41.5 ${y - 12.5}Z`, B2, 'opacity=".45"') + e(32, y + 6.5, 9.8, 8, B3);
    const tete = (y) => joues(21.5, 42.5, y + 4.5, '#f29c8a') + yeux(26, 38, y) + bec(y + 3.8);
    const crete = (k) => feuille(32, 20.5, -24 * k, 8 + 3 * k, 2.8, B2, B1) + feuille(32, 20.5, 24 * k, 8 + 3 * k, 2.8, B2, B1) + feuille(32, 20, 0, 10 + 4 * k, 3, B2, B1);
    if (st === 1) return ombre(19) + c(32, 31, 12.5, B1) + yeux(27, 37, 30.5, 2.4) + bec(34) +
      f('M14.6 39L19.5 34.5L24.5 39.5L29.5 34.5L34.5 39.5L39.5 34.5L44.5 39.5L49.4 35.5C51 49 41.5 57.5 32 57.5C22.5 57.5 13 49 14.6 39Z', CQ) +
      f('M49.4 35.5C51 49 41.5 57.5 32 57.5C40 55 46 48 46 39L49.4 35.5Z', CQ2, 'opacity=".7"') + c(24, 47, 1.3, CQ2) + c(34, 51, 1.1, CQ2) + c(29, 43.5, 0.9, CQ2) +
      g('rotate(-10 32 20)', f('M19.5 24.5L24 27.5L28.5 23.5L32.5 27.5L36.5 23.5L41 27.5L44.5 24C42.5 15.5 37 11 32 11C27 11 21.5 15.5 19.5 24.5Z', CQ) + c(29, 17, 1.1, CQ2) + c(36, 19.5, 0.9, CQ2));
    if (st === 2) return ombre() + f('M5 59l2.6 -5.4l3 3.2l3 -4.2l2.4 6.4Z', CQ) + f('M49 59l2.4 -4.6l2.8 2.6l2.6 -3.6l2 5.6Z', CQ) +
      e(27, 56, 4.2, 2.1, PT) + e(37, 56, 4.2, 2.1, PT) + c(32, 38.5, 16.5, B1) + f('M42 25.5C46.5 29 48.5 34 48.5 38.5C48.5 47.5 41 55 32 55C39.5 52.5 45 46.5 45 38.5C45 33.5 44 29 42 25.5Z', B2, 'opacity=".45"') +
      e(32, 45.5, 10.5, 8, B3) + e(16.2, 41.5, 3.6, 6.4, B2, 20) + e(47.8, 41.5, 3.6, 6.4, B2, -20) + feuille(32, 23, -18, 7, 2.4, B2, B1) + feuille(32, 23, 20, 6, 2.2, B2, B1) + tete(33.5);
    if (st === 3) return ombre() + pattes + f('M17 28C10.5 32 9 41.5 11.5 48C16 46 19 41.5 20 35Z', B2) + s('M13 43q2.5 -1 4 -4M12.3 38.5q2.5 -0.8 4.5 -3.6', B1, 1) +
      miroir(f('M17 28C10.5 32 9 41.5 11.5 48C16 46 19 41.5 20 35Z', B2) + s('M13 43q2.5 -1 4 -4M12.3 38.5q2.5 -0.8 4.5 -3.6', B1, 1)) + corps() + crete(0.6) + tete(30);
    const aile4 = anim('m-aile', 18.5, 35, f('M18.5 30.5C10 26 4.5 29 2.5 36.5C4 38 5.5 38 7 37.5C8 40 10 40.5 12 39.5C13.5 41.5 16 41 18.5 38.5Z', B2) + f('M18 33C13 31.5 9 32.5 6.5 35C10 36.5 14 36.5 18 35.5Z', B1));
    if (st === 4) return ombre() + pattes + aile4 + miroir(aile4) + corps() + crete(0.85) + tete(30);
    const aile5 = anim('m-aile', 18.5, 37, f('M18.5 33C13.5 23 6.5 17.5 1.5 18C1.2 20.5 1.8 22.5 3 24C2 26 2.6 28.5 4.5 30C4 32.5 5.5 35 8 36C9 38.5 13 40.5 17.5 40.5Z', B2) + f('M18 34.5C13.5 28.5 8.5 25.5 5 25.5C6.5 30.5 11 35.5 17.5 37.5Z', B1) + f('M18 36.5C14.5 33.5 11.5 32.5 9.5 32.8C11 35.8 14 37.8 17.6 38.8Z', B3));
    return ombre() + pattes + aile5 + miroir(aile5) + corps() + crete(1.15) + c(32, 5.2, 1.7, BEC) + tete(30);
  }

  function renard(st) {
    const O1 = '#ee8a4a', O2 = '#cf6c36', W = '#fff4e3', D = '#5a4034';
    const tete = (x, y, k, rot, mode) => g(`translate(${x} ${y}) rotate(${rot}) scale(${k})`,
      [1, -1].map((m) => g(`scale(${m} 1)`, f('M-14 -5L-15.5 -19.5L-4 -11Z', O1) + f('M-12.8 -8L-13.5 -15.5L-7 -10.5Z', D))).join('') +
      f('M-15.5 -4Q0 -15.5 15.5 -4Q15.5 7.5 0 13.5Q-15.5 7.5 -15.5 -4Z', O1) +
      [1, -1].map((m) => g(`scale(${m} 1)`, f('M-15.5 -3Q-9 3 -1.6 4.6L0 13.5Q-13.5 8.5 -15.5 -3Z', W))).join('') + e(0, 11.3, 2.3, 1.8, D) +
      (mode === 'clos' ? yeuxClos(-6.5, 6.5, -1, 2.6) : mode === 'rieur' ? yeuxRieurs(-6.5, 6.5, -0.5, 2.6) : yeux(-6.5, 6.5, -1.5, 2.3)));
    const boule = e(32, 46.5, 21.5, 11.8, O1) + f('M46 37.5C51 40 53.5 43.5 53.5 46.5C53.5 53 44 58.3 32 58.3C42 56.5 49.5 52 49.5 45.5C49.5 42.5 48.5 39.8 46 37.5Z', O2, 'opacity=".5"');
    const queueLovee = f('M9.5 49C10 55.5 20 59.2 33 59.2C44 59.2 51 56 54 51C47 54.5 39 54.5 31 52.5C22.5 50.4 15.5 46.5 9.5 49Z', O2) + f('M9.5 49C9.8 52.8 13.5 55.8 19 57.5C18 54 18.5 50.5 20.5 48.6C16.5 47.2 12.8 47.5 9.5 49Z', W);
    const assis = (h = 0) => f(`M21 58.5Q18.5 ${41 - h} 32 ${35.5 - h}Q45.5 ${41 - h} 43 58.5Z`, O1) + f(`M38.5 ${38.5 - h}Q45 ${43 - h} 43 58.5H38Q41.5 ${48 - h} 38.5 ${38.5 - h}Z`, O2, 'opacity=".5"') +
      f(`M26.5 ${42 - h}Q32 ${37.5 - h} 37.5 ${42 - h}Q37 53 32 55.5Q27 53 26.5 ${42 - h}Z`, W);
    const pattes = e(27.5, 57.6, 3.6, 2, D) + e(36.5, 57.6, 3.6, 2, D);
    if (st === 1) return ombre(22) + boule + queueLovee + tete(24.5, 43.5, 0.86, 10, 'clos');
    if (st === 2) return ombre(22) + boule + queueLovee + tete(26, 33.5, 0.92, 0, 'ouvert');
    if (st === 3) return ombre() + f('M41.5 57.8Q52.5 58.5 51 48.5Q47 50.5 42 50.5Z', O2) + assis() + pattes + tete(32, 24.5, 1, 0, 'ouvert');
    const queue = (dy) => anim('m-remue', 43, 54, g(`translate(0 ${dy})`, f('M41 58C55 61 61.5 50 57.5 38.5C55.5 33.5 50 35.5 51.2 40C53 46.5 49 50.5 42 50.5Z', O1) + f('M53.5 55.5C59.5 51.5 60.5 45 57.5 38.5C58.5 45 56 50.5 50 52.5Z', O2, 'opacity=".55"') +
      f('M57.5 38.5C55.5 33.5 50 35.5 51.2 40C51.6 41.4 51.7 42.6 51.6 43.8C54 43.6 56.6 42.6 58.4 41.2C58.2 40.3 57.9 39.4 57.5 38.5Z', W)));
    if (st === 4) return ombre() + queue(0) + assis() + pattes + tete(32, 24, 1, 0, 'ouvert');
    return ombre() + g('rotate(-10 42 54)', queue(-3)) + assis(2.5) + pattes + tete(32, 21.5, 1, 0, 'rieur') + f('M29.6 31Q32 33.6 34.4 31Z', D);
  }

  function papillon(st) {
    const L1 = '#93cf6f', L2 = '#63ab58', M1 = '#b592e0', M2 = '#8a66c4', M3 = '#dccbf3', J = '#f6c453', D = '#5a4034', BR = '#8a5f43';
    const antennes = (x, y, k = 1) => s(`M${x - 1.5} ${y}q${-1 * k} ${-4 * k} ${-4 * k} ${-5 * k}M${x + 1.5} ${y}q${1 * k} ${-4 * k} ${4 * k} ${-5 * k}`, D, 1.1);
    const brindille = (y) => s(`M6 ${y + 2}Q32 ${y - 3} 58 ${y + 1}`, BR, 3) + feuille(50, y, 38, 10, 4, V2, V3) + feuille(13, y + 0.5, -150, 7, 3, V2, V3);
    if (st === 1) return ombre(22) + feuille(8, 55, 80, 50, 13, V2, V3) + s('M10 54.5Q30 48 54 47', V1, 1, 'opacity=".6"') +
      c(46, 42.5, 4.4, L2) + c(39.5, 41, 4.8, L1) + c(32.5, 40.5, 4.9, L2) + c(25.5, 41, 5, L1) + c(18.5, 38, 6.4, L1) + antennes(18.5, 32.5, 0.8) + yeux(16.4, 21, 37.4, 1.4) + sourire(18.7, 40.2, 1.6);
    if (st === 2) return ombre(22) + feuille(6, 56, 82, 54, 12, V2, V3) + s('M9 55.5Q30 50 56 49', V1, 1, 'opacity=".6"') +
      c(50, 45, 5, L2) + c(46, 38, 5.4, L1) + c(40, 33, 5.6, L2) + c(33, 32.5, 5.8, L1) + c(27, 36.5, 5.8, L2) + c(23, 30, 5.9, L1) + c(20.5, 21.5, 8, L1) +
      antennes(20.5, 14.5) + joues(15.5, 25.5, 24, '#f29c8a') + yeux(17.6, 23.6, 20.5, 1.8) + sourire(20.6, 24.4, 2);
    if (st === 3) return brindille(9) + anim('m-ondule', 32, 9, s('M32 9V15', '#d9d2c4', 1.2) +
      f('M32 14.5C39.5 16.5 41.5 28 38.5 38.5C36.8 44.5 33.6 50 32 52.5C30.4 50 27.2 44.5 25.5 38.5C22.5 28 24.5 16.5 32 14.5Z', L1) + f('M32 14.5C39.5 16.5 41.5 28 38.5 38.5C36.8 44.5 33.6 50 32 52.5C33.5 45 35.5 36 35 27C34.7 21.5 33.8 17.5 32 14.5Z', L2) +
      s('M25.2 26q7 3 13.8 0M25.6 33.5q6.5 3 12.8 0M27.6 41q4.5 2.4 8.8 0', L2, 1, 'opacity=".8"') + c(28.5, 21.5, 1.1, J) + c(31.5, 19.6, 1.1, J) + c(34.8, 21, 1.1, J));
    const ailes = (k, cy) => {
      const a = anim('m-bat', 32, 34, f('M33 30C39 13 55 6 60 12.5C63.5 21 54 33.5 34 35Z', M1) + f('M36.5 29.5C42 19 51.5 13.5 56 15.5C56.5 21.5 48.5 29.5 37.5 32Z', M3) + c(50.5, 20.5, 3.4, J) +
        f('M34 35.5C50 36 57 44 53 52.5C47 59 36.5 50.5 33 38Z', M2) + c(46.5, 45.5, 3, M3) + c(40, 41.5, 1.6, J));
      return g(`translate(32 ${cy}) scale(${k}) translate(-32 -34)`, a + miroir(a) + e(32, 34.5, 2.7, 11, D) + c(32, 22, 3.3, D) + antennes(32, 19.5, 1.5) + c(26, 12, 1, D) + c(38, 12, 1, D));
    };
    if (st === 4) return brindille(51) + ailes(0.62, 37);
    return ombre(14) + c(9, 50, 1.1, J) + c(14, 55, 0.8, M3) + c(55, 53, 1, J) + ailes(1, 33);
  }

  /* ───────── Formes abstraites ───────── */
  function rosace(st) {
    const T1 = '#5b8fd9', T2 = '#93b9ec', O1 = '#f29c6b', O2 = '#f8c7a6', J1 = '#f6c453', J2 = '#fbe19c', CX = 32, CY = 31;
    const tour = (n, len, w, c1, c2, dec = 0) => { let p = ''; for (let k = 0; k < n; k++) p += g(`rotate(${dec + (k * 360) / n} ${CX} ${CY})`, feuille(CX, CY, 0, len, w, c1, c2)); return p; };
    if (st === 1) return ombre(14) + feuille(32, 52, -17, 34, 11, T1, T2) + feuille(32, 52, 17, 34, 11, T1, T2) + feuille(32, 53, 0, 30, 10, O1, O2) + c(32, 50.5, 2.6, J1);
    if (st === 2) return ombre(14) + anim('m-tourne', CX, CY, tour(4, 24, 9.5, T1, T2) + c(CX, CY, 4.2, J1) + c(CX, CY, 2, O1));
    if (st === 3) return ombre(14) + anim('m-tourne', CX, CY, tour(6, 25, 8, T1, T2) + tour(6, 10, 4, O1, O2, 30) + c(CX, CY, 3.6, J1));
    if (st === 4) return ombre(14) + anim('m-tourne', CX, CY, tour(8, 26, 6.8, T1, T2) + tour(8, 15, 5, O1, O2, 22.5) + tour(8, 7, 2.8, J1, J2) + c(CX, CY, 2.2, O1));
    let pts = '';
    for (let k = 0; k < 12; k++) pts += g(`rotate(${15 + k * 30} ${CX} ${CY})`, c(CX, CY - 27.5, 1.2, k % 2 ? O1 : J1));
    return ombre(14) + anim('m-tourne', CX, CY, tour(12, 27, 5.6, T1, T2) + tour(12, 18, 4.6, O1, O2, 15) + tour(6, 10, 3.6, J1, J2) + c(CX, CY, 2.6, '#fff8e6') + pts);
  }

  function constellation(st) {
    const N1 = '#27365f', N2 = '#31447a', OR = '#fbe3a0', BL = '#ffffff', LI = '#9fb4e8';
    const ciel = c(32, 31, 27.5, N1) + c(32, 31, 22.5, N2, 'opacity=".55"') +
      [[14, 22, 0.8], [50, 40, 0.8], [22, 50, 0.7], [44, 12, 0.7], [10, 36, 0.6], [53, 26, 0.6], [35, 54, 0.7]].map(([x, y, r]) => c(x, y, r, BL, 'opacity=".7"')).join('');
    const lien = (d) => s(d, LI, 1.1, 'opacity=".85"');
    const E = (x, y, r, col = OR) => anim('m-scintille', x, y, c(x, y, r * 0.62, col, 'opacity=".22"') + etoile(x, y, r, col), ((x * 7 + y * 3) % 26) / 10);
    if (st === 1) return ombre(14) + ciel + E(32, 31, 9);
    if (st === 2) return ombre(14) + ciel + lien('M21 40L41 23') + E(21, 40, 6, BL) + E(41, 23, 8);
    if (st === 3) return ombre(14) + ciel + lien('M14 42L26 33L38 39L47 20') + E(14, 42, 5, BL) + E(26, 33, 6) + E(38, 39, 5, BL) + E(47, 20, 7.5);
    if (st === 4) return ombre(14) + ciel + lien('M13 43L24 35L35 41L43 28L48 14M43 28L28 20') + E(13, 43, 4.5, BL) + E(24, 35, 5.5) + E(35, 41, 4.5, BL) + E(43, 28, 6.5) + E(28, 20, 5, BL) + E(48, 14, 6);
    return ombre(14) + ciel + lien('M12 42L23 36L34 42L42 30L47 16M42 30L28 23L17 26M28 23L33 10') + c(15, 13, 4.6, OR) + c(17.2, 11.8, 4, N1) +
      E(12, 42, 4, BL) + E(23, 36, 5) + E(34, 42, 4.2, BL) + E(42, 30, 6) + E(28, 23, 5, BL) + E(17, 26, 3.8) + E(33, 10, 4.4, BL) + E(47, 16, 8.5);
  }

  function cristal(st) {
    const TQ = ['#d3f3ee', '#8fd9cf', '#52b5ae'], VI = ['#e6daf8', '#bda0e8', '#9070d1'];
    const X = (x, y, h, w, ang, [cl, cm, cd]) => {
      const sh = -h + w * 0.7, a = w * 0.14, b = w * 0.2, s2 = sh + w * 0.16;
      return g(`translate(${x} ${y}) rotate(${ang})`,
        f(`M${-w / 2} 0V${sh}L0 ${-h}L${-a} ${s2}V0Z`, cl) + f(`M${-a} 0V${s2}L0 ${-h}L${b} ${s2}V0Z`, cm) + f(`M${b} 0V${s2}L0 ${-h}L${w / 2} ${sh}V0Z`, cd));
    };
    const roche = f('M9 57.5Q11 53 20 53H45Q53 53 55 57.5Q55.6 60 52 60H12Q8.4 60 9 57.5Z', '#b9b3c6') + f('M9 57.5Q8.4 60 12 60H52Q55.6 60 55 57.5Q54 58.6 50.5 58.6H13.5Q10 58.6 9 57.5Z', '#9d96ad') + e(24, 54.8, 5, 0.8, '#d2cddc');
    const ecl = (x, y, r) => anim('m-scintille', x, y, etoile(x, y, r, '#f6c453'), (x % 13) / 5);
    let t = '';
    if (st === 1) t = X(32, 55, 27, 16, 0, TQ) + X(22.5, 55, 9, 6, -20, VI);
    if (st === 2) t = X(23, 55, 19, 9, -22, VI) + X(33, 55, 34, 15, 0, TQ) + X(41, 55.5, 8, 5, 18, TQ);
    if (st === 3) t = X(23, 55, 25, 9.5, -24, VI) + X(41.5, 55, 21, 8.5, 24, TQ) + X(32, 55, 40, 15, 0, TQ) + ecl(46, 22, 3);
    if (st === 4) t = X(22.5, 55, 30, 10, -26, VI) + X(42, 55, 26, 9, 24, TQ) + X(32, 55, 45, 15, 0, TQ) + X(27, 56, 13, 6, -8, TQ) + X(38, 56, 10, 5, 10, VI) + ecl(49, 20, 3.4) + ecl(14, 30, 2.2);
    if (st === 5) t = X(14, 56, 15, 6, -40, TQ) + X(50, 56, 15, 6, 40, VI) + X(22, 55, 34, 10.5, -26, VI) + X(42.5, 55, 31, 10, 25, TQ) + X(32, 55, 50, 15.5, 0, TQ) + X(26.5, 56, 15, 6.5, -8, TQ) + X(38, 56, 12, 5.5, 10, VI) +
      ecl(50, 16, 4.2) + ecl(13, 24, 2.8) + ecl(42, 7, 2) + ecl(56, 34, 1.8);
    return ombre(22) + t + roche;
  }

  function cairn(st) {
    const G = (x, y, rx, ry, [c1, c2, c3], rot = 0) => g(`rotate(${rot} ${x} ${y})`, e(x, y, rx, ry, c2) + e(x, y - ry * 0.16, rx * 0.985, ry * 0.84, c1) + e(x - rx * 0.36, y - ry * 0.5, rx * 0.32, ry * 0.17, c3, -6));
    const AR = ['#93a3b8', '#74849b', '#bcc8d6'], SA = ['#dcbc9c', '#c09c7a', '#efd9c2'], SG = ['#b2c4a2', '#92a883', '#d2dfc6'], TC = ['#e6a388', '#c98269', '#f4c9b6'], LI = ['#c6badb', '#a698c0', '#e0d8ee'], OR = ['#f1cf7a', '#d5ae52', '#f9e7b4'];
    const base = ombre(24) + herbe(7, 58.5, 0.9) + herbe(57, 58.5, 0.8);
    const p = [G(32, 50.5, 20, 8.2, AR, -2), G(33.5, 38.2, 14.5, 6, SA, 3), G(31, 28.6, 10.8, 5, SG, -4), G(32.8, 20.4, 7.8, 4, TC, 4), G(31.8, 13.8, 5.4, 3.1, LI, -3) + G(32.3, 8.8, 2.9, 2.1, OR)];
    const extra = st === 1 ? G(51, 56, 4, 2.4, SA, 8) + G(12.5, 56.5, 3, 1.9, SG, -6) : st === 2 ? G(51.5, 56.2, 3.6, 2.2, SG, 8) : '';
    return base + extra + p.slice(0, st).join('') + (st === 5 ? anim('m-scintille', 48, 9, etoile(48, 9, 3, '#f6c453')) + anim('m-scintille', 16, 17, etoile(16, 17, 2, '#f6c453'), 1.3) : '');
  }

  /* ───────── Ajouts du 2e tour ───────── */
  const autour = (x, y, k, inner) => g(`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`, inner);

  function grenouille(st) {
    const F1 = '#7cc36a', F2 = '#4f9a55', F3 = '#dff2c0', E1 = '#a9d3e0', E2 = '#c6e4ec';
    const mare = e(32, 47, 28.5, 12.5, E1) + e(32, 46, 27.5, 11.3, E2) + s('M10 49q4 1.3 8 0M44 53q4 1.3 8 0', '#eaf6f9', 1);
    const tetard = (k, pattes) => autour(28, 44, k,
      anim('m-remue', 31, 44, f('M31 37.5C40 36.5 50 39.5 58.5 44C50 48.5 40 51.5 31 50.5Z', F2)) + (pattes ? e(33, 51.5, 4.6, 2.2, F2, 24) + e(33, 36.5, 4.6, 2.2, F2, -24) : '') +
      c(25, 44, 10, F1) + e(24, 47.5, 6, 4, F3) + joues(18.5, 31, 46, '#f29c8a') + yeux(21, 29, 42, 2.1) + sourire(25, 46, 2.2));
    const pad = e(32, 56, 23, 4.6, V1) + e(32, 55.3, 23, 4.2, V2) + e(26, 54.6, 10, 1.6, V3, 0, 'opacity=".7"');
    const corps = (rieur, queue) =>
      (queue ? f('M43 48C50 46 55 48 58 52C52 52.5 47 53 43 52.5Z', F2) : '') +
      e(17.5, 50.5, 6.6, 4.2, F2, -22) + e(46.5, 50.5, 6.6, 4.2, F2, 22) + e(32, 44.5, 14.5, 10.5, F1) + e(32, 47.5, 9, 6.2, F3) +
      e(25.5, 54, 3.6, 1.9, F2) + e(38.5, 54, 3.6, 1.9, F2) + c(24.5, 29.5, 5.8, F1) + c(39.5, 29.5, 5.8, F1) + e(32, 35, 13.5, 8.6, F1) +
      (rieur ? yeuxRieurs(24.5, 39.5, 30, 2.6) : c(24.5, 29.5, 3.7, '#fff') + c(39.5, 29.5, 3.7, '#fff') + c(25, 29.8, 2.1, ENCRE) + c(39, 29.8, 2.1, ENCRE) + c(25.8, 29, 0.7, '#fff') + c(39.8, 29, 0.7, '#fff')) +
      joues(21.5, 42.5, 37.5, '#f29c8a') + (rieur ? f('M26 37Q32 43.5 38 37Z', ENCRE) : s('M25.5 37.5q6.5 4 13 0', ENCRE, 1.6));
    if (st === 1) return mare + c(47, 40, 1.4, '#eaf6f9') + c(50.5, 44.5, 0.9, '#eaf6f9') + tetard(0.72, false);
    if (st === 2) return mare + c(9, 43, 1.1, '#eaf6f9') + tetard(0.95, true);
    if (st === 3) return ombre(22) + pad + autour(32, 55, 0.72, corps(false, true));
    if (st === 4) return ombre(22) + pad + autour(32, 55, 0.9, corps(false, false));
    let p = '';
    for (let k = 0; k < 5; k++) p += g(`rotate(${k * 72} 52.5 49)`, e(52.5, 46.6, 1.8, 2.5, k % 2 ? '#f9b9cb' : '#f27ea0'));
    return ombre(22) + pad + e(13, 36, 3.4, 7, F2, -40) + e(51, 36, 3.4, 7, F2, 40) + autour(32, 55, 1, corps(true, false)) + p + c(52.5, 49, 1.4, '#f6c453') + etoile(9, 18, 2.4, '#f6c453') + etoile(55, 14, 3, '#f6c453');
  }


  function bambou(st) {
    const B1 = '#9ccb6b', B2 = '#6fae57', N = '#4f8f4a';
    const canne = (x, n, w = 5, hs = 6) => {
      let p = '';
      for (let i = 0; i < n; i++) {
        const y = 47.5 - (i + 1) * hs;
        p += `<rect x="${x - w / 2}" y="${y + 0.5}" width="${w}" height="${hs - 1}" rx="1.5" fill="${B1}"/>` + `<rect x="${x + w * 0.14}" y="${y + 0.5}" width="${w * 0.36}" height="${hs - 1}" rx="1.2" fill="${B2}"/>` + s(`M${x - w / 2} ${y + hs}H${x + w / 2}`, N, 1);
      }
      return p + feuille(x, 47.5 - n * hs + 0.6, 0, 5, w * 0.5, B2, B1);
    };
    const F = (x, y, a, l = 10) => feuille(x, y, a, l, 2.7, V2, V3);
    const pousse = (x, k = 1) => autour(x, 48, k, feuille(x, 48, 0, 15, 6.5, '#b99a6a', '#d7bd8c') + feuille(x - 2.6, 48.5, -14, 10, 4.4, '#a5855a', '#c8aa78') + feuille(x + 2.6, 48.5, 14, 9, 4, '#c8aa78', '#e2cfa3') + feuille(x, 35, 0, 4.5, 1.8, V2, V3));
    let t = '';
    if (st === 1) t = pousse(32, 1.15);
    if (st === 2) t = canne(32, 3, 5.4, 7) + F(34.6, 33.5, 62) + F(29.4, 40.5, -64, 9) + F(34.6, 27, 40, 8);
    if (st === 3) t = canne(41.5, 2, 4.6) + F(43.6, 41.5, 60, 8) + canne(31, 5, 5.4, 6.4) + F(33.6, 28.5, 58, 11) + F(28.4, 35, -62, 10) + F(28.4, 22, -44, 9) + F(33.6, 16, 30, 8);
    if (st === 4) t = canne(22, 2, 4.4) + F(20, 41.5, -60, 8) + canne(42, 4, 4.8) + F(44.3, 35.5, 58, 10) + F(44.3, 29.5, 34, 9) + canne(32, 6, 5.6, 6.3) + F(34.7, 22.5, 56, 11) + F(29.3, 28.8, -62, 11) + F(29.3, 16, -44, 10) + F(34.7, 10.5, 28, 8);
    if (st === 5) t = pousse(51.5, 0.55) + canne(21.5, 4, 4.8) + F(19.2, 35.5, -62, 10) + F(19.2, 29.5, -36, 10) + F(23.8, 24.5, 24, 8) + canne(43, 6, 5, 6) + F(45.4, 29.5, 60, 11) + F(45.4, 23.5, 38, 10) + F(40.6, 17.5, -30, 9) + F(45.4, 12, 22, 8) +
      canne(32, 7, 5.8, 6.2) + F(34.8, 28.7, 58, 10) + F(29.2, 22.5, -60, 11) + F(34.8, 16.3, 44, 10) + F(29.2, 10.1, -40, 9) + F(34.8, 4.6, 26, 7);
    return terre(st) + herbe(10, 51, 0.9) + (st < 5 ? herbe(55, 50.5, 0.8) : '') + tige(t);
  }

  function fougere(st) {
    const PO = '#7f9fc4', PD = '#5f80a8', PR = '#a3bddb';
    const pot = `<rect x="18.5" y="42" width="27" height="5.2" rx="2" fill="${PR}"/>` + f('M21 47H43L40.6 57.5Q40.2 59.5 38.2 59.5H25.8Q23.8 59.5 23.4 57.5Z', PO) +
      f('M37.5 47H43L40.6 57.5Q40.2 59.5 38.2 59.5H36Z', PD) + f('M21 47H43L42.7 48.6H21.3Z', PD, 'opacity=".55"');
    const fronde = (ang, len) => {
      let p = s(`M0 0V${-len}`, V1, 1.3);
      for (let t = 0.16; t < 0.97; t += 0.115) { const l = len * 0.3 * (1.08 - t * 0.85), y = -len * t; p += feuille(0, y, -64, l, l * 0.3, V2, V3) + feuille(0, y, 64, l, l * 0.3, V2, V3); }
      return anim('m-ondule', 32, 44, g(`translate(32 44) rotate(${ang})`, p + feuille(0, -len + 1, 0, len * 0.09, len * 0.03, V2, V3)), (ang + 90) / 28);
    };
    const crosse = (x, hh, sens = 1) => g(`translate(${x} 44) scale(${sens} 1)`, s(`M0 0V${-hh}c0 -5.4 -7.6 -5.4 -7.6 -0.4c0 3.6 5 3.6 5 0.4c0 -1.8 -2.4 -1.8 -2.4 -0.2`, V2, 1.9));
    let t = '';
    if (st === 1) t = crosse(30, 6) + crosse(35.5, 3, -1);
    if (st === 2) t = fronde(-22, 17) + crosse(35, 9, -1) + crosse(29, 4);
    if (st === 3) t = fronde(-42, 21) + fronde(36, 20) + fronde(-4, 26) + crosse(37, 7, -1);
    if (st === 4) t = fronde(-64, 22) + fronde(60, 22) + fronde(-34, 28) + fronde(30, 27) + fronde(-2, 33);
    if (st === 5) t = fronde(-82, 22) + fronde(80, 22) + fronde(-58, 28) + fronde(56, 28) + fronde(-30, 33) + fronde(28, 33) + fronde(-1, 38) + crosse(27.5, 5) + crosse(36.5, 4, -1);
    return ombre(17) + tige(t) + pot;
  }

  function arcEnCiel(st) {
    const COUL = ['#5b8fd9', '#7cc3a8', '#f6c453', '#f6a85c', '#ee7f66'], Y = 49;
    const R = (k) => 7 + k * 4.9;
    let p = '';
    for (let k = st - 1; k >= 0; k--) p += `<path d="M${32 - R(k)} ${Y}A${R(k)} ${R(k)} 0 0 1 ${32 + R(k)} ${Y}" fill="none" stroke="${COUL[k]}" stroke-width="5.2"/>`;
    const nuage = (x, k = 1) => anim('m-derive', x, Y, autour(x, Y + 3, k, c(x - 5, Y + 3, 4.6, '#c9dcec') + c(x + 5.4, Y + 3.4, 4, '#c9dcec') + c(x, Y, 6, '#dbe9f4') + c(x - 5.6, Y + 2.4, 4.2, '#dbe9f4') + c(x + 5, Y + 2.6, 3.8, '#dbe9f4') + `<rect x="${x - 6}" y="${Y + 2}" width="12" height="5" fill="#dbe9f4"/>`), x / 9);
    const d = R(st - 1);
    const soleil = st === 5 ? anim('m-tourne', 53, 11, [0, 45, 90, 135, 180, 225, 270, 315].map((a) => g(`rotate(${a} 53 11)`, s('M53 3.2V1', '#f6c453', 1.6))).join('')) + c(53, 11, 5.2, '#f6c453') + c(51.6, 9.6, 1.6, '#fbe19c') : '';
    return ombre(8 + d) + soleil + p + nuage(32 - d, 0.62 + st * 0.07) + nuage(32 + d, 0.56 + st * 0.07) + (st >= 4 ? etoile(10, 16, 2.2, '#f6c453') : '') + (st === 5 ? etoile(20, 7, 1.6, '#f6c453') : '');
  }

  function mosaique(st) {
    const PAL = ['#5b8fd9', '#f29c6b', '#7cc3a8', '#b592e0', '#ee88a9'], q3 = Math.sqrt(3);
    const an1 = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], coins = an1.map(([q, r]) => [2 * q, 2 * r]), aretes = [[1, 1], [-1, 2], [-2, 1], [-1, -1], [1, -2], [2, -1]];
    const cellules = [[[0, 0]], [[0, 0], [1, 0], [0, 1]], [[0, 0], ...an1], [[0, 0], ...an1, ...aretes], [[0, 0], ...an1, ...coins, ...aretes]][st - 1];
    const R = [15, 10.5, 8.6, 7.2, 6.3][st - 1];
    const pts = cellules.map(([q, r]) => [R * q3 * (q + r / 2), R * 1.5 * r, q, r]);
    const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const hex = (x, y, rr, col) => {
      const v = [0, 1, 2, 3, 4, 5].map((k) => [x + rr * Math.cos((Math.PI / 180) * (60 * k - 90)), y + rr * Math.sin((Math.PI / 180) * (60 * k - 90))]);
      const P = (a) => a.map(([px, py]) => `${px.toFixed(2)} ${py.toFixed(2)}`).join('L');
      return f(`M${P(v)}Z`, col) + f(`M${P([v[5], v[0], v[1], [x, y]])}Z`, '#fff', 'opacity=".28"') + f(`M${P([v[2], v[3], v[4], [x, y]])}Z`, '#000', 'opacity=".08"');
    };
    return ombre(16) + pts.map(([x, y, q, r]) => anim('m-vague', 32 + x - mx, 31 + y - my, hex(32 + x - mx, 31 + y - my, R - 0.7, q === 0 && r === 0 ? '#f6c453' : PAL[(((q * 2 + r * 3) % 5) + 5) % 5]), 3.2 - Math.hypot(x - mx, y - my) / 9)).join('') +
      (st === 5 ? etoile(57, 8, 2.6, '#f6c453') + etoile(6, 52, 2, '#f6c453') : '');
  }

  /* Lieux : une quatrième famille proposée. */
  const pre = e(32, 57, 28, 4.6, '#8fc46a') + e(32, 56.2, 27, 3.8, '#a9d382');

  function phare(st) {
    const E1 = '#a9d3e0', E2 = '#c6e4ec', RO = '#9d96ad', RD = '#857d97', BL = '#f6ead8', RG = '#e2674f', BO = '#5a4034';
    const mer = e(32, 56.5, 28.5, 5, E1) + e(32, 55.8, 27.5, 4.2, E2) + s('M8 57q4 1.3 8 0M47 58q4 1.3 8 0', '#eaf6f9', 1);
    const roc = f('M15 56Q17 47.5 26 46.5H38Q47 47.5 49 56Q32 58.5 15 56Z', RO) + f('M38 46.5Q47 47.5 49 56Q44 57 40 57.2Q43 51 38 46.5Z', RD);
    const hw = (y) => 4.6 + (3.6 * (y - 18)) / 29;
    const bande = (y1, y2, col) => f(`M${32 - hw(y2)} ${y2}L${32 - hw(y1)} ${y1}H${32 + hw(y1)}L${32 + hw(y2)} ${y2}Z`, col);
    const tour = (haut) => { let p = ''; const ys = [47, 41.2, 35.4, 29.6, 23.8, 18]; for (let i = 0; i < 5 && ys[i + 1] >= haut; i++) p += bande(ys[i + 1], ys[i], i % 2 ? BL : RG); return p + f(`M${32 + hw(47) * 0.35} 47L${32 + hw(haut) * 0.35} ${haut}H${32 + hw(haut)}L${32 + hw(47)} 47Z`, '#000', 'opacity=".1"'); };
    const porte = f('M30 47V43.6Q30 41.6 32 41.6Q34 41.6 34 43.6V47Z', BO);
    const galerie = `<rect x="25" y="16.6" width="14" height="2.2" rx="0.8" fill="${BO}"/>`;
    const lanterne = (allumee) => `<rect x="28" y="9.6" width="8" height="7.2" fill="${allumee ? '#f6c453' : '#cfe3ee'}"/>` + s('M32 9.6V16.8', allumee ? '#fbe19c' : '#eaf4f9', 0.9) + f('M26.4 10L32 4L37.6 10Z', RG) + c(32, 3.6, 1.1, BO);
    const echafaud = (y) => s(`M${32 - hw(y) - 1.5} ${y}V${y - 5}M${32 + hw(y) + 1.5} ${y}V${y - 5}`, BO, 1.2);
    if (st === 1) return mer + roc + tour(41.2) + porte + echafaud(41.2);
    if (st === 2) return mer + roc + tour(29.6) + porte + echafaud(29.6);
    if (st === 3) return mer + roc + tour(18) + porte + galerie + c(32, 30, 1.6, BO);
    if (st === 4) return mer + roc + tour(18) + porte + galerie + c(32, 30, 1.6, BO) + lanterne(false);
    return mer + roc + anim('m-faisceau', 28, 13, f('M28 13.2L1 4V20Z', '#f6c453', 'opacity=".5"')) + anim('m-faisceau', 36, 13, f('M36 13.2L63 4V20Z', '#f6c453', 'opacity=".5"'), 2.5) + tour(18) + porte + galerie + c(32, 30, 1.6, '#f6c453') + lanterne(true) +
      s('M9 30q2.4 -2.6 4.6 0q2.2 -2.6 4.6 0', BO, 1.2) + etoile(54, 30, 2.2, '#f6c453');
  }

  /* ───────── Ajouts du 3e tour ───────── */
  const rect = (x, y, w, h, col, rx = 0, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${col}" ${x2}/>`;
  const OR = '#f6c453', PIERRE = '#ddd0bd', PIERRE2 = '#c2b39f', BOIS = '#8a5f43';
  const merLieu = e(32, 56.5, 28.5, 5, '#a9d3e0') + e(32, 55.8, 27.5, 4.2, '#c6e4ec') + s('M8 57q4 1.3 8 0M47 58q4 1.3 8 0', '#eaf6f9', 1);
  const fleurette = (x, y, col) => s(`M${x} ${y + 5}V${y}`, V1, 1.1) + c(x, y, 2, col) + c(x, y, 0.8, '#fbe19c');

  function herisson(st) {
    const H1 = '#8a5f43', H2 = '#b08660', CR = '#f3d9a4', CR2 = '#dcb878';
    const piquants = (cx, cy, rx, ry, a0, a1, pas) => {
      let p = '', q = '';
      for (let a = a0; a <= a1; a += pas) {
        const P = (ang, k) => `${(cx + rx * k * Math.cos((ang * Math.PI) / 180)).toFixed(1)} ${(cy + ry * k * Math.sin((ang * Math.PI) / 180)).toFixed(1)}`;
        p += f(`M${P(a - pas * 0.62, 0.97)}L${P(a, 1.2)}L${P(a + pas * 0.62, 0.97)}Z`, H1);
        q += f(`M${P(a + pas / 2 - 5, 0.6)}L${P(a + pas / 2, 0.8)}L${P(a + pas / 2 + 5, 0.6)}Z`, H2) + f(`M${P(a - 6, 0.3)}L${P(a, 0.48)}L${P(a + 6, 0.3)}Z`, H2);
      }
      return p + '|' + q;
    };
    if (st <= 2) {
      const [p, q] = piquants(33, 38, 16.5, 16.5, 0, 345, 15).split('|');
      const tete = st === 1
        ? e(24, 47, 8, 5.6, CR, -18) + yeuxClos(21.5, 27.5, 46, 1.7) + c(17, 49.6, 1.5, ENCRE)
        : e(13, 54.6, 3.6, 1.9, CR2) + e(27, 57, 3.6, 1.9, CR2) + f('M27 53C16 55 8 50 5.5 44.5C11 40 19 37.5 26 39C30 44 30 49 27 53Z', CR) + c(22.5, 39.5, 3, H2) + joues(13.5, 21, 48.5) + yeux(13.5, 20.5, 45, 1.7) + anim('m-fremit', 6, 44.8, c(6, 44.8, 1.7, ENCRE)) + sourire(11.5, 49.6, 1.8);
      return ombre(20) + p + c(33, 38, 16.5, H1) + q + tete;
    }
    const [p, q] = piquants(36, 54, 20, 23, 192, 348, 15.6).split('|');
    const dos = (st >= 4 ? feuille(40, 30, 28, 11, 4.4, V2, V3) : '') +
      (st === 5 ? c(27.5, 27.5, 5, '#ee7f66') + c(26, 26, 1.5, '#f7ab95') + s('M27.5 23V20.5', BOIS, 1.2) + feuille(27.5, 21.5, 60, 4.5, 1.8, V2, V3) +
        [0, 72, 144, 216, 288].map((a, k) => g(`rotate(${a} 50 37)`, e(50, 34.6, 1.8, 2.5, k % 2 ? '#f9b9cb' : '#f27ea0'))).join('') + c(50, 37, 1.4, OR) : '');
    return ombre(24) + p + f('M16 54A20 23 0 0 1 56 54Z', H1) + q + dos + e(23, 55.6, 3.8, 1.9, CR2) + e(46, 55.6, 3.8, 1.9, CR2) +
      f('M25 54.5C13 55.5 6 51.5 3.5 46.5C9 42 17 39 25 40C29.5 45 29 50.5 25 54.5Z', CR) + c(22, 40.5, 3.2, H2) + c(22, 40.8, 1.6, CR2) + joues(13, 20, 50) +
      (st === 5 ? yeuxRieurs(12.5, 19.5, 46.5, 1.8) + f('M9 50.2Q11.5 53.4 14 50.2Z', ENCRE) : yeux(12.5, 19.5, 46.2, 1.7) + sourire(11, 50.6, 1.8)) + anim('m-fremit', 4, 46.8, c(4, 46.8, 1.8, ENCRE)) +
      (st === 5 ? etoile(8, 22, 2.4, OR) + etoile(57, 20, 1.8, OR) : '');
  }

  function moulin(st) {
    const T1 = '#e2674f', T2 = '#c24f3b', hw = (y) => 6.6 + (4.6 * (y - 26)) / 29;
    const tour = (haut) => f(`M${32 - hw(55)} 55L${32 - hw(haut)} ${haut}H${32 + hw(haut)}L${32 + hw(55)} 55Z`, PIERRE) + f(`M${32 + hw(55) * 0.3} 55L${32 + hw(haut) * 0.3} ${haut}H${32 + hw(haut)}L${32 + hw(55)} 55Z`, PIERRE2) +
      s(`M${32 - hw(48)} 48H${32 - 1}M${32 - 3} 41H${32 + hw(41) * 0.3}`, PIERRE2, 0.9);
    const porte = f('M29.4 55V49.4Q29.4 46.8 32 46.8Q34.6 46.8 34.6 49.4V55Z', BOIS);
    const coiffe = f('M24.4 26.8Q24.4 15 32 15Q39.6 15 39.6 26.8Z', T1) + f('M32 15Q39.6 15 39.6 26.8H35Q36 19.5 32 15Z', T2);
    const aile = (ang, toile) => g(`rotate(${ang} 32 23)`, s('M32 23V2.5', BOIS, 1.3) + (toile ? rect(32.9, 3.6, 6, 14.6, '#efdcbd', 0.8) + s('M32.9 8.4H38.9M32.9 13.2H38.9', '#d4b98f', 0.8) : s('M32 4.4H38M32 10.6H38M32 16.8H38M38 4.4V16.8', BOIS, 0.9)));
    const ailes = (toile, n) => anim('m-tourne', 32, 23, [20, 110, 200, 290].slice(0, n).map((a) => aile(a, toile)).join('')) + c(32, 23, 1.9, BOIS);
    const fen = (allumee) => rect(30.2, 34, 3.6, 4.6, allumee ? OR : '#bcd8e6', 1.6);
    if (st === 1) return pre + tour(44) + porte + s(`M${32 - hw(44) - 1.5} 44V38.5M${32 + hw(44) + 1.5} 44V38.5`, BOIS, 1.2);
    if (st === 2) return pre + tour(26.5) + porte + fen(false);
    if (st === 3) return pre + tour(26.5) + porte + fen(false) + coiffe + c(32, 23, 1.9, BOIS);
    if (st === 4) return pre + herbe(9, 56.5, 0.9) + tour(26.5) + porte + fen(false) + coiffe + ailes(false, 4);
    return pre + tour(26.5) + porte + fen(true) + coiffe + ailes(true, 4) + fleurette(51, 50.5, '#ee88a9') + fleurette(55, 52.4, OR) + fleurette(10, 51.5, '#b592e0') + fleurette(14, 53, '#ee7f66') + etoile(55, 12, 2.2, OR);
  }

  function pont(st) {
    const riviere = e(32, 54.5, 29, 6.4, '#a9d3e0') + e(32, 53.8, 28, 5.6, '#c6e4ec') + s('M17 56q3 1.2 6 0M40 57q3 1.2 6 0', '#eaf6f9', 1);
    const rives = f('M0.5 58V46Q5 42.5 9.5 47.5Q11.5 53 7 58Z', '#8fc46a') + f('M63.5 58V46Q59 42.5 54.5 47.5Q52.5 53 57 58Z', '#8fc46a') + f('M0.5 51V46Q5 42.5 9.5 47.5Q5 46 0.5 51Z', '#a9d382') + f('M63.5 51V46Q59 42.5 54.5 47.5Q59 46 63.5 51Z', '#a9d382');
    const corps = 'M5 35H59V51H54.5V47A9.25 9.25 0 0 0 36 47V51H28V47A9.25 9.25 0 0 0 9.5 47V51H5Z';
    const moitie = 'M5 35H36V51H28V47A9.25 9.25 0 0 0 9.5 47V51H5Z';
    const joints = s('M5 39.5H59M14 35V39.5M24 35V39.5M32 39.5V44M40 35V39.5M50 35V39.5', PIERRE2, 0.8);
    const parapet = rect(4, 31, 56, 4.2, PIERRE2, 1.2) + s('M10 31V35M18 31V35M26 31V35M38 31V35M46 31V35M54 31V35', PIERRE, 0.9);
    const lampe = (x, on) => s(`M${x} 31V22.5`, '#5a4034', 1.3) + c(x, 21, 2.4, on ? OR : '#cfe3ee') + (on ? anim('m-scintille', x, 21, c(x, 21, 4.6, OR, 'opacity=".4"'), x / 20) : '');
    if (st === 1) return riviere + rives + rect(5, 42, 4.5, 9, PIERRE, 0.6) + rect(54.5, 42, 4.5, 9, PIERRE, 0.6) + rect(28, 45, 8, 6, PIERRE, 0.6) + rect(28, 45, 8, 1.6, PIERRE2) + s('M29.5 45V40M34.5 45V40', BOIS, 1.1);
    if (st === 2) return riviere + rives + rect(54.5, 40, 4.5, 11, PIERRE, 0.6) + f(moitie, PIERRE) + s('M5 39.5H36M14 35V39.5M24 35V39.5', PIERRE2, 0.8) + s('M37.5 35V30M44 37H52', BOIS, 1.1);
    if (st === 3) return riviere + rives + f(corps, PIERRE) + joints;
    if (st === 4) return riviere + rives + f(corps, PIERRE) + joints + parapet + lampe(12, false) + lampe(52, false);
    return riviere + rives + f(corps, PIERRE) + joints + parapet + lampe(12, true) + lampe(52, true) +
      anim('m-derive', 45, 53, f('M40.5 53H50L48.2 55.6H42.3Z', '#ee7f66') + f('M45.4 52.6V46L49.6 52.6Z', '#fff6ea') + s('M45.2 53V45.6', BOIS, 0.8)) + fleurette(3, 40.5, '#ee88a9') + fleurette(61, 40, OR) + etoile(32, 14, 2.6, OR) + etoile(22, 22, 1.6, OR);
  }

  function ile(st) {
    const SA = '#f0d9a8', SA2 = '#dcc08a', TR = '#a67a58';
    const rx = [13, 17, 20, 22, 23][st - 1];
    const sable = e(32, 53.5, rx, 4.6, SA2) + e(32, 52.6, rx, 4, SA);
    const butte = (w, h) => f(`M${32 - w} 52C${32 - w * 0.6} ${52 - h * 1.3} ${32 + w * 0.6} ${52 - h * 1.3} ${32 + w} 52Z`, '#8fc46a') + f(`M${32 - w * 0.7} 51C${32 - w * 0.4} ${52 - h} ${32 + w * 0.2} ${52 - h} ${32 + w * 0.4} 51Z`, '#a9d382');
    const palmier = (x, y, h, pench, k = 1) => {
      const tx = x + pench, ty = y - h;
      return anim('m-palme', x, y, s(`M${x} ${y}Q${x + pench * 0.2} ${y - h * 0.6} ${tx} ${ty}`, TR, 2.4 * k) + [-112, -62, -14, 34, 84, 122].map((a, i) => feuille(tx, ty, a, (i % 2 ? 12 : 10.5) * k, 3.4 * k, i % 2 ? V2 : V1, i % 2 ? V3 : V2)).join('') + c(tx - 1.2 * k, ty + 1.2 * k, 1.5 * k, BOIS) + c(tx + 1.4 * k, ty + 1.6 * k, 1.5 * k, BOIS), x / 12);
    };
    if (st === 1) return merLieu + sable + f('M27 51.5q3 -4 6 0Z', '#f7ab95') + s('M36.5 51.5V47', V1, 1.3) + feuille(36.5, 47.6, -50, 5, 2.2, V2, V3) + feuille(36.5, 47.6, 50, 5, 2.2, V2, V3);
    if (st === 2) return merLieu + sable + butte(9, 5) + s('M32 48.5V39', TR, 1.8) + feuille(32, 40, -70, 8, 2.8, V2, V3) + feuille(32, 40, 60, 8, 2.8, V2, V3) + feuille(32, 39.5, -8, 8, 2.8, V1, V2);
    if (st === 3) return merLieu + sable + butte(12, 6) + palmier(31, 48, 20, 3, 0.9) + e(43, 51.6, 2.6, 1.6, '#b9b3c6');
    if (st === 4) return merLieu + sable + butte(14, 7) + palmier(38, 48.5, 17, 6, 0.8) + palmier(28, 47.5, 27, -3) + e(46.5, 52, 2.8, 1.7, '#b9b3c6') + fleurette(18, 47.5, '#ee88a9');
    return merLieu + sable + butte(15, 7.5) + palmier(39.5, 48.5, 20, 7, 0.85) + palmier(27.5, 47.5, 31, -3, 1.08) + e(47.5, 52.2, 2.8, 1.7, '#b9b3c6') + fleurette(17, 47.5, '#ee88a9') + fleurette(21, 49, OR) +
      c(54, 12, 4.6, OR) + c(52.8, 10.8, 1.4, '#fbe19c') + s('M6 26q2.2 -2.4 4.2 0q2 -2.4 4.2 0', '#5a4034', 1.1) + f('M5 57.5H13L11.6 59.8H6.6Z', '#ee7f66') + f('M9.2 57V51.6L12.6 57Z', '#fff6ea');
  }

  function montagne(st) {
    const M1 = '#9aa9bd', M2 = '#7d8da3', M3 = '#bcc8d6';
    const pts = [[13, 56], [25, 51], [19.5, 45], [31, 39.5], [26, 32.5], [34, 26], [30.5, 18.5], [32, 10.5]];
    const n = [2, 4, 5, 7, 8][st - 1], fin = pts[n - 1];
    const sapin = (x, y, k = 1) => s(`M${x} ${y}V${y - 3 * k}`, BOIS, 1.1) + f(`M${x - 3.4 * k} ${y - 2.4 * k}L${x} ${y - 9 * k}L${x + 3.4 * k} ${y - 2.4 * k}Z`, V1) + f(`M${x - 2.6 * k} ${y - 6 * k}L${x} ${y - 11.5 * k}L${x + 2.6 * k} ${y - 6 * k}Z`, V2);
    const fanion = st === 5
      ? s('M32 10.5V1.5', BOIS, 1.3) + anim('m-fanion', 32.6, 4, f('M32.6 1.6L40.5 4L32.6 6.6Z', '#ee7f66'))
      : s(`M${fin[0]} ${fin[1]}V${fin[1] - 6}`, BOIS, 1.1) + anim('m-fanion', fin[0] + 0.5, fin[1] - 4.4, f(`M${fin[0] + 0.5} ${fin[1] - 6}L${fin[0] + 5.2} ${fin[1] - 4.4}L${fin[0] + 0.5} ${fin[1] - 2.8}Z`, '#ee7f66'));
    return e(32, 57, 29, 3.6, '#8fc46a') + f('M1 57L15 31L29 57Z', M3) + f('M15 31L29 57H20Z', M1, 'opacity=".5"') + f('M4 57L32 10L60 57Z', M1) + f('M32 10L60 57H40Z', M2) +
      f('M32 10L39.4 22.4L35.6 20.4L32 24.4L28.4 20.4L24.6 22.4Z', '#fff') + f('M32 10L39.4 22.4L35.6 20.4L32 24.4Z', '#e3ebf3') +
      `<path d="M${pts.slice(0, n).map((p) => p.join(' ')).join('L')}" fill="none" stroke="#fff6ea" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.2 3.4"/>` +
      sapin(52, 57.5, 0.95) + sapin(57, 58, 0.7) + sapin(7, 58, 0.8) + fanion + (st >= 4 ? c(53, 12, 4.4, OR) + c(51.8, 10.8, 1.3, '#fbe19c') : '') + (st === 5 ? etoile(17, 14, 2.4, OR) + etoile(45, 6, 1.6, OR) : '');
  }

  function voilier(st) {
    const C1 = '#4474bb', C2 = '#365f9d', LI = '#fff6ea', V_1 = '#fbe7b0', V_2 = '#f6c453', F1 = '#f7ab95', F2 = '#ee7f66';
    const coque = f('M8.5 43H55.5L51 51.6Q50 53.6 47.4 53.6H18.6Q15.4 53.6 14 51Z', C1) + f('M43 43H55.5L51 51.6Q50 53.6 47.4 53.6H40Q44 49 43 43Z', C2) + f('M8.5 43H55.5L54.4 45.5H9.9Z', LI) +
      c(22, 48.6, 1.3, LI) + c(29, 48.6, 1.3, LI) + c(36, 48.6, 1.3, LI);
    const mat = s('M31 43V7.5', BOIS, 1.7);
    const grandVoile = f('M33 10.5L52.5 39.5H33Z', V_1) + f('M33 10.5L39.5 39.5H33Z', V_2, 'opacity=".55"') + s('M33.4 30.5H46.4M33.4 21.5H40.4', V_2, 0.9);
    const foc = f('M29 14L11.5 39.5H29Z', F1) + f('M29 14L23.5 39.5H29Z', F2, 'opacity=".6"');
    const fanion = f('M31.7 7.6L39 5.5L31.7 3.2Z', '#ee7f66');
    const cale = e(32, 57.6, 27.5, 3.8, '#dcc08a') + e(32, 57, 26.5, 3.2, '#f0d9a8') + s('M19.5 58L22 53.2M44.5 58L42 53.2M16 58H26M38 58H48', BOIS, 1.5);
    const merFond = e(32, 56, 28.5, 5.4, '#a9d3e0'), merDevant = e(32, 57.6, 27.5, 4, '#c6e4ec') + s('M8 58q4 1.3 8 0M47 59q4 1.3 8 0M26 60q3 1.1 6 0', '#eaf6f9', 1);
    if (st === 1) return cale + coque + s('M57 56.6V50M59.5 56.6V52', BOIS, 1.2) + rect(5, 54.6, 7, 1.8, '#c99a6a', 0.6) + rect(6, 52.8, 7, 1.8, '#dcb888', 0.6);
    if (st === 2) return cale + mat + coque + s('M31 12H38', BOIS, 1.2);
    if (st === 3) return merFond + anim('m-tangue', 32, 54, mat + grandVoile + coque) + merDevant;
    if (st === 4) return merFond + anim('m-tangue', 32, 54, mat + grandVoile + foc + fanion + coque) + merDevant;
    return merFond + c(53, 11, 4.6, OR) + c(51.8, 9.8, 1.4, '#fbe19c') + anim('m-tangue', 32, 54, mat + grandVoile + foc + fanion + s('M31 39.5H52.5', BOIS, 1.2) + coque) + merDevant +
      s('M7 22q2.2 -2.4 4.2 0q2 -2.4 4.2 0', '#5a4034', 1.1) + etoile(13, 10, 2.2, OR) + etoile(58, 28, 1.6, OR);
  }

  /* ───────── Accessoires portés (détails 2, 3 et 6), posés sur le stade 5 de chaque compagnon ───────── */
  const pose = (x, y, k, rot, inner) => g(`translate(${x} ${y}) rotate(${rot}) scale(${k})`, inner);
  const echarpe = (x, y, w, k = 1, rot = 0) => pose(x, y, k, rot,
    f(`M${w * 0.16} 3.4l1.3 8.4l4.8 -0.9l-1.5 -8.1Z`, '#ee7f66') + s(`M${w * 0.16 + 1.9} 11.6v1.5M${w * 0.16 + 4.3} 11.2v1.5`, '#ee7f66', 0.8) +
    f(`M${-w / 2} -2.2Q0 2.6 ${w / 2} -2.2L${w / 2 + 0.4} 2.2Q0 7.2 ${-w / 2 - 0.4} 2.2Z`, '#d9534f') + s(`M${-w * 0.3} 2.6l1 3.6M${w * 0.34} 2.2l-1 3.6`, '#ee7f66', 0.8, 'opacity=".7"'));
  const lunettes = (x1, x2, y, r) => [x1, x2].map((x) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".32" stroke="#3d4a66" stroke-width="${Math.max(0.6, r * 0.34)}"/>`).join('') +
    s(`M${x1 + r} ${y}H${x2 - r}M${x1 - r} ${y - r * 0.2}l${-r * 0.7} ${-r * 0.3}M${x2 + r} ${y - r * 0.2}l${r * 0.7} ${-r * 0.3}`, '#3d4a66', Math.max(0.6, r * 0.34));
  const sacoche = (xa, ya, xb, yb, k = 1) => s(`M${xa} ${ya}L${xb} ${yb}`, '#7a5237', 1.9 * k) +
    pose(xb, yb, k, 0, rect(-6.5, -1, 13, 10, '#c98f5a', 3) + f('M-6.5 2.8V2Q-6.5 -1 -3.5 -1H3.5Q6.5 -1 6.5 2V2.8Q0 6.4 -6.5 2.8Z', '#a0693c') + c(0, 4.4, 1, OR));
  const ruban = (x, y, k = 1, rot = 0) => { const d = f('M0 0C-3 -5.4 -9.4 -5 -9.4 -0.4C-9.4 4.2 -3 3.6 0 0Z', '#ee88a9') + f('M0 0C-3 -1.2 -7 -1 -9.4 -0.4C-9.4 4.2 -3 3.6 0 0Z', '#d4628a', 'opacity=".5"') + f('M-0.8 1L-5.6 9L-2.4 8.2L0.2 3Z', '#d4628a');
    return pose(x, y, k, rot, d + g('scale(-1 1)', d) + c(0, 0.2, 1.9, '#d4628a')); };
  const papillonAcc = (x, y, k = 1, rot = 0) => { const d = anim('m-bat', 0, 0, f('M0 0C-2 -6.4 -8.4 -6.8 -8.8 -2.6C-8.8 1 -3 1.6 0 0Z', '#f6a85c') + f('M0 0C-3 0.4 -6.6 2.6 -5.6 5.6C-3.6 7 -0.8 4 0 0Z', OR) + c(-5.6, -3, 1.1, '#fbe19c'));
    return anim('m-flotte', x, y, pose(x, y, k, rot, d + g('scale(-1 1)', d) + e(0, 0.4, 0.9, 3.6, '#5a4034') + s('M-0.4 -3q-1 -2.4 -2.6 -2.8M0.4 -3q1 -2.4 2.6 -2.8', '#5a4034', 0.6))); };
  const coccinelle = (x, y, k = 1, rot = 0) => pose(x, y, k, rot, c(0, -2.7, 1.8, '#4a3b33') + e(0, 0.2, 3.5, 3.1, '#e2574c') + s('M0 -2.6V3.2', '#4a3b33', 0.6) +
    c(-1.7, -0.6, 0.75, '#4a3b33') + c(1.7, -0.6, 0.75, '#4a3b33') + c(-1.4, 1.6, 0.65, '#4a3b33') + c(1.4, 1.6, 0.65, '#4a3b33') + e(-1.5, -1.4, 0.9, 0.5, '#f29c8a', -30));
  const lune = (x, y, r) => f(`M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r} ${y}A${r * 0.78} ${r * 0.78} 0 0 1 ${x} ${y - r}Z`, OR) + c(x - r * 0.35, y + r * 0.3, r * 0.16, '#fbe19c');
  const anneau = (cx, cy, rx, ry, rot) => g(`rotate(${rot} ${cx} ${cy})`, `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${OR}" stroke-width="1.3"/>` + c(cx - rx, cy, 1.9, '#f29c6b') + c(cx + rx * 0.7, cy + ry * 0.71, 1.3, '#fbe19c'));
  const eclatsAcc = (pts) => pts.map(([x, y, r = 2.6], i) => anim('m-scintille', x, y, etoile(x, y, r, '#ee88a9'), i * 0.9)).join('');
  const guirlande = (x1, y1, x2, y2, n = 5, creux = 4.5) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + creux, COUL = ['#ee7f66', OR, '#5b8fd9', '#7cc3a8', '#ee88a9']; let p = '';
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2, py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
      p += anim('m-fanion', px, py, f(`M${px - 1.8} ${py - 0.2}L${px + 1.8} ${py - 0.2}L${px} ${py + 3.8}Z`, COUL[i % 5]), i * 0.3); }
    return s(`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, '#5a4034', 0.7) + p; };
  const lanterne = (x, y, k = 1) => anim('m-scintille', x, y, c(x, y + 0.4 * k, 5.6 * k, OR, 'opacity=".35"')) +
    pose(x, y, k, 0, s('M0 -6.4V-3.4', '#5a4034', 0.9) + rect(-2.3, -3.7, 4.6, 1.3, '#5a4034', 0.4) + rect(-2.7, -2.5, 5.4, 5.7, OR, 1.2) + rect(-0.5, -2.5, 1, 5.7, '#fbe19c') + rect(-2.3, 3, 4.6, 1.2, '#5a4034', 0.4));
  const oiseauAcc = (x, y, k = 1, sens = 1) => g(`translate(${x} ${y}) scale(${k * sens} ${k})`, f('M2.6 -3.2L7.4 -4.8L6.4 -1.4Z', '#4f8fbf') + e(0, -2.8, 3.6, 2.9, '#7fb7d9') + e(0.9, -2.5, 2.1, 1.5, '#4f8fbf', -15) + e(-1, -1.6, 2, 1.3, '#e9f4f9') +
    c(-2.6, -5.3, 2.2, '#7fb7d9') + f('M-4.5 -5.6L-6.8 -4.9L-4.5 -4.3Z', '#f2a93b') + c(-3.1, -5.6, 0.55, ENCRE) + s('M-0.7 0V-0.6M0.9 0V-0.6', '#e08a3a', 0.7));

  const MOUVEMENTS = {
    'vivant-1': 'Il respire ; la pousse sur sa tête se balance.',
    'vivant-2': 'Il respire ; ses ailes battent doucement.',
    'vivant-3': 'Il respire ; sa queue remue.',
    'vivant-4': 'Ses ailes battent ; la chrysalide se balance à sa branche.',
    'vivant-5': 'Elle respire ; la queue du têtard ondule.',
    'vivant-6': 'Il respire ; son museau frémit.',
    'plante-1': 'La tige ondule depuis son pied.',
    'plante-2': 'L’arbre oscille à peine, plus lentement.',
    'plante-3': 'Le cactus reste droit ; ses fleurs s’ouvrent et se referment un peu.',
    'plante-4': 'La fleur monte et descend avec l’eau.',
    'plante-5': 'Les cannes penchent ensemble, comme sous un vent léger.',
    'plante-6': 'Chaque fronde ondule à son rythme.',
    'abstrait-1': 'Elle tourne très lentement sur elle-même.',
    'abstrait-2': 'Les étoiles scintillent l’une après l’autre.',
    'abstrait-3': 'Il pulse ; ses éclats scintillent.',
    'abstrait-4': 'Il pulse à peine ; les pierres ne bougent pas, exprès.',
    'abstrait-5': 'Les nuages dérivent ; les rayons du soleil tournent.',
    'abstrait-6': 'Une vague de lumière part du centre.',
    'lieu-1': 'Les deux faisceaux s’allument tour à tour.',
    'lieu-2': 'Les ailes tournent.',
    'lieu-3': 'Les lampes scintillent ; le petit bateau va et vient.',
    'lieu-4': 'Les palmiers se balancent.',
    'lieu-5': 'Le fanion flotte.',
    'lieu-6': 'Il tangue sur l’eau.',
  };

  /* ───────── Séries complètes : 3 accessoires propres à chaque compagnon, 2 couleurs, 3 décors par famille ───────── */
  const noeudPap = (x, y, k = 1, col = '#d9534f', col2 = '#b9403d') => pose(x, y, k, 0, f('M0 0L-6 -3.6V3.6Z', col) + f('M0 0L6 -3.6V3.6Z', col) + f('M0 0L-6 1V3.6Z', col2, 'opacity=".6"') + f('M0 0L6 1V3.6Z', col2, 'opacity=".6"') + c(0, 0, 1.7, col2));
  const fleurMini = (x, y, col, k = 1) => [0, 72, 144, 216, 288].map((a) => g(`rotate(${a} ${x} ${y})`, e(x, y - 1.7 * k, 1.2 * k, 1.7 * k, col))).join('') + c(x, y, 0.9 * k, '#fbe19c');
  const bouee = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff6ea" stroke-width="${r * 0.8}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e2574c" stroke-width="${r * 0.8}" stroke-dasharray="${r * 0.785} ${r * 0.785}"/>`;
  const SERIES = {
    'vivant-1': [['Écharpe rayée', echarpe(32, 43, 30)], ['Sacoche', sacoche(44.5, 36, 18, 45.5)], ['Lunettes rondes', lunettes(26, 38, 31, 4.6)]],
    'vivant-2': [
      ['Nœud papillon', noeudPap(32, 43, 0.95)],
      ['Brin fleuri au bec', s('M33.5 36Q40 36.5 46.5 32.5', V1, 1.2) + feuille(40, 36, 60, 5, 2, V2, V3) + feuille(43.5, 34.6, -10, 5, 2, V2, V3) + fleurMini(47.5, 31.5, '#ee88a9', 1.15)],
      ['Lunettes d’aviateur', s('M17.5 25.5Q32 20.5 46.5 25.5', '#7a5237', 1.5) + [27.4, 36.6].map((x) => `<circle cx="${x}" cy="24" r="3.5" fill="#bfe0ee" stroke="#7a5237" stroke-width="1.3"/>`).join('') + c(26.4, 23, 0.9, '#fff') + c(35.6, 23, 0.9, '#fff') + s('M30.9 24H33.1', '#7a5237', 1.3)]],
    'vivant-3': [
      ['Bandana', f('M23.5 34.2Q32 38.6 40.5 34.2L32.6 46Z', '#3fa98a') + f('M32 37.6L40.5 34.2L32.6 46Z', '#2f8a70', 'opacity=".6"') + c(29, 38.6, 0.7, '#fff6ea') + c(33, 41.4, 0.7, '#fff6ea') + c(35.6, 37.8, 0.7, '#fff6ea') + c(24, 34.6, 1.5, '#2f8a70')],
      ['Béret', g('rotate(-10 31 10)', e(31, 10.4, 9.6, 3.9, '#3d4a66') + e(29, 9.4, 4.6, 1.5, '#55648a') + s('M31 6.8V4.8', '#3d4a66', 1.3))],
      ['Panier de pommes', s('M25.5 51.5Q32 42.5 38.5 51.5', '#a0693c', 1.4) + c(29, 50.6, 2.6, '#ee7f66') + c(34.6, 50.4, 2.6, '#e2574c') + c(31.8, 49.2, 2.4, '#f29c6b') + f('M24.5 51.5H39.5L37.8 58Q37.5 59 36.4 59H27.6Q26.5 59 26.2 58Z', '#d9a45f') + s('M25.6 54H38.4M26.4 56.6H37.6M29 51.6V59M32 51.6V59M35 51.6V59', '#b9823f', 0.6)]],
    'vivant-4': [
      ['Haut-de-forme', pose(32, 18.6, 0.62, -8, rect(-5.6, -1, 11.2, 1.8, '#3d4a66', 0.8) + rect(-3.6, -8.6, 7.2, 8, '#3d4a66', 0.8) + rect(-3.6, -3.4, 7.2, 1.7, '#d9534f'))],
      ['Nœud papillon', noeudPap(32, 25.6, 0.55, '#f6c453', '#d5ae52')],
      ['Traînée de paillettes', [[10, 52, 2.6], [18, 57.5, 1.8], [5, 44, 1.8], [54, 57, 2.4], [59.5, 49, 1.8], [46, 60, 1.4]].map(([x, y, r], i) => anim('m-scintille', x, y, etoile(x, y, r, i % 2 ? '#ee88a9' : OR), i * 0.6)).join('')]],
    'vivant-5': [
      ['Couronne', f('M26.6 27.6L25.4 19.8L29.4 23.4L32 18.4L34.6 23.4L38.6 19.8L37.4 27.6Z', OR) + f('M32 18.4L34.6 23.4L38.6 19.8L37.4 27.6H32Z', '#d5ae52', 'opacity=".55"') + c(32, 25, 1, '#e2574c') + c(28.4, 25.4, 0.7, '#5b8fd9') + c(35.6, 25.4, 0.7, '#5b8fd9')],
      ['Feuille-parapluie', s('M51 33.5Q50.5 20 48.5 10', V1, 1.5) + f('M34.5 12.5Q47 -2.5 62 10.5Q57.5 9 55 11.6Q51.5 8.6 48.5 11.4Q45 8.8 41.5 12Q38 10 34.5 12.5Z', V2) + f('M48.5 3.4Q56 4 62 10.5Q57.5 9 55 11.6Q51.5 8.6 48.5 11.4Z', V1, 'opacity=".5"')],
      ['Collier de fleurs', s('M21.5 41.5Q32 49.5 42.5 41.5', V1, 0.8) + fleurMini(23.4, 43, '#ee88a9', 1.1) + fleurMini(27.6, 45.2, OR, 1.1) + fleurMini(32, 46, '#b592e0', 1.1) + fleurMini(36.4, 45.2, OR, 1.1) + fleurMini(40.6, 43, '#ee88a9', 1.1)]],
    'vivant-6': [
      ['Bonnet à pompon', f('M7.5 43.4Q8 32.5 16.5 32.5Q24.6 33 25 42Q16 39.6 7.5 43.4Z', '#5b8fd9') + f('M16.5 32.5Q24.6 33 25 42Q21 40.8 17.5 40.6Q19.5 36 16.5 32.5Z', '#4474bb', 'opacity=".6"') + f('M6.8 44.6Q16 40.2 25.6 43L25 40.4Q16 37.6 7.2 41.8Z', '#fff6ea') + c(12, 31.6, 2.6, '#fff6ea')],
      ['Champignon sur le dos', rect(41.8, 27.5, 3.4, 5.5, '#fff6ea', 1.2) + f('M36.6 28Q37 20.5 43.5 20.5Q50 20.5 50.4 28Q43.5 29.6 36.6 28Z', '#e2574c') + c(41, 24.4, 1, '#fff6ea') + c(45.6, 23.4, 0.9, '#fff6ea') + c(47.4, 26.4, 0.8, '#fff6ea') + c(39, 26.8, 0.7, '#fff6ea')],
      ['Petit sac à dos', s('M33.5 37Q31 44 34 51', '#7a5237', 1.3) + rect(33.5, 41.5, 10.5, 10.5, '#3fa98a', 3) + f('M33.5 45V44.5Q33.5 41.5 36.5 41.5H41Q44 41.5 44 44.5V45Q38.7 47.6 33.5 45Z', '#2f8a70') + rect(36.3, 47.6, 5, 2.8, '#2f8a70', 1) + c(38.8, 45.6, 0.8, OR)]],
    'plante-1': [
      ['Ruban noué', ruban(32, 23.5, 0.78), true],
      ['Abeille', anim('m-flotte', 51, 9, e(49.5, 6.4, 2.6, 1.7, '#dbe9f4', -30) + e(52.6, 6, 2.6, 1.7, '#eaf4f9', 24) + e(51, 9.4, 3.8, 2.8, OR) + s('M49.8 7V11.8M52.2 6.9V11.9', '#4a3b33', 1) + c(47.6, 9.2, 1.5, '#4a3b33') + s('M54.8 9.6L56.2 9.8', '#4a3b33', 0.8))],
      ['Tuteur', s('M37 50V19.5', '#c99a6a', 1.5) + s('M37 19.5V21', '#a67a58', 1.5) + s('M31.6 34.5Q34.5 36.4 37.4 34.5M31.6 27Q34.5 28.8 37.4 27', '#e8c98a', 1)]],
    'plante-2': [
      ['Balançoire', anim('m-palme', 49, 36, s('M45.6 35.5V47.4M52.6 34.5V47.4', '#c99a6a', 0.8) + rect(44, 47, 10.2, 1.8, '#a0693c', 0.7))],
      ['Nichoir', s('M19.5 21V25', '#7a5237', 0.7) + rect(16.2, 27, 6.6, 6.6, '#f1e2c8', 0.6) + f('M14.8 27.6L19.5 23.4L24.2 27.6Z', '#e2674f') + c(19.5, 30, 1.3, '#5a4034') + s('M19.5 32V33.4', '#7a5237', 0.8)],
      ['Lampions', (() => { const P = [[13, 30, '#ee7f66'], [20.5, 33.4, OR], [28.5, 35, '#5b8fd9'], [36.5, 35, '#ee88a9'], [44, 33.6, '#7cc3a8'], [51, 30.4, OR]];
        return s('M9 26Q32 41 55 26.5', '#5a4034', 0.6) + P.map(([x, y, col], i) => anim('m-scintille', x, y + 2, e(x, y + 2, 1.9, 2.3, col) + rect(x - 0.8, y - 0.6, 1.6, 0.8, '#5a4034', 0.2), i * 0.5)).join(''); })()]],
    'plante-3': [
      ['Chapeau de paille', e(32, 15.6, 11.5, 2.8, '#e8c98a') + f('M25 15.6Q25.4 8 32 8Q38.6 8 39 15.6Q32 17.2 25 15.6Z', '#f1dba6') + f('M25.2 13.6Q32 15.4 38.8 13.6L39 15.6Q32 17.2 25 15.6Z', '#e2574c') + e(36.5, 16.6, 6.6, 1.2, '#cfae6c', 0, 'opacity=".6"')],
      ['Lunettes de soleil', rect(26.2, 23.4, 5.2, 4.2, '#3d4a66', 1.8) + rect(32.6, 23.4, 5.2, 4.2, '#3d4a66', 1.8) + s('M31.2 24.6H32.8M26.2 24.4L24.4 23.6M37.8 24.4L39.6 23.6', '#3d4a66', 1) + s('M27.4 24.6L28.6 26M33.8 24.6L35 26', '#8fa0c4', 0.7)],
      ['Nœud sur le pot', ruban(32, 44.8, 0.9)]],
    'plante-4': [
      ['Libellule', anim('m-flotte', 12, 17, g('rotate(-25 12 17)', e(9, 14.6, 4.4, 1.6, '#bfe0ee', 24) + e(15, 14.6, 4.4, 1.6, '#bfe0ee', -24) + e(9.4, 18, 3.6, 1.3, '#dcecf5', -14) + e(14.6, 18, 3.6, 1.3, '#dcecf5', 14) + s('M12 14V25', '#3fa98a', 1.5) + c(12, 13.4, 1.5, '#2f8a70')))],
      ['Gouttes de rosée', [[24, 27.5, 1.6], [40.5, 23.5, 1.4], [33, 17.5, 1.2], [14.5, 50, 1.3], [48.5, 51, 1.1]].map(([x, y, r], i) => anim('m-scintille', x, y, c(x, y, r, '#cfeaf5') + c(x - r * 0.3, y - r * 0.3, r * 0.35, '#fff'), i * 0.7)).join('')],
      ['Poisson rouge', anim('m-derive', 22, 57.6, f('M25.4 57.6L28.6 55.6V59.6Z', '#f29c6b') + e(22.4, 57.6, 3.6, 1.9, '#ee7f66') + c(20.6, 57.2, 0.5, '#4a3b33') + s('M22.6 56.4Q23.6 57.6 22.6 58.8', '#f7ab95', 0.6))]],
    'plante-5': [
      ['Carillon', anim('m-palme', 52.5, 22, s('M52.5 22V26', '#5a4034', 0.7) + rect(48.4, 26, 8.2, 1.4, '#a0693c', 0.6) + s('M50 27.4V33.5M52.5 27.4V36M55 27.4V32.5', '#cfd8e2', 1.5) + s('M52.5 36V38.5', '#5a4034', 0.6) + f('M51 38.5H54L52.5 41.5Z', '#ee7f66'))],
      ['Lanterne en papier', s('M19.2 24.5Q13 23.5 12.5 27.5', '#5a4034', 0.7) + anim('m-scintille', 12.5, 32, e(12.5, 32, 5.6, 5.6, '#f29c6b', 0, 'opacity=".3"')) + rect(10.6, 27.2, 3.8, 1.2, '#5a4034', 0.3) + e(12.5, 32, 4, 3.8, '#e2574c') + s('M10.6 29.2Q9.8 32 10.6 34.8M12.5 28.4V35.6M14.4 29.2Q15.2 32 14.4 34.8', '#f29c6b', 0.6) + rect(11.1, 35.6, 2.8, 1, '#5a4034', 0.3) + s('M12.5 36.6V39', OR, 0.8)],
      ['Vœux suspendus', [[26.5, 15.5, '#ee88a9'], [38.6, 20.5, OR], [47.6, 33, '#5b8fd9'], [17, 33.5, '#7cc3a8']].map(([x, y, col], i) => anim('m-fanion', x, y, s(`M${x} ${y}V${y + 2}`, '#5a4034', 0.5) + rect(x - 1.3, y + 2, 2.6, 6.4, col, 0.4), i * 0.4)).join('')]],
    'plante-6': [
      ['Coccinelle', coccinelle(32, 22, 0.85, 0)],
      ['Étiquette de jardin', s('M40.5 46V37.5', '#c99a6a', 1.3) + g('rotate(8 40.5 34)', rect(36.6, 30.6, 8, 6.4, '#fff6ea', 1) + s('M38.2 32.8H43M38.2 34.8H41.6', '#c2b39f', 0.7))],
      ['Pot à pois', [[26.6, 51.2], [32, 53.6], [37.2, 50.8], [29.2, 56.4], [35.4, 56.8]].map(([x, y]) => c(x, y, 1.3, '#fff6ea')).join('')]],
    'abstrait-1': [
      ['Anneau', anneau(32, 31, 30.5, 9.5, -20)],
      ['Perles', [0, 60, 120, 180, 240, 300].map((a) => g(`rotate(${a} 32 31)`, c(32, 4.4, 1.9, '#fff6ea') + c(31.5, 3.9, 0.6, '#fff'))).join('')],
      ['Rayons', [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => g(`rotate(${a} 32 31)`, s('M32 1.6V-0.6', OR, 1.3))).join('')]],
    'abstrait-2': [
      ['Planète à anneau', c(56, 8, 4, '#f29c6b') + c(54.8, 6.8, 1.3, '#f8c7a6') + g('rotate(-22 56 8)', `<ellipse cx="56" cy="8" rx="7" ry="1.9" fill="none" stroke="${OR}" stroke-width="1"/>`)],
      ['Étoile filante', f('M43 46.5L21 54.5L22.4 51.6Z', '#fbe3a0', 'opacity=".85"') + anim('m-scintille', 43, 46.5, etoile(43, 46.5, 3.6, '#fff'))],
      ['Orbite', anneau(32, 31, 31, 9, -18)]],
    'abstrait-3': [
      ['Reflets de prisme', f('M36.5 24L61 11.5V15.5Z', '#ee7f66', 'opacity=".75"') + f('M36.5 24L61 15.5V19.5Z', OR, 'opacity=".75"') + f('M36.5 24L61 19.5V23.5Z', '#7cc3a8', 'opacity=".75"') + f('M36.5 24L61 23.5V27.5Z', '#5b8fd9', 'opacity=".75"')],
      ['Gemme rose', f('M8 56.5L11.5 52H17.5L21 56.5L14.5 62Z', '#ee88a9') + f('M11.5 52H17.5L14.5 56.5Z', '#f9b9cb') + f('M17.5 52L21 56.5H14.5Z', '#d4628a') + f('M14.5 56.5H21L14.5 62Z', '#d4628a', 'opacity=".6"')],
      ['Halo', anneau(32, 27, 18, 5.2, -14)]],
    'abstrait-4': [
      ['Plume', g('rotate(38 47 38)', feuille(47, 44, 0, 14, 3.4, '#93b9ec', '#c6dcf5') + s('M47 46V31', '#5b8fd9', 0.6))],
      ['Ruban noué', s('M12.6 49.6Q32 55.5 51.4 49.6', '#ee88a9', 1.8) + ruban(32, 53, 0.62)],
      ['Papillon posé', papillonAcc(42, 23.4, 0.8, 18)]],
    'abstrait-5': [
      ['Cerf-volant', anim('m-flotte', 14, 9, f('M14 2L19.5 9L14 17.5L8.5 9Z', '#ee88a9') + f('M14 2L19.5 9H14Z', '#f9b9cb') + f('M14 9H19.5L14 17.5Z', '#d4628a') + s('M14 17.5Q11.5 20.5 14.5 23Q17 25 15 28', '#5a4034', 0.6) + f('M13 20.6l2.4 -0.6l-0.8 2Z', OR) + f('M15 24.4l2 1l-2 1Z', '#5b8fd9'))],
      ['Deux oiseaux', anim('m-derive', 34, 9, s('M28 8q2.2 -2.4 4.2 0q2 -2.4 4.2 0M37 13.6q1.7 -1.9 3.3 0q1.6 -1.9 3.3 0', '#5a4034', 1.1))],
      ['Étoiles sur les nuages', anim('m-scintille', 6, 45.5, etoile(6, 45.5, 3, OR)) + anim('m-scintille', 58.5, 45, etoile(58.5, 45, 3, OR), 1.2)]],
    'abstrait-6': [
      ['Cadre doré', `<path d="M${[0, 60, 120, 180, 240, 300].map((a) => `${(32 + 31 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(31 + 31 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`).join('L')}Z" fill="none" stroke="${OR}" stroke-width="1.3" stroke-linejoin="round"/>`],
      ['Tuile étoilée', anim('m-scintille', 32, 31, etoile(32, 31, 4.2, '#fff'))],
      ['Éclats', eclatsAcc([[59, 30], [5, 31, 2], [47, 58.5, 2], [17, 3.5, 1.8]])]],
    'lieu-1': [['Fanions', guirlande(26.5, 18.5, 11, 46)], ['Bouée', bouee(32, 38.3, 2.5)], ['Oiseau posé', oiseauAcc(45, 49.5, 0.95, -1)]],
    'lieu-2': [
      ['Girouette', s('M32 15V7.5M27.5 9.6H36.5', '#5a4034', 1) + f('M36.5 8.1L39.4 9.6L36.5 11.1Z', '#5a4034') + f('M27.5 8L25.4 9.6L27.5 11.2Z', OR) + c(32, 7, 1.1, OR)],
      ['Jardinière', rect(28.2, 39, 7.6, 2.2, '#a0693c', 0.6) + s('M29.6 39.2Q29 37.6 28.6 37M34.4 39.2Q35 37.6 35.4 37', V2, 0.8) + fleurMini(30, 37.4, '#ee88a9', 0.85) + fleurMini(32.2, 36.6, OR, 0.85) + fleurMini(34.2, 37.6, '#e2574c', 0.85)],
      ['Sacs de grains', f('M43.5 56Q42 50.5 45.5 49Q46.6 48 48 49Q51.5 50.5 50 56Z', '#efdcbd') + s('M44.8 49.6H48.8', '#a0693c', 0.9) + f('M49.5 56.4Q48.6 52.4 51.2 51.2Q52.2 50.4 53.2 51.2Q55.8 52.4 55 56.4Z', '#e2cfa3') + s('M50.8 51.8H53.8', '#a0693c', 0.8)]],
    'lieu-3': [
      ['Fanions', guirlande(12, 20, 52, 20, 7, 3)],
      ['Jardinières', [20, 32, 44].map((x, i) => rect(x - 3.2, 29.4, 6.4, 1.9, '#a0693c', 0.5) + fleurMini(x - 1.8, 28, ['#ee88a9', OR, '#e2574c'][i], 0.85) + fleurMini(x + 0.2, 27.2, ['#f6c453', '#ee88a9', '#f6c453'][i], 0.85) + fleurMini(x + 2, 28.2, ['#e2574c', '#b592e0', '#ee88a9'][i], 0.85)).join('')],
      ['Canard', anim('m-derive', 19, 53.6, e(19.4, 53.8, 3.4, 2, '#fff6ea') + f('M21.6 53L24 51.6L23 54.2Z', '#e8dcc6') + c(16.8, 51.6, 1.7, '#fff6ea') + f('M15.3 51.4L13.6 52L15.3 52.6Z', '#f2a93b') + c(16.4, 51.3, 0.4, '#4a3b33'), 2)]],
    'lieu-4': [
      ['Hamac', s('M26.8 36.4L29 38M42.6 38.6L40.6 40', '#5a4034', 0.6) + f('M28.6 37.6Q34.5 47.5 41 39.6Q34.6 42.4 28.6 37.6Z', '#ee7f66') + s('M31 40.6Q34.6 43.6 38.6 41.6', '#fff6ea', 0.8)],
      ['Coffre', rect(50, 50.4, 7.4, 4.8, '#a0693c', 0.8) + f('M50 51.4Q50 48.2 53.7 48.2Q57.4 48.2 57.4 51.4Z', '#7a5237') + s('M50 51.4H57.4', OR, 0.8) + rect(53, 50.6, 1.4, 1.8, OR, 0.3)],
      ['Parasol', s('M12.6 53V38', '#5a4034', 1) + f('M3.6 39.4Q4.4 31.4 12.6 31.4Q20.8 31.4 21.6 39.4Q17 37.8 12.6 39.4Q8.2 37.8 3.6 39.4Z', '#e2574c') + f('M9.2 38.4Q9.6 33 12.6 31.4Q15.6 33 16 38.4Q14.2 38.2 12.6 39.4Q11 38.2 9.2 38.4Z', '#fff6ea')]],
    'lieu-5': [
      ['Drapeaux de prière', guirlande(32.3, 8, 49.5, 33, 6)],
      ['Tente', f('M35 57.5L41.5 47.5L48 57.5Z', '#f29c6b') + f('M41.5 47.5L48 57.5H44Z', '#d9793f') + f('M39.8 57.5L41.5 52.5L43.2 57.5Z', '#5a4034') + s('M41.5 47.5V45.8', '#5a4034', 0.8)],
      ['Aigle', anim('m-flotte', 14, 11, f('M4 9.5Q9 6.5 14 10.8Q19 6.5 24 9.5Q19.5 9.4 16 13.4L14 12.2L12 13.4Q8.5 9.4 4 9.5Z', '#5a4034'))]],
    'lieu-6': [
      ['Pavillons', guirlande(31, 8.5, 55, 42.5, 6)],
      ['Ancre', s('M46.6 46.4V51.4M44.9 47.8H48.3M44 50Q46.6 53.2 49.2 50', '#fff6ea', 1.1) + `<circle cx="46.6" cy="45.9" r="0.9" fill="none" stroke="#fff6ea" stroke-width="0.8"/>`],
      ['Bouée', bouee(16.6, 48.6, 2.2)]],
  };
  /* Couleurs : pour chaque compagnon, deux jeux de remplacement « teinte d'origine → nouvelle teinte ». */
  const tourner = (hex, deg) => {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, gg = ((n >> 8) & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2, d = mx - mn;
    const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    let h = d === 0 ? 0 : mx === r ? ((gg - b) / d) % 6 : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4;
    h = (h * 60 + deg + 720) % 360;
    const C = (1 - Math.abs(2 * l - 1)) * sat, X = C * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - C / 2;
    const [r1, g1, b1] = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
    return '#' + [r1, g1, b1].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('');
  };
  const parTeinte = (cles, deg) => Object.fromEntries(cles.map((k) => [k, tourner(k, deg)]));
  const paire = (cles, vals) => Object.fromEntries(cles.map((k, i) => [k, vals[i]]));
  const COULEURS = {
    'vivant-1': [parTeinte(['#f2b872', '#d98f4e', '#fbe6c4'], -55), parTeinte(['#f2b872', '#d98f4e', '#fbe6c4'], 150)],
    'vivant-2': [parTeinte(['#7fb7d9', '#4f8fbf', '#e9f4f9'], 150), parTeinte(['#7fb7d9', '#4f8fbf', '#e9f4f9'], -75)],
    'vivant-3': [paire(['#ee8a4a', '#cf6c36'], ['#b9c4d4', '#93a2b8']), paire(['#ee8a4a', '#cf6c36'], ['#b9744a', '#96583a'])],
    'vivant-4': [parTeinte(['#b592e0', '#8a66c4', '#dccbf3'], 120), parTeinte(['#b592e0', '#8a66c4', '#dccbf3'], -65)],
    'vivant-5': [parTeinte(['#7cc36a', '#4f9a55', '#dff2c0'], 70), parTeinte(['#7cc36a', '#4f9a55', '#dff2c0'], -75)],
    'vivant-6': [paire(['#8a5f43', '#b08660'], ['#70727f', '#9ea1ae']), paire(['#8a5f43', '#b08660'], ['#5f4636', '#86664f'])],
    'plante-1': [parTeinte(['#ee7f66', '#f7ab95'], 235), parTeinte(['#ee7f66', '#f7ab95'], 35)],
    'plante-2': [paire(['#3f8f5c', '#5fae68', '#8fcb7a'], ['#c8702f', '#e8963a', '#f6c453']), paire(['#3f8f5c', '#5fae68', '#8fcb7a'], ['#d4628a', '#ee88a9', '#f9b9cb'])],
    'plante-3': [parTeinte(['#45a07c', '#2f7f63', '#8fd0ad'], 50), parTeinte(['#45a07c', '#2f7f63', '#8fd0ad'], -65)],
    'plante-4': [parTeinte(['#ee88a9', '#f7b8cb', '#fde0e8'], 75), parTeinte(['#ee88a9', '#f7b8cb', '#fde0e8'], -80)],
    'plante-5': [paire(['#9ccb6b', '#6fae57', '#4f8f4a'], ['#ecd27c', '#cfae52', '#a8893a']), parTeinte(['#9ccb6b', '#6fae57', '#4f8f4a'], 70)],
    'plante-6': [paire(['#3f8f5c', '#6db56a', '#a4d484'], ['#b5653a', '#dd8c4a', '#f3bf7c']), parTeinte(['#3f8f5c', '#6db56a', '#a4d484'], 55)],
    'abstrait-1': [parTeinte(['#5b8fd9', '#93b9ec'], 115), parTeinte(['#5b8fd9', '#93b9ec'], -75)],
    'abstrait-2': [parTeinte(['#27365f', '#31447a'], 60), parTeinte(['#27365f', '#31447a'], -50)],
    'abstrait-3': [parTeinte(['#d3f3ee', '#8fd9cf', '#52b5ae'], 150), parTeinte(['#d3f3ee', '#8fd9cf', '#52b5ae'], 45)],
    'abstrait-4': [parTeinte(['#93a3b8', '#74849b', '#bcc8d6', '#dcbc9c', '#c09c7a', '#efd9c2', '#b2c4a2', '#92a883', '#d2dfc6', '#e6a388', '#c98269', '#f4c9b6', '#c6badb', '#a698c0', '#e0d8ee'], 150), parTeinte(['#93a3b8', '#74849b', '#bcc8d6', '#dcbc9c', '#c09c7a', '#efd9c2', '#b2c4a2', '#92a883', '#d2dfc6', '#e6a388', '#c98269', '#f4c9b6', '#c6badb', '#a698c0', '#e0d8ee'], -60)],
    'abstrait-5': [paire(['#5b8fd9', '#7cc3a8', '#f6a85c', '#ee7f66'], ['#a9c4ec', '#b5dfd0', '#fbcb9b', '#f7b3a5']), paire(['#5b8fd9', '#7cc3a8', '#f6a85c', '#ee7f66'], ['#b592e0', '#5b8fd9', '#ee88a9', '#d4628a'])],
    'abstrait-6': [parTeinte(['#5b8fd9', '#f29c6b', '#7cc3a8', '#b592e0', '#ee88a9'], 45), parTeinte(['#5b8fd9', '#f29c6b', '#7cc3a8', '#b592e0', '#ee88a9'], -45)],
    'lieu-1': [paire(['#e2674f'], ['#4474bb']), paire(['#e2674f'], ['#3fa98a'])],
    'lieu-2': [paire(['#e2674f', '#c24f3b'], ['#5b8fd9', '#4474bb']), paire(['#e2674f', '#c24f3b'], ['#6db56a', '#3f8f5c'])],
    'lieu-3': [paire(['#ddd0bd', '#c2b39f'], ['#e6bba8', '#c9937e']), paire(['#ddd0bd', '#c2b39f'], ['#cbd4df', '#a3b0bf'])],
    'lieu-4': [paire(['#f0d9a8', '#dcc08a'], ['#f4cdbb', '#dba995']), paire(['#f0d9a8', '#dcc08a'], ['#f6efe2', '#ddd2bf'])],
    'lieu-5': [paire(['#9aa9bd', '#7d8da3', '#bcc8d6'], ['#c9a98f', '#a98a72', '#dcc7b5']), paire(['#9aa9bd', '#7d8da3', '#bcc8d6'], ['#a99ac4', '#8a7aa8', '#c6badb'])],
    'lieu-6': [paire(['#4474bb', '#365f9d'], ['#d9534f', '#b9403d']), paire(['#4474bb', '#365f9d'], ['#3fa98a', '#2f8a70'])],
  };
  const recolorer = (svg, map) => Object.keys(map).reduce((acc, k) => acc.split(k).join('\u0001' + Object.keys(map).indexOf(k) + '\u0002'), svg).replace(/\u0001(\d+)\u0002/g, (_, i) => Object.values(map)[Number(i)]);
  /* Décors : trois par famille, peints DERRIÈRE le compagnon. */
  const nuageDecor = (x, y, k) => autour(x, y, k, c(x - 4.6, y + 1.4, 3.8, '#dbe9f4') + c(x + 4.8, y + 1.8, 3.4, '#dbe9f4') + c(x, y - 1, 5, '#e6f0f8') + rect(x - 5, y + 1, 10, 3.8, '#dbe9f4', 1.5));
  const DECORS = {
    vivant: [
      ['Herbes et fleurs', herbe(5, 59.5, 1.1) + herbe(60, 59.5, 1) + fleurette(3.6, 50, '#ee88a9') + fleurette(60.6, 49, OR) + fleurette(8.6, 53.6, '#b592e0')],
      ['Étoiles autour', [[7, 6, 3], [57, 5.5, 2.6], [19, 3.4, 1.6], [3.6, 30, 1.8], [60.5, 34, 1.8]].map(([x, y, r], i) => anim('m-scintille', x, y, etoile(x, y, r, OR), i * 0.6)).join('')],
      ['Feuilles au vent', [[6, 16, 60, '#f29c6b', '#f8c7a6'], [58, 21, -40, V2, V3], [5.6, 41, 110, OR, '#fbe19c'], [59, 44, 30, '#f29c6b', '#f8c7a6']].map(([x, y, a, c1, c2], i) => anim('m-derive', x, y, feuille(x, y, a, 6.4, 2.6, c1, c2), i * 1.7)).join('')]],
    plante: [
      ['Cailloux', e(7.5, 59.2, 3.6, 2, '#b9b3c6') + e(6.6, 58.6, 1.4, 0.6, '#d2cddc') + e(13, 60.2, 2.4, 1.4, '#cfc6b6') + e(56.5, 59.6, 3.2, 1.8, '#cfc6b6') + e(60.4, 60.6, 1.8, 1.1, '#b9b3c6')],
      ['Soleil', anim('m-tourne', 8, 8, [0, 45, 90, 135, 180, 225, 270, 315].map((a) => g(`rotate(${a} 8 8)`, s('M8 1.4V-0.4', OR, 1.4))).join('')) + c(8, 8, 4.6, OR) + c(6.8, 6.8, 1.4, '#fbe19c')],
      ['Petite barrière', [[2.5, 6.5, 10.5], [53.5, 57.5, 61.5]].map((xs) => s(`M${xs[0] - 1} 52.5H${xs[2] + 1}`, '#c99a6a', 1.2) + xs.map((x) => f(`M${x - 1.3} 58.5V49L${x} 47.4L${x + 1.3} 49V58.5Z`, '#e8c98a')).join('')).join('')]],
    abstrait: [
      ['Collines', f('M0 60Q10 47 22 55Q34 44 46 54Q55 48 64 55V62H0Z', '#d5e6c8') + f('M0 62Q14 53 28 59Q44 51 64 60V62Z', '#c2dab2')],
      ['Cadre rond', `<circle cx="32" cy="31" r="31.2" fill="#fbf3df" stroke="${OR}" stroke-width="1.1"/>`],
      ['Vagues', s('M1 56q4 -3 8 0t8 0t8 0t8 0t8 0t8 0t8 0', '#93b9ec', 1.3) + s('M1 60q4 -3 8 0t8 0t8 0t8 0t8 0t8 0t8 0', '#c6dcf5', 1.3)]],
    lieu: [
      ['Nuages', anim('m-derive', 12, 9, nuageDecor(12, 9, 1.1)) + anim('m-derive', 50, 24, nuageDecor(50, 24, 0.8), 3)],
      ['Nuit étoilée', lune(9, 9, 4.4) + [[20, 5, 1.6], [44, 4, 1.4], [58, 22, 1.8], [5, 26, 1.3], [26, 13, 1]].map(([x, y, r], i) => anim('m-scintille', x, y, etoile(x, y, r, OR), i * 0.7)).join('')],
      ['Vol d’oiseaux', anim('m-derive', 14, 8, s('M5 8q2.2 -2.4 4.2 0q2 -2.4 4.2 0M15 13.6q1.7 -1.9 3.3 0q1.6 -1.9 3.3 0M19 5.2q1.5 -1.7 3 0q1.5 -1.7 3 0', '#5a4034', 1.1))]],
  };
  /* Stade 5 avec une sélection : { couleur: 0 | 1 | null, acc: [indices 0..2], decor: [indices 0..2] }. */
  const composer = (id, famille, dessin, { couleur = null, acc = [], decor = [] } = {}) => {
    const base = couleur === null ? dessin(5) : recolorer(dessin(5), COULEURS[id][couleur]);
    return decor.map((i) => DECORS[famille][i][1]).join('') + base + acc.map((i) => { const a = SERIES[id][i]; return a[2] ? tige(a[1]) : a[1]; }).join('');
  };

  const FAMILLES = [
    { id: 'vivant', nom: 'Êtres vivants', compagnons: [
      { id: 'vivant-1', nom: 'Le petit être', etat: 'redessiné', dessin: lutin },
      { id: 'vivant-2', nom: 'L’oiseau', etat: 'redessiné', dessin: oiseau },
      { id: 'vivant-3', nom: 'Le renard', etat: 'nouveau', dessin: renard },
      { id: 'vivant-4', nom: 'Le papillon', etat: 'nouveau', dessin: papillon },
      { id: 'vivant-5', nom: 'La grenouille', etat: 'nouveau', dessin: grenouille },
      { id: 'vivant-6', nom: 'Le hérisson', etat: 'nouveau', dessin: herisson } ] },
    { id: 'plante', nom: 'Plantes', compagnons: [
      { id: 'plante-1', nom: 'La pousse fleurie', etat: 'redessiné', dessin: fleur },
      { id: 'plante-2', nom: 'L’arbre', etat: 'redessiné', dessin: arbre },
      { id: 'plante-3', nom: 'Le cactus', etat: 'nouveau', dessin: cactus },
      { id: 'plante-4', nom: 'Le lotus', etat: 'nouveau', dessin: lotus },
      { id: 'plante-5', nom: 'Le bambou', etat: 'nouveau', dessin: bambou },
      { id: 'plante-6', nom: 'La fougère', etat: 'nouveau', dessin: fougere } ] },
    { id: 'abstrait', nom: 'Formes abstraites', compagnons: [
      { id: 'abstrait-1', nom: 'La rosace', etat: 'redessiné', dessin: rosace },
      { id: 'abstrait-2', nom: 'La constellation', etat: 'redessiné', dessin: constellation },
      { id: 'abstrait-3', nom: 'Le cristal', etat: 'nouveau', dessin: cristal },
      { id: 'abstrait-4', nom: 'Le cairn', etat: 'nouveau', dessin: cairn },
      { id: 'abstrait-5', nom: 'L’arc-en-ciel', etat: 'nouveau', dessin: arcEnCiel },
      { id: 'abstrait-6', nom: 'La mosaïque', etat: 'nouveau', dessin: mosaique } ] },
    { id: 'lieu', nom: 'Lieux', compagnons: [
      { id: 'lieu-1', nom: 'Le phare', etat: 'nouveau', dessin: phare },
      { id: 'lieu-2', nom: 'Le moulin', etat: 'nouveau', dessin: moulin },
      { id: 'lieu-3', nom: 'Le pont', etat: 'nouveau', dessin: pont },
      { id: 'lieu-4', nom: 'L’île', etat: 'nouveau', dessin: ile },
      { id: 'lieu-5', nom: 'La montagne', etat: 'nouveau', dessin: montagne },
      { id: 'lieu-6', nom: 'Le voilier', etat: 'nouveau', dessin: voilier } ] },
  ];
  return { FAMILLES, SERIES, COULEURS, DECORS, MOUVEMENTS, composer };
})();
if (typeof module !== 'undefined') module.exports = DESSINS;
