export type App = {
  slug: string;
  title: string;
  description: string;
  /** One line for the /work card: what it does and the result. The home story uses `description`. */
  summary: string;
  /** Card label when there is no `client`. */
  kind?: string;
  /** Extra paragraphs shown only on the app's own page, below the description. */
  details?: string[];
  stack: string[];
  client?: string;
  url?: string;
  /** 16:9 image for the /work cards and the app page. Made by scripts/work-images/make.mjs. */
  image: string;
  /** Optional square image the app page shows on phones (under 768px) instead of `image`. */
  imageSm?: string;
  /** Square image for the round frame in the home story; keep its content inside the circle. */
  badge: string;
  metric?: { value: string; label: string };
  /** Under NDA: the images are an illustration; the home story notes "Under NDA · Details on request". */
  nda?: boolean;
};

// The home story shows the first four (its 3D frame has four image slots); every app gets a /work card and page.
export const APPS: App[] = [
  {
    slug: "bundle-builder",
    title: "Bundle Builder",
    summary: "Turns a large catalog into a short guided conversation, so B2B buyers and online shoppers reach a complete, compatible bundle.",
    client: "The Joy Factory",
    description:
      "A customer assistant that helps shoppers narrow down what they need. Focused questions in an easy-to-understand interface identify the features and solutions they are looking for, then it recommends a bundled solution of device case and best-matched mounts and accessories.",
    details: [
      "The strategy was to raise sales conversions on both sides of the business: B2B buyers outfitting their teams and shoppers on the e-commerce store. A large catalog of cases, mounts and accessories can stall a purchase. Bundle Builder turns that choice into a short, guided conversation, so every buyer reaches a complete, compatible setup and can order it in one step.",
      "It is built with Next.js and deployed on Vercel, connects to the store through its e-commerce API, and uses Claude AI to turn each buyer's answers into a tailored recommendation.",
      "We have also created variations of Bundle Builder for select channel partners, each tailored to that partner's product lineup and customers.",
    ],
    stack: ["Next.js", "Vercel", "E-commerce API", "Claude AI"],
    url: "https://thejoyfactory.com",
    image: "/work/bundle-builder-flow-cover.webp",
    badge: "/work/bundle-builder-badge.webp",
  },
  {
    slug: "pagescore",
    title: "Page-Score: AI SEO & AEO Audit Engine",
    kind: "SaaS product",
    summary: "Scores any page for search engines and AI answer engines (AEO) in under 10 seconds, with ready-to-paste fixes.",
    description:
      "An AI-powered landing page evaluator that delivers precise technical SEO and AEO audit reports with actionable recommendations to improve search and AI engine visibility.",
    details: [
      "Search has changed. People now ask ChatGPT, Perplexity and Google AI Overviews for answers, and most pages are not built to be read, trusted and cited by those engines. Traditional SEO tools don't measure it, so site owners can't see why they are missing from AI answers. Page-Score solves that: paste in any URL and get a scored report on both traditional SEO and AI answer engine readiness in under 10 seconds.",
      "Each audit runs 24 checks across five categories, including Core Web Vitals, schema and JSON-LD validation, E-E-A-T signals and LLM readability, then returns ready-to-paste code fixes and a downloadable PDF report.",
      "It is built with Next.js, TypeScript and React and deployed on Vercel, with Supabase for accounts and audit history, Stripe for Pro and Agency subscriptions, and Anthropic's Claude powering the AI analysis.",
    ],
    stack: ["Next.js", "TypeScript", "React", "Anthropic", "Supabase", "Stripe", "Vercel"],
    url: "https://page-score.com",
    image: "/work/pagescore-framed-cover.webp",
    badge: "/work/pagescore-badge.webp",
    metric: { value: "1k", label: "active users" },
  },
  {
    slug: "data-analytics-dashboard",
    title: "Data Management & Analytics Dashboard",
    kind: "Company data platform",
    summary: "Pulls siloed company data into BigQuery and uses Gemini to connect and check it: one trusted source for reporting.",
    description:
      "A central data platform on Google Cloud that pulls siloed company data from APIs into BigQuery, uses AI to map how it relates and catch errors, and gives the whole organization one trusted source for reporting and tracking.",
    details: [
      "It began as a conversational analytics engine for GA4 data and grew into something bigger. The company's data lived in silos across many different systems, with little or no relational connection between them, so every report meant pulling exports by hand and stitching them together.",
      "The dashboard solves this with six tabs that take any API source from raw data to trusted tables. It connects to the API source, picks the dataset schema needed, validates the BigQuery project and dataset, previews the data, and ingests it into BigQuery. The sixth tab uses Google Gemini to work out how the datasets relate, check their accuracy, and find bugs, with troubleshooting steps and suggested fixes.",
      "The app was prototyped in Google AI Studio and built with Gemini, which kept the whole stack inside Google Cloud alongside BigQuery.",
      "The result is a central source of data for reporting and tracking: dashboards and reports now draw on clean, connected tables in BigQuery instead of scattered exports.",
    ],
    stack: ["GCP", "BigQuery", "REST APIs", "Gemini", "Google AI Studio", "GA4"],
    image: "/work/data-management-dashboard-framed-cover.webp",
    imageSm: "/work/data-analytics-dashboard-sm.webp",
    badge: "/work/data-analytics-dashboard-badge.webp",
    metric: { value: "85%", label: "report automation" },
  },
  {
    slug: "gamified-sales-engine",
    title: "Gamified Sales Engine",
    summary: "Reps and teams challenge each other to sales goals. Tested with one sales department, then adopted nationwide.",
    client: "National logistics company",
    description:
      "A gamified SaaS platform where reps and teams challenge each other to sales goals. Built for a national logistics company, it scaled nationwide and drove revenue.",
    details: [
      "The strategy was to appeal to what already drives a sales team: competition. Sales managers and their teams needed a clear way to track progress, but tracking alone doesn't move numbers. So the platform goes a step further and makes the race part of the job.",
      "Individual reps and whole teams can challenge other users or teams to a sales goal within a set time period. Head-to-head matchups, leaderboards and progress tracking keep everyone's standing visible, so every call and every deal counts toward a win.",
      "The challenges motivated the sales team and raised revenue. The platform was tested with the company's sales department, then adopted by its national sales team.",
      "It is built with PHP, JavaScript and HTML on a PostgreSQL database.",
    ],
    stack: ["SaaS", "PHP", "JavaScript", "HTML", "PostgreSQL"],
    image: "/work/gamified-sales-engine-cover.webp",
    badge: "/work/gamified-sales-engine-badge.webp",
    nda: true,
  },
  {
    slug: "thejoyfactory-website",
    title: "The Joy Factory Website",
    summary: "Webmaster of thejoyfactory.com: design, performance, SEO and AEO, custom apps and a multilingual site.",
    client: "The Joy Factory",
    description:
      "I design, develop and code thejoyfactory.com as its webmaster: performance and optimization, search engine and AI engine optimization, custom apps and plugins, and a multilingual site.",
    details: [
      "As webmaster I own the site from end to end: design, development, content updates, and keeping it fast and current for shoppers and B2B buyers.",
      "Performance and optimization work keeps pages quick on every device. Search engine optimization (SEO) and AI engine optimization (AEO) help customers find the right product on Google and in AI answers.",
      "I build custom apps and plugins for the site, including Bundle Builder, and implemented the multilingual version of the site so customers can browse in their own language.",
    ],
    stack: ["WordPress", "BigCommerce", "PHP", "JavaScript", "HTML", "Node.js"],
    url: "https://thejoyfactory.com",
    image: "/work/thejoyfactory-site-cover.webp",
    badge: "/work/thejoyfactory-site-badge.webp",
  },
];
