"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useLocale } from "@/components/shared/locale-provider";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { LocalizedText } from "@/lib/types";

const COPY = {
  badge: { es: "Recomendación", en: "Recommendation" },
  title: { es: "Deja una recomendación", en: "Leave a recommendation" },
  subtitle: {
    es: "¿Hemos trabajado juntos? Cuéntame cómo fue tu experiencia. Revisaré tu recomendación y, si la apruebo, se publicará en la sección de testimonios.",
    en: "Have we worked together? Tell me about your experience. I will review your recommendation and, if approved, publish it in the testimonials section.",
  },
  name: { es: "Nombre o empresa", en: "Name or company" },
  namePlaceholder: { es: "Tu nombre o empresa", en: "Your name or company" },
  role: { es: "Rol o cargo", en: "Role or position" },
  rolePlaceholder: { es: "Ej. Ingeniero de software", en: "e.g. Software Engineer" },
  company: { es: "Empresa (opcional)", en: "Company (optional)" },
  companyPlaceholder: { es: "Nombre de la empresa", en: "Company name" },
  linkedin: { es: "Perfil de LinkedIn (opcional)", en: "LinkedIn profile (optional)" },
  linkedinPlaceholder: {
    es: "https://www.linkedin.com/in/tu-perfil",
    en: "https://www.linkedin.com/in/your-profile",
  },
  quote: { es: "Recomendación", en: "Recommendation" },
  quotePlaceholder: {
    es: "Cuéntame cómo fue trabajar conmigo, qué resolvimos juntos o qué destacarías de mi trabajo.",
    en: "Tell me what it was like working with me, what we solved together, or what you would highlight about my work.",
  },
  quoteHint: {
    es: "Mínimo 20 caracteres y máximo 800. Puedes escribirla en español o en inglés.",
    en: "At least 20 characters and up to 800. You can write it in Spanish or English.",
  },
  submitWhatsApp: { es: "Enviar por WhatsApp", en: "Send by WhatsApp" },
  back: { es: "Volver al inicio", en: "Back to home" },
  reviewNote: {
    es: "Tu recomendación se abrirá en WhatsApp. Solo debes enviar el mensaje.",
    en: "Your recommendation will open in WhatsApp. Just send the message.",
  },
  errorName: {
    es: "Escribe tu nombre o empresa (mínimo 2 caracteres).",
    en: "Enter your name or company (at least 2 characters).",
  },
  errorRole: {
    es: "Escribe tu rol o cargo (mínimo 2 caracteres).",
    en: "Enter your role or position (at least 2 characters).",
  },
  errorQuote: {
    es: "Escribe tu recomendación (mínimo 20 caracteres).",
    en: "Write your recommendation (at least 20 characters).",
  },
  errorLinkedin: {
    es: "Escribe una URL válida que empiece por http:// o https://",
    en: "Enter a valid URL starting with http:// or https://",
  },
  sentWhatsApp: {
    es: "Se abrió WhatsApp con la recomendación. Envía el mensaje para completarla.",
    en: "WhatsApp opened with the recommendation. Send the message to complete it.",
  },
  fallback: {
    es: "Si no se abrió, escríbeme por WhatsApp al",
    en: "If it did not open, message me on WhatsApp at",
  },
} satisfies Record<string, LocalizedText>;

type FieldName = "name" | "role" | "company" | "linkedin" | "quote";
type FieldErrors = Partial<Record<FieldName, string>>;

const MSG_MIN_NAME = 2;
const MSG_MIN_ROLE = 2;
const MSG_MIN_QUOTE = 20;
const MSG_MAX_QUOTE = 800;
const URL_PATTERN = /^https?:\/\/\S+\.\S+/;

const inputClass =
  "w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50";

export function RecommendContent() {
  const { locale } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const tr = (key: keyof typeof COPY) => COPY[key][locale];

  const [values, setValues] = useState({
    name: "",
    role: "",
    company: "",
    linkedin: "",
    quote: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const whatsappNumber = `${siteConfig.contact.whatsapp.countryCode}${siteConfig.contact.whatsapp.number}`;

  const update =
    (field: FieldName) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      setStatus("idle");
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };

  function validate(): { errors: FieldErrors; trimmed: typeof values } {
    const trimmed = {
      name: values.name.trim(),
      role: values.role.trim(),
      company: values.company.trim(),
      linkedin: values.linkedin.trim(),
      quote: values.quote.trim(),
    };
    const nextErrors: FieldErrors = {};

    if (trimmed.name.length < MSG_MIN_NAME) nextErrors.name = tr("errorName");
    if (trimmed.role.length < MSG_MIN_ROLE) nextErrors.role = tr("errorRole");
    if (trimmed.quote.length < MSG_MIN_QUOTE) nextErrors.quote = tr("errorQuote");
    if (trimmed.linkedin && !URL_PATTERN.test(trimmed.linkedin)) {
      nextErrors.linkedin = tr("errorLinkedin");
    }

    return { errors: nextErrors, trimmed };
  }

  function buildMessage(trimmed: typeof values): string {
    return [
      locale === "es"
        ? "Nueva recomendación para tu portafolio"
        : "New recommendation for your portfolio",
      "",
      `${tr("name")}: ${trimmed.name}`,
      `${tr("role")}: ${trimmed.role}`,
      trimmed.company
        ? `${locale === "es" ? "Empresa" : "Company"}: ${trimmed.company}`
        : null,
      trimmed.linkedin ? `LinkedIn: ${trimmed.linkedin}` : null,
      "",
      `${tr("quote")}:`,
      trimmed.quote,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
  }

  function handleSubmit() {
    const result = validate();
    if (Object.keys(result.errors).length > 0) {
      setErrors(result.errors);
      setStatus("idle");
      return;
    }

    const message = buildMessage(result.trimmed);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setStatus("sent");
  }

  const animProps = shouldReduceMotion ? {} : { variants: fadeUp };

  return (
    <section className="relative isolate min-h-[calc(100vh-4rem)] px-4 py-20 md:px-6">
      <div className="mx-auto w-full max-w-2xl">
        <motion.div
          className="space-y-8"
          variants={!shouldReduceMotion ? staggerContainer : undefined}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="space-y-3 text-center" {...animProps}>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              {tr("badge")}
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-gradient md:text-4xl">
              {tr("title")}
            </h1>
            <p className="mx-auto max-w-xl text-muted-foreground">
              {tr("subtitle")}
            </p>
          </motion.div>

          <motion.form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
            className="space-y-5 rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur-md md:p-8"
            {...animProps}
          >
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                {tr("name")}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={update("name")}
                placeholder={tr("namePlaceholder")}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={cn(inputClass, errors.name && "border-destructive")}
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="role" className="text-sm font-medium text-foreground">
                {tr("role")}
              </label>
              <input
                id="role"
                name="role"
                type="text"
                autoComplete="organization-title"
                required
                value={values.role}
                onChange={update("role")}
                placeholder={tr("rolePlaceholder")}
                aria-invalid={errors.role ? true : undefined}
                aria-describedby={errors.role ? "role-error" : undefined}
                className={cn(inputClass, errors.role && "border-destructive")}
              />
              {errors.role && (
                <p id="role-error" className="text-xs text-destructive">
                  {errors.role}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="company"
                  className="text-sm font-medium text-foreground"
                >
                  {tr("company")}
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={update("company")}
                  placeholder={tr("companyPlaceholder")}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="linkedin"
                  className="text-sm font-medium text-foreground"
                >
                  {tr("linkedin")}
                </label>
                <input
                  id="linkedin"
                  name="linkedin"
                  type="url"
                  inputMode="url"
                  value={values.linkedin}
                  onChange={update("linkedin")}
                  placeholder={tr("linkedinPlaceholder")}
                  aria-invalid={errors.linkedin ? true : undefined}
                  aria-describedby={errors.linkedin ? "linkedin-error" : undefined}
                  className={cn(inputClass, errors.linkedin && "border-destructive")}
                />
                {errors.linkedin && (
                  <p id="linkedin-error" className="text-xs text-destructive">
                    {errors.linkedin}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="quote" className="text-sm font-medium text-foreground">
                {tr("quote")}
              </label>
              <textarea
                id="quote"
                name="quote"
                required
                rows={5}
                maxLength={MSG_MAX_QUOTE}
                value={values.quote}
                onChange={update("quote")}
                placeholder={tr("quotePlaceholder")}
                aria-invalid={errors.quote ? true : undefined}
                aria-describedby={
                  errors.quote ? "quote-error quote-hint" : "quote-hint"
                }
                className={cn(
                  inputClass,
                  "min-h-32 resize-y",
                  errors.quote && "border-destructive",
                )}
              />
              {errors.quote ? (
                <p id="quote-error" className="text-xs text-destructive">
                  {errors.quote}
                </p>
              ) : null}
              <p id="quote-hint" className="text-xs text-muted-foreground">
                {tr("quoteHint")}
              </p>
            </div>

            <div className="flex">
              <Button
                type="submit"
                size="lg"
                className="neon-button h-11 w-full rounded-full"
              >
                <MessageCircle className="h-4 w-4" />
                {tr("submitWhatsApp")}
              </Button>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              {tr("reviewNote")}
            </p>

            {status !== "idle" && (
              <div
                role="status"
                className="rounded-xl border border-accent-teal/25 bg-accent-teal/5 p-4 text-sm text-muted-foreground"
              >
                <p className="flex items-start gap-2">
                  <Send className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" aria-hidden="true" />
                  <span>{tr("sentWhatsApp")}</span>
                </p>
                <p className="mt-2 pl-6 text-xs">
                  {tr("fallback")}{" "}
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent-teal underline underline-offset-2 hover:text-primary"
                  >
                    +{whatsappNumber}
                  </a>
                </p>
              </div>
            )}
          </motion.form>

          <motion.div className="flex justify-center pb-4" {...animProps}>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-11 rounded-full border-border/70 bg-background/70 px-7 hover:border-primary/40"
            >
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                {tr("back")}
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
