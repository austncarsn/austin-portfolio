import pieces from './pieces.json';

export const CONTACT_EMAIL = 'austncarsn@gmail.com';
export const BIO = 'austin carson works in a pathology lab in Missoula, Montana, and makes web tools, typefaces, and short films.';
export const ABOUT_PARAGRAPHS = [
  'I live in Missoula, Montana, where I work in a pathology lab. My background is in biology.',
  'I built VectorStudio to turn raster images into editable SVGs. Other things I make take a different form, from typefaces and short films to small studies in relief.',
];

export function editorialText(value: string): string {
  return value.replace(/\bAustin Carson\b/g, 'austin carson').replace(/\s*[\u2013\u2014]\s*/g, '. ').replace(/\.\s*\./g, '.');
}

export { pieces };
export type Piece = (typeof pieces)[number];

export function inquiryHref(name: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Inquiry about ${name}`)}`;
}
