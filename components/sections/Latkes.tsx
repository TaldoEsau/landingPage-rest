import { heritage } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import { FireflyMark } from "@/components/site/icons";

export function Latkes() {
  return (
    <section className="relative overflow-hidden border-t border-line/60 bg-gradient-to-b from-surface/70 to-ink py-24 sm:py-32">
      {/* warm glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[0.85fr_1fr]">
        {/* Polaroid */}
        <Reveal className="flex justify-center">
          <figure className="relative max-w-sm rotate-[-4deg] rounded-sm bg-[#f7f1e6] p-3 pb-14 shadow-2xl ring-1 ring-black/20 transition-transform duration-500 hover:rotate-0">
            <div className="overflow-hidden">
              <img
                src="/images/story.jpg"
                alt="Firefly's chef making latkes in her culinary-school dorm, 2009"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-[family-name:var(--font-hand)] text-2xl text-ink/75">
              {heritage.caption}
            </figcaption>
          </figure>
        </Reveal>

        {/* Quote */}
        <div>
          <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <FireflyMark className="h-4 w-4" />
            {heritage.eyebrow}
          </p>

          <Reveal as="div">
            <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl">
              {heritage.title}
            </h2>
          </Reveal>

          <Reveal as="div" delay={80}>
            <p className="mt-7 font-[family-name:var(--font-hand)] text-4xl leading-none text-accent2">
              {heritage.lead}
            </p>
            <div className="mt-5 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
              <p>{heritage.quote}</p>
              <p>{heritage.quote2}</p>
            </div>
            <p className="mt-7 flex items-baseline gap-4">
              <span className="font-[family-name:var(--font-hand)] text-4xl text-accent">{heritage.hashtag}</span>
              <span className="text-sm tracking-wide text-muted">{heritage.handle}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
