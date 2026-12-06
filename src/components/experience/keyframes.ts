import type { BadgeState } from "./BadgeScene";
import { COMPACT_QUERY, TINY_QUERY } from "./interaction";

const TAU = Math.PI * 2;

type Layout = Pick<BadgeState, "x" | "y" | "size">;

// Where the badge sits on screen. Text is on the left on desktop and on top on phones.
const LAYOUTS: Record<string, { desktop: Layout; mobile: Layout }> = {
  hero: { desktop: { x: 0.25, y: -0.02, size: 0.66 }, mobile: { x: 0, y: -0.32, size: 0.46 } },
  big: { desktop: { x: 0.24, y: 0, size: 0.8 }, mobile: { x: 0, y: -0.27, size: 0.78 } },
  // The 2000 browser window's page area (see BrowserWindow in StoryObjects.tsx).
  browser: { desktop: { x: 0.24, y: 0.03, size: 0.36 }, mobile: { x: 0, y: -0.2, size: 0.36 } },
  side: { desktop: { x: 0.24, y: 0, size: 0.7 }, mobile: { x: 0, y: -0.27, size: 0.62 } },
  // The logo slot at the top of the 2018 sales app page (see SalesApp in StoryObjects.tsx).
  salesLogo: { desktop: { x: 0.09, y: 0.18, size: 0.17 }, mobile: { x: -0.2, y: -0.2, size: 0.17 } },
  hub: { desktop: { x: 0.24, y: 0, size: 0.16 }, mobile: { x: 0, y: -0.27, size: 0.2 } },
  frame: { desktop: { x: 0.24, y: 0, size: 0.78 }, mobile: { x: 0, y: -0.27, size: 0.66 } },
};

const BASE: Omit<BadgeState, keyof Layout> = {
  code: 0,
  reel: 0,
  sketch: 0,
  seal: 0,
  work: 0,
  shot: 0,
  label: 1,
  browser: 0,
  windows: 0,
  sales: 0,
  lens: 0,
  trio: 0,
  tiltX: 0,
  tiltY: 0,
};

// From 2010 on, the badge has flipped over once (tiltY = TAU).
const STATES: Record<string, [string, Partial<BadgeState>]> = {
  intro: ["hero", {}],
  code: ["big", { code: 1, label: 0.345 }],
  harbor: ["browser", { code: 1, reel: 1, browser: 1, label: 0.3 }],
  contracts: ["side", { code: 1, reel: 1, label: 0.3, windows: 1, size: 0 }],
  label: ["side", { sketch: 1, label: 0, tiltY: TAU }],
  seal: ["side", { seal: 1, label: 0.62, tiltY: TAU }],
  scale: ["salesLogo", { seal: 1, label: 0.62, sales: 1, tiltY: TAU }],
  intelligence: ["hub", { seal: 1, label: 0.62, lens: 1, tiltY: TAU, size: 0.13 }],
  creator: ["side", { seal: 1, label: 0.62, trio: 1, tiltY: TAU, size: 0 }],
  work: ["frame", { seal: 1, work: 1, label: 0, tiltY: TAU }],
  // The story ends on the stamped seal, not the plain face it opened with.
  contact: ["hero", { seal: 1, label: 0.62, tiltY: TAU }],
};

// These two have panels drawn around the badge, so only their position may change.
const FIXED_SIZE = new Set(["browser", "salesLogo"]);

// Small screens leave less room beside or below the text: shorter phones move the
// badge down and shrink it, narrow phones held sideways move it right and shrink it.
// Must match COMPACT_QUERY and TINY_QUERY in interaction.ts.
function fit(name: string, layout: Layout, desktop: boolean): Layout {
  if (typeof window === "undefined") return layout;
  const shrink = (factor: number) => (FIXED_SIZE.has(name) ? layout.size : layout.size * factor);
  if (!desktop && window.matchMedia(COMPACT_QUERY).matches) {
    return { x: layout.x, y: layout.y - 0.035, size: shrink(0.86) };
  }
  if (desktop && window.matchMedia(TINY_QUERY).matches) {
    return { x: layout.x + 0.06, y: layout.y, size: shrink(0.85) };
  }
  return layout;
}

export function stateFor(key: string, desktop: boolean, shot = 0): BadgeState {
  const [layout, overrides] = STATES[key];
  return {
    ...BASE,
    ...fit(layout, LAYOUTS[layout][desktop ? "desktop" : "mobile"], desktop),
    ...overrides,
    shot,
  };
}
