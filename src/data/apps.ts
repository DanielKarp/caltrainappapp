// Facts here must be real and checked; only `note` and `tag` are jokes.
// launched: original US App Store release month (itunes.apple.com/lookup releaseDate).
// quote: the app's own words, verbatim, from its App Store listing or website.
// vibeCoded: only when the developer says so (the submission form asks).
export type App = {
  id: string;
  name: string;
  platform: ("iOS" | "Android" | "Web")[];
  icon: string;
  color: string;
  url: string;
  description: string;
  note: string;
  tag: string;
  launched?: string;
  quote?: string;
  vibeCoded?: boolean;
};

export const apps: App[] = [
  {
    id: "caltrain-live",
    name: "Caltrain Live",
    platform: ["iOS", "Android"],
    icon: "🚆",
    color: "red",
    url: "https://www.caltrainlive.com/",
    description:
      "Live train info, station boards, and a trip planner in your pocket.",
    note: "The train is live. So is your existential dread.",
    tag: "THE CLASSIC",
    launched: "Jan 2024",
  },
  {
    id: "caltrain-dot-live",
    name: "caltrain.live",
    platform: ["Web"],
    icon: "📍",
    color: "pink",
    url: "https://caltrain.live/",
    description:
      "A live map and schedules for the very train you are waiting for.",
    note: "Same name. Extra dot. Completely different app.",
    tag: "DOT COMPLICATED",
    quote: "A clearer commute with Caltrain Companion.",
  },
  {
    id: "companion",
    name: "Caltrain Companion",
    platform: ["iOS"],
    icon: "🫂",
    color: "purple",
    url: "https://www.caltraincompanion.com/",
    description:
      "Live tracking, stop alerts, and a little company on your commute.",
    note: "Your closest relationship on the 7:42.",
    tag: "EMOTIONAL SUPPORT",
    launched: "Nov 2024",
  },
  {
    id: "commuter",
    name: "Caltrain Commuter",
    platform: ["iOS"],
    icon: "💼",
    color: "orange",
    url: "https://apps.apple.com/us/app/caltrain-commuter/id6451088085",
    description:
      "Schedules, delay trends, and notifications for your daily commute.",
    note: "Has a job. Has a schedule. Has concerns.",
    tag: "SYNERGY READY",
    launched: "May 2024",
    quote: "The essential app for Caltrain",
  },
  {
    id: "plus",
    name: "Caltrain+",
    platform: ["iOS"],
    icon: "➕",
    color: "blue",
    url: "https://apps.apple.com/us/app/caltrain/id1570049004",
    description:
      "A schedule and trip planner that gets you from Station A to Station B.",
    note: "Caltrain, but with a little more Caltrain.",
    tag: "PLUS WHAT?",
    launched: "Jun 2021",
  },
  {
    id: "dude",
    name: "DudeWhereIsMyCaltrain",
    platform: ["iOS"],
    icon: "🤷",
    color: "green",
    url: "https://apps.apple.com/us/app/dudewhereismycaltrain/id6754823604",
    description:
      "Live countdowns, the full timetable, and train reliability information.",
    note: "Finally, a product name that is also the user research.",
    tag: "ASKING THE BIG QUESTIONS",
    launched: "Nov 2025",
    quote: "Know exactly when to leave.",
  },
  {
    id: "my-caltrain",
    name: "My Caltrain: Live Times",
    platform: ["iOS"],
    icon: "❤️",
    color: "pink",
    url: "https://apps.apple.com/us/app/my-caltrain-live-times/id6824313951",
    description:
      "Commute cards, live train positions, bike car reports, and widgets.",
    note: "Not your Caltrain. My Caltrain. Please respect that.",
    tag: "MAIN CHARACTER",
    launched: "Nov 2026",
  },
  {
    id: "delayta",
    name: "Delayta",
    platform: ["iOS"],
    icon: "⏳",
    color: "purple",
    url: "https://apps.apple.com/us/app/delayta-caltrain-tracker/id6759898309",
    description:
      "A Caltrain tracker. For all the time between now and your train.",
    note: "Turning delays into a personal brand.",
    tag: "TIME IS A CONSTRUCT",
    launched: "Mar 2026",
    quote: "Green means go. Yellow means hustle. Red means run.",
  },
];

// Apps that used to serve Caltrain riders and are gone. Each was checked as
// absent from the US App Store via itunes.apple.com/lookup on December 3, 2026.
export const retiredApps = [
  {
    name: "Caltrain Mobile",
    status: "Out of service since Oct 31, 2025",
    // Caltrain retired its own app ahead of Next Generation Clipper
    // (caltrain.com/caltrain-mobile-app-retirement-faq).
    quip: "The official one. Retired while the unofficial ones kept running. The trains outlived it.",
  },
  {
    name: "CaltrainMe",
    status: "Missing from the App Store as of Dec 3, 2026",
    quip: "Left the App Store and took the “Me” with it.",
  },
  {
    name: "Caltrain Timetable",
    status: "Missing from the App Store as of Dec 3, 2026",
    quip: "A timetable that eventually ran out of time.",
  },
];
