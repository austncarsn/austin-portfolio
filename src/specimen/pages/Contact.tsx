import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, mailto } from '../data';
import { PartHead } from '../parts';

const TYPES = ['Typeface', 'Interface or prototype', 'Prompt system', 'Motion or short video', 'The Accents piece', 'Something else'];

// No backend: the form composes an email so nothing is stored on a server.
export function ContactForm(): JSX.Element {
  const [opened, setOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const type = String(data.get('type') || '');
    const needed = String(data.get('needed') || '');
    const notes = String(data.get('notes') || '').trim();
    const body = [`Submitted by: ${name || 'Not given'}`, `Specimen type: ${type}`, `Needed by: ${needed || 'No date'}`, '', notes].join('\n');
    window.location.href = mailto(`Specimen: ${type}${name ? ` from ${name}` : ''}`, body);
    setOpened(true);
  }

  return (
    <form className="form" onSubmit={submit} aria-label="Submit a specimen">
      <div className="field wide"><label className="label" htmlFor="f-name">Submitted by</label><input id="f-name" name="name" type="text" autoComplete="name" placeholder="Name and company" /></div>
      <div className="field"><label className="label" htmlFor="f-type">Specimen type</label><select id="f-type" name="type">{TYPES.map(t => <option key={t}>{t}</option>)}</select></div>
      <div className="field"><label className="label" htmlFor="f-date">Needed by</label><input id="f-date" name="needed" type="date" /></div>
      <div className="field wide"><label className="label" htmlFor="f-notes">Clinical history</label><textarea id="f-notes" name="notes" rows={4} placeholder="What it is, who it's for, what's broken" required /></div>
      <div className="form-foot">
        <p className="note" role="status">{opened ? `If no email app opened, write to ${CONTACT_EMAIL}.` : 'Opens your email app with this filled in.'}</p>
        <button className="btn" type="submit">Submit for accession</button>
      </div>
    </form>
  );
}

export default function Contact(): JSX.Element {
  return (
    <>
      <section className="report-head" aria-labelledby="contact-title">
        <div>
          <span className="label">Part C. Contact</span>
          <h1 id="contact-title" className="display-l">Send the problem. <em className="stain">I&apos;ll write up what I find.</em></h1>
        </div>
        <div>
          <p className="body">Austin Carson is a solo design engineer and pathology accessioning clerk in Missoula, Montana.</p>
          <a className="small" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </section>
      <section className="part contact" aria-labelledby="form-title">
        <div>
          <PartHead id="form-title" title="Requisition form" />
          <p className="body">Typefaces, interfaces, prompt systems and short films. Tell me what it is, who it&apos;s for and what&apos;s broken.</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
