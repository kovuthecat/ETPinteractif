# Schémas vectoriels des dossiers — retouche (2026-12-19)

Planche : https://claude.ai/artifact/VDE6CS1GZfx2vqWUNxQmCY (privée).

Les 13 schémas classés « RET » dans `../illustrations-ia/schemas-dossiers-analyse.md`, redessinés au
trait d'encre dans le style des images validées. Rien n'est encore reporté dans l'app.

- `extraire.mjs` : rend les dessins actuels du code en SVG statique (état final) →
  `node extraire.mjs "<racine du dépôt>" actuels.json psd-a5,psd-a6,…`
- `build.py` : écrit `index.html`, l'actuel à côté du retouché (le retouché est écrit en SVG dans ce script,
  à reporter ensuite dans `src/patient/dossiers/illustrations/*.tsx`, mêmes mouvements, même aria-label).
