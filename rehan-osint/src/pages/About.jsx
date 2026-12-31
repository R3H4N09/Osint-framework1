import { limitations, rules, selectionNote } from '../data/workflow.js';

export default function About() {
  return (
    <div className="page narrow">
      <h1>About REHAN OSINT</h1>
      <p className="lead">OSINT (Open-Source Intelligence) is the process of collecting, checking and analysing information that is lawfully available to the public. A tool can help you find a lead, but it cannot replace verification, judgement or responsible handling.</p>

      <h2 className="section-title">Responsible use</h2>
      <ul className="rules">{rules.map((r) => <li key={r}>{r}</li>)}</ul>

      <h2 className="section-title">Important limitations</h2>
      <p>{limitations}</p>

      <h2 className="section-title">How tools were selected</h2>
      <p>{selectionNote}</p>

      <h2 className="section-title">Reading the labels</h2>
      <p>Browser means a tool works mainly in a web browser. Desktop means installed software. Extension means a browser add-on. Data means it may require working with datasets. Free and Freemium labels are indicative, not guarantees, because plans and limits can change.</p>
      <p>The pricing filter groups those labels. A tool can appear in more than one group, and tools marked “Account required” have no price stated in the framework.</p>
    </div>
  );
}
