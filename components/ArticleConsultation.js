'use client';
import {useState} from 'react';
import ContactBrief from './ContactBrief';

export default function ArticleConsultation({slug, topic, service, serviceLabel, title}) {
 const [opened,setOpened]=useState(false);
 return <aside id="article-consult" className="article-brief" aria-labelledby="brief-heading">
  <p className="brief-label">初回無料 ／ オンライン相談</p>
  <h2 id="brief-heading">{title}</h2>
  <p>今の手順を伺い、今あるツールで試せることと、開発が必要な範囲を一緒に整理します。ご予算や仕様は未定で構いません。</p>
  <details onToggle={e=>{if(e.currentTarget.open)setOpened(true)}}>
   <summary>この記事から無料相談</summary>
   {opened&&<ContactBrief articleSlug={slug} initialTopic={topic}/>}
   <noscript><a href={'/?article='+encodeURIComponent(slug)+'#contact-form'}>お問い合わせ先を見る →</a></noscript>
  </details>
  <a className="brief-service" href={service}>{serviceLabel} →</a>
 </aside>
}
