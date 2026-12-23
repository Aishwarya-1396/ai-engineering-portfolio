import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AI & Go Engineer Portfolio",
    template: "%s | AI & Go Engineer",
  },
  description:
    "AI engineering, Go backend development, distributed systems and enterprise solution architecture.",
  keywords: [
    "AI Engineer",
    "Go Backend Engineer",
    "Enterprise Architect",
    "Distributed Systems",
    "AI Products",
  ],
  openGraph: {
    title: "Engineering Intelligence. Building Impact.",
    description:
      "Premium portfolio for AI engineering, Go backend systems and enterprise solution building.",
    type: "website",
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
