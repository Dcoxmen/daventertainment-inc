// The home page story. Each era is one scroll chapter; the badge state for
// each id lives in src/components/experience/keyframes.ts.

// Replace with your own loop (WAV or MP3, 60–90 seconds, seamless).
export const THEME_TRACK = "/audio/soul-swellin-loop-30sec.mp3";

export type Era = {
  id: string;
  year: string;
  title: string;
  /** One line that carries the story; read in order, the hooks tell the whole arc. */
  hook: string;
  body: string;
  skills: string[];
  accent: "primary" | "secondary" | "tertiary";
  /** Featured apps (slugs from apps.ts) shown right after this chapter. Each needs one of the 3D frame's four image slots. */
  apps?: string[];
  links?: { label: string; href: string }[];
};

export const ERAS: Era[] = [
  {
    id: "code",
    year: "1997",
    title: "Self-Taught",
    hook: "No classroom. Just coding groups, chat rooms, and a young internet.",
    body: "I learned to code the way the early web did: in coding groups and chat rooms, online and in person, trading answers with other self-taught developers and taking pages apart to see how they worked. Programming synthesizers and recording rigs had already taught me to think in signals and systems. The internet gave that thinking somewhere to go.",
    skills: ["Coding communities", "Web design", "Digital video", "Synth programming"],
    accent: "secondary",
  },
  {
    id: "harbor",
    year: "2000",
    title: "The Early Web",
    hook: "I built for the internet while it was still being invented.",
    body: "As the web grew up, so did my skills. I worked as a Flash developer and provided video services and restoration, which brought me projects with Orange County marketing firms like Tony Crisp Studios. Every client set the standard I still work to: create quality work, consistently.",
    skills: ["Flash", "Video production", "Video restoration", "HTML", "JavaScript"],
    accent: "tertiary",
  },
  {
    id: "contracts",
    year: "2005",
    title: "The Contracts",
    hook: "Every contract raised the bar, and I learned to clear it every time.",
    body: "Temp agencies in Orange County and Long Beach that specialized in placing developers kept me in code-focused roles, from large marketing firms to small teams. Every placement brought a new codebase and stack. That's how I learned so many technologies and methods: ramp up fast, then deliver.",
    skills: ["Web development", "SaaS", "New stacks", "Client delivery"],
    accent: "secondary",
  },
  {
    id: "label",
    year: "2010",
    title: "The Idea",
    hook: "An entrepreneur had an idea and the right connections. I helped build it.",
    body: "I teamed up with an entrepreneur who had connections to a large logistics company and an idea for its sales team. I helped turn that idea into the first version of a sales app, built in PHP and Node.js. It became the project that made me a full stack engineer, and later a national sales platform.",
    skills: ["PHP", "Node.js", "Product development", "Sales apps"],
    accent: "primary",
  },
  {
    id: "seal",
    year: "2016",
    title: "The Company",
    hook: "I made it official, and the logistics company signed on.",
    body: "I incorporated Daventertainment Inc as a sound design and web development company. The logistics company brought it on for ongoing development, came to rely on the system connector apps I built for its clients, and put the sales app in front of its sales team for testing.",
    skills: ["System integrations", "APIs", "Client contracts"],
    accent: "primary",
  },
  {
    id: "scale",
    year: "2018",
    title: "The Scale",
    hook: "One test team became a national sales force.",
    body: "The sales app went national, and the company brought me inside the enterprise to ship with large teams and real process. I also earned a full stack certification from UC Irvine, then spent five years teaching in its coding bootcamp, passing on what the field had taught me. And I began studying AI.",
    skills: ["SCRUM", "Jira", "GitHub", "Node.js", "Python", "APIs"],
    accent: "secondary",
    apps: ["gamified-sales-engine"],
  },
  {
    id: "intelligence",
    year: "2021",
    title: "The Intelligence",
    hook: "The tools started thinking. I put them to work.",
    body: "In my current role, I've taken AI from experiment to everyday tool: customer facing and B2B applications, AI agents, LLMs, and RAG, and automated database operations, all connected to real commerce through Shopify, BigCommerce, HubSpot, NetSuite, and Google Cloud. My redesigns there grew website traffic 110%.",
    skills: ["AI agents", "Claude", "LLMs", "RAG", "Next.js", "Google Cloud"],
    accent: "secondary",
    apps: ["bundle-builder", "data-analytics-dashboard"],
  },
  {
    id: "creator",
    year: "Now",
    title: "The Creator",
    hook: "Over 20 years in, I still learn the way I started: by building.",
    body: "Today I take on contract projects through Daventertainment Inc and full-time roles, building AI-integrated apps, e-commerce systems, and SEO and AEO for clients, plus my own products, music, art, and video. I code alongside AI agents and curate the knowledge they work from, to create quality work consistently.",
    skills: ["AI agents", "AI-integrated apps", "E-commerce", "SEO & AEO"],
    accent: "primary",
    apps: ["pagescore"],
    links: [
      { label: "Apps", href: "/work" },
      { label: "Music", href: "/music" },
      { label: "Visuals", href: "/visuals" },
      { label: "Videos", href: "/videos" },
    ],
  },
];
