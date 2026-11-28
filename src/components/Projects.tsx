import type { CSSProperties, KeyboardEvent } from "react";
import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getCategoryAccent } from "../data/categoryAccents";
import type { Project } from "../data/projects";
import { getProjectScreenshots, projects } from "../data/projects";
import ProjectShelf from "./ProjectShelf";
import styles from "./Projects.module.css";



const FILTERS = ["All", "Projects", "Design Systems", "AI Interfaces", "Archives"] as const;
const PRIORITY_PROJECTS = ["english-grammar-swift", "simple-syrup-brand", "montana-civic-data"] as const;

type Filter = (typeof FILTERS)[number];

function getSlug(project: Project): string {
  return project.slug ?? project.title.toLowerCase().replace(/\s+/g, "-");
}

function getCardCta(): string {
  // One plain, uniform action — per-project CTA phrasing added noise.
  return "View project";
}

function sortForRecruiterRead(projectList: Project[]): Project[] {
  return projectList
    .map((project, originalIndex) => ({ project, originalIndex }))
    .sort((a, b) => {
      const aIndex = PRIORITY_PROJECTS.indexOf(a.project.slug as (typeof PRIORITY_PROJECTS)[number]);
      const bIndex = PRIORITY_PROJECTS.indexOf(b.project.slug as (typeof PRIORITY_PROJECTS)[number]);
      const aRank = aIndex === -1 ? Number.POSITIVE_INFINITY : aIndex;
      const bRank = bIndex === -1 ? Number.POSITIVE_INFINITY : bIndex;
      if (aRank !== bRank) return aRank - bRank;
      return a.originalIndex - b.originalIndex;
    })
    .map(({ project }) => project);
}

function matchesFilter(project: Project, filter: Filter): boolean {
  if (filter === "All") return true;
  // Filtering is driven by explicit per-project tags in src/data/projects.ts —
  // no keyword regexes, so projects only appear where they're deliberately placed.
  return (project.filterTags ?? []).includes(filter);
}

interface ProjectCardProps {
  project: Project;
  index: number;
  variant?: "featured" | "archive";
}

function ProjectCard({ project, index, variant = "archive" }: ProjectCardProps): JSX.Element {
  const [failed, setFailed] = useState(false);
  const screenshots = getProjectScreenshots(project);
  const screenshot = screenshots[0];
  const hasMedia = Boolean(screenshot && !failed);
  const isPortraitLayout = project.screenshotLayouts?.[0] === "portrait";
  // The lead featured card fills its tall media area with a collage of up to 3 shots, unless it's a portrait mockup.
  const collageShots = variant === "featured" && index === 0 && !isPortraitLayout ? screenshots.slice(0, 3) : [];
  const useCollage = collageShots.length >= 3 && !failed;
  const category = project.type ?? project.category;
  const role = project.cardRole ?? project.role?.join(", ") ?? project.category;
  const outcome = project.cardOutcome ?? project.outcome ?? project.summary;
  const tagLimit = variant === "featured" ? 3 : 2;
  const tags = (project.cardTags ?? project.focus ?? project.stack ?? []).slice(0, tagLimit);
  const cardHref = project.href ?? `/work/${getSlug(project)}`;
  const isExternal = /^https?:\/\//.test(cardHref);
  const accent = getCategoryAccent(category);
  const accentStyle = {
    "--card-accent-light": accent.light,
    "--card-accent-dark": accent.dark,
  } as CSSProperties;
  if (variant === "archive") {
    const rowContent = (
      <>
        <span className={styles.rowIndex} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={styles.rowMain}>
          <span className={styles.rowTitle}>{project.title}</span>
        </span>
        <span className={styles.rowCategory}>{category}</span>
        <span aria-hidden="true" className={styles.rowArrow}>
          ↗
        </span>
      </>
    );

    return (
      <li className={styles.archiveRow} style={accentStyle}>
        {isExternal ? (
          <a
            className={styles.rowLink}
            href={cardHref}
            aria-label={`${project.title}, ${category}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {rowContent}
          </a>
        ) : (
          <Link className={styles.rowLink} to={cardHref} aria-label={`${project.title}, ${category}`}>
            {rowContent}
          </Link>
        )}
      </li>
    );
  }

  const cardContent = (
    <>
      <span className={styles.cardTopline}>
        <span>
          <span className={styles.cardIndex} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          {category}
        </span>
        {project.status && <span>{project.status}</span>}
      </span>

      <span className={styles.cardBody}>
        <span className={styles.cardCopy}>
          <span className={styles.cardTitle}>{project.title}</span>
          <span className={styles.cardRole}>{role}</span>
          <span className={styles.cardSummary}>{outcome}</span>
          {tags.length > 0 && (
            <span className={styles.cardTags} aria-label={`${project.title} tags`}>
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </span>
          )}
        </span>
      </span>

      {hasMedia && useCollage && (
        <span className={`${styles.cardMedia} ${styles.cardCollage}`}>
          {collageShots.map((shot, shotIndex) => (
            <img
              key={shot}
              src={shot}
              alt={project.screenshotCaptions?.[shotIndex] ?? `${project.title} project preview ${shotIndex + 1}.`}
              loading={variant === "featured" ? "eager" : "lazy"}
              decoding="async"
              onError={() => setFailed(true)}
            />
          ))}
          <span className={styles.cardMediaScanlines} aria-hidden="true" />
        </span>
      )}

      {hasMedia && !useCollage && (
        <span className={`${styles.cardMedia} ${project.screenshotLayouts?.[0] === "portrait" ? styles.cardMediaPhone : ""}`}>
          {project.screenshotLayouts?.[0] === "portrait" ? (
            <div className="iphone-device">
              <div className="iphone-screen">
                <img
                  src={screenshot}
                  alt={project.screenshotAlt ?? `${project.title} project preview.`}
                  loading={variant === "featured" ? "eager" : "lazy"}
                  decoding="async"
                  onError={() => setFailed(true)}
                />
              </div>
            </div>
          ) : (
            <>
              <img
                src={screenshot}
                alt={project.screenshotAlt ?? `${project.title} project preview.`}
                loading={variant === "featured" ? "eager" : "lazy"}
                decoding="async"
                onError={() => setFailed(true)}
                style={project.screenshotPosition ? { objectPosition: project.screenshotPosition } : undefined}
              />
              <span className={styles.cardMediaScanlines} aria-hidden="true" />
            </>
          )}
        </span>
      )}

      <span className={styles.cardFooter}>
        <span>{getCardCta()}</span>
        <span aria-hidden="true" className={styles.cardArrow}>
          ↗
        </span>
      </span>
    </>
  );

  return (
    <li className={`${styles.card} ${styles.featuredCard}`} style={accentStyle}>
      {isExternal ? (
        <a
          className={styles.cardLink}
          href={cardHref}
          aria-label={`${project.title}, ${category}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {cardContent}
        </a>
      ) : (
        <Link
          className={styles.cardLink}
          to={cardHref}
          aria-label={`${project.title}, ${category}`}
        >
          {cardContent}
        </Link>
      )}
    </li>
  );
}

export default function Projects(): JSX.Element | null {
  const [filter, setFilter] = useState<Filter>("All");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleProjects = useMemo(
    () => sortForRecruiterRead(projects.filter((project) => matchesFilter(project, filter))),
    [filter]
  );
  // Each project appears in exactly one section: three flagships in
  // Selected Work, up to six with imagery in More Work, the remainder in
  // the text-only Archive list.
  const featuredProjects = visibleProjects.slice(0, 3);
  const restProjects = visibleProjects.slice(3);
  const shelfProjects = restProjects
    .filter((project) => getProjectScreenshots(project).length > 0)
    .slice(0, 6);
  const archiveProjects = restProjects.filter((project) => !shelfProjects.includes(project));

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;

    event.preventDefault();
    const lastIndex = FILTERS.length - 1;
    let nextIndex = index;

    if (event.key === "ArrowRight") nextIndex = index === lastIndex ? 0 : index + 1;
    if (event.key === "ArrowLeft") nextIndex = index === 0 ? lastIndex : index - 1;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = lastIndex;

    const nextFilter = FILTERS[nextIndex];
    setFilter(nextFilter);
    tabRefs.current[nextIndex]?.focus();
  };

  if (!projects.length) return null;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className={styles.section}
      style={{ position: "relative" }}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 id="work-heading" className={styles.heading}>
              Selected Work
            </h2>
            <p className={styles.intro}>
              Native apps, design systems, AI interfaces, and working products — with the
              decisions behind each build.
            </p>
          </div>
          <Link to="/work" className={styles.viewAllLink}>
            <span>View all projects</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.filters} role="tablist" aria-label="Project filters">
          {FILTERS.map((item, index) => {
            const selected = filter === item;
            return (
              <button
                key={item}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`project-filter-${item.toLowerCase().replace(/\s+/g, "-")}`}
                aria-selected={selected}
                aria-controls="project-grid"
                tabIndex={selected ? 0 : -1}
                className={styles.filterButton}
                data-active={selected}
                onClick={() => setFilter(item)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                [ {item} ]
              </button>
            );
          })}
        </div>

        <div
          id="project-grid"
          role="tabpanel"
          aria-labelledby={`project-filter-${filter.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <ul
            className={styles.featuredGrid}
          >
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={project.slug ?? project.title}
                project={project}
                index={i}
                variant="featured"
              />
            ))}
          </ul>

          <ProjectShelf projects={shelfProjects} />

          {archiveProjects.length > 0 && (
            <div className={styles.archive}>
              <div className={styles.archiveHeader}>
                <h3 className={styles.archiveHeading}>Archive</h3>
              </div>
              <div className={styles.shelfWrapper}>
                <ul
                  className={styles.archiveGrid}
                >
                  {archiveProjects.map((project, i) => (
                    <ProjectCard
                      key={project.slug ?? project.title}
                      project={project}
                      index={i + featuredProjects.length}
                      variant="archive"
                    />
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
