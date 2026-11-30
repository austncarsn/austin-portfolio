import { projects as originalProjects } from '../data/projects';
import pieces from './pieces.json';

export const CONTACT_EMAIL = 'austncarsn@gmail.com';
export const destinations = [
  { path: '/', label: 'Studio' },
  { path: '/work', label: 'Work' },
  { path: '/films', label: 'Theater' },
  { path: '/shop', label: 'Shop' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];
export const BIO = 'Digital tools, type, films, and objects from the studio of austin carson in Missoula, Montana.';
export const ABOUT_PARAGRAPHS = [
  'I studied biology at Southern Methodist University. These days I split my time between the studio and a pathology lab in Missoula, where I work as a pathology accessioning clerk.',
  'I built VectorStudio to turn raster images into editable SVGs. Other things I make take a different form, from typefaces and short films to small studies in relief.',
];

// Match every query word against visitor-facing project information.
export function matchesProjectSearch(project: (typeof originalProjects)[number], query: string): boolean {
  const searchable = [project.title, project.category, project.summary, ...(project.stack || []), ...(project.focus || [])].join(' ').toLocaleLowerCase();
  return query.trim().toLocaleLowerCase().split(/\s+/).every(word => searchable.includes(word));
}

export function hasUnknown(value?: string): boolean {
  return Boolean(value?.includes('[unknown]'));
}

// The user selected the current SVG converter. Companion projects remain review candidates.
export const featuredSlugs = ['talivo', 'svg-converter', 'promptvault', 'montana-civic-data'];

export function editorialText(value: string): string {
  return value.replace(/\bAustin Carson\b/g, 'austin carson').replace(/\s*[\u2013\u2014]\s*/g, '. ').replace(/\.\s*\./g, '.');
}

const sentenceLabels: Record<string, string> = {
  'Video Workflow': 'Video workflow', 'Design System': 'Design system',
  'Color Tool': 'Color tool', 'SVG Collection': 'SVG collection',
  'Learning Interface': 'Learning interface', 'Icon System': 'Icon system',
  'Motion Study': 'Motion study', 'Prompt Tool': 'Prompt tool',
  'Native Learning Tool': 'Native learning tool', 'SVG Converter': 'SVG converter',
  'AI Interface': 'AI interface', 'Brand System': 'Brand system',
  'Learning App': 'Learning app', 'Prompt System': 'Prompt system',
  'Data Site': 'Data site', 'Web App': 'Web app',
  'Editorial Design System': 'Editorial design system', 'Regional History Site': 'Regional history site',
  'Brand Experience': 'Brand experience', 'Demo Shop': 'Demo shop',
};

// Keep the source record intact. Do not publish unverified metrics or curriculum counts.
export const projects = originalProjects.map(source => {
  const project = { ...source, category: sentenceLabels[source.category] || source.category, type: source.type && (sentenceLabels[source.type] || source.type) };
  if (project.slug === 'english-grammar-swift') {
    return {
      ...project,
      overview: 'English Grammar is a native iOS learning app that organizes a curriculum into concise lessons, concept cards, flashcards, and answerable practice. It remembers progress between sessions and recommends the next useful action.',
      outcome: 'The app connects lessons, practice, and review in a native learning flow. Persisted attempts support returning to unfinished work and reviewing missed activities.',
    };
  }
  if (project.slug === 'cookie-mike' || project.slug === 'east-texas-heritage') {
    return { ...project, overview: project.description };
  }
  if (project.slug === 'the-ironic-precision') {
    return { ...project, engineering: undefined, outcome: undefined };
  }
  return project;
});

// Groups use existing descriptive categories, not inferred client or employment claims.
export const projectFilters = [
  { id: 'all', label: 'All projects', categories: [] as string[] },
  { id: 'tools', label: 'Tools', categories: ['SVG converter', 'Video workflow', 'Color tool', 'Prompt tool', 'Tool', 'Web app', 'Prompt system'] },
  { id: 'design-systems', label: 'Design systems', categories: ['Typeface', 'Design system', 'Brand system', 'SVG collection', 'Icon system'] },
  { id: 'learning', label: 'Learning', categories: ['Learning interface', 'Native learning tool', 'Learning app'] },
  { id: 'archives', label: 'Archives', categories: ['Data site', 'Archive', 'Guide'] },
  { id: 'experiments', label: 'Experiments', categories: ['AI interface', 'Prototype', 'Brand experience', 'Motion study'] },
];

export const selectedProjects = featuredSlugs.flatMap(slug => projects.find(project => project.slug === slug) || []);

// One reading order for the library, catalog numbers, and case navigation.
export const orderedProjects = [
  ...selectedProjects,
  ...projects.filter(project => !featuredSlugs.includes(project.slug)),
];

export { pieces };
export type Piece = (typeof pieces)[number];

export function inquiryHref(name: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Inquiry about ${name}`)}`;
}
