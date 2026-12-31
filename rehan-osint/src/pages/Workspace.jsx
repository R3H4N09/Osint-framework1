import { useRef, useState } from 'react';
import { useStored } from '../hooks/useStored.js';
import { useLibrary } from '../components/Library.jsx';
import { load, save, copyText } from '../utils/storage.js';

const STATUS = ['Lead', 'Confirmed', 'Unknown'];
const BLANK = { title: '', url: '', body: '', status: 'Lead' };

const isWebUrl = (s) => { try { return ['http:', 'https:'].includes(new URL(s).protocol); } catch { return false; } };
const stamp = (iso) => new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

function toMarkdown(question, notes) {
  const items = notes.map((n) => [`## ${n.title}`, `Status: ${n.status}`, ...(n.url ? [`Source: ${n.url}`] : []), `Recorded: ${stamp(n.created)}`, '', n.body].join('\n'));
  return [`# Research notes`, question && `Question: ${question}`, ...items].filter(Boolean).join('\n\n');
}

// Accept only well-formed notes from an imported file.
const clean = (n) => n && typeof n.title === 'string' && {
  id: typeof n.id === 'string' ? n.id : crypto.randomUUID(),
  title: n.title,
  url: typeof n.url === 'string' ? n.url : '',
  body: typeof n.body === 'string' ? n.body : '',
  status: STATUS.includes(n.status) ? n.status : 'Unknown',
  created: !Number.isNaN(Date.parse(n.created)) ? n.created : new Date().toISOString(),
};

const newId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export default function Workspace() {
  const [notes, setNotes] = useStored('notes', []);
  const [question, setQuestion] = useStored('question', '');
  const [draft, setDraft] = useState(BLANK);
  const [editing, setEditing] = useState(null);
  const [confirming, setConfirming] = useState(null);
  const [error, setError] = useState('');
  const [exported, setExported] = useState('');
  const file = useRef(null);
  const titleInput = useRef(null);
  const { notify } = useLibrary();
  const set = (key) => (e) => setDraft({ ...draft, [key]: e.target.value });

  const reset = () => { setDraft(BLANK); setEditing(null); setError(''); };

  const submit = (e) => {
    e.preventDefault();
    const title = draft.title.trim();
    const url = draft.url.trim();
    if (!title) return setError('Add a title for this note.');
    if (url && !isWebUrl(url)) return setError('The source URL must start with http:// or https://');
    const next = editing
      ? notes.map((n) => (n.id === editing ? { ...n, ...draft, title, url } : n))
      : [{ ...draft, title, url, id: newId(), created: new Date().toISOString() }, ...notes];
    setNotes(next);
    const stored = save('notes', next);
    notify(stored ? (editing ? 'Note updated' : 'Note saved') : 'This browser is blocking storage. Export before you leave.');
    reset();
  };

  const edit = (n) => { setDraft({ title: n.title, url: n.url, body: n.body, status: n.status }); setEditing(n.id); titleInput.current.focus(); };

  const remove = (id) => {
    if (confirming !== id) return setConfirming(id);
    setNotes(notes.filter((n) => n.id !== id));
    if (editing === id) reset();
    setConfirming(null);
    notify('Note deleted');
  };

  const download = async (name, text, type) => {
    setExported(text); // Kept on screen in case the download is blocked.
    // Hosted claude.ai pages save files through their own prompt; elsewhere use a normal link.
    const hosted = await window.claude?.use?.('downloads');
    if (hosted) {
      try { await hosted.save({ filename: name, data: text }); } catch { notify('Not saved. You can copy the export below.'); }
      return;
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };

  const importFile = async (e) => {
    const picked = e.target.files[0];
    e.target.value = '';
    if (!picked) return;
    try {
      const data = JSON.parse(await picked.text());
      const incoming = data.notes.map(clean).filter(Boolean);
      const known = new Set(load('notes', []).map((n) => n.id));
      const fresh = incoming.filter((n) => !known.has(n.id));
      setNotes([...fresh, ...notes]);
      if (!question && typeof data.question === 'string') setQuestion(data.question);
      notify(`Imported ${fresh.length} note${fresh.length === 1 ? '' : 's'}`);
    } catch {
      notify('That file is not a REHAN OSINT JSON export.');
    }
  };

  return (
    <div className="page">
      <h1>Research workspace</h1>
      <p className="lead">Notes stay in this browser on this device unless you export them. Clearing browser data deletes them. They are not encrypted, so never store passwords or private information here.</p>

      <label className="question">
        <span>Research question</span>
        <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="What do you need to establish?" />
      </label>

      <div className="workspace">
        <form className="note-form glass" onSubmit={submit}>
          <h2>{editing ? 'Edit note' : 'New note'}</h2>
          <label>Title<input ref={titleInput} value={draft.title} onChange={set('title')} /></label>
          <label>Source URL<input value={draft.url} onChange={set('url')} inputMode="url" placeholder="https://" /></label>
          <label>Certainty<select value={draft.status} onChange={set('status')}>{STATUS.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label>Notes<textarea rows={6} value={draft.body} onChange={set('body')} placeholder="What did you see, and in what context?" /></label>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions">
            <button className="btn" type="submit">{editing ? 'Update note' : 'Save note'}</button>
            {editing && <button type="button" className="btn btn-quiet" onClick={reset}>Cancel</button>}
          </div>
        </form>

        <div>
          <div className="actions export">
            <button className="btn btn-quiet" disabled={!notes.length} onClick={() => download('rehan-osint-notes.md', toMarkdown(question, notes), 'text/markdown')}>Export Markdown</button>
            <button className="btn btn-quiet" disabled={!notes.length} onClick={() => download('rehan-osint-notes.json', JSON.stringify({ question, notes }, null, 2), 'application/json')}>Export JSON</button>
            <button className="btn btn-quiet" onClick={() => file.current.click()}>Import JSON</button>
            <input ref={file} type="file" accept=".json,application/json" onChange={importFile} hidden />
          </div>
          {exported && (
            <details className="exported">
              <summary>No file appeared? Copy the export instead</summary>
              <textarea readOnly rows={8} value={exported} aria-label="Exported text" />
              <button className="btn btn-quiet" onClick={async () => notify((await copyText(exported)) ? 'Export copied' : 'Select the text and copy it')}>Copy export</button>
            </details>
          )}
          {!notes.length ? (
            <div className="empty"><h2>No notes yet</h2><p>Save your first source with its URL. The date and time are recorded for you.</p></div>
          ) : (
            <ul className="notes">
              {notes.map((n) => (
                <li key={n.id}>
                  <h3>{n.title}</h3>
                  <p className="muted"><span className={`status-tag s-${n.status}`}>{n.status}</span> Recorded {stamp(n.created)}</p>
                  {n.url && isWebUrl(n.url) && <p className="url"><a href={n.url} target="_blank" rel="noopener noreferrer">{n.url}</a></p>}
                  {n.body && <p className="note-body">{n.body}</p>}
                  <button className="link" onClick={() => edit(n)}>Edit</button>
                  <button className="link" onClick={() => remove(n.id)} onBlur={() => setConfirming(null)}>{confirming === n.id ? 'Confirm delete' : 'Delete'}</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
