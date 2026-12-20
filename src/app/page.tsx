import Hero from "@/components/scenes/Hero";
import Origin from "@/components/scenes/Origin";
import CutTo from "@/components/scenes/CutTo";
import Funnel from "@/components/scenes/Funnel";
import FeaturePresentations from "@/components/scenes/FeaturePresentations";
import BoxOffice from "@/components/scenes/BoxOffice";
import BehindTheScenes from "@/components/scenes/BehindTheScenes";
import { CriticsScene, InAssociationWith } from "@/components/scenes/Critics";
import Equipment from "@/components/scenes/Equipment";
import FinalScene from "@/components/scenes/FinalScene";
import EndCredits from "@/components/scenes/EndCredits";
import { site } from "@/content/site";
import { experience } from "@/content/experience";

function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.siteUrl}/#person`,
        name: site.name,
        jobTitle: site.title,
        description: site.positioning,
        email: `mailto:${site.email}`,
        url: `${site.siteUrl}/`,
        image: `${site.siteUrl}/photos/aina-noor-portrait-800.webp`,
        address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
        knowsLanguage: ["ur", "en"],
        worksFor: { "@type": "Organization", name: experience[0].company },
        knowsAbout: ["Meta Ads", "Social media marketing", "Creative strategy", "Google Ads", "SEO"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.siteUrl}/#service`,
        name: "Aina Noor · Digital Marketing",
        description: site.positioning,
        url: `${site.siteUrl}/`,
        email: site.email,
        telephone: "+923241895009",
        areaServed: "Worldwide",
        address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
        founder: { "@id": `${site.siteUrl}/#person` },
        serviceType: ["Meta Ads", "Google Ads", "TikTok Ads", "LinkedIn Ads", "Social media management", "SEO", "Content & creatives"],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />;
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Origin />
        <CutTo />
        <Funnel />
        <FeaturePresentations />
        <BoxOffice />
        <BehindTheScenes />
        <CriticsScene />
        <InAssociationWith />
        <Equipment />
        <FinalScene />
      </main>
      <EndCredits />
    </>
  );
}
