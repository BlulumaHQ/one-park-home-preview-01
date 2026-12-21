// One Park · concept A "Sun study"
// HD custom: stone bar with a thin sun-path rule under it; the rule fills ochre as you scroll the page.
// LG custom: the three crescents turn into place, the word slides out; hover turns them a third of a circle.
// LD custom: the sun circles the mark while the crescents settle, then the screen closes like an iris.
// FT custom: the same site plan after sunset; windows light up around the cursor; giant wordmark below.
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRANDS, BUILT_BY, PREVIEW_MODE, SITE_NAME } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { ADDRESS, CLOSED, DISCLAIMER, HOURS, MAP_URL, PHONES, tel } from "@/lib/facts";
import { WORD } from "@/lib/logo-paths";
import { FakeLink } from "./fake-link";
import { Logo, Mark } from "./logo";
import { SunPlan } from "./sun-plan";

export const MENU = ["Homes", "Amenities", "Location", "Floorplans", "Contact"] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return (
    <header className="sticky top-0 z-40 bg-stone/95 text-moss backdrop-blur">
      <div className="wrap flex h-[88px] items-center justify-between gap-6 max-md:h-[68px]">
        <Link to="/" className="logo-link shrink-0" aria-label={`${SITE_NAME}, home`}>
          <Logo animate className="h-[54px] w-auto max-md:h-[40px]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {MENU.map((m) => (
            <FakeLink key={m} className="group relative py-3 font-[family-name:var(--font-display)] text-[16px] font-medium no-underline">
              {m}
              <span aria-hidden className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 scale-0 rounded-full bg-ochre transition-transform duration-300 group-hover:scale-100" />
            </FakeLink>
          ))}
          <a href="#register" className="btn btn-moss">Register now</a>
        </nav>
        <button type="button" className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span aria-hidden className="relative block h-4 w-7">
            <span className={`absolute left-0 top-0 h-0.5 w-7 rounded bg-current transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-7 rounded bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-7 rounded bg-current transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      <span aria-hidden className="block h-px w-full bg-moss/15">
        <span ref={bar} className="block h-[2px] w-full origin-left -translate-y-[0.5px] bg-ochre" style={{ transform: "scaleX(0)" }} />
      </span>
      {open && (
        <nav aria-label="Main" className="bg-stone px-5 pb-6 pt-2 lg:hidden">
          {MENU.map((m) => (
            <FakeLink key={m} className="disp flex min-h-12 items-center border-b border-moss/15 text-[26px] no-underline">{m}</FakeLink>
          ))}
          <a href="#register" onClick={() => setOpen(false)} className="btn btn-moss mt-5 w-full">Register now</a>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const brand = BUILT_BY === "none" ? null : BRANDS[BUILT_BY];
  return (
    <footer className="relative overflow-hidden bg-moss2 text-chalk">
      <div className="relative">
        <div className="absolute inset-0"><SunPlan mode="dusk" at={[0.74, 0.5]} size={1.05} atSm={[0.5, 0.78]} sizeSm={0.95} /></div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#1D2C23_0%,#1D2C23ee_38%,#1D2C2300_70%)] max-md:bg-[linear-gradient(180deg,#1D2C23_0%,#1D2C23f0_52%,#1D2C2300_80%)]" />
        <div className="wrap relative grid min-h-[520px] content-center gap-10 py-16 max-md:min-h-[720px] max-md:content-start max-md:pt-14">
          <div className="max-w-[560px]">
            <p className="label m-0 text-ochre">After sunset · Presentation centre</p>
            <p className="disp mb-0 mt-4 text-[clamp(34px,4.2vw,58px)]">Come see the park <span className="text-ochre">in person</span>.</p>
            <dl className="mb-0 mt-8 grid gap-x-10 gap-y-4 text-[17px] sm:grid-cols-2">
              <div><dt className="label text-chalk/75">Address</dt><dd className="m-0 mt-1"><a href={MAP_URL} target="_blank" rel="noopener" className="ulink inline-flex min-h-11 items-center">{ADDRESS}</a></dd></div>
              <div><dt className="label text-chalk/75">Hours</dt><dd className="m-0 mt-1 min-h-11 pt-2.5">{HOURS} · {CLOSED}</dd></div>
              <div className="sm:col-span-2"><dt className="label text-chalk/75">Call</dt><dd className="m-0 mt-1 flex flex-wrap gap-x-6">{PHONES.map((p) => <a key={p} href={tel(p)} className="ulink inline-flex min-h-11 items-center tabular-nums">{p}</a>)}</dd></div>
            </dl>
            <a href="#register" className="btn btn-ochre mt-8">Register now</a>
          </div>
        </div>
      </div>
      <div className="wrap relative border-t border-chalk/15 pt-8">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-1">
          {MENU.map((m) => <FakeLink key={m} className="inline-flex min-h-11 items-center font-[family-name:var(--font-display)] text-chalk/90 no-underline hover:text-chalk">{m}</FakeLink>)}
        </nav>
      </div>
      {/* the wordmark from the logo, full width, cut by the bottom edge */}
      <div className="relative mt-6 flex items-end gap-[2vw] px-4 text-chalk/[0.12] md:px-8">
        <Mark solid className="h-auto w-[19vw] shrink-0 translate-y-[18%]" />
        <svg viewBox="58 14 105 18" aria-hidden className="block h-auto w-full translate-y-[22%]"><path d={WORD} fill="currentColor" /></svg>
      </div>
      <div className="relative bg-moss2">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-chalk/15 py-4 text-[16px] text-chalk/80">
          <p className="m-0">{DISCLAIMER}</p>
          {brand && <p className="m-0">Web design by <a href={brand.url} target="_blank" rel="noopener" className="ulink text-chalk">{brand.name}</a></p>}
          {PREVIEW_MODE && <p className="m-0 w-full">Design preview. All images and design © {PREVIEW_OWNER.name} until purchase.</p>}
        </div>
      </div>
    </footer>
  );
}

/** Loader: once per session (html.ld is set before first paint in __root), never with reduced motion. */
export function Loader() {
  useEffect(() => {
    const h = document.documentElement;
    if (!h.classList.contains("ld")) return;
    const t = setTimeout(() => h.classList.add("ld-out"), 2100);
    const t2 = setTimeout(() => h.classList.remove("ld", "ld-out"), 2900);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);
  return (
    <div aria-hidden className="ld-screen fixed inset-0 z-[100] place-items-center bg-stone text-moss">
      <div className="relative grid h-[min(300px,60vw)] w-[min(300px,60vw)] place-items-center">
        <div className="ld-orbit absolute inset-[-18%]">
          <span className="absolute left-1/2 top-0 h-6 w-6 -translate-x-1/2 rounded-full bg-ochre shadow-[0_0_40px_14px_rgba(212,154,46,.35)]" />
        </div>
        <Mark className="h-[62%] w-[62%]" />
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-stone focus:p-3">Skip to content</a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
