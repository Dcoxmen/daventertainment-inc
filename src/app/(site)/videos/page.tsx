import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import VideoCard from "@/components/videos/VideoCard";
import { VIDEOS, type Video } from "@/content/catalog";
import { SITE, jsonLd } from "@/content/schema";

export const metadata: Metadata = {
  title: "Videos & Motion Graphics | Daventertainment Inc",
  description:
    "Original videos and motion graphics by David Cox of Daventertainment Inc for product support, brand awareness, marketing and education, made with CapCut, Premiere Pro, HyperFrames, Claude AI, Google Flow, ElevenLabs, Suno and LemonSlice.",
  alternates: { canonical: "/videos" },
};

const CHANNEL = "https://www.youtube.com/channel/UCDCuScou1VMIOx7DCasa76g";

const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;

const videoSchema = (v: Video) => ({
  "@type": "VideoObject",
  name: v.title,
  description: v.description,
  thumbnailUrl: `${SITE}${v.poster}`,
  uploadDate: v.uploadDate,
  duration: isoDuration(v.seconds),
  ...(v.source.type === "file"
    ? { contentUrl: v.source.src.startsWith("/") ? `${SITE}${v.source.src}` : v.source.src }
    : { embedUrl: `https://www.youtube.com/embed/${v.source.id}` }),
});

const PAGE_SCHEMA = { "@context": "https://schema.org", "@graph": VIDEOS.map(videoSchema) };

export default function VideosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(PAGE_SCHEMA)} />
      <PageIntro label="Videos" title="Videos & Motion Graphics">
        Every video here is one I made, in a range of styles and formats built
        for different jobs: product support, brand awareness, marketing media,
        and education. My toolkit includes CapCut, Premiere Pro, HyperFrames,
        Claude AI, Google Flow, ElevenLabs, Suno, and LemonSlice. Fight AI slop
        with quality content.
      </PageIntro>
      <div className="video-grid grid gap-6 md:grid-cols-2">
        {VIDEOS.map((video, i) => (
          <div key={video.slug} className={i === 0 ? "md:col-span-2" : undefined}>
            <VideoCard video={video} lead={i === 0} />
          </div>
        ))}
      </div>

      <section aria-labelledby="videos-cta" className="about-cta mt-16">
        <p className="mb-1.5 font-code-label text-[13px] text-secondary">Next up</p>
        <h2
          id="videos-cta"
          className="font-display text-headline-lg-mobile leading-[1.1] font-extrabold tracking-tight md:text-headline-lg"
        >
          Have a project in mind?
        </h2>
        <p className="mt-4 max-w-[52ch] text-body-md text-on-surface-variant md:text-body-lg">
          Tell me what you&apos;re building, from the app itself to the videos that explain it, and I&apos;ll get
          back to you.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/contact" className="app-cta-pill inline-flex items-center gap-2.5">
            Talk about a project{" "}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
              <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <a
            href={CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-code-label text-code-label text-on-surface-variant underline decoration-white/20 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
          >
            More on the YouTube channel ↗
          </a>
        </div>
      </section>
    </>
  );
}
