import React from 'react';
import ReactDOM from 'react-dom/client';
import './typography.css';

// Load the original visual layer only for preserved reference pages and exhibits.
// Full document links keep its CSS out of the redesigned portfolio.
const path = window.location.pathname.replace(/\/$/, '') || '/';
const isArchive = ['/history', '/playbook', '/workbench'].includes(path)
  || (path === '/work/signal-arcade' && new URLSearchParams(window.location.search).get('view') === 'archive');

const entry = isArchive ? import('../App') : import('./App');
entry.then(({ default: App }) => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      {isArchive && <a href="/" style={{ position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 1000, padding: '0.8rem 1rem', background: '#F7F7F2', color: '#242421', border: '1px solid #66665E', font: '14px system-ui' }}>Return to portfolio</a>}
      <App />
    </React.StrictMode>,
  );
}).catch(() => {
  const root = document.getElementById('root');
  if (root) root.innerHTML = '<main style="padding:3rem;font-family:system-ui"><h1>Austin Carson</h1><p>The page could not load. Reload to try again.</p><a href="mailto:austncarsn@gmail.com">austncarsn@gmail.com</a></main>';
});
