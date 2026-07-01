import { desserts, dessertSippers, hotDrinks } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/site/Reveal";

function LeaderRow({ name, price }: { name: string; price: string }) {
  return (
    <div className="leader border-b border-line/50 py-3.5">
      <span className="text-[15px] leading-snug text-text">{name}</span>
      <span className="leader__line" aria-hidden />
      <span className="shrink-0 font-display text-lg font-semibold tabular-nums text-accent">${price}</span>
    </div>
  );
}

export function Dessert() {
  return (
    <section id="dessert" className="relative border-t border-line/60 bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Sweets & Sippers"
          title="Save room for witchy magic"
          intro="Ask your server which desserts are vegan and/or gluten free — you might be surprised."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
          {/* Desserts */}
          <Reveal as="div">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent2">Desserts</h3>
            <div className="mt-4">
              {desserts.map((d) => (
                <LeaderRow key={d.name} name={d.name} price={d.price} />
              ))}
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-base font-semibold text-text">{hotDrinks.coffee.label}</h4>
                <p className="mt-1 text-sm text-muted">
                  {hotDrinks.coffee.note} · <span className="text-accent">${hotDrinks.coffee.price}</span>
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-semibold text-text">{hotDrinks.tea.label}</h4>
                <p className="mt-1 text-sm text-muted">
                  {hotDrinks.tea.note} · <span className="text-accent">${hotDrinks.tea.price}</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Image + sippers */}
          <Reveal as="div" delay={80}>
            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <img
                src="/images/dessert.jpg"
                alt="Firefly cheesecake with chocolate drizzle, spiced crumble and a torched meringue"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent2">
              Dessert Sippers
            </h3>
            <ul className="mt-3">
              {dessertSippers.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 border-b border-line/50 py-2.5">
                  <span className="text-sm leading-snug text-text">{s.name}</span>
                  <span className="shrink-0 font-display font-semibold tabular-nums text-accent">${s.price}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
