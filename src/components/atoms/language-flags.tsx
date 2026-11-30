"use client";

import { useId } from "react";

export function EnglishFlag({ className }: { className?: string }) {
  const clipId = `flag-en-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 60 36"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <clipPath id={clipId}>
        <rect width="60" height="36" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="60" height="36" fill="#012169" />
        <path d="M0,0 L60,36 M60,0 L0,36" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" strokeWidth="3.5" />
        <path d="M30,0 V36 M0,18 H60" stroke="#FFFFFF" strokeWidth="11" />
        <path d="M30,0 V36 M0,18 H60" stroke="#C8102E" strokeWidth="6.5" />
      </g>
    </svg>
  );
}

export function GermanFlag({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 3"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <rect width="5" height="3" fill="#000000" />
      <rect y="1" width="5" height="2" fill="#DD0000" />
      <rect y="2" width="5" height="1" fill="#FFCE00" />
    </svg>
  );
}
