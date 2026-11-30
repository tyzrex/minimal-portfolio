"use client";
import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";

export default function LenisWrapper({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return <ReactLenis root options={{ smoothWheel: !reducedMotion, syncTouch: false }}>{children}</ReactLenis>;
}
