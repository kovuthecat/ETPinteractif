/** Date ISO → « 9 décembre 2026 » (heure locale). Chaîne vide si la date est illisible. */
export function dateLongue(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
