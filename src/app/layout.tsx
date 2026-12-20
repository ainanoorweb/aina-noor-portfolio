import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { fontVariables } from "./fonts";
import { site } from "@/content/site";
import { HEAD_SCRIPT } from "@/lib/leader";
import SmoothScroll from "@/components/global/SmoothScroll";
import RevealController from "@/components/global/RevealController";
import Grain from "@/components/global/Grain";
import Letterbox from "@/components/global/Letterbox";
import TimecodeHUD from "@/components/global/TimecodeHUD";
import SceneMenu from "@/components/global/SceneMenu";
import FilmStripProgress from "@/components/global/FilmStripProgress";
import Cursor from "@/components/global/Cursor";
import CountdownLeader from "@/components/global/CountdownLeader";

const description =
  "Aina Noor is a senior digital marketer in Multan, Pakistan. Meta Ads, social media and creative strategy that turn ad spend into real buyers: 2,100+ WhatsApp buyer conversations, best cost Rs 5.06 per chat.";

export const metadata: Metadata = {
  metadataBase: new URL(`${site.siteUrl}/`),
  title: { default: "Aina Noor · Digital Marketer · I turn ad spend into real buyers", template: "%s · Aina Noor" },
  description,
  applicationName: "Aina Noor",
  authors: [{ name: "Aina Noor" }],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Aina Noor",
    title: "Aina Noor · I turn ad spend into real buyers",
    description,
    images: [{ url: "og/og-home.png", width: 1200, height: 630, alt: "Aina Noor: I turn ad spend into real buyers." }],
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: "Aina Noor · I turn ad spend into real buyers", description, images: ["og/og-home.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F2EDE4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="sr-only-focusable fixed left-4 top-8 z-[120] btn btn-primary">
          Skip to content
        </a>
        <CountdownLeader />
        <SceneMenu />
        {children}
        <TimecodeHUD />
        <FilmStripProgress />
        <Letterbox />
        <Grain />
        <Cursor />
        <SmoothScroll />
        <RevealController />
        {site.gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
