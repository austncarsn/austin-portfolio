import { useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { matchesProjectSearch, orderedProjects, projectFilters } from './content';
import ProjectSlides from './ProjectSlides';
import StudioMark from './StudioMark';

export default function WorkIndex() {
  const searchInput = useRef<HTMLInputElement>(null);
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const selected = projectFilters.find(filter => filter.id === params.get('category')) ?? projectFilters[0];
  const filtering = Boolean(query.trim()) || selected.id !== 'all';
  const matches = orderedProjects.filter(project =>
    (selected.id === 'all' || selected.categories.includes(project.category)) && matchesProjectSearch(project, query)
  );

  function updateFilter(name: 'q' | 'category', value: string) {
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set(name, value);
      else next.delete(name);
      return next;
    }, { replace: true });
  }

  return <section id="work" className="page-section work-index-page" aria-labelledby="work-heading" tabIndex={-1}>
    <header className="work-masthead">
      <h1 className="projected-title" id="work-heading"><StudioMark name="serial-section" />WORK</h1>
      <form className="work-query" role="search" onSubmit={event => event.preventDefault()}>
        <label className="visually-hidden" htmlFor="project-query">Find a project</label>
        <Search className="ui-icon" aria-hidden="true" />
        <input ref={searchInput} id="project-query" type="search" value={query}
          placeholder="Search projects" onChange={event => updateFilter('q', event.target.value)} />
        {query && <button type="button" aria-label="Clear search" onClick={() => {
          updateFilter('q', '');
          searchInput.current?.focus();
        }}><X className="ui-icon" aria-hidden="true" /></button>}
      </form>
    </header>
    <div className="work-filter-bar">
      <div className="work-filters" role="group" aria-label="Filter projects">
        {projectFilters.map(filter => <button key={filter.id} type="button" aria-pressed={selected.id === filter.id}
          onClick={() => updateFilter('category', filter.id === 'all' ? '' : filter.id)}>
          {filter.label}
        </button>)}
      </div>
      <p className="work-result-count" id="project-results" role="status">{matches.length} {matches.length === 1 ? 'project' : 'projects'}{filtering && ' found'}</p>
    </div>
    <section id="project-index" aria-labelledby="project-index-title" tabIndex={-1}>
      <h2 className="visually-hidden" id="project-index-title">Project index</h2>
      {matches.length > 0 ? <ProjectSlides key={params.toString()} items={matches} /> : <div className="search-empty">
        <p>No projects match these filters. Try a different category or search term.</p>
        <button type="button" onClick={() => {
          setParams(previous => {
            const next = new URLSearchParams(previous);
            next.delete('q');
            next.delete('category');
            return next;
          }, { replace: true });
          searchInput.current?.focus();
        }}>Reset filters</button>
      </div>}
    </section>
  </section>;
}
