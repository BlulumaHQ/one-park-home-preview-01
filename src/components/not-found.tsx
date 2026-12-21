// NF custom: the plan from the hero, with this page "in the shade". The sun still follows the cursor.
import { Link } from "@tanstack/react-router";
import { SunPlan } from "./sun-plan";

export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-stone">
      <div className="relative min-h-[640px] max-md:min-h-[640px]">
        <div className="absolute inset-0 max-md:top-auto max-md:h-[260px]"><SunPlan at={[0.74, 0.5]} size={0.95} atSm={[0.5, 0.55]} sizeSm={1.1} /></div>
        <div className="wrap relative grid min-h-[640px] content-center py-20 max-md:content-start max-md:pb-[280px] max-md:pt-14">
          <div className="max-w-[500px]">
            <p className="label m-0 text-ochre-d">404 · Page not found</p>
            <h1 className="disp mb-0 mt-5 text-[clamp(40px,5.4vw,76px)]">This page is <span className="text-ochre-d">in the shade</span>.</h1>
            <p className="mb-0 mt-5 text-[19px] text-ink/85">The page you were looking for has moved or was never built. Move the sun around the park, then head back.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="btn btn-moss">Back to the homepage</Link>
              <a href="/#register" className="btn btn-line">Register now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
