// One Park, homepage concept A: "Sun study".
// Idea: One Park is three terraced towers set around a private park, and the logo's three crescents are those
// towers. The hero is the site plan from above; the cursor is the sun and the shade swings across the lawn.
// One sun path (dotted ochre arc) runs down through the page, the footer is the same plan after sunset.
import { useEffect, useRef, type FormEvent } from "react";
import { HeroV2, type HeroSlideData } from "./hero-factory/HeroV2";
import type { Combo } from "./hero-factory/registry";
import { Layout } from "./site-chrome";
import { SunPlan } from "./sun-plan";
import { FakeLink } from "./fake-link";
import { Mark } from "./logo";
import { Magnetic } from "./parts/motion";
import { gsap, ScrollTrigger, reduced } from "./parts/kit";
import { ADDRESS, AMENITIES, CLOSED, HOURS, MAP_URL, PHONES, PHOTO, tel } from "@/lib/facts";
import { useContact } from "@/lib/use-contact";
import { MARK, MARK_100 } from "@/lib/logo-paths";

// SB01 logo pattern: the client's three crescents, staggered and turned, very faint (logo motif #3).
const MARK_TILE = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><g fill="#24382C" fill-opacity=".055"><g transform="translate(22 22) scale(.9)">${MARK.map((d) => `<path d="${d}"/>`).join("")}</g><g transform="translate(112 112) rotate(60 21 21) scale(.9)">${MARK.map((d) => `<path d="${d}"/>`).join("")}</g></g></svg>`)}`;

// Hero 工廠 v2: L01 left stack, B custom (sun-study plan canvas, built from the logo crescents),
// R03 circle iris (opened from the sun) / R10 push / R05 zoom, T03 lines / T09 flip / T01 chars / T05 typewriter,
// C03 dots, F custom (Epilogue + Source Serif 4), P custom (stone / moss / ochre).
const COMBO: Combo = { L: 1, B: 13, R: [3, 10, 5], T: [3, 9, 1, 5], F: 1, C: 3, P: 1 };
const LOOK = { bg: "#ECEAE2", ink: "#1B231E", accent: "#D49A2E", display: "Epilogue", body: "Source Serif 4 Variable", upper: false, weight: 500, scale: 0.9 };

const SLIDES: HeroSlideData[] = [
  {
    eyebrow: "Central Richmond · Now selling",
    title: "Three towers, *one private park*.",
    body: "Move-in ready 1, 2 & 3 bedroom homes around a landscaped park. Follow the sun across the lawn.",
    primary: { label: "Register now", href: "#register" },
    secondary: { label: "See the homes", href: "#homes" },
  },
  {
    eyebrow: "The private park",
    title: "A park at your *front door*.",
    body: "Ample greenspace and landscaped gardens, set in the middle of the three towers.",
    primary: { label: "Explore amenities", href: "#amenities" },
    src: PHOTO.courtyard.src,
    alt: PHOTO.courtyard.alt,
  },
  {
    eyebrow: "Large, livable floorplans",
    title: "Large, livable, *ready now*.",
    body: "Recently completed homes, ready for move in. Perfect for any family of any size.",
    primary: { label: "See the homes", href: "#homes" },
    src: PHOTO.living.src,
    alt: PHOTO.living.alt,
  },
  {
    eyebrow: "Across the street from Richmond Centre",
    title: "City on one side, *calm* on the other.",
    body: "Shopping, dining and entertainment across the street, the quiet of parkside living at home.",
    primary: { label: "Visit the presentation centre", href: "#register" },
    src: PHOTO.towers.src,
    alt: PHOTO.towers.alt,
  },
];

/* ── TR custom: the sun's path, one dotted arc that runs down through the sections; the sun rides it as you scroll ── */
function SunPath() {
  const path = useRef<SVGPathElement>(null);
  const sun = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const p = path.current, s = sun.current;
    if (!p || !s) return;
    const len = p.getTotalLength();
    const place = (t: number) => { const pt = p.getPointAtLength(len * t); s.style.left = `${pt.x}%`; s.style.top = `${pt.y / 10}%`; };
    if (reduced()) { place(0.5); return; }
    place(0);
    const st = ScrollTrigger.create({ trigger: p.closest("[data-sunpath]")!, start: "top 60%", end: "bottom 70%", scrub: 0.8, onUpdate: (x) => place(x.progress) });
    return () => st.kill();
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path ref={path} className="sunpath" d="M97 0 C 92 110, 55 120, 55.5 250 S 54 390, 62 480 S 98 580, 97 720 S 78 950, 70 1000" fill="none" stroke="#D49A2E" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span ref={sun} className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ochre shadow-[0_0_30px_10px_rgba(212,154,46,.3)]" />
    </div>
  );
}

/* ── Intro: the plan in words. Crescent bullets (logo motif #2), towers photo with parallax ── */
function Intro() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sec.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-par]", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from("[data-rise]", { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 72%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  const facts = [
    ["1, 2 & 3 bedroom homes", "A wide selection of residences: there is a home for everyone."],
    ["Recently completed", "Ready for move in, with large, livable floorplans."],
    ["Central Richmond", "Across the street from Richmond Centre."],
  ];
  return (
    <section ref={sec} className="relative py-24 lg:py-36">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <p data-rise className="label m-0 text-ochre-d">A community in bloom</p>
          <h2 data-rise className="disp mb-0 mt-5 text-[clamp(38px,5vw,72px)]">You will <span className="text-ochre-d">flourish</span> here.</h2>
          <p data-rise className="mb-0 mt-6 max-w-[34em] text-[19px] text-ink/85">Three terraced towers encircle a private park in Central Richmond. Experience convenient and contemporary living, with the calm of a park at the centre of it all.</p>
          <ul className="m-0 mt-10 list-none border-t border-moss/20 p-0">
            {facts.map(([t, d], i) => (
              <li key={t} data-rise className="grid grid-cols-[44px_1fr] items-start gap-4 border-b border-moss/20 py-5">
                <Mark solid className="mt-0.5 h-9 w-9 text-moss" style={{ transform: `rotate(${i * 120}deg)` }} />
                <span><span className="disp block text-[24px]">{t}</span><span className="mt-1 block text-ink/80">{d}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative m-0">
          <div className="overflow-hidden rounded-t-[999px]">
            <img data-par src={PHOTO.towers.src} alt={PHOTO.towers.alt} width={1200} height={571} loading="lazy" className="block aspect-[4/5] w-full scale-[1.16] object-cover" />
          </div>
          <figcaption className="mt-3 text-[16px] text-ink/75">Terraces step down toward the park.</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ── Homes: three rooms, a light sweep crosses each photo on hover ── */
function Homes() {
  const rooms = [
    { p: PHOTO.living, t: "Living", d: "Large windows and room for everyone." },
    { p: PHOTO.kitchen, t: "Kitchen & dining", d: "An island, a table, and the bedroom close by." },
    { p: PHOTO.lounge, t: "A quiet corner", d: "Sun on the floor in the afternoon." },
  ];
  return (
    <section id="homes" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[42rem]">
            <p className="label m-0 text-ochre-d">Move-in ready homes</p>
            <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Room to grow, <span className="text-ochre-d">light</span> to grow in.</h2>
            <p className="mb-0 mt-5 text-[19px] text-ink/85">All homes have large, livable floorplans: perfect for any family of any size.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <FakeLink className="btn btn-line">Explore interiors</FakeLink>
            <FakeLink className="btn btn-line">Floorplans</FakeLink>
          </div>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-[1.25fr_1fr_1fr] md:gap-6">
          {rooms.map((r, i) => (
            <figure key={r.t} className={`m-0 ${i === 1 ? "md:mt-16" : i === 2 ? "md:mt-8" : ""}`}>
              <div className="sweep">
                <img src={r.p.src} alt={r.p.alt} width={1200} height={571} loading="lazy" className={`block w-full object-cover ${i === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}`} />
              </div>
              <figcaption className="mt-4">
                <span className="disp block text-[24px]">{r.t}</span>
                <span className="mt-1 block text-ink/80">{r.d}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Amenities: dark moss, courtyard photo parallax (SB03), crescent list ── */
function Amenities() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sec.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-par]", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from("[data-am]", { x: -30, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 65%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section id="amenities" ref={sec} className="relative scroll-mt-24 overflow-hidden bg-moss text-chalk">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[360px] overflow-hidden lg:min-h-[640px]">
          <img data-par src={PHOTO.courtyard.src} alt={PHOTO.courtyard.alt} width={1200} height={571} loading="lazy" className="absolute inset-0 h-full w-full scale-[1.12] object-cover object-[50%_85%]" />
        </div>
        <div className="relative px-5 py-20 md:px-14 lg:py-28">
          <Mark solid aria-hidden className="pointer-events-none absolute -right-[18%] -top-[12%] h-auto w-[70%] text-chalk/[0.05]" />
          <p className="label relative m-0 text-ochre">Well-being, built in</p>
          <h2 className="disp relative mb-0 mt-5 text-[clamp(36px,4.4vw,60px)]">An ecosystem of <span className="text-ochre">amenities</span>.</h2>
          <p className="relative mb-0 mt-5 max-w-[32em] text-[19px] text-chalk/85">One Park is the epitome of well-being and self-care: your wellness journey starts at home.</p>
          <ul className="relative m-0 mt-10 list-none p-0">
            {AMENITIES.map((a, i) => (
              <li key={a.k} data-am className="grid grid-cols-[40px_1fr] gap-4 border-t border-chalk/15 py-5">
                <Mark solid className="mt-1 h-8 w-8 text-ochre" style={{ transform: `rotate(${40 + i * 120}deg)` }} />
                <span><span className="disp block text-[24px]">{a.t}</span><span className="mt-1 block text-chalk/80">{a.d}</span></span>
              </li>
            ))}
          </ul>
          <div className="relative mt-6 flex flex-wrap items-center gap-6">
            <FakeLink className="btn btn-ochre">View amenities</FakeLink>
            <figure className="m-0 flex items-center gap-4">
              <img src={PHOTO.gym.src} alt={PHOTO.gym.alt} width={1200} height={571} loading="lazy" className="h-[72px] w-[112px] object-cover" />
              <figcaption className="text-[16px] text-chalk/80">Gym in the Wellness Wing</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Location: across the street, drawn as two blocks and a road; the street line draws in ── */
function Location() {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sec.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-road]", { clipPath: "inset(0 100% 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 70%" } });
      gsap.from("[data-blk]", { y: 30, autoAlpha: 0, duration: 0.9, ease: "back.out(1.5)", stagger: 0.15, delay: 0.5, scrollTrigger: { trigger: el, start: "top 70%" } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={sec} className="relative py-24 lg:py-32">
      <div className="wrap">
        <div className="max-w-[46rem]">
          <p className="label m-0 text-ochre-d">Central Richmond</p>
          <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Everything you want is <span className="text-ochre-d">across the street</span>.</h2>
          <p className="mb-0 mt-5 text-[19px] text-ink/85">Experience the best of city living, close to all Richmond Centre has to offer, with a shop for every taste. Then come home to the calm of parkside living.</p>
        </div>
        <div className="relative mt-14 grid items-center gap-6 md:grid-cols-[1fr_170px_1fr]" aria-label="Richmond Centre is across the street from One Park">
          <div data-blk className="grid min-h-[200px] content-between border-[1.5px] border-moss/70 p-6">
            <span className="label text-ink/75">Shopping · Dining · Entertainment</span>
            <span className="disp text-[clamp(28px,3vw,40px)]">Richmond Centre</span>
          </div>
          <div className="relative grid h-[90px] place-items-center md:h-full">
            <span data-road className="absolute inset-x-0 top-1/2 h-[18px] -translate-y-1/2 bg-moss max-md:inset-x-[45%] max-md:inset-y-0 max-md:top-0 max-md:h-full max-md:w-[18px] max-md:translate-y-0" />
            <span aria-hidden className="absolute inset-x-2 top-1/2 h-0 -translate-y-1/2 border-t-2 border-dashed border-ochre max-md:hidden" />
            <span className="relative w-max justify-self-center whitespace-nowrap bg-stone px-2 py-1 font-[family-name:var(--font-display)] text-[14px] font-semibold uppercase tracking-[0.12em] text-ink">Across the street</span>
          </div>
          <div data-blk className="relative grid min-h-[200px] content-between overflow-hidden bg-moss p-6 text-chalk">
            <Mark className="absolute -bottom-10 -right-8 h-48 w-48 text-chalk/15" />
            <span className="label relative text-ochre">Three towers · one park</span>
            <span className="relative"><span className="disp block text-[clamp(28px,3vw,40px)]">One Park</span><span className="mt-1 block text-[16px] text-chalk/85">{ADDRESS}</span></span>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <FakeLink className="btn btn-line">Explore the location</FakeLink>
          <a href={MAP_URL} target="_blank" rel="noopener" className="btn btn-line">Open in Google Maps</a>
        </div>
      </div>
    </section>
  );
}

/* ── Register (CP custom): the form sits on a field of logo crescents, presentation centre beside it ── */
function Register() {
  const { state, send } = useContact();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    void send({
      name: `${d.first ?? ""} ${d.last ?? ""}`.trim(), email: d.email, phone: d.phone, company_website: d.company_website,
      message: `Registration from the One Park website.\nInterested in: ${d.bedrooms || "not sure yet"}\n\n${d.message ?? ""}`.trim(),
    });
  };
  const f = "mt-1.5 block h-[52px] w-full rounded-[10px] border border-moss/35 bg-chalk px-4 text-[17px] text-ink outline-none transition focus:border-moss focus:shadow-[0_0_0_3px_rgba(212,154,46,.35)]";
  return (
    <section id="register" className="relative scroll-mt-24 overflow-hidden bg-stone2 py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: `url("${MARK_TILE}")`, backgroundSize: "180px 180px" }} />
      <div className="wrap relative grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <p className="label m-0 text-ochre-d">Now selling</p>
          <h2 className="disp mb-0 mt-5 text-[clamp(36px,4.6vw,64px)]">Register <span className="text-ochre-d">today</span>.</h2>
          <p className="mb-0 mt-5 text-[19px] text-ink/85">For more information on One Park’s 1, 2 & 3 bedroom homes, please register today.</p>
          <div className="mt-10 grid gap-6 border-t border-moss/20 pt-8">
            <div><p className="label m-0 text-ink/75">Presentation centre</p><p className="mb-0 mt-2">{HOURS}<br />{CLOSED}</p></div>
            <div><p className="label m-0 text-ink/75">Address</p><a href={MAP_URL} target="_blank" rel="noopener" className="ulink mt-1 inline-flex min-h-11 items-center">{ADDRESS}</a></div>
            <div><p className="label m-0 text-ink/75">Call</p><p className="m-0 mt-1 flex flex-wrap gap-x-6">{PHONES.map((p) => <a key={p} href={tel(p)} className="ulink inline-flex min-h-11 items-center tabular-nums">{p}</a>)}</p></div>
          </div>
        </div>
        <div className="rounded-[22px] bg-stone p-6 shadow-[0_30px_60px_-40px_rgba(27,35,30,.55)] sm:p-10">
          {state === "done" ? (
            <div role="status" className="grid min-h-[440px] content-center justify-items-start gap-4">
              <Mark className="h-20 w-20 text-moss" />
              <p className="disp m-0 text-[clamp(30px,3vw,42px)]">Thank you.</p>
              <p className="m-0 text-ink/85">We’ve received your registration and will be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <label>First name<input name="first" required maxLength={60} autoComplete="given-name" className={f} /></label>
              <label>Last name<input name="last" required maxLength={60} autoComplete="family-name" className={f} /></label>
              <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={f} /></label>
              <label>Phone <span className="text-ink/70">(optional)</span><input name="phone" type="tel" maxLength={40} autoComplete="tel" className={f} /></label>
              <fieldset className="m-0 border-0 p-0 sm:col-span-2">
                <legend className="mb-2">Interested in</legend>
                <div className="flex flex-wrap gap-2">
                  {["1 bedroom", "2 bedroom", "3 bedroom", "Not sure yet"].map((b, i) => (
                    <label key={b} className="relative">
                      <input type="radio" name="bedrooms" value={b} defaultChecked={i === 3} className="peer absolute inset-0 opacity-0" />
                      <span className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-moss/40 px-4 text-[16px] transition peer-checked:border-moss peer-checked:bg-moss peer-checked:text-chalk peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">{b}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="sm:col-span-2">Message <span className="text-ink/70">(optional)</span><textarea name="message" maxLength={2000} rows={3} className={`${f} !h-auto py-3`} /></label>
              <input name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                <Magnetic strength={0.25}><button disabled={state === "sending"} className="btn btn-moss min-w-[200px]">{state === "sending" ? "Sending…" : "Register now"}</button></Magnetic>
                <p className="m-0 text-[16px] text-ink/75">We only use this to send you One Park information.</p>
              </div>
              {state === "error" && <p role="alert" className="m-0 font-medium text-[#9B1C1C] sm:col-span-2">That didn’t go through. Please try again in a moment, or call us.</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <Layout>
      <HeroV2
        combo={COMBO}
        look={LOOK}
        slides={SLIDES}
        brand="One Park"
        markPath={MARK_100}
        designedArt={<SunPlan at={[0.74, 0.52]} size={0.84} atSm={[0.5, 0.5]} sizeSm={1.05} showClock />}
        className="md:[&_[data-hero-title]]:!max-w-[13ch] max-sm:[&_[data-hero-in]>a+a]:hidden h-[max(560px,min(640px,calc(100svh-110px)))] md:h-[min(70svh,640px)] lg:h-[max(520px,min(80svh,750px,calc(100svh-188px)))]"
      />
      <div data-sunpath className="relative bg-[linear-gradient(180deg,#ECEAE2_0%,#ECEAE2_48%,#E2DED2_56%)]">
        <SunPath />
        <Intro />
        <Homes />
      </div>
      <Amenities />
      <Location />
      <Register />
    </Layout>
  );
}
