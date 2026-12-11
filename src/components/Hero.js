import { useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";
import { OWNER } from "../data/portfolioData.js";

const css = `
  /* ── Hero ── */
  .hero {
    padding-top: 84px;
    padding-bottom: 48px;
  }

  .hero__inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 48px;
    align-items: start;
  }

  .hero__name {
    font-family: var(--font-display);
    font-size: clamp(30px, 5vw, 46px);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.02em;
    color: var(--text-primary);
    margin-bottom: 10px;
  }

  .hero__roles {
    font-size: 16px;
    line-height: 1.5;
    color: var(--text-secondary);
    margin-bottom: 14px;
  }

  .hero__bio {
    font-size: 17px;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 62ch;
    margin-bottom: 20px;
  }

  .hero__actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 14px;
  }

  .hero__links {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
  }
  .hero__links .link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 0;
    font-size: 16px;
  }

  .hero__socials {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 20px;
  }
  .hero__socials .link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 8px 0;
    font-size: 16px;
  }

  .hero__photo {
    width: 120px;
    height: 120px;
    flex-shrink: 0;
    border: 1px solid var(--border);
    border-radius: 4px;
    overflow: hidden;
  }
  .hero__photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    display: block;
  }

  @media (max-width: 768px) {
    .hero { padding-top: 76px; padding-bottom: 36px; }
    .hero__inner { grid-template-columns: 1fr; gap: 0; }
    .hero__photo { display: none; }
    .hero__socials { display: none; }
    .hero__bio { font-size: 16px; }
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

            <div className="hero__links">
              <button
                className="link"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                {t("hero.contactMe")}
              </button>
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

        {OWNER.avatar && (
          <div className="hero__photo">
            <img src={OWNER.avatar} alt={OWNER.fullName} />
          </div>
        )}
      </div>
    </section>
  );
}
