"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState, useContext } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroHorizontalProps } from "@/app/types";
import { LanguageContext } from "@/app/provider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Refresh ScrollTrigger on Safari to fix viewport detection issues
  ScrollTrigger.config({ ignoreMobileResize: true });
}

// Animation variants for simple fade
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
    },
  },
};

// Simple animated title - no letter-by-letter for performance
function AnimatedTitle({ title }: { title: string }) {
  return (
    <motion.h1
      className="font-editorial text-[3rem] sm:text-[4.5rem] md:text-[6rem] lg:text-[7.5rem] xl:text-[9rem] text-editorial-charcoal leading-[0.9] tracking-[-0.02em] text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      {title}
    </motion.h1>
  );
}

// Date display component with elegant formatting
function DateDisplay({
  date,
  time,
  lang = "pl",
}: {
  date: Date;
  time: string;
  lang?: "pl" | "de";
}) {
  const locale = lang === "de" ? "de-DE" : "pl-PL";
  const dateObj = new Date(date);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString(locale, { month: "long" });
  const year = dateObj.getFullYear();
  const timeLabel = lang === "de" ? `${time} Uhr` : `godz. ${time}`;

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Decorative top line with gold */}
      <div className="w-20 h-px bg-gradient-to-r from-transparent via-editorial-gold/50 to-transparent mb-6 sm:mb-8" />

      {/* Date row - all elements same visual weight */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8">
        <span className="font-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-editorial-charcoal leading-none">
          {day}
        </span>
        <span className="font-editorial text-xl sm:text-2xl md:text-3xl lg:text-4xl text-editorial-gold/60 leading-none">
          ·
        </span>
        <span className="font-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-editorial-charcoal capitalize leading-none">
          {month}
        </span>
        <span className="font-editorial text-xl sm:text-2xl md:text-3xl lg:text-4xl text-editorial-gold/60 leading-none">
          ·
        </span>
        <span className="font-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-editorial-charcoal leading-none">
          {year}
        </span>
      </div>

      {/* Time - centered below */}
      <div className="mt-4 sm:mt-6">
        <span className="font-clean text-[10px] sm:text-xs tracking-[0.3em] uppercase text-editorial-gold/70">
          {timeLabel}
        </span>
      </div>

      {/* Decorative bottom line with gold */}
      <div className="w-20 h-px bg-gradient-to-r from-transparent via-editorial-gold/50 to-transparent mt-6 sm:mt-8" />
    </motion.div>
  );
}

// Hero image - with elegant frame
function HeroImage({
  imageSrc,
  altText,
}: {
  imageSrc: string;
  altText: string;
}) {
  return (
    <motion.div
      className="relative w-full max-w-5xl mx-auto overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Elegant frame around image */}
      <div className="relative p-3 sm:p-4 md:p-5">
        {/* Golden corner accents */}
        <div className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l border-t border-editorial-gold/30" />
        <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r border-t border-editorial-gold/30" />
        <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 border-l border-b border-editorial-gold/30" />
        <div className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 border-r border-b border-editorial-gold/30" />

        <div className="relative w-full aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] overflow-hidden">
          <Image
            src={imageSrc}
            fill
            className="object-cover object-center image-editorial"
            alt={altText}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />

          {/* Subtle vignette overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-editorial-cream/20 via-transparent to-editorial-cream/10 pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
}

// Scroll indicator - simple, no animation
function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60">
      <span className="font-clean text-[10px] tracking-[0.2em] uppercase text-editorial-charcoal font-medium">
        Scroll
      </span>
      <div className="flex flex-col items-center">
        <div className="w-px h-8 bg-editorial-charcoal" />
        <svg
          className="w-4 h-4 text-editorial-charcoal"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
}

// Main Hero Component
export function HeroEditorial({ content, heroImage }: HeroHorizontalProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const { lang } = useContext(LanguageContext);
  const overline = lang === "de" ? "Hochzeitseinladung" : "Zaproszenie ślubne";
  const hasSubtitle = Boolean(
    content.subtitle && content.subtitle.trim().length > 0,
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <header
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col px-4 sm:px-8 md:px-12 lg:px-16 pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 overflow-hidden bg-editorial-cream"
    >
      {/* Ambient background elements - botanical green theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft gradient orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-gradient-radial from-editorial-sage/8 to-transparent" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-editorial-gold/[0.03]" />
        <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-editorial-sage/[0.05]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-1 flex flex-col justify-center">
        {/* Top section - Overline & Title */}
        <div
          className={`flex flex-col items-center ${hasSubtitle ? "mb-8 sm:mb-10 md:mb-12" : "mb-10 sm:mb-12 md:mb-16"}`}
        >
          {/* Overline with decorative elements */}
          <motion.div
            className="flex items-center gap-4 mb-4 sm:mb-5 md:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="w-8 h-px bg-editorial-gold/40 hidden sm:block" />
            <p className="font-clean text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-editorial-gold/70">
              {overline}
            </p>
            <div className="w-8 h-px bg-editorial-gold/40 hidden sm:block" />
          </motion.div>

          {/* Main title - Names */}
          <AnimatedTitle title={content.title} />
        </div>

        {/* Middle section - Subtitle & Details in elegant grid */}
        {hasSubtitle && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-8 items-center mb-10 sm:mb-14 md:mb-20">
            {/* Left - decorative line with gold accent */}
            <motion.div
              className="hidden lg:flex items-center justify-end"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.23, 1, 0.32, 1],
              }}
            >
              <div className="w-full max-w-[200px] h-px bg-gradient-to-l from-editorial-gold/40 to-transparent" />
            </motion.div>

            {/* Center - Subtitle */}
            <motion.div
              className="flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                ease: [0.23, 1, 0.32, 1],
              }}
            >
              <p className="font-clean text-sm sm:text-base md:text-lg text-editorial-stone italic leading-relaxed max-w-md">
                {content.subtitle}
              </p>
            </motion.div>

            {/* Right - decorative line with gold accent */}
            <motion.div
              className="hidden lg:flex items-center justify-start"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.23, 1, 0.32, 1],
              }}
            >
              <div className="w-full max-w-[200px] h-px bg-gradient-to-r from-editorial-gold/40 to-transparent" />
            </motion.div>
          </div>
        )}

        {/* Date & Location section */}
        <div className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          {/* Date display */}
          <DateDisplay
            date={content.date}
            time={content.time}
            lang={lang === "de" ? "de" : "pl"}
          />

          {/* Location with icon-like styling - botanical border */}
          <motion.div
            className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-editorial-gold/20 bg-editorial-ivory/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          >
            <svg
              className="w-3.5 h-3.5 text-editorial-gold/70"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            <span className="font-clean text-[10px] sm:text-xs tracking-[0.15em] uppercase text-editorial-stone">
              {content.address}
            </span>
          </motion.div>
        </div>

        {/* Hero image - with elegant framing */}
        <div className="w-full mt-8 sm:mt-10 md:mt-12">
          <HeroImage
            imageSrc={heroImage.imageSrc}
            altText={heroImage.altText}
          />
        </div>
      </div>

      {/* Scroll indicator at bottom */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="font-clean text-[9px] tracking-[0.2em] uppercase text-editorial-stone">
          Scroll
        </span>
        <div className="w-px h-6 bg-gradient-to-b from-editorial-gold/50 to-transparent" />
      </motion.div>
    </header>
  );
}

export default HeroEditorial;
