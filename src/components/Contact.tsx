"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

const EMAIL = "davedvst@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const TOPICS = [
  { id: "project", label: "A project", hint: "What you're building, your timeline and a rough budget." },
  { id: "role", label: "A role", hint: "The company, the role and a link to the posting." },
  { id: "other", label: "Something else", hint: "Whatever's on your mind." },
] as const;
type Topic = (typeof TOPICS)[number]["id"];

const FACTS = [
  "Over 20 years of full-stack and AI work",
  "Based in Tustin, California",
  "Open to contract projects and full-time roles",
];

const FIELD = "glass-input w-full rounded-lg px-4 py-3.5 text-on-surface";
const LABEL = "mb-2 block font-code-label text-code-label text-on-surface-variant";

type Status = "idle" | "sending" | "sent" | "error";
type Sent = { name: string; email: string };

const Arrow = ({ external = false }: { external?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
    <path
      d={external ? "M5 11l6-6M6 5h5v5" : "M3 8h9.5M8.5 4l4 4-4 4"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }
  return (
    <button type="button" onClick={copy} className="contact-chip" aria-live="polite">
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

export default function Contact({ resume }: { resume?: { href: string; size: string } }) {
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState<Topic>("project");
  const [sent, setSent] = useState<Sent | null>(null);
  const confirmRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const hint = TOPICS.find((t) => t.id === topic)!.hint;

  // Move focus to the result, so keyboard and screen reader users land on it
  useEffect(() => {
    if (status === "sent") confirmRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topicLabel = TOPICS.find((t) => t.id === topic)!.label;
    setStatus("sending");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic: topicLabel,
          message: data.get("message"),
          _subject: `${topicLabel}: new message from ${name} (daventertainment.com)`,
          _honey: data.get("_honey"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent({ name, email });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="contact-grid">
      <div className="contact-intro">
        <PageIntro label="Contact" title="Let's build something.">
          Tell me about your project or the role you&apos;re hiring for. I reply within one to two business days.
        </PageIntro>
      </div>

      <div className="contact-form-area">
        {status === "sent" && sent ? (
          <div role="status" className="contact-confirm glass-card rounded-2xl p-6 md:p-10">
            <span className="contact-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-6">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2
              ref={confirmRef}
              tabIndex={-1}
              className="mt-6 font-display text-headline-lg-mobile leading-[1.1] font-extrabold tracking-tight outline-none md:text-headline-lg"
            >
              Message received{sent.name ? `, ${sent.name.split(/\s+/)[0]}` : ""}.
            </h2>
            <p className="mt-4 max-w-[52ch] text-body-md text-on-surface-variant md:text-body-lg">
              Thanks for reaching out. I&apos;ll reply within one to two business days at{" "}
              <span className="text-on-surface">{sent.email}</span>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/work" className="app-cta-pill inline-flex items-center gap-2.5">
                See my work <Arrow />
              </Link>
              {resume && (
                <a href={resume.href} download className="contact-text-link">
                  Download my resume <span className="whitespace-nowrap">(PDF · {resume.size})</span>
                </a>
              )}
            </div>
            <button type="button" onClick={() => setStatus("idle")} className="contact-text-link mt-8">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} aria-label="Send me a message" className="glass-card space-y-6 rounded-2xl p-6 md:p-10">
            <fieldset>
              <legend className={LABEL}>I&apos;m here about</legend>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <label key={t.id} className="contact-topic">
                    <input
                      type="radio"
                      name="topic"
                      value={t.id}
                      checked={topic === t.id}
                      onChange={() => setTopic(t.id)}
                      className="sr-only"
                    />
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5">
                      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {t.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="name" className={LABEL}>Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required className={FIELD} />
            </div>
            <div>
              <label htmlFor="email" className={LABEL}>Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required className={FIELD} />
            </div>
            <div>
              <label htmlFor="message" className={LABEL}>Message</label>
              <p id="message-hint" className="-mt-1 mb-2 text-[13px] text-on-surface-variant/80">
                {hint}
              </p>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                aria-describedby="message-hint"
                className={`${FIELD} min-h-36 resize-y`}
              />
            </div>
            {/* Spam trap for bots (formsubmit ignores submissions that fill it) */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button
              type="submit"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
              className="w-full rounded-lg bg-primary px-8 py-4 font-button text-button text-on-primary transition-opacity hover:opacity-85 disabled:cursor-wait disabled:opacity-90"
            >
              {status === "sending" ? "Sending…" : status === "error" ? "Try Again" : "Send Message"}
            </button>
            {status === "error" && (
              <p ref={errorRef} tabIndex={-1} role="alert" className="text-body-md text-error outline-none">
                That didn&apos;t send, and your message is still here. Please try again, or email me at{" "}
                <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
                  {EMAIL}
                </a>
                .
              </p>
            )}
          </form>
        )}
      </div>

      <aside className="contact-side" aria-label="Other ways to reach me">
        <ul className="space-y-2 text-body-md text-on-surface-variant">
          {FACTS.map((fact) => (
            <li key={fact} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {fact}
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="font-headline-md font-semibold">Prefer email?</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="contact-text-link">
              {EMAIL}
            </a>
            <CopyEmail />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <a href="https://github.com/Dcoxmen?tab=repositories" target="_blank" rel="noopener noreferrer" className="contact-proof">
              GitHub <Arrow external />
            </a>
            <a href="https://www.linkedin.com/in/david-cox-78b88b44/" target="_blank" rel="noopener noreferrer" className="contact-proof">
              LinkedIn <Arrow external />
            </a>
            {resume && (
              <a href={resume.href} download className="contact-proof">
                Resume <span className="opacity-75">PDF · {resume.size}</span>
              </a>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
