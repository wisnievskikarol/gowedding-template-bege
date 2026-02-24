"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useContext } from "react";
import { LanguageContext } from "@/app/provider";

interface CoupleIntroProps {
  brideName: string;
  groomName: string;
  brideParents?: { father?: string; mother?: string };
  groomParents?: { father?: string; mother?: string };
  weddingTitle?: string;
  storyButtonText?: string;
  translations?: {
    de?: {
      weddingTitle?: string;
      storyButtonText?: string;
      daughterOf?: string;
      sonOf?: string;
    };
  };
}

// Animated line that reveals on scroll
function RevealLine({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, delay, ease: [0.23, 1, 0.32, 1] }}
    />
  );
}

// Scroll button component
function StoryButton({ text }: { text: string }) {
  return (
    <motion.button
      className="group flex flex-col items-center gap-3 text-white/70 hover:text-white transition-colors duration-500"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        const nextSection = document.getElementById("countdown");
        nextSection?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <div className="w-20 h-28 sm:w-24 sm:h-32 border border-white/30 rounded-full flex flex-col items-center justify-center gap-2 group-hover:border-white/50 transition-colors duration-500">
        <span className="font-clean text-[10px] sm:text-xs tracking-[0.15em] uppercase text-center leading-tight px-2">
          {text}
        </span>
        <motion.svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </motion.svg>
      </div>
    </motion.button>
  );
}

// Parents info component
function ParentsInfo({
  title,
  parent1,
  parent2,
  align = "left",
}: {
  title: string;
  parent1?: string;
  parent2?: string;
  align?: "left" | "right";
}) {
  const alignClass =
    align === "left" ? "text-left items-start" : "text-right items-end";

  return (
    <motion.div
      className={`flex flex-col ${alignClass}`}
      initial={{ opacity: 0, x: align === "left" ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <span className="font-clean text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/50 mb-2">
        {title}
      </span>
      {parent1 && (
        <span className="font-editorial text-sm sm:text-base text-white/80">
          {parent1}
        </span>
      )}
      {parent2 && (
        <span className="font-editorial text-sm sm:text-base text-white/80">
          {parent2}
        </span>
      )}
    </motion.div>
  );
}

export function CoupleIntro({
  brideName,
  groomName,
  brideParents,
  groomParents,
  weddingTitle,
  storyButtonText,
  translations,
}: CoupleIntroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const { lang } = useContext(LanguageContext);

  const title =
    lang === "de"
      ? translations?.de?.weddingTitle || "Die Hochzeit von"
      : weddingTitle || "Wesele";

  const buttonText =
    lang === "de"
      ? translations?.de?.storyButtonText || "unsere Geschichte"
      : storyButtonText || "nasza historia";

  const daughterOfText =
    lang === "de" ? translations?.de?.daughterOf || "Tochter von" : "Córka";

  const sonOfText =
    lang === "de" ? translations?.de?.sonOf || "Sohn von" : "Syn";

  // Split names for animation
  const fullName = `${brideName} & ${groomName}`;
  const nameLines = fullName.includes("&")
    ? fullName.split("&").map((n) => n.trim())
    : [fullName];

  return (
    <section
      ref={containerRef}
      id="couple-intro"
      className="relative min-h-screen bg-black flex flex-col items-center justify-center px-4 sm:px-8 py-20 overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-editorial-sage/5 via-transparent to-transparent opacity-50" />

      {/* Decorative corner elements */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l border-t border-white/10" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r border-t border-white/10" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l border-b border-white/10" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r border-b border-white/10" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Wedding Title */}
        <motion.p
          className="font-clean text-xs sm:text-sm tracking-[0.3em] uppercase text-white/60 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {title}
        </motion.p>

        {/* Couple Names - Large Typography */}
        <div className="text-center mb-8 sm:mb-12">
          {nameLines.map((name, lineIndex) => (
            <div key={lineIndex} className="overflow-hidden">
              <motion.h1
                className="font-editorial text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-[0.9] tracking-[-0.02em]"
                initial={{ y: 120, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{
                  duration: 1,
                  delay: 0.3 + lineIndex * 0.15,
                  ease: [0.23, 1, 0.32, 1],
                }}
              >
                {name}
              </motion.h1>
              {lineIndex === 0 && nameLines.length > 1 && (
                <motion.span
                  className="block font-editorial text-3xl sm:text-4xl md:text-5xl text-editorial-gold/70 my-2 sm:my-4"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  &
                </motion.span>
              )}
            </div>
          ))}
        </div>

        {/* Decorative line */}
        <div className="w-full max-w-md mb-12 sm:mb-16">
          <RevealLine delay={0.8} />
        </div>

        {/* Parents & Story Button Row */}
        <div className="w-full flex items-end justify-between">
          {/* Bride's Parents - Left */}
          {brideParents && (brideParents.father || brideParents.mother) && (
            <ParentsInfo
              title={daughterOfText}
              parent1={brideParents.father}
              parent2={brideParents.mother}
              align="left"
            />
          )}

          {/* Story Button - Center */}
          <div className="flex-1 flex justify-center">
            <StoryButton text={buttonText} />
          </div>

          {/* Groom's Parents - Right */}
          {groomParents && (groomParents.father || groomParents.mother) && (
            <ParentsInfo
              title={sonOfText}
              parent1={groomParents.father}
              parent2={groomParents.mother}
              align="right"
            />
          )}
        </div>
      </div>

      {/* Ambient light effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-editorial-gold/[0.02] rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
