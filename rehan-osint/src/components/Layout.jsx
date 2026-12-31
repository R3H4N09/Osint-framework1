import { useEffect, useState } from 'react';
import { Icon } from './Icons.jsx';
import { useStored } from '../hooks/useStored.js';

const LINKS = [['', 'Home'], ['explore', 'Explore Tools'], ['categories', 'Categories'], ['workflow', 'Research Workflow'], ['workspace', 'Workspace'], ['about', 'About']];
const OPTIONS = [['motion', 'Reduce motion'], ['glass', 'Solid surfaces'], ['text', 'Larger text']];

export function Layout({ page, prefs, setPrefs, onSearch, children }) {
  const [menu, setMenu] = useState(false);
  const [access, setAccess] = useState(false);
  const active = page === 'category' ? 'categories' : page;

  useEffect(() => { setMenu(false); setAccess(false); }, [page]);
  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') { setMenu(false); setAccess(false); } };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      <header className="nav glass">
        <a className="brand" href="#/">
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M5 13h6M11 13c4 0 3-7 9-7M11 13c4 0 3 7 9 7M11 13h9" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="5" cy="13" r="3.5" fill="currentColor" /><circle cx="21" cy="6" r="2" fill="currentColor" /><circle cx="21" cy="13" r="2" fill="currentColor" /><circle cx="21" cy="20" r="2" fill="currentColor" /></svg>
          <span>REHAN OSINT</span>
        </a>
        <nav id="menu" className={menu ? 'open' : ''} aria-label="Main">
          {LINKS.map(([path, label]) => <a key={label} href={`#/${path}`} aria-current={active === path ? 'page' : undefined}>{label}</a>)}
        </nav>
        <div className="nav-tools">
          <button className="search-btn" onClick={onSearch} aria-label="Search the framework"><Icon name="search" size={17} /><span>Search</span><kbd>Ctrl K</kbd></button>
          <button className="icon-btn" onClick={() => setAccess(!access)} aria-expanded={access} aria-label="Accessibility options"><Icon name="access" /></button>
          <button className="icon-btn menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu" aria-label="Menu"><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
        {access && (
          <fieldset className="prefs glass">
            <legend className="sr">Accessibility options</legend>
            {OPTIONS.map(([key, label]) => (
              <label key={key}><input type="checkbox" checked={!!prefs[key]} onChange={(e) => setPrefs({ ...prefs, [key]: e.target.checked })} /> {label}</label>
            ))}
          </fieldset>
        )}
      </header>

      <main id="main" tabIndex={-1}>{children}</main>

      <footer className="foot">
        <p><strong>REHAN OSINT</strong><br />Curated public-source research directory. Final edition, 29 December 2026.</p>
        <p>Services, free tiers and links can change. Re-check a tool before relying on it. <a href="#/about">Read the responsible-use rules</a>.</p>
      </footer>
    </>
  );
}
