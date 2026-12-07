'use client';

import { useEffect, useRef, useState } from 'react';

const links = [
  { section: 'expertise', label: '専門性・進め方' },
  { section: 'pricing', label: 'サービス・料金' },
  { section: 'ai-diagnosis', label: 'AI導入診断' },
  { section: 'contact', target: 'contact-form', label: '無料相談' },
];

export default function PartnerNavigation() {
  const nav = useRef(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const sections = links.map(link => document.getElementById(link.section));
    let frame = 0;
    function update() {
      frame = 0;
      if (window.matchMedia("(max-width: 760px)").matches) {
        setCurrent(null);
        return;
      }
      const readingLine = nav.current.getBoundingClientRect().bottom + 24;
      const active = sections.find(section => {
        const rect = section?.getBoundingClientRect();
        return rect && rect.top <= readingLine && rect.bottom > readingLine;
      });
      setCurrent(active?.id ?? null);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return <nav className="ap-jump" ref={nav} aria-label="AI導入支援ページ内の移動">
    <div className="ap-wrap">{links.map(({ section, target, label }) =>
      <a key={section} href={'#' + (target || section)}
        className={section === 'contact' ? 'ap-jump-contact' : undefined}
        aria-current={current === section ? 'location' : undefined}>
        {label}{section === 'contact' && <span aria-hidden="true">↓</span>}
      </a>
    )}</div>
  </nav>;
}
