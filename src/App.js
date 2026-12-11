import { useState, useEffect } from "react";
import { LanguageProvider, useLanguage } from "./LanguageContext.js";
import Navbar   from "./components/Navbar.js";
import Hero     from "./components/Hero.js";
import Projects from "./components/Projects.js";
import Skills   from "./components/Skills.js";
import About    from "./components/About.js";
import Contact  from "./components/Contact.js";

// ─── Global CSS Variables & Reset ────────────────────────────────────────────
const globalCSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    /* ── Palette sombre (rouge foncé) ── */
    --bg-void:     #1C0E10;
    --bg-deep:     #1C0E10;
    --bg-surface:  #261416;
    --bg-elevated: #261416;
    --bg-card:     #2D181B;

    --silver-100:  #F1E8E3;
    --silver-200:  #C9BAB4;
    --silver-400:  #9C8B85;
    --silver-600:  #7A6B66;
    --silver-800:  #3E2428;

    --accent:      #E07A72;
    --accent2:     #E07A72;
    --accent-dim:  rgba(224,122,114,0.10);
    --accent2-dim: rgba(224,122,114,0.10);
    --accent-glow:  transparent;
    --accent2-glow: transparent;

    --text-primary:   #F1E8E3;
    --text-secondary: #B9A9A3;
    --text-muted:     #9C8B85;

    --border:        #3E2428;
    --border-glow:   #3E2428;
    --border-violet: #3E2428;

    --nav-bg:    #1C0E10;
    --mobile-bg: #1C0E10;

    /* ── Typographie ── */
    --font-display: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    --font-body:    system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    --font-mono:    system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

    /* ── Espacement ── */
    --section-py: 80px;
    --container:  min(1040px, calc(100% - 40px));

    /* ── Transitions ── */
    --ease-out:     ease;
    --ease-in-out:  ease;
    --ease-spring:  ease;
    --ease-elastic: ease;
    --ease-bounce:  ease;
  }

  [data-theme='light'] {
    /* ── Palette claire (beige) ── */
    --bg-void:     #F3EDE2;
    --bg-deep:     #F3EDE2;
    --bg-surface:  #EBE3D4;
    --bg-elevated: #EBE3D4;
    --bg-card:     #F7F2E9;

    --silver-100:  #2A2622;
    --silver-200:  #5E574D;
    --silver-400:  #6E665A;
    --silver-600:  #8A8175;
    --silver-800:  #D6CCB8;

    --accent:      #7A1F2B;
    --accent2:     #7A1F2B;
    --accent-dim:  rgba(122,31,43,0.08);
    --accent2-dim: rgba(122,31,43,0.08);
    --accent-glow:  transparent;
    --accent2-glow: transparent;

    --text-primary:   #2A2622;
    --text-secondary: #5E574D;
    --text-muted:     #6E665A;

    --border:        #D6CCB8;
    --border-glow:   #D6CCB8;
    --border-violet: #D6CCB8;

    --nav-bg:    #F3EDE2;
    --mobile-bg: #F3EDE2;
  }

  html { scroll-behavior: smooth; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition-duration: 0.01ms !important; }
  }

  body {
    background: var(--bg-void);
    color: var(--text-primary);
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  ::selection { background: var(--accent); color: var(--bg-void); }

  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: var(--bg-void); }
  ::-webkit-scrollbar-thumb { background: var(--border); }

  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
  button { cursor: pointer; border: none; background: none; font-family: inherit; color: inherit; }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  /* ── Utilitaires ── */
  .container { width: var(--container); margin: 0 auto; }
  .section { padding: var(--section-py) 0; }
  section[id] { scroll-margin-top: 76px; }

  .section-head {
    border-bottom: 1px solid var(--border);
    padding-bottom: 14px;
    margin-bottom: 26px;
  }
  .section-head h2 {
    font-family: var(--font-display);
    font-size: clamp(24px, 3vw, 30px);
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.01em;
    color: var(--text-primary);
  }

  .link {
    color: var(--accent);
    font: inherit;
    background: none;
    border: none;
    padding: 0;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-thickness: 1px;
    cursor: pointer;
    transition: color 150ms ease;
  }
  .link:hover { color: var(--text-primary); }

  .btn-primary {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 48px; padding: 12px 26px;
    background: var(--accent);
    color: var(--bg-void);
    border: 1px solid var(--accent);
    border-radius: 4px;
    font-family: var(--font-body);
    font-size: 16px; font-weight: 600;
    text-decoration: none;
    transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
  }
  .btn-primary:hover {
    background: var(--text-primary);
    border-color: var(--text-primary);
    color: var(--bg-void);
  }

  /* ── Retour en haut ── */
  .back-top {
    position: fixed; bottom: 24px; right: 24px; z-index: 500;
    width: 44px; height: 44px;
    display: flex; align-items: center; justify-content: center;
    background: var(--bg-card);
    color: var(--text-secondary);
    border: 1px solid var(--border);
    border-radius: 4px;
    opacity: 0; visibility: hidden;
  }
  .back-top.visible { opacity: 1; visibility: visible; }
  .back-top:hover { color: var(--accent); border-color: var(--accent); }

  @media (max-width: 768px) {
    :root { --section-py: 48px; }
    .back-top { bottom: 16px; right: 16px; }
  }
`;

// ─── Inject CSS ───────────────────────────────────────────────────────────────
if (!document.getElementById("portfolio-global-css")) {
  const style = document.createElement("style");
  style.id = "portfolio-global-css";
  style.textContent = globalCSS;
  document.head.appendChild(style);
}

// ─── Back To Top ──────────────────────────────────────────────────────────────
function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="back-top visible"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={t("backToTop.ariaLabel")}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <LanguageProvider>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <BackToTop />
    </LanguageProvider>
  );
}
