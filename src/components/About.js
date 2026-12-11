import { useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { OWNER, STATS } from "../data/portfolioData.js";

const css = `
  /* ── À propos ── */
  .about__text {
    font-size: clamp(17px, 1.8vw, 20px);
    line-height: 1.7;
    color: var(--text-2);
    max-width: 62ch;
    margin-bottom: clamp(36px, 5vw, 56px);
  }

  .about__stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(20px, 3vw, 40px);
    list-style: none;
    margin-bottom: clamp(36px, 5vw, 56px);
    padding-bottom: clamp(36px, 5vw, 56px);
    border-bottom: 1px solid var(--line);
  }
  .about__stat { min-width: 0; }
  .about__stat-value {
    display: block;
    font-family: var(--font-display);
    font-size: clamp(44px, 6vw, 72px);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--text);
    margin-bottom: 8px;
  }
  .about__stat:nth-child(4) .about__stat-value { color: var(--accent-text); }
  .about__stat-label {
    display: block;
    font-size: 15px;
    line-height: 1.45;
    color: var(--text-2);
  }

  .about__traits {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: clamp(44px, 6vw, 72px);
  }
  .about__trait { font-size: 16px; padding: 9px 20px; }

  .about__subheading {
    font-family: var(--font-display);
    font-size: clamp(24px, 3vw, 34px);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: clamp(24px, 3vw, 36px);
  }

  /* ── Frise verticale à pions ── */
  .about__timeline {
    list-style: none;
    position: relative;
    padding-left: 52px;
  }
  .about__timeline::before {
    content: "";
    position: absolute;
    left: 12px; top: 8px; bottom: 8px;
    width: 2px;
    background: var(--line);
  }
  .about__step {
    position: relative;
    padding-bottom: clamp(32px, 4vw, 48px);
    max-width: 65ch;
  }
  .about__step:last-child { padding-bottom: 0; }

  .about__step-marker {
    position: absolute;
    left: -52px; top: 0;
    width: 26px; height: 26px;
    border-radius: 50%;
    background: var(--accent-text);
    border: 5px solid var(--bg);
  }

  .about__date {
    display: block;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent-text);
    margin-bottom: 6px;
  }
  .about__role {
    display: block;
    font-family: var(--font-display);
    font-size: clamp(20px, 2.2vw, 26px);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.01em;
    color: var(--text);
    margin-bottom: 4px;
  }
  .about__org {
    display: block;
    font-size: 16px;
    color: var(--text-2);
    margin-bottom: 8px;
  }
  .about__desc {
    font-size: 16px;
    line-height: 1.7;
    color: var(--text-2);
  }

  @media (max-width: 860px) {
    .about__stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 420px) {
    .about__timeline { padding-left: 44px; }
    .about__step-marker { left: -44px; width: 22px; height: 22px; border-width: 4px; }
    .about__timeline::before { left: 10px; }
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
            <li key={i} className="about__stat">
              <span className="about__stat-value">
                {stat.value}
                {stat.suffix}
              </span>
              <span className="about__stat-label">
                {lang === "en" ? stat.labelEn : stat.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="about__traits">
          {Array.isArray(TRAITS) ? (
            TRAITS.map((trait, i) => (
              <span key={i} className="pill about__trait">{trait}</span>
            ))
          ) : (
            <span className="pill about__trait">{TRAITS}</span>
          )}
        </div>

        <h3 className="about__subheading">{t("about.timelineLabel")}</h3>

        <ol className="about__timeline">
          {TIMELINE.map((item, i) => (
            <li key={i} className="about__step">
              <span className="about__step-marker" aria-hidden="true" />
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
