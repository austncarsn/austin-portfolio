import { getProjectScreenshots } from '../data/projects';
import { films } from '../redesign/films';
import { CONTACT_EMAIL, editorialText, orderedProjects, pieces, projectFilters, projects } from '../redesign/content';

export { CONTACT_EMAIL, editorialText as text, films, orderedProjects, pieces, projectFilters, projects, getProjectScreenshots };


export interface StudioCase {
  id: string;
  color: string;
  status: string;
  title: string;
  description: string;
  tools: string;
  href?: string;
  external?: boolean;
}

// Part A on the home page: studio work, numbered like accession cases.
export const studioCases: StudioCase[] = [
  { id: 'AC26-001', color: '#F2A7C3', status: 'Early access', title: 'Eosin', description: 'One typeface family in Display and Text cuts. Single-storey g, a semi-true italic, measured kerning.', tools: 'Python font pipeline / Gumroad', href: '/type' },
  { id: 'AC26-002', color: '#B7AEE6', status: 'In progress', title: 'Hematoxylin', description: 'A typewriter Mono and a proportional Type cut, in Light and Regular. Every word on this site is set in it.', tools: 'Numbered glyph sheets / Codex', href: '/type#hematoxylin' },
  { id: 'AC26-003', color: '#9EC3E6', status: 'v0.1 in progress', title: 'Fixative', description: 'A pathology specimen intake prototype, built by someone who does intake for a living.', tools: 'React / TypeScript / Vite / Vitest' },
  { id: 'AC26-004', color: '#F4F4F0', status: 'Live', title: 'PromptVault', description: 'A searchable library of the cinematic, product and interface prompts behind the studio\u2019s work.', tools: 'Codex / austincarson.dev', href: '/work/promptvault' },
  { id: 'AC26-005', color: '#F2DE8A', status: 'Running', title: 'Fact Video Generator', description: 'A pipeline that turns animal facts into 45 to 60 second Shorts.', tools: 'Remotion / YouTube Shorts' },
  { id: 'AC26-006', color: '#A8D8B0', status: 'In progress', title: 'Orivane', description: 'A Roblox idle card collector. Strict Luau client pack UI over server-authoritative remotes.', tools: 'Roblox Studio / Luau' },
  { id: 'AC26-007', color: '#E9C46A', status: 'On view', title: 'Shrimps', description: 'A magnet board built as a 3D scene. Every print on it is drawn in code, down to the stained shrimp card.', tools: 'three.js / GLB / Fig. 2 below', href: '/#shrimps' },
  { id: 'AC26-008', color: '#F0B99A', status: 'On view', title: 'Films', description: 'AI-generated films, visual experiments and imagined worlds, short enough to watch in a lab break.', tools: `Video library / ${films.length} reels`, href: '/films' },
];

// Cassette colors cycle for the Work index so each case keeps one color.
export const cassetteColors = ['#F2A7C3', '#B7AEE6', '#9EC3E6', '#F4F4F0', '#F2DE8A', '#A8D8B0', '#E9C46A', '#F0B99A'];

export function caseNumber(index: number): string {
  return `AC-${String(index + 1).padStart(3, '0')}`;
}

export const glyphChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&?!'.split('');
export const flaggedGlyphs = new Set([33, 56, 64]);

// Widths in px for the slide label barcode, alternating ink and gap.
export const barcode = [2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1, 1, 3, 1, 2, 1, 2, 1, 1];

export const shrimpsDetails = [
  { src: '/assets/optimized/shrimps/derby.webp', width: 566, height: 730, caption: 'Shrimp Derby', alt: 'Shrimp Derby enamel print: three shrimp racing in lanes under orange, yellow and blue stripes' },
  { src: '/assets/optimized/shrimps/he-card.webp', width: 463, height: 576, caption: 'H&E card no. 07', alt: 'H&E specimen card: a pink stained shrimp with violet nuclei in a round slide window on saffron stock' },
  { src: '/assets/optimized/shrimps/weight.webp', width: 463, height: 461, caption: '1 ton weight', alt: 'Green cast one-ton weight with raised lettering on black' },
];

export function mailto(subject: string, body = ''): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
}
