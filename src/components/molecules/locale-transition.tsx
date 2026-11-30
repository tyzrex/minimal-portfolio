"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EnglishFlag, GermanFlag } from "@/components/atoms/language-flags";
import type { Locale } from "@/lib/i18n";

const copy: Record<
  Locale,
  {
    code: string;
    greeting: string;
    subtitle: string;
  }
> = {
  en: {
    code: "EN",
    greeting: "नमस्ते",
    subtitle: "Preparing your experience in English…",
  },
  de: {
    code: "DE",
    greeting: "Hallo",
    subtitle: "Erlebnis wird auf Deutsch vorbereitet…",
  },
};

export default function LocaleTransition({
  targetLocale,
}: {
  targetLocale: Locale | null;
}) {
  const reducedMotion = useReducedMotion();
  const content = targetLocale ? copy[targetLocale] : null;

  return (
    <AnimatePresence>
      {targetLocale && content && (
        <motion.div
          key={targetLocale}
          role="status"
          aria-live="polite"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -12, transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] } }
          }
          transition={
            reducedMotion ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }
          }
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-background/95 px-6 text-foreground backdrop-blur-md"
        >
          <motion.div
            aria-hidden="true"
            initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
            style={{ transformOrigin: "left" }}
            className="fixed inset-x-0 top-0 h-[3px] bg-accent-red"
          />

          <motion.div
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex flex-col items-center text-center"
          >
            <div className="mb-6 flex items-center gap-3">
              <motion.div
                initial={
                  reducedMotion ? undefined : { rotateY: -90, scale: 0.85 }
                }
                animate={
                  reducedMotion ? undefined : { rotateY: 0, scale: 1 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                }
                className="size-10 overflow-hidden rounded-full ring-1 ring-border shadow-sm"
              >
                {targetLocale === "de" ? (
                  <GermanFlag className="size-full object-cover" />
                ) : (
                  <EnglishFlag className="size-full object-cover" />
                )}
              </motion.div>
              <span className="rounded-full border px-2.5 py-0.5 text-xs averta-semibold tracking-widest text-muted-foreground">
                {content.code}
              </span>
            </div>

            <p className="hero-typography pt-[0.12em] !text-center">
              <span className="text-gradient">{content.greeting}</span>
              <span className="text-accent-red">.</span>
            </p>

            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              {content.subtitle}
            </p>

            <div
              aria-hidden="true"
              className="mt-6 h-[2px] w-36 overflow-hidden rounded-full bg-border"
            >
              <motion.div
                initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                }
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-accent-red"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
