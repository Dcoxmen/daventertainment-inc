import { existsSync, statSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import AvatarChat from "@/components/AvatarChat";
import PageIntro from "@/components/PageIntro";
import { EDUCATION, EXPERIENCE, FAQ, HEADSHOT, RESUME_FILE, SERVICES, STATS } from "@/content/profile";
import { PERSON_ID, SITE, jsonLd } from "@/content/schema";

export const metadata: Metadata = {
  title: "About | David Cox",
  description:
    "David Cox is a full stack engineer and AI integration specialist with over 20 years of experience and a background in development and design.",
  alternates: { canonical: "/about" },
};

const resumePath = path.join(process.cwd(), "public", RESUME_FILE);
const hasResume = existsSync(resumePath);
const resumeSize = hasResume ? `${(statSync(resumePath).size / 1_000_000).toFixed(1)} MB` : "";

const PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/about`,
      url: `${SITE}/about`,
      name: "About David Cox",
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/about#faq`,
      mainEntity: FAQ.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

const CONTACT_TEXT = "the contact form at daventertainment.com/contact";

// FAQ answers stay plain text (they are also the FAQPage structured data); the contact form mention becomes a link here.
function Answer({ text }: { text: string }) {
  const at = text.indexOf(CONTACT_TEXT);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Link href="/contact" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
        the contact form
      </Link>
      {text.slice(at + CONTACT_TEXT.length)}
    </>
  );
}

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ResumeLink({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a href={`/${RESUME_FILE}`} download className={className}>
      {children}
    </a>
  );
}

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(PAGE_SCHEMA)} />
      <div className="mb-14 grid items-center gap-10 md:mb-16 md:grid-cols-[1fr_320px]">
        <div>
          <PageIntro label="About" title="David Cox">
            Full stack engineer and AI integration specialist with over 20 years
            of experience. I build scalable web platforms, e-commerce systems, and
            AI-powered tools, with a background in development and design, and a
            passion for emerging technology.
          </PageIntro>
          <div className="-mt-6 flex flex-wrap items-center gap-3 md:-mt-8">
            {hasResume && (
              <ResumeLink className="about-btn about-btn-gold">
                Download Resume{" "}
                <span className="font-code-label text-[13px] font-medium opacity-75">PDF · {resumeSize}</span>
              </ResumeLink>
            )}
            <Link href="/contact" className="about-btn about-btn-quiet">
              Get in Touch
            </Link>
          </div>
        </div>
        <AvatarChat headshot={HEADSHOT} />
      </div>

      <ul aria-label="At a glance" className="mb-16 grid gap-4 sm:grid-cols-3">
        {STATS.map(({ value, label, href }) => {
          const body = (
            <span className="block">
              <span className="block font-headline-md text-headline-lg-mobile font-semibold text-primary">{value}</span>
              <span className="mt-1 block text-body-md text-on-surface-variant">{label}</span>
            </span>
          );
          return (
            <li key={label}>
              {href ? (
                <Link href={href} className="about-card">
                  <span className="about-surface flex h-full flex-col justify-between gap-3 p-5">
                    {body}
                    <span className="about-proof">
                      See the app <Arrow />
                    </span>
                  </span>
                </Link>
              ) : (
                <div className="about-surface h-full p-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>

      <section className="mb-16">
        <h2 className="mb-6 font-headline-lg text-headline-lg-mobile md:text-headline-lg">What I do</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {SERVICES.map(({ group, items }) => (
            <div key={group}>
              <h3 className="mb-4 font-code-label text-code-label uppercase text-secondary">{group}</h3>
              <ul className="space-y-3">
                {items.map(({ title, description, proof }) => {
                  const body = (
                    <>
                      <h4 className="font-headline-md font-semibold">
                        <span className="about-title">{title}</span>
                      </h4>
                      <p className="mt-1 max-w-[60ch] text-body-md text-on-surface-variant">{description}</p>
                    </>
                  );
                  return (
                    <li key={title}>
                      {proof ? (
                        <Link href={proof.href} className="about-card">
                          <span className="about-surface block p-5">
                            {body}
                            <span className="about-proof mt-3">
                              See it in {proof.label} <Arrow />
                            </span>
                          </span>
                        </Link>
                      ) : (
                        <div className="about-surface p-5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 max-w-3xl">
        <h2 className="mb-6 font-headline-lg text-headline-lg-mobile md:text-headline-lg">Experience</h2>
        <ol className="space-y-7 border-l border-white/10 pl-6">
          {EXPERIENCE.map(({ role, company, dates, summary }) => (
            <li key={role}>
              <p className="font-code-label text-[13px] text-primary">{dates}</p>
              <h3 className="mt-1 font-headline-md font-semibold">{role}</h3>
              <p className="text-secondary">{company}</p>
              <p className="mt-1 max-w-[68ch] text-body-md text-on-surface-variant">{summary}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-16 max-w-3xl">
        <h2 className="mb-4 font-headline-lg text-headline-lg-mobile md:text-headline-lg">Education</h2>
        <ul className="space-y-2 text-body-md text-on-surface-variant">
          {EDUCATION.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="faq" className="mb-20 max-w-3xl">
        <h2 className="mb-6 font-headline-lg text-headline-lg-mobile md:text-headline-lg">Questions, answered</h2>
        <div className="space-y-3">
          {FAQ.map(({ question, answer }) => (
            <details key={question} className="faq-item">
              <summary className="faq-question">
                <h3 className="font-headline-md font-semibold">{question}</h3>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="faq-icon size-5 shrink-0">
                  <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="faq-answer max-w-[68ch] text-body-md text-on-surface-variant">
                <Answer text={answer} />
              </p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-cta" className="about-cta">
        <p className="mb-1.5 font-code-label text-[13px] text-secondary">Next up</p>
        <h2
          id="about-cta"
          className="font-display text-headline-lg-mobile leading-[1.1] font-extrabold tracking-tight md:text-headline-lg"
        >
          Have a project or a role in mind?
        </h2>
        <p className="mt-4 max-w-[52ch] text-body-md text-on-surface-variant md:text-body-lg">
          Tell me what you&apos;re building or hiring for, and I&apos;ll get back to you.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/contact" className="app-cta-pill inline-flex items-center gap-2.5">
            Talk about a project <Arrow />
          </Link>
          {hasResume && (
            <ResumeLink className="font-code-label text-code-label text-on-surface-variant underline decoration-white/20 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
              Or download my resume <span className="whitespace-nowrap">(PDF · {resumeSize})</span>
            </ResumeLink>
          )}
        </div>
      </section>
    </>
  );
}
