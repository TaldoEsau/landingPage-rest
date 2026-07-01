import { wines } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import type { Wine } from "@/lib/content";

function WineRow({ w }: { w: Wine }) {
  return (
    <li className="flex items-start justify-between gap-4 border-b border-line/50 py-3.5">
      <div className="min-w-0">
        <p className="text-[15px] leading-snug text-text">
          <span className="mr-1.5 text-sm text-muted">{w.year}</span>
          <span className="font-medium">{w.producer}</span>
          {w.cuvee && <span className="italic text-muted">, {w.cuvee}</span>}
        </p>
        <p className="mt-0.5 text-sm text-muted">
          {w.grape} · {w.region}
        </p>
      </div>
      <span className="shrink-0 font-display font-semibold tabular-nums text-accent">{w.price}</span>
    </li>
  );
}

export function Beverages() {
  return (
    <section id="beverages" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Beverages"
          title="By the bottle"
          intro="A restless, small-production wine list from California and beyond — bubbles to open the night, whites to keep it going."
        />

        {/* Banner */}
        <Reveal className="mt-12 overflow-hidden rounded-2xl ring-1 ring-line">
          <div className="relative aspect-[16/6]">
            <img
              src="/images/beverages.jpg"
              alt="A lineup of sparkling wines and Champagnes at Firefly"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
            <p className="absolute bottom-6 left-6 max-w-xs font-display text-2xl italic text-text sm:text-3xl">
              Poured with a story, not a script.
            </p>
          </div>
        </Reveal>

        {/* Two lists */}
        <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {wines.map((group) => (
            <Reveal as="div" key={group.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent2">
                {group.title}
              </h3>
              <ul className="mt-3">
                {group.items.map((w) => (
                  <WineRow key={`${w.producer}-${w.region}`} w={w} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Ask your server about our reds, rosés, and rotating by-the-glass pours. Prices shown as glass / bottle.
        </p>
      </div>
    </section>
  );
}
