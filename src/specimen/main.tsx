import React from 'react';
import ReactDOM from 'react-dom/client';

// Archived pages keep their original visual layer; everything else loads the specimen site.
const path = window.location.pathname.replace(/\/$/, '') || '/';
const isArchive = ['/history', '/playbook', '/workbench'].includes(path)
  || (path === '/work/signal-arcade' && new URLSearchParams(window.location.search).get('view') === 'archive');

const entry = isArchive ? import('../App') : import('./App');
entry.then(({ default: App }) => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      {isArchive && <a href="/" style={{ position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 1000, padding: '0.8rem 1rem', background: '#F7F6F2', color: '#1B1830', border: '1.5px solid #1B1830', font: '14px ui-monospace, monospace' }}>Return to the site</a>}
      <App />
    </React.StrictMode>,
  );
}).catch(() => {
  const root = document.getElementById('root');
  if (root) root.innerHTML = '<main style="padding:3rem;font-family:ui-monospace,monospace"><h1>Austin Carson</h1><p>The page could not load. Reload to try again.</p><a href="mailto:austncarsn@gmail.com">austncarsn@gmail.com</a></main>';
});
