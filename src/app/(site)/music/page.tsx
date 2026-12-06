import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import RadioDial from "@/components/music/RadioDial";

export const metadata: Metadata = {
  title: "Music | Daventertainment Inc",
  description:
    "Daventertainment Radio: twelve original lo-fi, chillhop and funk stations by David Cox, plus custom copyright-free music and soundtracks in any genre for video, apps and live events.",
  alternates: { canonical: "/music" },
};

const CHANNEL = "https://www.youtube.com/channel/UCDCuScou1VMIOx7DCasa76g";

export default function MusicPage() {
  return (
    <>
      <PageIntro label="Music" title="Tune in.">
        Twelve original lo-fi stations from Daventertainment Inc. Turn the dial to listen.
      </PageIntro>
      <RadioDial />

      <section aria-labelledby="music-cta" className="about-cta mt-16">
        <p className="mb-1.5 font-code-label text-[13px] text-secondary">Next up</p>
        <h2
          id="music-cta"
          className="font-display text-headline-lg-mobile leading-[1.1] font-extrabold tracking-tight md:text-headline-lg"
        >
          Need music for your video, app or event?
        </h2>
        <p className="mt-4 max-w-[52ch] text-body-md text-on-surface-variant md:text-body-lg">
          I compose and create copyright-free original music and soundtracks in any style or genre for video, app and
          live event productions. Tell me what you&apos;re making and I&apos;ll get back to you.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/contact" className="app-cta-pill inline-flex items-center gap-2.5">
            Talk about a soundtrack{" "}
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
            Full mixes on the YouTube channel ↗
          </a>
        </div>
      </section>
    </>
  );
}
