import { Reveal } from "@/components/site/Reveal";

export function Story() {
  return (
    <section id="story" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        {/* Imagery */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-line">
            <img
              src="/images/dogs.png"
              alt="A glowing Firefly mason-jar candle on a dining table, guests in the warm background"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-xl ring-1 ring-line shadow-2xl sm:block">
            <img
              src="/images/story-window.jpg"
              alt="A Firefly team member in the sunlit front window on 24th Street"
              className="aspect-square h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent/60" />
            The Firefly Story
          </p>
          <Reveal as="div">
            <h2 className="mt-4 max-w-lg font-display text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl">
              A neighborhood table with a wandering appetite.
            </h2>
          </Reveal>

          <Reveal as="div" delay={80}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Tucked onto 24th Street in Noe Valley, Firefly has always been the kind of place where
                the lights stay low, the welcome runs warm, and dinner tastes like a dozen different
                homes at once.
              </p>
              <p>
                Our menu roams — fried heritage chicken beside a Bahian moqueca, gumbo z'herbes next to
                furikake-crusted trout — but it's all built on the same foundation: peak California
                produce, cooked with care and a little witchy magic.
              </p>
            </div>
          </Reveal>

          <Reveal as="div" delay={160}>
            <blockquote className="mt-8 border-l-2 border-accent pl-5 font-display text-2xl italic leading-snug text-text">
              &ldquo;Come eat something yummy, and do something good.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
