import { useEffect, type ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { getProjectScreenshots, type Project } from '../data/projects';
import { editorialText as text } from './content';
import { setPageMetadata } from './metadata';
import { hasUnknown, orderedProjects, projects } from './projectContent';
import WorkIndex from './WorkIndex';

function TextSection({ heading, copy }: { heading: string; copy?: string }) {
  if (!copy) return null;
  return <section className="case-section"><h2>{heading}</h2><p>{text(copy)}</p></section>;
}

function ProjectNotes({ project }: { project: Project }) {
  const role = project.myRole || project.role?.join(', ') || '[unknown]';
  const unresolved = [
    { heading: 'Role', copy: hasUnknown(role) ? role : undefined },
    { heading: 'Problem', copy: hasUnknown(project.problem) ? project.problem : undefined },
    { heading: 'Outcome', copy: hasUnknown(project.outcome) ? project.outcome : undefined },
  ].filter(item => item.copy);
  if (!unresolved.length && !project.evidence && !project.sources?.length && !project.openItems?.length) return null;
  return <details className="project-notes">
    <summary>Sources and project notes</summary>
    <div className="project-notes-content">
      <p className="notes-status">Documentation under review. Unresolved details remain marked [unknown].</p>
      {unresolved.map(item => <TextSection key={item.heading} heading={item.heading} copy={item.copy} />)}
      <TextSection heading="Evidence" copy={project.evidence} />
      {project.sources?.length && <section className="case-section"><h2>Sources</h2><ul>{project.sources.map(source => <li key={source.label}>{source.url ? <a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<span className="visually-hidden"> in a new tab</span></a> : source.label}</li>)}</ul></section>}
      {project.openItems?.length && <section className="case-section"><h2>Open items</h2><ul>{project.openItems.map(item => <li key={item}>{text(item)}</li>)}</ul></section>}
    </div>
  </details>;
}

export default function Projects({ notFound }: { notFound: ReactNode }) {
  const { projectId } = useParams();
  const { state } = useLocation();
  const project = projects.find(item => item.slug === projectId);
  useEffect(() => {
    if (projectId) setPageMetadata(project?.title, project?.summary);
    else setPageMetadata('Projects', 'Browse projects by austin carson, from web tools and design systems to learning apps and visual experiments.');
  }, [projectId, project]);
  if (!projectId) return <WorkIndex />;
  if (!project) return notFound;
  const images = getProjectScreenshots(project);
  const next = orderedProjects[(orderedProjects.indexOf(project) + 1) % orderedProjects.length];
  const outbound = project.liveUrl || (/^https:\/\//.test(project.url) || project.url.startsWith('/html-projects/') ? project.url : undefined);
  const knownRole = project.role?.filter(role => !hasUnknown(role));
  return <article className="detail-page">
    <Link className="text-link back-link" to={{ pathname: '/work', search: state?.indexSearch }} state={{ returnSlug: state?.returnSlug }}><ArrowLeft className="ui-icon" aria-hidden="true" />Back to projects</Link>
    <header className="detail-header">
      <p className="eyebrow">{project.category}{!project.date.startsWith('Documented') && ` / ${project.date}`}</p>
      <h1>{project.title}</h1><p className="lead">{text(project.summary)}</p>
      <p className="case-type">{project.type || project.category}{project.status && ` / ${project.status === 'In Progress' ? 'In progress' : project.status}`}</p>
      {outbound && <a className="text-link" href={outbound} target="_blank" rel="noopener noreferrer">Open project <span className="visually-hidden">in a new tab</span><ArrowUpRight className="ui-icon" aria-hidden="true" /></a>}
      {project.slug === 'signal-arcade' && <a className="text-link" href="/work/signal-arcade?view=archive">Open the interactive study <ArrowUpRight className="ui-icon" aria-hidden="true" /></a>}
    </header>
    {images[0] && <figure className={`case-hero ${project.screenshotLayouts?.[0] === 'portrait' ? 'portrait' : ''}`}><img src={images[0]} alt={project.screenshotAlt || `${project.title} interface`} /><figcaption>{text(project.screenshotCaptions?.[0] || `${project.title}. Project image from the portfolio archive.`)}</figcaption></figure>}
    <div className="case-body">
      <aside className="case-facts" aria-label="Project details"><dl>
        {Boolean(knownRole?.length) && <><dt>Role</dt><dd>{knownRole?.join(', ')}</dd></>}
        <dt>Tools</dt><dd>{project.stack?.join(', ') || '[unknown]'}</dd>
        {project.focus?.length && <><dt>Focus</dt><dd>{project.focus.join(', ')}</dd></>}
      </dl></aside>
      <div className="case-copy">
        <TextSection heading="Context" copy={project.overview || project.description} />
        <TextSection heading="Role" copy={hasUnknown(project.myRole) ? undefined : project.myRole} />
        <TextSection heading="Problem" copy={hasUnknown(project.problem) ? undefined : project.problem} />
        <TextSection heading="Approach" copy={project.approach} />
        {project.approachSteps?.length && <ol className="approach-steps">{project.approachSteps.map(step => <li key={step.title}><h3>{text(step.title)}</h3><p>{text(step.body)}</p></li>)}</ol>}
        <TextSection heading="Implementation" copy={project.engineering} />
        {project.keyDecisions?.length && <section className="case-section"><h2>Key decisions</h2><ul>{project.keyDecisions.map(decision => <li key={decision}>{text(decision)}</li>)}</ul></section>}
        <TextSection heading="Outcome" copy={hasUnknown(project.outcome) ? undefined : project.outcome} />
        <TextSection heading="Learning" copy={project.learned} />
        {project.nextImprovements?.length && <section className="case-section"><h2>Next improvements</h2><ul>{project.nextImprovements.map(item => <li key={item}>{text(item)}</li>)}</ul></section>}
        <ProjectNotes key={project.slug} project={project} />
      </div>
    </div>
    {images.length > 1 && <section className="case-gallery" aria-label="Additional project images">{images.slice(1).map((image, index) => <figure key={image} className={project.screenshotLayouts?.[index + 1] === 'portrait' ? 'portrait' : ''}><img src={image} alt={text(project.screenshotCaptions?.[index + 1] || `${project.title}, additional view ${index + 2}`)} loading="lazy" /><figcaption>{text(project.screenshotCaptions?.[index + 1] || `${project.title}, view ${index + 2}`)}</figcaption></figure>)}</section>}
    <nav className="next-project" aria-label="Next project"><span className="eyebrow">Next project</span><Link to={`/work/${next.slug}`} state={state}>{next.title}<ArrowUpRight className="ui-icon" aria-hidden="true" /></Link></nav>
  </article>;
}
