"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const places = [
  {
    city: "Ilmenau",
    country: "Germany",
    flag: "/images/flags/de.svg",
    note: "Current",
    zone: "Europe/Berlin",
  },
  {
    city: "Kathmandu",
    country: "Nepal",
    flag: "/images/flags/np.svg",
    note: "Home",
    zone: "Asia/Kathmandu",
  },
];

function formatTime(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export default function PlaceClocks() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-label="Local times in Ilmenau and Kathmandu"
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
                {now ? formatTime(now, place.zone) : "--:--"}
              </time>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
