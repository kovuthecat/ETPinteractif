// Rend en SVG statique les dessins des dossiers (état final), avec les noms de classe d'origine.
const { createServer } = await import('file:///C:/Users/Kovu/Projets/ETP%20interactif/node_modules/vite/dist/node/index.js');
import { writeFileSync, readFileSync } from 'node:fs';
const root = process.argv[2], out = process.argv[3];
const ids = process.argv[4].split(',');
const vite = await createServer({ root, configFile: false, logLevel: 'error', appType: 'custom',
  server: { middlewareMode: true, hmr: false }, css: { modules: { generateScopedName: '[local]' } } });
try {
  const { ILLUSTRATIONS } = await vite.ssrLoadModule('/src/patient/dossiers/illustrations/index.tsx');
  const { createRequire } = await import('node:module');
  const req = createRequire(root + '/package.json');
  const { renderToStaticMarkup } = req('react-dom/server');
  const { createElement } = req('react');
  const res = {};
  for (const id of ids) res[id] = renderToStaticMarkup(createElement(ILLUSTRATIONS[id]));
  writeFileSync(out, JSON.stringify(res, null, 1));
  console.log(Object.keys(res).length, 'dessins');
} finally { await vite.close(); }
