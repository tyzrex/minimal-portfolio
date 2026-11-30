"use client";
import BasketballConfetti from "./basketball-confetti";
import BasketballNet from "./basketball-net";
import { court, stepBasketball, basketballShot, type BallState } from "@/lib/basketball";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/provider/LocaleProvider";

type Point = { x: number; y: number };
type MessageKey =
  | "initialMessage"
  | "trickShot"
  | "threeBaskets"
  | "swish"
  | "offRim"
  | "offGlass"
  | "missHint"
  | "dragAimHint";
const gravity = court.gravity;
export default function BasketballGame({ home, onActiveChange }: { home: Point; onActiveChange: (active: boolean) => void }) {
  const { t } = useLocale();
  const [hitRadius, setHitRadius] = useState(29);
  const [ball, setBall] = useState<Point | null>(null);
  const [touchAim, setTouchAim] = useState(false);
  const [aim, setAim] = useState<Point | null>(null);
  const [celebration, setCelebration] = useState<{text: string; id: number} | null>(null);
  const [score, setScore] = useState(0);
  const [shots, setShots] = useState(0);
  const [active, setActive] = useState(false);
  const [throughNet, setThroughNet] = useState(false);
  const [flying, setFlying] = useState(false);
  const [look, setLook] = useState({x:0,y:0});
  const [messageKey, setMessageKey] = useState<MessageKey>("initialMessage");
  const svg = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  const drag = useRef<(Point & { pointerId: number; clientX: number; clientY: number }) | null>(null);
  const current = ball ?? home;
  useEffect(() => {
    const element = svg.current;
    if (!element) return;
    const update = () => {
      const scale = element.getScreenCTM()?.a;
      if (scale) setHitRadius(Math.max(29, 24 / Math.abs(scale)));
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, []);
  useEffect(() => { onActiveChange(active); }, [active, onActiveChange]);
  useEffect(() => {
    if (!celebration) return;
    const timer = window.setTimeout(() => setCelebration(null), 2600);
    return () => window.clearTimeout(timer);
  }, [celebration]);
  const finished = shots >= 5 && !flying;
  useEffect(() => {
    let pending=0;
    const follow=(event: PointerEvent) => {
      if(event.pointerType!=="mouse" || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      cancelAnimationFrame(pending);
      pending=requestAnimationFrame(()=>{const rect=svg.current?.getBoundingClientRect();if(!rect)return;const dx=event.clientX-(rect.left+rect.width*.75),dy=event.clientY-(rect.top+rect.height*.7);const d=Math.max(100,Math.hypot(dx,dy));setLook({x:dx/d*2,y:dy/d*2});});
    };
    window.addEventListener('pointermove',follow,{passive:true});
    return()=>{cancelAnimationFrame(frame.current);cancelAnimationFrame(pending);window.removeEventListener('pointermove',follow);};
  }, []);
  const throwBall = (velocity: Point, origin: Point) => {
    if (flying || finished) return;
    setActive(true); setFlying(true); setThroughNet(false); setShots(n => n + 1);setAim(null);
    let state: BallState = { position: { ...origin }, velocity, scored: false, floorHits: 0 };
    let previous = performance.now(), elapsed = 0, accumulator = 0, trickShot = false;
    const step = (now: number) => {
      accumulator += Math.min((now - previous) / 1000, .05); previous = now;
      while (accumulator >= 1 / 240) {
        const result = stepBasketball(state, 1 / 240);
        state = result.state; accumulator -= 1 / 240; elapsed += 1 / 240;
        if (!state.scored && ["board", "rim", "edge"].includes(result.hit ?? "")) trickShot = true;
        if (result.basket) {
          setThroughNet(true); setScore(score + 1);
          const key: MessageKey = trickShot ? "trickShot" : score + 1 === 3 ? "threeBaskets" : "swish";
          setMessageKey(key);
          if (trickShot || score + 1 === 3) setCelebration({ text: t.basketball[key], id: Date.now() });
        }
        else if (result.hit === "rim" && !state.scored) setMessageKey("offRim");
        else if (result.hit === "board" && !state.scored) setMessageKey("offGlass");
      }
      setBall(state.position);
      if (state.floorHits >= 3 || elapsed > 7 || state.position.x > 740 || state.position.x < -100) {
        setFlying(false); setThroughNet(false); setBall(null);
        if (!state.scored) setMessageKey("missHint");
        return;
      }
      frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  const point = (x: number, y: number) => new DOMPoint(x,y).matrixTransform(svg.current!.getScreenCTM()!.inverse());
  const velocity = aim ? basketballShot(aim, home, touchAim).velocity : null;
  const trajectory = (() => {
    if (!velocity) return "";
    let preview: BallState = {position:current,velocity,scored:false,floorHits:0};
    const points = [`${current.x},${current.y}`];
    for(let i=0;i<480;i++) {
      const result=stepBasketball(preview,1/240);preview=result.state;
      if(i%10===0)points.push(`${preview.position.x},${preview.position.y}`);
      if(result.hit || result.basket)break;
    }
    return points.join(" ");
  })();
  return <>
    <svg ref={svg} viewBox="-80 -160 800 640" className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden touch-none select-none" data-lenis-prevent-touch aria-label={t.basketball.svgAria}>
      <defs><radialGradient id="brand-ball" cx="30%" cy="25%"><stop stopColor="var(--brand-ball-highlight)"/><stop offset=".65" stopColor="var(--brand-ball-mid)"/><stop offset="1" stopColor="var(--brand-ball-shadow)"/></radialGradient></defs>
      {active && <g>
        <path d="M-20 440L105 270H420L650 440Z" fill="currentColor" opacity=".025" stroke="currentColor"/>
        <g stroke="currentColor" opacity=".09" fill="none"><path d="M40 440L135 270M600 440L390 270M25 385H575M70 320H490M145 440L195 300H300L385 440"/><ellipse cx="252" cy="380" rx="90" ry="22"/></g>
        <g data-hoop-assembly transform="translate(0 -118)">
        <path d="M-21 99L129 61L135 66L-15 104Z" fill="currentColor" opacity=".2" />
        <path d="M-21 99L-15 104V265L-21 260Z" fill="currentColor" opacity=".16" />
        <path d="M-15 104L135 66V227L-15 265Z" fill="currentColor" fillOpacity=".04" stroke="currentColor" strokeOpacity=".5" strokeWidth="2" />
        <path d="M35 179L105 161V211L35 229Z" stroke="currentColor" strokeWidth="2" opacity=".5" fill="none" />
        <path d="M62 207L78 203V218L62 222Z" fill="#a52a20" stroke="#641a16" strokeWidth="1" />
        <path d="M76 207L111 207V214L76 215Z" fill="#a52a20" stroke="#641a16" strokeWidth="1" />
        <path d="M76 207L81 204L115 204L111 207Z" fill="var(--court-rim)" />
        <circle cx="66" cy="211" r="1.2" fill="#e8b4ac" /><circle cx="66" cy="218" r="1.2" fill="#e8b4ac" />
        <BasketballNet basket={score} />
        <ellipse cx="155" cy="213" rx="46" ry="13" stroke="#8d211a" strokeWidth="5" fill="none" />
        <ellipse cx="155" cy="210" rx="46" ry="13" stroke="var(--court-rim)" strokeWidth="4" fill="none" />
        </g>
        <text x="340" y="70" fill="currentColor" fontSize="14">{score} / {shots} {t.basketball.scoredSuffix}</text>
      </g>}
      {velocity && <polyline data-trajectory points={trajectory} fill="none" stroke="currentColor" strokeWidth="2" opacity=".4" strokeDasharray="2 8" strokeLinecap="round"/>}
      {active && <ellipse cx={current.x} cy="429" rx={Math.max(7,25-(429-current.y)*.035)} ry="4" fill="currentColor" opacity=".1"/>}
      <g role="button" tabIndex={flying || finished ? -1 : 0} aria-label={t.basketball.buttonAria}
        className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();const vy=-Math.sqrt(2*gravity*Math.max(0,current.y-court.hoopY)+gravity*90); const t=(-vy+Math.sqrt(vy*vy-2*gravity*(current.y-court.hoopY)))/gravity;throwBall({x:(court.hoopX-current.x)/t,y:vy},current);}}}
        onContextMenu={event => event.preventDefault()}
        onPointerDown={event => {
          if (flying || finished || event.button !== 0 || !event.isPrimary || drag.current) return;
          event.preventDefault(); event.stopPropagation();
          const p = point(event.clientX, event.clientY);
          drag.current = { x: p.x, y: p.y, pointerId: event.pointerId, clientX: event.clientX, clientY: event.clientY };
          setActive(true); setTouchAim(event.pointerType !== "mouse"); setAim({ x: 0, y: 0 });
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (!drag.current || event.pointerId !== drag.current.pointerId) return;
          event.preventDefault();
          const p = point(event.clientX, event.clientY);
          const dx = p.x - drag.current.x, dy = p.y - drag.current.y;
          setBall({ x: home.x + dx * .3, y: home.y + dy * .3 });
          setAim({ x: dx, y: dy });
        }}
        onPointerUp={event => {
          if (!drag.current || event.pointerId !== drag.current.pointerId) return;
          event.preventDefault();
          const p = point(event.clientX, event.clientY);
          const delta = { x: p.x - drag.current.x, y: p.y - drag.current.y };
          const distance = Math.hypot(event.clientX - drag.current.clientX, event.clientY - drag.current.clientY);
          drag.current = null; setAim(null);
          if (distance < 6) { setBall(null); return; }
          const shot = basketballShot(delta, home, event.pointerType !== "mouse");
          throwBall(shot.velocity, shot.position);
        }}
        onPointerCancel={event => {
          if (drag.current?.pointerId !== event.pointerId) return;
          drag.current = null; setAim(null); setBall(null);
        }}
        onLostPointerCapture={event => {
          if (drag.current?.pointerId !== event.pointerId) return;
          drag.current = null; setAim(null); setBall(null);
        }}>
        <g transform={`translate(${current.x} ${current.y}) rotate(${flying ? (current.x-home.x)*.5 : 0})`}>
          <circle data-ball-hit-target r={hitRadius} fill="transparent" stroke="none" pointerEvents="all" />
          <g className={!active ? "portfolio-ball-idle" : undefined}>
          <circle r={active ? court.ballRadius : 29} fill="url(#brand-ball)" stroke="var(--brand-ball-edge)" strokeWidth="1"/>
          <path d="M-17-20Q-7-28 5-25" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity=".42" pointerEvents="none" />
          <circle cx="-20" cy="-15" r="1.5" fill="white" opacity=".55" pointerEvents="none" />
          <g transform={active ? "scale(.7586)" : undefined} fill="none" stroke="var(--brand-ball-seam)" strokeWidth="1.5"><path d="M-29 0H29M0-29V29M-20-21Q10 0-20 21M20-21Q-10 0 20 21"/></g>
          {!flying && [-10,10].map(x=><g key={x} transform={`translate(${x} -1)`} pointerEvents="none"><ellipse rx="6.5" ry="9" fill="var(--brand-ball-eye)"/><ellipse cx={look.x} cy={look.y} rx="3" ry="4" fill="#222"/></g>)}
          </g>
        </g>
      </g>
      {active && throughNet && current.y > court.hoopY - court.ballRadius && current.y < court.hoopY + 90 && Math.abs(current.x-court.hoopX) < 65 && <g transform="translate(0 -118)" pointerEvents="none">
        <BasketballNet basket={score} frontOnly />
        <path d="M109 210A46 13 0 0 0 201 210" fill="none" stroke="#8d211a" strokeWidth="5" transform="translate(0 3)" />
        <path d="M109 210A46 13 0 0 0 201 210" fill="none" stroke="var(--court-rim)" strokeWidth="4" />
      </g>}
    </svg>
    {celebration && <div key={celebration.id} className="basketball-celebration absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <BasketballConfetti />
    </div>}
    {active && <div className="absolute bottom-0 inset-x-0 flex flex-wrap justify-center gap-3 text-xs text-muted-foreground bg-background/90 px-4 py-3">
      <p role="status">{finished ? `${score} ${t.basketball.outOfFive}` : t.basketball[messageKey]}</p>
      {finished && <button onClick={()=>{setScore(0);setShots(0);setBall(null);setMessageKey("dragAimHint");}} className="underline underline-offset-4">{t.basketball.playAgain}</button>}
      <button onClick={()=>{cancelAnimationFrame(frame.current);setCelebration(null);setActive(false);setFlying(false);setBall(null);setAim(null);setScore(0);setShots(0);}} className="underline underline-offset-4">{t.basketball.closeCourt}</button>
    </div>}
  </>;
}
