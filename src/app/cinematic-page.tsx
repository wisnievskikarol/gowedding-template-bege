"use client";

import React, { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageContext } from "./provider";
import { CinematicNavbar } from "@/components/cinematic-navbar";
import { CinematicHero } from "@/components/cinematic-hero";
import { CinematicCountdown } from "@/components/cinematic-countdown";
import { CinematicDetails } from "@/components/cinematic-details";
import { CinematicSchedule } from "@/components/cinematic-schedule";
import { CinematicHotels } from "@/components/cinematic-hotels";
import { CinematicFooter } from "@/components/cinematic-footer";

type SupportedLang = "pl" | "de";

// ═══════════════════════════════════════════════════════════════
// PAGE CONFIGURATION - Edit this section to customize content
// ═══════════════════════════════════════════════════════════════

const siteConfig = {
  // Couple Information
  couple: {
    brideName: "Claudia",
    groomName: "Niklas",
    displayName: "Claudia & Niklas",
    hashtag: "ClaudiaNiklas2026",
  },

  // Event Details
  event: {
    date: new Date(2026, 7, 8), // August 8, 2026
    time: "16:00",
    location: {
      name: "Pałac Widokowy",
      address: "ul. Majdany 1, 87-100 Toruń",
      mapUrl: "https://maps.google.com/?q=Pałac+Widokowy+Toruń",
    },
    dressCode: "Elegancki",
  },

  // Parents
  parents: {
    bride: {
      father: "Drs. Budi Dikariyanto",
      mother: "Nunuk Handayani",
    },
    groom: {
      father: "Sumarno, S.Pd.",
      mother: "Sunarti, S.Pd.",
    },
  },

  // Hero Image
  heroImage: "/image/hero/WhatsApp-Image-2025-12-13-at-18.33.59.webp",

  // Gallery Images
  galleryImages: [
    {
      src: "/image/hero/WhatsApp-Image-2025-12-13-at-18.33.59.webp",
      alt: "Our story",
    },
    // Add more images here
  ],

  // Schedule
  schedule: {
    backgroundImage: "/image/hero/WhatsApp-Image-2025-12-13-at-18.33.59.webp",
  },

  // Hotels
  hotels: [
    {
      name: "Hotel Bulwar",
      description:
        "Elegancki hotel położony w samym sercu Torunia, tuż nad brzegiem Wisły. Oferuje dostęp do parkingu.",
      distance: "Ok. 5 minut samochodem od miejsca uroczystości",
      link: "https://hotelbulwar.pl/",
    },
    {
      name: "Hotel Filmar",
      description:
        "Komfortowy hotel w centrum miasta, w odległości około 15 minut spacerem od toruńskiej Starówki.",
      distance: "Ok. 9 minut samochodem od miejsca uroczystości",
      link: "https://hotelfilmar.pl/",
    },
    {
      name: "Hotel i Camping Tramp",
      description:
        "Hotel położony w pobliżu dworca kolejowego Toruń Główny. Oferuje również dostęp do parkingu.",
      distance: "Ok. 4 minuty samochodem od miejsca uroczystości",
      link: "https://www.campingtramp.pl/",
    },
  ],

  // RSVP
  rsvp: {
    deadline: "30.06.2026",
    formEndpoint: "", // Add your form endpoint here
  },
};

// Translations
const translations: Record<
  SupportedLang,
  {
    hero: { invitationText: string; saveTheDate: string };
    intro: {
      weddingTitle: string;
      storyButtonText: string;
      daughterOf: string;
      sonOf: string;
    };
    countdown: { title: string; subtitle: string };
    details: { title: string };
    schedule: {
      title: string;
      subtitle: string;
      items: { time: string; description: string }[];
    };
    gallery: { title: string; subtitle: string };
    hotels: { title: string; subtitle: string; ctaLabel: string };
    rsvp: { title: string; subtitle: string };
  }
> = {
  pl: {
    hero: {
      invitationText: "Zapraszamy na nasz ślub",
      saveTheDate: "Save the date",
    },
    intro: {
      weddingTitle: "Wesele",
      storyButtonText: "nasza historia",
      daughterOf: "Córka",
      sonOf: "Syn",
    },
    countdown: {
      title: "Do wielkiego dnia",
      subtitle: "Nie możemy się doczekać",
    },
    details: {
      title: "Szczegóły uroczystości",
    },
    schedule: {
      title: "Harmonogram dnia",
      subtitle: "Nasz wspólny dzień",
      items: [
        { time: "16:00", description: "Ceremonia ślubna" },
        { time: "17:00", description: "Składanie życzeń" },
        { time: "18:00", description: "Obiad weselny" },
        { time: "20:00", description: "Pierwszy taniec" },
        { time: "21:00", description: "Tort weselny" },
        { time: "00:00", description: "Oczepiny" },
        { time: "01:00", description: "Zabawa do rana" },
      ],
    },
    gallery: {
      title: "Nasze chwile",
      subtitle: "Wspomnienia",
    },
    hotels: {
      title: "Noclegi",
      subtitle: "Polecane przez nas",
      ctaLabel: "Rezerwuj",
    },
    rsvp: {
      title: "Potwierdź obecność",
      subtitle: "Prosimy o odpowiedź do",
    },
  },
  de: {
    hero: {
      invitationText: "Wir laden euch herzlich zu unserer Hochzeit ein",
      saveTheDate: "Save the date",
    },
    intro: {
      weddingTitle: "Die Hochzeit von",
      storyButtonText: "unsere Geschichte",
      daughterOf: "Tochter von",
      sonOf: "Sohn von",
    },
    countdown: {
      title: "Bis zum großen Tag",
      subtitle: "Wir können es kaum erwarten",
    },
    details: {
      title: "Details zur Feier",
    },
    schedule: {
      title: "Tagesablauf",
      subtitle: "Unser gemeinsamer Tag",
      items: [
        { time: "16:00", description: "Trauungszeremonie" },
        { time: "17:00", description: "Gratulationen" },
        { time: "18:00", description: "Hochzeitsessen" },
        { time: "20:00", description: "Erster Tanz" },
        { time: "21:00", description: "Hochzeitstorte" },
        { time: "00:00", description: "Mitternachtsrituale" },
        { time: "01:00", description: "Feier bis zum Morgen" },
      ],
    },
    gallery: {
      title: "Unsere Momente",
      subtitle: "Erinnerungen",
    },
    hotels: {
      title: "Unterkünfte",
      subtitle: "Unsere Empfehlungen",
      ctaLabel: "Buchen",
    },
    rsvp: {
      title: "Zusagen",
      subtitle: "Bitte antwortet bis",
    },
  },
};

// ═══════════════════════════════════════════════════════════════
// PAGE LOADER COMPONENT
// ═══════════════════════════════════════════════════════════════

function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Logo/Names */}
      <motion.h1
        className="font-editorial text-4xl sm:text-5xl text-white mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {siteConfig.couple.displayName}
      </motion.h1>

      {/* Progress bar */}
      <div className="w-48 h-[1px] bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-editorial-gold"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear" }}
        />
      </div>

      {/* Percentage */}
      <motion.span
        className="mt-4 font-clean text-xs tracking-[0.2em] text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {progress}%
      </motion.span>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function CinematicWeddingPage() {
  const { lang } = useContext(LanguageContext);
  const currentLang: SupportedLang = lang === "de" ? "de" : "pl";
  const t = translations[currentLang];
  const [isLoading, setIsLoading] = useState(true);

  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <>
      {/* Page Loader */}
      <AnimatePresence>
        {isLoading && <PageLoader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Main Content */}
      <motion.main
        className="bg-editorial-cream"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Navigation */}
        <CinematicNavbar coupleNames={siteConfig.couple.displayName} />

        {/* Hero Section - Full screen with background image */}
        <CinematicHero
          guestName="Drodzy Goście"
          coupleName={siteConfig.couple.displayName}
          date={siteConfig.event.date}
          time={siteConfig.event.time}
          heroImage={siteConfig.heroImage}
          translations={{ de: t.hero }}
        />

        {/* Countdown */}
        <CinematicCountdown
          weddingDate={siteConfig.event.date}
          title={t.countdown.title}
          subtitle={t.countdown.subtitle}
        />

        {/* Event Details */}
        <CinematicDetails
          title={t.details.title}
          location={siteConfig.event.location}
          date={siteConfig.event.date}
          time={siteConfig.event.time}
          dressCode={siteConfig.event.dressCode}
          // no background image for beige theme
        />

        {/* Schedule Timeline */}
        <CinematicSchedule
          title={t.schedule.title}
          subtitle={t.schedule.subtitle}
          items={t.schedule.items}
          backgroundImage={siteConfig.schedule.backgroundImage}
        />

        {/* Hotels */}
        <CinematicHotels
          title={t.hotels.title}
          subtitle={t.hotels.subtitle}
          hotels={siteConfig.hotels}
          ctaLabel={t.hotels.ctaLabel}
        />

        {/* Footer */}
        <CinematicFooter
          coupleName={siteConfig.couple.displayName}
          date={siteConfig.event.date}
          socialLinks={{ hashtag: siteConfig.couple.hashtag }}
        />
      </motion.main>
    </>
  );
}
