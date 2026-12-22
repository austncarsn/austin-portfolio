import { Link, useParams, useSearchParams } from 'react-router-dom';
import { cassetteColors, caseNumber, films, getProjectScreenshots, orderedProjects, pieces, projectFilters, text } from '../data';
import { Back, Cassette, PartHead } from '../parts';
import NotFound from './NotFound';

type OrderedProject = (typeof orderedProjects)[number];

function hasUnknown(value?: string): boolean {
  return Boolean(value?.includes('[unknown]'));
}

function Section({ heading, copy }: { heading: string; copy?: string }): JSX.Element | null {
  if (!copy || hasUnknown(copy)) return null;
  return <section className="report-section"><h2>{heading}</h2><p className="body">{text(copy)}</p></section>;
}

function List({ heading, items }: { heading: string; items?: string[] }): JSX.Element | null {
  if (!items?.length) return null;
  return <section className="report-section"><h2>{heading}</h2><ul className="body">{items.map(item => <li key={item}>{text(item)}</li>)}</ul></section>;
}

export function Work(): JSX.Element {
  const [params, setParams] = useSearchParams();
  const active = params.get('filter') || 'all';
  const filter = projectFilters.find(f => f.id === active) || projectFilters[0];
  const list = filter.categories.length ? orderedProjects.filter(p => filter.categories.includes(p.category)) : orderedProjects;
  const showExhibits = filter.id === 'all';

  return (
    <>
      <section className="report-head" aria-labelledby="work-title">
        <div>
          <span className="label">Part A. Work</span>
          <h1 id="work-title" className="display-l">Every case on file, <em className="stain">numbered.</em></h1>
        </div>
        <p className="body">{orderedProjects.length} project reports, the film library and The Accents. Each cassette opens its full report.</p>
      </section>

      <section className="part" style={{ marginTop: 'var(--space-7)' }} aria-labelledby="index-title">
        <PartHead id="index-title" title="Cassette index" detail={`${list.length + (showExhibits ? 2 : 0)} shown`} />
        <ul className="filters" aria-label="Filter projects">
          {projectFilters.map(f => (
            <li key={f.id}>
              <button type="button" aria-pressed={f.id === filter.id} onClick={() => setParams(f.id === 'all' ? {} : { filter: f.id }, { replace: true })}>{f.label}</button>
            </li>
          ))}
        </ul>
        <ul className="cassettes">
          {list.map(project => {
            const index = orderedProjects.indexOf(project);
            return (
              <Cassette key={project.slug} id={caseNumber(index)} color={cassetteColors[index % cassetteColors.length]}
                status={project.status === 'In Progress' ? 'In progress' : project.status || project.category}
                title={project.title} description={text(project.summary)}
                tools={(project.stack || []).slice(0, 3).join(' / ') || project.category}
                href={`/work/${project.slug}`} image={getProjectScreenshots(project)[0]} />
            );
          })}
          {showExhibits && (
            <>
              <Cassette id="AC-FLM" color="#1B1830" status="On view" title="Films" description="AI-generated films, visual experiments and imagined worlds." tools={`${films.length} reels / video library`} href="/films" image={films[0]?.poster} />
              <Cassette id="AC-ACC" color="#F4F4F0" status="Inquiry only" title="The Accents" description="A studio mockup study of cameo accents: portraits, florals and ornamental frames." tools={`${pieces.length} pieces / inquiry only`} href="/shop" image={pieces.find(p => p.image)?.image ?? undefined} />
            </>
          )}
        </ul>
      </section>
    </>
  );
}

export function ProjectReport(): JSX.Element {
  const { projectId } = useParams();
  const project = orderedProjects.find(p => p.slug === projectId) as OrderedProject | undefined;
  if (!project) return <NotFound />;
  const index = orderedProjects.indexOf(project);
  const next = orderedProjects[(index + 1) % orderedProjects.length];
  const images = getProjectScreenshots(project);
  const outbound = project.liveUrl || (/^https:\/\//.test(project.url) || project.url.startsWith('/html-projects/') ? project.url : undefined);
  const role = project.role?.filter(r => !hasUnknown(r));

  return (
    <article>
      <Back to="/work">Back to the index</Back>
      <header className="report-head">
        <div>
          <span className="label">Report {caseNumber(index)} / {project.category}{!project.date.startsWith('Documented') && ` / ${project.date}`}</span>
          <h1 className="display-l">{project.title}</h1>
          <p className="lead">{text(project.summary)}</p>
        </div>
        <div>
          <span className="label">Status</span>
          <span>{project.status === 'In Progress' ? 'In progress' : project.status || 'Documented'}</span>
          {outbound && <a className="btn quiet" href={outbound} target="_blank" rel="noopener noreferrer">Open project<span className="visually-hidden"> in a new tab</span></a>}
          {project.slug === 'signal-arcade' && <a className="small" href="/work/signal-arcade?view=archive">Open the interactive study</a>}
        </div>
      </header>

      {images[0] && (
        <figure className="plate">
          <img src={images[0]} alt={project.screenshotAlt || `${project.title} interface`} />
          <figcaption className="label">Plate 1. {text(project.screenshotCaptions?.[0] || `${project.title}, project image`)}</figcaption>
        </figure>
      )}

      <div className="report-body">
        <aside aria-label="Project details">
          <dl className="facts" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
            {Boolean(role?.length) && <div><dt className="label">Role</dt><dd>{role?.join(', ')}</dd></div>}
            {Boolean(project.stack?.length) && <div><dt className="label">Tools</dt><dd>{project.stack?.join(', ')}</dd></div>}
            {Boolean(project.focus?.length) && <div><dt className="label">Focus</dt><dd>{project.focus?.join(', ')}</dd></div>}
            {project.type && <div><dt className="label">Type</dt><dd>{project.type}</dd></div>}
          </dl>
        </aside>
        <div>
          <Section heading="Clinical history" copy={project.overview || project.description} />
          <Section heading="Role" copy={project.myRole} />
          <Section heading="Problem" copy={project.problem} />
          <Section heading="Approach" copy={project.approach} />
          {Boolean(project.approachSteps?.length) && (
            <section className="report-section"><h2>Procedure</h2>
              <ol className="body">{project.approachSteps?.map(step => <li key={step.title}><strong style={{ fontWeight: 400, textTransform: 'uppercase', letterSpacing: 'var(--track-label)' }}>{text(step.title)}.</strong> {text(step.body)}</li>)}</ol>
            </section>
          )}
          <Section heading="Implementation" copy={project.engineering} />
          <List heading="Key decisions" items={project.keyDecisions} />
          <Section heading="Final diagnosis" copy={project.outcome} />
          <Section heading="Learned" copy={project.learned} />
          <List heading="Next improvements" items={project.nextImprovements} />
          {Boolean(project.sources?.length) && (
            <details className="notes"><summary className="label">Sources</summary>
              <ul className="body" style={{ marginTop: 'var(--space-3)' }}>{project.sources?.map(s => <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : s.label}</li>)}</ul>
            </details>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <section className="part" aria-label="More plates">
          <div className="plates">
            {images.slice(1).map((src, i) => (
              <figure key={src} className="plate" style={{ marginTop: 0 }}>
                <img src={src} alt={text(project.screenshotCaptions?.[i + 1] || `${project.title}, view ${i + 2}`)} loading="lazy" decoding="async" />
                <figcaption className="label">Plate {i + 2}. {text(project.screenshotCaptions?.[i + 1] || `${project.title}, view ${i + 2}`)}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="next" aria-label="Next report">
        <span className="label">Next report, {caseNumber((index + 1) % orderedProjects.length)}</span>
        <Link to={`/work/${next.slug}`}>{next.title}</Link>
      </nav>
    </article>
  );
}
