"use client";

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
        "inline-flex h-10 items-center gap-0.5 rounded-full border p-1 text-xs transition-colors",
        onDark
          ? "border-white/20 bg-white/5 text-white"
          : "border-border bg-secondary/40 text-foreground",
        className,
      )}
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        const Flag = code === "en" ? EnglishFlag : GermanFlag;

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
              "inline-flex h-8 min-w-9 items-center justify-center gap-1.5 rounded-full px-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-red sm:min-w-[5.25rem] sm:px-2.5",
              active
                ? onDark
                  ? "bg-white/10 text-white shadow-sm"
                  : "bg-background text-foreground shadow-sm dark:bg-white/10 dark:text-white"
                : onDark
                  ? "text-white/70 hover:bg-white/10 hover:text-white"
                  : "text-muted-foreground hover:bg-background hover:text-foreground",
            )}
          >
            <span
              aria-hidden="true"
              className="flex h-3 w-4 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10 dark:ring-white/20"
            >
              <Flag className="size-full object-cover" />
            </span>
            <span className="font-semibold uppercase tracking-wide sm:hidden">
              {code}
            </span>
            <span className="hidden font-medium sm:inline">
              {code === "en" ? "English" : "Deutsch"}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 shrink-0 rounded-full bg-accent-red transition-opacity",
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
