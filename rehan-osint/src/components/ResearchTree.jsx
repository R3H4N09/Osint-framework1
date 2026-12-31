import { useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icons.jsx';
import { categories } from '../data/categories.js';
import { toolsIn } from '../utils/filters.js';

// The framework drawn as a tree: one question, eleven branches, four tools on each.
const STEP = 46;
const HEIGHT = STEP * categories.length;
const MID = HEIGHT / 2;

export function ResearchTree() {
  const [active, setActive] = useState(0);
  const y = (i) => STEP * i + STEP / 2;
  const current = categories[active];
  const tools = toolsIn(current.id);
  // Leaves sit around the active branch but never leave the frame.
  const leafY = (i) => Math.min(Math.max(y(active), 100), HEIGHT - 100) + (i - 1.5) * 50;

  return (
    <div className="tree" style={{ '--tree-h': `${HEIGHT}px` }}>
      <svg className="tree-wires" viewBox={`0 0 90 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
        {categories.map((c, i) => (
          <motion.path key={c.id} className={i === active ? 'on' : ''} d={`M0 ${MID} C 50 ${MID}, 40 ${y(i)}, 90 ${y(i)}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.04 * i }} />
        ))}
      </svg>

      <ul className="tree-branches">
        {categories.map((c, i) => (
          <li key={c.id}>
            <a href={`#/category/${c.id}`} className={i === active ? 'on' : ''} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="tree-node"><Icon name={c.id} size={18} /></span>
              <span className="tree-label">{c.name.replace(' (Self-Audit)', '')}</span>
            </a>
          </li>
        ))}
      </ul>

      <svg className="tree-wires tree-wires-leaf" viewBox={`0 0 60 ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
        {tools.map((t, i) => (
          <motion.path key={t.id} className="on" d={`M0 ${y(active)} C 34 ${y(active)}, 26 ${leafY(i)}, 60 ${leafY(i)}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.04 * i }} />
        ))}
      </svg>

      <ul className="tree-leaves" aria-label={`Tools in ${current.name}`}>
        {tools.map((t, i) => (
          <motion.li key={t.id} style={{ top: leafY(i) }} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + 0.04 * i }}>
            <a href={`#/category/${current.id}/${t.id}`}>{t.name}</a>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
