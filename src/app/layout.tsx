import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-project-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Aishwarya | Senior Integration Professional | Go & AI Modernization",
    template: "%s | Aishwarya",
  },
  description:
    "Portfolio of Aishwarya, a Senior Integration Professional with 9+ years of enterprise integration experience applying Go and Generative AI to legacy modernization.",
  keywords: [
    "Senior Integration Professional",
    "AI-assisted Modernization",
    "Go Engineering",
    "Enterprise Architecture",
    "Distributed Systems",
    "IBM MQ",
    "Solace",
    "LLM Integration",
    "Go Programming",
    "Retrieval-Augmented Generation",
  ],
  authors: [{ name: "Aishwarya" }],
  creator: "Aishwarya",
  publisher: "Aishwarya",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aishwarya | Enterprise Integration, Go & AI Modernization",
    description:
      "Enterprise integration, Go modernization, AI-assisted engineering and banking systems.",
    type: "website",
    url: "/",
    siteName: "Aishwarya Engineering Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aishwarya | Senior Integration Professional | Go & AI Modernization",
    description:
      "Modernizing enterprise integrations with Go and AI-assisted engineering.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
