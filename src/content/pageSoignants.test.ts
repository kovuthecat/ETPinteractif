import { describe, it, expect } from 'vitest';
import page from '../../public/soignants.html?raw';
import documentTextes from '../../docs/patient/textes-p23.md?raw';
import { PATIENT_APP_URL } from './patientAppUrl';

/**
 * La page A4 des soignants (P23/S8) est un fichier HTML servi tel quel : rien ne la génère, ce test
 * est ce qui la tient au document des textes validés et à l'adresse de l'app.
 */

const ENTITES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Le texte lu par quelqu'un : corps de la page, sans balises, entités décodées, blancs réduits. */
function texteVisible(html: string): string {
  const corps = html.slice(html.indexOf('<body>'));
  return corps
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&([a-z]+);/g, (entite, nom: string) => ENTITES[nom] ?? entite)
    .replace(/\s+/g, ' ');
}

/** Les phrases des points 13 à 20 : chaque ligne citée (`  > …`) du document. */
const doc = documentTextes.replace(/\r\n/g, '\n');
const PHRASES = [...doc.slice(doc.indexOf('## 13.')).matchAll(/^ {2}> (.+)$/gm)].map(([, phrase]) => phrase);

const texte = texteVisible(page);

describe('Page des soignants : les textes validés, mot pour mot', () => {
  it('le document en porte 23 aux points 13 à 20', () => {
    expect(PHRASES).toHaveLength(23);
  });

  it.each(PHRASES)('%s', (phrase) => {
    expect(texte).toContain(phrase);
  });

  it('nomme chaque ligne de « Qui est derrière l’app »', () => {
    for (const libelle of ["Qui est derrière l'app", 'Écrite par', 'Relecture', 'Financement', 'Contact']) {
      expect(texte).toContain(libelle);
    }
  });

  it('dit, juste après le paragraphe sur le plafond, qu’il ne vaut que pour l’app', () => {
    expect(texte).toContain("réglez la dose avec le patient. Ce plafond ne vaut que pour l'app");
  });

  it('n’annonce ni recommandation ni relecture qui n’ont pas eu lieu', () => {
    expect(page).not.toMatch(/la HAS le recommande/i);
    expect(page).not.toMatch(/Relue par/i);
  });
});

describe('Page des soignants : adresse et autonomie', () => {
  it('écrit sous le QR code l’adresse que le QR code encode', () => {
    expect(page).toContain('src="/qr/patient.png"');
    expect(texte).toContain(PATIENT_APP_URL);
  });

  it('ne cite aucune autre adresse que celle de l’app', () => {
    const adresses = page.match(/(?:https?:)?\/\/[\w.-]+\.[a-z]{2,}[^\s"'<)]*/gi) ?? [];
    expect(adresses.length).toBeGreaterThan(0);
    expect(new Set(adresses)).toEqual(new Set([PATIENT_APP_URL]));
  });

  it('ne porte aucun script et n’est pas indexée', () => {
    expect(page).not.toMatch(/<script/i);
    expect(page).toMatch(/<meta name="robots" content="noindex"/);
  });
});
