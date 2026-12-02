// Jicsaw LLC's products, as the company site lists them (the user's list,
// 2026-11-30), learning apps first: Jicsaw makes learning software and tools
// (the user, 2026-12-01). Keep every line true to what the product does today.
export interface Product {
  id: "morgrid" | "talleaves" | "twistwise" | "moltambo" | "langli";
  name: string;
  icon: string;
  kind: string;
  line: string;
  text: string;
  /** Where the product lives. */
  href: string;
  cta: string;
  /** Shown instead of the link when the product isn't out yet. */
  status?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "moltambo",
    name: "Moltambo",
    icon: "/products/moltambo.png",
    kind: "iPhone app · Learning",
    line: "Learn the times tables.",
    text: "Short practice rounds for the 1 to 12 times tables that adapt to the facts you miss, with a grid that fills in as you master each one.",
    href: "/moltambo",
    cta: "About Moltambo",
    status: "Coming soon to the App Store",
  },
  {
    id: "langli",
    name: "Langli",
    icon: "/products/langli.png",
    kind: "iPhone app · Languages",
    line: "Speak a new language.",
    text: "A new phrase every day on your home screen, heard aloud by a native-sounding voice, and pronunciation practice that tells you what it heard.",
    href: "/langli",
    cta: "About Langli",
    status: "Coming soon to the App Store",
  },
  {
    id: "twistwise",
    name: "Twistwise",
    icon: "/products/twistwise.png",
    kind: "iPhone app · Puzzles",
    line: "A 3D cube solver.",
    text: "Paint your cube's stickers or scan each side with the camera, then follow the solution one written move at a time while the 3D cube turns with you.",
    href: "https://twistwise.pages.dev",
    cta: "See Twistwise",
  },
  {
    id: "morgrid",
    name: "Morgrid",
    icon: "/products/morgrid.png",
    kind: "Energy software · Web and iPhone",
    line: "Market intelligence for energy storage.",
    text: "Live prices from U.S. grid operators, a map of every battery site, day-ahead battery plans and full-year backtests.",
    href: "https://morgrid.com",
    cta: "Visit morgrid.com",
  },
  {
    id: "talleaves",
    name: "Talleaves",
    icon: "/products/talleaves.png",
    kind: "Store · Apparel and goods",
    line: "Grow beyond ordinary.",
    text: "Clothing, drinkware and goods for the outdoors, made for your order and shipped direct.",
    // talleaves.com once it's live (the user is buying it).
    href: "https://talleaves.jicsaw.workers.dev",
    cta: "Shop Talleaves",
  },
];
