import { useEffect, useState } from "react";

const css = `
  /* ── Plateau Fanorona ── */
  .fb { display: block; width: 100%; height: auto; }

  .fb__grid { opacity: 0; animation: fb-line 500ms ease 80ms forwards; }
  .fb__grid line { stroke: var(--line); stroke-width: 1.5; stroke-linecap: round; }

  .fb-p {
    animation: fb-place 400ms cubic-bezier(0.2, 0.8, 0.3, 1.25) var(--delay, 0ms) both;
    transform-box: fill-box;
    transform-origin: center;
  }
  .fb-p__move { animation: fb-move 500ms cubic-bezier(0.4, 0, 0.2, 1) 1750ms both; }
  .fb-p__cap {
    animation: fb-cap 450ms ease 2200ms both;
    transform-box: fill-box;
    transform-origin: center;
  }

  .fb-p__stone--a { fill: var(--accent-text); }
  .fb-p__stone--b { fill: var(--bg); stroke: var(--line); stroke-width: 1.5; }

  @keyframes fb-line { to { opacity: 1; } }
  @keyframes fb-place {
    from { opacity: 0; transform: scale(0.2); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes fb-move {
    from { transform: translateX(0); }
    to   { transform: translateX(40px); }
  }
  @keyframes fb-cap {
    from { opacity: 1; transform: scale(1); }
    to   { opacity: 0; transform: scale(0.2); }
  }

  .fb--reduce .fb__grid { opacity: 1; animation: none; }
  .fb--reduce .fb-p { animation: none; opacity: 1; transform: none; }
  .fb--reduce .fb-p__move { animation: none; transform: translateX(40px); }
  .fb--reduce .fb-p__cap { animation: none; opacity: 0; }
`;

const COLS = 9;
const ROWS = 5;
const DX = 40;
const DY = 40;
const W = (COLS - 1) * DX; // 320
const H = (ROWS - 1) * DY; // 160

// Positionnement des pions (une seule partie jouée)
const STONES_A = [
  [0, 0], [1, 0], [2, 0], [3, 0], [4, 0],
  [2, 1], [6, 3], [7, 3],
];
const STONES_B = [
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
  [5, 2], [6, 2], [4, 1],
];
const MOVER = "2-1";       // pion accent qui avance
const CAPTURED = "4-1";    // pion capturé

const lines = [];
for (let r = 0; r < ROWS; r++) lines.push([0, r * DY, W, r * DY]);
for (let c = 0; c < COLS; c++) lines.push([c * DX, 0, c * DX, H]);
for (let c = 0; c < COLS - 1; c++) {
  for (let r = 0; r < ROWS - 1; r++) {
    if ((c + r) % 2 === 0) lines.push([c * DX, r * DY, (c + 1) * DX, (r + 1) * DY]);
    else lines.push([(c + 1) * DX, r * DY, c * DX, (r + 1) * DY]);
  }
}

const stones = [
  ...STONES_A.map(([c, r]) => ({ c, r, side: "a" })),
  ...STONES_B.map(([c, r]) => ({ c, r, side: "b" })),
].sort((p, q) => p.r - q.r || p.c - q.c);

export default function FanoronaBoard({ className = "" }) {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    if (!document.getElementById("fanorona-board-css")) {
      const s = document.createElement("style");
      s.id = "fanorona-board-css";
      s.textContent = css;
      document.head.appendChild(s);
    }
    const mq =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    if (mq) {
      setReduce(mq.matches);
      const onChange = (e) => setReduce(e.matches);
      mq.addEventListener?.("change", onChange);
      return () => mq.removeEventListener?.("change", onChange);
    }
  }, []);

  return (
    <svg
      className={`fb${reduce ? " fb--reduce" : ""} ${className}`.trim()}
      viewBox={`-16 -16 ${W + 32} ${H + 32}`}
      aria-hidden="true"
      focusable="false"
    >
      <g className="fb__grid" fill="none">
        {lines.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      {stones.map(({ c, r, side }, i) => {
        const key = `${c}-${r}`;
        const stone = (
          <circle
            className={`fb-p__stone fb-p__stone--${side}`}
            cx={c * DX}
            cy={r * DY}
            r={11}
          />
        );
        const withCap =
          key === CAPTURED ? <g className="fb-p__cap">{stone}</g> : stone;
        const placed = (
          <g className="fb-p" style={{ "--delay": `${250 + i * 55}ms` }}>
            {withCap}
          </g>
        );
        return key === MOVER ? (
          <g key={key} className="fb-p__move">{placed}</g>
        ) : (
          <g key={key}>{placed}</g>
        );
      })}
    </svg>
  );
}
