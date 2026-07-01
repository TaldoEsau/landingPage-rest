import { faqs } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/site/Reveal";

export function Faqs() {
  return (
    <section id="faqs" className="relative border-t border-line/60 bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader eyebrow="FAQs" title="Good to know" align="center" />

        <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-ink/40">
          {faqs.map((f, i) => (
            <Reveal as="div" key={f.q} delay={i * 50}>
              <details className="group px-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left">
                  <span className="font-display text-lg font-medium text-text">{f.q}</span>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform duration-300 group-open:rotate-45">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-[15px] leading-relaxed text-muted">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
