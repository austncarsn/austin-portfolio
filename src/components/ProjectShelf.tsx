import type { CSSProperties } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { getCategoryAccent } from "../data/categoryAccents";
import type { Project } from "../data/projects";
import { getProjectScreenshots } from "../data/projects";
import styles from "./ProjectShelf.module.css";

interface ProjectShelfProps {
  projects: Project[];
}

function getProjectHref(project: Project): string {
  return project.href ?? `/work/${project.slug}`;
}

function ShelfItem({ project, index }: { project: Project; index: number }): JSX.Element {
  const [failed, setFailed] = useState(false);
  const screenshot = getProjectScreenshots(project)[0];
  const accent = getCategoryAccent(project.type ?? project.category);
  const href = getProjectHref(project);
  const isExternal = /^https?:\/\//.test(href);
  const mediaLayout = project.screenshotLayouts?.[0] ?? "landscape";
  const style = {
    "--shelf-color-light": accent.light,
    "--shelf-color-dark": accent.dark,
  } as CSSProperties;

  const content = (
    <>
      <span className={styles.bayNumber} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className={styles.objectStage} data-layout={mediaLayout}>
        {screenshot && !failed ? (
          <img
            src={screenshot}
            alt=""
            loading="eager"
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className={styles.objectFallback} aria-hidden="true">
            AC
          </span>
        )}
      </span>
      <span className={styles.itemMeta}>
        <strong>{project.title}</strong>
        <span>{project.type ?? project.category}</span>
      </span>
      <span className={styles.itemArrow} aria-hidden="true">↗</span>
    </>
  );

  return (
    <li className={styles.bay} style={style}>
      {isExternal ? (
        <a className={styles.itemLink} href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        <Link className={styles.itemLink} to={href}>
          {content}
        </Link>
      )}
    </li>
  );
}

export default function ProjectShelf({ projects }: ProjectShelfProps): JSX.Element | null {
  const shelfProjects = projects.filter((project) => getProjectScreenshots(project).length > 0).slice(0, 6);

  if (!shelfProjects.length) return null;

  return (
    <section className={styles.section} aria-labelledby="project-shelf-heading">
      <div className={styles.header}>
        <div>
          <h3 id="project-shelf-heading">More work</h3>
        </div>
        <p>Six more interfaces and objects from current practice.</p>
      </div>

      <div className={styles.cabinet}>
        <span className={styles.topRail} aria-hidden="true" />
        <ul className={styles.grid}>
          {shelfProjects.map((project, index) => (
            <ShelfItem key={project.slug} project={project} index={index} />
          ))}
        </ul>
        <span className={styles.baseRail} aria-hidden="true" />
      </div>
    </section>
  );
}
