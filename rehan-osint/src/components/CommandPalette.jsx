import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icons.jsx';
import { categories } from '../data/categories.js';
import { tools } from '../data/tools.js';
import { categoryById, score } from '../utils/filters.js';
import { go } from '../hooks/useRoute.js';

const PAGES = [['Explore tools', 'explore'], ['Research workflow', 'workflow'], ['Research workspace', 'workspace'], ['Responsible use', 'about']];

export function CommandPalette({ onClose }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const list = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cats = categories
      .filter((c) => !q || `${c.name} ${c.description}`.toLowerCase().includes(q))
      .map((c) => ({ key: c.id, icon: c.id, title: c.name, sub: 'Category, 4 tools', path: `category/${c.id}` }));
    const pages = PAGES.filter(([n]) => !q || n.toLowerCase().includes(q))
      .map(([n, path]) => ({ key: path, icon: 'open', title: n, sub: 'Page', path }));
    if (!q) return [...cats, ...pages];
    const found = tools.map((t) => [score(t, q), t]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0])
      .map(([, t]) => ({ key: t.id, icon: t.category, title: t.name, sub: categoryById[t.category].name, path: `category/${t.category}/${t.id}` }));
    return [...found, ...cats, ...pages];
  }, [query]);

  // A native modal dialog traps focus and returns it on close.
  useEffect(() => { if (!dialog.current.open) dialog.current.showModal(); }, []);
  useEffect(() => setIndex(0), [query]);
  useEffect(() => { list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }, [index]);

  const choose = (item) => { onClose(); go(item.path); };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && results[index]) { e.preventDefault(); choose(results[index]); }
  };

  return (
    <dialog ref={dialog} className="palette-wrap" aria-label="Search the framework" onClose={onClose} onClick={(e) => { if (e.target === dialog.current) onClose(); }}>
      <motion.div className="palette glass" initial={{ opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.2 }}>
        <div className="palette-input">
          <Icon name="search" />
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey} placeholder="Search tools, categories or keywords" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={results[index] ? `opt-${results[index].key}` : undefined} aria-label="Search tools, categories or keywords" />
          <button className="icon-btn" onClick={onClose} aria-label="Close search"><Icon name="close" size={18} /></button>
        </div>
        <ul id="palette-list" role="listbox" ref={list}>
          {results.map((r, i) => (
            <li key={r.key} id={`opt-${r.key}`} role="option" aria-selected={i === index} onMouseMove={() => setIndex(i)} onClick={() => choose(r)}>
              <Icon name={r.icon} size={18} />
              <span>{r.title}</span>
              <small>{r.sub}</small>
            </li>
          ))}
        </ul>
        {!results.length && <p className="palette-empty">Nothing matches “{query}”. Try a shorter word, such as “image” or “domain”.</p>}
      </motion.div>
    </dialog>
  );
}
