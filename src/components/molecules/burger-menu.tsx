"use client";
import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import NavMenu from "./nav-menu";

export default function BurgerMenu() {
  const [isActive, setIsActive] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const previouslyOpen = useRef(false);
  useEffect(() => {
    if (!isActive && previouslyOpen.current) trigger.current?.focus();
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
        aria-label="Open navigation"
        aria-expanded={isActive}
        aria-controls="sidebar-navigation"
        onClick={() => setIsActive(true)}
        className="flex size-10 items-center justify-center rounded-full bg-accent-red text-white hover:bg-accent-red/90"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>
      {isActive && <NavMenu onClose={close} />}
    </>
  );
}
