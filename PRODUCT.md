# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: prospective clients.** Businesses (especially SaaS and e-commerce) evaluating Daventertainment Inc for contract or freelance work in full-stack development, AI integration and SEO/AEO. When a decision favors one audience over the other, clients win.
- **Secondary: recruiters and hiring managers.** Evaluating David Cox for full-time or contract roles. They scan quickly for experience, stack, proof and a resume.
- Both arrive on desktop and on phones (portrait and held sideways), often from a link in an email, LinkedIn or a search result.

## Product Purpose

The portfolio and company site of Daventertainment Inc, a sound design and web development company run by David Cox (Tustin, California). It shows over 20 years of full-stack work, featured apps, and David's own music, visuals and video, and turns visitors into conversations.

Success means:
- a message sent through the contact form (`/contact`, the Hire Me button);
- a resume download (`/about`).

## Positioning

An engineer and a creator in one person: over 20 years of full-stack and AI engineering, plus original music, visuals and video he makes himself. The site itself is the proof (3D scroll story, a radio dial playing his own music, a live AI avatar). Headline: "Where code meets craft."

## Operating Context

- Multi-page Next.js site on Netlify at daventertainment.com. The home page is a cinematic 3D scroll story (Intro, 1997 to Now, The Work, Contact); every other page stays fast and plain, and there is always a quick route to the work.
- Pages: Work (featured apps and app pages), About (experience, services, FAQ, resume, AI avatar), Music (radio dial with 12 stations), Visuals (art gallery), Videos, Studio (planned), Contact.
- A site-wide radio keeps playing across pages; media never overlaps (one sound, one video at a time).
- Content updates regularly for art, music and video. No blog or news.

## Capabilities and Constraints

- Stack: Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript, three.js / React Three Fiber, GSAP, Lenis. Hosted on Netlify. Dark only.
- Contact form via formsubmit.co. AI avatar via LemonSlice, with a server-side key, origin checks and rate limits.
- The home story has three layouts (phone portrait, desktop / wide, short landscape), and every change must work in all three.
- No database, payments or shop yet. Later: art and music licenses through hosted checkout, app templates.
- Content source files: `src/content/` (apps, story, stations, catalog, profile, schema).

## Brand Commitments

- Name: Daventertainment Inc. Owner: David Cox.
- Logo: round seal badge in blue, crimson and gold (`public/Daventertainment-logo.png`, `public/badge-face.webp`). The 3D badge is the home page's central object.
- Story focus: a well-rounded modern creator with a strong technical foundation. Music and DJ work open the story, but full-stack code and content creation lead.
- Voice: plain, confident, first person, concrete results. Experience wording is always "over 20 years".
- Art on the site stays professional: no cannabis or print-on-demand designs.

## Evidence on Hand

- Featured apps (`src/content/apps.ts`, images in `public/work/`): Bundle Builder (The Joy Factory), Page-Score (1k active users, page-score.com), Data Management & Analytics Dashboard (85% report automation), Gamified Sales Engine (national adoption at a logistics company), The Joy Factory Website.
- Metrics in use: 99.8%, 1.2M, 85%, 1k. Do not invent others.
- Music: 12 original station loops (`public/audio/stations/`), YouTube channel "Daventertainment Inc".
- Visuals: 12 artworks in `public/art/`. Videos: self-hosted walkthroughs and a brand film in `public/videos/`, plus YouTube.
- Resume: `public/David_Cox_Resume_2026.pdf`. Headshot: `public/headshot-avatar.webp`.
- No client testimonials, press or logos of past clients exist. Do not fabricate them.

## Product Principles

1. Clients first: every page should make it easy to see what David can build for them and how to start a conversation.
2. Show, don't claim: the site's own craft (3D, audio, avatar) and real shipped apps are the proof.
3. Two speeds: a cinematic home, fast plain pages, and the work always one click away.
4. Truth and confidentiality: real facts and metrics only. The Gamified Sales Engine client stays anonymous (Worldwide Express is named only on `/about`, never linked to the app); blur any email except page-score.com ones in media.
5. Code and craft together: engineering leads, and the music, visuals and video show the creator side.

## Accessibility & Inclusion

- Reduced-motion visitors and browsers without WebGL get a plain text version of the home story.
- Must work on small phones (375×667), phones held sideways (667×375, 844×340) and desktop, with no sideways scroll.
