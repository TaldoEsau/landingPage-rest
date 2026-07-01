import { site } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import { InstagramIcon, FacebookIcon } from "@/components/site/icons";

const times = ["5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"];
const parties = ["1 guest", "2 guests", "3 guests", "4 guests", "5 guests", "6 guests"];

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-widest text-muted">{label}</span>
      <div className="relative">
        {children}
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted">
          <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        </svg>
      </div>
    </label>
  );
}

const selectClass =
  "w-full appearance-none rounded-lg border border-line bg-ink px-3.5 py-3 text-sm text-text focus:border-accent focus:outline-none";

export function Reserve() {
  return (
    <section id="reserve" className="relative border-t border-line/60 bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
        {/* Reservation widget */}
        <Reveal as="div">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-8 bg-accent/60" />
            Reservations
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-text sm:text-5xl">
            Make a reservation
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Indoors or outdoors in our little heated parquelette. Book online any time, or call after 3pm
            Tuesday–Saturday if you&rsquo;d rather an entirely human interaction.
          </p>

          <div className="mt-8 rounded-2xl border border-line bg-ink/60 p-6 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Date">
                <input type="date" defaultValue="2026-07-02" className={selectClass} aria-label="Reservation date" />
              </Field>
              <Field label="Time">
                <select defaultValue="7:00 PM" className={selectClass} aria-label="Reservation time">
                  {times.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field label="Party">
                <select defaultValue="2 guests" className={selectClass} aria-label="Party size">
                  {parties.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </Field>
            </div>
            <a
              href={site.reservationsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink shadow-glow transition-transform duration-200 hover:scale-[1.02]"
            >
              Find a table
            </a>
            <p className="mt-4 text-center text-xs font-medium uppercase tracking-widest text-accent2">
              We do not accept groups larger than 6 people
            </p>
          </div>
        </Reveal>

        {/* Contact card */}
        <Reveal as="div" delay={80}>
          <div className="h-full overflow-hidden rounded-2xl border border-line bg-ink/60">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src="/images/storefront.jpg"
                alt="Firefly's blue storefront on 24th Street, with dogs waiting on the bench outside"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            </div>
            <div className="p-8 pt-6">
            <h3 className="font-display text-2xl font-semibold text-text">Find us</h3>

            <dl className="mt-6 space-y-6 text-sm">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-accent">Location</dt>
                <dd className="mt-1 leading-relaxed text-muted">
                  {site.address.line1}<br />
                  {site.address.line2}<br />
                  {site.address.line3}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-widest text-accent">Hours</dt>
                <dd className="mt-1 text-muted">{site.hours}</dd>
              </div>
              <div className="flex gap-10">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-widest text-accent">Phone</dt>
                  <dd className="mt-1">
                    <a href={site.phoneHref} className="text-text transition-colors hover:text-accent">{site.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-widest text-accent">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${site.email}`} className="text-text transition-colors hover:text-accent">{site.email}</a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 border-t border-line pt-6">
              <h4 className="font-display text-lg font-semibold text-text">Sign up for news &amp; updates</h4>
              <form className="mt-3 flex gap-2" aria-label="Newsletter signup">
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  aria-label="Email address"
                  className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
                >
                  Subscribe
                </button>
              </form>

              <div className="mt-6 flex gap-3">
                <a href={site.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-accent/50 text-accent transition-colors hover:bg-accent hover:text-ink">
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a href={site.facebook} aria-label="Facebook" target="_blank" rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-accent/50 text-accent transition-colors hover:bg-accent hover:text-ink">
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
