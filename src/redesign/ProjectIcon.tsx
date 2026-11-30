const symbols: Record<string, string> = {
  "talivo": "M4 9V6h16v3m-8-3v15m-4 0h8 M3 17h3m12 0h3",
  "chronoflora-studio": "M4 6h16v15H4z M4 10h16 M7 6l3 4m2-4 3 4 M12 18v-4m0 2q-4 0-4-4 4 0 4 4zm0 0q4 0 4-4-4 0-4 4z",
  "korwin-design-system": "M3 3h8v8H3z M15 3h6v4h-6z M15 11h6v10h-6z M3 15h8v6H3z",
  "color-rodeo": "M4 18V5h5v13a2.5 2.5 0 0 1-5 0z M9 11l6-6 4 4-10 10m3-3h9v5H7 M6 16h1",
  "floral-design-system": "M12 12c-7 2-9-4-5-5 0-5 6-5 6 0 5-3 8 2 4 5-1 3-4 3-5 0z M12 12v9m0-3q4 1 7-4-5-1-7 4z",
  "biology-virtual-textbook": "M3 5q5-2 9 2 4-4 9-2v14q-5-1-9 2-4-3-9-2z M12 7v14 M5 11q2-4 4 0-1 4-4 0z M15 10h3m-3 4h3",
  "american-heritage-icons": "M3 9l9-6 9 6z M5 11v6m5-6v6m4-6v6m5-6v6 M3 20h18",
  "scroll-animation-library": "M3 5h12v8H3z M6 16h12V8m-9 11h12V11 M6 9h5",
  "ai-vehicle-prompt-studio": "M3 15v-4l4-1 3-4h5l3 4 3 1v4h-2m-11 0h7 M7 13a2 2 0 1 0 .1 0m10 0a2 2 0 1 0 .1 0",
  "accession-trainer": "M6 3h11m-9 0v13a3.5 3.5 0 0 0 7 0V3 M8 8h7 M8 12h4 M18 18l2 2 3-4",
  "svg-converter": "M4 17Q9 3 19 6 M5 16l5-10h8 M2 16h4v4H2z M17 4h4v4h-4z M9 4h3v3H9z",
  "signal-arcade": "M7 3h10v9H7z M6 15h12l2 6H4z M9 17h3m3 0h1 M9 6h6v3H9z",
  "simple-syrup-brand": "M10 3h4v5l3 3v10H7V11l3-3z M7 13h10m-10 5h10 M10 5h4",
  "english-grammar-swift": "M3 5h18v13H9l-5 4v-4H3z M7 14l3-6 3 6m-5-2h4m3-2h3m-3 3h2",
  "promptvault": "M3 5h18v15H3z M6 8h12v9H6z M9 12h6m-3-3v6",
  "montana-civic-data": "M2 5l17 1 3 10-10 1-2-2-5 1-1-5z M13 13v-2m3 2V9m3 4v-3",
  "ai-text-sanitizer": "M3 6h12M3 10h8m-8 4h6m2 3 7-8 4 4-7 8h-2l-3-3z M13 21h9",
  "cookie-mike": "M3 4h18v16H3z M3 8h18 M9 8v12 M12 12h6m-6 4h3",
  "cameo-web": "M12 2c-12 0-12 20 0 20s12-20 0-20z M8 17q2-1 3-3c-3-3-1-8 2-7 2 0 2 3 4 4l-2 1v2l-2 1 2 2",
  "alienbaby": "M3 9C3 0 21 0 21 9c0 6-7 12-9 12S3 15 3 9z M6 10q4 0 4 4-4 0-4-4zm12 0q-4 0-4 4 4 0 4-4z",
  "the-ironic-precision": "M4 3h16v18H4z M9 3v18 M4 9h16 M13 13l4-1 1 5-4 1z",
  "east-texas-heritage": "M3 20h18 M12 3l5 7h-3l5 6h-6v4m-2 0v-4H5l5-6H7z",
  "refmake": "M4 4h15v16H4z M8 4v16 M11 8h5m-5 4h3 M15 16l4-3 2 6z",
  "cowboy-2050": "M2 15q2 6 10 5t10-5q-3 2-6-2l-1-7q-1-3-4 0-4-3-4 1l-1 6q-2 3-4 2z M6 13q6 3 11 0"
};

export default function ProjectIcon({ slug }: { slug: string }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-project-icon={slug}><path d={symbols[slug] || 'M4 5h16v14H4z'} /></svg>;
}
