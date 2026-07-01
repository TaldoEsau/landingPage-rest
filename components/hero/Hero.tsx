import { HeroMotion } from "./HeroMotion";
import { site } from "@/lib/content";

/**
 * Server Component — all copy/CTAs render as static HTML. The Remotion firefly
 * motion mounts as a lazy client island behind it (perfect for the brand).
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      <HeroMotion />

      {/* Contrast scrim over the motion. */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/45 to-ink" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-24">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
          {site.neighborhood} · {site.city}
        </p>

        <h1
          id="hero-heading"
          className="max-w-4xl font-display text-[2.75rem] font-semibold leading-[0.98] tracking-tight text-text sm:text-6xl lg:text-7xl"
        >
          Come eat something{" "}
          <span className="text-accent" style={{ textShadow: "0 0 44px rgba(232,132,60,0.5)" }}>
            yummy
          </span>
          ,<br className="hidden sm:block" /> and do something good.
        </h1>

        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
          A Noe Valley kitchen where globe-trotting comfort food meets seasonal California produce —
          and a little witchy magic. Cooked fresh every night, Tuesday through Saturday.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#reserve"
            className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-semibold text-ink shadow-glow transition-transform duration-200 hover:scale-[1.03] focus-visible:scale-[1.03]"
          >
            Reserve a table
          </a>
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full border border-text/20 px-8 py-4 text-base font-semibold text-text backdrop-blur-sm transition-colors duration-200 hover:bg-text/5"
          >
            See the menu
          </a>
        </div>

        <dl className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
          <div className="flex items-center gap-2">
            <dt className="sr-only">Hours</dt>
            <dd>Tuesday–Saturday · 5:30–8:30pm</dd>
          </div>
          <span aria-hidden className="hidden h-1 w-1 rounded-full bg-muted/50 sm:block" />
          <div>
            <dt className="sr-only">Phone</dt>
            <dd>
              <a href={site.phoneHref} className="transition-colors hover:text-accent">
                {site.phone}
              </a>
            </dd>
          </div>
          <span aria-hidden className="hidden h-1 w-1 rounded-full bg-muted/50 sm:block" />
          <div>
            <dt className="sr-only">Location</dt>
            <dd>{site.address.line1}</dd>
          </div>
        </dl>
      </div>

      {/* Scroll cue */}
      <div aria-hidden className="relative z-10 flex justify-center pb-8">
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-text/25 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-accent" />
        </span>
      </div>
    </section>
  );
}
