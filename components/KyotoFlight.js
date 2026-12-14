'use client';
import {useEffect,useRef} from 'react';

// Project the flock and drifting foreground through the same moving camera.
export default function KyotoFlight({view,paused}){
 const canvas=useRef(null);
 useEffect(()=>{
  const el=canvas.current, ctx=el.getContext('2d');
  if(!ctx) return;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  let w,h,frame,last=0,time=0,visible=false;
  const resize=()=>{
   w=el.clientWidth;h=el.clientHeight;
   const dpr=Math.min(devicePixelRatio,2.5,Math.sqrt(2400000/Math.max(1,w*h)));
   el.width=w*dpr;el.height=h*dpr;
   ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  const sizes=new ResizeObserver(resize);
  sizes.observe(el);resize();
  const bird=(x,y,size,phase,bank)=>{
   ctx.save();ctx.translate(x,y);ctx.rotate(bank);ctx.scale(size,size);
   const flap=Math.sin(phase)*(.45+.38*Math.sin(phase*.23));
   ctx.fillStyle='#181918';
   ctx.beginPath();ctx.ellipse(0,0,.14,.28,.45,0,Math.PI*2);ctx.fill();
   for(const side of [-1,1]){
    ctx.save();ctx.scale(side,1);
    const elbow=-.26+flap*.42,tip=flap-.16+.13*Math.cos(phase);
    ctx.beginPath();ctx.moveTo(0,-.1);
    ctx.quadraticCurveTo(.49,elbow-.18,1.14,tip);
    ctx.quadraticCurveTo(.63,elbow+.08,.47,elbow+.17);
    ctx.lineTo(.09,.12);ctx.closePath();ctx.fill();ctx.restore();
   }
   ctx.restore();
  };
  const flock=[[0,0,1],[.46,-.19,.82],[.77,.22,.72],[1.1,-.34,.61],[1.35,.37,.65],[1.72,.16,.55]];
  const colors={spring:'#ffd3df',autumn:'#ff8332',grove:'#fff5af',night:'#f5faff',dawn:'#ffda9e'};
  const render=now=>{
   frame=requestAnimationFrame(render);
   if(now-last<30)return;
   if(last)time+=Math.min(now-last,75)/1000;
   last=now;
   ctx.clearRect(0,0,w,h);
   const mobile=w<680,focus=mobile?.59:.74;
   const camera=1-Math.exp(-time*.14);
   if(view!=='night'){
    const t=time%(mobile?12:17);
    flock.forEach(([lag,rise,k],i)=>{
     const age=t-lag;
     if(age<0)return;
     const z=1+age*.18-camera*.42;
     const x=w*(focus+((1.06-focus)-age*(mobile?.22:.124))/z);
     const y=h*((mobile?.34:.29)+(rise*.29-.024*age+.042*Math.sin(age*1.22+i*.4))/z);
     ctx.globalAlpha=.9*Math.min(1,Math.max(0,(mobile?9:13)-age));
     bird(x,y,(mobile?13:21)*k/z,time*8+i*2.4,.2*Math.sin(age+i)-.12);
    });
   }
   // Points pass the camera at different depths, diverging from the horizon.
   ctx.fillStyle=colors[view];
   for(let i=0;i<(mobile?16:36);i++){
    const depth=1-((i*.618+time*.058+camera*.13)%1);
    const x=w*(focus+(.43*Math.sin(i*76)+.032*Math.sin(i+time*.7))/(depth+.16));
    const y=h*(.5+(.3*Math.cos(i*17)+.036*Math.sin(time+i))/(depth+.16));
    if(x<0||x>w||y<0||y>h)continue;
    const r=(view==='spring'||view==='autumn'?2.7:.85)/(depth+.22);
    ctx.globalAlpha=Math.min(.68,depth*3,(1-depth)*4)*(.72+.28*Math.sin(time+i));
    ctx.beginPath();ctx.ellipse(x,y,r,r*(.48+.24*Math.cos(i+time)),time*.8+i,0,Math.PI*2);ctx.fill();
   }
  };
  const sync=()=>{
   cancelAnimationFrame(frame);last=0;
   if(visible&&!paused&&!mq.matches&&!document.hidden)frame=requestAnimationFrame(render);
  };
  const observer=new IntersectionObserver(([entry])=>{if(visible===entry.isIntersecting)return;visible=entry.isIntersecting;sync()});
  observer.observe(el);
  mq.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  sync();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();sizes.disconnect();
   mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);
   ctx.clearRect(0,0,w,h)};
 },[view,paused]);
 return <canvas className="kyoto-flight" ref={canvas} aria-hidden="true"/>;
}
