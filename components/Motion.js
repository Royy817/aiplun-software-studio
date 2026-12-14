'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
import {initFlowProgress} from './flowProgress';

const revealSelector = '[data-reveal], .studio-introduction, .team-member, .blog-card, .consult-panel, .quest-showcase, .quest-case-hero, .studio-photo, .work-feature, .crm-case, .website-example, .approach-intro, .approach-list article, .pillar-grid>article, .process-grid li, .budget-list>a, .faq-list details, .detail-page .reveal, .ai-industry-tabs button, .ai-industry-panel, .ai-calculator, .ai-diagnosis, .ai-philosophy-grid>div, .ai-service-paths a, .examples-track>a, .team-footer, .capability-consult, .contact form';
const homeCards = '.home-page :is(.work-choice-grid>button, .project-card, .studio-support-photo, .phone-budget>a, .consult-benefits>article)';
const headingSelector = '.section-heading, .ai-section-heading, .team-heading, .blog-home-heading, .contact-grid, .home-page :is(.work-group-heading, .pillars-heading, .budget>div:first-child, .faq-section>div:first-child)';
const animatedCards = revealSelector + ', ' + homeCards;
export default function Motion() {
 const pathname = usePathname();
 useEffect(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const swipeLayout = window.matchMedia('(max-width: 800px)');
  const animations = new Set();
  const revealed = new WeakSet();
  let destroyFlow = null;
  let observer, frame = 0;
  let paused = document.querySelector('.dawn')?.classList.contains('sx-paused') ?? false;
  document.documentElement.classList.toggle('studio-motion-paused',paused);
  const header = document.querySelector('.header');
  const hero = document.querySelector('.home-page .dawn');
  const progress = document.querySelector('.reading-progress');
  const update = () => {
   frame = 0;
   const max = document.documentElement.scrollHeight - window.innerHeight;
   header?.classList.toggle('is-scrolled', window.scrollY > 24 && (!hero || hero.getBoundingClientRect().top < -12));
   if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };
  const onScroll = () => {if (!frame) frame = requestAnimationFrame(update);};
  const animate = (element, delay = 0, heading = false) => {
   if (revealed.has(element)) return;
   revealed.add(element);
   const pop = element.dataset.reveal === 'pop';
   const isHome = Boolean(element.closest('.home-page'));
   const compact = window.matchMedia('(max-width: 760px)').matches;
   const isPhoto = isHome && element.matches('.studio-support-photo');
   const processCard = element.matches('#process-track > li');
   const rise = isHome ? (compact ? 10 : heading ? 18 : 24) : heading ? 10 : 8;
   const showcase = isHome && element.matches('.project-card, .capability-card, .studio-support-photo');
   const frames = showcase ? [
    {opacity:.25, transform:compact ? 'perspective(900px) translateY(36px) rotateX(9deg) scale(.96)' : 'perspective(1400px) translateY(84px) rotateX(16deg) scale(.9)', transformOrigin:'50% 10%'},
    {opacity:1, transform:'none', transformOrigin:'50% 10%'},
   ] : processCard ? [
    {opacity:.18, transform:compact ? 'translateY(15px) rotateX(-38deg)' : 'translateY(28px) rotateX(-52deg)', transformOrigin:'50% 85%'},
    {opacity:1, transform:'none', transformOrigin:'50% 85%'},
   ] : pop ? [
    {opacity:.82, transform:compact ? 'translateY(7px)' : 'translateY(13px) scale(.987)'},
    ...(!compact ? [{opacity:1, transform:'translateY(0) scale(1.004)', offset:.74}] : []),
    {opacity:1, transform:'none'},
   ] : [
    {opacity:heading ? .76 : .72, transform:`translateY(${rise}px)${isPhoto && !compact ? ' scale(.985)' : ''}`},
    {opacity:1, transform:'none'},
   ];
   const duration = showcase ? (compact ? 600 : 940) : processCard ? (compact ? 360 : 570) : pop ? (compact ? 280 : 440) : isHome ? (compact ? 340 : 520) : heading ? 480 : 360;
   const animation = element.animate(frames, {duration, delay:compact && isHome ? Math.min(delay, 80) : delay, easing:'cubic-bezier(.16,1,.3,1)', fill:'backwards'});
   animations.add(animation);
   animation.onfinish = () => animations.delete(animation);
  };
  const setup = () => {
   observer?.disconnect();
   animations.forEach(animation => animation.cancel());
   animations.clear();
   if (paused || preference.matches || navigator.connection?.saveData || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
   observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
     if (!entry.isIntersecting) return;
     const element = entry.target;
     const isProcessCard = element.matches('#process-track > li');
     if (isProcessCard && swipeLayout.matches && entry.intersectionRatio < .55) return;
     observer.unobserve(element);
     if (element.matches('.section-top')) {
      element.classList.add('studio-section-seen');
     } else if (element.matches(headingSelector)) {
      [...element.children].forEach((child,index) => animate(child, index * 55, true));
     } else {
      const siblings = [...element.parentElement.children].filter(child => child.matches(animatedCards));
      const index = Math.max(siblings.indexOf(element), 0);
      // On the swipe rail, each card enters on its own. On desktop, deal the row in order.
      const delay = isProcessCard
       ? (swipeLayout.matches ? 0 : index * 115)
       : Math.min(index, 3) * 65;
      animate(element, delay);
     }
    });
   }, {threshold:[.06, .55], rootMargin:'0px 0px -28px 0px'});
   document.querySelectorAll(`${animatedCards}, ${headingSelector}, .section-top`).forEach(element => observer.observe(element));
  };
  const changeMotion = event => {
   paused = Boolean(event.detail?.paused);
   document.documentElement.classList.toggle('studio-motion-paused', paused);
   setup();
  };
  setup();update();
  destroyFlow = initFlowProgress(document.getElementById('process-track'));
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  window.addEventListener('studio-motion-change', changeMotion);
  preference.addEventListener('change', setup);
  return () => {
   document.documentElement.classList.remove('studio-motion-paused');
   observer?.disconnect();animations.forEach(animation => animation.cancel());cancelAnimationFrame(frame);destroyFlow?.();
   window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);
   window.removeEventListener('studio-motion-change',changeMotion);preference.removeEventListener('change',setup);
   header?.classList.remove('is-scrolled');
  };
 }, [pathname]);
 return <div className="reading-progress" aria-hidden="true"/>;
}
