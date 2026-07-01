import { site, nav } from "@/lib/content";
import { InstagramIcon, FacebookIcon, FireflyMark } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <FireflyMark className="h-7 w-7 text-accent" />
            <div className="leading-none">
              <div className="font-display text-2xl font-semibold text-accent">Firefly</div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.35em] text-muted">Restaurant</div>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Sustainability of body and planet is our primary goal when choosing ingredients. Good times
            are our primary goal for everything else.
          </p>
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

        <nav aria-label="Footer">
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-sm text-muted transition-colors hover:text-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Visit</h3>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-muted">
            <div>{site.address.line1}</div>
            <div>{site.address.line3}</div>
          </address>
          <div className="mt-4 space-y-1 text-sm text-muted">
            <div>{site.hours}</div>
            <a href={site.phoneHref} className="block text-text transition-colors hover:text-accent">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="block text-text transition-colors hover:text-accent">{site.email}</a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-center text-xs text-muted sm:flex-row sm:text-left">
          <p>
            {site.fullName}, {site.address.line1}, {site.city}, CA 94114 · {site.phone}
          </p>
          <p>© {new Date().getFullYear()} Firefly Restaurant. Made with a little witchy magic.</p>
        </div>
      </div>
    </footer>
  );
}
