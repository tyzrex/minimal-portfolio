"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale } from "@/provider/LocaleProvider";

function formatTime(date: Date, timeZone: string, locale: string) {
  return new Intl.DateTimeFormat(locale === "de" ? "de-DE" : "en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export default function PlaceClocks() {
  const { locale, t } = useLocale();
  const [now, setNow] = useState<Date | null>(null);

  const places = [
    {
      city: t.clocks.ilmenau.city,
      country: t.clocks.ilmenau.country,
      flag: "/images/flags/de.svg",
      note: t.clocks.ilmenau.note,
      zone: "Europe/Berlin",
    },
    {
      city: t.clocks.kathmandu.city,
      country: t.clocks.kathmandu.country,
      flag: "/images/flags/np.svg",
      note: t.clocks.kathmandu.note,
      zone: "Asia/Kathmandu",
    },
  ];

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-label={t.clocks.ariaLabel}
      className="mt-6 w-full border-y border-border py-3 sm:mt-7 sm:py-4"
    >
      <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground">
        Hallo <span className="text-accent-red">·</span> नमस्ते
      </p>
      <div className="grid grid-cols-2 divide-x divide-border">
        {places.map((place) => (
          <div
            key={place.zone}
            className="min-w-0 first:pr-3 last:pl-3 sm:first:pr-5 sm:last:pl-5"
          >
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground sm:gap-2 sm:text-sm">
              <Image
                src={place.flag}
                alt=""
                aria-hidden="true"
                width={28}
                height={20}
                unoptimized
                className="h-4 w-6 shrink-0 object-contain sm:h-5 sm:w-7"
              />
              <span>{place.country}</span>
            </p>
            <p className="mt-1.5 text-sm font-medium sm:mt-2 sm:text-base">
              {place.city}{" "}
              <span className="font-normal text-muted-foreground">
                · {place.note}
              </span>
            </p>
            <p
              className="mt-1 font-mono text-base font-semibold tabular-nums leading-6 sm:text-lg sm:leading-7"
              aria-live="off"
            >
              <time dateTime={now?.toISOString()}>
                {now ? formatTime(now, place.zone, locale) : "--:--"}
              </time>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
