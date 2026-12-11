import { useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { SKILL_CATEGORIES } from "../data/portfolioData.js";

const css = `
  /* ── Compétences ── */
  .skills__category {
    border-bottom: 1px solid var(--border);
    padding: 20px 0;
  }
  .skills__category:first-child { padding-top: 0; }
  .skills__category:last-child { border-bottom: none; padding-bottom: 0; }

  .skills__category-title {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 600;
    line-height: 1.4;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  .skills__list {
    font-size: 17px;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 65ch;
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
            {t("skills.heading")} {t("skills.headingAccent")}
          </h2>
        </div>

        <div className="skills__categories">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.id} className="skills__category">
              <h3 className="skills__category-title">{cat.title}</h3>
              <p className="skills__list">
                {cat.skills.map((skill) => skill.name).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
