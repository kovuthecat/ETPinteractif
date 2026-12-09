import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import MonProfil from './MonProfil';

describe('MonProfil — profil vide (aucune réponse, stockage absent)', () => {
  const html = renderToStaticMarkup(
    createElement(MonProfil, { onBack: () => {}, onOuvrirOutil: () => {}, onOuvrirTest: () => {} }),
  );
  const texte = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;/g, '\'')
    .replace(/\s+/g, ' ');

  it('une phrase d\'accueil, le message d\'aide et l\'accès aux trois tests, sans bloc d\'observations', () => {
    expect(texte).toContain('Bienvenue');
    expect(texte).not.toContain('Ce que j\'ai répondu');
    expect(texte).toContain('Une aide peut vous être utile');
    expect(texte).toContain('CDS-12');
    expect(texte).toContain('Test de Horn');
    expect(texte).toContain('Q-MAT');
    expect(texte.match(/À passer/g)).toHaveLength(3);
  });

  it('aucun score ni palier dans la page', () => {
    expect(texte).not.toMatch(/sur (60|15)|faible|modérée|forte|insuffisante|dépendant|type de fumeur/i);
  });
});
