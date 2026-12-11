import { useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { OWNER, STATS } from "../data/portfolioData.js";

const css = `
  /* ── À propos ── */
  .about__text {
    font-size: 17px;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 65ch;
    margin-bottom: 28px;
  }

  .about__stats {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 32px;
    list-style: none;
    margin-bottom: 28px;
    padding-bottom: 28px;
    border-bottom: 1px solid var(--border);
  }
  .about__stats li {
    font-size: 16px;
    line-height: 1.5;
    color: var(--text-secondary);
  }
  .about__stats strong {
    font-size: 20px;
    font-weight: 600;
    color: var(--text-primary);
    margin-right: 6px;
  }

  .about__traits {
    font-size: 16px;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 65ch;
    margin-bottom: 36px;
  }

  .about__subheading {
    font-family: var(--font-display);
    font-size: 18px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 4px;
  }

  .about__timeline {
    list-style: none;
  }
  .about__timeline li {
    border-bottom: 1px solid var(--border);
    padding: 20px 0;
    max-width: 65ch;
  }
  .about__timeline li:last-child { border-bottom: none; padding-bottom: 0; }

  .about__date {
    display: block;
    font-size: 15px;
    color: var(--text-muted);
    margin-bottom: 4px;
  }
  .about__role {
    display: block;
    font-size: 17px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 2px;
  }
  .about__org {
    display: block;
    font-size: 16px;
    color: var(--text-secondary);
    margin-bottom: 6px;
  }
  .about__desc {
    font-size: 16px;
    line-height: 1.6;
    color: var(--text-secondary);
  }
`;

export default function About() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!document.getElementById("about-css")) {
      const s = document.createElement("style");
      s.id = "about-css"; s.textContent = css;
      document.head.appendChild(s);
    }
  }, []);

  const TIMELINE = t("about.timeline");
  const TRAITS = t("about.traits");

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-head">
          <h2>{t("about.heading")}</h2>
        </div>

        <p className="about__text">
          {lang === "en" ? OWNER.aboutEn : OWNER.about}
        </p>

        <ul className="about__stats">
          {STATS.map((stat, i) => (
            <li key={i}>
              <strong>
                {stat.value}
                {stat.suffix}
              </strong>
              {lang === "en" ? stat.labelEn : stat.label}
            </li>
          ))}
        </ul>

        <p className="about__traits">
          {Array.isArray(TRAITS) ? TRAITS.join(", ") : TRAITS}
        </p>

        <h3 className="about__subheading">{t("about.timelineLabel")}</h3>

        <ol className="about__timeline">
          {TIMELINE.map((item, i) => (
            <li key={i}>
              <span className="about__date">{item.date}</span>
              <span className="about__role">{item.heading}</span>
              <span className="about__org">{item.sub}</span>
              <p className="about__desc">{item.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
