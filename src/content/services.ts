export type FunnelStage = {
  id: string;
  number: string;
  stage: string;
  outcome: string;
  services: { name: string; outcome: string }[];
  skills: string[];
  tools: string[];
  proof: { label: string; slug: string };
};

export const funnelStages: FunnelStage[] = [
  {
    id: "awareness",
    number: "01",
    stage: "Awareness",
    outcome: "Get seen by the right people, consistently.",
    services: [
      { name: "Social media management", outcome: "A consistent, scroll-stopping brand presence" },
      { name: "SEO", outcome: "Get found by buyers already searching" },
      { name: "Content & creatives", outcome: "Creative that stops the scroll and sells (graphic design, video, copy, YouTube)" },
    ],
    skills: ["Content calendars", "Reels-first content", "Graphic design", "Copywriting", "YouTube growth"],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Semrush"],
    proof: { label: "60,014 organic views · Kashan Bangles", slug: "kashan-bangles" },
  },
  {
    id: "consideration",
    number: "02",
    stage: "Consideration",
    outcome: "Put the offer in front of buyers who are ready to listen.",
    services: [
      { name: "Meta Ads (Facebook / Instagram)", outcome: "Lower cost per lead and purchase at scale" },
      { name: "Google Ads", outcome: "Capture high-intent demand" },
      { name: "TikTok Ads · LinkedIn Ads", outcome: "Reach new audiences where they scroll" },
    ],
    skills: ["Campaign structure", "Audience targeting", "Budget pacing", "Advantage+ vs manual testing"],
    tools: ["Meta Ads Manager", "Google Ads", "TikTok Ads", "LinkedIn Ads"],
    proof: { label: "877 chats at Rs 5.06 · Zyphor Bangles", slug: "zyphor-group" },
  },
  {
    id: "conversion",
    number: "03",
    stage: "Conversion",
    outcome: "Ads that convert, not just impress.",
    services: [
      { name: "Audience psychology & market research", outcome: "Messages built on why people actually buy" },
      { name: "Creative testing", outcome: "Find the version that works for you, then scale it" },
      { name: "WhatsApp-first funnels", outcome: "Click-to-message campaigns that start real buyer conversations" },
    ],
    skills: ["A/B testing", "Offer framing", "Click-to-WhatsApp", "Seasonal timing"],
    tools: ["Meta Ads Manager", "WhatsApp Business", "Instagram DM"],
    proof: { label: "43% cheaper per chat · Kashan Bangles", slug: "kashan-bangles" },
  },
  {
    id: "retention",
    number: "04",
    stage: "Retention",
    outcome: "Repeat customers and clear ROI reporting.",
    services: [
      { name: "Email / automation", outcome: "Bring buyers back without re-buying their attention" },
      { name: "Campaign analytics & reporting", outcome: "Real profit over screen numbers, reported plainly" },
    ],
    skills: ["Reporting", "Cost-per-result analysis", "Team training & mentoring"],
    tools: ["Meta Ads Manager reporting", "Meta Business Suite"],
    proof: { label: "Cost per lead down ~87% · Aqua Dental", slug: "aqua-dental-supplier" },
  },
];

export const signatureService = "Meta Ads (paid social) + creative strategy";
