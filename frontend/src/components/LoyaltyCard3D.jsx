import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../LoyaltyCard3D.css";

const REST = { rx: 8, ry: -18 }; // the card's "home" pose in the hero
const clamp = (n, a, b) => Math.min(Math.max(n, a), b);
const fmt = (n) => n.toLocaleString("en-US");

// deterministic hash + PRNG: the same member always gets the same ID, QR and barcode
const hashOf = (str) => {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
};
const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const N = 21;
const FINDERS = [
  [0, 0],
  [N - 7, 0],
  [0, N - 7],
];
const nearFinder = (x, y) =>
  FINDERS.some(
    ([fx, fy]) => x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7,
  );

function buildCells(seed) {
  const r = rng(seed);
  const cells = [];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++)
      if (!nearFinder(x, y) && r() > 0.5) cells.push([x, y]);
  return cells;
}
function buildBars(seed) {
  const r = rng(seed ^ 0x9e3779b9);
  let x = 0;
  const out = [];
  for (let i = 0; i < 46; i++) {
    const w = 1 + Math.floor(r() * 3);
    if (i % 2 === 0) out.push([x, w]);
    x += w;
  }
  return { bars: out, total: x };
}

/* Hold and drag to rotate. Let go and a spring brings it back to its rest pose.
   A tap (no drag) calls onTap(state). */
function useSpin(stage, card, mode, onTap) {
  const [S] = useState(() => ({
    ry: REST.ry,
    rx: REST.rx,
    vy: 0,
    vx: 0,
    hx: 0,
    hy: 0,
    thx: 0,
    thy: 0,
    rest: mode === "open" ? { ry: 0, rx: 0 } : { ...REST },
    drag: false,
    moved: 0,
    lx: 0,
    ly: 0,
    t: 0,
    raf: 0,
    kick: null,
  }));
  const tap = useRef(onTap);
  useEffect(() => {
    tap.current = onTap;
  });

  useEffect(() => {
    const el = stage.current;
    const c = card.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const K = 0.075; // spring stiffness
    const D = 0.8; // damping

    const draw = () => {
      const ry = S.ry + S.hy;
      c.style.transform = `rotateX(${S.rx + S.hx}deg) rotateY(${ry}deg)`;
      c.style.setProperty(
        "--gl",
        ((((ry % 360) + 360) % 360) / 360) * 140 - 20 + "%",
      );
    };
    const tick = () => {
      S.raf = 0;
      if (!S.drag) {
        if (reduce) {
          S.ry = S.rest.ry;
          S.rx = S.rest.rx;
          S.vy = S.vx = 0;
        } else {
          S.vy = (S.vy + (S.rest.ry - S.ry) * K) * D;
          S.vx = (S.vx + (S.rest.rx - S.rx) * K) * D;
          S.ry += S.vy;
          S.rx += S.vx;
          if (
            Math.abs(S.vy) < 0.01 &&
            Math.abs(S.vx) < 0.01 &&
            Math.abs(S.rest.ry - S.ry) < 0.05 &&
            Math.abs(S.rest.rx - S.rx) < 0.05
          ) {
            S.ry = S.rest.ry;
            S.rx = S.rest.rx;
            S.vy = S.vx = 0;
          }
        }
      }
      S.hx += (S.thx - S.hx) * 0.12;
      S.hy += (S.thy - S.hy) * 0.12;
      draw();
      const settled =
        !S.drag &&
        S.vy === 0 &&
        S.vx === 0 &&
        S.ry === S.rest.ry &&
        S.rx === S.rest.rx &&
        Math.abs(S.thx - S.hx) < 0.05 &&
        Math.abs(S.thy - S.hy) < 0.05;
      if (!settled) S.raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!S.raf) S.raf = requestAnimationFrame(tick);
    };
    S.kick = kick;

    const down = (e) => {
      S.drag = true;
      S.moved = 0;
      S.lx = e.clientX;
      S.ly = e.clientY;
      S.vy = S.vx = 0;
      el.setPointerCapture(e.pointerId);
      el.classList.add("grab");
      kick();
    };
    const move = (e) => {
      if (S.drag) {
        const dx = e.clientX - S.lx;
        const dy = e.clientY - S.ly;
        S.lx = e.clientX;
        S.ly = e.clientY;
        S.moved += Math.abs(dx) + Math.abs(dy);
        S.ry += dx * 0.6;
        S.rx = clamp(S.rx - dy * 0.6, -60, 60);
        S.vy = dx * 0.6;
        S.vx = -dy * 0.6;
        S.t = performance.now();
        S.thx = S.thy = 0;
      } else if (e.pointerType === "mouse") {
        const r = el.getBoundingClientRect();
        S.thy = ((e.clientX - r.left) / r.width - 0.5) * 10;
        S.thx = -((e.clientY - r.top) / r.height - 0.5) * 10;
      }
      kick();
    };
    const up = () => {
      if (!S.drag) return;
      S.drag = false;
      el.classList.remove("grab");
      if (S.moved < 6) {
        S.vy = S.vx = 0;
        tap.current(S); // a click, not a drag
      } else if (performance.now() - S.t > 80) {
        S.vy = S.vx = 0; // held still before letting go: no fling
      }
      kick();
    };
    const leave = () => {
      S.thx = S.thy = 0;
      kick();
    };
    const key = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        tap.current(S);
        kick();
      }
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("keydown", key);
    draw();
    return () => {
      cancelAnimationFrame(S.raf);
      S.raf = 0;
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("keydown", key);
    };
  }, [S, stage, card]);

  return S;
}

function Card({ d, mode, onTap, closing }) {
  const stage = useRef(null);
  const card = useRef(null);
  const S = useSpin(stage, card, mode, onTap);

  // when the opened card is dismissed, settle back into the hero pose
  useEffect(() => {
    if (!closing) return;
    S.rest.ry = Math.round(S.ry / 360) * 360 + REST.ry;
    S.rest.rx = REST.rx;
    if (S.kick) S.kick();
  }, [closing, S]);

  useEffect(() => {
    if (mode === "open") stage.current.focus({ preventScroll: true });
  }, [mode]);

  return (
    <div
      ref={stage}
      className={`l3d-stage ${mode}`}
      tabIndex={0}
      role="button"
      aria-label={
        mode === "open"
          ? "Loyalty card. Click to flip."
          : "Loyalty card. Click to open."
      }
    >
      <i className="l3d-sh" />
      <div className="l3d-float">
        <div ref={card} className="l3d-card">
          {Array.from({ length: 9 }, (_, i) => (
            <i
              key={i}
              className="l3d-slice"
              style={{ "--z": (i - 4) * 0.075 + "em" }}
            />
          ))}

          {/* FRONT: dark card, balance and member */}
          <div className="l3d-face l3d-front">
            <svg className="l3d-rings" viewBox="0 0 200 200" aria-hidden="true">
              <g fill="none" stroke="#d4ff00">
                <circle cx="100" cy="100" r="96" strokeOpacity=".18" />
                <circle cx="100" cy="100" r="72" strokeOpacity=".15" />
                <circle cx="100" cy="100" r="48" strokeOpacity=".12" />
                <circle cx="100" cy="100" r="24" strokeOpacity=".1" />
              </g>
            </svg>
            <div className="l3d-top">
              <span className="l3d-logo">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="8.5" />
                  <circle cx="12" cy="12" r="2.6" fill="currentColor" />
                </svg>
                <b>PHANTOM</b>
                <i>LOYALTY</i>
              </span>
              <svg className="l3d-nfc" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 7c2.5 3 2.5 7 0 10M12 5c3.7 4.2 3.7 9.8 0 14M16 3c5 5.5 5 12.5 0 18" />
              </svg>
            </div>
            <div className="l3d-bal">
              <small>BALANCE</small>
              <div>
                {fmt(d.points)}
                <span>PTS</span>
              </div>
            </div>
            <div className="l3d-foot">
              <div>
                <small>MEMBER</small>
                <b>{d.name}</b>
              </div>
              <div>
                <small>PROGRAMME</small>
                <b>{d.business}</b>
              </div>
            </div>
          </div>

          {/* BACK: a different design, not a mirror: lime, scan code and perks */}
          <div className="l3d-face l3d-back">
            <div className="l3d-band">
              <span>
                PHANTOM ✦ LOYALTY ✦ PHANTOM ✦ LOYALTY ✦ PHANTOM ✦ LOYALTY ✦
              </span>
            </div>
            <div className="l3d-info">
              <small>MEMBER ID</small>
              <b>{d.id}</b>
              <ul>
                <li>1 point for every Rs. 100 you spend</li>
                <li>Redeem for coffee, discounts and lunch</li>
                <li>Balances stay separate for each business</li>
              </ul>
            </div>
            <div className="l3d-scan">
              <svg
                viewBox={`0 0 ${N} ${N}`}
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <rect width={N} height={N} fill="#fff" />
                {d.cells.map(([x, y]) => (
                  <rect
                    key={x + "-" + y}
                    x={x}
                    y={y}
                    width="1"
                    height="1"
                    fill="#06130b"
                  />
                ))}
                {FINDERS.map(([x, y]) => (
                  <g key={x + "," + y}>
                    <rect x={x} y={y} width="7" height="7" fill="#06130b" />
                    <rect
                      x={x + 1}
                      y={y + 1}
                      width="5"
                      height="5"
                      fill="#fff"
                    />
                    <rect
                      x={x + 2}
                      y={y + 2}
                      width="3"
                      height="3"
                      fill="#06130b"
                    />
                  </g>
                ))}
              </svg>
              <small>SCAN AT COUNTER</small>
            </div>
            <svg
              className="l3d-bars"
              viewBox={`0 0 ${d.total} 10`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {d.bars.map(([x, w]) => (
                <rect
                  key={x}
                  x={x}
                  y="0"
                  width={w}
                  height="10"
                  fill="#06130b"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Overlay({ d, getRect, closing, onClose, onDone }) {
  const [ready, setReady] = useState(false);
  const shown = ready && !closing;

  // fly in from the hero position on the next frames
  useEffect(() => {
    let b;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, []);

  // after flying back, tell the parent we're done
  useEffect(() => {
    if (!closing) return;
    const id = setTimeout(onDone, 560);
    return () => clearTimeout(id);
  }, [closing, onDone]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const w = Math.min(560, innerWidth * 0.88, innerHeight * 0.78 * 1.6);
  const r = getRect();
  const from = `translate(${r.left + r.width / 2 - innerWidth / 2}px,${
    r.top + r.height / 2 - innerHeight / 2
  }px) scale(${r.width / w})`;

  return createPortal(
    <div className="l3d-ov">
      <div className={`l3d-bd ${shown ? "on" : ""}`} onClick={onClose} />
      <div className="l3d-fly" style={{ transform: shown ? "none" : from }}>
        <Card
          d={d}
          mode="open"
          closing={closing}
          onTap={(S) => {
            S.rest.ry += 180; // flip to the other side
          }}
        />
        <p className={`l3d-cap ${shown ? "on" : ""}`}>
          Click the card to flip it · click outside to close
        </p>
      </div>
    </div>,
    document.body,
  );
}

export default function LoyaltyCard3D({
  name = "Guest Member",
  business = "Phantom Loyalty",
  points = 0,
  memberId,
}) {
  const [phase, setPhase] = useState("closed"); // closed | open | closing
  const host = useRef(null);

  const seed = hashOf(name + business);
  const cells = useMemo(() => buildCells(seed), [seed]);
  const barData = useMemo(() => buildBars(seed), [seed]);
  const id =
    memberId ||
    `PL ${String(seed % 10000).padStart(4, "0")} ${String((seed >>> 8) % 10000).padStart(4, "0")} ${String(
      (seed >>> 16) % 10000,
    ).padStart(4, "0")}`;
  const d = {
    name,
    business,
    points,
    id,
    cells,
    bars: barData.bars,
    total: barData.total,
  };

  const getRect = useCallback(() => host.current.getBoundingClientRect(), []);
  const onClose = useCallback(
    () => setPhase((p) => (p === "open" ? "closing" : p)),
    [],
  );
  const onDone = useCallback(() => setPhase("closed"), []);

  return (
    <div className={`l3d ${phase !== "closed" ? "away" : ""}`}>
      <div ref={host}>
        <Card d={d} mode="inline" onTap={() => setPhase("open")} />
      </div>
      {phase !== "closed" && (
        <Overlay
          d={d}
          getRect={getRect}
          closing={phase === "closing"}
          onClose={onClose}
          onDone={onDone}
        />
      )}
    </div>
  );
}
