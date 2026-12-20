import localFont from "next/font/local";

// IBM Plex Mono (Google Fonts, self-hosted woff2).
export const plexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

// Gambetta (Fontshare, variable 300–700, roman + italic): display. Preloaded.
export const gambetta = localFont({
  src: [
    { path: "../fonts/Gambetta-Variable.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/Gambetta-VariableItalic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-gambetta",
  display: "swap",
  preload: true,
  fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
});

// General Sans (Fontshare): text & UI.
export const generalSans = localFont({
  src: [
    { path: "../fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "../fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  // Not preloaded: keeps bandwidth free for the hero portrait (LCP). The size-adjusted fallback avoids layout shift.
  preload: false,
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const fontVariables = [gambetta.variable, generalSans.variable, plexMono.variable].join(" ");
