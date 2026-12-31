import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Layout } from './components/Layout.jsx';
import { LibraryProvider } from './components/Library.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';
import { useRoute } from './hooks/useRoute.js';
import { useStored } from './hooks/useStored.js';
import { categoryById } from './utils/filters.js';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import Categories from './pages/Categories.jsx';
import Category from './pages/Category.jsx';
import Workflow from './pages/Workflow.jsx';
import Workspace from './pages/Workspace.jsx';
import About from './pages/About.jsx';

const PAGES = { explore: Explore, categories: Categories, workflow: Workflow, workspace: Workspace, about: About };
const TITLES = { explore: 'Explore Tools', categories: 'Categories', workflow: 'Research Workflow', workspace: 'Workspace', about: 'About' };

export default function App() {
  const [page = '', id, toolId] = useRoute();
  const [search, setSearch] = useState(false);
  const [prefs, setPrefs] = useStored('prefs', {});
  const isCategory = page === 'category' && Object.hasOwn(categoryById, id);
  const Page = Object.hasOwn(PAGES, page) ? PAGES[page] : null;
  // Unknown addresses fall back to the homepage.
  const current = isCategory ? 'category' : Page ? page : '';

  useEffect(() => {
    const root = document.documentElement.classList;
    root.toggle('no-motion', !!prefs.motion);
    root.toggle('solid', !!prefs.glass);
    root.toggle('large', !!prefs.text);
  }, [prefs]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const name = isCategory ? categoryById[id].name : TITLES[current];
    document.title = name ? `${name} | REHAN OSINT` : 'REHAN OSINT';
  }, [current, id]);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion={prefs.motion ? 'always' : 'user'}>
      <LibraryProvider>
        <Layout page={current} prefs={prefs} setPrefs={setPrefs} onSearch={() => setSearch(true)}>
          <motion.div key={current} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {isCategory ? <Category id={id} toolId={toolId} /> : Page ? <Page /> : <Home />}
          </motion.div>
        </Layout>
        {search && <CommandPalette onClose={() => setSearch(false)} />}
      </LibraryProvider>
    </MotionConfig>
  );
}
