"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-black/30 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-5 py-3 md:px-12 md:py-5 lg:px-20">
        {/* Left nav links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-[11px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors duration-500 font-light"
          >
            Collections
          </a>
          <a
            href="#"
            className="text-[11px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors duration-500 font-light"
          >
            Lookbook
          </a>
        </div>

        {/* Logo */}
        <div className="text-center">
          <h1 className="text-white text-sm md:text-xl tracking-[0.4em] uppercase font-extralight">
            Mohak
          </h1>
          <p className="text-white/40 text-[8px] md:text-[9px] tracking-[0.6em] uppercase font-light -mt-0.5">
            Godbole
          </p>
        </div>

        {/* Right nav links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-[11px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors duration-500 font-light"
          >
            Journal
          </a>
          <a
            href="#"
            className="text-[11px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors duration-500 font-light"
          >
            Contact
          </a>
        </div>

        {/* Mobile menu icon */}
        <button
          className="md:hidden text-white/70 hover:text-white transition-colors"
          aria-label="Menu"
        >
          <svg
            width="18"
            height="12"
            viewBox="0 0 20 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <line x1="0" y1="1" x2="20" y2="1" />
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="8" y1="13" x2="20" y2="13" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
