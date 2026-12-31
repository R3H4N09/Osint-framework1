import { useCallback, useEffect, useState } from 'react';
import { load, save, PREFIX } from '../utils/storage.js';

// State that persists in this browser and stays in step across open tabs.
export function useStored(key, fallback) {
  const [value, setValue] = useState(() => load(key, fallback));

  useEffect(() => {
    const sync = (e) => { if (e.key === PREFIX + key) setValue(load(key, fallback)); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key]);

  const update = useCallback((next) => {
    setValue((current) => {
      const resolved = typeof next === 'function' ? next(current) : next;
      save(key, resolved);
      return resolved;
    });
  }, [key]);

  return [value, update];
}
