import { useState } from 'react';
import { mailto } from '../data';
import { PartHead } from '../parts';
import { GlyphSheet } from './Home';

const EOSIN_CUTS = [
  { name: 'Display Hairline', style: { fontFamily: "'Eosin Display'", fontWeight: 100 } },
  { name: 'Display Light', style: { fontFamily: "'Eosin Display'", fontWeight: 300 } },
  { name: 'Display Regular', style: { fontFamily: "'Eosin Display'", fontWeight: 400 } },
  { name: 'Text Italic', style: { fontFamily: "'Eosin Text'", fontStyle: 'italic', fontWeight: 400 } },
];

const HEMA_CUTS = [
  { name: 'Mono Light', style: { fontFamily: "'Hematoxylin Mono'", fontWeight: 300 } },
  { name: 'Mono Regular', style: { fontFamily: "'Hematoxylin Mono'", fontWeight: 400 } },
  { name: 'Type Light', style: { fontFamily: "'Hematoxylin Type'", fontWeight: 300 } },
  { name: 'Type Regular', style: { fontFamily: "'Hematoxylin Type'", fontWeight: 400 } },
];

export default function TypePage(): JSX.Element {
  const [sample, setSample] = useState('Accession 26-001');
  return (
    <>
      <section className="report-head" aria-labelledby="type-title">
        <div>
          <span className="label">Part B. Type</span>
          <h1 id="type-title" className="display-xl">Eosin <em className="stain">&amp;</em> Hematoxylin</h1>
        </div>
        <div>
          <p className="body">Two families named after the stains on every slide I accession. Eosin is in early access; Hematoxylin is in review.</p>
          <a className="btn" href={mailto('Eosin license')}>Ask about a license</a>
        </div>
      </section>

      <section className="part" aria-labelledby="tester-title">
        <PartHead id="tester-title" title="Tester" detail="Type to set your own line" />
        <label className="visually-hidden" htmlFor="tester">Sample text</label>
        <input id="tester" className="tester" style={{ marginTop: 'var(--space-6)' }} value={sample} onChange={e => setSample(e.target.value)} spellCheck={false} />
      </section>

      <section className="part" aria-labelledby="eosin-title">
        <PartHead id="eosin-title" title="AC26-001. Eosin 0.14" detail="Early access / Display and Text cuts" />
        <div className="sheet">
          {EOSIN_CUTS.map(cut => (
            <div key={cut.name} className="cut">
              <span className="label">{cut.name}</span>
              <span className="cut-sample" style={cut.style}>{sample || 'Eosin'}</span>
            </div>
          ))}
        </div>
        <GlyphSheet />
        <p className="note" style={{ marginTop: 'var(--space-5)' }}>Numbered for review, as every round is. 033 is the single-storey g; 056 and 064 are this round&apos;s spacing notes.</p>
      </section>

      <section id="hematoxylin" className="part" aria-labelledby="hema-title">
        <PartHead id="hema-title" title="AC26-002. Hematoxylin 0.340" detail="In review / Mono and Type cuts" />
        <div className="sheet">
          {HEMA_CUTS.map(cut => (
            <div key={cut.name} className="cut">
              <span className="label">{cut.name}</span>
              <span className="cut-sample" style={{ ...cut.style, fontSize: 'var(--title-l)' }}>{sample || 'Hematoxylin'}</span>
            </div>
          ))}
        </div>
        <GlyphSheet mono />
        <p className="note" style={{ marginTop: 'var(--space-5)' }}>Plain-zero web proof. Every label, field and paragraph on this site is set in Hematoxylin Mono.</p>
      </section>
    </>
  );
}
