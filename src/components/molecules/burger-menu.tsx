"use client";
import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import NavMenu from "./nav-menu";
import { useLocale } from "@/provider/LocaleProvider";

export default function BurgerMenu() {
  const { t } = useLocale();
  const [isActive, setIsActive] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const previouslyOpen = useRef(false);
  useEffect(() => {
    if (!isActive && previouslyOpen.current) {
      trigger.current?.focus({ preventScroll: true });
    }
    previouslyOpen.current = isActive;
  }, [isActive]);
  const close = () => {
    setIsActive(false);
  };
  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={t.nav.openNavigation}
        aria-expanded={isActive}
        aria-controls="sidebar-navigation"
        onClick={() => setIsActive(true)}
        className="group flex size-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-red focus-visible:ring-offset-2"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-accent-red text-white transition-colors group-hover:bg-accent-red/90">
          <Menu className="size-4" aria-hidden="true" />
        </span>
      </button>
      {isActive && <NavMenu onClose={close} />}
    </>
  );
}
