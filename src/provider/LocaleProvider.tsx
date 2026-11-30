"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { getDictionary, type Dictionary } from "@/content/locales";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";
import LocaleTransition from "@/components/molecules/locale-transition";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: Dictionary;
  isPending: boolean;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export default function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isPending, startTransition] = useTransition();
  const [transitionTarget, setTransitionTarget] = useState<Locale | null>(null);
  const [minHoldDone, setMinHoldDone] = useState(true);
  const minTimerRef = useRef<number | null>(null);
  const maxTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    return () => {
      if (minTimerRef.current !== null) window.clearTimeout(minTimerRef.current);
      if (maxTimerRef.current !== null) window.clearTimeout(maxTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (transitionTarget && minHoldDone && !isPending) {
      setTransitionTarget(null);
      if (maxTimerRef.current !== null) {
        window.clearTimeout(maxTimerRef.current);
        maxTimerRef.current = null;
      }
    }
  }, [transitionTarget, minHoldDone, isPending]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      if (minTimerRef.current !== null) window.clearTimeout(minTimerRef.current);
      if (maxTimerRef.current !== null) window.clearTimeout(maxTimerRef.current);

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      setMinHoldDone(false);
      setTransitionTarget(next);

      minTimerRef.current = window.setTimeout(
        () => {
          setMinHoldDone(true);
        },
        reduced ? 150 : 720,
      );

      maxTimerRef.current = window.setTimeout(() => {
        setMinHoldDone(true);
        setTransitionTarget(null);
      }, 2500);

      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = next;
      setLocaleState(next);
      startTransition(() => {
        router.refresh();
      });
    },
    [locale, router],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: getDictionary(locale),
      isPending,
    }),
    [locale, setLocale, isPending],
  );

  return (
    <LocaleContext.Provider value={value}>
      {children}
      <LocaleTransition targetLocale={transitionTarget} />
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
