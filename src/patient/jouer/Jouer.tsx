/**
 * L'outil « Jouer » dans l'app patient (P13/S6 ; `docs/patient/L3-jouer.md`). Câblé directement par
 * `PatientSituations`, dans le cadre commun d'un outil : la barre (« Retour ») et le pied (« J'ai
 * terminé ») sont ceux de ce cadre, jamais un second.
 *
 * Le jeu ouvert est tenu par l'appelant (`jeu`, `onJeu`) : « Retour » pendant un jeu ramène à
 * l'écran de choix (Forme arrêtée, planche 1), et c'est la barre du cadre qui porte ce bouton.
 */
interface JouerProps {
  /** Le jeu ouvert, ou `null` : l'écran de choix. */
  jeu: string | null;
  /** Ouvre un jeu (son identifiant) ou revient à l'écran de choix (`null`). */
  onJeu: (jeu: string | null) => void;
}

export default function Jouer(_props: JouerProps) {
  return <div data-jouer="choix" />;
}
