/**
 * Passe d'ensemble (P12/S18) : un écran enfant écrit le registre avant que le parent ne soit abonné.
 *
 * Mesuré au navigateur : le défi « Choisir ma date d'arrêt » est compté fait par un effet de l'écran
 * enfant, à l'arrivée sur Mon parcours ; cet effet s'exécute AVANT celui du parent (`useProgression`
 * de la carte du niveau), donc sans abonné. La carte gardait « 0 point » jusqu'au rechargement. Le
 * hook relit l'état courant une fois abonné. Vitest n'a pas de DOM (aucun effet ne s'exécute) : le
 * contrat se garde sur la source, comme les autres garde-fous de ce dossier.
 */
import { describe, expect, it } from 'vitest';
import source from './useProgression.ts?raw';

describe('useProgression : relecture une fois abonné', () => {
  it('l\'effet s\'abonne, puis relit l\'état courant et l\'indicateur d\'écriture refusée, avant de rendre la désinscription', () => {
    const effet = source.split('useEffect(() => {')[1];
    const abonnement = effet.indexOf('surEcritureProgression(');
    const donnees = effet.indexOf('surChangementDonnees(');
    const relecture = effet.indexOf('setEtat(lireCourant());');
    const indicateur = effet.indexOf('setEcritureImpossible(enMemoire !== null);');
    const retour = effet.indexOf('return () => {');
    expect(abonnement).toBeGreaterThanOrEqual(0);
    expect(donnees).toBeGreaterThan(abonnement);
    expect(relecture).toBeGreaterThan(donnees);
    expect(indicateur).toBeGreaterThan(relecture);
    expect(retour).toBeGreaterThan(indicateur);
  });
});
