"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Music", href: "/music" },
  { label: "Visuals", href: "/visuals" },
  { label: "Videos", href: "/videos" },
  { label: "Studio", href: "/studio" },
];

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

// Past the home intro, story text scrolls under the header.
const pastIntro = () => window.scrollY > window.innerHeight * 0.6;

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const home = pathname === "/";
  const solid = !home || open;
  const scrim = useSyncExternalStore(subscribeToScroll, pastIntro, () => false) && home && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors ${
        solid ? "border-b border-white/10 bg-background/90 backdrop-blur-xl" : ""
      }`}
    >
      {/* Home keeps the 3D in view: a soft fade instead of a solid bar, so story text never runs under the logo. */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-linear-to-b from-background via-background/80 to-transparent transition-opacity duration-500 short:h-20 ${
          scrim ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="flex items-center justify-between px-4 py-3 md:px-12 md:py-4 short:py-2">
        <Link href="/" onClick={close} className="flex items-center gap-3">
          <Image
            src="/Daventertainment-logo.png"
            alt="Daventertainment Inc logo"
            width={40}
            height={40}
            loading="eager"
          />
          <span className="hidden font-headline-md font-semibold sm:block">
            Daventertainment Inc
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
              className="font-code-label text-code-label text-on-surface transition-colors hover:text-primary aria-[current=page]:text-primary"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            onClick={close}
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`rounded-lg px-4 py-2.5 font-button text-sm font-semibold transition-opacity ${
              // Home and /contact have their own filled gold button; this one steps back there
              home || pathname === "/contact"
                ? "border border-primary/60 text-primary"
                : "bg-primary text-on-primary hover:opacity-85"
            }`}
          >
            Hire Me
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 lg:hidden"
          >
            <span className={`h-0.5 w-5 bg-on-surface transition-transform ${open ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-on-surface transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/10 px-4 py-2 lg:hidden">
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className="block py-3 font-headline-md text-headline-md text-on-surface"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
