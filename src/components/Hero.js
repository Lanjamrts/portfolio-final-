import { useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { OWNER } from "../data/portfolioData.js";
import FanoronaBoard from "./FanoronaBoard.js";

const css = `
  /* ── Hero ── */
  .hero {
    padding-top: clamp(108px, 15vh, 150px);
    padding-bottom: var(--section-py);
  }

  .hero__inner {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: clamp(36px, 5vw, 72px);
    align-items: center;
  }

  .hero__name {
    font-family: var(--font-display);
    font-size: clamp(32px, 6vw, 76px);
    font-weight: 700;
    line-height: 1.02;
    letter-spacing: -0.03em;
    color: var(--text);
    margin-bottom: 16px;
  }

  .hero__roles {
    font-size: clamp(16px, 1.6vw, 18px);
    line-height: 1.5;
    color: var(--accent-text);
    font-weight: 600;
    margin-bottom: 16px;
  }

  .hero__bio {
    font-size: clamp(16px, 1.6vw, 18px);
    line-height: 1.65;
    color: var(--text-2);
    max-width: 58ch;
    margin-bottom: 32px;
  }

  .hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-bottom: 22px;
  }

  .hero__links,
  .hero__socials {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 26px;
  }
  .hero__links { margin-bottom: 18px; }
  .hero__links .link,
  .hero__socials .link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 0;
    font-size: 16px;
  }

  /* ── Média : photo en arche + plateau ── */
  .hero__media {
    position: relative;
    width: min(430px, 100%);
    justify-self: end;
  }

  .hero__photo {
    width: 100%;
    aspect-ratio: 3 / 4;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 999px 999px var(--radius) var(--radius);
    overflow: hidden;
  }
  .hero__photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 18%;
    display: block;
  }

  .hero__board {
    position: absolute;
    left: -7%;
    bottom: 7%;
    width: 66%;
    padding: 10px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 16px;
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.22);
    transform: rotate(-7deg);
  }

  @media (max-width: 1000px) {
    .hero__inner { grid-template-columns: minmax(0, 1fr); gap: 40px; }
    .hero__media {
      justify-self: center;
      width: min(360px, 100%);
      margin-bottom: 8px;
    }
    .hero__board {
      left: 2%;
      bottom: -4%;
      width: 62%;
      transform: rotate(-6deg);
    }
  }

  @media (max-width: 480px) {
    .hero { padding-top: 96px; }
    .hero__actions .btn-primary,
    .hero__actions .btn-outline { width: 100%; }
    .hero__board { left: 4%; width: 64%; padding: 8px; }
  }
`;

export default function Hero() {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!document.getElementById("hero-css")) {
      const s = document.createElement("style");
      s.id = "hero-css"; s.textContent = css;
      document.head.appendChild(s);
    }
  }, []);

  const roles = t("hero.roles");

  return (
    <section id="hero" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__name">{OWNER.fullName}</h1>

          <p className="hero__roles">
            {Array.isArray(roles) ? roles.join(" · ") : roles}
          </p>

          <p className="hero__bio">{lang === "en" ? OWNER.bioEn : OWNER.bio}</p>

          <div className="hero__actions">
            <button
              className="btn-primary"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              {t("hero.viewProjects")}
            </button>
            <button
              className="btn-outline"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              {t("hero.contactMe")}
            </button>
          </div>

          <div className="hero__links">
            <a
              href="/ANDRIANJATOVO-Lanja-Mirantsoa.pdf"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              {t("hero.viewCv")}
            </a>
            <a
              href="/ANDRIANJATOVO-Lanja-Mirantsoa.pdf"
              download="CV-Lanja-Mirantsoa.pdf"
              className="link"
            >
              {t("hero.downloadCv")}
            </a>
          </div>

          <div className="hero__socials">
            {OWNER.socials.github && (
              <a href={OWNER.socials.github} target="_blank" rel="noreferrer" className="link">
                GitHub
              </a>
            )}
            {OWNER.socials.linkedin && (
              <a href={OWNER.socials.linkedin} target="_blank" rel="noreferrer" className="link">
                LinkedIn
              </a>
            )}
            {OWNER.socials.facebook && (
              <a href={OWNER.socials.facebook} target="_blank" rel="noreferrer" className="link">
                Facebook
              </a>
            )}
          </div>
        </div>

        <div className="hero__media">
          {OWNER.avatar && (
            <div className="hero__photo">
              <img src={OWNER.avatar} alt={OWNER.fullName} />
            </div>
          )}
          <div className="hero__board">
            <FanoronaBoard />
          </div>
        </div>
      </div>
    </section>
  );
}
