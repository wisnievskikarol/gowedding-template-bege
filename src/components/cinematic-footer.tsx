"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useContext } from "react";
import { LanguageContext } from "@/app/provider";

interface CinematicFooterProps {
  coupleName: string;
  date: Date;
  socialLinks?: {
    instagram?: string;
    hashtag?: string;
  };
}

export function CinematicFooter({
  coupleName,
  date,
  socialLinks,
}: CinematicFooterProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const { lang } = useContext(LanguageContext);

  const locale = lang === "de" ? "de-DE" : "pl-PL";
  const dateFormatted = date.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const thankYouText =
    lang === "de"
      ? "Vielen Dank, dass ihr diesen besonderen Tag mit uns teilt"
      : "Dziękujemy, że dzielicie z nami ten wyjątkowy dzień";

  const madeWithLove =
    lang === "de" ? "Mit Liebe gemacht" : "Stworzone z miłością";

  return (
    <footer
      ref={containerRef}
      className="relative bg-editorial-cream py-20 sm:py-24 border-t border-editorial-charcoal/10"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
        {/* Couple Names */}
        <motion.h2
          className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {coupleName}
        </motion.h2>

        {/* Date */}
        <motion.p
          className="font-clean text-sm tracking-[0.2em] uppercase text-editorial-muted mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {dateFormatted}
        </motion.p>

        {/* Thank you message */}
        <motion.p
          className="font-editorial text-xl sm:text-2xl text-editorial-charcoal max-w-lg mx-auto mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {thankYouText}
        </motion.p>

        {/* Hashtag */}
        {socialLinks?.hashtag && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="inline-block px-6 py-3 bg-white border-2 border-editorial-gold rounded-full font-clean text-sm tracking-[0.1em] text-editorial-gold">
              #{socialLinks.hashtag}
            </span>
          </motion.div>
        )}

        {/* Decorative line */}
        <motion.div
          className="w-16 h-[1px] bg-editorial-charcoal/20 mx-auto mb-8"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Credits */}
        <motion.p
          className="font-clean text-xs tracking-[0.15em] uppercase text-editorial-muted"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {madeWithLove} ♥
        </motion.p>
      </div>

      {/* Scroll to top button */}
      <motion.button
        className="absolute bottom-8 right-8 w-12 h-12 border-2 border-editorial-charcoal rounded-full flex items-center justify-center text-editorial-charcoal hover:bg-editorial-charcoal hover:text-white transition-all duration-300"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </footer>
  );
}
