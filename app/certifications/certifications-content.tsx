"use client";

import { useState } from "react";
import { useLocale } from "@/components/shared/locale-provider";
import { ArrowLeft, Award, ExternalLink, Folder } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { CertificationGroup } from "@/lib/get-certifications";

export function CertificationsContent({
  groups,
}: {
  groups: CertificationGroup[];
}) {
  const { locale } = useLocale();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<CertificationGroup | null>(
    null,
  );

  const title = locale === "es" ? "Certificaciones" : "Certifications";
  const subtitle =
    locale === "es"
      ? "Formación continua y certificaciones profesionales"
      : "Continuous learning and professional certifications";
  const backLabel = locale === "es" ? "Volver al inicio" : "Back to home";
  const backToInstitutions =
    locale === "es" ? "Volver a instituciones" : "Back to institutions";
  const emptyLabel =
    locale === "es"
      ? "No hay certificaciones disponibles por el momento."
      : "No certifications available at the moment.";
  const verifyLabel =
    locale === "es" ? "Verificar certificado" : "Verify certificate";
  const credentialLabel =
    locale === "es" ? "Ver certificado" : "View certificate";
  const certificationsCount = (count: number) =>
    count === 1
      ? locale === "es"
        ? "1 certificado"
        : "1 certificate"
      : locale === "es"
        ? `${count} certificados`
        : `${count} certificates`;

  const animProps = shouldReduceMotion ? {} : { variants: fadeUp };

  return (
    <section className="relative isolate min-h-[calc(100vh-4rem)] px-4 py-20 md:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <motion.div
          variants={!shouldReduceMotion ? staggerContainer : undefined}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* ── Header ── */}
          <motion.div className="space-y-3 text-center" {...animProps}>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              {locale === "es" ? "Formación" : "Education"}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gradient md:text-4xl">
              {title}
            </h1>
            <p className="mx-auto max-w-xl text-muted-foreground">{subtitle}</p>
          </motion.div>

          {activeGroup ? (
            <>
              {/* ── Group Certifications ── */}
              <motion.div
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                {...animProps}
              >
                {activeGroup.certifications.length > 0 ? (
                  activeGroup.certifications.map((cert, i) => {
                    // PDF certs link to the file; badge-only creds link to the
                    // verification URL. Sub-label names the action accordingly.
                    const certHref = cert.file ?? cert.badge?.url;
                    const certSubLabel = cert.file ? "PDF" : credentialLabel;
                    // Icon link naming: real certificates verify; badge-only
                    // credentials are named per-credential (unique + accurate).
                    const iconAriaLabel = cert.file
                      ? verifyLabel
                      : `${cert.title} — ${credentialLabel}`;
                    const cardText = (
                      <span className="min-w-0 flex-1">
                        {cert.badge?.tag && (
                          <span className="mb-1 inline-flex items-center rounded-full border border-accent-teal/40 bg-accent-teal/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-teal">
                            {cert.badge.tag}
                          </span>
                        )}
                        <span className="block truncate text-sm font-medium text-foreground">
                          {cert.title}
                        </span>
                        {certHref && (
                          <span className="block text-xs text-muted-foreground">
                            {certSubLabel}
                          </span>
                        )}
                      </span>
                    );
                    const externalIcon = (
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-teal" />
                    );

                    return (
                      <div
                        key={i}
                        className={cn(
                          "group flex items-center gap-4 rounded-2xl border p-5 shadow-sm backdrop-blur-md transition-all duration-200",
                          cert.badge?.highlight
                            ? "border-accent-teal/50 bg-accent-teal/5 shadow-[0_0_28px_color-mix(in_oklch,var(--accent-teal)_18%,transparent)] hover:border-accent-teal/70 hover:bg-accent-teal/10 hover:shadow-[0_0_36px_color-mix(in_oklch,var(--accent-teal)_26%,transparent)]"
                            : "border-accent-teal/20 bg-card/60 hover:border-accent-teal/40 hover:bg-card/80 hover:shadow-[0_0_28px_color-mix(in_oklch,var(--accent-teal)_12%,transparent)]",
                        )}
                      >
                        {cert.badge?.image ? (
                          cert.badge.url ? (
                            <a
                              href={cert.badge.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={iconAriaLabel}
                              className="shrink-0"
                            >
                              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-accent-teal/25 bg-accent-teal/10 transition-colors group-hover:border-accent-teal/40 group-hover:bg-accent-teal/15">
                                <Image
                                  src={cert.badge.image}
                                  alt={cert.title}
                                  width={56}
                                  height={56}
                                  className="h-full w-full object-contain p-1"
                                />
                              </div>
                            </a>
                          ) : (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-accent-teal/25 bg-accent-teal/10 transition-colors group-hover:border-accent-teal/40 group-hover:bg-accent-teal/15">
                              <Image
                                src={cert.badge.image}
                                alt={cert.title}
                                width={56}
                                height={56}
                                className="h-full w-full object-contain p-1"
                              />
                            </div>
                          )
                        ) : cert.badge?.url ? (
                          // URL-only badge (e.g. PDF cert with verification link):
                          // generic icon becomes the link to the credential.
                          <a
                            href={cert.badge.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={iconAriaLabel}
                            className="shrink-0"
                          >
                            <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-accent-teal/25 bg-accent-teal/10 text-accent-teal transition-colors group-hover:border-accent-teal/40 group-hover:bg-accent-teal/15">
                              <Award className="h-5 w-5" />
                            </div>
                          </a>
                        ) : (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-accent-teal/25 bg-accent-teal/10 text-accent-teal transition-colors group-hover:border-accent-teal/40 group-hover:bg-accent-teal/15">
                            <Award className="h-5 w-5" />
                          </div>
                        )}

                        {cert.file ? (
                          <Link
                            href={cert.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${cert.title} (PDF)`}
                            className="flex min-w-0 flex-1 items-center gap-4"
                          >
                            {cardText}
                            {externalIcon}
                          </Link>
                        ) : cert.badge?.url ? (
                          <a
                            href={cert.badge.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${cert.title} — ${credentialLabel}`}
                            className="flex min-w-0 flex-1 items-center gap-4"
                          >
                            {cardText}
                            {externalIcon}
                          </a>
                        ) : (
                          <div className="flex min-w-0 flex-1 items-center gap-4">
                            {cardText}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className="col-span-full text-center text-sm text-muted-foreground">
                    {emptyLabel}
                  </p>
                )}
              </motion.div>

              {/* ── Back to Institutions ── */}
              <motion.div className="flex justify-center pt-4" {...animProps}>
                <Button
                  onClick={() => setActiveGroup(null)}
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full border-border/70 bg-background/70 px-7 hover:border-primary/40"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {backToInstitutions}
                </Button>
              </motion.div>
            </>
          ) : (
            <>
              {/* ── Institution Groups ── */}
              <motion.div
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                {...animProps}
              >
                {groups.length > 0 ? (
                  groups.map((group, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveGroup(group)}
                      className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-accent-teal/20 bg-card/60 p-5 text-left shadow-sm backdrop-blur-md transition-all duration-200 hover:border-accent-teal/40 hover:bg-card/80 hover:shadow-[0_0_28px_color-mix(in_oklch,var(--accent-teal)_12%,transparent)]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-accent-teal/25 bg-accent-teal/10 text-accent-teal transition-colors group-hover:border-accent-teal/40 group-hover:bg-accent-teal/15">
                        {group.logo ? (
                          <Image
                            src={group.logo}
                            alt={group.name}
                            width={44}
                            height={44}
                            className="h-full w-full object-contain p-1"
                          />
                        ) : (
                          <Folder className="h-5 w-5" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {group.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {certificationsCount(group.certifications.length)}
                        </p>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-teal" />
                    </button>
                  ))
                ) : (
                  <p className="col-span-full text-center text-sm text-muted-foreground">
                    {emptyLabel}
                  </p>
                )}
              </motion.div>

              {/* ── Back to Home ── */}
              <motion.div className="flex justify-center pt-4" {...animProps}>
                <Button
                  onClick={() => router.push("/")}
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-full border-border/70 bg-background/70 px-7 hover:border-primary/40"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {backLabel}
                </Button>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>

      {/* ── Floating Back Button ── */}
      <div className="fixed top-20 left-6 z-50 hidden md:block">
        <Button
          size="icon"
          onClick={() => router.push("/")}
          className="h-10 w-10 rounded-full shadow-lg shadow-slate-400/20"
          aria-label={locale === "es" ? "Volver atrás" : "Go back"}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
