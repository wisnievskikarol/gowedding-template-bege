"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useContext } from "react";
import { LanguageContext } from "@/app/provider";

interface CinematicRsvpProps {
  title?: string;
  subtitle?: string;
  deadline?: string;
  formEndpoint?: string;
}

export function CinematicRsvp({
  title,
  subtitle,
  deadline,
  formEndpoint,
}: CinematicRsvpProps) {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const { lang } = useContext(LanguageContext);

  const [formData, setFormData] = useState({
    name: "",
    attendance: "",
    dietary: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copy =
    lang === "de"
      ? {
          title: title || "Zusagen",
          subtitle: subtitle || "Bitte antwortet bis",
          nameLabel: "Vor- und Nachname",
          namePlaceholder: "Euer Name",
          attendanceLabel: "Werdet ihr dabei sein?",
          attendanceYes: "Ja, wir freuen uns!",
          attendanceNo: "Leider nicht möglich",
          dietaryLabel: "Besondere Ernährungswünsche?",
          dietaryPlaceholder: "Allergien, vegetarisch, etc.",
          submit: "Antwort senden",
          submitting: "Wird gesendet...",
          successTitle: "Vielen Dank!",
          successMessage: "Eure Antwort wurde gespeichert.",
          errorMessage: "Ein Fehler ist aufgetreten. Bitte versucht es erneut.",
        }
      : {
          title: title || "Potwierdź obecność",
          subtitle: subtitle || "Prosimy o odpowiedź do",
          nameLabel: "Imię i nazwisko",
          namePlaceholder: "Wasze imię",
          attendanceLabel: "Czy będziecie z nami?",
          attendanceYes: "Tak, z przyjemnością!",
          attendanceNo: "Niestety nie możemy",
          dietaryLabel: "Szczególne wymagania dietetyczne?",
          dietaryPlaceholder: "Alergie, wegetariańskie, etc.",
          submit: "Wyślij odpowiedź",
          submitting: "Wysyłanie...",
          successTitle: "Dziękujemy!",
          successMessage: "Wasza odpowiedź została zapisana.",
          errorMessage: "Wystąpił błąd. Spróbujcie ponownie.",
        };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      if (formEndpoint) {
        await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }
      // Simulate success for demo
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } catch (err) {
      setError(copy.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={containerRef}
      id="rsvp"
      className="relative bg-editorial-cream flex items-center justify-center py-20 sm:py-24 px-4 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-editorial-gold/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-editorial-sage/5 blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative z-10 w-full max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {/* Header */}
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-editorial text-3xl sm:text-4xl text-editorial-charcoal mb-4">
                  {copy.title}
                </h2>
                <p className="font-clean text-sm text-editorial-muted">
                  {copy.subtitle}{" "}
                  <span className="text-editorial-gold">{deadline}</span>
                </p>
                <motion.div
                  className="mx-auto mt-6 w-16 h-[1px] bg-editorial-gold/40"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </motion.div>

              {/* Form */}
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-8"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {/* Name Input */}
                <div className="space-y-3">
                  <label className="block font-clean text-xs tracking-[0.2em] uppercase text-editorial-muted">
                    {copy.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder={copy.namePlaceholder}
                    className="w-full bg-transparent border-b border-editorial-charcoal/20 py-4 text-editorial-charcoal font-editorial text-xl placeholder:text-editorial-muted focus:border-editorial-gold focus:outline-none transition-colors duration-300"
                  />
                </div>

                {/* Attendance Selection */}
                <div className="space-y-4">
                  <label className="block font-clean text-xs tracking-[0.2em] uppercase text-editorial-muted">
                    {copy.attendanceLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: "yes", label: copy.attendanceYes },
                      { value: "no", label: copy.attendanceNo },
                    ].map((option) => (
                      <motion.button
                        key={option.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, attendance: option.value })
                        }
                        className={`relative p-6 border rounded-xl text-center transition-all duration-500 ${
                          formData.attendance === option.value
                            ? "border-editorial-gold bg-editorial-gold/10 text-editorial-charcoal"
                            : "border-editorial-charcoal/10 text-editorial-muted hover:border-editorial-charcoal/30"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="font-clean text-sm">
                          {option.label}
                        </span>
                        {formData.attendance === option.value && (
                          <motion.div
                            className="absolute top-3 right-3 w-2 h-2 rounded-full bg-editorial-gold"
                            layoutId="attendance-indicator"
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                            }}
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Dietary Restrictions */}
                <AnimatePresence>
                  {formData.attendance === "yes" && (
                    <motion.div
                      className="space-y-3"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <label className="block font-clean text-xs tracking-[0.2em] uppercase text-editorial-muted">
                        {copy.dietaryLabel}
                      </label>
                      <textarea
                        value={formData.dietary}
                        onChange={(e) =>
                          setFormData({ ...formData, dietary: e.target.value })
                        }
                        placeholder={copy.dietaryPlaceholder}
                        rows={3}
                        className="w-full bg-black/5 border border-editorial-charcoal/10 rounded-xl p-4 text-editorial-charcoal font-clean text-sm placeholder:text-editorial-muted focus:border-editorial-gold focus:outline-none transition-colors duration-300 resize-none"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error Message */}
                {error && (
                  <motion.p
                    className="text-red-400 text-sm text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {error}
                  </motion.p>
                )}

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={
                    isSubmitting || !formData.name || !formData.attendance
                  }
                  className="w-full py-5 bg-editorial-charcoal text-white font-clean text-sm tracking-[0.15em] uppercase rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-editorial-gold hover:text-white transition-all duration-500"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isSubmitting ? copy.submitting : copy.submit}
                </motion.button>
              </motion.form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              className="text-center py-20 sm:py-24"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="w-20 h-20 mx-auto mb-8 rounded-full border-2 border-editorial-gold flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <svg
                  className="w-10 h-10 text-editorial-gold"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <motion.path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  />
                </svg>
              </motion.div>
              <h3 className="font-editorial text-3xl text-editorial-charcoal mb-4">
                {copy.successTitle}
              </h3>
              <p className="font-clean text-editorial-muted">
                {copy.successMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-editorial-charcoal/30 pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-editorial-charcoal/30 pointer-events-none" />
    </section>
  );
}
