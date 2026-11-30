// The support and privacy pages Apple asks every app for (App Store Connect:
// Support URL https://jicsaw.com/<app>, Privacy Policy URL
// https://jicsaw.com/<app>/privacy). Keep them true to what each app does:
// the apps live in jicsawcompany/moltambo and jicsawcompany/langli.
export interface AppInfo {
  id: "moltambo" | "langli";
  name: string;
  icon: string;
  tagline: string;
  intro: string;
  features: [string, string][];
  /** What the app keeps and sends, for its privacy page. */
  privacy: { heading: string; text: string }[];
  updated: string;
}

const PRO = (name: string) => `${name} is a free download with a free first week. After that, ${name} Pro is $4.99 a month or $49.99 a year (or the local equivalent the App Store shows), billed by Apple to your Apple ID. It renews automatically unless you turn it off at least 24 hours before the period ends.`;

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
      ["No accounts, no ads", "Nothing to sign up for, and nothing leaves the iPhone."],
    ],
    privacy: [
      { heading: "What Moltambo collects", text: "Nothing. There are no accounts, no analytics, no advertising and no tracking. Your progress (which facts you've practised and mastered, your best scores and settings) is stored only on your iPhone, and deleting the app deletes it." },
      { heading: "Purchases", text: "Moltambo Pro is sold through the App Store. Apple handles payment; we never see your payment details or Apple ID. The app asks the App Store whether a subscription is active, on the device." },
      { heading: "Children", text: "Moltambo is for learners of any age, including children. Because it collects no personal information, it collects none from children. Purchases sit behind a grown-up check, and the App Store's own parental controls (Ask to Buy) apply." },
    ],
    updated: "November 30, 2026",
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
      ["Phrasebook", "Hundreds of everyday phrases by topic, with the ones you've practised marked."],
    ],
    privacy: [
      { heading: "What Langli collects", text: "No account and no personal information. There are no analytics, no advertising and no tracking. Your language, the phrases you've practised and your scores are stored only on your iPhone (and shared with Langli's own widget on the same iPhone)." },
      { heading: "Your voice", text: "When you practise a phrase, Langli uses the microphone and Apple's speech recognition to turn what you say into text, only while you hold the button. On iPhones that support it, this happens on the device. Otherwise the audio is sent to Apple to be recognised, under Apple's privacy policy. Langli doesn't record, keep or send your audio anywhere else." },
      { heading: "Listening to phrases", text: "Phrases are read aloud by the voices built into iOS, on the device." },
      { heading: "Purchases", text: "Langli Pro is sold through the App Store. Apple handles payment; we never see your payment details or Apple ID." },
    ],
    updated: "November 30, 2026",
  },
];

export const proText = PRO;
export const getApp = (id: string) => APPS.find((a) => a.id === id);
