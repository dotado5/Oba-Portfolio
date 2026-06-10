"use client";

import { useState, useEffect } from "react";
import type { NavItem } from "@/lib/types";
import { NAV_ITEMS } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: "100px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: scrolled
          ? "rgba(15, 15, 15, 0.92)"
          : "rgba(15, 15, 15, 0.5)",
        backdropFilter: "blur(20px)",
        transition: "background-color 0.3s ease",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="nav-inner">
        {/* Desktop links */}
        <div className="nav-links">
          {NAV_ITEMS.map((item: NavItem) => (
            <a
              key={item.label}
              href={item.href}
              id={`nav-${item.label.toLowerCase().replace(/[\s/]/g, "-")}`}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          id="nav-hamburger"
          className="nav-hamburger"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={menuOpen ? "bar bar--top open" : "bar bar--top"} />
          <span className={menuOpen ? "bar bar--mid open" : "bar bar--mid"} />
          <span className={menuOpen ? "bar bar--bot open" : "bar bar--bot"} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="nav-mobile-menu">
          {NAV_ITEMS.map((item: NavItem) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
