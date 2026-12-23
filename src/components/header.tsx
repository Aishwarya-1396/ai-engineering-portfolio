"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Projects", "#projects"],
  ["AI Lab", "#ai-lab"],
  ["Engineering", "#engineering"],
  ["Insights", "#insights"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container-shell nav-shell">
        <a href="#home" className="nav-brand" aria-label="Go to homepage">
          <span>A</span>
          <div>
            <b>ENGINEER</b>
            <small>PORTFOLIO / 2026</small>
          </div>
        </a>

        <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
