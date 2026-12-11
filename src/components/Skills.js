import { useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { SKILL_CATEGORIES } from "../data/portfolioData.js";

const css = `
  /* ── Compétences ── */
  .skills__categories {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(32px, 4vw, 56px) clamp(32px, 4vw, 64px);
  }

  .skills__category-title {
    font-family: var(--font-display);
    font-size: clamp(20px, 2.4vw, 26px);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: 12px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--line);
  }

  .skills__rows {
    list-style: none;
  }

  .skills__row {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 54px;
    padding: 12px 18px;
    border-bottom: 1px solid var(--line);
    font-size: 17px;
    line-height: 1.5;
    color: var(--text-2);
    cursor: default;
    overflow: hidden;
    transition: color 240ms var(--ease);
  }
  .skills__row:last-child { border-bottom: none; }

  .skills__row::before {
    content: "";
    position: absolute; inset: 0;
    background: var(--accent-text);
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 380ms var(--ease);
    z-index: 0;
  }
  .skills__row:hover::before,
  .skills__row:focus::before,
  .skills__row:focus-visible::before { transform: scaleX(1); }

  .skills__row:hover,
  .skills__row:focus,
  .skills__row:focus-visible { color: var(--btn-fg); }

  .skills__row-name {
    position: relative;
    z-index: 1;
  }

  .skills__row-dot {
    position: relative;
    z-index: 1;
    flex-shrink: 0;
    width: 10px; height: 10px;
    border-radius: 50%;
    background: currentColor;
    opacity: 0;
    transform: scale(0);
    transition: opacity 240ms var(--ease) 80ms, transform 240ms var(--ease) 80ms;
  }
  .skills__row:hover .skills__row-dot,
  .skills__row:focus .skills__row-dot,
  .skills__row:focus-visible .skills__row-dot {
    opacity: 1;
    transform: scale(1);
  }

  @media (max-width: 860px) {
    .skills__categories { grid-template-columns: 1fr; }
  }
`;

export default function Skills() {
  const { t } = useLanguage();

  useEffect(() => {
    if (!document.getElementById("skills-css")) {
      const s = document.createElement("style");
      s.id = "skills-css"; s.textContent = css;
      document.head.appendChild(s);
    }
  }, []);

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-head">
          <h2>
            {t("skills.heading")}{" "}
            <span className="section-head__accent">{t("skills.headingAccent")}</span>
          </h2>
        </div>

        <div className="skills__categories">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.id} className="skills__category">
              <h3 className="skills__category-title">{cat.title}</h3>
              <ul className="skills__rows">
                {cat.skills.map((skill) => (
                  <li key={skill.name} className="skills__row" tabIndex={0}>
                    <span className="skills__row-name">{skill.name}</span>
                    <span className="skills__row-dot" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
