import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from './Icons.jsx';
import { useLibrary } from './Library.jsx';
import { categoryById } from '../utils/filters.js';

// A compact row that expands to show everything the framework records about a tool.
export function ToolRow({ tool, defaultOpen = false, showCategory = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const { favorites, toggleFavorite, markOpened, copyUrl } = useLibrary();
  const saved = favorites.includes(tool.id);
  const category = categoryById[tool.category];
  const ref = useRef(null);
  const panelId = `detail-${tool.id}`;

  useEffect(() => {
    if (!defaultOpen) return;
    setOpen(true);
    markOpened(tool.id);
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: 'center' }), 60);
    return () => clearTimeout(t);
  }, [defaultOpen]);

  const toggle = () => { if (!open) markOpened(tool.id); setOpen(!open); };

  return (
    <li ref={ref} className={`row ${open ? 'is-open' : ''}`}>
      <div className="row-head">
        <button className="row-toggle" onClick={toggle} aria-expanded={open} aria-controls={panelId}>
          <span className="row-symbol" title={category.name}><Icon name={tool.category} /></span>
          <span className="row-main">
            <span className="row-name">{tool.name}</span>
            <span className="row-desc">{tool.description}</span>
          </span>
          <span className="row-tags">
            <span className={`level ${tool.difficulty === 'Beginner' ? '' : 'level-mid'}`}>{tool.difficulty}</span>
            <span>{tool.pricing}</span>
          </span>
          <Icon name="chevron" className="row-chevron" />
        </button>
        <button className={`icon-btn star ${saved ? 'on' : ''}`} onClick={() => toggleFavorite(tool.id)} aria-pressed={saved} aria-label={`Favourite ${tool.name}`} title={saved ? 'Remove from favourites' : 'Add to favourites'}>
          <Icon name="star" size={18} />
        </button>
        <a className="icon-btn" href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => markOpened(tool.id)} aria-label={`Open ${tool.name} official site in a new tab`} title="Open official site">
          <Icon name="open" size={18} />
        </a>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={panelId} className="row-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}>
            <div className="row-detail">
              <p className="detail-desc">{tool.description}</p>
              <p className="note"><strong>Note:</strong> {tool.note}</p>
              <dl>
                <div><dt>Category</dt><dd>{showCategory ? <a href={`#/category/${category.id}`}>{category.name}</a> : category.name}</dd></div>
                <div><dt>Access type</dt><dd>{tool.access}</dd></div>
                <div><dt>Pricing</dt><dd>{tool.pricing}</dd></div>
                <div><dt>Difficulty</dt><dd>{tool.difficulty}</dd></div>
                <div className="wide"><dt>Official website</dt><dd className="url">{tool.url}</dd></div>
              </dl>
              <div className="actions">
                <a className="btn" href={tool.url} target="_blank" rel="noopener noreferrer" onClick={() => markOpened(tool.id)}>Open official site <Icon name="open" size={16} /></a>
                <button className="btn btn-quiet" onClick={() => copyUrl(tool.url)}><Icon name="copy" size={16} /> Copy URL</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
