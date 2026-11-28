import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Project } from "../../data/projects";
import { getProjectScreenshots, projects } from "../../data/projects";
import { probeEmbeddable } from "../../lib/embedCheck";
import { FlipPhoneHero } from "../FlipPhoneHero";
import Timeline from "../Timeline";

type EmbedStatus = "idle" | "checking" | "loaded" | "blocked";

function getSlug(project: Project): string {
  return project.slug ?? project.title.toLowerCase().replace(/\s+/g, "-");
}

function getLiveUrl(project: Project): string | undefined {
  if (project.liveUrl) return project.liveUrl;
  if (project.url && !project.url.startsWith("/work")) return project.url;
  return undefined;
}

function TagList({ label, items }: { label: string; items?: string[] }): JSX.Element | null {
  if (!items?.length) return null;

  return (
    <div className="cs-glance-item">
      <span className="cs-glance-label">{label}</span>
      <div className="cs-tags">
        {items.map((item) => (
          <span key={item} className="cs-tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function MetaItem({ label, children }: { label: string; children: React.ReactNode }): JSX.Element {
  return (
    <div className="cs-glance-item">
      <span className="cs-glance-label">{label}</span>
      <span className="cs-glance-value">{children}</span>
    </div>
  );
}

function CaseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): JSX.Element {
  return (
    <section className="case-study-section" aria-labelledby={`case-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <h2 id={`case-${title.toLowerCase().replace(/\s+/g, "-")}`} className="case-study-section-title">
        {title}
      </h2>
      {children}
    </section>
  );
}

function TextList({ items }: { items: string[] }): JSX.Element {
  return (
    <ul className="case-study-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ApproachSteps({ project }: { project: Project }): JSX.Element {
  if (project.approachSteps?.length) {
    return (
      <ol className="case-study-steps">
        {project.approachSteps.map((step) => (
          <li key={step.title}>
            <span>{step.title}</span>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    );
  }

  return <p className="cs-prose">{project.approach ?? project.learned}</p>;
}

function LivePreview({ url, title }: { url: string; title: string }): JSX.Element {
  const [show, setShow] = useState(false);
  const [embedStatus, setEmbedStatus] = useState<EmbedStatus>("idle");

  useEffect(() => {
    if (!show) return;

    setEmbedStatus("checking");
    const cancel = probeEmbeddable(url, setEmbedStatus);
    return cancel;
  }, [show, url]);

  return (
    <div className="case-study-live-preview">
      <div className="case-study-live-actions">
        <button
          type="button"
          className="hc-btn hc-btn--primary"
          onClick={() => {
            setShow((current) => !current);
            if (show) setEmbedStatus("idle");
          }}
          aria-expanded={show}
          aria-controls="live-preview-iframe"
        >
          {show ? "Close preview" : "Open live preview"}
        </button>
        <a className="case-study-text-link" href={url} target="_blank" rel="noopener noreferrer">
          Open in new tab
        </a>
      </div>

      {show && (
        <div id="live-preview-iframe" className="case-study-embed">
          {embedStatus === "checking" && <p className="case-study-embed-note">Loading preview...</p>}

          {embedStatus === "blocked" && (
            <div className="case-study-embed-fallback">
              <p>This deployment restricts embedding. Open it directly to explore the live build.</p>
              <a className="hc-btn hc-btn--secondary" href={url} target="_blank" rel="noopener noreferrer">
                Open deployment
              </a>
            </div>
          )}

          {embedStatus === "loaded" && (
            <iframe
              title={`${title} live preview`}
              src={url}
              loading="lazy"
              sandbox="allow-forms allow-scripts allow-popups"
              allowFullScreen
            />
          )}
        </div>
      )}
    </div>
  );
}

function InteractiveExhibit({ project }: { project: Project }): JSX.Element | null {
  if (project.slug !== "signal-arcade") return null;

  return (
    <CaseSection title="Interactive Exhibit">
      <div className="case-study-interactive-exhibit">
        <FlipPhoneHero />
      </div>
      <p className="case-study-caption">
        Tap the phone button. Launch pinball with Space or the playfield. Use Z/X or arrow keys for flippers.
      </p>
    </CaseSection>
  );
}

export default function CaseStudy(): JSX.Element {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projects.find((item) => getSlug(item) === projectId);

  if (!project) {
    return (
      <main className="case-study-page case-study-page--missing">
        <div className="case-study-container">
          <p className="case-study-kicker">Record not found</p>
          <h1 className="case-study-title">Project not found.</h1>
          <Link to="/" className="case-study-text-link">
            Return to index
          </Link>
        </div>
      </main>
    );
  }

  const liveUrl = getLiveUrl(project);
  const images = getProjectScreenshots(project);
  const overview = project.overview ?? project.description;
  const approach = project.approach ?? project.learned;
  const outcome = project.outcome ?? project.summary;
  const roleSummary = project.myRole ?? project.role?.join(", ");
  const keyDecisions = project.keyDecisions ?? (project.engineering ? [project.engineering] : []);
  const nextImprovements = project.nextImprovements ?? [project.conclusion ?? project.learned].filter(Boolean);

  return (
    <main className="case-study-page">
      {/* Fixed bottom-right FAB */}
      <Link to="/#work" className="case-study-return-fab" aria-label="Back to work">
        <svg className="case-study-return-fab__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M19 12H5M5 12l7-7M5 12l7 7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="case-study-return-fab__label">Work</span>
      </Link>

      <div className="case-study-container">
        <header className="case-study-hero">
          <p className="case-study-kicker">{project.type ?? project.category}</p>
          <h1 className="case-study-title">{project.title}</h1>
          <p className="case-study-summary">{project.summary}</p>
        </header>

        <section className="case-study-snapshot" aria-labelledby="case-snapshot">
          <h2 id="case-snapshot" className="case-study-section-title">
            Snapshot
          </h2>
          <div className="cs-glance">
            <TagList label="Role" items={project.role} />
            <TagList label="Stack" items={project.stack} />
            <TagList label="Focus" items={project.focus} />
            <MetaItem label="Year">{project.date}</MetaItem>
            <MetaItem label="Status">{project.status ?? "Archived"}</MetaItem>
            {liveUrl && (
              <MetaItem label="Link">
                <a className="cs-glance-link" href={liveUrl} target="_blank" rel="noopener noreferrer">
                  View deployment
                </a>
              </MetaItem>
            )}
          </div>
        </section>

        <CaseSection title="Overview">
          <p className="cs-prose">{overview}</p>
        </CaseSection>

        {project.problem && (
          <CaseSection title="Problem">
            <p className="cs-prose">{project.problem}</p>
          </CaseSection>
        )}

        {roleSummary && (
          <CaseSection title="My Role">
            <p className="cs-prose">{roleSummary}</p>
          </CaseSection>
        )}

        {(liveUrl || images.length > 0) && (
          <CaseSection title="Interface Evidence">
            {liveUrl && <LivePreview url={liveUrl} title={project.title} />}

            {images.length > 0 && (
              <div className="case-study-figures">
                {images.map((src, index) => (
                  <figure
                    key={src}
                    className={[
                      "case-study-figure",
                      `case-study-figure--${project.screenshotLayouts?.[index] ?? "landscape"}`,
                      /bottle/.test(src) ? "case-study-figure--rounded" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {project.screenshotLayouts?.[index] === "portrait" ? (
                      <div className="iphone-frame-wrapper">
                        <div className="iphone-device">
                          <div className="iphone-screen">
                            <img
                              src={src}
                              alt={project.screenshotAlt ?? `${project.title} interface evidence ${index + 1}.`}
                              loading={index === 0 ? "eager" : "lazy"}
                              decoding="async"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <span className="case-study-figure-frame">
                        <img
                          src={src}
                          alt={project.screenshotAlt ?? `${project.title} interface evidence ${index + 1}.`}
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </span>
                    )}
                    <figcaption className="case-study-caption">
                      {project.screenshotCaptions?.[index] ??
                        (index === 0
                          ? `${project.title} primary interface capture.`
                          : `${project.title} supporting interface capture ${index + 1}.`)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </CaseSection>
        )}

        <InteractiveExhibit project={project} />

        {approach && (
          <CaseSection title="Approach">
            <ApproachSteps project={project} />
          </CaseSection>
        )}

        {keyDecisions.length > 0 && (
          <CaseSection title="Key Decisions">
            <TextList items={keyDecisions} />
          </CaseSection>
        )}

        {project.milestones && project.milestones.length > 0 && (
          <CaseSection title="Milestones">
            <Timeline milestones={project.milestones} />
          </CaseSection>
        )}

        {outcome && (
          <CaseSection title="Outcome">
            <p className="cs-prose">{outcome}</p>
          </CaseSection>
        )}

        {nextImprovements.length > 0 && (
          <CaseSection title="Next Improvements">
            <TextList items={nextImprovements} />
          </CaseSection>
        )}

        <footer className="case-study-next">
          <Link to="/#work" className="case-study-text-link">
            Return to selected work
          </Link>
        </footer>
      </div>
    </main>
  );
}
