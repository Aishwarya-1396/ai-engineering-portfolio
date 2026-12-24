"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

type NavigationLink = {
  label: string;
  href: string;
  id: string;
  mobileOnly?: boolean;
};

const links: NavigationLink[] = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Capabilities", href: "/#expertise", id: "expertise" },
  {
    label: "Architecture",
    href: "/projects/ai-enterprise-integration-intelligence-platform#architecture",
    id: "architecture",
  },
  { label: "AI Lab", href: "/#ai-lab", id: "ai-lab" },
  {
    label: "Log Demo",
    href: "/projects/ai-enterprise-integration-intelligence-platform#ai-log-demo",
    id: "ai-log-demo",
    mobileOnly: true,
  },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

const homepageSectionIds = [
  "home",
  "about",
  "expertise",
  "projects",
  "ai-lab",
  "engineering-skills",
  "insights",
  "contact",
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState(
    pathname === "/" ? "home" : pathname.startsWith("/projects") ? "projects" : "home",
  );

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sections = homepageSectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const updateActiveSection = () => {
      const marker = window.scrollY + 180;
      let current = "home";
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }
      setActiveSection(current);
    };

    const frame = window.requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [pathname]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1);
      setActiveSection(
        hash === "architecture" || hash === "ai-log-demo"
          ? hash
          : pathname === "/"
            ? hash || "home"
            : pathname.startsWith("/projects")
              ? "projects"
              : "home",
      );
    });

    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (pathname === "/" || pathname.startsWith("/projects")) {
        setActiveSection(
          hash === "architecture" || hash === "ai-log-demo"
            ? hash
            : pathname === "/"
              ? hash || "home"
              : pathname.startsWith("/projects")
                ? "projects"
                : "home",
        );
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const isActive = (label: string) => {
    if (pathname !== "/" && label === "Architecture") return activeSection === "architecture";
    if (pathname !== "/" && label === "AI Lab") return activeSection === "ai-log-demo";
    if (pathname !== "/" && label === "Log Demo") return activeSection === "ai-log-demo";
    if (pathname !== "/") return pathname.startsWith("/projects") && label === "Projects";
    if (label === "Capabilities") return activeSection === "expertise";
    return activeSection === label.toLowerCase().replace(" ", "-");
  };

  return (
    <header className="site-header">
      <div className="container-shell nav-shell">
        <Link href="/" className="nav-brand" aria-label="Go to homepage">
          <span>A</span>
          <div>
            <b>Aishwarya N.</b>
            <small>AI Engineer · Go Backend Engineer</small>
          </div>
        </Link>

        <nav id="primary-navigation" className={open ? "nav-links nav-open" : "nav-links"} aria-label="Primary navigation">
          {links.map((link) => {
            const active = isActive(link.label);
            return (
              <Link
                href={link.href}
                key={link.label}
                className={[
                  active ? "nav-link-active" : "",
                  link.mobileOnly ? "nav-mobile-only" : "",
                ].filter(Boolean).join(" ") || undefined}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
