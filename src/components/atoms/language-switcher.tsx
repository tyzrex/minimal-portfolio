"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/provider/LocaleProvider";
import { LOCALES, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { EnglishFlag, GermanFlag } from "./language-flags";

export default function LanguageSwitcher({
  className,
  onDark = false,
  onSwitch,
}: {
  className?: string;
  onDark?: boolean;
  onSwitch?: () => void;
}) {
  const { locale, setLocale, t } = useLocale();
  const reducedMotion = useReducedMotion();

  const handleSelect = (next: Locale) => {
    if (next === locale) return;
    onSwitch?.();
    setLocale(next);
  };

  return (
    <div
      role="group"
      aria-label={t.common.languageLabel}
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-full border p-1 text-xs transition-colors",
        onDark
          ? "border-white/20 bg-white/5 text-white"
          : "border-border bg-secondary/40 text-foreground",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "ml-1 relative size-5 shrink-0 overflow-hidden rounded-full ring-1",
          onDark ? "ring-white/25" : "ring-black/10 dark:ring-white/20",
        )}
        style={{ perspective: 240 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={locale}
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { rotateY: -90, scale: 0.75, opacity: 0.4 }
            }
            animate={{ rotateY: 0, scale: 1, opacity: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { rotateY: 90, scale: 0.75, opacity: 0.4 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className="block size-full"
          >
            {locale === "de" ? (
              <GermanFlag className="size-full object-cover" />
            ) : (
              <EnglishFlag className="size-full object-cover" />
            )}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative grid grid-cols-2 items-center">
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-accent-red shadow-sm transition-transform duration-300 ease-out motion-reduce:transition-none",
            locale === "de" ? "translate-x-full" : "translate-x-0",
          )}
        />
        {LOCALES.map((code) => {
          const active = locale === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => handleSelect(code)}
              aria-pressed={active}
              aria-label={
                code === "en"
                  ? t.common.switchToEnglish
                  : t.common.switchToGerman
              }
              className={cn(
                "relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full text-[11px] averta-semibold uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-red",
                active
                  ? "text-white"
                  : onDark
                    ? "text-white/70 hover:text-white"
                    : "text-muted-foreground hover:text-foreground",
              )}
            >
              {code}
            </button>
          );
        })}
      </div>
    </div>
  );
}
