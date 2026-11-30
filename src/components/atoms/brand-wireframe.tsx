"use client";

import { useId, useRef, useState } from "react";
import BasketballGame from "./basketball-game";
import geometry from "@/content/brand-geometry.json";
import { useLocale } from "@/provider/LocaleProvider";

// Equal spacing keeps curved letters and straight braces equally woven.
function weave(contour: number[][]) {
  const points: number[][] = [];
  for (let i=0;i<contour.length;i++) {
    const a=contour[i],b=contour[(i+1)%contour.length];
    const steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/5));
    for(let j=0;j<steps;j++)points.push([a[0]+(b[0]-a[0])*j/steps,a[1]+(b[1]-a[1])*j/steps]);
  }
  return points;
}
const letterWeaves=geometry.contours.slice(0,geometry.dotIndex).map(weave);
const initial = { yaw: -18, pitch: 12 };
export default function BrandWireframe() {
  const { t } = useLocale();
  const faceGradientId = `brand-face-${useId().replace(/:/g, "")}`;
  const [view, setView] = useState(initial);
  const [courtOpen, setCourtOpen] = useState(false);
  const [outline, setOutline] = useState(false);
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const turn = (yaw: number, pitch: number) => setView({ yaw: Math.max(-55, Math.min(55, yaw)), pitch: Math.max(-30, Math.min(30, pitch)) });
  const project = (point: number[], depth: number) => {
    const yaw = view.yaw * Math.PI / 180, pitch = view.pitch * Math.PI / 180;
    const x = point[0] * Math.cos(yaw) + depth * Math.sin(yaw);
    const z = -point[0] * Math.sin(yaw) + depth * Math.cos(yaw);
    const y = point[1] * Math.cos(pitch) - z * Math.sin(pitch);
    const distance = point[1] * Math.sin(pitch) + z * Math.cos(pitch);
    const scale = 1200 / (1200 + distance);
    return `${(320 + x * scale).toFixed(2)},${(240 + y * scale).toFixed(2)}`;
  };
  const face = (depth: number) => geometry.contours.slice(0, geometry.dotIndex).map(c => `M${c.map(p => project(p, depth)).join("L")}Z`).join("");
  const mesh = (points: number[][]) => points.map((p,i)=>`M${project(p,36)}L${project(p,-36)}M${project(p,36)}L${project(points[(i+3)%points.length],-36)}`).join("");
  const edges = letterWeaves.map(mesh).join("");
  return (
    <div data-court-open={courtOpen} className="w-full max-w-[560px] mx-auto pb-10">
      <div className="relative">
      <div
        tabIndex={courtOpen ? -1 : 0} aria-hidden={courtOpen || undefined} role="group" aria-label={t.brand.groupAria} aria-describedby="brand-instructions"
        className={`rounded-xl touch-pan-y select-none ${courtOpen ? "pointer-events-none" : "cursor-grab active:cursor-grabbing"}`}
        onKeyDown={event => {
          if (courtOpen) return;
          if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "Enter"].includes(event.key)) return;
          event.preventDefault();
          if (event.key === "Home" || event.key === "Enter") setView(initial);
          else turn(view.yaw + (event.key === "ArrowRight" ? 5 : event.key === "ArrowLeft" ? -5 : 0), view.pitch + (event.key === "ArrowDown" ? 5 : event.key === "ArrowUp" ? -5 : 0));
        }}
        onPointerDown={event => {
          if (courtOpen || event.button !== 0) return;
          drag.current = { x: event.clientX, y: event.clientY, ...view };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (courtOpen || !drag.current) return;
          turn(drag.current.yaw + (event.clientX - drag.current.x) * .2, drag.current.pitch - (event.clientY - drag.current.y) * .15);
        }}
        onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
      >
        <svg viewBox="-80 -160 800 640" className={`w-full h-auto overflow-visible ${courtOpen ? "opacity-[.08]" : ""}`} aria-hidden="true">
          <defs>
            <linearGradient id={faceGradientId} gradientUnits="userSpaceOnUse" x1="0" y1="95" x2="0" y2="400">
              <stop stopColor="var(--brand-face-top)" />
              <stop offset="1" stopColor="var(--brand-face-bottom)" />
            </linearGradient>
          </defs>
          <g transform="translate(0 -80)" className="brand-monogram" fill="none" stroke="currentColor" strokeLinejoin="round">
            {[[[-285, -35], [-330, 0], [-285, 35]], [[285, -35], [330, 0], [285, 35]], [[272, -50], [250, 50]]].flatMap((points, i) => points.slice(0, -1).map((a, j) => {
              const b = points[j + 1], length = Math.hypot(b[0]-a[0], b[1]-a[1]);
              const nx = -(b[1]-a[1])/length*7, ny = (b[0]-a[0])/length*7;
              const polygon = [[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]];
              const path = (z: number) => `M${polygon.map(p=>project(p,z)).join("L")}Z`;
              return <g key={`${i}-${j}`}>
                <path d={path(36)} className="brand-wire" strokeWidth="1" opacity=".45" />
                <path d={mesh(weave(polygon))} className="brand-wire" strokeWidth=".45" opacity=".4" />
                <path d={path(-36)} fill={outline ? "none" : `url(#${faceGradientId})`} stroke={outline ? "currentColor" : `url(#${faceGradientId})`} strokeWidth="1.2" />
              </g>;
            }))}
            <path d={face(36)} className="brand-wire" strokeWidth="1" opacity=".45" />
            <path d={face(12) + face(-12)} className="brand-wire" strokeWidth=".4" opacity=".15" />
            <path d={edges} className="brand-wire" strokeWidth=".45" opacity={outline ? .5 : .38} />
            <path d={face(-36)} fill={outline ? "none" : `url(#${faceGradientId})`} stroke={outline ? "currentColor" : `url(#${faceGradientId})`} fillRule="evenodd" strokeWidth="1.2" />
            {outline && <path d={geometry.hatching.map(([a,b]) => `M${project(a,-36)}L${project(b,-36)}`).join("")} className="brand-wire" strokeWidth=".65" opacity=".5" />}
          </g>
        </svg>
      </div>
      <BasketballGame onActiveChange={setCourtOpen} home={(() => {const [x,y]=project([204,109],-38).split(",").map(Number);return {x,y:y-80};})()} />
      </div>
      <div aria-hidden={courtOpen || undefined} className={`flex min-h-5 flex-wrap justify-center items-center gap-x-5 gap-y-2 text-xs text-muted-foreground ${courtOpen ? "invisible pointer-events-none" : ""}`}>
        <span id="brand-instructions">{t.brand.dragToTurn}<span className="sr-only">{t.brand.srInstructions}</span></span>
        <button type="button" tabIndex={courtOpen ? -1 : undefined} aria-pressed={outline} onClick={() => setOutline(!outline)} className="hover:text-foreground underline underline-offset-4">{outline ? t.brand.solid : t.brand.outline}</button>
        <span>{t.brand.dragBall}</span>
        <button type="button" tabIndex={courtOpen ? -1 : undefined} onClick={() => setView(initial)} className="hover:text-foreground">{t.brand.resetView}</button>
      </div>
    </div>
  );
}
