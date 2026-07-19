import { useState } from 'react';
import { cookieService } from '../services/cookieService';

export const usePoemLines = (poemId: number) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchNextLine = async () => {
    if (isFinished || isLoading) return;

    setIsLoading(true);
    setErrorMsg('');
    const token = cookieService.getCookie();

    try {
      const response = await fetch(
        `https://lyrics-api-puce.vercel.app/lyrics?poem=${poemId}&line=${currentLine}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.status === 404) {
        setIsFinished(true);
      } else if (response.ok) {
        const data = await response.json();
        setLines((prev) => [...prev, data.line]);
        setCurrentLine((prev) => prev + 1);
      } else {
        setErrorMsg('Failed to load line');
      }
    } catch (error) {
      setErrorMsg('Sorry fail when loading data');
    } finally {
      setIsLoading(false);
    }
  };

  return { lines, fetchNextLine, isLoading, isFinished, errorMsg };
};
