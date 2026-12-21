// One Park logo from the client's own SVG paths (src/lib/logo-paths.ts), recoloured with currentColor.
// The three crescents keep the original gradient (full colour to 40%), so it reads the same on any ground.
import { useId, type SVGProps } from "react";
import { MARK, MARK_VIEWBOX, VIEWBOX, WORD } from "@/lib/logo-paths";

const GRAD = [
  { x1: 9.47321, y1: 11.9632, x2: 36.8437, y2: 29.1855 },
  { x1: 20.6379, y1: 40.1497, x2: 21.784, y2: 7.94898 },
  { x1: 39.5903, y1: 16.436, x2: 11.0448, y2: 31.6566 },
];

function Grads({ id }: { id: string }) {
  return (
    <defs>
      {GRAD.map((g, i) => (
        <linearGradient key={i} id={`${id}g${i}`} {...g} gradientUnits="userSpaceOnUse">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.4" />
        </linearGradient>
      ))}
    </defs>
  );
}

/** Full lockup. `animate` = header/loader entrance (CSS classes .lg-*). */
export function Logo({ animate = false, title = "One Park", ...p }: SVGProps<SVGSVGElement> & { animate?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox={VIEWBOX} role="img" aria-label={title} {...p} className={`${p.className ?? ""} ${animate ? "lg-anim" : ""}`}>
      <Grads id={id} />
      <g className="lg-mark">
        {MARK.map((d, i) => <path key={i} className={`lg-c lg-c${i}`} d={d} fill={`url(#${id}g${i})`} />)}
      </g>
      <path className="lg-word" d={WORD} fill="currentColor" />
    </svg>
  );
}

/** The three crescents only. `solid` drops the gradient (for patterns and giant marks). */
export function Mark({ solid = false, pathClass = "", ...p }: SVGProps<SVGSVGElement> & { solid?: boolean; pathClass?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox={MARK_VIEWBOX} aria-hidden {...p}>
      {!solid && <Grads id={id} />}
      {MARK.map((d, i) => <path key={i} className={`${pathClass} mk-c${i}`} d={d} fill={solid ? "currentColor" : `url(#${id}g${i})`} />)}
    </svg>
  );
}
