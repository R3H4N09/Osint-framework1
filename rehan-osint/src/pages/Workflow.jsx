import { useState } from 'react';
import { motion } from 'motion/react';
import { Icon } from '../components/Icons.jsx';
import { principles, steps } from '../data/workflow.js';
import { categoryById, toolsIn } from '../utils/filters.js';

export default function Workflow() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <div className="page">
      <h1>Research workflow</h1>
      <p className="lead">Six steps from a question to a report. Select a step to see where the tools fit.</p>

      <ol className="steps" style={{ '--progress': active / (steps.length - 1) }}>
        {steps.map((s, i) => (
          <li key={s.name} className={i <= active ? 'done' : ''}>
            <button onClick={() => setActive(i)} aria-current={i === active ? 'step' : undefined}>
              <span className="dot">{i + 1}</span>{s.name}
            </button>
          </li>
        ))}
      </ol>

      <motion.section key={step.name} className="step-panel glass" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
        <h2>{step.name}</h2>
        <p className="step-text">{step.text}</p>
        {step.categories.length ? (
          <>
            <p className="muted">Suggested places to start (a guide added by this app, not part of the framework text):</p>
            <ul className="suggest">
              {step.categories.map((id) => (
                <li key={id}>
                  <a href={`#/category/${id}`}><Icon name={id} size={18} />{categoryById[id].name}</a>
                  <span>{toolsIn(id).map((t) => t.name).join(', ')}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="muted">No tool needed yet. Write your question in the <a href="#/workspace">workspace</a> before opening any.</p>
        )}
        <div className="actions">
          <button className="btn btn-quiet" disabled={active === 0} onClick={() => setActive(active - 1)}>Previous step</button>
          <button className="btn" disabled={active === steps.length - 1} onClick={() => setActive(active + 1)}>Next step</button>
        </div>
      </motion.section>

      <h2 className="section-title">Four principles</h2>
      <div className="principles">
        {principles.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
      </div>
    </div>
  );
}
