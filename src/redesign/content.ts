import { projects as originalProjects } from '../data/projects';
import pieces from './pieces.json';

export const CONTACT_EMAIL = 'austncarsn@gmail.com';
export const BIO = 'Austin is a solo design engineer who documents prompts, React builds, and the decisions behind the work.';
export const ABOUT_PARAGRAPHS = [
  'Austin Carson is a solo design engineer and pathology accessioning clerk. The portfolio brings together browser tools, native learning interfaces, visual systems, and studio studies.',
  'Current work includes VectorStudio, an image to SVG converter. Other projects explore reusable prompts, civic information, color tools, and procedure-based learning. The project notes document the available source, design approach, and work still in progress.',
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
export const featuredSlugs = ['svg-converter', 'promptvault', 'montana-civic-data'];

export function editorialText(value: string): string {
  return value.replace(/\s*[\u2013\u2014]\s*/g, '. ').replace(/\.\s*\./g, '.');
}

// Keep the source record intact. Do not publish unverified metrics or curriculum counts.
export const projects = originalProjects.map(project => {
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

// One reading order for the library, catalog numbers, and case navigation.
export const orderedProjects = [
  ...featuredSlugs.flatMap(slug => projects.find(project => project.slug === slug) || []),
  ...projects.filter(project => !featuredSlugs.includes(project.slug)),
];

export { pieces };
export type Piece = (typeof pieces)[number];

export function inquiryHref(name: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Inquiry about ${name}`)}`;
}
