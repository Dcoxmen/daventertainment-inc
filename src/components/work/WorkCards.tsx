"use client";

import Link from "next/link";
import AppImage from "@/components/AppImage";
import type { App } from "@/content/apps";

const canTilt = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Tilt, glare and image drift for a card, like the /visuals tiles. x and y are the pointer position over it, 0 to 1. */
function onMove(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || !canTilt()) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
  el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
  el.style.setProperty("--gx", `${x * 100}%`);
  el.style.setProperty("--gy", `${y * 100}%`);
  el.style.setProperty("--px", `${(0.5 - x) * 3}%`);
  el.style.setProperty("--py", `${(0.5 - y) * 3}%`);
}

function onLeave(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  for (const prop of ["--rx", "--ry", "--px", "--py"]) el.style.removeProperty(prop);
}

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function WorkCards({ apps }: { apps: App[] }) {
  return (
    <ul className="work-grid grid gap-6 md:grid-cols-2">
      {apps.map((app, i) => (
        <li key={app.slug}>
          <Link href={`/work/${app.slug}`} className="work-card" onPointerMove={onMove} onPointerLeave={onLeave}>
            <div className="work-surface">
              <div className="work-media">
                <div className="work-zoom">
                  <AppImage app={app} sizes="600px" eager={i < 2} className="block h-auto w-full object-cover" />
                </div>
                <span className="work-glare" aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-1.5 font-code-label text-[13px] text-secondary">{app.client ?? app.kind}</p>
                <h2 className="font-headline-md text-headline-md text-balance">
                  <span className="work-title">{app.title}</span>
                </h2>
                <p className="mt-3 max-w-[60ch] text-body-md text-on-surface-variant">{app.summary}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  {app.metric && (
                    <p className="mr-2 text-body-md text-on-surface-variant">
                      <span className="font-headline-md text-headline-md font-semibold text-primary">{app.metric.value}</span>{" "}
                      {app.metric.label}
                    </p>
                  )}
                  {app.stack.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-surface-container-high px-2.5 py-0.5 font-code-label text-[13px] text-on-surface-variant"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        </li>
      ))}

      <li>
        <Link href="/contact" className="work-card work-card-cta" onPointerMove={onMove} onPointerLeave={onLeave}>
          <div className="work-surface justify-center p-8 md:p-10">
            <p className="mb-1.5 font-code-label text-[13px] text-secondary">Next up</p>
            <h2 className="font-display text-headline-lg-mobile leading-[1.1] font-extrabold tracking-tight md:text-headline-lg">
              Your project here.
            </h2>
            <p className="mt-4 max-w-[46ch] text-body-md text-on-surface-variant md:text-body-lg">
              Have an app, a store or a data problem like these? Tell me what you&apos;re building and I&apos;ll get back to you.
            </p>
            <span className="work-cta-pill mt-8">
              Talk about a project <Arrow />
            </span>
          </div>
        </Link>
      </li>
    </ul>
  );
}
