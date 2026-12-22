import { Link } from 'react-router-dom';

export default function NotFound(): JSX.Element {
  return (
    <section className="report-head" aria-labelledby="nf-title">
      <div>
        <span className="label">Specimen not received / 404</span>
        <h1 id="nf-title" className="display-l">No specimen <em className="stain">at this address.</em></h1>
      </div>
      <div>
        <p className="body">The page may have moved in the redesign.</p>
        <Link className="btn quiet" to="/work">Open the index</Link>
      </div>
    </section>
  );
}
