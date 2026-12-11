import { useState, useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { PROJECTS, PROJECTS_FOOTER, PROJECT_FILTERS } from "../data/portfolioData.js";

const css = `
  /* ── Projets ── */
  .projects__filters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: clamp(28px, 4vw, 44px);
  }
  .projects__filter {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 10px 22px;
    font-family: var(--font-body);
    font-size: 15px;
    color: var(--text-2);
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 999px;
    transition: color 160ms var(--ease), border-color 160ms var(--ease),
                background-color 160ms var(--ease);
  }
  .projects__filter:hover {
    color: var(--accent-text);
    border-color: var(--accent-text);
  }
  .projects__filter.is-active {
    color: var(--btn-fg);
    background: var(--accent-text);
    border-color: var(--accent-text);
    font-weight: 600;
  }

  .projects__list {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(28px, 3.5vw, 48px) clamp(24px, 3vw, 40px);
  }

  .project {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
    animation: project-in 460ms var(--ease) both;
    animation-delay: calc(var(--i, 0) * 50ms);
  }
  @keyframes project-in {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: none; }
  }

  .project--featured,
  .project--wide {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: clamp(24px, 3vw, 44px);
    align-items: center;
  }

  .project__category {
    display: block;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--accent-text);
    margin-bottom: 8px;
  }

  .project__title {
    font-family: var(--font-display);
    font-size: clamp(22px, 2.6vw, 30px);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: 10px;
  }
  .project--featured .project__title {
    font-size: clamp(30px, 4vw, 46px);
  }

  .project__desc {
    font-size: 16px;
    line-height: 1.65;
    color: var(--text-2);
    max-width: 62ch;
    margin-bottom: 12px;
  }
  .project--featured .project__desc { font-size: 17px; }

  .project__techs {
    font-size: 14px;
    line-height: 1.6;
    color: var(--text-2);
    max-width: 62ch;
    margin-bottom: 6px;
    opacity: 0.85;
  }

  .project__links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 22px;
  }
  .project__links .link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 0;
    font-size: 16px;
  }

  .project__media {
    display: block;
    position: relative;
    order: -1;
    overflow: hidden;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
  }
  .project__media img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    display: block;
    transition: transform 450ms var(--ease);
  }
  .project__media:hover img { transform: scale(1.05); }
  .project__media--contain img {
    object-fit: contain;
    padding: 16px;
  }

  .projects__footer {
    border-top: 1px solid var(--line);
    margin-top: clamp(40px, 6vw, 72px);
    padding-top: clamp(20px, 3vw, 32px);
  }
  .projects__footer p {
    font-size: 16px;
    line-height: 1.7;
    color: var(--text-2);
    max-width: 65ch;
  }
  .projects__footer p + p { margin-top: 8px; }

  @media (max-width: 860px) {
    .projects__list { grid-template-columns: 1fr; }
    .project--featured,
    .project--wide { grid-template-columns: 1fr; gap: 18px; }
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

  const isAlone = filtered.length === 2;

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-head">
          <h2>
            {t("projects.heading")}{" "}
            <span className="section-head__accent">{t("projects.headingAccent")}</span>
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

        <ul className="projects__list" key={activeFilter}>
          {filtered.map((project, i) => {
            const layout =
              i === 0 ? " project--featured" : isAlone ? " project--wide" : "";
            const contain = project.image?.includes("madaprix")
              ? " project__media--contain"
              : "";
            return (
              <li
                key={project.id}
                className={`project${layout}`}
                style={{ "--i": i }}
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
                    className={`project__media${contain}`}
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
            );
          })}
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
