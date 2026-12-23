import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Aishwarya | AI Engineer & Go Backend Engineer",
    template: "%s | AI Engineer",
  },
  description:
    "AI engineering, Go backend development, enterprise integration architecture, distributed systems and developer productivity.",
  keywords: [
    "AI Engineer",
    "Go Backend Engineer",
    "Enterprise Solution Builder",
    "Distributed Systems",
    "IBM MQ",
    "Solace",
    "LLM Integration",
    "Claude",
    "Oracle",
  ],
  authors: [{ name: "Aishwarya" }],
  creator: "Aishwarya",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aishwarya | AI Engineering & Go Systems",
    description:
      "AI engineering, Go backend systems, enterprise integration and production reliability.",
    type: "website",
    url: "/",
    siteName: "Aishwarya Engineering Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Aishwarya | AI Engineer & Go Backend Engineer",
    description:
      "Building intelligent, reliable software for enterprise systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
