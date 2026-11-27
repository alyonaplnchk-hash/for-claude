// One entry per video. Each episode becomes a folder of compositions in
// Remotion Studio: <id>-0-Intro, <id>-1-Card … <id>-9-Outro.
// The avu-video-intros skill (.claude/skills/avu-video-intros) explains
// how to add one.

export type Card = {
  // One entry per line; break lines by hand so they look balanced
  lines: string[];
  // Words shown in AVU gold (punctuation is ignored when matching)
  highlight?: string[];
  // Optional signature under the text, e.g. "Laura"
  byline?: string;
};

export type Episode = {
  // Letters, digits and hyphens only, e.g. "PS-LynchBages", "WT-Decanting"
  id: string;
  series: "producer-spotlight" | "wine-tips";
  // Background photo in public/
  photo: string;
  // Producer Spotlight only: the guest estate's logo, prepared with
  // scripts/prepare-logo.py (which prints the aspect)
  guest?: { logo: string; aspect: number };
  // Questions (Producer Spotlight) or tips (Wine Tips), in order
  cards: Card[];
  // Small caps line above every card; defaults per series
  cardLabel?: string;
  // Line under the script word in the intro; defaults per series
  // (e.g. "with Laura" when only Laura presents)
  introSubtitle?: string;
  // Episode title, one entry per line (2–3 lines, broken by hand). Gives the
  // episode the title-led intro (TitleIntro) instead of the series intro
  introTitle?: string[];
  // Shorter intro / outro: the same animation, played faster
  // (defaults: intro 7 s, outro 6 s)
  introSeconds?: number;
  outroSeconds?: number;
};

export const EPISODES: Episode[] = [
  {
    id: "PS-LynchBages",
    series: "producer-spotlight",
    photo: "store.jpg",
    guest: { logo: "guests/lynch-bages.png", aspect: 792 / 301 },
    cards: [
      {
        lines: [
          "What are the most",
          "memorable stories",
          "connected to",
          "Lynch-Bages?",
        ],
        highlight: ["Lynch-Bages"],
      },
      {
        lines: ["Who would you invite", "to share a bottle", "of Lynch-Bages?"],
        highlight: ["Lynch-Bages"],
      },
      {
        lines: [
          "Apart from",
          "Lynch-Bages,",
          "what’s your",
          "favourite bottle?",
        ],
        highlight: ["Lynch-Bages"],
      },
    ],
  },
  {
    id: "WT-ChampagneGlass",
    series: "wine-tips",
    photo: "store.jpg",
    introTitle: ["Which glass is best", "for Champagne?"],
    introSeconds: 3,
    outroSeconds: 3,
    cards: [],
  },
  {
    id: "WT-BurgundyBordeaux",
    series: "wine-tips",
    photo: "store.jpg",
    introTitle: ["Burgundy or", "Bordeaux glass?"],
    introSeconds: 3,
    outroSeconds: 3,
    cards: [],
  },
  {
    id: "WT-BlancDeBlancsNoirs",
    series: "wine-tips",
    photo: "store.jpg",
    introTitle: ["Champagne:", "Blanc de Blancs or", "Blanc de Noirs?"],
    introSeconds: 3,
    outroSeconds: 3,
    cards: [],
  },
  {
    id: "WT-HolidayChampagne",
    series: "wine-tips",
    photo: "store.jpg",
    introTitle: ["Which Champagne", "for the holidays?"],
    introSeconds: 3,
    outroSeconds: 3,
    cards: [],
  },
  {
    id: "WT-ChampagneStyles",
    series: "wine-tips",
    photo: "store.jpg",
    introTitle: ["Blanc de… what?", "Champagne styles,", "decoded"],
    introSeconds: 3,
    outroSeconds: 3,
    cards: [],
  },
  {
    // Sample episode to preview the Wine Tips templates
    id: "WT-Sample",
    series: "wine-tips",
    photo: "store.jpg",
    cards: [
      {
        lines: ["Serve red wine", "slightly cooler", "than the room"],
        highlight: ["cooler"],
        byline: "Laura",
      },
      {
        lines: ["Hold the glass", "by the stem"],
        highlight: ["stem"],
        byline: "Ivano",
      },
    ],
  },
];

export const SERIES = {
  "producer-spotlight": {
    kicker: "PRODUCER",
    scriptWord: "Spotlight",
    scriptScale: 1,
    subtitle: "in conversation with",
    cardLabel: "PRODUCER SPOTLIGHT",
    // Series name written by hand above an episode title
    titleScriptWord: "Producer Spotlight",
  },
  "wine-tips": {
    kicker: "WINE",
    scriptWord: "Tips",
    // A short word: written larger so it holds the frame
    scriptScale: 1.6,
    subtitle: "with Laura & Ivano",
    cardLabel: "WINE TIPS",
    titleScriptWord: "Wine Tips",
  },
} as const;
