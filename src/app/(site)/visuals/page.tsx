import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import ArtGallery, { type Artwork } from "@/components/art/ArtGallery";
import { ART } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Visuals | Daventertainment Inc",
  description:
    "Imagery and illustrations by David Cox of Daventertainment Inc: synthwave, neon cityscapes, psychedelic color and music-inspired portraits, made with Adobe Creative Suite, ArtCraft Suite and AI image and video tools.",
  alternates: { canonical: "/visuals" },
};

const artworks = ART.filter((item): item is Artwork => Boolean(item.src));

export default function VisualsPage() {
  return (
    <>
      <PageIntro label="Visuals" title="Imagery & Illustrations">
        Brand identity, posters and illustration with bold color, strong mood and music running through nearly every
        piece. Open any piece for a closer look.
      </PageIntro>
      <ArtGallery items={artworks} />

      <section aria-labelledby="visuals-cta" className="about-cta mt-16">
        <p className="mb-1.5 font-code-label text-[13px] text-secondary">Next up</p>
        <h2
          id="visuals-cta"
          className="font-display text-headline-lg-mobile leading-[1.1] font-extrabold tracking-tight md:text-headline-lg"
        >
          Need visuals for your brand or product?
        </h2>
        <p className="mt-4 max-w-[52ch] text-body-md text-on-surface-variant md:text-body-lg">
          Logos, posters and illustration, made with Adobe Creative Suite, ArtCraft Suite and AI image tools. Tell me
          what you&apos;re making and I&apos;ll get back to you.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/contact" className="app-cta-pill inline-flex items-center gap-2.5">
            Talk about a project{" "}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
              <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link
            href="/work"
            className="font-code-label text-code-label text-on-surface-variant underline decoration-white/20 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
          >
            See the apps I&apos;ve built →
          </Link>
        </div>
      </section>
    </>
  );
}
