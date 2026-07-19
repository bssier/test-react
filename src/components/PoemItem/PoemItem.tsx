import { usePoemLines } from '../../hooks/usePoemItem';
import styles from './PoemItem.module.css';
import type { Poem } from '../../pages/HomePage/HomePage';

export const PoemItem = ({ poem }: { poem: Poem }) => {
  const { lines, fetchNextLine, isLoading, isFinished, errorMsg } =
    usePoemLines(poem.id);

  return (
    <div className={styles.poemItem}>
      <h3 onClick={fetchNextLine} className={styles.poemHeader}>
        {poem.title} by {poem.artist}
      </h3>

      {lines.map((text, id) => (
        <p key={id} className={styles.songLine}>
          {text}
        </p>
      ))}
      {isLoading && <p className={styles.loadingText}>Loading...</p>}
      {isFinished && <p className={styles.poemEdn}>End Song!</p>}
      {errorMsg && <p className={styles.poemErr}>{errorMsg}</p>}
    </div>
  );
};
