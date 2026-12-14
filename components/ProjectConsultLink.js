'use client';

export default function ProjectConsultLink({name,type}) {
 function choose(event) {
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const topic = type==='app'?'アプリ・MVP開発について':
    type==='system'?'業務システム開発について':'Web制作について';
  window.dispatchEvent(new CustomEvent('aiplun:work-consultation',{
   detail:{work:'「'+name+'」に似たものを作りたい',topic}
  }));
  document.getElementById('contact-form')?.focus({preventScroll:true});
 }
 return <a href="#contact-form" onClick={choose} aria-label={name+'に似たものを相談する'}>似たものを相談する →</a>;
}
