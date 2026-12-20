export type Credit = { department: string; tools: string[] };

export const toolCredits: Credit[] = [
  { department: "Paid media", tools: ["Meta Ads Manager", "Google Ads", "TikTok Ads", "LinkedIn Ads"] },
  { department: "Search", tools: ["Semrush"] },
  { department: "Design & content", tools: ["Adobe Photoshop", "Adobe Illustrator"] },
  { department: "Analytics", tools: ["Campaign analytics & reporting", "Meta Business Suite"] },
  { department: "Training", tools: ["Team training & mentoring"] },
];

export type Certification = { name: string; year?: string; tbd?: boolean };

export const certifications: Certification[] = [
  { name: "Professional Certification in Digital Marketing" },
  { name: "Professional Certification in Social Media Management" },
  { name: "Professional Certification in Graphic Design" },
  { name: "[[TBD: Meta certification name + year]]", tbd: true },
];
