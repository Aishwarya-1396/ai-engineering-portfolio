export const siteConfig = {
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://ai-engineering-portfolio-aishwarya.vercel.app"
  ).replace(/\/+$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
};
