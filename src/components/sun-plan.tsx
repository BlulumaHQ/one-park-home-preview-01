// "Sun study": the site plan of One Park seen from above. The three towers are the three crescents of the
// client's own logo (traced 1:1 from src/lib/logo-paths.ts), set around the private park. The cursor is the
// sun: shadows of the towers and the park trees swing across the lawn, the clock follows the sun.
// mode "dusk" (footer) = the same plan after sunset; windows light up near the cursor.
import { useEffect, useRef, useState } from "react";
import { MARK } from "@/lib/logo-paths";

type Props = {
  mode?: "day" | "dusk";
  /** plan centre as a fraction of the canvas (x, y) and plan diameter as a fraction of min(w, h) */
  at?: [number, number];
  size?: number;
  /** mobile overrides */
  atSm?: [number, number];
  sizeSm?: number;
  showClock?: boolean;
  className?: string;
};

const C = { cx: 23.2, cy: 23 }; // centre of the mark in logo units
const day = { ground: "#E4E1D6", lot: "rgba(36,56,44,.16)", lawn: "#C9D3B1", lawn2: "#BCC8A2", path: "#E9E5D8", tree: "#7F9A6A", treeHi: "#93AD7B", roof: "#F8F6F0", terrace: ["#E9E6DC", "#DCD8CB", "#CFCABA"], edge: "#24382C", shadow: "#24382C", sun: "#D49A2E" };
const dusk = { ground: "#1D2C23", lot: "rgba(236,234,226,.10)", lawn: "#24382C", lawn2: "#203229", path: "#2B4033", tree: "#1A2A20", treeHi: "#2F4636", roof: "#33493B", terrace: ["#2D4235", "#283C30", "#23362B"], edge: "#0F1913", shadow: "#000000", sun: "#D49A2E" };

/** seeded random, so the trees never move between renders */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function SunPlan({ mode = "day", at = [0.72, 0.5], size = 0.86, atSm, sizeSm, showClock = false, className = "" }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [clock, setClock] = useState("1:30 pm");

  useEffect(() => {
    const el = wrap.current, c = cv.current;
    if (!el || !c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const P = mode === "dusk" ? dusk : day;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const crescents = MARK.map((d) => new Path2D(d));
    const sh = document.createElement("canvas");
    const sctx = sh.getContext("2d")!;

    // trees: inside the park (r < 11) and on the outer lawn ring (r 25–30), never on a tower
    const R = rng(mode === "dusk" ? 11 : 7);
    const trees: { x: number; y: number; r: number }[] = [];
    const probe = document.createElement("canvas").getContext("2d")!;
    for (let k = 0; trees.length < 46 && k < 900; k++) {
      const inner = trees.length < 16;
      const a = R() * Math.PI * 2, rr = inner ? 4.5 + R() * 6.2 : 25.5 + R() * 5;
      const x = C.cx + Math.cos(a) * rr, y = C.cy + Math.sin(a) * rr;
      if (crescents.some((p) => probe.isPointInPath(p, x, y))) continue;
      if (trees.some((t) => Math.hypot(t.x - x, t.y - y) < 2.4)) continue;
      trees.push({ x, y, r: 0.9 + R() * 0.8 });
    }
    // windows for the dusk plan: grid points inside each crescent
    const windows: { x: number; y: number; on: number; base: number }[] = [];
    if (mode === "dusk") {
      for (let y = 0; y < 46; y += 1.55) for (let x = 0; x < 47; x += 1.55) {
        if (crescents.some((p) => probe.isPointInPath(p, x, y))) windows.push({ x, y, on: 0, base: R() < 0.32 ? 0.9 : 0 });
      }
    }

    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, last = 0;
    let theta = 0.62 * Math.PI, elev = 0.5; // sun azimuth (0 = east/right, π/2 = south/down) and height
    let tTheta = theta, tElev = elev, pointer = false, px = -9999, py = -9999;
    let sunX = 0, sunY = 0;

    const layout = () => {
      const sm = w < 768;
      const a = sm && atSm ? atSm : at, s = sm && sizeSm ? sizeSm : size;
      const scale = (Math.min(w, h) * s) / 62; // 62 logo units = towers + outer lawn
      return { cx: w * a[0], cy: h * a[1], scale };
    };

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      c.width = sh.width = Math.round(w * dpr); c.height = sh.height = Math.round(h * dpr);
      c.style.width = `${w}px`; c.style.height = `${h}px`;
      draw(performance.now());
    };

    const fmt = (th: number) => {
      const hrs = 6 + (th / Math.PI) * 12; // 6 am east → noon south → 6 pm west
      let H = Math.floor(hrs), M = Math.round(((hrs - H) * 60) / 10) * 10;
      if (M === 60) { H += 1; M = 0; }
      const ap = H >= 12 ? "pm" : "am", h12 = ((H + 11) % 12) + 1;
      return `${h12}:${String(M).padStart(2, "0")} ${ap}`;
    };

    function draw(now: number) {
      const L = layout();
      const S = L.scale;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.fillStyle = P.ground;
      ctx!.fillRect(0, 0, w, h);

      // lot lines + north arrow: a drawing, not a map
      ctx!.save();
      ctx!.translate(L.cx, L.cy);
      ctx!.strokeStyle = P.lot; ctx!.lineWidth = 1;
      ctx!.setLineDash([6, 6]);
      ctx!.beginPath(); ctx!.arc(0, 0, 34 * S, 0, Math.PI * 2); ctx!.stroke();
      ctx!.setLineDash([]);
      for (const r of [40, 46]) { ctx!.beginPath(); ctx!.arc(0, 0, r * S, 0, Math.PI * 2); ctx!.stroke(); }
      ctx!.beginPath(); ctx!.moveTo(-60 * S, -38 * S); ctx!.lineTo(60 * S, -38 * S); ctx!.moveTo(-60 * S, 38 * S); ctx!.lineTo(60 * S, 38 * S); ctx!.stroke();
      ctx!.restore();

      // into logo units
      ctx!.save();
      ctx!.translate(L.cx - C.cx * S, L.cy - C.cy * S);
      ctx!.scale(S, S);
      // lawns
      ctx!.fillStyle = P.lawn;
      ctx!.beginPath(); ctx!.arc(C.cx, C.cy, 31.5, 0, Math.PI * 2); ctx!.fill();
      ctx!.fillStyle = P.lawn2;
      ctx!.beginPath(); ctx!.arc(C.cx, C.cy, 12.2, 0, Math.PI * 2); ctx!.fill();
      ctx!.strokeStyle = P.path; ctx!.lineWidth = 0.9;
      ctx!.beginPath(); ctx!.arc(C.cx, C.cy, 8.4, 0, Math.PI * 2); ctx!.stroke();
      ctx!.beginPath(); ctx!.arc(C.cx, C.cy, 2.2, 0, Math.PI * 2); ctx!.stroke();
      for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (k * Math.PI * 2) / 3 + 0.5; ctx!.beginPath(); ctx!.moveTo(C.cx + Math.cos(a) * 2.2, C.cy + Math.sin(a) * 2.2); ctx!.lineTo(C.cx + Math.cos(a) * 12, C.cy + Math.sin(a) * 12); ctx!.stroke(); }
      ctx!.beginPath(); ctx!.arc(C.cx, C.cy, 27.6, 0, Math.PI * 2); ctx!.stroke();
      ctx!.restore();

      // shadows (offscreen, one opaque pass, then laid down at low alpha)
      const len = mode === "dusk" ? 2.2 : 2 + (1 - elev) * 15; // logo units
      const vx = -Math.cos(theta) * len, vy = -Math.sin(theta) * len;
      sctx.setTransform(1, 0, 0, 1, 0, 0);
      sctx.clearRect(0, 0, sh.width, sh.height);
      sctx.setTransform(dpr * S, 0, 0, dpr * S, dpr * (L.cx - C.cx * S), dpr * (L.cy - C.cy * S));
      sctx.fillStyle = P.shadow;
      const N = 16;
      for (let i = 1; i <= N; i++) {
        const f = i / N;
        sctx.save(); sctx.translate(vx * f, vy * f);
        crescents.forEach((p) => sctx.fill(p));
        sctx.restore();
      }
      for (const t of trees) { sctx.beginPath(); sctx.arc(t.x + vx * 0.22, t.y + vy * 0.22, t.r * 1.05, 0, Math.PI * 2); sctx.fill(); }
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.globalAlpha = mode === "dusk" ? 0.35 : 0.22;
      ctx!.drawImage(sh, 0, 0);
      ctx!.globalAlpha = 1;

      // trees + towers
      ctx!.setTransform(dpr * S, 0, 0, dpr * S, dpr * (L.cx - C.cx * S), dpr * (L.cy - C.cy * S));
      const hx = Math.cos(theta) * 0.35, hy = Math.sin(theta) * 0.35;
      for (const t of trees) {
        ctx!.fillStyle = P.tree; ctx!.beginPath(); ctx!.arc(t.x, t.y, t.r, 0, Math.PI * 2); ctx!.fill();
        ctx!.fillStyle = P.treeHi; ctx!.beginPath(); ctx!.arc(t.x + hx * t.r, t.y + hy * t.r, t.r * 0.62, 0, Math.PI * 2); ctx!.fill();
      }
      crescents.forEach((p) => {
        ctx!.fillStyle = P.roof; ctx!.fill(p);
        // terraces: inset bands, stepping down toward the edge
        ctx!.save(); ctx!.clip(p);
        P.terrace.forEach((col, k) => { ctx!.strokeStyle = col; ctx!.lineWidth = 5.4 - k * 1.7; ctx!.stroke(p); });
        ctx!.restore();
        ctx!.strokeStyle = P.edge; ctx!.lineWidth = 0.32; ctx!.stroke(p);
      });
      if (mode === "dusk") {
        for (const wd of windows) {
          const a = Math.max(wd.base, wd.on);
          if (a < 0.03) continue;
          ctx!.fillStyle = `rgba(245,196,110,${a.toFixed(3)})`;
          ctx!.fillRect(wd.x - 0.38, wd.y - 0.38, 0.76, 0.76);
        }
      }

      // the sun
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (mode === "day") {
        const r = 10 + 6 * elev, spin = still ? 0 : now / 4000;
        const g = ctx!.createRadialGradient(sunX, sunY, 0, sunX, sunY, r * 5);
        g.addColorStop(0, "rgba(212,154,46,.35)"); g.addColorStop(1, "rgba(212,154,46,0)");
        ctx!.fillStyle = g; ctx!.beginPath(); ctx!.arc(sunX, sunY, r * 5, 0, Math.PI * 2); ctx!.fill();
        ctx!.strokeStyle = P.sun; ctx!.lineWidth = 2; ctx!.lineCap = "round";
        for (let k = 0; k < 12; k++) {
          const a = spin + (k * Math.PI) / 6;
          ctx!.beginPath(); ctx!.moveTo(sunX + Math.cos(a) * (r + 6), sunY + Math.sin(a) * (r + 6)); ctx!.lineTo(sunX + Math.cos(a) * (r + 13), sunY + Math.sin(a) * (r + 13)); ctx!.stroke();
        }
        ctx!.fillStyle = P.sun; ctx!.beginPath(); ctx!.arc(sunX, sunY, r, 0, Math.PI * 2); ctx!.fill();
      }
    }

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const L = layout();
      const dt = Math.min(64, now - (last || now)); last = now;
      if (mode === "day") {
        if (pointer) {
          let a = Math.atan2(py - L.cy, px - L.cx);
          if (a < 0) a = -a; // the sun stays on the south side
          tTheta = Math.min(0.97 * Math.PI, Math.max(0.03 * Math.PI, a));
          const d = Math.hypot(px - L.cx, py - L.cy) / (L.scale * 40);
          tElev = Math.max(0.1, Math.min(1, 1.15 - d));
        } else {
          tTheta = 0.1 * Math.PI + ((now / 26000) % 1) * 0.8 * Math.PI; // a slow day, east to west
          tElev = 0.55 + 0.3 * Math.sin(((tTheta - 0.1 * Math.PI) / (0.8 * Math.PI)) * Math.PI);
        }
        const k = 1 - Math.pow(0.002, dt / 1000);
        theta += (tTheta - theta) * k; elev += (tElev - elev) * k;
        const orbit = L.scale * (37 - elev * 6);
        sunX = pointer ? px : L.cx + Math.cos(theta) * orbit;
        sunY = pointer ? py : L.cy + Math.sin(theta) * orbit;
        if (showClock) { const t = fmt(theta); setClock((o) => (o === t ? o : t)); }
      } else {
        const S = L.scale, ox = L.cx - C.cx * S, oy = L.cy - C.cy * S;
        for (const wd of windows) {
          const d = pointer ? Math.hypot(ox + wd.x * S - px, oy + wd.y * S - py) : 1e9;
          const target = d < 150 ? 1 - d / 150 : 0;
          wd.on += (target - wd.on) * 0.12;
        }
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      pointer = e.pointerType === "mouse" && px >= 0 && py >= 0 && px <= r.width && py <= r.height;
    };
    const leave = () => { pointer = false; };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible && !still && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    });

    // start position so the first paint already shows the sun
    { const L = layout(); sunX = L.cx; sunY = L.cy; }
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    if (!still) {
      io.observe(el);
      const host = el.closest("section") ?? el;
      host.addEventListener("pointermove", move as EventListener, { passive: true });
      host.addEventListener("pointerleave", leave);
      return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move as EventListener); host.removeEventListener("pointerleave", leave); };
    }
    { const L = layout(); sunX = L.cx + Math.cos(theta) * L.scale * 34; sunY = L.cy + Math.sin(theta) * L.scale * 34; draw(0); }
    return () => { ro.disconnect(); };
  }, [mode, at[0], at[1], size, atSm?.[0], atSm?.[1], sizeSm, showClock]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={wrap} className={`relative h-full w-full ${className}`}>
      <canvas ref={cv} aria-hidden className="absolute inset-0 block" />
      {showClock && (
        <p className="pointer-events-none absolute bottom-5 right-5 m-0 flex items-center gap-2 bg-[#ECEAE2]/90 px-3 py-1.5 text-[14px] font-semibold tracking-[0.06em] text-[#24382C] max-md:hidden">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#D49A2E]" />
          Sun over the park · <span className="tabular-nums">{clock}</span>
        </p>
      )}
    </div>
  );
}
