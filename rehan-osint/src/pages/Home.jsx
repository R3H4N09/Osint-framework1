import { ResearchTree } from '../components/ResearchTree.jsx';
import { useLibrary } from '../components/Library.jsx';
import { Icon } from '../components/Icons.jsx';
import { categories } from '../data/categories.js';
import { tools } from '../data/tools.js';
import { toolById } from '../utils/filters.js';

const PILLARS = [
  ['Beginner-friendly first', `${tools.filter((t) => t.difficulty.startsWith('Beginner')).length} tools carry a beginner label, so there is a clear place to start.`],
  ['Public-source research', 'OSINT means collecting, checking and analysing information that is lawfully available to the public.'],
  ['Responsible research', 'A tool can help you find a lead. It cannot replace verification, judgement or careful handling.'],
];

export default function Home() {
  const { recent, favorites } = useLibrary();
  const shelf = [['Recently opened', recent], ['Favourites', favorites]].filter(([, ids]) => ids.length);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Explore the Open Web. Understand the Intelligence.</h1>
          <p>A curated intelligence workspace bringing {tools.length} carefully selected open-source research tools into one organised environment.</p>
          <div className="actions">
            <a className="btn" href="#/explore">Explore Framework</a>
            <a className="btn btn-quiet" href="#/workflow">See the workflow</a>
          </div>
          <dl className="counts">
            <div><dd>{tools.length}</dd><dt>curated tools</dt></div>
            <div><dd>{categories.length}</dd><dt>research categories</dt></div>
          </dl>
        </div>
        <ResearchTree />
      </section>

      {shelf.length > 0 && (
        <section className="band shelf">
          {shelf.map(([title, ids]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul className="chips">
                {ids.map((id) => <li key={id}><a href={`#/category/${toolById[id].category}/${id}`}><Icon name={toolById[id].category} size={16} />{toolById[id].name}</a></li>)}
              </ul>
            </div>
          ))}
        </section>
      )}

      <section className="band pillars">
        {PILLARS.map(([title, text]) => <div key={title}><h2>{title}</h2><p>{text}</p></div>)}
      </section>
    </>
  );
}
