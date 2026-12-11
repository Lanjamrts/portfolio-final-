import { useState, useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { PROJECTS, PROJECTS_FOOTER, PROJECT_FILTERS } from "../data/portfolioData.js";

const css = `
  /* ── Projets ── */
  .projects__filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0 6px;
    margin-bottom: 22px;
  }
  .projects__filter {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 10px 8px;
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--text-secondary);
    border: none;
    background: none;
    border-bottom: 2px solid transparent;
    transition: color 150ms ease, border-color 150ms ease;
  }
  .projects__filter:hover { color: var(--text-primary); }
  .projects__filter.is-active {
    color: var(--text-primary);
    font-weight: 600;
    border-bottom-color: var(--accent);
  }

  .projects__list {
    list-style: none;
    border-top: 1px solid var(--border);
  }

  .project {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 200px;
    gap: 24px;
    align-items: start;
    padding: 26px 0;
    border-bottom: 1px solid var(--border);
  }
  .project--featured {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 40px;
  }

  .project__category {
    display: block;
    font-size: 14px;
    color: var(--text-muted);
    margin-bottom: 6px;
  }

  .project__title {
    font-family: var(--font-display);
    font-size: clamp(20px, 2.4vw, 26px);
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: -0.01em;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  .project__desc {
    font-size: 16px;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 65ch;
    margin-bottom: 10px;
  }

  .project__techs {
    font-size: 15px;
    line-height: 1.6;
    color: var(--text-muted);
    max-width: 65ch;
    margin-bottom: 8px;
  }

  .project__links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
  }
  .project__links .link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 0;
    font-size: 16px;
  }

  .project__media { display: block; }
  .project__media img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border: 1px solid var(--border);
    border-radius: 4px;
    display: block;
  }

  .projects__footer {
    border-top: 1px solid var(--border);
    margin-top: 32px;
    padding-top: 20px;
  }
  .projects__footer p {
    font-size: 16px;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 65ch;
  }
  .projects__footer p + p { margin-top: 8px; }

  @media (max-width: 860px) {
    .project,
    .project--featured { grid-template-columns: 1fr; }
    .project:not(.project--featured) .project__media { display: none; }
    .project { padding: 22px 0; }
  }
`;

export default function Projects() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("Tous");

  useEffect(() => {
    if (!document.getElementById("projects-css")) {
      const s = document.createElement("style");
      s.id = "projects-css"; s.textContent = css;
      document.head.appendChild(s);
    }
  }, []);

  const filtered = PROJECTS.filter(
    (p) => activeFilter === "Tous" || p.category === activeFilter
  );

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-head">
          <h2>
            {t("projects.heading")} {t("projects.headingAccent")}
          </h2>
        </div>

        <div className="projects__filters">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`projects__filter${activeFilter === f ? " is-active" : ""}`}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
            >
              {f === "Tous" ? (lang === "en" ? "All" : "Tous") : f}
            </button>
          ))}
        </div>

        <ul className="projects__list">
          {filtered.map((project, i) => (
            <li
              key={project.id}
              className={`project${i === 0 ? " project--featured" : ""}`}
            >
              <div className="project__text">
                <span className="project__category">{project.category}</span>
                <h3 className="project__title">{project.title}</h3>
                <p className="project__desc">
                  {lang === "en" ? project.descriptionEn : project.description}
                </p>
                <p className="project__techs">{project.techs.join(" · ")}</p>
                <div className="project__links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    {t("projects.codeSource")}
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      {t("projects.viewSite")}
                    </a>
                  )}
                </div>
              </div>

              {project.image && (
                <a
                  href={project.demo || project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project__media"
                  aria-label={`${t("projects.previewLabel")} ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={`Aperçu ${project.title}`}
                    loading="lazy"
                  />
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="projects__footer">
          <p>
            {lang === "en" ? PROJECTS_FOOTER.moreEn : PROJECTS_FOOTER.more}{" "}
            <a
              href="https://github.com/Lanjamrts"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              github.com/Lanjamrts
            </a>
          </p>
          <p>
            {lang === "en" ? PROJECTS_FOOTER.inProgressEn : PROJECTS_FOOTER.inProgress}
          </p>
        </div>
      </div>
    </section>
  );
}
