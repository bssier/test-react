import styles from './HomePage.module.css';
import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { cookieService } from '../../services/cookieService.ts';
import { Button } from '../../components/Button/Button.tsx';
import { PoemItem } from '../../components/PoemItem/PoemItem.tsx';

export type Poem = {
  id: number;
  title: string;
  artist: string;
};

export const HomePage = () => {
  const navigate = useNavigate();
  const [poems, setPoems] = useState([]);

  const handleExitClick = () => {
    cookieService.deleteCookie();
    navigate('/');
  };

  useEffect(() => {
    const token = cookieService.getCookie();

    if (!token) {
      navigate('/');
    }

    const savedPoems = localStorage.getItem('poems');

    if (savedPoems) {
      setPoems(JSON.parse(savedPoems));
    }
  }, [navigate]);

  return (
    <div className={styles.homePageContainer}>
      <header className={styles.header}>
        <div className={styles.btnContainer}>
          <Button value="Log out" onClick={handleExitClick} />
        </div>
      </header>
      <main className={styles.homePageMain}>
        <h2 className={styles.homePageTextHeader}>List songs</h2>
        {poems.length > 0 ? (
          <ul className={styles.poemList}>
            {poems.map((poem: Poem) => (
              <PoemItem key={poem.id} poem={poem} />
            ))}
          </ul>
        ) : (
          <p className={styles.noSongs}>No songs found.</p>
        )}
      </main>
    </div>
  );
};
