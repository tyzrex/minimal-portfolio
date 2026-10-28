"use client";
import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { containDialogFocus } from "@/lib/dialog-focus";
import { X, ArrowUpRight } from "lucide-react";

const primary = [
  { title: "Home", href: "/" },
  { title: "Work", href: "/work" },
  { title: "About", href: "/about" },
  { title: "Services", href: "/#services" },
  { title: "Contact", href: "/#contact" },
];
const secondary = [
  { title: "Photography", href: "/photography" },
  { title: "Writing", href: "/stories" },
];

export default function NavMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  useEffect(() => {
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    if (element && !element.open) element.showModal();
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
      lenis?.start();
    };
  }, [lenis]);
  return (
    <dialog
      ref={dialog}
      id="sidebar-navigation"
      aria-labelledby="navigation-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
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
            onClose();
        }
      }}
      className="site-menu fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-[min(90vw,36rem)] max-w-none border-l bg-neutral-900 text-white p-0 dark:bg-background shadow-2xl"
    >
      <div
        data-lenis-prevent
        className="h-full overflow-y-auto overscroll-contain px-6 pb-10 md:px-10"
      >
        <div className="flex h-20 md:h-28 items-center justify-between border-b border-white/15">
          <p id="navigation-title" className="text-2xl">
            Navigation
          </p>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="flex size-10 items-center justify-center rounded-full bg-accent-red hover:bg-accent-red/90"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Main navigation" className="py-10 flex flex-col gap-5">
          {primary.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={onClose}
              aria-current={
                item.href === "/#contact"
                  ? undefined
                  : (
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href)
                      )
                    ? "page"
                    : undefined
              }
              className="hero-typography-normal hover:text-accent-red aria-[current=page]:text-accent-red transition-colors"
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <nav
          aria-label="More about Sulav"
          className="flex flex-col gap-4 border-t border-white/15 pt-7 text-lg text-white/70"
        >
          {secondary.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={onClose}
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
