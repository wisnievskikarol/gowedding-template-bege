"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useContext } from "react";
import { LanguageContext } from "@/app/provider";
import Image from "next/image";

interface ScheduleItem {
  time: string;
  title?: string;
  description: string;
  icon?: "ceremony" | "party" | "food" | "dance" | "cake" | "games";
}

interface CinematicScheduleProps {
  title?: string;
  subtitle?: string;
  items: ScheduleItem[];
  backgroundImage?: string;
}

// Timeline item component
function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: ScheduleItem;
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6 sm:gap-8"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
    >
      {/* Time */}
      <div className="flex-shrink-0 w-16 sm:w-20 text-right pt-1">
        <span className="font-editorial text-xl sm:text-2xl text-editorial-gold">
          {item.time}
        </span>
      </div>

      {/* Timeline dot and line */}
      <div className="relative flex flex-col items-center">
        <div className="w-2.5 h-2.5 rounded-full bg-editorial-gold z-10 mt-2" />
        {!isLast && <div className="w-[1px] flex-1 bg-editorial-gold/30" />}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8 sm:pb-12">
        {item.title && (
          <h4 className="font-clean text-xs tracking-[0.2em] uppercase text-editorial-muted mb-2">
            {item.title}
          </h4>
        )}
        <p className="font-editorial text-lg sm:text-xl text-editorial-charcoal leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export function CinematicSchedule({
  title,
  subtitle,
  items,
  backgroundImage,
}: CinematicScheduleProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { lang } = useContext(LanguageContext);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const displayTitle =
    title || (lang === "de" ? "Tagesablauf" : "Harmonogram dnia");
  const displaySubtitle =
    subtitle ||
    (lang === "de" ? "Unser gemeinsamer Tag" : "Nasz wspólny dzień");

  return (
    <section
      ref={containerRef}
      id="schedule"
      className="relative overflow-hidden"
    >
      {/* Background */}
      {backgroundImage ? (
        <>
          <motion.div className="absolute inset-0" style={{ y: imageY }}>
            <Image
              src={backgroundImage}
              fill
              className="object-cover"
              alt="Schedule background"
              quality={80}
            />
          </motion.div>
          <div className="absolute inset-0 bg-editorial-cream" />
        </>
      ) : (
        <div className="absolute inset-0 bg-editorial-cream" />
      )}

      {/* Content */}
      <div className="relative z-10 py-20 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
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
            <h2 className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal">
              {displayTitle}
            </h2>
            <motion.div
              className="mx-auto mt-8 w-16 h-[1px] bg-editorial-gold"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {items.map((item, index) => (
              <TimelineItem
                key={index}
                item={item}
                index={index}
                isLast={index === items.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
