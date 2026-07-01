import { menu, menuNotes } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/site/Reveal";

const gallery = [
  { src: "/images/menu-1.jpg", label: "From the garden", alt: "Quinoa-stuffed zucchini with chickpea stew and yogurt" },
  { src: "/images/menu-2.jpg", label: "Roasted & smoky", alt: "Roasted squash with lentils, sage, cranberries and pecans" },
  { src: "/images/menu-3.jpg", label: "Fresh & fried", alt: "Cornmeal-fried vegetables over black beans with pesto" },
];

function LeaderRow({ name, price }: { name: string; price: string }) {
  return (
    <div className="leader border-b border-line/50 py-3.5">
      <span className="text-[15px] leading-snug text-text">{name}</span>
      <span className="leader__line" aria-hidden />
      <span className="shrink-0 font-display text-lg font-semibold tabular-nums text-accent">${price}</span>
    </div>
  );
}

export function Menu() {
  return (
    <section id="menu" className="relative border-t border-line/60 bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Dinner Menu"
          title="What's cooking tonight"
          intro="The menu shifts with the seasons and the market — here's a taste of what's been coming out of the kitchen lately."
        />

        {/* Food gallery */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 90}>
              <figure className="group relative aspect-square overflow-hidden rounded-2xl ring-1 ring-line">
                <img
                  src={g.src}
                  alt={g.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <figcaption className="absolute bottom-4 left-4 font-display text-lg font-medium text-text">
                  {g.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Menu list */}
        <div className="mt-16 space-y-14">
          {menu.map((section) => (
            <Reveal as="div" key={section.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent2">
                {section.title}
              </h3>
              <div className="mt-4 grid gap-x-14 sm:grid-cols-2">
                {section.items.map((item) => (
                  <LeaderRow key={item.name} name={item.name} price={item.price} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Notes */}
        <Reveal as="div" className="mt-14 rounded-2xl border border-line bg-ink/40 p-6 sm:p-8">
          <ul className="space-y-3 text-sm leading-relaxed text-muted">
            {menuNotes.map((note) => (
              <li key={note} className="flex gap-3">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {note}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
