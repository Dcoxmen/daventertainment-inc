"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { APPS, type App } from "@/content/apps";
import { ERAS, type Era } from "@/content/story";
import { RESUME_FILE } from "@/content/profile";
import { usePlayer } from "@/components/player/PlayerProvider";
import type { BadgeState } from "./BadgeScene";
import { stateFor } from "./keyframes";
import { COMPACT_QUERY, NARROW_QUERY, TINY_QUERY, WIDE_QUERY, input } from "./interaction";
import CreatorButtons from "./CreatorButtons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BadgeScene = dynamic(() => import("./BadgeScene"), { ssr: false });

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Checked once: each check opens a WebGL context, and browsers cap how many exist.
let webglSupported: boolean | undefined;

function canRunExperience() {
  if (window.matchMedia(REDUCED_MOTION).matches) return false;
  webglSupported ??= !!document.createElement("canvas").getContext("webgl2");
  return webglSupported;
}

// The 3D frame has four image slots, one per app in this list.
const FRAME_APPS = APPS.slice(0, 4);

type Section =
  | { kind: "intro" }
  | { kind: "era"; era: Era; number: number }
  | { kind: "app"; app: App; shot: number; era: Era; index: number; count: number }
  | { kind: "contact" };

// Each chapter is followed by the apps built in it (Era.apps in story.ts).
const SECTIONS: Section[] = [
  { kind: "intro" },
  ...ERAS.flatMap((era, i): Section[] => {
    const apps = (era.apps ?? []).flatMap((slug) => FRAME_APPS.filter((app) => app.slug === slug));
    return [
      { kind: "era", era, number: i + 1 },
      ...apps.map((app, index) => ({
        kind: "app" as const,
        app,
        shot: FRAME_APPS.indexOf(app),
        era,
        index,
        count: apps.length,
      })),
    ];
  }),
  { kind: "contact" },
];

// Section heights in viewport units. The badge timeline uses the same scale,
// and each change finishes as its section reaches the top of the screen.
const HEIGHT_VH: Record<Section["kind"], number> = { intro: 100, era: 150, app: 120, contact: 100 };
const TRANSITION_VH = 85;

// The rail names each chapter; the years stay in the chapter text.
const RAIL = [
  ...SECTIONS.flatMap((section, index) =>
    section.kind === "era" ? [{ label: section.era.title.replace(/^The /, ""), section: index }] : []
  ),
  { label: "Contact", section: SECTIONS.length - 1 },
];

// Where each rail stop falls on the progress bar (story progress runs from the
// top of the page to one screen before the end).
const SECTION_TOPS = SECTIONS.map((_, i) => SECTIONS.slice(0, i).reduce((sum, s) => sum + HEIGHT_VH[s.kind], 0));
const SCROLL_VH = SECTION_TOPS[SECTIONS.length - 1] + HEIGHT_VH.contact - 100;
const TICKS = RAIL.map(({ section }) => SECTION_TOPS[section] / SCROLL_VH);

function stateKey(section: Section) {
  if (section.kind === "era") return section.era.id;
  if (section.kind === "app") return "work";
  return section.kind;
}

function marker(section: Section) {
  if (section.kind === "era" || section.kind === "app") return `${section.era.year} · ${section.era.title}`;
  return section.kind === "intro" ? "Welcome" : "Contact";
}

// Phones have room for only the year.
function shortMarker(section: Section) {
  return section.kind === "era" || section.kind === "app" ? section.era.year : "";
}

const ACCENTS: Record<Era["accent"], string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
};

// Buttons sit inside the story text, which has a dark shadow for legibility over the 3D.
const NO_SHADOW = "[text-shadow:none]";
const ARROW = "ml-1.5 inline-block transition-transform group-hover:translate-x-1";
const GOLD_BUTTON = `${NO_SHADOW} rounded-lg bg-primary px-6 py-3.5 short:px-5 short:py-2.5 font-button text-button text-on-primary transition-[opacity,transform] hover:-translate-y-0.5 hover:opacity-85 active:translate-y-0`;
const OUTLINE_BUTTON = `${NO_SHADOW} rounded-lg border border-outline px-6 py-3.5 short:px-5 short:py-2.5 font-button text-button text-on-surface transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-primary hover:text-primary active:translate-y-0`;

const BODY = "mt-4 text-body-md text-on-surface wide:mt-5 wide:text-body-lg short:mt-2 short:text-[14px] short:leading-normal";
const LABEL = "font-code-label text-code-label uppercase";

// The year rolls over from the previous chapter's year, digit by digit, like an odometer.
// Each column clips one character; the previous character (drawn by CSS, so it never shows
// up in the page text) sits above it and scrolls away.
function RollingYear({ year, previous, animated }: { year: string; previous: string; animated: boolean }) {
  if (!animated) return year;
  return (
    <>
      <span className="sr-only">{year}</span>
      <span aria-hidden className="inline-flex">
        {[...year].map((char, i) => (
          <span key={i} className="inline-block h-[1em] overflow-hidden">
            <span
              data-roll
              data-prev={previous[i] ?? ""}
              className="relative block before:absolute before:bottom-full before:left-1/2 before:-translate-x-1/2 before:content-[attr(data-prev)]"
            >
              {char}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

function EraCopy({ era, number, animated }: { era: Era; number: number; animated: boolean }) {
  return (
    <>
      <p className={`${LABEL} ${ACCENTS[era.accent]}`}>
        Chapter {String(number).padStart(2, "0")} · {era.title}
      </p>
      <h2 className="mt-2 font-display text-[72px] leading-none font-extrabold tracking-tight wide:text-[140px] short:mt-1 short:text-[44px] compact:text-[56px] tiny:text-[34px]">
        <RollingYear year={era.year} previous={ERAS[number - 2]?.year ?? ""} animated={animated} />
      </h2>
      <p className="mt-3 font-display text-[19px] leading-snug font-semibold wide:mt-4 wide:text-[25px] short:mt-1 short:text-[15px] compact:mt-2 compact:text-[17px] tiny:text-[14px]">
        {era.hook}
      </p>
      <span
        data-rule
        aria-hidden
        className={`mt-3 block h-[2px] w-14 origin-left rounded-full bg-current wide:mt-4 short:mt-2 compact:mt-2 tiny:hidden ${ACCENTS[era.accent]}`}
      />
      <p className="mt-3 text-body-md text-on-surface wide:mt-4 wide:text-body-lg short:mt-2 short:text-[13px] short:leading-[1.4] compact:mt-2 compact:text-[15px] compact:leading-[1.45] tiny:leading-[1.35]">
        {era.body}
      </p>
      <ul className="mt-4 hidden flex-wrap gap-2 wide:flex short:hidden" aria-label="Skills">
        {era.skills.map((skill) => (
          <li
            key={skill}
            data-skill
            className="rounded-md border border-white/15 bg-background/50 px-2 py-0.5 font-code-label text-[12px] text-on-surface-variant wide:text-[13px]"
          >
            {skill}
          </li>
        ))}
      </ul>
      {era.links && <CreatorButtons />}
      {era.links && (
        <nav aria-label="Creative work" className="mt-5 hidden flex-wrap gap-3 wide:flex short:mt-3 short:gap-2 tiny:hidden">
          {era.links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`group ${NO_SHADOW} rounded-lg border border-outline px-4 py-2.5 font-button text-sm font-semibold transition-colors hover:border-primary hover:text-primary short:px-3 short:py-1.5`}
            >
              {label}
              <span className={ARROW}>→</span>
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}

function AppCopy({ app, era, index, count }: { app: App; era: Era; index: number; count: number }) {
  return (
    <>
      <p className={`${LABEL} text-primary`}>
        {era.title} · Featured app{count > 1 ? ` ${index + 1} of ${count}` : ""}
      </p>
      {app.client && <p className="mt-3 font-code-label text-[13px] text-secondary short:mt-1">{app.client}</p>}
      <h2 className="mt-1 font-display text-[34px] leading-[1.08] font-extrabold tracking-tight wide:text-[52px] short:text-[26px]">
        {app.title}
      </h2>
      <p className={BODY}>{app.description}</p>
      {app.metric && (
        <p className="mt-4 font-headline-md text-headline-md short:mt-2 short:text-[18px]">
          <span data-count className="text-primary tabular-nums">
            {app.metric.value}
          </span>{" "}
          {app.metric.label}
        </p>
      )}
      {app.nda && (
        <p className="mt-4 font-code-label text-[13px] text-on-surface-variant">
          Under NDA · Details on request
        </p>
      )}
      <Link
        href={`/work/${app.slug}`}
        className={`group mt-5 inline-block ${NO_SHADOW} font-button text-button text-primary hover:underline short:mt-2`}
      >
        View project<span className={ARROW}>→</span>
      </Link>
    </>
  );
}

// Chapter text fades with opacity only (never visibility), so screen readers and the
// keyboard can always reach it; while faded out it ignores the pointer.
function syncPointer(copy: HTMLElement) {
  copy.style.pointerEvents = Number(gsap.getProperty(copy, "opacity")) > 0.5 ? "" : "none";
}

// Builds the entrance for one chapter's text: the block fades in, then the year rolls,
// the rule draws, the skill tags pop in one by one and any metric counts up.
// Scrubbed by scroll, so it plays backwards when you scroll back.
function entrance(copy: HTMLElement, from: gsap.TweenVars, trigger: ScrollTrigger.Vars) {
  const enter = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { ...trigger, scrub: true } });
  copy.style.pointerEvents = "none";
  enter.fromTo(copy, { opacity: 0, ...from }, { opacity: 1, y: 0, duration: 1, onUpdate: () => syncPointer(copy) }, 0);

  const rolls = copy.querySelectorAll("[data-roll]");
  if (rolls.length) enter.fromTo(rolls, { yPercent: 100 }, { yPercent: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" }, 0.1);

  const rule = copy.querySelector("[data-rule]");
  if (rule) enter.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.out" }, 0.35);

  const skills = copy.querySelectorAll("[data-skill]");
  if (skills.length) {
    enter.fromTo(
      skills,
      { opacity: 0, y: 8, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.25, stagger: 0.3 / skills.length, ease: "back.out(2.5)" },
      0.45
    );
  }

  const count = copy.querySelector<HTMLElement>("[data-count]");
  const match = count?.textContent?.match(/^(\d+)(.*)$/);
  if (count && match) {
    const total = Number(match[1]);
    const tally = { value: 0 };
    enter.to(
      tally,
      {
        value: total,
        duration: 0.55,
        ease: "power2.out",
        onUpdate: () => {
          count.textContent = `${Math.round(tally.value)}${match[2]}`;
        },
      },
      0.35
    );
  }
}

export default function Experience() {
  const root = useRef<HTMLDivElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const badge = useRef<BadgeState>(stateFor("intro", true));
  const [sceneReady, setSceneReady] = useState(false);
  const [chapter, setChapter] = useState(0);
  const animated = useSyncExternalStore(subscribeToMotion, canRunExperience, () => false);
  const router = useRouter();
  // The site-wide radio: muffled at the top of the story, opening up as you scroll.
  const sound = usePlayer();
  const setSoundProgress = sound.setFilter;
  useEffect(() => () => setSoundProgress(null), [setSoundProgress]);

  // The 3D "Now" badges navigate without a full page load, so the radio keeps playing.
  useEffect(() => {
    input.navigate = (href) => router.push(href);
  }, [router]);

  useGSAP(
    () => {
      if (!animated) return;

      const smooth = new Lenis();
      lenis.current = smooth;
      const tick = (time: number) => smooth.raf(time * 1000);
      smooth.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const media = gsap.matchMedia();
      // compact and tiny only rebuild the timeline when they change (keyframes.ts reads them).
      media.add({ desktop: WIDE_QUERY, mobile: NARROW_QUERY, compact: COMPACT_QUERY, tiny: TINY_QUERY }, (context) => {
        const desktop = !!context.conditions?.desktop;
        Object.assign(badge.current, stateFor("intro", desktop));

        const story = gsap.timeline({
          defaults: { ease: "power1.inOut", duration: TRANSITION_VH },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: ({ progress }) => {
              setSoundProgress(progress);
              if (progressBar.current) progressBar.current.style.transform = `scaleX(${progress})`;
            },
          },
        });
        let top = 0;
        SECTIONS.forEach((section, index) => {
          const at = top - TRANSITION_VH;
          top += HEIGHT_VH[section.kind];
          if (index === 0) return;
          const target: Partial<BadgeState> = stateFor(stateKey(section), desktop, section.kind === "app" ? section.shot : 0);
          if (section.kind !== "app") {
            // Keep the last app's image while the frame fades out.
            delete target.shot;
          } else if (SECTIONS[index - 1].kind !== "app") {
            // Coming from a chapter, the frame fades in already showing this app.
            story.set(badge.current, { shot: section.shot }, at);
            delete target.shot;
          }
          story.to(badge.current, target, at);
        });

        gsap.utils.toArray<HTMLElement>("[data-copy]").forEach((copy) => {
          const section = copy.closest("[data-chapter]");
          if (desktop) {
            entrance(copy, { y: 60 }, { trigger: section, start: "top 70%", end: "top 20%" });
          } else {
            // Phones: the 3D objects fill the lower half, so the text must not slide up
            // through them. The y offset cancels the scroll, so the text fades in already
            // in its final place at the top, after the previous chapter's text has left.
            entrance(
              copy,
              { y: () => -0.4 * window.innerHeight },
              { trigger: section, start: "top 40%", end: "top top", invalidateOnRefresh: true }
            );
          }
          fadeOut(copy, section);
        });

        return () => story.scrollTrigger?.kill();
      });

      function fadeOut(copy: HTMLElement, section: Element | null) {
        gsap.fromTo(
          copy,
          { opacity: 1, y: 0 },
          {
            opacity: 0,
            y: -60,
            ease: "none",
            immediateRender: false,
            onUpdate: () => syncPointer(copy),
            // From the moment the sticky text starts to scroll away
            scrollTrigger: { trigger: section, start: "bottom bottom", end: "bottom 60%", scrub: true },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onToggle: ({ isActive }) => {
            if (isActive) setChapter(Number(section.dataset.chapter));
          },
        });
      });

      // A keyboard user tabbing into a chapter's links brings that chapter on screen.
      const onFocus = (event: FocusEvent) => {
        const section = (event.target as HTMLElement).closest<HTMLElement>("[data-chapter]");
        // After the browser's own scroll-into-view, which would leave the text mid-fade.
        if (section) requestAnimationFrame(() => smooth.scrollTo(section, { immediate: true, force: true }));
      };
      root.current?.addEventListener("focusin", onFocus);

      return () => {
        root.current?.removeEventListener("focusin", onFocus);
        media.revert();
        gsap.ticker.remove(tick);
        smooth.destroy();
        lenis.current = null;
      };
    },
    { scope: root, dependencies: [animated, setSoundProgress] }
  );

  function jumpTo(index: number) {
    const target = root.current?.querySelector<HTMLElement>(`[data-chapter="${index}"]`);
    if (target) lenis.current?.scrollTo(target, { duration: 2 });
  }

  const railActive = RAIL.findLastIndex(({ section }) => section <= chapter && chapter > 0);
  const soundLabel = { off: "Listen", loading: "Tuning…", on: "Sound on" }[sound.status];

  return (
    <div ref={root} className="relative text-on-surface">
      {animated && (
        <div
          aria-hidden
          className={`fixed inset-0 transition-opacity duration-1000 ${sceneReady ? "opacity-100" : "opacity-0"}`}
        >
          <BadgeScene state={badge} onReady={() => setSceneReady(true)} />
        </div>
      )}

      <main className="relative z-10">
        {SECTIONS.map((section, index) => {
          if (section.kind === "intro") {
            return (
              <section
                key="intro"
                data-chapter={index}
                style={animated ? { height: `${HEIGHT_VH.intro}vh` } : undefined}
                className="flex min-h-svh items-start px-4 pt-28 wide:items-center wide:px-12 wide:pt-0 short:items-start short:pt-16 short:pb-12"
              >
                <div className="grid w-full grid-cols-1 items-center gap-10 wide:grid-cols-2 short:gap-6 tiny:grid-cols-[3fr_2fr]">
                  <div className="max-w-xl">
                    <p className="mb-5 font-code-label text-[13px] uppercase text-primary wide:text-code-label short:mb-2">
                      David Cox · Daventertainment Inc
                    </p>
                    <h1 className="font-display text-[44px] leading-[1.05] font-extrabold tracking-tight wide:text-[76px] short:text-[34px]">
                      Where code meets craft.
                    </h1>
                    <p className="mt-5 text-pretty text-body-md text-on-surface-variant wide:mt-6 wide:text-body-lg short:mt-3 short:text-[14px] short:leading-normal">
                      Full stack engineer and AI integration specialist with over 20 years of experience
                      building SaaS platforms, Next.js applications, and AI-powered systems.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3 wide:mt-8 short:mt-4">
                      <Link href="/contact" className={GOLD_BUTTON}>
                        Start a project
                      </Link>
                      <Link href="/work" className={OUTLINE_BUTTON}>
                        See work
                      </Link>
                    </div>
                    {animated && (
                      <p aria-hidden className="mt-8 hidden font-code-label text-[12px] text-on-surface-variant pointer-fine:wide:block short:hidden">
                        Scroll for the story · drag the badge to spin it
                      </p>
                    )}
                  </div>
                  <Image
                    src="/badge-face.webp"
                    alt=""
                    width={520}
                    height={520}
                    priority
                    className={`mx-auto w-[62vw] max-w-[520px] transition-opacity duration-1000 wide:w-full ${
                      sceneReady ? "opacity-0" : ""
                    }`}
                  />
                </div>
              </section>
            );
          }

          const copy =
            section.kind === "era" ? (
              <EraCopy era={section.era} number={section.number} animated={animated} />
            ) : section.kind === "app" ? (
              <AppCopy app={section.app} era={section.era} index={section.index} count={section.count} />
            ) : (
              <>
                <p className={`${LABEL} text-primary`}>Contact</p>
                <h2 className="mt-2 font-display text-[44px] leading-[1.05] font-extrabold tracking-tight wide:text-[76px] short:text-[40px]">
                  Let&apos;s build something.
                </h2>
                <p className={BODY}>
                  Full stack engineering, AI integration, and creative work. Tell me about your project,
                  or the role you&apos;re hiring for.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 short:mt-4">
                  <Link href="/contact" className={GOLD_BUTTON}>
                    Start a project
                  </Link>
                  <Link href="/work" className={OUTLINE_BUTTON}>
                    See work
                  </Link>
                </div>
                <a
                  href={`/${RESUME_FILE}`}
                  download
                  className={`group mt-5 inline-block ${NO_SHADOW} font-code-label text-[13px] text-on-surface-variant underline-offset-4 hover:text-primary hover:underline short:mt-3`}
                >
                  Hiring? Download my resume (PDF)<span className={ARROW}>↓</span>
                </a>
              </>
            );

          return (
            <section
              key={index}
              data-chapter={index}
              style={animated ? { height: `${HEIGHT_VH[section.kind]}vh` } : undefined}
              className={animated ? "relative" : "border-l border-white/10 px-4 py-14 wide:ml-12 wide:px-10"}
            >
              <div
                className={
                  animated
                    ? "sticky top-0 flex h-svh items-start px-4 pt-24 wide:items-center wide:px-12 wide:pt-0 short:items-start short:pt-[60px] short:pb-10 compact:pt-[72px]"
                    : ""
                }
              >
                <div
                  data-copy={animated ? "" : undefined}
                  className={`max-w-md [text-shadow:0_2px_16px_rgba(3,7,18,0.95)] lg:max-w-lg ${
                    section.kind !== "era"
                      ? "short:max-w-[48vw]"
                      : section.era.id === "scale"
                        ? "short:max-w-[40vw] tiny:max-w-[42vw]"
                        : section.era.id === "creator"
                          ? "short:max-w-[52vw] tiny:max-w-[54vw]"
                          : "short:max-w-[44vw] tiny:max-w-[52vw]"
                  }`}
                >
                  {copy}
                </div>
              </div>
            </section>
          );
        })}
      </main>

      {animated && (
        <>
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 grid grid-cols-[1fr_auto] items-end gap-4 whitespace-nowrap px-4 pb-5 font-code-label text-[13px] wide:px-12 short:pb-3 xl:grid-cols-[1fr_auto_1fr]">
            <p key={chapter} className="text-on-surface-variant motion-safe:animate-[rise_0.5s_ease-out] short:invisible">
              <span className="hidden wide:inline">{marker(SECTIONS[chapter])}</span>
              <span className="wide:hidden">{shortMarker(SECTIONS[chapter])}</span>
            </p>

            <nav aria-label="Story chapters" className="pointer-events-auto hidden gap-0.5 xl:flex">
              {RAIL.map(({ label, section }, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => jumpTo(section)}
                  aria-current={i === railActive ? "step" : undefined}
                  className="group -my-2 py-2 text-on-surface-variant transition-colors hover:text-primary aria-[current=step]:text-primary"
                >
                  <span className="block rounded px-2 py-1 group-aria-[current=step]:bg-primary/15">{label}</span>
                </button>
              ))}
            </nav>

            <div className="pointer-events-auto flex items-center gap-4 justify-self-end wide:gap-6">
              <button
                type="button"
                onClick={sound.toggle}
                aria-pressed={sound.status !== "off"}
                className="-my-3 py-3 text-on-surface transition-colors hover:text-primary aria-pressed:text-primary"
              >
                ♪ {soundLabel}
              </button>
              <Link href="/work" className="group -my-3 inline-block py-3 text-on-surface hover:text-primary">
                Skip to work<span className={ARROW}>→</span>
              </Link>
            </div>
          </div>

          {/* Story progress, with a tick at each chapter on the rail. */}
          <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-[3px] bg-white/10">
            <div
              ref={progressBar}
              className="h-full origin-left bg-primary shadow-[0_0_10px_rgba(212,176,106,0.8)]"
              style={{ transform: "scaleX(0)" }}
            />
            {TICKS.map((at, i) => (
              <span
                key={at}
                className={`absolute top-1/2 size-[5px] -translate-1/2 rounded-full transition-colors duration-500 ${
                  i <= railActive ? "bg-primary" : "bg-white/35"
                }`}
                style={{ left: `${at * 100}%` }}
              />
            ))}
          </div>
        </>
      )}

    </div>
  );
}
