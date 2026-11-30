'use client';
import './hero-signals.css';
import {useEffect,useRef,useState} from 'react';

const tasks = [
 { title: '書類の転記', label: 'DOCUMENT', icon: '▤', x: 122, y: 67, bend: 'C130 156 200 130 250 215', angle: -5 },
 { title: '顧客・案件管理', label: 'CUSTOMER', icon: '▦', x: 378, y: 88, bend: 'C365 157 310 136 250 215', angle: 5 },
 { title: '同じ問い合わせ', label: 'MESSAGE', icon: '↗', x: 122, y: 337, bend: 'C130 274 210 293 250 215', angle: -4 },
 { title: '業務の自動化', label: 'AUTOMATION', icon: '⟳', x: 378, y: 337, bend: 'C366 269 305 302 250 215', angle: 4 },
 { title: 'AIエージェント', label: 'AI AGENT', icon: '✦', x: 250, y: 414, bend: 'C250 350 225 306 250 215', angle: -2 },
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

export default function StudioHero(){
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
 return <section className={'sx-home sx-hero'+(assembled?' is-assembled':'')+(paused?' sx-paused':'')}>
 <div className="sx-hero-top"><span>AI & BUSINESS IMPROVEMENT / SYSTEM & APP</span><span>KYOTO, JAPAN — 全国オンライン対応</span></div>
 <div className="sx-hero-grid"><div className="sx-hero-copy"><p className="sx-audience">専任のIT担当がいない、中小企業・個人事業の方へ。</p><h1 className={typing ? 'sx-typing' : undefined} aria-label={headline.join('')}><span aria-hidden="true"><TypeLine text={headline[0]}/><br/><em><TypeLine text={headline[1]} offset={secondLineOffset}/></em></span></h1><p className="sx-lead">毎日の転記も、顧客管理も、新しいWebサイトも。<br/>仕事の流れを知るところから、<br/>AIとソフトウェアで、使える仕組みをつくります。</p><div className="opening-actions sx-actions"><a className="sx-button" href="#contact">自社の課題を、無料で相談する <span>↗</span></a><a className="sx-sub-link" href="#works">つくったものを見る <span>↓</span></a></div><p className="sx-reassure">要件が未定でも大丈夫。代表が直接お話を伺います。</p></div>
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
 <div className="sx-hero-bottom"><span>LESS BUSY. <b>MORE POSSIBILITY.</b></span><div><button type="button" onClick={replay} disabled={paused}>{assembled?'動きをもう一度':'仕組みにつなぐ'} ↗</button><button type="button" onClick={toggle} aria-pressed={paused}>{paused?'動きを再開':'動きを止める'}</button></div></div>
 </section>
}
