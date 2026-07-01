import { gift, site } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { FireflyMark } from "@/components/site/icons";

export function GiftCards() {
  return (
    <section id="gift" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="Gift Cards" title={gift.intro} intro={gift.body} />

          <Reveal as="div" delay={80}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.reservationsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink shadow-glow transition-transform duration-200 hover:scale-[1.03]"
              >
                Buy a gift card
              </a>
              <a
                href={site.reservationsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-text/20 px-7 py-3.5 text-sm font-semibold text-text transition-colors hover:bg-text/5"
              >
                Check a balance
              </a>
            </div>
          </Reveal>

          <Reveal as="div" delay={140}>
            <div className="mt-8 rounded-xl border border-line bg-surface/50 p-5">
              <h3 className="font-display text-base font-semibold text-accent2">{gift.legacyTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{gift.legacyBody}</p>
            </div>
            <p className="mt-6 font-display text-lg italic text-text">{gift.thanks}</p>
          </Reveal>
        </div>

        {/* Gift card visual */}
        <Reveal className="flex justify-center">
          <div className="relative aspect-[1.6/1] w-full max-w-md rotate-[-3deg] overflow-hidden rounded-2xl bg-gradient-to-br from-accent via-[#d9702c] to-[#7a3a12] p-6 shadow-2xl ring-1 ring-white/10 transition-transform duration-500 hover:rotate-0">
            <div className="grain absolute inset-0" />
            <div className="relative flex h-full flex-col justify-between text-ink">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FireflyMark className="h-6 w-6" />
                  <span className="font-display text-xl font-semibold">Firefly</span>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70">Gift Card</span>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest opacity-70">Card balance</p>
                <p className="font-display text-5xl font-semibold">$500.00</p>
              </div>
              <div className="flex items-end justify-between">
                <span className="font-mono text-sm tracking-widest opacity-80">•••• •••• •••• 1993</span>
                <span className="text-xs opacity-70">fireflysf.com</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
