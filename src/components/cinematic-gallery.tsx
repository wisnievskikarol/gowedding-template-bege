"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useContext } from "react";
import Image from "next/image";
import { LanguageContext } from "@/app/provider";

interface GalleryImage {
  src: string;
  alt?: string;
}

interface CinematicGalleryProps {
  title?: string;
  subtitle?: string;
  images: GalleryImage[];
}

// Single image with parallax effect
function GalleryImage({
  image,
  index,
  onClick,
}: {
  image: GalleryImage;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  // Different aspect ratios for visual interest
  const aspectRatios = [
    "aspect-[3/4]",
    "aspect-[4/3]",
    "aspect-square",
    "aspect-[3/4]",
    "aspect-[4/5]",
    "aspect-[4/3]",
  ];

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-lg cursor-pointer group ${aspectRatios[index % aspectRatios.length]}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.23, 1, 0.32, 1],
      }}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <Image
          src={image.src}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          alt={image.alt || "Gallery image"}
          quality={80}
        />
      </motion.div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />

      {/* Zoom icon on hover */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

// Lightbox modal
function Lightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
        onClick={onClose}
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Navigation - Previous */}
      {images.length > 1 && (
        <button
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}

      {/* Image */}
      <motion.div
        className="relative w-full h-full max-w-5xl max-h-[80vh] mx-auto px-4 flex items-center justify-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[currentIndex].src}
          fill
          className="object-contain"
          alt={images[currentIndex].alt || "Gallery image"}
          quality={90}
        />
      </motion.div>

      {/* Navigation - Next */}
      {images.length > 1 && (
        <button
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      )}

      {/* Image counter */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-clean text-sm text-white/50">
        {currentIndex + 1} / {images.length}
      </div>
    </motion.div>
  );
}

export function CinematicGallery({
  title,
  subtitle,
  images,
}: CinematicGalleryProps) {
  const { lang } = useContext(LanguageContext);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const displayTitle =
    title || (lang === "de" ? "Unsere Momente" : "Nasze chwile");
  const displaySubtitle =
    subtitle || (lang === "de" ? "Erinnerungen" : "Wspomnienia");

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % images.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-24 bg-editorial-cream overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/4 -left-40 w-80 h-80 rounded-full bg-editorial-sage/5 blur-3xl" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full bg-editorial-gold/5 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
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
            className="mx-auto mt-8 w-16 h-[1px] bg-editorial-gold/40"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
          {images.map((image, index) => (
            <div key={index} className="break-inside-avoid mb-4 sm:mb-6">
              <GalleryImage
                image={image}
                index={index}
                onClick={() => setLightboxIndex(index)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
    </section>
  );
}
