'use client';
import './hero-signals.css';
import './dawn.css';
import KyotoFlight from './KyotoFlight';
import Image from 'next/image';
import {useEffect,useRef,useState} from 'react';

const tasks = [
 { title: '書類の転記', label: 'DOCUMENT', icon: '▤', x: 122, y: 67, bend: 'C130 156 200 130 250 215', angle: -5 },
 { title: '顧客・案件管理', label: 'CUSTOMER', icon: '▦', x: 378, y: 88, bend: 'C365 157 310 136 250 215', angle: 5 },
 { title: '同じ問い合わせ', label: 'MESSAGE', icon: '↗', x: 122, y: 326, bend: 'C130 274 210 293 250 215', angle: -4 },
 { title: '業務の自動化', label: 'AUTOMATION', icon: '⟳', x: 378, y: 326, bend: 'C366 269 305 302 250 215', angle: 4 },
 { title: 'AIエージェント', label: 'AI AGENT', icon: '✦', x: 250, y: 421, bend: 'C250 350 225 306 250 215', angle: -2 },
];

const landscapes = [
 {id:'dawn', name:'東山の朝焼け', label:'HIGASHIYAMA'},
 {id:'spring', name:'鴨川の桜', label:'KAMOGAWA'},
 {id:'grove', name:'嵐山の木漏れ日', label:'ARASHIYAMA'},
 {id:'autumn', name:'紅葉の渓谷', label:'AUTUMN'},
 {id:'night', name:'京都の夜景', label:'KYOTO CITY'},
];

const headline = ['その手間を、', '次の可能性に。'];
const typingInterval = 52;
const secondLineOffset = headline[0].length + 2;
const typingDuration = (secondLineOffset + headline[1].length) * typingInterval;

function TypeLine({ text, offset = 0 }) {
 return Array.from(text, (character, index) => (
  <span className="sx-type-char" style={{animationDelay:(offset + index) * typingInterval + 'ms'}} key={index}>{character}</span>
 ));
}

export default function StudioHero({children}){
 const [{landscape,previous},navigate]=useState({landscape:0,previous:null});
 const setLandscape=next=>navigate(state=>state.landscape===next?state:{landscape:next,previous:state.landscape});
 const drag=useRef(null);
 const count=landscapes.length;
 const step=delta=>setLandscape((landscape+delta+count)%count);
 const begin=event=>{
  if(!event.isPrimary||event.button!==0||event.target.closest('button,a'))return;
  drag.current={x:event.clientX,y:event.clientY,id:event.pointerId};
  event.currentTarget.setPointerCapture(event.pointerId);
 };
 const move=event=>{
  const start=drag.current;
  if(!start||start.id!==event.pointerId)return;
  const dx=event.clientX-start.x,el=event.currentTarget;
  if(!start.active && (Math.abs(dx)<6||Math.abs(dx)<Math.abs(event.clientY-start.y)))return;
  start.active=true;
  el.classList.add('sliding');
  el.style.setProperty('--drag',Math.max(-el.clientWidth,Math.min(el.clientWidth,dx))+'px');
 };
 const finish=event=>{
  const start=drag.current,el=event.currentTarget;
  if(!start||start.id!==event.pointerId)return;
  drag.current=null;
  el.classList.remove('sliding');
  el.style.removeProperty('--drag');
  const dx=event.clientX-start.x;
  if(event.type==='pointerup' && start.active && Math.abs(dx)>Math.min(72,el.clientWidth*.12))step(dx<0?1:-1);
 };
 const [typing,setTyping]=useState(true);
 useEffect(()=>{
  const finish=setTimeout(()=>setTyping(false),typingDuration);
  return()=>clearTimeout(finish);
 },[]);
 const scene=useRef(null);const replayTimer=useRef(null);const [paused,setPaused]=useState(false);const [assembled,setAssembled]=useState(false);
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  let timer, observer;
  const sync=()=>{setPaused(mq.matches);setAssembled(true)};
  const start=()=>{timer=setTimeout(()=>setAssembled(true),140)};
  if(mq.matches) sync();
  else if('IntersectionObserver' in window){
   observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();start()}
   },{threshold:.3});
   observer.observe(scene.current);
  } else start();
  mq.addEventListener('change',sync);
  return()=>{observer?.disconnect();clearTimeout(timer);clearTimeout(replayTimer.current);mq.removeEventListener('change',sync)};
 },[]);
 const replay=()=>{if(paused)return;clearTimeout(replayTimer.current);setAssembled(false);replayTimer.current=setTimeout(()=>setAssembled(true),350)};
 const toggle=()=>{const next=!paused;setPaused(next);if(next)setTyping(false);window.dispatchEvent(new CustomEvent('studio-motion-change',{detail:{paused:next}}))};
 return <>
 <section className={'sx-home dawn'+(paused?' sx-paused':'')} aria-labelledby="dawn-title"
  data-view={landscapes[landscape].id}
  onPointerDown={begin} onPointerMove={move} onPointerUp={finish}
  onPointerCancel={finish} onLostPointerCapture={finish}
  onKeyDown={event=>{
   if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
    event.preventDefault();step(event.key==='ArrowRight'?1:-1);
   }
  }}>
  <svg width="0" height="0" aria-hidden="true" style={{position:"absolute"}}>
   <defs><filter id="dawn-mark" colorInterpolationFilters="sRGB">
    <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .91  0 0 0 0 .72  -.213 -.715 -.072 1 0"/>
   </filter></defs>
  </svg>
  <div className="moon-stage" aria-hidden="true">
   <svg className="moon-rim" viewBox="0 0 600 600" fill="none">
    <circle cx="300" cy="300" r="311" stroke="currentColor" strokeOpacity=".38" strokeWidth=".8"/>
    <g key={landscape}>
     <circle cx="300" cy="300" r="311" stroke="currentColor" strokeDasharray="218 1737" strokeWidth="1.6"/>
     <path fill="currentColor" d="M611 286 Q612 299 624 300 Q612 301 611 314 Q610 301 598 300 Q610 299 611 286"/>
    </g>
   </svg>
   <div className="dawn-view">
   {landscapes.map(({id},index)=>{
    const half=Math.floor(count/2);
    const distance=(index-landscape+count+half)%count-half;
    return <div key={id} className="kyoto-slide" data-distance={distance} data-outgoing={previous===index||undefined}
     style={{'--offset':distance*100+'%'}}>
     <picture>
      <source media="(min-width: 901px), (max-aspect-ratio: 4/5)" srcSet={`/kyoto-${id}-portrait.webp`}/>
      <Image src={`/kyoto-${id}.webp?v=2`} fill unoptimized alt="" draggable={false}
       loading={index===0?'eager':'lazy'} fetchPriority={index===0?'high':'low'}/>
     </picture>
     {distance===0 && <KyotoFlight view={id} paused={paused}/>}
    </div>
   })}
  </div>
  </div>
  <div className="kyoto-arrows">
   <button type="button" aria-label="前の風景" onClick={()=>step(-1)}>←</button>
   <span aria-hidden="true">0{landscape+1} / 0{count}</span>
   <button type="button" aria-label="次の風景" onClick={()=>step(1)}>→</button>
  </div>
  <div className="wrap dawn-inner">
   <div className="dawn-copy">
    <p className="dawn-label">KYOTO, JAPAN — 全国オンライン対応</p>
    <h1 id="dawn-title" className={typing ? 'sx-typing' : undefined} aria-label={headline.join('')}>
     <span aria-hidden="true"><TypeLine text={headline[0]}/><br/><em><TypeLine text={headline[1]} offset={secondLineOffset}/></em></span>
    </h1>
    <p className="dawn-lead">専任のIT担当がいない、中小企業・個人事業の方へ。<br/>AIの導入から、業務システム・アプリの開発まで。<br/>現場の声を聞き、毎日の仕事をもっとシンプルに。</p>
    <div className="opening-actions dawn-actions">
     <a href="#contact">無料で相談する <span>↗</span></a>
     <a href="#works">実績・制作例を見る <span>↓</span></a>
    </div>
   </div>
   <div className="dawn-foot">
    <a href="#your-challenges"><i/> SCROLL</a>
    <div className="kyoto-switch" role="group" aria-label="京都の風景を切り替える">
     <div aria-live="polite" aria-atomic="true">
      <span key={landscape}>0{landscape+1} / {landscapes[landscape].label}</span>
     </div>
     {landscapes.map(({id,name},index)=>
      <button key={id} type="button" aria-pressed={index===landscape} aria-label={name} title={name}
       onClick={()=>setLandscape(index)}>
       <Image src={`/kyoto-${id}.webp`} width={84} height={48} quality={90} alt=""/>
      </button>
     )}
    </div>
    <button type="button" onClick={toggle} aria-pressed={paused}>{paused?'▷ 動きを再開':'Ⅱ 動きを止める'}</button>
   </div>
  </div>
 </section>
 <section id="your-challenges" aria-labelledby="audience-title" className={'sx-home sx-hero dawn-work'+(assembled?' is-assembled':'')+(paused?' sx-paused':'')}>
 <div className="sx-hero-grid">{children}
 <div ref={scene} className="sx-scene" role="group" aria-label="AIと日々の業務・仕組みのつながり"><div className="sx-orbit sx-orbit-one"/><div className="sx-orbit sx-orbit-two"/><div className="sx-orbit sx-orbit-three"/><svg className="sx-signals" viewBox="0 0 500 500" preserveAspectRatio="none" aria-hidden="true" focusable="false">
 {tasks.map(({ title, x, y, bend }, index) => <g key={title} style={{'--phase':index}}>
  <path className="signal-track" d={`M${x} ${y} ${bend}`}/>
  <path className="signal-packet" pathLength="100" d={`M${x} ${y} ${bend}`}/>
 </g>)}
 </svg>
 <div className="sx-impact" aria-hidden="true"><i/><i/></div>
 <div className="sx-core"><span className="sx-core-mark">a<span>i</span></span><span>AIPLUN STUDIO</span><small>仕事をつなぐ、仕組みをつくる。</small></div>
 {tasks.map(({ title, label, icon, x, y, angle }, index) => <div className="sx-task" key={title} style={{
  left: (x / 5) + '%', top: (y / 5) + '%', '--task-angle': angle + 'deg', '--phase': index,
 }}>
  <span className="sx-task-icon" aria-hidden="true">{icon}</span>
  <div><small aria-hidden="true">{label}</small><strong>{title}</strong></div>
  <b aria-hidden="true">✓</b>
 </div>)}
 <div className="sx-scene-caption"><span className="sx-dot"/>散らばる仕事が、つながりはじめる。</div><small className="sx-scene-note">業務改善のコンセプトイメージ</small></div></div>
 <div className="dawn-control"><button type="button" onClick={replay} disabled={paused}>図解をもう一度再生 ↻</button></div>
 </section>
 </>
}
