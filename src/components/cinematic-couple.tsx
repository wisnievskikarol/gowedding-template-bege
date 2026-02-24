"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useContext } from "react";
import { LanguageContext } from "@/app/provider";
import Image from "next/image";

interface CinematicCoupleProps {
  brideName: string;
  groomName: string;
  image: string;
}

export function CinematicCouple({
  brideName,
  groomName,
  image,
}: CinematicCoupleProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { lang } = useContext(LanguageContext);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  // Parallax for image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  const title = lang === "de" ? "Das Brautpaar" : "Para Młoda";
  const desc =
    lang === "de"
      ? "Wir freuen uns darauf, diesen besonderen Tag mit unseren liebsten Menschen zu feiern."
      : "Z wielką radością zapraszamy Was do wspólnego świętowania tego wyjątkowego dnia.";

  return (
    <section
      ref={containerRef}
      className="relative py-20 sm:py-32 bg-editorial-ivory overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h3 className="font-clean text-xs tracking-[0.3em] uppercase text-editorial-muted mb-6">
                {title}
              </h3>

              <div className="flex flex-col gap-2 mb-8">
                <h2 className="font-editorial text-5xl sm:text-6xl text-editorial-charcoal">
                  {brideName}
                </h2>
                <span className="font-editorial text-4xl sm:text-5xl text-editorial-gold italic">
                  &
                </span>
                <h2 className="font-editorial text-5xl sm:text-6xl text-editorial-charcoal">
                  {groomName}
                </h2>
              </div>

              <div className="w-16 h-[1px] bg-editorial-gold mb-8" />

              <p className="font-editorial text-xl text-editorial-graphite leading-relaxed max-w-lg">
                {desc}
              </p>

              <div className="mt-12">
                <div className="inline-flex flex-col gap-1">
                  <span className="font-clean text-xs tracking-[0.2em] uppercase text-editorial-charcoal">
                    Est. 2026
                  </span>
                  <div className="h-[1px] w-full bg-editorial-charcoal/30" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <motion.div
              className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mr-0 rounded-t-[10rem] overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-editorial-gold/10 mix-blend-multiply z-10 pointer-events-none" />

              <motion.div
                style={{ y }}
                className="relative w-full h-[120%] -top-[10%]"
              >
                <Image
                  src={image}
                  alt={`${brideName} & ${groomName}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </motion.div>
            </motion.div>

            {/* Decorative Elements around image */}
            <motion.div
              className="absolute -bottom-6 -left-6 w-32 h-32 border-l border-b border-editorial-gold/30 rounded-bl-[4rem] -z-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <motion.div
              className="absolute -top-6 -right-6 w-32 h-32 border-r border-t border-editorial-gold/30 rounded-tr-[4rem] -z-10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
