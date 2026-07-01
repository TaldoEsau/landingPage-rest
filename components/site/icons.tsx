import type { SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path d="M14 8.5V7c0-.8.5-1 1-1h1.5V3H14c-2 0-3.5 1.4-3.5 3.6V8.5H8.5v3h2V21h3.5v-9.5h2.3l.5-3H14z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FireflyMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 3c2.3 1.6 3.6 3.7 3.6 6.1 0 2.6-1.6 4.4-3.6 5.9-2-1.5-3.6-3.3-3.6-5.9C8.4 6.7 9.7 4.6 12 3z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="12" cy="17.5" r="3.2" fill="currentColor" />
      <circle cx="12" cy="17.5" r="5.5" fill="currentColor" opacity="0.2" />
    </svg>
  );
}
