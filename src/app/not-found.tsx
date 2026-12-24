import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Page not found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="site-shell">
      <Header />
      <main id="main-content" className="not-found-page">
        <div className="container-shell not-found-layout">
          <span>404 / Page not found</span>
          <h1>The requested page could not be found.</h1>
          <p>Return to the portfolio or explore the available engineering projects.</p>
          <div className="not-found-actions">
            <Link href="/" className="primary-button">
              <ArrowLeft size={16} />
              Back to portfolio
            </Link>
            <Link href="/projects" className="secondary-button">
              View projects
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
