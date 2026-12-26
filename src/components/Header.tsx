"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "experience", "projects", "skills"];
      let current = "#home";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust threshold based on layout (e.g., if top is within upper third)
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = `#${section}`;
            break;
          }
        }
      }

      if (window.scrollY < 100) {
        current = "#home";
      }

      setActiveHash(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#060b11]/80 backdrop-blur-md border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 z-50">
          <span className="text-cyan-400 text-3xl font-bold leading-none mt-1">
            *
          </span>
          <span className="text-white font-semibold text-xl tracking-tight">
            Portfolio
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-12">
          {navLinks.map((link, idx) => {
            const isActive = activeHash === link.href;
            return (
              <Link
                key={idx}
                href={link.href}
                className={`flex flex-col items-center gap-1 text-sm font-bold relative transition-colors duration-300 ${
                  isActive ? "text-cyan-400" : "text-zinc-400 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-cyan-400 shadow-neon opacity-100 scale-100"
                      : "bg-transparent opacity-0 scale-0"
                  }`}
                ></span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white hover:text-cyan-400 transition-colors z-50 relative"
        >
          {isMobileMenuOpen ? (
            <X size={32} strokeWidth={1.5} />
          ) : (
            <Menu size={32} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-[#060b11]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-10 border-b border-white/10"
          >
            {navLinks.map((link, idx) => {
              const isActive = activeHash === link.href;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-4xl font-black tracking-widest uppercase transition-colors relative flex flex-col items-center gap-4 ${
                      isActive
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                        : "text-white hover:text-cyan-400"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-neon"></span>
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
