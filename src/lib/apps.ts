// The support and privacy pages Apple asks every app for (App Store Connect:
// Support URL https://jicsaw.com/<app>, Privacy Policy URL
// https://jicsaw.com/<app>/privacy). Keep them true to what each app does:
// the apps live in jicsaw-llc/moltambo and jicsaw-llc/langli.
export interface AppInfo {
  id: "moltambo" | "langli";
  name: string;
  icon: string;
  tagline: string;
  intro: string;
  features: [string, string][];
  /** The web version, to try it in a browser. */
  web: string;
  /** What the app keeps and sends, for its privacy page. */
  privacy: { heading: string; text: string }[];
  updated: string;
}

const PRICE = (name: string) => `${name} costs $0.99 once, when you download it from the App Store (or the local equivalent the App Store shows). There's no subscription and nothing to buy inside the app: every part of it is included.`;

export const APPS: AppInfo[] = [
  {
    id: "moltambo",
    name: "Moltambo",
    icon: "/products/moltambo.png",
    tagline: "Learn the times tables.",
    intro: "Moltambo teaches the multiplication tables from 1 × 1 to 12 × 12 in short practice rounds. It notices which facts you miss and brings them back until they stick, and a 12 × 12 grid fills in as you master each one.",
    features: [
      ["Practice rounds", "Ten questions at a time from the tables you choose, with the facts you miss coming back more often."],
      ["Beat the clock", "A 60-second challenge for speed once the facts are known."],
      ["The mastery grid", "Every fact from 1 × 1 to 12 × 12, coloured in as it's mastered, so progress is easy to see."],
      ["Your progress", "Facts mastered, your day streak, your Beat the clock best and each table's progress, with a button to share them."],
      ["No accounts, no ads", "Nothing to sign up for, and nothing leaves the iPhone."],
    ],
    web: "https://moltambo.jicsaw.workers.dev",
    privacy: [
      { heading: "What Moltambo collects", text: "Nothing. There are no accounts, no analytics, no advertising and no tracking. Your progress (which facts you've practised and mastered, your best scores and settings) is stored only on your iPhone, and deleting the app deletes it." },
      { heading: "Purchases", text: "Moltambo is a paid download sold through the App Store, with no purchases inside the app. Apple handles payment; we never see your payment details or Apple ID." },
      { heading: "Sharing your progress", text: "Share my progress opens the iPhone's share sheet with a line of text about your progress. Nothing is sent unless you choose where to share it." },
      { heading: "Children", text: "Moltambo is for learners of any age, including children. Because it collects no personal information, it collects none from children. There is nothing to buy inside the app, and the App Store's own parental controls (Ask to Buy) apply to downloading it." },
    ],
    updated: "December 3, 2026",
  },
  {
    id: "langli",
    name: "Langli",
    icon: "/products/langli.png",
    tagline: "Speak a new language.",
    intro: "Langli puts a new phrase in the language you're learning on your home screen every day, reads it aloud, and lets you practise saying it: speak, and Langli shows what it heard and how close you were. Spanish, French, German, Italian, Portuguese and Japanese.",
    features: [
      ["A phrase a day", "Today's phrase, with its meaning, on the Today screen and in a home-screen widget."],
      ["Hear it", "Every phrase read aloud by the iPhone's own voice for that language, at normal speed or slowly."],
      ["Say it", "Pronunciation practice: Langli listens, shows the words it recognised, and scores how close you came."],
      ["Phrasebook", "Everyday phrases in five topics, with your best score on each."],
      ["Your progress", "Your day streak, phrases practised and mastered, and each language's progress, with a button to share them."],
    ],
    web: "https://langli.jicsaw.workers.dev",
    privacy: [
      { heading: "What Langli collects", text: "No account and no personal information. There are no analytics, no advertising and no tracking. Your language, the phrases you've practised and your scores are stored only on your iPhone (and shared with Langli's own widget on the same iPhone)." },
      { heading: "Your voice", text: "When you practise a phrase, Langli uses the microphone and Apple's speech recognition to turn what you say into text, only while you hold the button. On iPhones that support it, this happens on the device. Otherwise the audio is sent to Apple to be recognised, under Apple's privacy policy. Langli doesn't record, keep or send your audio anywhere else." },
      { heading: "Listening to phrases", text: "Phrases are read aloud by the voices built into iOS, on the device." },
      { heading: "Purchases", text: "Langli is a paid download sold through the App Store, with no purchases inside the app. Apple handles payment; we never see your payment details or Apple ID." },
      { heading: "Sharing your progress", text: "Share my progress opens the iPhone's share sheet with a line of text about your progress. Nothing is sent unless you choose where to share it." },
    ],
    updated: "December 3, 2026",
  },
];

export const priceText = PRICE;
export const getApp = (id: string) => APPS.find((a) => a.id === id);
