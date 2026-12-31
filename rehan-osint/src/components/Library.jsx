import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useStored } from '../hooks/useStored.js';
import { toolById } from '../utils/filters.js';
import { copyText } from '../utils/storage.js';

const LibraryContext = createContext(null);
export const useLibrary = () => useContext(LibraryContext);

// Favourites, recently opened tools and short status messages, shared by every page.
export function LibraryProvider({ children }) {
  const [favorites, setFavorites] = useStored('favorites', []);
  const [recent, setRecent] = useStored('recent', []);
  const [message, setMessage] = useState('');
  const timer = useRef();

  const notify = useCallback((text) => {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(''), 2600);
  }, []);

  const toggleFavorite = (id) => setFavorites((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const markOpened = (id) => setRecent((list) => [id, ...list.filter((x) => x !== id)].slice(0, 6));
  const copyUrl = async (url) => notify((await copyText(url)) ? 'Link copied' : `Copy blocked. The link is ${url}`);

  const value = {
    favorites: favorites.filter((id) => toolById[id]),
    recent: recent.filter((id) => toolById[id]),
    toggleFavorite, markOpened, copyUrl, notify,
    clearRecent: () => setRecent([]),
  };

  return (
    <LibraryContext.Provider value={value}>
      {children}
      <div className="toast" role="status" aria-live="polite">{message && <span>{message}</span>}</div>
    </LibraryContext.Provider>
  );
}
