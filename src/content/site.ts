// Global site settings. Edit here.
export const IS_PROD = process.env.NODE_ENV === "production";

/** Show the testimonials section. Keep false until real quotes are added in testimonials.ts. */
export const SHOW_TESTIMONIALS = false;

/** Set to true once public/aina-noor-cv.pdf exists. */
export const CV_AVAILABLE = false;

export const site = {
  name: "Aina Noor",
  title: "Senior Digital Marketer",
  tagline: "Creative Force",
  positioning: "I help brands and businesses turn ad spend into profitable growth.",
  city: "Multan, Pakistan",
  timezone: "PKT (UTC+5)",
  languages: ["Urdu", "English"],
  email: "itsainanoor@gmail.com",
  phoneDisplay: "+92 324 1895009",
  whatsappNumber: "923241895009",
  /** Calendly / Cal.com URL. Empty = "Book a call" opens WhatsApp. */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.github.io/aina-noor-portfolio").replace(/\/$/, ""),
  links: {
    linkedin: "", // [[TBD]]
    instagram: "", // [[TBD]]
  },
  billing: [
    "Senior Digital Marketer",
    "Meta Ads",
    "Social Media",
    "Creative Strategy",
    "Multan, Pakistan",
    "Working worldwide",
    "Available now",
  ],
  beliefs: [
    "Analyse the business first",
    "Follow new trends",
    "Test diverse creatives",
    "Real profit over screen numbers",
    "I treat your money like my own",
  ],
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const BOOK_MESSAGE = "Hi Aina, I'd like to book a call about my brand's ads.";

export function bookingHref() {
  return site.bookingUrl || whatsappLink(BOOK_MESSAGE);
}

export type SceneInfo = { id: string; number: string; title: string; short: string };

export const scenes: SceneInfo[] = [
  { id: "opening-titles", number: "00", title: "Opening Titles", short: "OPENING TITLES" },
  { id: "origin", number: "01", title: "The Origin", short: "THE ORIGIN" },
  { id: "funnel", number: "02", title: "The Funnel", short: "THE FUNNEL" },
  { id: "feature-presentations", number: "03", title: "Feature Presentations", short: "FEATURE PRESENTATIONS" },
  { id: "box-office", number: "04", title: "Box Office", short: "BOX OFFICE" },
  { id: "behind-the-scenes", number: "05", title: "Behind the Scenes", short: "BEHIND THE SCENES" },
  ...(SHOW_TESTIMONIALS ? [{ id: "critics", number: "06", title: "The Critics", short: "THE CRITICS" }] : []),
  { id: "equipment", number: "07", title: "The Equipment", short: "THE EQUIPMENT" },
  { id: "final-scene", number: "08", title: "The Final Scene", short: "THE FINAL SCENE" },
  { id: "end-credits", number: "09", title: "End Credits", short: "END CREDITS" },
];
