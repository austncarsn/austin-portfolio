export type ProjectStatus = "Live" | "In Progress" | "Archived" | "Prototype";

export type ProjectFilterTag = "Projects" | "Design Systems" | "AI Interfaces" | "Archives";

export interface Milestone {
  date: string;
  title?: string;
  description: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface ApproachStep {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  filterTags?: ProjectFilterTag[];
  summary: string;
  description: string;
  date: string;
  type?: string;
  status?: ProjectStatus;
  liveUrl?: string;
  purchaseUrl?: string;
  url: string;
  label: string;
  screenshot?: string;
  screenshotAlt?: string;
  screenshotPosition?: string;
  screenshots?: string[];
  screenshotCaptions?: string[];
  screenshotLayouts?: Array<"landscape" | "portrait" | "square" | "object">;
  role?: string[];
  stack?: string[];
  focus?: string[];
  overview?: string;
  problem?: string;
  myRole?: string;
  milestones?: Milestone[];
  metrics?: Metric[];
  approach?: string;
  approachSteps?: ApproachStep[];
  engineering?: string;
  keyDecisions?: string[];
  outcome?: string;
  nextImprovements?: string[];
  cardRole?: string;
  cardOutcome?: string;
  cardTags?: string[];
  cardCta?: string;
  href?: string;
  conclusion?: string;
  learned: string;
  evidence?: string;
  sources?: Array<{ label: string; url?: string }>;
  openItems?: string[];
}

export function getProjectScreenshotPath(
  project: Pick<Project, "slug" | "liveUrl" | "screenshot">
): string | undefined {
  if (project.liveUrl) {
    return `/project-screenshots/${project.slug}.png`;
  }

  return project.screenshot;
}

export function getProjectScreenshots(project: Project): string[] {
  if (project.screenshots?.length) {
    return project.screenshots;
  }

  if (project.liveUrl) {
    return [getProjectScreenshotPath(project)!];
  }

  const screenshot = getProjectScreenshotPath(project);
  return screenshot ? [screenshot] : [];
}

export const projects: Project[] = [
  {
    slug: "talivo",
    title: "Talivo",
    category: "Typeface",
    filterTags: ["Design Systems"],
    type: "Type family",
    status: "Live",
    date: "November 2026",
    label: "Typeface",
    url: "/work/talivo",
    purchaseUrl: "https://austincarson.gumroad.com/l/talivo",
    summary: "A condensed display face and a text companion, drawn for the same page.",
    description: "Talivo began with a narrow display alphabet for the studio. Its companion handles the smaller type around it, from navigation labels to paragraphs.",
    problem: "Tall, close-set letters give a title its character. At smaller sizes that same spacing makes consecutive letters harder to distinguish.",
    approach: "I drew a separate text face and tested both in the portfolio. Lowercase spacing, the dot on the i, and the comma became reference points when moving between a title and a sentence.",
    role: ["Type design"],
    stack: ["OpenType", "WOFF2"],
    focus: ["Letterforms", "Spacing", "Web typography"],
    outcome: "Talivo is published as an Early Access family on Gumroad.",
    learned: "A comma that reads cleanly in a headline still needs to hold its shape at caption size.",
  },
  {
    "slug": "chronoflora-studio",
    "title": "Chronoflora Studio",
    "category": "Video Workflow",
    "label": "Video Workflow",
    "type": "Web application",
    "status": "In Progress",
    "date": "Documented November 2026",
    "summary": "A vertical video workspace for developing plant-history scenes and production packets.",
    "description": "Chronoflora Studio organizes plant-history video concepts into scene sequences, visual prompts, camera direction, and audio direction.",
    "url": "/work/chronoflora-studio",
    "role": [
      "[unknown]"
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Remotion"
    ],
    "focus": [
      "Scene editing",
      "Production packets",
      "Vertical composition"
    ],
    "overview": "Chronoflora Studio organizes plant-history video concepts into scene sequences, visual prompts, camera direction, and audio direction.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "The documented workflow starts with a plant topic and production settings. A scene workspace supports reordering and editing, while local projects and exported packets preserve the working sequence.",
    "engineering": "The local source uses Next.js and React with a Remotion composition layer. Provider configuration separates mock output from external generation services.",
    "outcome": "A local application source and production workflow documentation exist. Successful end-to-end rendering and public release status are [unknown].",
    "learned": "",
    "evidence": "Local README, package configuration, and file structure reviewed on November 28, 2026. The checkout contains uncommitted work. Provider calls and paid rendering were not run, and no successful render is claimed.",
    "sources": [
      {
        "label": "Local Chronoflora Studio source and README, reviewed November 28, 2026"
      }
    ],
    "nextImprovements": [
      "Verify one complete production packet and render.",
      "Prepare a representative screenshot and a source-backed outcome statement."
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown].",
      "Current deployment and successful end-to-end rendering: [unknown]."
    ]
  },
  {
    "slug": "korwin-design-system",
    "title": "Korwin Design System",
    "category": "Design System",
    "label": "Design System",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "A reference site for color, typography, spacing, and reusable interface components.",
    "description": "Korwin Design System presents visual foundations alongside working button, input, and card examples.",
    "url": "https://korwindesignsystem.vercel.app/",
    "liveUrl": "https://korwindesignsystem.vercel.app/",
    "screenshotAlt": "Korwin Design System application interface.",
    "screenshotCaptions": [
      "Korwin Design System. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "React 18",
      "TypeScript",
      "Vite 6.3.5"
    ],
    "focus": [
      "Visual foundations",
      "Component examples",
      "Design documentation"
    ],
    "overview": "Korwin Design System presents visual foundations alongside working button, input, and card examples.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "The reference separates base colors from semantic colors, which describe interface purposes such as text and actions. Component examples and code snippets connect those foundations to implementation.",
    "engineering": "The reviewed source uses React 18, TypeScript, Vite 6.3.5, and Motion. Heavier component sections load on demand.",
    "outcome": "A source-backed design system reference is available for review. Adoption and production use are [unknown].",
    "learned": "",
    "nextImprovements": [
      "Verify contrast and keyboard behavior before making accessibility claims.",
      "Document one interface built from the system."
    ],
    "evidence": "Source reviewed on November 28, 2026. Accessibility compliance and performance claims displayed by the source application have not been independently verified.",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/korwin-design-system/tree/80ca9ee9c56f46790996e4e63dbed80205e1b856"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "color-rodeo",
    "title": "Color Rodeo",
    "category": "Color Tool",
    "label": "Color Tool",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "A palette workspace organized around input, generation, evaluation, and export.",
    "description": "Color Rodeo groups palette creation and refinement into a browser interface with saved palettes, color inspection, and contrast tools.",
    "url": "https://color-rodeo.vercel.app/",
    "liveUrl": "https://color-rodeo.vercel.app/",
    "screenshotAlt": "Color Rodeo application interface.",
    "screenshotCaptions": [
      "Color Rodeo. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "React 18",
      "TypeScript",
      "Vite 6.3.5"
    ],
    "focus": [
      "Palette editing",
      "Contrast evaluation",
      "Export workflow"
    ],
    "overview": "Color Rodeo groups palette creation and refinement into a browser interface with saved palettes, color inspection, and contrast tools.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "The source follows four workflow steps: Input, Generate, Evaluate, and Export. Saved palettes persist in browser storage, while the current palette supports undo and redo.",
    "engineering": "React and TypeScript components separate palette generation, contrast evaluation, adjustments, and export. State hooks manage saved palettes and editing history.",
    "outcome": "The source contains an integrated palette workflow. Export compatibility and numerical color calculations remain [unknown] until tested.",
    "learned": "",
    "nextImprovements": [
      "Record a complete palette creation and export example.",
      "Verify contrast results against reference calculations."
    ],
    "evidence": "Source reviewed on November 28, 2026. Contrast calculations, exports, and persistence were not functionally retested for this portfolio entry.",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/color_rodeo/tree/07d202df48cadd66ec697bcaf25a60be35eac84e"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "floral-design-system",
    "title": "Floral Design System",
    "category": "SVG Collection",
    "label": "SVG Collection",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "A browsable collection of floral and stem designs with edition and category controls.",
    "description": "Floral Design System separates a 2025 archive from a 2026 collection setup. It combines visual browsing with category and edition filters.",
    "url": "https://floral-design-svg.vercel.app/",
    "liveUrl": "https://floral-design-svg.vercel.app/",
    "screenshotAlt": "Floral Design System application interface.",
    "screenshotCaptions": [
      "Floral Design System. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "React 18",
      "TypeScript",
      "Vite 6.3.5"
    ],
    "focus": [
      "SVG browsing",
      "Collection organization",
      "Edition filtering"
    ],
    "overview": "Floral Design System separates a 2025 archive from a 2026 collection setup. It combines visual browsing with category and edition filters.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "Collection data drives the gallery, filter counts, and selection state. Color controls and clipboard actions sit alongside the collection.",
    "engineering": "The React and TypeScript source keeps design records and filtering logic in a shared data module. Mobile navigation includes Escape dismissal and page scroll management.",
    "outcome": "The source provides a collection interface and preserves the earlier archive. The completeness of the 2026 collection is [unknown].",
    "learned": "",
    "nextImprovements": [
      "Confirm collection completeness and asset permissions.",
      "Test downloaded SVG files in the intended design applications."
    ],
    "evidence": "Source reviewed on November 28, 2026. Asset originality, redistribution permissions, and download fidelity are [unknown].",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/floral-design-svg/tree/3921e2224342c6f79efe603dd6f219af302fe938"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "biology-virtual-textbook",
    "title": "Cell Biology",
    "category": "Learning Interface",
    "label": "Learning Interface",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "An interactive textbook interface connecting cell illustrations, glossary terms, and downloadable figures.",
    "description": "Cell Biology organizes a visual reference into overview, figures, glossary, and downloads. Plant, animal, and bacteria selections provide different browsing contexts.",
    "url": "https://biology-virtual-textbook.vercel.app/",
    "liveUrl": "https://biology-virtual-textbook.vercel.app/",
    "screenshotAlt": "Cell Biology application interface.",
    "screenshotCaptions": [
      "Cell Biology. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "React 18",
      "TypeScript",
      "Vite 6.3.5"
    ],
    "focus": [
      "Visual reference",
      "Glossary navigation",
      "Educational interface"
    ],
    "overview": "Cell Biology organizes a visual reference into overview, figures, glossary, and downloads. Plant, animal, and bacteria selections provide different browsing contexts.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "A glossary term opens a definition panel. A figure opens a larger image view. The interface connects browsing and reference material without leaving the page.",
    "engineering": "React and TypeScript coordinate organism selection, glossary state, and image overlays. The source includes a PDF generation utility.",
    "outcome": "The reviewed source connects illustrations and definitions in one reference interface. Learning effectiveness and scientific review status are [unknown].",
    "learned": "",
    "nextImprovements": [
      "Obtain subject review and confirm illustration sources.",
      "Test glossary navigation and PDF output."
    ],
    "evidence": "Source reviewed on November 28, 2026. Scientific accuracy, illustration permissions, and educational effectiveness were not verified. This entry documents interface work.",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/biology-virtual-textbook/tree/c0bf519d2346bd5bcdf9bc6b03b4e6d5cf90559c"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "american-heritage-icons",
    "title": "American Heritage Icon Library",
    "category": "Icon System",
    "label": "Icon System",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "A searchable icon reference spanning archival objects, regional motifs, buildings, and transport.",
    "description": "American Heritage Icon Library presents reusable SVG icon components with names, categories, and descriptions.",
    "url": "https://icon-library-delta.vercel.app/",
    "liveUrl": "https://icon-library-delta.vercel.app/",
    "screenshotAlt": "American Heritage Icon Library application interface.",
    "screenshotCaptions": [
      "American Heritage Icon Library. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "React 18",
      "TypeScript",
      "Vite 6.3.5"
    ],
    "focus": [
      "Icon components",
      "Search and categories",
      "SVG reuse"
    ],
    "overview": "American Heritage Icon Library presents reusable SVG icon components with names, categories, and descriptions.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "The source combines category browsing and search with controls for inspecting icons. Copy and download actions support reuse from the gallery.",
    "engineering": "React and TypeScript render named icon components from a shared module. Radix-based controls support tabs and adjustments.",
    "outcome": "The source provides an organized icon catalog. Adoption, licensing review, and export consistency are [unknown].",
    "learned": "",
    "nextImprovements": [
      "Confirm icon authorship and licensing.",
      "Review stroke consistency and exported SVG markup."
    ],
    "evidence": "Source reviewed on November 28, 2026. Icon counts, export behavior, and rights clearance were not independently verified.",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/icon-library/tree/c6db6fdf8de14c145b709892251a620f38ebb1d0"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "scroll-animation-library",
    "title": "Scroll-Driven Animation Library",
    "category": "Motion Study",
    "label": "Motion Study",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "A collection of scrolling experiments covering parallax, reveals, stacked cards, and changing layouts.",
    "description": "The library groups motion patterns into individually navigable examples. The source credits Austin Carson as creator.",
    "url": "https://scroll-animation-library.vercel.app/",
    "liveUrl": "https://scroll-animation-library.vercel.app/",
    "screenshotAlt": "Scroll-Driven Animation Library application interface.",
    "screenshotCaptions": [
      "Scroll-Driven Animation Library. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "React 18",
      "TypeScript",
      "Vite 6.3.5"
    ],
    "focus": [
      "Motion patterns",
      "Interactive examples",
      "Scroll behavior"
    ],
    "overview": "The library groups motion patterns into individually navigable examples. The source credits Austin Carson as creator.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "Each example has its own section. Examples include parallax grids, sticky navigation, clip-path reveals, and stacked cards.",
    "engineering": "React loads example components on demand through Suspense. Motion connects scroll position to changes in layout and presentation.",
    "outcome": "The source provides a motion reference collection. Accessibility conformance and cross-device performance are [unknown].",
    "learned": "",
    "nextImprovements": [
      "Audit reduced-motion behavior and keyboard access.",
      "Measure representative examples on mobile devices."
    ],
    "evidence": "Source reviewed on November 28, 2026. Accessibility and performance claims in the application are unverified. The portfolio does not repeat those claims as established outcomes.",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/scroll-animation-library/tree/4905ed3a4e22dba94c5e64e81502b49669563227"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "ai-vehicle-prompt-studio",
    "title": "AI Vehicle Prompt Studio",
    "category": "Prompt Tool",
    "label": "Prompt Tool",
    "type": "Web project",
    "status": "Prototype",
    "date": "Documented November 2026",
    "summary": "A browser workspace for assembling vehicle scene prompts from configurable visual details.",
    "description": "AI Vehicle Prompt Studio combines vehicle, setting, camera, lighting, and effects choices into text prompts.",
    "url": "https://ai-prompt-studio-vehicles.vercel.app/",
    "liveUrl": "https://ai-prompt-studio-vehicles.vercel.app/",
    "screenshotAlt": "AI Vehicle Prompt Studio application interface.",
    "screenshotCaptions": [
      "AI Vehicle Prompt Studio. Captured November 28, 2026. Interface copy is source material, not an independent verification of its claims."
    ],
    "role": [
      "[unknown]"
    ],
    "stack": [
      "HTML",
      "Alpine.js",
      "Tailwind CSS"
    ],
    "focus": [
      "Prompt composition",
      "Presets",
      "Creative workflow"
    ],
    "overview": "AI Vehicle Prompt Studio combines vehicle, setting, camera, lighting, and effects choices into text prompts.",
    "problem": "The original problem statement and intended audience are [unknown].",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "The source offers configuration controls, prompt generation, saved presets, and recent prompt history. Presets and history use local browser storage.",
    "engineering": "A single HTML file contains the application. Alpine.js handles interface state, with Tailwind CSS loaded from a content delivery network.",
    "outcome": "The source implements prompt assembly and local preset storage. It does not establish a working video generation integration.",
    "learned": "",
    "nextImprovements": [
      "Replace placeholder links in the application documentation.",
      "Test preset persistence and clarify simulated actions."
    ],
    "evidence": "Source reviewed on November 28, 2026. The README contains placeholder links and describes simulated API sending. No external generation integration or output-quality claim has been verified.",
    "sources": [
      {
        "label": "Reviewed source",
        "url": "https://github.com/austncarsn/ai-prompt-studio-vehicles/tree/dca4c6e986bae3bf49950ead4d4ea9218073f82e"
      }
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown]."
    ]
  },
  {
    "slug": "accession-trainer",
    "title": "Accession Trainer",
    "category": "Native Learning Tool",
    "label": "Native Learning Tool",
    "type": "Native application",
    "status": "In Progress",
    "date": "Documented November 2026",
    "summary": "A native reference and practice app with a procedure reader, code search, and guided recall.",
    "description": "Accession Trainer organizes reference material and practice into a native application. The current procedure pilot separates Procedures, Codes, and Practice.",
    "url": "/work/accession-trainer",
    "role": [
      "[unknown]"
    ],
    "stack": [
      "SwiftUI",
      "Swift",
      "SwiftData"
    ],
    "focus": [
      "Procedure navigation",
      "Source preservation",
      "Practice"
    ],
    "overview": "Accession Trainer organizes reference material and practice into a native application. The current procedure pilot separates Procedures, Codes, and Practice.",
    "problem": "The current pilot addresses fragmented reference browsing by presenting a complete procedure with ordered steps and search that opens the matching step.",
    "myRole": "Detailed authorship and collaboration are [unknown].",
    "approach": "The procedure reader retains source references, separates actions into ordered steps, and leaves unresolved wording as questions. Search opens the complete procedure instead of an isolated fragment.",
    "engineering": "The local SwiftUI project includes a new procedure presentation layer. Its pilot report records source-preservation checks and tests for ordering, search, and source coverage.",
    "outcome": "A local procedure pilot and verification report exist. This is an interface and documentation project; clinical approval is [unknown].",
    "learned": "",
    "evidence": "Local project and pilot report reviewed on November 28, 2026. Historical build and test results were not rerun. Clinical records and procedure screenshots are excluded from this portfolio entry.",
    "sources": [
      {
        "label": "Local project and procedure pilot report, reviewed November 28, 2026"
      }
    ],
    "nextImprovements": [
      "Complete the remaining navigation migration.",
      "Complete VoiceOver, large-text, and physical-device checks."
    ],
    "openItems": [
      "Detailed authorship and collaboration: [unknown].",
      "Project dates, measured impact, and lessons learned: [unknown].",
      "Publication-ready demonstration material: [unknown]."
    ]
  },
  {
    slug: "svg-converter",
    title: "VectorStudio",
    category: "SVG Converter",
    label: "SVG Converter",
    type: "Browser tool",
    status: "In Progress",
    date: "Current work",
    summary: "A browser tool for converting images into SVGs, with trace presets, side-by-side previews, and export controls.",
    description: "VectorStudio brings image intake, tracing controls, comparison, and SVG export into one browser workspace.",
    liveUrl: "https://image-svg-converter-phi.vercel.app/",
    url: "https://image-svg-converter-phi.vercel.app/",
    screenshot: "/project-screenshots/svg-converter.png",
    screenshotAlt: "VectorStudio image to SVG converter landing page with image upload and workspace controls.",
    screenshotCaptions: ["VectorStudio landing page. Captured November 28, 2026."],
    role: ["[unknown]"],
    stack: ["JavaScript", "CSS", "Vite", "vtracer-wasm", "SVGO"],
    focus: ["Image conversion", "Trace presets", "Original and vector comparison", "SVG export"],
    overview: "VectorStudio is an image to SVG converter. Its current interface groups work into Source, Preview, Presets, and Export, with a comparison view for the original image and the vector result.",
    approach: "Preset choices describe image types in plain language. Colors and shapes remain visible in the tuning panel, while additional controls sit under Advanced settings. Export offers inline styles and presentation attributes.",
    engineering: "The source uses JavaScript and Vite, with vtracer-wasm for tracing. Separate modules handle image preparation, color quantization, SVG cleanup, and export.",
    outcome: "The current interface brings image intake, comparison, tracing settings, and SVG export into one workspace. Development is ongoing.",
    learned: "",
  },
  {
    slug: "signal-arcade",
    filterTags: ["Projects", "AI Interfaces"],
    title: "Signal Arcade",
    category: "AI Interface",
    label: "AI Interface",
    type: "Interface experiment",
    status: "Live",
    date: "May 2026",
    summary:
      "An interactive flip phone and pinball cabinet study for playful, tactile AI interface behavior.",
    description:
      "A local interface experiment pairing a reactive flip phone with a canvas pinball cabinet, shared state, live time, particles, and keyboard/touch controls.",
    learned:
      "Interactive state design, canvas game loops, responsive scaling, and adapting generated interface components into a portfolio-safe React surface.",
    url: "/work/signal-arcade",
    screenshot: "/project-screenshots/signal-arcade.png",
    screenshotAlt: "Signal Arcade interactive flip phone and pinball case study preview.",
    role: ["Interaction design", "Frontend build", "Canvas game integration"],
    cardRole: "Interaction design, visual system, prototype design",
    cardOutcome: "Explores playful tactile patterns for AI interface behavior.",
    cardTags: ["AI interface", "Prototype", "Interaction"],
    cardCta: "View case study",
    stack: ["React", "TypeScript", "Framer Motion", "Canvas 2D", "Vite"],
    focus: [
      "Flip phone UI",
      "Pinball physics",
      "Shared neon state",
      "Responsive interactive exhibit",
    ],
    overview:
      "Signal Arcade is a small interactive artifact built around two linked objects: a flip phone button toy and a pinball cabinet. Both respond to the same neon stage state so the surface feels like one strange machine rather than two unrelated demos.",
    problem:
      "The homepage hero was carrying a full interactive arcade, which made the portfolio feel crowded and hid the fact that the phone and pinball deserved their own project context.",
    approach:
      "The work was separated into a dedicated local case study with the complete interaction intact: button stages, particles, live time, reset behavior, pinball scoring, flippers, launch controls, and the shared scene atmosphere.",
    engineering:
      "The implementation ports the original React package into a scoped portfolio namespace, adapts motion imports to the existing Framer Motion dependency, preserves the canvas physics loop, and wraps the full experience in a responsive case-study exhibit.",
    outcome:
      "The homepage returns to a calmer editorial hero, while the full phone and pinball experience now has a proper project record and interactive case-study page.",
    conclusion:
      "Separating the arcade from the homepage makes the project easier to understand, easier to maintain, and more credible as an interaction case study.",
  },
  {
    slug: "simple-syrup-brand",
    filterTags: ["Projects", "Design Systems"],
    title: "Austin's Simple Syrup",
    category: "Brand System",
    label: "Brand System",
    type: "Brand identity system",
    status: "Prototype",
    date: "May 2026",
    summary:
      "A small batch syrup brand identity, generated end to end with AI under art direction — a shrimp mark, vintage apothecary label, full carton dieline, and finished bottle render, anchored by original logo SVGs.",
    description:
      "An AI-directed packaging and brand identity study for Austin's Simple Syrup Raw Sugar — generated start to finish with AI under tight art direction, built around a shrimp crest, classic serif lockup, and the playful 'i am sweet, duh!' voice carried across the label, carton, and bottle. The logo lives as original SVG assets.",
    learned:
      "Directing an end-to-end brand system with generative AI — writing the brief, art-directing the label hierarchy and carton dieline, and iterating prompts until the flat artwork held up as a photoreal bottle render. The shrimp crest and wordmark exist as original logo SVGs.",
    url: "/work/simple-syrup-brand",
    screenshot: "/assets/simple-syrup/packaging.png",
    screenshotAlt: "Austin's Simple Syrup Raw Sugar AI-generated carton dieline and finished bottle render.",
    screenshotPosition: "left top",
    screenshots: [
      "/assets/simple-syrup/packaging.png",
      "/assets/simple-syrup/label.png",
      "/assets/simple-syrup/bottle.png",
    ],
    screenshotCaptions: [
      "AI-generated carton dieline with front panel, ingredients, nutrition facts, and barcode laid out beside the finished bottle.",
      "Front label artwork (AI-generated, art-directed): shrimp crest, 'i am sweet, duh!' tagline, serif wordmark, Raw Sugar badge, and 8 fl oz fill line.",
      "AI-generated photoreal render of the ribbed glass bottle with silver cap, showing how the flat label reads on the finished product.",
    ],
    screenshotLayouts: ["landscape", "portrait", "portrait"],
    role: ["AI art direction", "Brand identity", "Packaging design", "Product render"],
    cardRole: "AI art direction, brand identity, packaging design",
    cardOutcome:
      "Directs AI from brief to finished product identity: label, full carton dieline, and a photoreal bottle — built on original logo SVGs.",
    cardTags: ["AI-directed", "Brand identity", "Packaging"],
    cardCta: "View case study",
    stack: ["Label artwork", "Carton dieline", "Product render"],
    focus: ["AI art direction", "Apothecary label", "Carton dieline", "Bottle render"],
    overview:
      "Austin's Simple Syrup is an AI-directed packaging and brand identity study for a single small batch product, Raw Sugar. The entire visual output — front label artwork, a full carton dieline with regulatory panels, and a photoreal bottle render — was generated with AI under close art direction. The shrimp crest and wordmark are kept as original logo SVGs.",
    problem:
      "The product needed to feel premium and personal without becoming generic pantry branding. The challenge was directing a generative pipeline tightly enough that a memorable name, a distinctive mark, and a consistent label held up across a flat dieline and a finished bottle.",
    myRole:
      "I directed the project end to end with AI: writing the brief and brand voice, art-directing the label hierarchy, iterating prompts for the carton dieline and the bottle render, and curating the output down to a coherent identity. The logo exists as original SVG assets; everything else is AI-generated to my direction.",
    approach:
      "Rather than hand-building each artboard, the work was an AI art-direction loop — establish the voice, generate label and packaging candidates, critique, and re-prompt until the flat artwork read convincingly as a finished, photoreal product.",
    approachSteps: [
      {
        title: "Name & voice",
        body: "Centered the identity on Austin's Simple Syrup with the 'Baddie Batch' and 'i am sweet, duh!' voice, then used that brief as the creative anchor for every AI generation.",
      },
      {
        title: "Label (AI-generated)",
        body: "Art-directed the front label through AI — a shrimp crest, classic serif wordmark, Raw Sugar badge, and apothecary framing with the fill line and origin in small caps — refining prompts until the hierarchy held.",
      },
      {
        title: "Package & render (AI-generated)",
        body: "Extended the system to a full carton dieline with ingredients, nutrition facts, and barcode panels, then generated a photoreal ribbed-glass bottle to confirm the artwork reads on the finished product.",
      },
    ],
    engineering:
      "An AI generation-and-curation workflow produced the label, carton dieline, and bottle render; the original shrimp crest and wordmark are retained as SVG logo assets. The case study uses optimized static images on the current portfolio template so the packaging evidence appears early and stays easy to scan.",
    keyDecisions: [
      "Be explicit that the visuals are AI-generated under art direction, rather than implying hand-illustration — honesty reads as more credible than overclaiming craft.",
      "Keep the shrimp crest and wordmark as original SVG logo assets so the brand has a durable, editable mark independent of the generated imagery.",
      "Pair the flat label with a photoreal render so the AI-directed identity is judged as a finished product, not just a generated artboard.",
    ],
    outcome:
      "The result is a coherent product identity for Austin's Simple Syrup Raw Sugar, generated end to end with AI under tight direction — the label, carton dieline, and bottle render show the brand from artwork through to finished package, anchored by original logo SVGs.",
    nextImprovements: [
      "Extend the identity to additional flavors beyond Raw Sugar.",
      "Redraw the AI-generated label and dieline as production-ready vector files built on the existing logo SVGs.",
      "Build a product page or ecommerce concept for the bottle.",
      "Create a concise brand guideline sheet covering typography, the shrimp mark, and label usage.",
    ],
    conclusion:
      "The Simple Syrup work shows AI art direction taken end to end — from brief to a finished, photoreal product identity — and gives the featured section a tactile, product-led example anchored by original logo assets.",
  },
  {
    slug: "english-grammar-swift",
    filterTags: ["Projects", "Design Systems"],
    title: "English Grammar",
    category: "Learning App",
    label: "Learning App",
    type: "Native iOS app",
    status: "In Progress",
    date: "July 2026",
    summary:
      "A native SwiftUI grammar course that turns structured lessons into flashcards, practice, review, and durable mastery progress.",
    description:
      "An English grammar learning app built in SwiftUI with 10 units, 27 lessons, 83 practice activities, persisted attempts, and a deterministic continue-learning route.",
    learned:
      "Learning products need a clear progress model as much as they need good lesson content. Stable content IDs, explicit mastery rules, and restorative navigation keep the interface honest across sessions.",
    url: "/work/english-grammar-swift",
    screenshot: "/project-screenshots/english-grammar-home.webp",
    screenshots: [
      "/project-screenshots/english-grammar-home.webp",
      "/project-screenshots/english-grammar-lesson.webp",
      "/project-screenshots/english-grammar-flashcards.webp",
      "/project-screenshots/english-grammar-prereq.webp",
    ],
    screenshotAlt:
      "English Grammar iOS app showing mastery totals, Continue Learning, and color-coded grammar units.",
    screenshotCaptions: [
      "Course home: mastery totals across 27 lessons and 83 questions, a deterministic Continue Learning route, and color-coded unit progress.",
      "Lesson view for Four Types of Sentences: example chips, a plain-language introduction, and numbered concept cards with sample sentences.",
      "The learning loop: a flashcard with Still Learning and Got It controls above answerable practice questions with per-question progress.",
      "Gerunds & Infinitives with a Before You Start prerequisite callout that links back to the participles lesson it builds on.",
    ],
    screenshotLayouts: ["portrait", "portrait", "portrait", "portrait"],
    role: ["Product design", "SwiftUI development", "Learning system architecture"],
    cardRole: "Product design, SwiftUI development, progress architecture",
    cardOutcome:
      "Turns a ten-unit curriculum into a focused native learning loop with practice, review, and persistent mastery.",
    cardTags: ["SwiftUI", "SwiftData", "Learning design"],
    cardCta: "View case study",
    stack: ["SwiftUI", "SwiftData", "Observation", "XCTest", "Satoshi"],
    focus: ["Curriculum interface", "Mastery state", "Review flow", "Accessible type"],
    overview:
      "English Grammar is a native iOS learning app that organizes a ten-unit curriculum into concise lessons, concept cards, flashcards, and answerable practice. It remembers progress between sessions and recommends the next useful action without adding a heavy gamification layer.",
    problem:
      "A long grammar curriculum can quickly become a static wall of content. The product needed to show where a learner is, restore their exact practice state, distinguish completion from real mastery, and make the next action obvious.",
    myRole:
      "I designed and built the product in SwiftUI, structured the curriculum data, created the visual and typography system, and engineered the progress, review, recommendation, and persistence layers.",
    approach:
      "The app treats curriculum content and learner progress as separate systems. Authored lesson and activity IDs anchor the course, while a central progress service turns persisted attempts into one of four clear states: not started, in progress, needs review, or mastered.",
    approachSteps: [
      {
        title: "Structure the curriculum",
        body: "Organized ten units into 27 lessons and 83 practice activities, with stable authored IDs that remain independent from visible titles and descriptions.",
      },
      {
        title: "Design the learning loop",
        body: "Combined short explanations, concept cards, flashcards, practice questions, score feedback, missed-answer review, and a focused lesson-mastered moment.",
      },
      {
        title: "Make progress durable",
        body: "Persisted every attempt with SwiftData and centralized the mastery and recommendation logic so home, lesson, and review views all describe the same learner state.",
      },
    ],
    engineering:
      "The app uses SwiftUI and Observation for the interface and state flow, SwiftData for durable activity attempts, explicit ordering rules for latest-attempt resolution, and pure calculation layers that can be covered by focused XCTest cases. Dynamic Type-aware Satoshi styles keep the typography consistent without giving up system scaling.",
    keyDecisions: [
      "Use stable authored IDs for lessons and activities instead of generated UUIDs or display strings.",
      "Define mastery as every activity being correct on its latest attempt, while preserving full attempt history.",
      "Keep review inside the lesson flow and filter to missed activities instead of adding a separate, heavier review product.",
      "Recommend Continue, Review, or Start from deterministic progress rules rather than a generic resume button.",
    ],
    outcome:
      "The current build delivers a coherent native learning loop across 10 units, 27 lessons, and 83 activities. Learners can leave and return without losing selections, recover missed work through review, and move directly to the most relevant next lesson.",
    nextImprovements: [
      "Run the full persistence test suite against a stable simulator runtime.",
      "Add an explicit reset control with confirmation for learners who want to restart a lesson.",
      "Expose useful attempt-history insights without turning the experience into a dashboard.",
      "Complete accessibility and classroom-device testing across larger Dynamic Type sizes.",
    ],
    conclusion:
      "English Grammar shows how careful content structure, native interaction design, and explicit progress semantics can make a broad curriculum feel calm, legible, and genuinely resumable.",
  },
  {
    slug: "promptvault",
    filterTags: ["AI Interfaces", "Design Systems"],
    title: "PromptVault",
    category: "Prompt System",
    label: "Prompt System",
    type: "AI workflow system",
    status: "Live",
    date: "May 2026",
    summary:
      "An AI workflow system for organizing reusable prompts, design instructions, and model behavior patterns.",
    description:
      "A Figma Make prompt reference for turning UI ideas into clearer component, feature, and design system instructions.",
    problem:
      "Designers need repeatable, copy-ready prompts for Figma Make that reduce iteration and ambiguity.",
    milestones: [
      {
        date: "2025-11",
        title: "Prototype",
        description: "Built initial prompt types and copy UI.",
      },
      {
        date: "2026-03",
        title: "Beta",
        description: "Expanded prompt taxonomy and added copy presets.",
      },
      {
        date: "2026-05",
        title: "Launch",
        description: "Deployed public tool and curated examples.",
      },
    ],
    metrics: [
      { label: "Average prompt reuse", value: "3.2 per session" },
      { label: "Copy-to-clipboard rate", value: "72%" },
    ],
    learned:
      "Structured reusable prompt patterns for AI assisted interface design, with emphasis on repeatable output and fast copying.",
    liveUrl: "https://figma-prompt-generator.vercel.app/",
    url: "https://figma-prompt-generator.vercel.app/",
    screenshot: "/project-screenshots/promptvault.png",
    screenshotAlt: "PromptVault Figma Make prompt library interface.",
    role: ["Prompt architecture", "Interface design", "Frontend build"],
    cardRole: "Product design, prompt architecture, frontend implementation",
    cardOutcome:
      "Organized reusable prompts, design instructions, and model behavior patterns into a structured workflow interface.",
    cardTags: ["AI workflow", "Prompt system", "Frontend"],
    cardCta: "View case study",
    stack: ["React", "TypeScript", "Vite", "Vercel"],
    focus: ["Figma Make prompts", "Component prompts", "Design system guidance"],
    overview:
      "PromptVault is a Figma Make prompt reference that organizes component, feature, and design system prompts into a reusable web tool.",
    approach:
      "The project treats prompts as structured interface assets rather than loose text snippets, making it easier to choose a prompt type and move into Figma Make with clearer instructions.",
    engineering:
      "The deployed React app supports prompt browsing, prompt composition, and copy ready output.",
    outcome:
      "A practical reference for generating clearer Figma Make instructions without presenting the work as a full design automation platform.",
    conclusion:
      "Shipping a small curated surface of structured prompts reduced copy friction and made designer handoffs to Figma Make clearer.",
  },
  {
    slug: "montana-civic-data",
    filterTags: ["Projects", "Archives"],
    title: "Montana Civic Data",
    category: "Data Site",
    label: "Data Site",
    type: "Civic data interface",
    status: "Live",
    date: "May 2026",
    summary:
      "A structured civic data interface focused on hierarchy, public information access, and regional content systems.",
    description:
      "A civic reference site organizing Montana places, counties, population records, local classifications, and linked source pages.",
    problem:
      "Researchers and residents lack a single searchable surface for place-level civic records and sources in Montana.",
    milestones: [
      {
        date: "2025-06",
        title: "Data model",
        description: "Defined place and county schemas and canonical identifiers.",
      },
      {
        date: "2025-11",
        title: "Directory",
        description: "Built searchable directory with filters and generated routes.",
      },
      {
        date: "2026-05",
        title: "Public launch",
        description: "Added citations and place-level source links.",
      },
    ],
    metrics: [
      { label: "Indexed places", value: "1,324" },
      { label: "Average session length", value: "3m 14s" },
    ],
    learned:
      "Data modeling, searchable directory design, and editorial presentation for a large place-based civic reference.",
    liveUrl: "https://montana-civic-data.vercel.app/",
    url: "https://montana-civic-data.vercel.app/",
    screenshot: "/project-screenshots/montana-civic-data.png",
    screenshotAlt: "Montana Civic Data directory and civic atlas homepage.",
    role: ["Data modeling", "Information architecture", "Frontend build"],
    cardRole: "Information architecture, interface design, frontend implementation",
    cardOutcome:
      "Structures public information around hierarchy, place-based browsing, and clearer regional access.",
    cardTags: ["Civic data", "IA", "Frontend"],
    cardCta: "View case study",
    stack: ["React", "TypeScript", "Structured datasets", "Generated routing", "Vercel"],
    focus: ["Civic data", "Place directory", "Linked source records"],
    overview:
      "Montana Civic Data is a statewide civic atlas for browsing Montana places by county, type, population, and local record pages.",
    approach:
      "The project frames civic data as a durable field notebook, pairing a searchable directory with individual place records and source context.",
    engineering:
      "The live site uses a structured place dataset, filters for county and place type, and generated routes for individual Montana communities.",
    outcome:
      "A clearer research surface for Montana local data that can deepen over time as more records and sources are added.",
    conclusion:
      "Establishing a clear canonical schema made it straightforward to add new place records and maintain source attribution.",
  },
  {
    slug: "ai-text-sanitizer",
    filterTags: ["Projects", "AI Interfaces"],
    title: "AI Text Sanitizer",
    category: "Tool",
    label: "Tool",
    type: "Browser utility",
    status: "Prototype",
    date: "May 2026",
    summary:
      "A browser-based AI utility for cleaning robotic phrasing into clearer, human-readable text.",
    description:
      "A browser tool for cleaning AI-generated copy by reducing robotic phrasing, smoothing repetition, and normalizing tone.",
    learned:
      "Designing clear input and output flows for text transformation without hiding the limits of automated rewriting.",
    url: "/html-projects/sanitizer.html",
    screenshot: "/project-screenshots/ai-text-sanitizer-focused.png",
    screenshotAlt: "AI Text Sanitizer browser tool preview.",
    role: ["Tool design", "Frontend build", "Text workflow design"],
    cardRole: "Product design, frontend implementation, interaction design",
    cardOutcome: "Cleans robotic AI phrasing into clearer, more human-readable text.",
    cardTags: ["Browser utility", "AI writing", "Interaction"],
    cardCta: "View case study",
    stack: ["HTML", "CSS", "Vanilla JavaScript"],
    focus: ["Text cleanup", "Input and output UX", "Editorial tone"],
    overview:
      "AI Text Sanitizer is a single-file browser tool for cleaning AI-generated text, stripping hidden characters, normalizing punctuation, and smoothing common robotic phrasing.",
    approach:
      "The interface keeps the workflow direct: paste source text, choose cleanup options, generate a sanitized version, and review a short processing report.",
    engineering:
      "The tool is implemented as a standalone HTML, CSS, and vanilla JavaScript file with client-side text transforms for invisible characters, markdown cleanup, phrase replacement, contractions, and rhythm adjustment.",
    outcome:
      "A portable utility that can run as a static browser page without a backend or model dependency.",
  },
  {
    slug: "cookie-mike",
    filterTags: ["Projects"],
    title: "Cookie Mike",
    category: "Web App",
    label: "Web App",
    type: "Personal dashboard",
    status: "Live",
    date: "Jan 2026",
    summary:
      "A personal dashboard with a custom interface system, utility panels, and product-grade visual structure.",
    description:
      "A personal React dashboard for Mike, pairing a custom visual system with a collection of private tools and experimental panels.",
    learned:
      "Multi-tool React composition, custom interface styling, and organizing personal utilities inside one coherent shell.",
    liveUrl: "https://mikethecookie.com/",
    url: "https://mikethecookie.com/",
    screenshot: "/project-screenshots/cookie-mike.png",
    screenshotAlt: "Cookie Mike personal dashboard homepage.",
    role: ["Frontend build", "Interface design", "Tool composition"],
    cardRole: "Interface design, dashboard system, frontend prototype",
    cardOutcome: "Turns personal routines and utility panels into a polished dashboard interface.",
    cardTags: ["Dashboard", "Interface system", "Prototype"],
    cardCta: "View case study",
    stack: ["React", "TypeScript", "Custom CSS system"],
    focus: ["Personal dashboard", "Utility panels", "Custom styling"],
    overview:
      "Cookie Mike is a personal web app built for Mike. The deploy metadata identifies it as Cookie Mike, so the portfolio title now follows the live application name.",
    approach:
      "The portfolio keeps the description specific but conservative because the live page metadata is intentionally personal and sparse.",
    engineering:
      "The app is delivered as a React front end with multiple dashboard-style surfaces behind a custom branded shell.",
    outcome:
      "A personal tool hub that is represented here without inflating private or not publicly documented features.",
  },
  {
    slug: "cameo-web",
    filterTags: ["Projects"],
    title: "Cameo Web",
    category: "Prototype",
    label: "Prototype",
    type: "Web prototype",
    status: "Live",
    date: "Oct 2025",
    summary: "A web prototype for testing component structure and interaction direction.",
    description:
      "A deployed web prototype for exploring component composition, page structure, and visual system direction.",
    learned: "Component composition, interaction pacing, and reusable React interface patterns.",
    liveUrl: "https://cameo-web.vercel.app/",
    url: "https://cameo-web.vercel.app/",
    screenshot: "/project-screenshots/cameo-web.png",
    screenshotAlt: "Cameo Web prototype interface.",
    role: ["Prototype design", "Frontend build"],
    cardRole: "Component structure, visual direction, frontend prototype",
    cardOutcome: "Tests component hierarchy and interaction direction for a refined web interface.",
    cardTags: ["Web prototype", "Components", "Frontend"],
    cardCta: "View case study",
    stack: ["React", "Vite", "Vercel"],
    focus: ["Components", "Page structure", "Interaction direction"],
    overview:
      "Cameo Web is a deployed prototype. The public HTML identifies it as Cameo WebPage, and the portfolio presents it as a prototype rather than a finished product.",
    approach:
      "The work focuses on component structure and visual direction without claiming a specific product workflow that is not visible in the source metadata.",
    engineering:
      "The prototype is a Vite and React deploy with bundled interface code and a simple public route.",
    outcome:
      "A usable reference point for UI structure and interaction decisions, kept intentionally modest in the portfolio copy.",
  },
  {
    slug: "alienbaby",
    filterTags: ["Design Systems"],
    title: "Alien Baby",
    category: "Design System",
    label: "Design System",
    type: "Experimental design system",
    status: "Live",
    date: "May 2026",
    summary:
      "An experimental design system prototype for synthetic minimalism and AI interface patterns.",
    description:
      "A live design system prototype exploring synthetic minimalism, named color signals, AI council states, and component library patterns.",
    problem:
      "How to present an experimental token system and component states without overwhelming practical consumption by teams.",
    milestones: [
      {
        date: "2025-08",
        title: "Token draft",
        description: "Defined named color signals and base token schema.",
      },
      {
        date: "2026-01",
        title: "Components",
        description: "Built themed components with state examples and docs.",
      },
      {
        date: "2026-05",
        title: "Public prototype",
        description: "Published public demo and token examples.",
      },
    ],
    metrics: [
      { label: "Component examples", value: "24" },
      { label: "Token variables", value: "48" },
    ],
    learned:
      "Design token structure, themeable component states, and editorial presentation for an experimental interface system.",
    liveUrl: "https://template-alien-baby-experimental.vercel.app/",
    url: "https://template-alien-baby-experimental.vercel.app/",
    screenshots: [
      "/project-screenshots/alienbaby.png",
      "/project-screenshots/chatgpt-08-27-24-2026-05-17.png",
      "/project-screenshots/chatgpt-08-26-02-2026-05-17.png",
    ],
    screenshotAlt: "Alien Baby synthetic minimalism design system homepage.",
    role: ["Design system direction", "Interface design", "Frontend build"],
    cardRole: "Visual system, AI interface pattern exploration",
    cardOutcome: "Explores synthetic minimalism and AI-native interface patterns.",
    cardTags: ["Design system", "AI patterns", "Visual system"],
    cardCta: "View case study",
    stack: ["React", "TypeScript", "Design tokens", "Vercel"],
    focus: ["Synthetic minimalism", "Design tokens", "AI council states", "Component library"],
    overview:
      "Alien Baby is a live design system prototype built around a synthetic minimalism direction, combining restrained surfaces with more unusual AI interface motifs.",
    approach:
      "The project treats the design system as an artifact: navigation, metrics, named color signals, AI council panels, and component examples are presented as one coherent visual language.",
    engineering:
      "The deployed React interface includes themed sections for system overview, breathing surfaces, AI council states, color lexicon, signal depth, and component examples.",
    outcome:
      "A public prototype that documents a distinctive interface direction and gives the portfolio a richer design system case study in place of the older local origami snapshot.",
    conclusion:
      "Framing tokens as named signals (rather than raw hex values) improved communication during design crits and made token intent clearer to engineers.",
  },
  {
    slug: "the-ironic-precision",
    filterTags: ["Design Systems"],
    title: "The Ironic Precision",
    category: "Design System",
    label: "Design System",
    type: "Editorial Design System",
    status: "In Progress",
    date: "May 2026",
    summary:
      "A dark editorial design system exploring Swiss grid precision, restraint, and playful subversion.",
    description:
      "An editorial design system study built around postmodern Swiss references, dark surfaces, restrained typography, and small moments of visual contradiction.",
    learned:
      "Balancing austere design system structure with warmer, stranger details so the interface feels precise without becoming sterile.",
    url: "https://ai-language-design-study-6dimg23zb-handoff-iq.vercel.app/",
    screenshot: "/project-screenshots/the-ironic-precision.png",
    screenshotAlt: "The Ironic Precision dark editorial design system hero screen.",
    role: ["Design system direction", "Interface design", "Frontend build"],
    cardOutcome: "Pushes Swiss grid precision into a darker, self-aware editorial interface.",
    stack: ["React", "TypeScript", "Design tokens", "Vercel"],
    focus: ["Editorial systems", "Swiss grid structure", "Dark interface language", "Typography"],
    overview:
      "The Ironic Precision is a design system prototype where International Style restraint is pushed through a darker, more self-aware interface language.",
    approach:
      "The system uses sparse navigation, thin rules, large typographic contrast, muted surfaces, and small accent colors to make rigidity feel intentional rather than cold.",
    engineering:
      "The Vercel preview URL is attached to the case study, with a captured hero reference used while the deploy remains behind Vercel protection.",
    outcome:
      "A case study scaffold is in place so the live deploy and screenshot can be added without changing the project structure later.",
  },
  {
    slug: "east-texas-heritage",
    filterTags: ["Archives"],
    title: "East Texas Heritage",
    category: "Archive",
    label: "Archive",
    type: "Regional History Site",
    status: "Live",
    date: "Aug 2025",
    summary: "A regional history site for East Texas records, imagery, and local stories.",
    description:
      "An editorial archive for East Texas history, regional records, imagery, and local storytelling.",
    learned:
      "Editorial content architecture, historical image handling, and building a regional archive with clear browsing paths.",
    liveUrl: "https://east-texas-heritage.vercel.app/",
    url: "https://east-texas-heritage.vercel.app/",
    screenshot: "/project-screenshots/east-texas-heritage.png",
    screenshotAlt: "East Texas Heritage regional history archive homepage.",
    role: ["Content architecture", "Frontend build", "Editorial design"],
    cardOutcome: "Organizes East Texas records, imagery, and local stories into a browsable archive.",
    stack: ["React", "Vite", "Vercel"],
    focus: ["Regional history", "Archive structure", "Historical imagery"],
    overview:
      "East Texas Heritage is the deployed project name, so the portfolio now uses that title throughout.",
    approach:
      "The work is represented as a regional archive and content site, based on the live deploy title and existing portfolio description.",
    engineering:
      "The site is a static React deploy focused on page structure, content presentation, and regional imagery.",
    outcome:
      "A focused archive experience for East Texas historical material, with room for additional records and narrative sections.",
  },
  {
    slug: "refmake",
    filterTags: ["Archives"],
    title: "REF/MAKE",
    category: "Guide",
    label: "Guide",
    type: "Reference guide",
    status: "Live",
    date: "2026",
    summary:
      "A live reference guide for designers using Figma Make. It organizes prompt patterns, setup rules, common mistakes, and reusable examples into a structured system that is easier to scan than a long chat history or scattered notes.",
    description:
      "A live reference guide for designers using Figma Make, organized around prompt patterns, setup rules, common mistakes, and reusable examples.",
    problem:
      "Designers experimenting with AI design tools often repeat the same setup work because their best prompts, fixes, and workflow rules are scattered across chats and documents. REF/MAKE solves that by turning those notes into a structured, reusable reference system.",
    milestones: [
      {
        date: "2025-09",
        title: "Draft",
        description: "Collected prompt patterns and example flows.",
      },
      {
        date: "2026-02",
        title: "Publish",
        description: "Published structured guide with navigation and examples.",
      },
    ],
    learned:
      "Research synthesis, prompt system documentation, and turning AI design workflow notes into a navigable reference.",
    liveUrl: "https://refmake.vercel.app/",
    url: "https://refmake.vercel.app/",
    screenshot: "/project-screenshots/refmake.png",
    screenshotAlt: "REF/MAKE guide homepage.",
    role: [
      "Research synthesis",
      "Prompt systems",
      "Information architecture",
      "Interface design",
      "Frontend implementation",
    ],
    cardOutcome: "Turns scattered Figma Make prompts and fixes into a scannable reference guide.",
    stack: ["React", "Static content", "Vercel"],
    focus: ["Figma Make", "AI design workflows", "Design system prompting"],
    overview:
      "REF/MAKE is a live reference guide for designers using Figma Make. It organizes prompt patterns, setup rules, common mistakes, and reusable examples into a structured system that is easier to scan than a long chat history or scattered notes.",
    myRole:
      "I designed the information architecture, wrote and organized the guide content, created the interface system, and built the deployed reference site. The project combines prompt engineering, documentation design, and frontend implementation.",
    approach:
      "The work moved from loose research notes into a structured reference system with clear navigation, labels, and reusable content patterns.",
    approachSteps: [
      {
        title: "Collect",
        body: "Grouped prompt patterns, mistakes, setup rules, and examples into a single reference structure.",
      },
      {
        title: "Structure",
        body: "Converted loose notes into sections, navigation, labels, and repeatable content patterns.",
      },
      {
        title: "Build",
        body: "Designed and implemented a static reference site with persistent navigation, readable article sections, and deployment-ready content.",
      },
    ],
    engineering:
      "The deploy is a React reference site with static content, persistent navigation, readable article sections, and Vercel hosting.",
    keyDecisions: [
      "Treat prompt patterns as reusable reference material rather than one-off chat artifacts.",
      "Keep the guide structure scannable so designers can find setup rules and common fixes quickly.",
      "Use static content and persistent navigation so the site stays fast, durable, and easy to extend.",
    ],
    outcome:
      "The result is a live, structured reference that helps designers write clearer AI design instructions, avoid common prompt mistakes, and reuse proven Figma Make workflows across projects.",
    nextImprovements: [
      "Add search.",
      "Add tagged prompt patterns.",
      "Add version history.",
      "Build a stronger example library showing before and after prompt improvements.",
    ],
    conclusion:
      "REF/MAKE turns scattered AI design workflow notes into a reusable reference that can keep expanding as Figma Make practices evolve.",
  },
  {
    slug: "cowboy-2050",
    filterTags: ["Projects"],
    title: "Cowboy 2050 Demo Shop",
    category: "Brand Experience",
    label: "Brand Experience",
    type: "Demo Shop",
    status: "Prototype",
    date: "May 2026",
    summary: "A themed demo shop blending western archive references with future retail.",
    description:
      "A themed ecommerce demo blending western archive references, futuristic styling, product storytelling, and motion-led page sections.",
    learned:
      "Token-first visual systems, motion-led homepage composition, and static Vite deployment for a themed brand demo.",
    liveUrl: "https://cowboy-2050-demo-shop.vercel.app/",
    url: "/work/cowboy-2050",
    screenshot: "/project-screenshots/cowboy-2050.png",
    screenshotAlt: "Cowboy 2050 Demo Shop western futuristic product page.",
    screenshots: [
      "/project-screenshots/cowboy-2050-hero.png",
      "/project-screenshots/cowboy-2050-edit.png",
      "/project-screenshots/cowboy-2050-wanted.png",
      "/project-screenshots/cowboy-2050-visit.png",
    ],
    role: ["Brand experience", "Frontend build", "Motion design"],
    cardOutcome: "Blends western archive references with future retail in a themed demo shop.",
    stack: ["React", "Vite", "Theme tokens", "Vercel"],
    focus: ["Western archive references", "Product storytelling", "Theme tokens"],
    overview:
      "Cowboy 2050 Demo Shop is a themed ecommerce demonstration, not a real retail operation.",
    approach:
      "The project combines archive inspired western language with futuristic interface styling to test a distinct brand world.",
    engineering:
      "The live Vercel deploy provides refreshed reference screenshots for the hero, current edit, wanted board, and visit sections.",
    outcome:
      "A polished static demo shop suitable for showing themed interface direction and brand storytelling.",
  },
];
