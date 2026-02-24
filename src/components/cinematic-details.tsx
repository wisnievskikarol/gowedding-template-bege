"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useContext } from "react";
import { LanguageContext } from "@/app/provider";
import Image from "next/image";

interface CinematicDetailsProps {
  title?: string;
  location: {
    name: string;
    address: string;
    mapUrl?: string;
  };
  date: Date;
  time: string;
  dressCode?: string;
  backgroundImage?: string;
}

// Animated detail card
function DetailCard({
  icon,
  label,
  value,
  delay = 0,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay?: number;
}) {
  return (
    <motion.div
      className="flex flex-col items-center text-center p-6 sm:p-8"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      {/* Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-editorial-gold flex items-center justify-center mb-5">
        <div className="text-editorial-gold">{icon}</div>
      </div>

      {/* Label */}
      <span className="font-clean text-[10px] sm:text-xs tracking-[0.3em] uppercase text-editorial-muted mb-2">
        {label}
      </span>

      {/* Value */}
      <span className="font-editorial text-xl sm:text-2xl text-editorial-charcoal leading-tight">
        {value}
      </span>
    </motion.div>
  );
}

// Icons
const CalendarIcon = () => (
  <svg
    className="w-6 h-6 sm:w-8 sm:h-8"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

const ClockIcon = () => (
  <svg
    className="w-6 h-6 sm:w-8 sm:h-8"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const LocationIcon = () => (
  <svg
    className="w-6 h-6 sm:w-8 sm:h-8"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const DressIcon = () => (
  <svg
    className="w-6 h-6 sm:w-8 sm:h-8"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
    />
  </svg>
);

export function CinematicDetails({
  title,
  location,
  date,
  time,
  dressCode,
  backgroundImage,
}: CinematicDetailsProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { lang } = useContext(LanguageContext);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  const locale = lang === "de" ? "de-DE" : "pl-PL";
  const dateFormatted = date.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const labels =
    lang === "de"
      ? {
          date: "Datum",
          time: "Uhrzeit",
          location: "Ort",
          dressCode: "Dresscode",
        }
      : {
          date: "Data",
          time: "Godzina",
          location: "Miejsce",
          dressCode: "Dress code",
        };

  const displayTitle =
    title || (lang === "de" ? "Details zur Feier" : "Szczegóły uroczystości");

  return (
    <section
      ref={containerRef}
      id="details"
      className="relative overflow-hidden bg-editorial-cream"
    >
      {/* Background Image with Parallax */}
      {backgroundImage && (
        <>
          <motion.div
            className="absolute inset-0"
            style={{ y: imageY, scale: imageScale }}
          >
            <Image
              src={backgroundImage}
              fill
              className="object-cover"
              alt="Wedding venue"
              quality={85}
            />
          </motion.div>
          {/* Solid overlay */}
          <div className="absolute inset-0 bg-editorial-cream" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center py-20 sm:py-24 px-4 sm:px-8">
        {/* Title */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal leading-tight">
            {displayTitle}
          </h2>
        </motion.div>

        {/* Details Grid */}
        <div className="w-full max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          <DetailCard
            icon={<CalendarIcon />}
            label={labels.date}
            value={dateFormatted}
            delay={0.1}
          />
          <DetailCard
            icon={<ClockIcon />}
            label={labels.time}
            value={time}
            delay={0.2}
          />
          <DetailCard
            icon={<LocationIcon />}
            label={labels.location}
            value={location.name}
            delay={0.3}
          />
          {dressCode && (
            <DetailCard
              icon={<DressIcon />}
              label={labels.dressCode}
              value={dressCode}
              delay={0.4}
            />
          )}
        </div>

        {/* Location Address & Map Link */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="font-clean text-sm text-editorial-muted mb-6">
            {location.address}
          </p>

          {location.mapUrl && (
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 border border-editorial-charcoal/30 rounded-full text-editorial-charcoal hover:bg-editorial-charcoal hover:text-white transition-all duration-300"
            >
              <span className="font-clean text-sm tracking-[0.1em] uppercase">
                {lang === "de" ? "Auf Karte anzeigen" : "Zobacz na mapie"}
              </span>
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
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
