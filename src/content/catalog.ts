// To publish real work, replace a placeholder with an entry that has a real
// title and file. Price and buy link are for the shop in a later phase.
export type CatalogItem = {
  title: string;
  src?: string;
  price?: number;
  buyUrl?: string;
};

// Files live in public/art/ (WebP, up to 1024px square).
export const ART: CatalogItem[] = [
  { title: "Concept to Brand Daventertainment Logo", src: "/art/concept-to-brand-daventertainment-logo.webp" },
  { title: "Cityside Underglow Pink", src: "/art/cityside-underglow-pink.webp" },
  { title: "Day of the Dead Guitarist", src: "/art/day-of-dead-guitarist.webp" },
  { title: "Overgrown City Self-Portrait", src: "/art/overgrown-city-self-portrait.webp" },
  { title: "Red Lips, Vintage Mic", src: "/art/red-lips-vintage-mic.webp" },
  { title: "Psychedelic City", src: "/art/psychedelic-city-painting.webp" },
  { title: "Rainbow Volcano Eruption", src: "/art/rainbow-volcano-eruption.webp" },
  { title: "Soul Singer Abstract", src: "/art/soul-singer-abstract.webp" },
  { title: "Synthwave Palms Sunset", src: "/art/synthwave-palms-sunset.webp" },
  { title: "Tech Pirate Skull & Crossbones", src: "/art/tech-pirate-skull-crossbones.webp" },
  { title: "Tokyo Rooftop, Neon City", src: "/art/tokyo-rooftop-guy-neon-city.webp" },
  { title: "Venice Beach Twilight Guitar", src: "/art/venice-beach-twilight-guitar.webp" },
];
// Two kinds of source: an MP4 file or a YouTube video (loads the YouTube player
// only when clicked). A silent MP4 plays inline on a loop; one with `sound`
// waits for a click and then plays with the browser's controls.
// Posters live in public/videos/ so the page contacts no other site until play.
export type Video = {
  slug: string;
  title: string;
  kind: string; // short label, e.g. "Brand film"
  short: string; // name for the "Watch it in action" links on app pages
  product: string; // the app or brand it is about; groups the videos and labels each card
  description: string;
  poster: string;
  seconds: number;
  uploadDate: string; // ISO date, for VideoObject JSON-LD
  // captions: WebVTT file for videos with speech (built by scripts/videos/make-captions.mjs)
  source: { type: "file"; src: string; sound?: boolean; captions?: string } | { type: "youtube"; id: string };
  link?: { label: string; href: string };
};

// Order: the lead promo first, then grouped by product.
export const VIDEOS: Video[] = [
  {
    slug: "pagescore-brand-film",
    short: "Product promo",
    title: "PageScore: Get Found by AI Search",
    kind: "Product promo",
    product: "PageScore",
    description:
      "A promo for PageScore. A client asks why they don't show up when people ask ChatGPT, and PageScore answers with 24 checks across five categories, a white-label report for every client, and score tracking over time.",
    poster: "/videos/pagescore-brand-film-poster.webp",
    seconds: 42,
    uploadDate: "2026-11-14",
    source: { type: "file", src: "/videos/pagescore-brand-film.mp4", sound: true },
    link: { label: "About PageScore", href: "/work/pagescore" },
  },
  {
    slug: "pagescore-agency-walkthrough",
    short: "Agency plan walkthrough",
    title: "PageScore Agency Plan: Audits, Tracking and White-Label Reports",
    kind: "App walkthrough",
    product: "PageScore",
    description:
      "A tour of PageScore's Agency plan: run an audit, share a client link, download a PDF report with your own logo and colors, follow each page's score in Page Tracker, and find every past audit in one history table.",
    poster: "/videos/pagescore-agency-walkthrough-framed-poster.webp",
    seconds: 190,
    uploadDate: "2026-11-15",
    source: {
      type: "file",
      src: "/videos/pagescore-agency-walkthrough.mp4",
      sound: true,
      captions: "/videos/pagescore-agency-walkthrough.vtt",
    },
    link: { label: "About PageScore", href: "/work/pagescore" },
  },
  {
    slug: "pagescore-audit-walkthrough",
    short: "Free audit walkthrough",
    title: "How to Run an AEO Audit with PageScore",
    kind: "App walkthrough",
    product: "PageScore",
    description:
      "A walkthrough of PageScore's free version: running an audit, reading the report, and what the paid tiers add.",
    poster: "/videos/pagescore-audit-thumb.webp",
    seconds: 287,
    uploadDate: "2026-06-13",
    source: { type: "youtube", id: "1aQoHSzgmKg" },
    link: { label: "About PageScore", href: "/work/pagescore" },
  },
  {
    slug: "bundle-builder-walkthrough",
    short: "Walkthrough",
    title: "Bundle Builder: The Right Case, Mount and Accessories in 5 Steps",
    kind: "App walkthrough",
    product: "Bundle Builder",
    description:
      "A walkthrough of Bundle Builder, the AI shopping assistant I built for The Joy Factory. Pick a device, choose the features that matter, say where it will be used, then review a recommended bundle with pricing and a plain explanation of why it fits.",
    poster: "/videos/bundle-builder-walkthrough-framed-poster.webp",
    seconds: 137,
    uploadDate: "2026-11-10",
    source: {
      type: "file",
      src: "/videos/bundle-builder-walkthrough.mp4",
      sound: true,
      captions: "/videos/bundle-builder-walkthrough.vtt",
    },
    link: { label: "About Bundle Builder", href: "/work/bundle-builder" },
  },
  {
    slug: "joyfactory-axtion",
    short: "Brand film",
    title: "aXtion Cases: Built for the Field",
    kind: "Brand film",
    product: "The Joy Factory",
    description:
      "A brand film for The Joy Factory's rugged aXtion cases. It runs as the hero banner on the company's homepage to build excitement and awareness.",
    poster: "/videos/joyfactory-axtion-poster.webp",
    seconds: 16,
    uploadDate: "2026-11-23",
    source: {
      type: "file",
      src: "https://thejoyfactory.com/wp-content/uploads/2026/11/joyfactory-axtion-feature-16s.mp4",
    },
    link: { label: "See it on thejoyfactory.com", href: "https://thejoyfactory.com" },
  },
];
