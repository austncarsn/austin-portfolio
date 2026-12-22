import { Link } from 'react-router-dom';
import { barcode, films, orderedProjects } from '../data';

const PAGES = [
  { to: '/work', title: 'Work', note: `${orderedProjects.length} projects: interfaces, tools and AI systems` },
  { to: '/type', title: 'Type', note: 'Eosin and Hematoxylin, my two typefaces' },
  { to: '/shrimps', title: 'Shrimps', note: 'A magnet board built as a 3D object' },
  { to: '/films', title: 'Films', note: `${films.length} short AI films and visual experiments` },
  { to: '/shop', title: 'The Accents', note: 'Cameo accents, inquiry only' },
  { to: '/contact', title: 'Contact', note: 'Send me the problem' },
];

export default function Home(): JSX.Element {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <h1 id="home-title" className="display-l">Two typefaces named after the stains <em className="stain">I see every day.</em></h1>
        <p className="body">By day I accession pathology specimens. The rest of the time I draw type and build the interfaces and AI pipelines around it.</p>
      </section>

      <figure style={{ margin: 0 }}>
        <div className="slide" role="img" aria-label="A glass slide stained with the words Eosin and Hematoxylin, set in the two typefaces">
          <div className="slide-label">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="id">Eosin</span>
              <span>+ Hematoxylin</span>
            </div>
            <div className="barcode" aria-hidden="true">
              {barcode.map((w, i) => <span key={i} style={{ width: w * 2 }} />)}
            </div>
          </div>
          <div className="slide-stain" aria-hidden="true">
            <span className="slide-eosin">Eosin</span>
            <span className="slide-hema">Hematoxylin</span>
          </div>
        </div>
      </figure>

      <nav className="index" aria-label="Pages">
        <ul>
          {PAGES.map(page => (
            <li key={page.to}>
              <Link to={page.to}>
                <span className="title-l">{page.title}</span>
                <span className="body muted">{page.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
