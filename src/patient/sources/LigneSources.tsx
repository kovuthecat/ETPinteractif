import { ligneSources } from './sources';
import styles from './sources.module.css';

/** « D'après : … » au bas d'un dossier ou d'une fiche, en petit corps ; sans source, rien. */
export default function LigneSources({ id }: { id: string }) {
  const ligne = ligneSources(id);
  return ligne === null ? null : <p className={styles.ligne}>{ligne}</p>;
}
