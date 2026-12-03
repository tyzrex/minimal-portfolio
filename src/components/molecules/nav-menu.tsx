"use client";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { containDialogFocus } from "@/lib/dialog-focus";
import { X, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/provider/LocaleProvider";
import LanguageSwitcher from "../atoms/language-switcher";

export default function NavMenu({ onClose }: { onClose: () => void }) {
  const { t } = useLocale();
  const primary = [
    { title: t.nav.home, href: "/" },
    { title: t.nav.work, href: "/work" },
    { title: t.nav.about, href: "/about" },
    { title: t.nav.services, href: "/#services" },
    { title: t.nav.contact, href: "/#contact" },
  ];
  const secondary = [
    { title: t.nav.photography, href: "/photography" },
    { title: t.nav.writing, href: "/stories" },
  ];
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeTimer = useRef<number | null>(null);
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);
  const [selectedIndicator, setSelectedIndicator] = useState(pathname);

  const close = () => {
    if (closeTimer.current !== null) return;
    setVisible(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    // The fifth primary link has a 200ms stagger followed by its 800ms exit.
    closeTimer.current = window.setTimeout(onClose, 1000);
  };

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const currentPadding = Number.parseFloat(
        window.getComputedStyle(document.body).paddingRight,
      ) || 0;
      document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";
    lenis?.stop();
    if (element && !element.open) element.showModal();
    // Let the dialog enter the top layer before changing its transform so the
    // browser has a real starting frame to animate from.
    const frame = requestAnimationFrame(() => setVisible(true));
    return () => {
      cancelAnimationFrame(frame);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      element?.close();
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      lenis?.start();
    };
  }, [lenis]);
  return (
    <dialog
      ref={dialog}
      data-visible={visible || undefined}
      id="sidebar-navigation"
      aria-labelledby="navigation-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={containDialogFocus}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            close();
        }
      }}
      className="site-menu fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-[min(90vw,36rem)] max-w-none bg-neutral-900 text-white p-0 dark:bg-background shadow-2xl"
    >
      <div
        data-lenis-prevent
        className="h-full overflow-y-auto overscroll-contain px-6 pb-10 md:px-10"
      >
        <div className="flex h-20 md:h-28 items-center justify-between border-b border-white/15">
          <p id="navigation-title" className="text-2xl">
            {t.nav.navigationTitle}
          </p>
          <div className="flex items-center gap-3">
            <LanguageSwitcher onDark onSwitch={close} />
            <button
              type="button"
              aria-label={t.nav.closeNavigation}
              onClick={close}
              className="flex size-10 items-center justify-center rounded-full bg-accent-red hover:bg-accent-red/90"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <nav
          aria-label={t.nav.mainAria}
          className="site-menu-links py-10 flex flex-col gap-5"
          onMouseLeave={() => setSelectedIndicator(pathname)}
        >
          {primary.map((item, index) => (
            <div
              key={item.href}
              className="site-menu-item relative flex items-center"
              style={{ "--menu-index": index } as CSSProperties}
              onMouseEnter={() => setSelectedIndicator(item.href)}
            >
              <span
                aria-hidden="true"
                className={`site-menu-indicator${selectedIndicator === item.href ? " is-selected" : ""}`}
              />
              <Link
                href={item.href}
                onClick={close}
                aria-current={
                  item.href === "/#contact"
                    ? undefined
                    : (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                      ? "page"
                      : undefined
                }
                className="hero-typography-normal hover:text-accent-red aria-[current=page]:text-accent-red transition-colors"
              >
                {item.title}
              </Link>
            </div>
          ))}
        </nav>
        <nav
          aria-label={t.nav.moreAria}
          className="flex flex-col gap-4 border-t border-white/15 pt-7 text-lg text-white/70"
        >
          {secondary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="hover:text-white"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <a
          href="mailto:sulavbaral58@gmail.com"
          className="mt-10 inline-flex max-w-full items-center gap-2 text-sm text-white/60 hover:text-white break-all"
        >
          sulavbaral58@gmail.com{" "}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
        </a>
      </div>
    </dialog>
  );
}
