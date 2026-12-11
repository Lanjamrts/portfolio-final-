import { useState, useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";

const css = `
  /* ── Navbar ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 900;
    background: var(--nav-bg);
    border-bottom: 1px solid var(--border);
  }
  .nav__inner {
    display: flex; align-items: center; justify-content: space-between;
    gap: 16px; min-height: 60px;
  }

  .nav__logo {
    display: inline-flex; align-items: center;
    min-height: 44px; padding: 6px;
    border: none; background: none;
    cursor: pointer;
  }
  .nav__logo-img {
    height: 32px; width: auto; display: block;
    border-radius: 4px;
  }

  .nav__links {
    display: flex; align-items: center; gap: 2px;
    list-style: none;
  }
  .nav__link {
    display: inline-flex; align-items: center;
    min-height: 44px; padding: 10px 12px;
    font-family: var(--font-body); font-size: 16px;
    color: var(--text-secondary);
    border-bottom: 2px solid transparent;
    transition: color 150ms ease, border-color 150ms ease;
  }
  .nav__link:hover { color: var(--text-primary); }
  .nav__link.active {
    color: var(--text-primary);
    font-weight: 600;
    border-bottom-color: var(--accent);
  }

  .nav__actions { display: flex; align-items: center; gap: 2px; }

  .nav__lang,
  .nav__toggle {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 44px; min-height: 44px; padding: 0 10px;
    background: none; border: none; border-radius: 4px;
    color: var(--text-secondary);
    font-family: var(--font-body); font-size: 15px;
    transition: color 150ms ease, background-color 150ms ease;
  }
  .nav__lang:hover,
  .nav__toggle:hover { color: var(--text-primary); background: var(--accent-dim); }
  .nav__toggle svg { width: 18px; height: 18px; }

  .nav__burger {
    display: none;
    flex-direction: column; align-items: center; justify-content: center;
    gap: 5px; width: 44px; height: 44px;
    border: none; background: none;
  }
  .nav__burger span {
    display: block; width: 20px; height: 1.5px;
    background: var(--text-primary);
  }

  .nav__mobile {
    display: none;
    background: var(--mobile-bg);
    border-bottom: 1px solid var(--border);
    padding: 4px 0 12px;
  }
  .nav__mobile.open { display: block; }
  .nav__mobile .nav__link {
    display: flex; width: 100%; min-height: 48px;
    padding: 12px 0; border-bottom: none;
  }
  .nav__mobile .nav__link.active {
    text-decoration: underline;
    text-underline-offset: 4px;
    border-bottom: none;
  }
  .nav__mobile .nav__actions { margin-top: 8px; }

  @media (max-width: 860px) {
    .nav__links { display: none; }
    .nav__burger { display: flex; }
  }
`;

const NAV_ORDER = ["hero", "projects", "skills", "about", "contact"];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar({ theme, toggleTheme }) {
  const { lang, toggleLang, t } = useLanguage();
  const [active,     setActive]     = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const LINKS = NAV_ORDER.map((href) => {
    const pairs = t("nav.links");
    const pair = pairs.find((p) => p[0] === href);
    return { href, label: pair ? pair[1] : href };
  });

  useEffect(() => {
    if (!document.getElementById("navbar-css")) {
      const s = document.createElement("style");
      s.id = "navbar-css"; s.textContent = css;
      document.head.appendChild(s);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV_ORDER.map((h) => document.getElementById(h));
      const current = sections.find((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom > 120;
      });
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (href) => {
    scrollTo(href);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="nav">
        <div className="container nav__inner">
          <button className="nav__logo" onClick={() => scrollTo("hero")} aria-label={t("nav.links.0.1")}>
            <img src="/lanja-logo.jpeg" alt="Lanja" className="nav__logo-img" />
          </button>

          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <button
                  className={`nav__link${active === l.href ? " active" : ""}`}
                  onClick={() => handleLink(l.href)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <button className="nav__lang" onClick={toggleLang} aria-label={t("langToggle.ariaLabel")}>
              {lang === "fr" ? "FR" : "EN"}
            </button>

            <button className="nav__toggle" onClick={toggleTheme} aria-label={t("themeToggle.ariaLabel")}>
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              className={`nav__burger${mobileOpen ? " open" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={t("nav.links.0.1")}
              aria-expanded={mobileOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`nav__mobile${mobileOpen ? " open" : ""}`}>
        <div className="container">
          {LINKS.map((l) => (
            <button
              key={l.href}
              className={`nav__link${active === l.href ? " active" : ""}`}
              onClick={() => handleLink(l.href)}
            >
              {l.label}
            </button>
          ))}
          <div className="nav__actions">
            <button className="nav__lang" onClick={toggleLang} aria-label={t("langToggle.ariaLabel")}>
              {lang === "fr" ? "FR" : "EN"}
            </button>
            <button className="nav__toggle" onClick={toggleTheme} aria-label={t("themeToggle.ariaLabel")}>
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
