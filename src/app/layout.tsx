import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Aishwarya | AI Engineer, Go Backend Engineer & Solution Architect",
    template: "%s | Aishwarya",
  },
  description:
    "Portfolio of Aishwarya, an AI Engineer, Go Backend Engineer and Solution Architect building intelligent, production-oriented software and enterprise systems.",
  keywords: [
    "AI Engineer",
    "Go Backend Engineer",
    "Solution Architect",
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
    title: "Aishwarya | AI Engineering, Go Systems & Architecture",
    description:
      "AI engineering, Go backend systems, distributed architecture and enterprise integration.",
    type: "website",
    url: "/",
    siteName: "Aishwarya Engineering Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aishwarya | AI Engineer, Go Backend Engineer & Solution Architect",
    description:
      "Building intelligent, reliable and production-oriented software for enterprise systems.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
