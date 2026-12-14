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

// Snow-covered Kinkaku-ji photograph: Fg2, public domain (Wikimedia Commons).
const winterPhoto='https://upload.wikimedia.org/wikipedia/commons/9/9d/Kinkaku-Snow-8.jpg';
const landscapes = [
 {id:'dawn', name:'東山の朝焼け', label:'転記・集計', short:'転記',
  title:['同じ数字を、', '二度打たない。'],
  lines:['注文書の内容をAIが読み取り、Excelの一覧へ。', '手で打ち直す時間を、確認と判断に使えます。', '今お使いの帳票から、一緒に試してみませんか。']},
 {id:'spring', name:'鴨川の桜', label:'問い合わせ', short:'問合せ',
  title:['返事を待つ、', '時間を短く。'],
  lines:['何度も届く、料金や納期のお問い合わせ。', '過去の回答をもとに、AIが返信を下書き。', '担当者は内容を確かめ、ひと言添えて送れます。']},
 {id:'grove', name:'嵐山の木漏れ日', label:'社内検索', short:'検索',
  title:['あの資料、', 'どこだっけ。'],
  lines:['共有フォルダをいくつも開いて探す代わりに、', '社内の手順書や規程を、普段の言葉で検索。', '回答と一緒に、根拠のページも表示します。']},
 {id:'autumn', name:'紅葉の渓谷', label:'顧客管理', short:'顧客',
  title:['前回の約束を、', 'ひと目で。'],
  lines:['お客さまと前回お話ししたこと、次のお約束。', 'やり取りと予定を一つの画面にまとめて、', '誰でも続きを引き継げるようにします。']},
 {id:'night', name:'雪化粧の金閣寺', label:'アプリ開発', short:'開発',
  title:['その案を、', '触れる形に。'],
  lines:['新しいサービスのアイデアを、まず試作品に。', '実際に使う人の声を聞きながら、', '次に必要な機能を一緒に決めましょう。']},
];

const headline = landscapes[0].title;
const typingInterval = 52;
const secondLineOffset = headline[0].length + 2;
const typingDuration = (secondLineOffset + headline[1].length) * typingInterval;

function TypeLine({ text, offset = 0 }) {
 return Array.from(text, (character, index) => (
  <span className="sx-type-char" style={{animationDelay:(offset + index) * typingInterval + 'ms'}} key={index}>{character}</span>
 ));
}

export default function StudioHero({children}){
 const [paused,setPaused]=useState(false);
 const [{landscape,previous},navigate]=useState({landscape:0,previous:null});
 const setLandscape=(next,stopped=false)=>navigate(state=>state.landscape===next?state:{landscape:next,previous:stopped || matchMedia('(prefers-reduced-motion: reduce)').matches ? null : state.landscape});
 const drag=useRef(null);
 const count=landscapes.length;
 // Keep the original full-resolution photos. Only mount the active scene and its immediate neighbours after the first photo has loaded.
 const [firstPhotoLoaded,setFirstPhotoLoaded]=useState(false);
 const [warmScenes,setWarmScenes]=useState([0]);
 useEffect(()=>{
  if(!firstPhotoLoaded || navigator.connection?.saveData)return;
  let idle=0;
  const warm=()=>{const next=landscape+1<count?landscape+1:null;const prev=landscape>0?landscape-1:null;setWarmScenes(old=>{const scenes=[...new Set([...old,landscape,next,prev].filter(v=>v!==null))];return scenes.length===old.length?old:scenes;});};
  const timer=setTimeout(()=>{if('requestIdleCallback' in window)idle=window.requestIdleCallback(warm,{timeout:1800});else warm();},900);
  return()=>{clearTimeout(timer);if(idle&&'cancelIdleCallback' in window)window.cancelIdleCallback(idle);};
 },[count,landscape,firstPhotoLoaded]);
 const track=useRef(null);
 const resumeAt=useRef(null);
 const {title,lines}=landscapes[landscape];
 // Use the same scroll positions for touch, keyboard and thumbnail navigation.
 const choose=next=>{
  const el=track.current;
  const travel=el.offsetHeight-el.firstElementChild.offsetHeight;
  if(travel>0) window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+travel*next/(count-1),behavior:'instant'});
  setTyping(false);
  setLandscape(next,paused);
 };
 const step=delta=>choose((landscape+delta+count)%count);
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
  el.style.setProperty('--press',1-Math.min(.045,Math.abs(dx)/el.clientWidth*.25));
 };
 const finish=event=>{
  const start=drag.current,el=event.currentTarget;
  if(!start||start.id!==event.pointerId)return;
  drag.current=null;
  el.classList.remove('sliding');
  el.style.removeProperty('--press');
  const dx=event.clientX-start.x;
  if(event.type==='pointerup' && start.active && Math.abs(dx)>Math.min(72,el.clientWidth*.12))step(dx<0?1:-1);
 };
 const [typing,setTyping]=useState(true);
 useEffect(()=>{
  if(previous===null)return;
  const clear=setTimeout(()=>navigate(state=>({...state,previous:null})),paused?0:950);
  return()=>clearTimeout(clear);
 },[landscape,previous,paused]);
 useEffect(()=>{
  const finish=setTimeout(()=>setTyping(false),typingDuration);
  return()=>clearTimeout(finish);
 },[]);
 const scene=useRef(null);const replayTimer=useRef(null);const [assembled,setAssembled]=useState(false);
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
 useEffect(()=>{
  if(paused)return;
  const el=track.current;
  let frame=0,last=-1,near=true;
  if(resumeAt.current!==null){
   const travel=el.offsetHeight-el.firstElementChild.offsetHeight;
   if(travel>0)window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+travel*resumeAt.current/(count-1),behavior:'instant'});
   resumeAt.current=null;
  }
  const sync=()=>{
   frame=0;
   const travel=el.offsetHeight-el.firstElementChild.offsetHeight;
   if(travel<=0)return;
   const progress=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/travel));
   const next=Math.round(progress*(count-1));
   if(next===last)return;
   last=next;
   if(next)setTyping(false);
   setLandscape(next);
  };
  const queue=()=>{if(near&&!frame)frame=requestAnimationFrame(sync)};
  // Avoid measuring the long sticky hero on every scroll once it is outside the viewport.
  const observer='IntersectionObserver' in window?new IntersectionObserver(([entry])=>{near=entry.isIntersecting;if(near)queue();else if(frame){cancelAnimationFrame(frame);frame=0;}},{rootMargin:'160px 0px'}):null;
  observer?.observe(el);
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  sync();
  return()=>{
   observer?.disconnect();
   window.removeEventListener('scroll',queue);
   window.removeEventListener('resize',queue);
   cancelAnimationFrame(frame);
  };
 },[count,paused]);
 const replay=()=>{if(paused)return;clearTimeout(replayTimer.current);setAssembled(false);replayTimer.current=setTimeout(()=>setAssembled(true),350)};
 const toggle=()=>{const next=!paused;
  const el=track.current;
  const top=window.scrollY+el.getBoundingClientRect().top;
  if(next)window.scrollTo({top,behavior:'instant'});
  else resumeAt.current=landscape;
  setPaused(next);if(next)setTyping(false);window.dispatchEvent(new CustomEvent('studio-motion-change',{detail:{paused:next}}))};
 return <>
 <div className="kyoto-story" ref={track}>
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
    const active=index===landscape;
    const outgoing=previous===index;
    if(!active&&!outgoing&&!warmScenes.includes(index))return null;
    return <div key={id} className="kyoto-slide" data-active={active||undefined} data-outgoing={previous===index||undefined}>
     {id==='night'?<Image src={winterPhoto} fill sizes="(max-width: 900px) 100vw, 70vw" quality={90} alt="" draggable={false} loading={active?'eager':'lazy'} fetchPriority={active?'high':'low'} style={{objectFit:'cover',objectPosition:'50% 45%'}}/>:<picture>
      <source media="(min-width: 901px), (max-aspect-ratio: 4/5)" srcSet={`/kyoto-${id}-portrait.webp`}/>
      <Image src={`/kyoto-${id}.webp?v=2`} fill unoptimized alt="" draggable={false}
       loading={active?'eager':'lazy'} fetchPriority={active?'high':'low'} decoding="async" onLoad={index===0?()=>setFirstPhotoLoaded(true):undefined}/>
     </picture>}
     {active && <KyotoFlight view={id} paused={paused}/>}
    </div>
   })}
  </div>
  </div>
  <a className="scene-skip" href="#your-challenges">改善例へ ↓</a>
  <div className="kyoto-arrows">
   <button type="button" aria-label="前の風景" onClick={()=>step(-1)}>←</button>
   <span aria-hidden="true">0{landscape+1} / 0{count}</span>
   <button type="button" aria-label="次の風景" onClick={()=>step(1)}>→</button>
  </div>
  <div className="wrap dawn-inner">
   <div className="dawn-copy">
    <p className="dawn-label">京都発 &nbsp; AI導入・システム開発</p>
    <h1 id="dawn-title" className={typing ? 'sx-typing' : undefined} key={landscape} aria-label={title.join('')}>
     <span aria-hidden="true"><TypeLine text={title[0]}/><br/><em><TypeLine text={title[1]} offset={secondLineOffset}/></em></span>
    </h1>
    <p className="dawn-lead" key={landscapes[landscape].id}>{lines[0]}<br/>{lines[1]}<br/>{lines[2]}</p>
    <div className="opening-actions dawn-actions">
     <a href="#contact">無料で相談する <span>↗</span></a>
     <a href="#works">開発実績を見る <span>↓</span></a>
    </div>
   </div>
   <div className="dawn-foot">
    <a href="#your-challenges"><i/> 改善例へ ↓</a>
    <div className="kyoto-switch" role="group" aria-label="京都の風景を切り替える">
     <div className="scene-announcement" aria-live="polite" aria-atomic="true">
      <span key={landscape}>{landscape+1} / {count} {title.join('')}</span>
     </div>
     {landscapes.map(({id,name,label,short},index)=>
      <button key={id} type="button" aria-pressed={index===landscape} aria-label={label+'・'+name} title={name}
       onClick={()=>choose(index)}>
       <Image src={id==='night'?winterPhoto:`/kyoto-${id}.webp`} width={84} height={48} quality={90} alt=""/>
       <span className="scene-topic">{label}</span><span className="scene-short">{short}</span>
      </button>
     )}
    </div>
    <button type="button" onClick={toggle} aria-label={paused?'動きを再開':'動きを止める'} aria-pressed={paused}>{paused?'▷ 動きを再開':'Ⅱ 動きを止める'}</button>
   </div>
  </div>
 </section>
 </div>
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
