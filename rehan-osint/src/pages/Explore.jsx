import { useState } from 'react';
import { ToolRow } from '../components/ToolRow.jsx';
import { useLibrary } from '../components/Library.jsx';
import { Icon } from '../components/Icons.jsx';
import { categories } from '../data/categories.js';
import { tools } from '../data/tools.js';
import { ACCESS, EMPTY_FILTERS, LEVELS, PRICING, filterTools, toolById } from '../utils/filters.js';

// Kept outside the component so filters survive a visit to another page.
let remembered = EMPTY_FILTERS;

function Select({ label, value, onChange, options, all }) {
  return (
    <label className="select">
      <span className="sr">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {all && <option value="">{all}</option>}
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
}

export default function Explore() {
  const [filters, setFilters] = useState(remembered);
  const { favorites, recent, clearRecent } = useLibrary();
  const set = (key) => (value) => setFilters((f) => (remembered = { ...f, [key]: value }));
  const results = filterTools(filters, favorites);
  const dirty = Object.keys(EMPTY_FILTERS).some((k) => k !== 'sort' && filters[k] !== EMPTY_FILTERS[k]);
  const clear = () => setFilters((remembered = { ...EMPTY_FILTERS, sort: filters.sort }));
  const grouped = filters.sort === 'framework';

  return (
    <div className="page">
      <h1>Explore tools</h1>
      <div className="toolbar glass">
        <label className="field">
          <Icon name="search" size={18} />
          <span className="sr">Search tools</span>
          <input type="search" value={filters.query} onChange={(e) => set('query')(e.target.value)} placeholder={`Search all ${tools.length} tools`} />
        </label>
        <Select label="Category" value={filters.category} onChange={set('category')} all="All categories" options={categories.map((c) => [c.id, c.name])} />
        <Select label="Difficulty" value={filters.level} onChange={set('level')} all="Any level" options={LEVELS.map((l) => [l, l])} />
        <Select label="Access type" value={filters.access} onChange={set('access')} all="Any access" options={ACCESS.map((a) => [a, a])} />
        <Select label="Pricing" value={filters.pricing} onChange={set('pricing')} all="Any pricing" options={PRICING} />
        <Select label="Sort order" value={filters.sort} onChange={set('sort')} options={[['framework', 'By category'], ['az', 'Name A to Z'], ['za', 'Name Z to A']]} />
        <button className={`btn btn-quiet ${filters.favoritesOnly ? 'on' : ''}`} aria-pressed={filters.favoritesOnly} onClick={() => set('favoritesOnly')(!filters.favoritesOnly)}>
          <Icon name="star" size={16} /> Favourites ({favorites.length})
        </button>
      </div>

      <div className="status">
        <p aria-live="polite">{results.length} of {tools.length} tools</p>
        {dirty && <button className="link" onClick={clear}>Clear filters</button>}
      </div>

      {recent.length > 0 && !dirty && (
        <div className="recent">
          <h2>Recently opened</h2>
          <ul className="chips">{recent.map((id) => <li key={id}><a href={`#/category/${toolById[id].category}/${id}`}>{toolById[id].name}</a></li>)}</ul>
          <button className="link" onClick={clearRecent}>Clear history</button>
        </div>
      )}

      {!results.length ? (
        <div className="empty">
          <h2>No tools match these filters</h2>
          <p>{filters.favoritesOnly && !favorites.length ? 'You have no favourites yet. Select the star beside a tool to save it.' : 'Try a shorter search, or remove a filter.'}</p>
          <button className="btn" onClick={clear}>Clear filters</button>
        </div>
      ) : grouped ? (
        categories.map((c) => {
          const rows = results.filter((t) => t.category === c.id);
          return rows.length > 0 && (
            <section key={c.id} className="group">
              <h2><a href={`#/category/${c.id}`}>{c.name}</a></h2>
              <ul className="rows">{rows.map((t) => <ToolRow key={t.id} tool={t} />)}</ul>
            </section>
          );
        })
      ) : (
        <ul className="rows">{results.map((t) => <ToolRow key={t.id} tool={t} />)}</ul>
      )}
    </div>
  );
}
