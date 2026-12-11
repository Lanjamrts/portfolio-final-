import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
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
    /* ── Palette claire (défaut) ── */
    --bg:          #EEF4F1;
    --surface:     #FFFFFF;
    --text:        #08302F;
    --text-2:      #4B6B66;
    --accent:      #E4572E;   /* grands aplats */
    --accent-text: #B8401C;   /* boutons et petit texte */
    --accent-2:    #0F8A7A;
    --line:        #B9CFC7;
    --btn-fg:      #FFFFFF;

    /* ── Aliases (anciens noms conservés) ── */
    --bg-void:      var(--bg);
    --bg-deep:      var(--bg);
    --bg-surface:   var(--surface);
    --bg-elevated:  var(--surface);
    --bg-card:      var(--surface);
    --text-primary: var(--text);
    --text-secondary: var(--text-2);
    --text-muted:   var(--text-2);
    --border:       var(--line);
    --border-glow:  var(--line);
    --accent-dim:   rgba(184, 64, 28, 0.10);
    --accent2-dim:  rgba(15, 138, 122, 0.10);
    --nav-bg:       var(--bg);
    --mobile-bg:    var(--bg);

    /* ── Typographie ── */
    --font-display: 'Bricolage Grotesque Variable', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --font-body:    'Instrument Sans Variable', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --font-mono:    ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

    /* ── Espacement ── */
    --section-py: clamp(64px, 9vw, 112px);
    --container:  min(1160px, calc(100% - 48px));
    --radius:     20px;

    /* ── Transitions ── */
    --ease: ease;
  }

  [data-theme='dark'] {
    /* ── Palette sombre ── */
    --bg:          #08302F;
    --surface:     #0E403E;
    --text:        #ECF5EF;
    --text-2:      #9FC0B7;
    --accent:      #FFB224;
    --accent-text: #FFB224;
    --accent-2:    #FF6B4A;
    --line:        #2C625C;
    --btn-fg:      #08302F;

    --accent-dim:  rgba(255, 178, 36, 0.12);
    --accent2-dim: rgba(255, 107, 74, 0.12);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    font-size: 17px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  ::selection { background: var(--accent-text); color: var(--btn-fg); }

  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--line); border-radius: 999px; }

  a { color: inherit; text-decoration: none; }
  img { max-width: 100%; display: block; }
  button { cursor: pointer; border: none; background: none; font-family: inherit; color: inherit; }

  :focus-visible {
    outline: 2px solid var(--accent-text);
    outline-offset: 3px;
    border-radius: 4px;
  }

  /* ── Utilitaires ── */
  .container { width: var(--container); margin: 0 auto; }
  .section { padding: var(--section-py) 0; }
  section[id] { scroll-margin-top: 72px; }

  .section-head {
    border-bottom: 1px solid var(--line);
    padding-bottom: clamp(16px, 2vw, 26px);
    margin-bottom: clamp(28px, 4vw, 48px);
  }
  .section-head h2 {
    font-family: var(--font-display);
    font-size: clamp(34px, 5vw, 54px);
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -0.02em;
    color: var(--text);
  }
  .section-head__accent { color: var(--accent-text); }

  .link {
    color: var(--accent-text);
    font: inherit;
    background: none;
    border: none;
    padding: 0;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-thickness: 1px;
    cursor: pointer;
    transition: color 150ms var(--ease);
  }
  .link:hover { color: var(--accent-2); }

  /* ── Boutons pilule ── */
  .btn-primary {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 52px; padding: 14px 30px;
    background: var(--accent-text);
    color: var(--btn-fg);
    border: 1px solid var(--accent-text);
    border-radius: 999px;
    font-family: var(--font-body);
    font-size: 16px; font-weight: 600;
    text-decoration: none;
    transition: background-color 160ms var(--ease), border-color 160ms var(--ease),
                color 160ms var(--ease), transform 160ms var(--ease);
  }
  .btn-primary:hover {
    background: var(--accent);
    border-color: var(--accent);
    transform: translateY(-1px);
  }
  .btn-primary:active { transform: translateY(0); }

  .btn-outline {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 52px; padding: 14px 30px;
    background: transparent;
    color: var(--text);
    border: 1px solid var(--line);
    border-radius: 999px;
    font-family: var(--font-body);
    font-size: 16px; font-weight: 600;
    transition: border-color 160ms var(--ease), color 160ms var(--ease), transform 160ms var(--ease);
  }
  .btn-outline:hover {
    border-color: var(--accent-text);
    color: var(--accent-text);
    transform: translateY(-1px);
  }

  /* ── Pilule (qualités, filtres…) ── */
  .pill {
    display: inline-flex; align-items: center;
    padding: 8px 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 999px;
    font-size: 15px;
    color: var(--text-2);
  }

  /* ── Retour en haut ── */
  .back-top {
    position: fixed; bottom: 24px; right: 24px; z-index: 500;
    width: 48px; height: 48px;
    display: flex; align-items: center; justify-content: center;
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--line);
    border-radius: 999px;
    opacity: 0; visibility: hidden;
    transition: opacity 200ms var(--ease), border-color 160ms var(--ease), color 160ms var(--ease);
  }
  .back-top.visible { opacity: 1; visibility: visible; }
  .back-top:hover { color: var(--accent-text); border-color: var(--accent-text); }

  @media (max-width: 768px) {
    :root { --container: min(1160px, calc(100% - 32px)); }
    .back-top { bottom: 16px; right: 16px; }
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  /* ── Transition de thème : cercle depuis le bouton ── */
  :root { --vt-x: 50%; --vt-y: 50%; }

  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }
  ::view-transition-new(root) {
    animation: vt-reveal 550ms cubic-bezier(0.4, 0, 0.2, 1) both;
  }
  @keyframes vt-reveal {
    from { clip-path: circle(0% at var(--vt-x) var(--vt-y)); }
    to   { clip-path: circle(150% at var(--vt-x) var(--vt-y)); }
  }
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-new(root),
    ::view-transition-old(root) { animation: none !important; }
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

    const color = theme === "dark" ? "#08302F" : "#EEF4F1";
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", color);
  }, [theme]);

  const toggleTheme = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canTransition =
      typeof document.startViewTransition === "function" && !reduce;

    if (!canTransition) {
      setTheme(next);
      return;
    }

    const x = e && typeof e.clientX === "number" ? e.clientX : window.innerWidth - 48;
    const y = e && typeof e.clientY === "number" ? e.clientY : 40;

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        document.documentElement.style.setProperty("--vt-x", `${x}px`);
        document.documentElement.style.setProperty("--vt-y", `${y}px`);
      })
      .catch(() => {});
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
