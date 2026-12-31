import { useEffect, useRef } from 'react';
import { ToolRow } from '../components/ToolRow.jsx';
import { Icon } from '../components/Icons.jsx';
import { categories } from '../data/categories.js';
import { categoryById, toolsIn } from '../utils/filters.js';

export default function Category({ id, toolId }) {
  const category = categoryById[id];
  const side = useRef(null);
  const i = categories.indexOf(category);
  const prev = categories[i - 1];
  const next = categories[i + 1];

  // On phones the sidebar is a horizontal strip; keep the current item in view.
  useEffect(() => {
    const strip = side.current;
    const item = strip?.querySelector('[aria-current]');
    if (item) strip.scrollLeft = item.offsetLeft - strip.offsetLeft - 16;
  }, [id]);

  return (
    <div className="page with-side">
      <nav ref={side} className="side glass" aria-label="Categories">
        {categories.map((c) => (
          <a key={c.id} href={`#/category/${c.id}`} aria-current={c.id === id ? 'page' : undefined}>
            <Icon name={c.id} size={18} /><span>{c.name}</span>
          </a>
        ))}
      </nav>
      <div key={id} className="side-content">
        <div className="cat-head">
          <span className="cat-symbol"><Icon name={id} size={34} /></span>
          <div>
            <h1>{category.name}</h1>
            <p className="lead">{category.description}</p>
            <p className="muted">Category {category.number} of {categories.length}, {toolsIn(id).length} tools</p>
          </div>
        </div>
        <ul className="rows">
          {toolsIn(id).map((t) => <ToolRow key={t.id} tool={t} showCategory={false} defaultOpen={t.id === toolId} />)}
        </ul>
        <div className="pager">
          {prev ? <a href={`#/category/${prev.id}`}><small>Previous</small>{prev.name}</a> : <span />}
          {next && <a className="next" href={`#/category/${next.id}`}><small>Next</small>{next.name}</a>}
        </div>
      </div>
    </div>
  );
}
