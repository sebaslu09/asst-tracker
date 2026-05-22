"use client";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "#dashboard", label: "Dashboard" },
  { href: "#calculator", label: "CEBE Calc" },
  { href: "#projection", label: "Projections" },
  { href: "#sata", label: "SATA" },
  { href: "#model", label: "Business Model" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur border-b border-zinc-800" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <div className="flex items-center gap-2">
          <span className="text-bitcoin font-bold text-lg tracking-tight">₿</span>
          <span className="font-semibold text-white">ASST Tracker</span>
          <span className="hidden sm:inline text-zinc-500 text-sm ml-2">Strive Bitcoin Intelligence</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-zinc-400 hover:text-white text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow" />
          <span className="text-green-400 text-xs font-medium">LIVE</span>
        </div>
      </div>
    </nav>
  );
}
