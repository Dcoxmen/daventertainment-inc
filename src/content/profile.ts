export const HEADSHOT = "/headshot-avatar.webp";

// Add this file to public/ and the download link appears on the About page.
export const RESUME_FILE = "David_Cox_Resume_2026.pdf";

// Results already published on the site; each linked stat opens the app that produced it.
export const STATS: { value: string; label: string; href?: string }[] = [
  { value: "20+", label: "years building for the web" },
  { value: "1k", label: "active users on Page-Score", href: "/work/pagescore" },
  { value: "85%", label: "report automation with the data dashboard", href: "/work/data-analytics-dashboard" },
];

// Current roles first, then by end date.
export const EXPERIENCE = [
  {
    role: "Full-Stack Web Engineer",
    company: "The Joy Factory",
    dates: "2021 – Present",
    summary:
      "E-commerce platform development, AI-enhanced workflows, SEO, and conversion optimization. Grew website traffic 110% through redesigns that combined UX, SEO, and content strategy.",
  },
  {
    role: "Full-Stack Engineer / CEO",
    company: "Daventertainment Inc",
    dates: "2016 – Present",
    summary:
      "Web development, content marketing, and SEO for clients across entertainment, retail, and services, growing client website traffic an average of 40%.",
  },
  {
    role: "Teaching Director Assistant, MERN Stack Coding Bootcamp",
    company: "UC Irvine Continuing Education",
    dates: "2019 – 2024",
    summary:
      "Coaching and curriculum delivery for a 24-week full-stack bootcamp, mentoring 24+ students per cohort with 5/5 student satisfaction ratings.",
  },
  {
    role: "Front-End Engineer (Contract)",
    company: "Worldwide Express",
    dates: "2018 – 2020",
    summary:
      "UI redesigns and SEO-aligned content strategy that increased website visitors 80%, plus database-driven applications that improved data processing efficiency 75%+.",
  },
  {
    role: "Entertainment Director Assistant",
    company: "Hornblower Cruises & Events",
    dates: "2000 – 2020",
    summary:
      "Led 30+ staff across live event productions, handled field audio mixing, and produced and DJ'd music events for parties of up to 500 guests.",
  },
];

export const EDUCATION = [
  "Full-Stack MERN Developer Certification, University of California, Irvine (2019)",
  "Music & Art Technology, Orange Coast College",
];

// `proof` links a service to the app that shows it in practice.
export const SERVICES: {
  group: string;
  items: { title: string; description: string; proof?: { href: string; label: string } }[];
}[] = [
  {
    group: "Full Stack Engineering",
    items: [
      {
        title: "Advanced React Systems",
        proof: { href: "/work/bundle-builder", label: "Bundle Builder" },
        description:
          "High-performance, scalable web applications with Next.js, TypeScript, and state management architectures that endure.",
      },
      {
        title: "Scalable Node.js APIs",
        proof: { href: "/work/thejoyfactory-website", label: "The Joy Factory Website" },
        description:
          "Event-driven microservices and RESTful/GraphQL APIs optimized for high throughput and low latency.",
      },
      {
        title: "Cloud & Analytics Infrastructure",
        proof: { href: "/work/data-analytics-dashboard", label: "Data Management & Analytics Dashboard" },
        description:
          "GCP data environments that connect BigQuery and Looker Studio to surface GA4 analytics through conversational interfaces.",
      },
    ],
  },
  {
    group: "AI Integration",
    items: [
      {
        title: "AEO Optimization",
        proof: { href: "/work/pagescore", label: "Page-Score" },
        description:
          "Content and architecture optimized so platforms are indexed and surfaced accurately by LLM-powered answer engines.",
      },
      {
        title: "AI-Powered Web Analysis",
        proof: { href: "/work/pagescore", label: "Page-Score" },
        description:
          "AI pipelines that audit web properties and generate structured technical reports with actionable intelligence.",
      },
      {
        title: "Autonomous AI Agents",
        description:
          "Multi-step agent pipelines that reason, retrieve, and act across tools and APIs to complete complex technical tasks.",
      },
    ],
  },
];

// Shown on /about and published as FAQPage structured data. Direct answers that AI
// answer engines can quote. Keep every answer factual; the logistics client stays unnamed.
export const FAQ = [
  {
    question: "Who is David Cox?",
    answer:
      "David Cox is a full stack engineer and AI integration specialist based in Tustin, California, and the founder of Daventertainment Inc (incorporated in 2016). He has over 20 years of experience building web platforms, SaaS products, e-commerce systems and AI-powered tools, and a parallel career in music production and live entertainment.",
  },
  {
    question: "What does David Cox build?",
    answer:
      "Next.js and React applications, Node.js APIs, e-commerce integrations and AI systems. Recent work includes Page-Score, an AI SEO and AEO audit engine with 1,000 active users; a data management and analytics dashboard on Google Cloud that unifies siloed company data in BigQuery and automated 85% of reporting; Bundle Builder, an AI-assisted shopping assistant for The Joy Factory; and a gamified sales platform adopted nationwide by a logistics company's sales team.",
  },
  {
    question: "What AI technologies does David Cox work with?",
    answer:
      "AI agents, large language models including Anthropic Claude, ChatGPT and Gemini, retrieval-augmented generation (RAG), and LangChain, connected to real business systems such as Shopify, BigCommerce, HubSpot, NetSuite and Google Cloud (BigQuery, Looker Studio, GA4).",
  },
  {
    question: "What is AEO, and how does David Cox approach it?",
    answer:
      "AEO (answer engine optimization) means structuring a site so AI answer engines such as ChatGPT, Claude, Perplexity and Google AI Overviews can find, understand and cite it accurately. David's approach combines clear question-and-answer content, linked schema.org structured data, fast server-rendered pages and crawlable summaries, and he built Page-Score to audit it automatically.",
  },
  {
    question: "Is David Cox available for hire?",
    answer:
      "Yes. David is available for contract projects through Daventertainment Inc and for full-time roles. The fastest way to reach him is the contact form at daventertainment.com/contact.",
  },
];
