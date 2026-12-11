import { useState, useEffect } from "react";
import { useLanguage } from "../LanguageContext.js";

const css = `
  /* ── Navbar ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 900;
    background: transparent;
    border-bottom: 1px solid transparent;
    transition: background-color 220ms var(--ease), border-color 220ms var(--ease);
  }
  .nav.is-scrolled,
  .nav.has-panel {
    background: var(--bg);
    border-bottom-color: var(--line);
  }
  .nav__inner {
    display: flex; align-items: center; justify-content: space-between;
    gap: 16px; min-height: 72px;
  }

  .nav__logo {
    display: inline-flex; align-items: center;
    min-height: 48px; padding: 4px;
    border: none; background: none;
    cursor: pointer;
  }
  .nav__logo-img {
    height: 40px; width: auto; display: block;
    border-radius: 12px;
  }

  .nav__links {
    display: flex; align-items: center; gap: 6px;
    list-style: none;
  }
  .nav__link {
    position: relative;
    display: inline-flex; align-items: center;
    min-height: 44px; padding: 10px 14px;
    font-family: var(--font-body); font-size: 16px;
    color: var(--text-2);
    border-radius: 999px;
    transition: color 160ms var(--ease);
  }
  .nav__link:hover { color: var(--text); }
  .nav__link.active {
    color: var(--text);
    font-weight: 600;
  }
  .nav__links .nav__link.active::after {
    content: "";
    position: absolute; bottom: 2px; left: 50%;
    transform: translateX(-50%);
    width: 7px; height: 7px;
    border-radius: 50%;
    background: var(--accent-text);
  }

  .nav__actions { display: flex; align-items: center; gap: 4px; }

  .nav__lang,
  .nav__toggle {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 44px; min-height: 44px; padding: 0 12px;
    background: none;
    border: 1px solid var(--line);
    border-radius: 999px;
    color: var(--text-2);
    font-family: var(--font-body); font-size: 15px; font-weight: 600;
    transition: color 160ms var(--ease), border-color 160ms var(--ease),
                background-color 160ms var(--ease);
  }
  .nav__lang:hover,
  .nav__toggle:hover {
    color: var(--accent-text);
    border-color: var(--accent-text);
    background: var(--accent-dim);
  }
  .nav__toggle svg { width: 18px; height: 18px; }

  .nav__burger {
    display: none;
    flex-direction: column; align-items: center; justify-content: center;
    gap: 5px; width: 44px; height: 44px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: none;
  }
  .nav__burger span {
    display: block; width: 18px; height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: transform 200ms var(--ease), opacity 200ms var(--ease);
  }
  .nav__burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .nav__burger.open span:nth-child(2) { opacity: 0; }
  .nav__burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  /* ── Panneau mobile plein écran ── */
  .nav__panel {
    position: fixed; inset: 0; z-index: 890;
    background: var(--bg);
    padding-top: 88px;
    opacity: 0;
    visibility: hidden;
    transition: opacity 220ms var(--ease), visibility 220ms var(--ease);
    overflow-y: auto;
  }
  .nav__panel.open { opacity: 1; visibility: visible; }

  .nav__panel-list {
    list-style: none;
    border-top: 1px solid var(--line);
  }
  .nav__panel-list li { border-bottom: 1px solid var(--line); }
  .nav__panel-link {
    position: relative;
    display: flex; align-items: center;
    width: 100%;
    min-height: 76px;
    padding: 18px 8px 18px 34px;
    font-family: var(--font-display);
    font-size: clamp(28px, 8vw, 40px);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: var(--text);
    text-align: left;
  }
  .nav__panel-link::before {
    content: "";
    position: absolute; left: 6px; top: 50%;
    transform: translateY(-50%) scale(0);
    width: 14px; height: 14px;
    border-radius: 50%;
    background: var(--accent-text);
    transition: transform 200ms var(--ease);
  }
  .nav__panel-link.active::before { transform: translateY(-50%) scale(1); }
  .nav__panel-link:hover { color: var(--accent-text); }

  .nav__panel-actions {
    display: flex; gap: 10px;
    padding: 28px 8px;
  }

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
  const [scrolled,   setScrolled]   = useState(false);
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
      setScrolled(window.scrollY > 8);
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

  // Verrou du défilement + fermeture (Échap, redimensionnement)
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setMobileOpen(false); };
    const onResize = () => {
      if (window.innerWidth > 860) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleLink = (href) => {
    scrollTo(href);
    setMobileOpen(false);
  };

  const themeBtn = (className) => (
    <button className={className} onClick={toggleTheme} aria-label={t("themeToggle.ariaLabel")}>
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
  );

  const langBtn = (className) => (
    <button className={className} onClick={toggleLang} aria-label={t("langToggle.ariaLabel")}>
      {lang === "fr" ? "FR" : "EN"}
    </button>
  );

  return (
    <>
      <nav className={`nav${scrolled ? " is-scrolled" : ""}${mobileOpen ? " has-panel" : ""}`}>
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
            {langBtn("nav__lang")}
            {themeBtn("nav__toggle")}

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

      <div className={`nav__panel${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="container">
          <ul className="nav__panel-list">
            {LINKS.map((l) => (
              <li key={l.href}>
                <button
                  className={`nav__panel-link${active === l.href ? " active" : ""}`}
                  onClick={() => handleLink(l.href)}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="nav__panel-actions">
            {langBtn("nav__lang")}
            {themeBtn("nav__toggle")}
          </div>
        </div>
      </div>
    </>
  );
}
