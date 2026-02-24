"use client";

import { motion, useInView } from "framer-motion";
import { FormEvent, useRef, useState, type InputHTMLAttributes } from "react";

interface EditorialRsvpProps {
  title?: string;
  subtitle?: string;
  deadline?: string;
  formAction?: string;
  copy?: RsvpCopy;
}

type RsvpCopy = {
  nameLabel: string;
  attendanceLabel: string;
  attendanceOptions: { value: string; label: string }[];
  dietRestrictionsLabel: string;
  submitting: string;
  submitCta: string;
  submitError: string;
  missingEndpoint: string;
  successTitle: string;
  successBody: string;
};

const DEFAULT_COPY_PL: RsvpCopy = {
  nameLabel: "Proszę podać swoje imię i nazwisko",
  attendanceLabel: "Czy planujesz przyjść na nasz ślub?",
  attendanceOptions: [
    { value: "yes", label: "Tak" },
    { value: "no", label: "Nie" },
  ],
  dietRestrictionsLabel:
    "Czy masz jakieś ograniczenia dietetyczne lub alergie pokarmowe, o których powinniśmy wiedzieć?",
  submitting: "Wysyłanie...",
  submitCta: "Wyślij odpowiedź",
  submitError: "Nie udało się wysłać odpowiedzi. Spróbuj ponownie.",
  missingEndpoint: "Brak skonfigurowanego adresu Google Apps Script.",
  successTitle: "Dziękujemy!",
  successBody: "Twoja odpowiedź została zapisana. Do zobaczenia!",
};

// Elegant input field
function EditorialInput({
  label,
  name,
  type = "text",
  required = false,
  delay = 0,
  value,
  onValueChange,
  inputProps,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  delay?: number;
  value?: string | number;
  onValueChange?: (value: string) => void;
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
}) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(value !== undefined && value !== "");

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{
        duration: 0.5,
        delay: delay * 0.5,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <input
        type={type}
        name={name}
        required={required}
        value={value ?? undefined}
        className="w-full bg-transparent border-b border-editorial-border py-3 sm:py-4 font-clean text-sm sm:text-base text-editorial-charcoal placeholder-transparent focus:outline-none focus:border-editorial-charcoal transition-colors duration-300 peer"
        placeholder={label}
        onChange={(e) => {
          const currentValue = e.target.value;
          setHasValue(currentValue.length > 0);
          onValueChange?.(currentValue);
        }}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        {...inputProps}
      />
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none font-clean
          ${
            focused || hasValue
              ? "top-0 text-[10px] sm:text-xs tracking-widest uppercase text-editorial-muted -translate-y-full"
              : "top-3 sm:top-4 text-sm sm:text-base text-editorial-stone"
          }`}
      >
        {label}
      </label>
    </motion.div>
  );
}

// Elegant radio button group
function EditorialRadioGroup({
  label,
  name,
  options,
  required = false,
  defaultValue,
  onChange,
  delay = 0,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  required?: boolean;
  defaultValue?: string;
  onChange?: (value: string) => void;
  delay?: number;
}) {
  const [selected, setSelected] = useState<string | null>(defaultValue ?? null);

  return (
    <motion.div
      className="space-y-3 sm:space-y-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{
        duration: 0.5,
        delay: delay * 0.5,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <span className="font-clean text-xs sm:text-sm text-editorial-stone block mb-2 sm:mb-4">
        {label}
      </span>
      <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
        {options.map((option, index) => (
          <label
            key={option.value}
            className={`
              flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 border cursor-pointer transition-all duration-300
              ${
                selected === option.value
                  ? "border-editorial-gold bg-editorial-gold/90 text-editorial-cream"
                  : "border-editorial-gold/30 hover:border-editorial-gold/60 text-editorial-charcoal"
              }
            `}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              className="hidden"
              required={required && index === 0}
              checked={selected === option.value}
              onChange={() => {
                setSelected(option.value);
                onChange?.(option.value);
              }}
            />
            <span className="font-clean text-sm">{option.label}</span>
          </label>
        ))}
      </div>
    </motion.div>
  );
}

// Elegant textarea
function EditorialTextarea({
  label,
  name,
  required = false,
  delay = 0,
}: {
  label: string;
  name: string;
  required?: boolean;
  delay?: number;
}) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "100px" }}
      transition={{
        duration: 0.5,
        delay: delay * 0.5,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <textarea
        name={name}
        rows={4}
        required={required}
        className="w-full bg-transparent border-b border-editorial-border py-4 font-clean text-editorial-body text-editorial-charcoal placeholder-transparent focus:outline-none focus:border-editorial-charcoal transition-colors duration-300 peer resize-none"
        placeholder={label}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
      />
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none font-clean
          ${
            focused || hasValue
              ? "top-0 text-editorial-overline text-editorial-muted -translate-y-full"
              : "top-4 text-editorial-body text-editorial-stone"
          }`}
      >
        {label}
      </label>
    </motion.div>
  );
}

export function EditorialRsvp({
  title = "Potwierdź obecność",
  subtitle = "Prosimy o odpowiedź do",
  deadline = "15 lipca 2026",
  formAction,
  copy = DEFAULT_COPY_PL,
}: EditorialRsvpProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const endpoint = formAction ?? process.env.NEXT_PUBLIC_RSVP_WEBAPP_URL;

  type RsvpPayload = {
    fullName: string | null;
    attendance: string | null;
    diet: string | null;
    dietRestrictions: string | null;
    withChildren: string | null;
    childrenCount: number | "";
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (!endpoint) {
      setSubmitError(copy.missingEndpoint);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      params.append(key, String(value));
    });

    setIsSubmitting(true);

    try {
      // Use GET with query params to avoid preflight on Vercel
      const url = `${endpoint}?${params.toString()}`;
      const response = await fetch(url, { method: "GET" });

      if (!response.ok && response.status !== 302) {
        throw new Error("Request failed");
      }

      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(copy.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="rsvp"
      className="py-14 sm:py-20 md:py-28 lg:py-32 px-3 sm:px-4 md:px-6 bg-editorial-linen relative overflow-hidden"
    >
      {/* Decorative corner frames */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l border-t border-editorial-gold/15 hidden sm:block" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r border-t border-editorial-gold/15 hidden sm:block" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l border-b border-editorial-gold/15 hidden sm:block" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r border-b border-editorial-gold/15 hidden sm:block" />

      <div className="container-editorial-narrow relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14 md:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="font-clean text-[10px] sm:text-xs tracking-widest uppercase text-editorial-gold/80 block mb-3 sm:mb-4">
            RSVP
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-editorial-charcoal mb-2 sm:mb-4">
            {title}
          </h2>
          <p className="font-clean text-sm sm:text-base text-editorial-stone">
            {subtitle}{" "}
            <span className="font-medium text-editorial-gold/90">
              {deadline}
            </span>
          </p>

          {/* Decorative botanical element */}
          <motion.div
            className="flex items-center justify-center gap-3 mt-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="w-14 h-px bg-gradient-to-r from-transparent to-editorial-gold/40" />
            <svg
              className="w-4 h-4 text-editorial-gold/60"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
            </svg>
            <div className="w-14 h-px bg-gradient-to-l from-transparent to-editorial-gold/40" />
          </motion.div>
        </motion.div>

        {/* Form */}
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            action={formAction}
            className="space-y-6 sm:space-y-8 md:space-y-10 max-w-xl mx-auto"
          >
            <EditorialInput
              label={copy.nameLabel}
              name="fullName"
              required
              delay={0.1}
            />

            <EditorialRadioGroup
              label={copy.attendanceLabel}
              name="attendance"
              options={copy.attendanceOptions}
              required
              delay={0.25}
            />

            <EditorialTextarea
              label={copy.dietRestrictionsLabel}
              name="dietRestrictions"
              required={false}
              delay={0.35}
            />

            {/* Submit button */}
            <motion.div
              className="pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-editorial-filled py-5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <motion.div
                      className="w-4 h-4 border border-editorial-cream/30 border-t-editorial-cream rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    {copy.submitting}
                  </span>
                ) : (
                  copy.submitCta
                )}
              </button>
              {submitError && (
                <p className="text-sm text-red-700 mt-3 text-center">
                  {submitError}
                </p>
              )}
            </motion.div>
          </form>
        ) : (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-editorial-gold flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-editorial-gold"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="font-editorial text-editorial-h3 text-editorial-charcoal mb-4">
              {copy.successTitle}
            </h3>
            <p className="font-clean text-editorial-body text-editorial-stone">
              {copy.successBody}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default EditorialRsvp;
