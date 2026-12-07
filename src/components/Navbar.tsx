"use client";

import { useRef, useState } from "react";

const links = [
  ["Work", "#projects"],
  ["Approach", "#method"],
  ["Research", "#research"],
  ["About", "#about"],
];

export default function Navbar({ cvUrl }: { cvUrl: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header" id="top">
      <nav className="shell nav-layout" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          button.current?.focus();
        }
      }}>
        <a className="wordmark" href="#top" onClick={closeMenu}>Smruti Ranjan Pradhan</a>
        <button
          id="theme-toggle"
          type="button"
          className="theme-toggle"
          role="switch"
          aria-label="Light theme"
          aria-checked={lightTheme}
          onClick={() => setLightTheme((on) => !on)}
        >
          <span className="theme-track" aria-hidden="true" />
          <span aria-hidden="true">{lightTheme ? "Light" : "Dark"}</span>
        </button>
        <button
          ref={button}
          className="menu-toggle"
          type="button"
          aria-controls="nav-links"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <div className="nav-links" id="nav-links" data-open={menuOpen}>
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}</a>
          ))}
          <a href={cvUrl} download onClick={closeMenu}>Download CV</a>
          <a href="#contact" onClick={closeMenu}>Open a channel</a>
        </div>
      </nav>
    </header>
  );
}
