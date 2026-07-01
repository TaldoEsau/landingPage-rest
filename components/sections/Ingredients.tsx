import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/site/Reveal";

const values = [
  {
    title: "Seasonal & local",
    body: "We choose ingredients with the sustainability of body and planet as our primary goal — picked at their peak from California growers.",
  },
  {
    title: "Vegan & GF friendly",
    body: "Much of the menu can go vegan, and nearly all of it gluten free. Other dietary needs are welcome with a little notice.",
  },
  {
    title: "Good for the neighborhood",
    body: "We donate 10% of Wednesday sales to the Palestine Children's Relief Fund. Come eat something yummy and do something good.",
  },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="relative border-t border-line/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-2xl ring-1 ring-line">
              <img
                src="/images/ingredients.jpg"
                alt="The hand-lettered Firefly sign and sidewalk chalkboard on 24th Street"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeader
              eyebrow="Ingredients"
              title="What we cook, and why it matters"
              intro="Sustainability of body and planet is our primary goal when choosing ingredients. Good times are our primary goal for everything else."
            />
            <div className="mt-10 space-y-4">
              {values.map((v, i) => (
                <Reveal as="div" key={v.title} delay={i * 90}>
                  <div className="rounded-xl border border-line bg-surface/50 p-5">
                    <h3 className="font-display text-lg font-semibold text-text">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
