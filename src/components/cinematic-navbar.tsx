"use client";

import { useState, useEffect, useContext } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { LanguageContext } from "@/app/provider";

type SupportedLang = "pl" | "de";

interface CinematicNavbarProps {
  coupleNames?: string;
  links?: { label: string; href: string }[];
}

const NAV_LINKS: Record<SupportedLang, { label: string; href: string }[]> = {
  pl: [
    { label: "Szczegóły", href: "#details" },
    { label: "Galeria", href: "#gallery" },
    { label: "RSVP", href: "#rsvp" },
  ],
  de: [
    { label: "Details", href: "#details" },
    { label: "Galerie", href: "#gallery" },
    { label: "RSVP", href: "#rsvp" },
  ],
};

export function CinematicNavbar({ coupleNames, links }: CinematicNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { lang, setLang } = useContext(LanguageContext);
  const currentLang: SupportedLang = lang === "de" ? "de" : "pl";
  const navLinks = links ?? NAV_LINKS[currentLang];

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 100);
  });

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Main Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-editorial-cream/95 backdrop-blur-md"
            : "bg-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo / Couple Names - Hidden on scroll for minimal look */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: isScrolled ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {coupleNames && (
                <span
                  className={`font-editorial text-lg sm:text-xl tracking-wide transition-colors duration-300 ${isScrolled ? "text-editorial-charcoal" : "text-editorial-charcoal"}`}
                >
                  {coupleNames}
                </span>
              )}
            </motion.div>

            {/* Desktop Navigation - Centered */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-8 lg:space-x-12">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`relative font-clean text-xs tracking-[0.2em] uppercase transition-colors duration-300 group ${isScrolled ? "text-editorial-charcoal/80 hover:text-editorial-charcoal" : "text-editorial-charcoal/80 hover:text-editorial-charcoal"}`}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    {link.label}
                    {/* Animated underline */}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-editorial-gold group-hover:w-full transition-all duration-300" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Language Toggle */}
            <div className="hidden md:flex items-center">
              <div
                className={`flex items-center rounded-full p-1 border transition-colors duration-300 ${isScrolled ? "bg-editorial-charcoal/5 border-editorial-charcoal/10" : "bg-editorial-charcoal/5 border-editorial-charcoal/10"}`}
              >
                <button
                  onClick={() => setLang("pl")}
                  className={`px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase rounded-full transition-all duration-300 ${
                    currentLang === "pl"
                      ? isScrolled
                        ? "bg-editorial-charcoal text-white"
                        : "bg-editorial-charcoal text-white"
                      : isScrolled
                        ? "text-editorial-charcoal/60 hover:text-editorial-charcoal"
                        : "text-editorial-charcoal/60 hover:text-editorial-charcoal"
                  }`}
                >
                  PL
                </button>
                <button
                  onClick={() => setLang("de")}
                  className={`px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase rounded-full transition-all duration-300 ${
                    currentLang === "de"
                      ? isScrolled
                        ? "bg-editorial-charcoal text-white"
                        : "bg-editorial-charcoal text-white"
                      : isScrolled
                        ? "text-editorial-charcoal/60 hover:text-editorial-charcoal"
                        : "text-editorial-charcoal/60 hover:text-editorial-charcoal"
                  }`}
                >
                  DE
                </button>
              </div>
            </div>

            {/* Mobile Menu Button - Minimal Design */}
            <motion.button
              className={`md:hidden relative w-10 h-10 flex items-center justify-center transition-all duration-300 ${
                isScrolled ? "" : "drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              <div className="relative w-5 h-3 flex flex-col justify-between">
                <motion.span
                  className="block w-full h-[1px] bg-editorial-charcoal origin-center"
                  animate={
                    isMobileMenuOpen
                      ? { rotate: 45, y: 5 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.25 }}
                />
                <motion.span
                  className="block w-full h-[1px] bg-editorial-charcoal"
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.15 }}
                />
                <motion.span
                  className="block w-full h-[1px] bg-editorial-charcoal origin-center"
                  animate={
                    isMobileMenuOpen
                      ? { rotate: -45, y: -5 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.25 }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-editorial-cream/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Menu Content */}
            <div className="relative h-full flex flex-col items-center justify-center px-8">
              {/* Navigation Links */}
              <nav className="flex flex-col items-center space-y-8">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal hover:text-editorial-gold transition-colors duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>

              {/* Language Toggle - Mobile */}
              <motion.div
                className="mt-12 flex items-center bg-white/5 rounded-full p-1 border border-editorial-charcoal/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <button
                  onClick={() => setLang("pl")}
                  className={`px-6 py-2 text-sm tracking-[0.2em] uppercase rounded-full transition-all duration-300 ${
                    currentLang === "pl"
                      ? "bg-editorial-charcoal text-white"
                      : "text-editorial-charcoal/60 hover:text-editorial-charcoal"
                  }`}
                >
                  PL
                </button>
                <button
                  onClick={() => setLang("de")}
                  className={`px-6 py-2 text-sm tracking-[0.2em] uppercase rounded-full transition-all duration-300 ${
                    currentLang === "de"
                      ? "bg-editorial-charcoal text-white"
                      : "text-editorial-charcoal/60 hover:text-editorial-charcoal"
                  }`}
                >
                  DE
                </button>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-editorial-charcoal/30" />
                  <span className="font-editorial text-editorial-charcoal/30">
                    ♥
                  </span>
                  <div className="w-12 h-[1px] bg-editorial-charcoal/30" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
