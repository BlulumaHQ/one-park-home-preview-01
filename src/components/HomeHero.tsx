import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import aerialImg from "@/assets/hero-image.jpg";
import livingImg from "@/assets/onepark_interiors_02.jpg";
import gardenImg from "@/assets/onepark_amenities_02.jpg";

// Hero 工廠 — H10 Editorial Cover. Header is fixed and transparent over the hero (h-20 / md:h-24),
// so the hero box = header + per-device target (Hero round 2 sizes):
// phone 80 + max(440, min(560, 100svh − 200)); tablet 96 + min(70svh, 640);
// laptop/desktop 96 + min(80svh, 750), capped at 100svh − 64 so the next section peeks, never under 556.
const HERO_H =
  "h-[max(520px,min(640px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+96px)] lg:h-[max(556px,min(calc(80svh+96px),846px,calc(100svh-64px)))]";

const PURPLE = "#554f93";
const RED = "#de3a3a";

type CoverProps = {
  issue: string;
  section: string;
  title: ReactNode;
  body: string;
  caption: string;
  primary: [string, string];
  secondary?: [string, string];
  main?: boolean;
  titleClass?: string;
};

function Cover({ issue, section, title, body, caption, primary, secondary, main = false, titleClass = "" }: CoverProps) {
  const H = main ? "h1" : "h2";
  return (
    <div className="container-custom flex h-full flex-col pb-16 pt-[104px] text-white md:pb-20 md:pt-32 [@media(max-height:700px)]:pt-[92px]">
      <div data-hero-in className="flex items-center justify-between border-b border-white/45 pb-2.5 text-[10px] font-bold uppercase tracking-[0.3em] md:text-[11px]">
        <span>{issue}</span>
        <span className="hidden md:inline">One Park · Central Richmond, BC</span>
        <span>{section}</span>
      </div>
      <H data-hero-title className={`mt-4 font-extrabold uppercase leading-[0.86] tracking-[-0.04em] md:mt-6 ${titleClass}`}>
        {title}
      </H>
      <div className="flex-1" />
      <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <div data-hero-in className="mb-3 h-[3px] w-10" style={{ background: RED }} />
          <p data-hero-in className="mb-5 max-w-[460px] text-sm font-medium leading-relaxed text-white/90 md:mb-6 md:text-base [@media(max-height:700px)]:mb-4">{body}</p>
          <div data-hero-in className="flex flex-wrap gap-3">
            <Link to={primary[1]}>
              <Button variant="hero" size="lg">{primary[0]}</Button>
            </Link>
            {secondary && (
              <Link to={secondary[1]}>
                <Button variant="hero-outline" size="lg">{secondary[0]}</Button>
              </Link>
            )}
          </div>
        </div>
        <p data-hero-in className="hidden max-w-[220px] border-l border-white/45 pl-3 text-[11px] font-semibold uppercase leading-snug tracking-[0.18em] text-white/75 md:block">
          {caption}
        </p>
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "dots", reveal: "fade", textFx: "chars",
    content: (
      <Cover
        main
        issue="No. 00 · Now Selling"
        section="Move-In Ready"
        title={
          <>
            <span className="block text-[clamp(64px,15.5vw,210px)]">One Park</span>
            <span className="mt-3 block max-w-[900px] text-[clamp(24px,3.4vw,46px)] leading-[1.02] tracking-[-0.02em] md:mt-5">
              The one community <span style={{ color: "#ffb4b4" }}>that has it all</span>
            </span>
          </>
        }
        body="Three terraced towers encircling a private park in Central Richmond, with move-in ready 1, 2 & 3 bedroom homes."
        caption="Presentation Centre open daily 12–5pm · Closed Fridays"
        primary={["Register Now", "/contact"]}
        secondary={["View Floorplans", "/floorplans"]}
      />
    ),
  },
  {
    kind: "photo", src: aerialImg, alt: "Aerial view of One Park's three towers around the private park", reveal: "zoom", textFx: "lines",
    content: (
      <Cover
        issue="No. 01"
        section="The Community"
        titleClass="text-[clamp(52px,9.5vw,150px)]"
        title={<>Three towers.<br />One park.</>}
        body="A private central park with landscaped gardens and meandering paths, across the street from Richmond Centre."
        caption="Cover: the private park at the heart of One Park"
        primary={["Explore Location", "/location"]}
        secondary={["Amenities", "/amenities"]}
      />
    ),
  },
  {
    kind: "photo", src: livingImg, alt: "Bright One Park living room with panoramic windows", reveal: "diagonal", textFx: "blur",
    content: (
      <Cover
        issue="No. 02"
        section="Interiors"
        titleClass="text-[clamp(56px,11vw,170px)]"
        title={<>Room<br />to grow.</>}
        body="Large, livable floorplans with warm, natural materials — a home for any family of any size."
        caption="Inside: a 2 bedroom living room, ready for move-in"
        primary={["Explore Interiors", "/interiors"]}
        secondary={["Floorplans", "/floorplans"]}
      />
    ),
  },
  {
    kind: "photo", src: gardenImg, alt: "Landscaped gardens and courtyard paths at One Park", reveal: "shutters", textFx: "words",
    content: (
      <Cover
        issue="No. 03"
        section="Visit Us"
        titleClass="text-[clamp(52px,10vw,160px)]"
        title={<>Ready<br />when you are.</>}
        body="Homes are complete and ready now. Register for a private tour of the presentation centre."
        caption="Presentation Centre open daily 12–5pm · Closed Fridays"
        primary={["Register Now", "/contact"]}
        secondary={["Location & Hours", "/location"]}
      />
    ),
  },
];

const HomeHero = () => (
  <HeroStage
    slides={SLIDES}
    className={`bg-[#3e3a73] ${HERO_H}`}
    overlay="linear-gradient(180deg, rgba(38,34,80,.62) 0%, rgba(38,34,80,.30) 40%, rgba(38,34,80,.40) 65%, rgba(26,22,58,.82) 100%)"
    designedBg={`radial-gradient(120% 95% at 82% 20%, #6a63ad 0%, ${PURPLE} 45%, #36316b 100%)`}
    canvasColor="#c9c4ff"
    accent={RED}
  />
);

export default HomeHero;
