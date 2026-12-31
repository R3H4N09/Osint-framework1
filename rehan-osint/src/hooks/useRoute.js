import { useEffect, useState } from 'react';

// Hash routing works from any static host and from a file opened directly.
const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);

export const go = (path) => { window.location.hash = `/${path}`; };

export function useRoute() {
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const onChange = () => setParts(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return parts;
}
