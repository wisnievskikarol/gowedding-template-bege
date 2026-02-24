"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState, useContext } from "react";
import { LanguageContext } from "@/app/provider";

interface CinematicHeroProps {
  guestName?: string;
  coupleName: string;
  date: Date;
  time: string;
  heroImage: string;
  translations?: {
    de?: {
      invitationText?: string;
      saveTheDate?: string;
    };
  };
}

export function CinematicHero({
  guestName = "Drodzy Goście",
  coupleName,
  date,
  time,
  heroImage,
  translations,
}: CinematicHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const { lang } = useContext(LanguageContext);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const year = date.getFullYear().toString();
  const day = date.getDate();
  const locale = lang === "de" ? "de-DE" : "pl-PL";
  const month = date.toLocaleString(locale, { month: "long" });

  const invitationText =
    lang === "de"
      ? translations?.de?.invitationText ||
        "Wir laden euch herzlich zu unserer Hochzeit ein"
      : "Zapraszamy na nasz ślub";

  const saveTheDateText =
    lang === "de"
      ? translations?.de?.saveTheDate || "Mehr erfahren"
      : "Zobacz więcej";

  const dateFormatted = `${day} ${month} ${year}`;

  return (
    <header
      ref={containerRef}
      className="relative w-full overflow-hidden bg-editorial-cream"
    >
      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Image */}
        <motion.div
          className="w-full lg:w-1/2 h-[45vh] lg:h-screen relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div className="absolute inset-0" style={{ y }}>
            <div className="relative w-full h-full">
              <Image
                src={heroImage}
                alt={coupleName}
                fill
                className="object-cover"
                priority
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-editorial-charcoal/10 to-transparent" />
            </div>
          </motion.div>

          {/* Decorative corner accent */}
          <motion.div
            className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-editorial-gold"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </motion.div>

        {/* Right Side - Content */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-12 lg:px-16 py-12 lg:py-0">
          <motion.div className="max-w-lg w-full" style={{ opacity }}>
            {/* Small label */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-3">
                <div className="w-12 h-[1px] bg-editorial-gold" />
                <span className="font-clean text-xs tracking-[0.3em] uppercase text-editorial-muted">
                  {lang === "de" ? "Hochzeitseinladung" : "Zaproszenie"}
                </span>
              </div>
            </motion.div>

            {/* Names */}
            <motion.h1
              className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-editorial-charcoal mb-6 leading-[0.95]"
              initial={{ opacity: 0, y: 30 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {coupleName}
            </motion.h1>

            {/* Invitation text */}
            <motion.p
              className="font-clean text-base text-editorial-graphite mb-6 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {invitationText}
            </motion.p>

            {/* Date & Time */}
            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-editorial text-3xl text-editorial-charcoal capitalize">
                  {dateFormatted}
                </span>
              </div>
              <span className="font-clean text-sm text-editorial-muted tracking-[0.2em] uppercase">
                {time}
              </span>
            </motion.div>

            {/* CTA Button */}
            <motion.button
              className="group inline-flex items-center gap-3 px-8 py-4 bg-editorial-charcoal text-white rounded-full hover:bg-editorial-gold transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const detailsSection = document.getElementById("countdown");
                detailsSection?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span className="font-clean text-sm tracking-[0.15em] uppercase">
                {saveTheDateText}
              </span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.button>

            {/* Year decoration */}
            <motion.div
              className="mt-16 pt-8 border-t border-editorial-charcoal/10"
              initial={{ opacity: 0 }}
              animate={isLoaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <span className="font-editorial text-8xl text-editorial-charcoal/5 select-none">
                {year}
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
