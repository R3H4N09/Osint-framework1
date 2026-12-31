import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '../components/Icons.jsx';
import { categories } from '../data/categories.js';
import { toolsIn } from '../utils/filters.js';

// Eleven branches on one trunk; each opens to show its four tools.
export default function Categories() {
  const [open, setOpen] = useState(categories[0].id);
  return (
    <div className="page narrow">
      <h1>Categories</h1>
      <p className="lead">Open a branch to see its four tools, or go straight to the category.</p>
      <ol className="branches">
        {categories.map((c) => {
          const isOpen = open === c.id;
          return (
            <li key={c.id} className={isOpen ? 'is-open' : ''}>
              <span className="branch-node"><Icon name={c.id} size={22} /></span>
              <div className="branch-body">
                <h2>
                  <button onClick={() => setOpen(isOpen ? '' : c.id)} aria-expanded={isOpen} aria-controls={`b-${c.id}`}>
                    <span className="branch-num">{c.number}</span>{c.name}<Icon name="chevron" className="row-chevron" />
                  </button>
                </h2>
                <p>{c.description}</p>
                <a className="link" href={`#/category/${c.id}`}>View all {toolsIn(c.id).length} tools</a>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`b-${c.id}`} className="twigs-wrap" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
                      <ul className="twigs">
                        {toolsIn(c.id).map((t, i) => (
                          <motion.li key={t.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                            <a href={`#/category/${c.id}/${t.id}`}>{t.name}</a>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
