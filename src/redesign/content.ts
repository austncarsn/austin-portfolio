import { projects as originalProjects } from '../data/projects';
import pieces from './pieces.json';

export const CONTACT_EMAIL = 'austncarsn@gmail.com';
export const BIO = 'Austin is a solo design engineer who documents prompts, React builds, and the decisions behind the work.';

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

export { pieces };
export type Piece = (typeof pieces)[number];

export function inquiryHref(name: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Inquiry about ${name}`)}`;
}
