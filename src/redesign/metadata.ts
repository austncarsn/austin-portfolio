import { BIO, editorialText } from './content';

export function setPageMetadata(title = 'Page not found', description = BIO) {
  const summary = editorialText(description);
  document.title = `${title} | austin carson`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', summary);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', summary);
}
