"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useContext } from "react";
import { LanguageContext } from "@/app/provider";

interface Hotel {
  name: string;
  description: string;
  distance?: string;
  link?: string;
  image?: string;
}

interface CinematicHotelsProps {
  title?: string;
  subtitle?: string;
  hotels: Hotel[];
  ctaLabel?: string;
}

function HotelCard({
  hotel,
  index,
  ctaLabel,
}: {
  hotel: Hotel;
  index: number;
  ctaLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-white border border-editorial-charcoal/15 rounded-xl p-8"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
    >
      {/* Hotel number */}
      <span className="inline-block font-editorial text-3xl text-editorial-gold mb-4">
        0{index + 1}
      </span>

      {/* Name */}
      <h3 className="font-editorial text-2xl text-editorial-charcoal mb-4">
        {hotel.name}
      </h3>

      {/* Description */}
      <p className="font-clean text-sm text-editorial-graphite leading-relaxed mb-4">
        {hotel.description}
      </p>

      {/* Distance */}
      {hotel.distance && (
        <p className="font-clean text-xs text-editorial-gold mb-6">
          {hotel.distance}
        </p>
      )}

      {/* CTA Button */}
      {hotel.link && (
        <a
          href={hotel.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border border-editorial-charcoal rounded-full text-editorial-charcoal hover:bg-editorial-charcoal hover:text-white transition-all duration-300"
        >
          <span className="font-clean text-xs tracking-[0.1em] uppercase">
            {ctaLabel}
          </span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      )}
    </motion.div>
  );
}

export function CinematicHotels({
  title,
  subtitle,
  hotels,
  ctaLabel,
}: CinematicHotelsProps) {
  const { lang } = useContext(LanguageContext);

  const displayTitle = title || (lang === "de" ? "Unterkünfte" : "Noclegi");
  const displaySubtitle =
    subtitle || (lang === "de" ? "Unsere Empfehlungen" : "Polecane przez nas");
  const displayCta = ctaLabel || (lang === "de" ? "Buchen" : "Rezerwuj");

  return (
    <section id="hotels" className="relative py-20 sm:py-24 bg-editorial-cream">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-clean text-xs tracking-[0.3em] uppercase text-editorial-muted mb-4">
            {displaySubtitle}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal">
            {displayTitle}
          </h2>
        </motion.div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {hotels.map((hotel, index) => (
            <HotelCard
              key={index}
              hotel={hotel}
              index={index}
              ctaLabel={displayCta}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
