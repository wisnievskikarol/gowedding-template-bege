"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState, useContext } from "react";
import { LanguageContext } from "@/app/provider";

interface CinematicCountdownProps {
  weddingDate: string | Date;
  title?: string;
  subtitle?: string;
}

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return timeLeft;
}

// Animated number component with flip effect
function AnimatedNumber({ value, label }: { value: number; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Number */}
      <motion.span
        className="font-editorial text-4xl sm:text-5xl text-editorial-charcoal leading-none"
        key={value}
      >
        {String(value).padStart(2, "0")}
      </motion.span>

      {/* Label */}
      <span className="mt-3 font-clean text-xs tracking-[0.2em] uppercase text-editorial-muted">
        {label}
      </span>
    </motion.div>
  );
}

// Separator dot
function Separator() {
  return (
    <div className="flex items-center mx-4 sm:mx-6">
      <div className="w-1 h-1 rounded-full bg-editorial-gold" />
    </div>
  );
}

export function CinematicCountdown({
  weddingDate,
  title,
  subtitle,
}: CinematicCountdownProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { lang } = useContext(LanguageContext);
  const targetDate =
    typeof weddingDate === "string" ? new Date(weddingDate) : weddingDate;
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const labels =
    lang === "de"
      ? {
          days: "Tage",
          hours: "Stunden",
          minutes: "Minuten",
          seconds: "Sekunden",
        }
      : { days: "Dni", hours: "Godzin", minutes: "Minut", seconds: "Sekund" };

  const displayTitle =
    title || (lang === "de" ? "Bis zum großen Tag" : "Do wielkiego dnia");
  const displaySubtitle =
    subtitle ||
    (lang === "de" ? "Wir können es kaum erwarten" : "Nie możemy się doczekać");

  return (
    <section
      ref={containerRef}
      id="countdown"
      className="relative bg-editorial-ivory flex items-center justify-center py-20 sm:py-24"
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8">
        {/* Title Section */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="font-clean text-xs tracking-[0.3em] uppercase text-editorial-muted mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {displaySubtitle}
          </motion.p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal leading-tight">
            {displayTitle}
          </h2>
        </motion.div>

        {/* Countdown Grid */}
        <div className="flex items-center justify-center gap-6 sm:gap-10">
          <AnimatedNumber value={days} label={labels.days} />
          <Separator />
          <AnimatedNumber value={hours} label={labels.hours} />
          <Separator />
          <AnimatedNumber value={minutes} label={labels.minutes} />
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-editorial-gold/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-editorial-gold/30" />
    </section>
  );
}
