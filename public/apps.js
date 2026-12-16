// ─────────────────────────────────────────────────────────────
//  Everything on the site is driven from this file.
//  Apps appear on the surf timeline in the order listed here,
//  and each postcard wears that app's own branding.
//  To add an app: copy an object in `apps`, drop its assets in
//  /public/apps/<id>/, merge to main (that deploys).
//  brand: bg → bg2 is the picture side's gradient, fg its text colour,
//  logo the square app icon (also the stamp), font a Google Font for the
//  name, scene a cut-out product image with a transparent background
//  (or `screenshot` for a plain screenshot).
// ─────────────────────────────────────────────────────────────

export const site = {
  brand: "Sampal",
  owner: "Sam",
  email: "sam@sampal.app",
  city: "Miami",
  region: "FL",
  timezone: "America/New_York",
  coords: { lat: 25.7617, lon: -80.1918 }, // for the live temperature
  photo: "/sam.jpg", // shows on the polaroid in the About section
  socials: [], // e.g. { label: "X", href: "https://x.com/…" }
};

// status: "live" | "beta"
export const apps = [
  {
    id: "window-valet",
    name: "Window Valet",
    launched: "Oct 2026", // shown on the buoy + postmark
    tagline: "Your windows, parked.",
    note: "I used to spend my first few minutes at the desk dragging windows back into place, so I built a valet to do it for me. Plug in a screen and everything is right where you left it, on Mac and Windows.",
    status: "live",
    url: "https://windowvalet.sampal.app",
    // The app's own identity, taken from its icon and website.
    brand: {
      bg: "#FFE066", // picture side gradient, top…
      bg2: "#FF9F1C", // …to bottom (the icon's yellow-to-orange)
      fg: "#1D1D1F", // text on the picture side
      logo: "/apps/window-valet/logo.png", // square app icon, also the stamp
      wordmark: null,
      font: "Inter", // closest Google Font to its SF Pro
      scene: "/apps/window-valet/scene.webp", // cut-out product art (transparent background)
    },
  },
  {
    id: "messagetrunk",
    name: "MessageTrunk",
    launched: "Dec 2026",
    tagline: "All your messages. Not even we can read them.",
    note: "My messages were scattered across iMessage, WhatsApp, email and Roam, for work and family, so I built one inbox for all of them. And since it isn't limited to what any one app allows, it can do more: AI already sorts who needs you, and replies that sound like you and messages scheduled weeks ahead are on the way.",
    status: "beta",
    url: "https://trymessagetrunk.sampal.app",
    brand: {
      bg: "#34C760", // MessageTrunk green, light…
      bg2: "#179A3E", // …to deep
      fg: "#FFFFFF",
      logo: "/apps/messagetrunk/logo.png",
      wordmark: null,
      font: "Figtree", // MessageTrunk's display font
      scene: "/apps/messagetrunk/scene.webp", // desktop + phone, transparent background
    },
  },
];

// Messages in bottles — what's coming next. Delete entries as they ship.
export const upcoming = [
  { codename: "No. 02", hint: "For the people who run the place." },
  { codename: "No. 03", hint: "Tiny tool. Unreasonable polish." },
];

// The tiki bar chalkboard. In `specials`, {apps} and {bottles} fill in automatically.
export const tiki = {
  specials: [
    { label: "Apps shipped", value: "{apps}" },
    { label: "Messages in bottles", value: "{bottles}" },
    { label: "Coffees today", value: "3, probably" },
    { label: "Bugs squashed", value: "plenty" },
  ],
  // The tools I build with, served as drinks. TODO: confirm with Sam
  toolkit: [
    { drink: "Swift on the Rocks", note: "native Mac apps" },
    { drink: "Worker Spritz", note: "Cloudflare Workers" },
    { drink: "D1 Daiquiri", note: "databases" },
    { drink: "Stripe Sour", note: "payments" },
  ],
};

// The tip jar. `url` is a Stripe Payment Link; while it's null the tag shows "Soon".
// icon: "parking" | "sunscreen" | "coconut" | "umbrella"
export const tips = [
  { icon: "parking", name: "Beach parking", blurb: "An hour at the meter.", price: "$3", url: null },
  { icon: "sunscreen", name: "Sunscreen", blurb: "SPF 50, reapplied.", price: "$5", url: null },
  { icon: "coconut", name: "Fresh coconut", blurb: "With a tiny umbrella.", price: "$8", url: null },
  { icon: "umbrella", name: "Umbrella rental", blurb: "Shade for a whole afternoon.", price: "$15", url: null },
];
