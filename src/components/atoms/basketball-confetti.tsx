"use client";
import { useEffect, useRef } from "react";
import { court } from "@/lib/basketball";

export default function BasketballConfetti() {
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const element=canvas.current;
    if(!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const context=element.getContext('2d');if(!context)return;
    const bounds=element.getBoundingClientRect(),ratio=Math.min(devicePixelRatio,2);
    element.width=bounds.width*ratio;element.height=bounds.height*ratio;context.scale(ratio,ratio);
    const scale=bounds.width/620;
    let seed=41;
    const random=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
    const colors=['#d5211b','#bb873c','#e4c68c','#e8dfd1'];
    const particles=Array.from({length:48},(_,i)=>{
      const angle=-Math.PI*.9+random()*Math.PI*.8;
      const speed=(110+random()*190)*scale;
      return {x:(court.hoopX+80)/800*bounds.width,y:(court.hoopY+160)/640*bounds.height,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,rotation:random()*6.28,spin:(random()-.5)*12,phase:random()*6.28,width:(2+random()*3)*scale,height:(4+random()*4)*scale,color:colors[i%colors.length]};
    });
    let previous=performance.now(),age=0,frame=0;
    const draw=(now:number)=>{
      const dt=Math.min((now-previous)/1000,.035);previous=now;age+=dt;
      context.clearRect(0,0,bounds.width,bounds.height);
      for(const p of particles){
        p.vx*=Math.exp(-1.1*dt);p.vy+=200*scale*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rotation+=p.spin*dt;
        context.save();context.translate(p.x+Math.sin(age*5+p.phase)*5*scale,p.y);context.rotate(p.rotation);
        context.globalAlpha=Math.min(1,age*12)*Math.max(0,Math.min(1,(2.4-age)/.7));
        context.scale(Math.cos(age*7+p.phase)*.8+.2,1);context.fillStyle=p.color;context.fillRect(-p.width/2,-p.height/2,p.width,p.height);
        context.fillStyle='rgba(255,255,255,.4)';context.fillRect(-p.width/2,-p.height/2,p.width,.6*scale);context.restore();
      }
      if(age<2.4)frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame);
  },[]);
  return <canvas ref={canvas} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
