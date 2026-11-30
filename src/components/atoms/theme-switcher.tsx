"use client";

import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { Lightbulb, Moon } from "lucide-react";
import { type MouseEvent, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useLocale } from "@/provider/LocaleProvider";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export default function ThemeSwitcher() {
  const { t } = useLocale();
  const theme = useTheme();
  const [mounted, setMounted] = useState(false);

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme.resolvedTheme === "dark" ? "light" : "dark";
    const doc = document as ViewTransitionDocument;

    if (
      !doc.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      theme.setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;
    root.classList.add("theme-transition");

    const transition = doc.startViewTransition(() => {
      root.classList.remove("light", "dark");
      root.classList.add(nextTheme);
      root.style.colorScheme = nextTheme;
      flushSync(() => {
        theme.setTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(12px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
            opacity: [0, 1],
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.33, 1, 0.68, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      root.classList.remove("theme-transition");
    });
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" className="size-10 rounded-full p-0">
        <div className="size-4 animate-spin rounded-full border-b-2 border-black dark:border-white" />
      </Button>
    );
  }

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      className="size-10 rounded-full p-0"
      name={t.common.toggleTheme}
      title={t.common.toggleTheme}
      aria-label={t.common.toggleTheme}
    >
      {theme?.resolvedTheme === "dark" ? (
        <Lightbulb size={18} />
      ) : (
        <Moon size={18} />
      )}
    </Button>
  );
}
