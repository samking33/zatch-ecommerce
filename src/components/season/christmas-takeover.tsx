"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname } from "next/navigation";
import { isChristmasSeason } from "@/lib/season";

/**
 * Christmas takeover. Every time the home page opens, Santa flies across the screen, from the
 * bottom-right corner to the top-left. On a fresh load the page starts plain and everything behind
 * his sleigh turns into the Christmas theme; coming back to home from another page, the theme is
 * already on and he simply flies past. Other pages start themed, with no flight. The theme:
 * colours, a garland, baubles, snow, and on the home page a tree and presents.
 *
 * The reveal is the browser's View Transition: the themed page opens up as a wake behind the
 * sleigh, a soft-edged cone with Santa at its tip that fans out until it fills the screen. The real,
 * live page changes (nothing is faked with an overlay). Outside the wake the page is a still
 * picture until the transition ends, so any tap, scroll or key press ends it at once. Browsers
 * without it get the flight and a plain switch. With "reduce motion" or data saver on there is no
 * flight (and with reduce motion, no falling snow); the theme simply applies.
 *
 * The theme itself is CSS: `body[data-season="christmas"]` in globals.css. An inline script in
 * the layout sets it before paint on every page but home, so they never flash the plain theme.
 */
export function ChristmasTakeover() {
  const [themed, setThemed] = useState(false);
  // "reveal": the page is plain and Santa's wake turns it festive; "flyby": already festive, he just flies past.
  const [flight, setFlight] = useState<"reveal" | "flyby" | null>(null);
  const [calm, setCalm] = useState(false); // reduce motion
  const santa = useRef<HTMLDivElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);
  // The tree, presents and drift are pinned to the window only on the home page, and only from
  // 1024 px up: elsewhere, and on smaller screens, the bottom of the window holds working controls
  // (the product page's buy bar, the live chat box). Phones and tablets get them on the home hero.
  const home = usePathname() === "/";

  useEffect(() => {
    if (!isChristmasSeason()) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCalm(reduce);
    // Santa is a 2 MB animation: skip the flight for visitors saving data.
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!home || reduce || saveData) { applyTheme(); setThemed(true); return; }
    const already = document.body.dataset.season === "christmas";
    if (already) setThemed(true);
    // Let the page settle first, so the change is seen, and have Santa's picture ready before he
    // takes off. If it can't load, skip the flight and just switch.
    let cancelled = false;
    const img = new Image();
    img.src = SANTA_SRC;
    const settled = new Promise((r) => setTimeout(r, 900));
    Promise.all([img.decode(), settled]).then(
      () => { if (!cancelled) setFlight(already ? "flyby" : "reveal"); },
      () => { if (!cancelled) { applyTheme(); setThemed(true); } },
    );
    return () => { cancelled = true; };
  }, [home]);

  useEffect(() => {
    if (!flight) return;
    const el = santa.current, canvas = dust.current;
    if (!el || !canvas) return;
    const html = document.documentElement;
    const vw = window.innerWidth, vh = window.innerHeight;
    const W = Math.max(300, Math.min(680, vw * 0.46));
    const H = W * SANTA_RATIO;
    el.style.width = `${W}px`;
    // Santa flies from the bottom-right corner to the top-left one. (x0, y0) to (x1, y1) is the
    // path of the sleigh's centre; (dx, dy) is the unit direction and (nx, ny) is across it.
    const x0 = vw + W / 2 + 20, y0 = vh + H / 2 + 20, x1 = -W, y1 = -H;
    const L = Math.hypot(x1 - x0, y1 - y0);
    const dx = (x1 - x0) / L, dy = (y1 - y0) / L, nx = -dy, ny = dx;
    const D = Math.max(4000, Math.min(6000, L * 2.6));
    const tail = W * 0.3; // the wake starts at the sleigh, this far behind the centre of the art
    // The art faces left; tilt it up along the path, but never past 38° (phones are tall).
    const climb = Math.min(38, (Math.atan2(vh, vw) * 180) / Math.PI);
    const diag = Math.hypot(vw, vh);
    /** Where the sleigh's centre is at progress t: along the path, bobbing across it. */
    const centreAt = (t: number) => {
      const sway = Math.sin(t * Math.PI * 3) * Math.min(vw, vh) * 0.035;
      return { x: x0 + (x1 - x0) * t + nx * sway, y: y0 + (y1 - y0) * t + ny * sway };
    };
    /** The wake at progress t: its tip, and how far (degrees) each rim opens from straight back. */
    const wakeAt = (t: number) => {
      const c = centreAt(t);
      return { x: c.x - dx * tail, y: c.y - dy * tail, half: 10 + 80 * t * t };
    };
    // CSS conic angles run clockwise from straight up; this one points back along the path.
    const back = (Math.atan2(-dx, dy) * 180) / Math.PI;
    const wakeStyle = (t: number) => {
      const w = wakeAt(t);
      return { "--xw-back": `${back.toFixed(2)}deg`, "--xw-x": `${w.x.toFixed(1)}px`, "--xw-y": `${w.y.toFixed(1)}px`, "--xw-half": `${w.half.toFixed(2)}deg` };
    };

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = vw * dpr; canvas.height = vh * dpr;
    const ctx = canvas.getContext("2d");
    ctx?.scale(dpr, dpr);
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; c: string };
    const sparks: Spark[] = [];
    const COLORS = ["#FFFFFF", "#FFD166", "#FFAA00", "#FF4FA3", "#BFE9FF"];
    const spark = (x: number, y: number, vx: number): void => {
      const max = 26 + Math.random() * 30;
      sparks.push({ x, y, vx: vx + (Math.random() - 0.5) * 1.6, vy: (Math.random() - 0.6) * 1.8, life: max, max, r: 1.5 + Math.random() * 3.5, c: COLORS[(Math.random() * COLORS.length) | 0] });
    };

    let raf = 0, stopped = false;
    let wipe: Animation | undefined;
    let unlisten = () => {};
    const finish = () => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(raf);
      unlisten();
      wipe?.cancel(); // it holds its last frame; a later view transition must not inherit the mask
      html.classList.remove("xmas-sweeping");
      setFlight(null);
    };

    /** Draws one frame at progress t (0 to 1): the sleigh, and the dust it leaves along the wake. */
    const frame = (t: number) => {
      const { x: cx, y: cy } = centreAt(t);
      const tilt = climb - Math.cos(t * Math.PI * 3) * 5;
      el.style.transform = `translate3d(${cx - W / 2}px, ${cy - H / 2}px, 0) rotate(${tilt}deg)`;
      if (!ctx) return;
      // dust streams off the back of the sleigh, and glitters along both rims of the wake
      const w = wakeAt(t);
      for (let i = 0; i < 4; i++) spark(w.x + (Math.random() - 0.5) * 30, w.y + (Math.random() - 0.5) * 30, -dx * 1.5);
      for (const side of [-1, 1]) {
        const a = ((back + side * w.half) * Math.PI) / 180, rx = Math.sin(a), ry = -Math.cos(a);
        for (let i = 0; i < 3; i++) { const r = Math.random() * diag * 0.7; spark(w.x + rx * r, w.y + ry * r, rx * 0.6); }
      }
      ctx.clearRect(0, 0, vw, vh);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.04; s.life--;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = s.life / s.max;
        ctx.fillStyle = s.c;
        // four-point sparkle
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - s.r * 1.8); ctx.quadraticCurveTo(s.x, s.y, s.x + s.r * 1.8, s.y);
        ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + s.r * 1.8); ctx.quadraticCurveTo(s.x, s.y, s.x - s.r * 1.8, s.y);
        ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - s.r * 1.8);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const themeNow = () => flushSync(() => { applyTheme(); setThemed(true); });

    if (flight === "reveal" && typeof document.startViewTransition === "function") {
      html.classList.add("xmas-sweeping");
      const vt = document.startViewTransition(themeNow);
      // The page outside the wake is a snapshot; the moment someone reaches for it, finish so they
      // act on the live page (the theme snaps in and Santa leaves).
      const skip = () => vt.skipTransition();
      const EVENTS = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
      EVENTS.forEach((e) => window.addEventListener(e, skip, { capture: true, passive: true }));
      unlisten = () => EVENTS.forEach((e) => window.removeEventListener(e, skip, { capture: true }));
      vt.ready.then(() => {
        // Reveal the themed page as a wake behind the sleigh. The mask (globals.css) is drawn from
        // --xw-*; sampling the path keeps the tip on the bobbing sleigh and the widening smooth.
        wipe = html.animate(
          Array.from({ length: 61 }, (_, i) => ({ ...wakeStyle(i / 60), clipPath: "none" })),
          { duration: D, easing: "linear", fill: "both", pseudoElement: "::view-transition-new(root)" },
        );
        const tick = () => {
          const t = Math.min(1, Number(wipe?.currentTime ?? 0) / D);
          frame(t);
          if (t < 1 && !stopped) raf = requestAnimationFrame(tick);
        };
        tick();
      }).catch(finish); // skipped (e.g. tab hidden): the theme is already applied
      vt.finished.finally(finish);
    } else {
      const start = performance.now();
      let switched = false;
      const tick = () => {
        const t = Math.min(1, (performance.now() - start) / D);
        frame(t);
        if (!switched && t >= 0.5) { switched = true; applyTheme(); setThemed(true); }
        if (t < 1) raf = requestAnimationFrame(tick); else finish();
      };
      tick();
    }
    return finish;
  }, [flight]);

  return (
    <>
      {themed && (
        <div aria-hidden>
          <div className="xmas-garland pointer-events-none fixed inset-x-0 top-0 z-[55] h-[30px] sm:h-[44px]" />
          <BaubleColumn side="left" />
          <BaubleColumn side="right" />
          {!calm && <Snow />}
          {home && (
            <>
              <div className="xmas-drift pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden h-[34px] lg:block" />
              <img src="/christmas/presents.webp" alt="" width={292} height={340} loading="lazy" className="pointer-events-none fixed bottom-1 left-2 z-40 hidden w-[140px] drop-shadow-[0_6px_10px_rgba(15,42,34,0.25)] lg:block" />
              <div className="pointer-events-none fixed bottom-0 right-1 z-40 hidden w-[250px] lg:block">
                <img src="/christmas/tree.webp" alt="" width={560} height={580} loading="lazy" className="block h-auto w-full drop-shadow-[0_6px_10px_rgba(15,42,34,0.25)]" />
                {TREE_GLOWS.map(([x, y, c], i) => (
                  <span key={i} className="xmas-glow xmas-twinkle" style={{ left: `${x}%`, top: `${y}%`, color: c, animationDelay: `${(i * 0.43) % 2.2}s` }} />
                ))}
              </div>
            </>
          )}
        </div>
      )}
      {flight && (
        <div aria-hidden className="xmas-fly pointer-events-none fixed inset-0 z-[95] overflow-hidden">
          <canvas ref={dust} className="absolute inset-0 h-full w-full" />
          <div ref={santa} className="absolute left-0 top-0 will-change-transform" style={{ transform: "translate3d(-100vw, 0, 0)" }}>
            <img src={SANTA_SRC} alt="" width={920} height={435} className="block h-auto w-full" />
          </div>
        </div>
      )}
    </>
  );
}

// Santa, his sleigh and four galloping reindeer: a 28-frame loop rendered in Blender
// (zatchnew/zatch-christmas/santa.blend, santa_anim.py) as an animated WebP, its soft shadow baked
// in (a CSS shadow would be redrawn on every frame). The team faces left, the way it flies.
// Models are credited on the About page.
const SANTA_SRC = "/christmas/santa.webp";
const SANTA_RATIO = 435 / 920;
// Fairy lights glowing on the tree's light string, and its star: [left %, top %, colour].
const TREE_GLOWS: [number, number, string][] = [
  [50, 12, "#FFC83D"], [42.5, 28, "#FFE7A3"], [57, 42.5, "#FFE7A3"], [41, 55.5, "#FFE7A3"], [53.5, 53, "#FFC83D"], [64, 63, "#FFE7A3"],
];

// The baubles at each side of the screen: [where the ribbon's top is in the 60 px column, seconds per swing].
const BAUBLES: [number, number][] = [[40.5, 3.4], [20, 4.2], [35.5, 3.8]];

/** Three glass baubles at one side of the screen, each swinging from the top of its ribbon at its own pace.
 *  The ribbons cross the navbar's edge; the baubles hang in the margin below it, the gold one outermost
 *  so it stays clear of the category links. One image per bauble, all framed alike (corner_baubles.py). */
function BaubleColumn({ side }: { side: "left" | "right" }) {
  return (
    <div className={`pointer-events-none fixed top-0 z-[55] hidden h-[240px] w-[60px] sm:block ${side === "left" ? "-left-4 -scale-x-100" : "-right-4"}`}>
      {BAUBLES.map(([x, seconds], i) => (
        <img
          key={i} src={`/christmas/bauble-${i}.webp`} alt="" width={180} height={720}
          className="xmas-swing absolute inset-0 h-full w-full"
          style={{ transformOrigin: `${x}px 0`, animationDuration: `${seconds}s`, animationDelay: `${-i * 1.3}s` }}
        />
      ))}
    </div>
  );
}

function applyTheme() {
  document.body.dataset.season = "christmas";
}

/** Falling snow on a canvas. Stops while the tab is hidden. */
function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0, h = 0, raf = 0;
    type Flake = { x: number; y: number; r: number; v: number; sway: number; phase: number };
    let flakes: Flake[] = [];
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = window.innerWidth;
      h = window.innerHeight;
      canvas.width = width * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Phones resize as the address bar shows and hides while scrolling; keep the flakes unless the width changed.
      if (width === w) return;
      w = width;
      // ponytail: flake count scales with width and is capped; tune here if it feels heavy.
      const n = Math.min(110, Math.round(w / 11));
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.6,
        v: 0.35 + Math.random() * 0.9, sway: 0.3 + Math.random() * 0.8, phase: Math.random() * 6.28,
      }));
    };
    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v; f.x += Math.sin(now / 1400 + f.phase) * f.sway * 0.4;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
        // a faint blue edge keeps flakes visible over white cards
        ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill();
        ctx.strokeStyle = "rgba(120,155,200,0.35)"; ctx.lineWidth = 0.8; ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };
    const onVisible = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };
    size(); onVisible();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", onVisible);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", size); document.removeEventListener("visibilitychange", onVisible); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[45] h-full w-full" />;
}
