import type { Metadata } from "next";
import Link from "next/link";
import AppImage from "@/components/AppImage";
import { notFound } from "next/navigation";
import { APPS, type App } from "@/content/apps";
import { VIDEOS } from "@/content/catalog";
import { PERSON_ID, SITE, jsonLd } from "@/content/schema";

// Describes the app for search and AI answer engines, credited to David.
function appSchema(app: App) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE}/work/${app.slug}`,
    name: app.title,
    description: app.description,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    image: `${SITE}${app.image}`,
    ...(app.url && { url: app.url }),
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    keywords: app.stack.join(", "),
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return APPS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const app = APPS.find((item) => item.slug === slug);
  if (!app) return {};
  return {
    title: `${app.title} | David Cox`,
    description: app.description,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function AppPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const app = APPS.find((item) => item.slug === slug);
  if (!app) notFound();

  const next = APPS[(APPS.indexOf(app) + 1) % APPS.length];
  // Videos on /videos that link back to this app
  const videos = VIDEOS.filter((v) => v.link?.href === `/work/${app.slug}`);
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <article className="grid items-start gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appSchema(app))} />

      <header className="lg:col-start-1">
        <Link href="/work" className="font-code-label text-code-label text-secondary hover:text-primary">
          ← All work
        </Link>
        <p className="mt-8 font-code-label text-code-label uppercase text-primary">{app.client ?? app.kind}</p>
        <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-extrabold tracking-tight text-balance md:text-[48px]">
          {app.title}
        </h1>
        <p className="mt-5 max-w-[65ch] text-body-md text-on-surface-variant md:text-body-lg">{app.description}</p>
      </header>

      {/* Phones: right under the intro. Desktop: the right column, kept in view while the story scrolls. */}
      <aside className="mt-10 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-14">
        <AppImage
          app={app}
          sizes="(max-width: 1024px) 100vw, 640px"
          eager
          className="h-auto w-full rounded-xl border border-white/10 object-cover"
        />
        {app.metric && (
          <p className="mt-6 text-body-lg text-on-surface-variant">
            <span className="font-headline-md text-headline-lg-mobile font-semibold text-primary">{app.metric.value}</span>{" "}
            {app.metric.label}
          </p>
        )}
        <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
          {app.stack.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-white/10 bg-surface-container-high px-3 py-1 font-code-label text-[13px]"
            >
              {item}
            </li>
          ))}
        </ul>
        {videos.length > 0 && (
          <div className="mt-7">
            <p className="font-code-label text-code-label text-on-surface-variant">Watch it in action</p>
            <ul className="mt-2 space-y-1">
              {videos.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/videos#${v.slug}`}
                    className="group inline-flex items-center gap-2 py-1 font-code-label text-[13px] text-secondary transition-colors hover:text-primary"
                  >
                    {v.short} ({clock(v.seconds)})
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1">
                      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>

      <div className="mt-6 lg:col-start-1 lg:mt-0">
        {app.details?.map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-[65ch] text-body-md text-on-surface-variant md:text-body-lg">
            {paragraph}
          </p>
        ))}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href="/contact" className="app-cta-pill">
            Talk about a project
          </Link>
          {app.url && (
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-outline px-5 py-3 font-button text-button transition-colors hover:border-primary hover:text-primary"
            >
              Visit {app.url.replace("https://", "")} ↗
            </a>
          )}
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-14 block border-t border-white/10 pt-6"
        >
          <span className="font-code-label text-code-label text-on-surface-variant">Next project</span>
          <span className="mt-2 flex items-center gap-3 font-headline-md text-headline-md transition-colors group-hover:text-primary">
            {next.title}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-5 shrink-0 transition-transform duration-500 group-hover:translate-x-1">
              <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>
    </article>
  );
}
