"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { containDialogFocus } from "@/lib/dialog-focus";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale } from "@/provider/LocaleProvider";

export type Photograph = {
  id: string;
  url: string;
  alt: string;
  caption: string;
};
export default function PhotoGallery({ photos, screens = false }: { photos: Photograph[]; screens?: boolean }) {
  const { t } = useLocale();
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const isOpen = selected !== null;
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpened = useRef(0);
  const [failed, setFailed] = useState(false);
  const move = (direction: number) => {
    setSelected((index) =>
      index === null
        ? null
        : (index + direction + photos.length) % photos.length,
    );
    setFailed(false);
  };

  useEffect(() => {
    const element = dialog.current;
    if (selected !== null && element && !element.open) element.showModal();
    if (selected === null && element?.open) element.close();
  }, [selected]);

  useEffect(() => {
    if (!isOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = overflow;
      lenis?.start();
    };
  }, [isOpen, lenis]);

  const close = () => {
    setSelected(null);
    dialog.current?.close();
    requestAnimationFrame(() => triggers.current[lastOpened.current]?.focus());
  };
  const photo = selected === null ? null : photos[selected];

  return (
    <>
      <div className={screens ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"}>
        {photos.map((item, i) => (
          <figure key={item.id} className="min-w-0">
            <button
              ref={(element) => {
                triggers.current[i] = element;
              }}
              type="button"
              onClick={() => {
                lastOpened.current = i;
                setFailed(false);
                setSelected(i);
              }}
              aria-label={`${t.gallery.openPrefix} ${item.alt}`}
              className={`relative block ${screens ? "aspect-[16/10] border" : "aspect-[4/5]"} w-full overflow-hidden rounded-lg bg-muted group`}
            >
              <Image
                src={item.url}
                alt={item.alt}
                fill
                sizes={screens ? "(min-width: 768px) 45vw, 90vw" : "(min-width: 768px) 30vw, 45vw"}
                className={`${screens ? "object-contain" : "object-cover"} transition-transform duration-300 motion-safe:group-hover:scale-[1.02]`}
              />
            </button>
            {item.caption && (
              <figcaption className="mt-3 text-sm text-muted-foreground">
                {item.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        data-lenis-prevent
        onClose={() => setSelected(null)}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          containDialogFocus(event);
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            move(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            move(1);
          }
        }}
        aria-label={t.gallery.viewerAria}
        className="m-auto w-[94vw] max-w-5xl rounded-xl border bg-background p-4 text-foreground shadow-xl backdrop:bg-black/80"
      >
        {photo && (
          <>
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {(selected ?? 0) + 1} / {photos.length}
              </p>
              <button
                type="button"
                aria-label={t.gallery.close}
                onClick={close}
                className="flex size-10 items-center justify-center rounded-full hover:bg-secondary"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative h-[65dvh] bg-muted/30 rounded-lg">
              {failed ? (
                <p role="status" className="p-8 text-muted-foreground">
                  {t.gallery.loadError}
                </p>
              ) : (
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                  onError={() => setFailed(true)}
                />
              )}
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label={t.gallery.previous}
                className="flex size-11 items-center justify-center rounded-full border"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <p className="text-sm text-center text-muted-foreground">
                {photo.caption || photo.alt}
              </p>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label={t.gallery.next}
                className="flex size-11 items-center justify-center rounded-full border"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
