import ProjectConsultLink from "./ProjectConsultLink";
import Image from 'next/image';
import SwipeRail from './SwipeRail';
const groups=[
 {id:'developed-projects',title:'自社開発のプロダクト',description:'企画から開発・公開・改善まで、自分たちで取り組んでいます。',items:[
  {id:'aiplun-app',name:'アイプラ',type:'AIデートプランアプリ',image:'/aiplun-screen.webp',alt:'アイプラのApp Store掲載画像。AIがデートプランを提案するアプリ',width:600,height:1300,style:'app',beforeAfter:'プランを自分で探す → 希望に合わせた候補から選べる',description:'エリア・雰囲気・予算に合わせて、AIがデートプランを提案。UI設計からストア公開、課金導入、運用改善まで対応。',tags:['iOSアプリ','AIプラン提案','企画・開発・運用'],href:'https://apps.apple.com/jp/app/id6758015455',action:'App Storeで見る',external:true},
  {id:'quest-ai',name:'クエストAI',type:'LINE連携・セミナー運営CRM',image:'/quest-ai-dashboard-original.jpg',alt:'クエストAIの管理画面。顧客管理、セミナー作成、LINE配信のダッシュボード',width:2048,height:1186,style:'system',beforeAfter:'案内と受付を別々に管理 → 開催前後の運営をひとつにまとめる',description:'申込・LINE案内・QR受付・アンケートをひとつの仕組みに。開催前から開催後のフォローまで、運営の手間を減らします。',tags:['顧客管理','LINE配信','QR受付'],href:'/works/quest-ai',action:'画面と機能を見る'},
 ]},
 {id:'web-projects',title:'Webサイトの制作サンプル',description:'ホテル・カフェを題材に、デザインと使い方のイメージをご紹介します。',items:[
  {id:'suiren',name:'SUIREN',type:'ホテル・旅館のWebサイト',image:'/suiren-preview.webp',alt:'SUIRENのトップ画面。海を望むホテルの写真と海と余白との見出し',width:1200,height:750,style:'hotel',description:'写真と余白でホテルの世界観を伝えるサイト。客室・料理の紹介から、宿泊を検討する方への案内につなげます。',tags:['写真を活かす設計','客室・料理紹介','アニメーション'],href:'https://suiren-ocean-retreat.roy-0817-soccer.chatgpt.site',action:'デモサイトを見る',external:true,note:'架空のホテルを題材にした制作サンプルです。'},
  {id:'komorebi',name:'KOMOREBI',type:'カフェ・店舗のWebサイト',image:'/komorebi-preview.webp',alt:'KOMOREBIのトップ画面。木漏れ日が差し込むカフェの写真を使ったデザイン',width:1200,height:750,style:'cafe',description:'温かみのある色と写真で、カフェの雰囲気を表現。メニュー・店内紹介・アクセスをまとめ、来店のきっかけをつくります。',tags:['店舗の世界観','メニュー紹介','来店案内'],href:'https://komorebi-coffee-bake.roy-0817-soccer.chatgpt.site',action:'デモサイトを見る',external:true,note:'架空のカフェを題材にした制作サンプルです。'},
 ]},
];
export default function WorksShowcase() {
 return <>
  <header className="folio-head">
   <h2>自社開発とWeb制作例</h2>
   <nav aria-label="実績の種類から選ぶ">
    <a href="#developed-projects">自社開発 ↓</a>
    <a href="#web-projects">Web制作サンプル ↓</a>
   </nav>
  </header>
  {groups.map((group,index)=>
   <section className="folio-group" id={group.id} key={group.id} aria-labelledby={group.id+'-title'}>
    <div className="folio-intro">
     <h3 id={group.id+'-title'}>{group.title}</h3>
     <p>{group.description}</p>
    </div>
    <SwipeRail className="folio-grid" label={group.title} id={index===0?'works-track':'web-track'}>
     {group.items.map(item=>
      <article data-reveal="pop" className="folio-piece" id={item.id} key={item.id}>
       <a className={'folio-stage stage-'+item.style} href={item.id==='quest-ai'?'/quest-ai-dashboard-original.jpg':item.href}
          target="_blank" rel="noopener noreferrer" aria-label={item.name+(item.id==='quest-ai'?'の管理画面を拡大する':'を開く')+'（新しいタブ）'}>
        <span className="folio-frame"><Image src={item.image} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 800px) 90vw, (max-width: 1200px) 50vw, 640px" quality={90} loading="lazy" decoding="async"/></span>
        <span className="folio-expand" aria-hidden="true">↗</span>
       </a>
       <div className="folio-info">
        <p className="folio-type">{item.type}</p>
        <h4>{item.name}</h4>
        <p>{item.description}</p>
        <ul className="folio-tags">{item.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
        {item.beforeAfter&&<div className="folio-change">{item.beforeAfter.split(' → ').map(part=><span key={part}>{part}</span>)}</div>}
        {item.note&&<small>{item.note}実在施設の受託実績ではありません。</small>}
        <div className="folio-links">
         <a href={item.href} target={item.external?'_blank':undefined} rel={item.external?'noopener noreferrer':undefined}>{item.action} {item.external?'↗':'→'}</a>
         <ProjectConsultLink name={item.name} type={item.style}/>
        </div>
       </div>
      </article>
     )}
    </SwipeRail>
   </section>
  )}
 </>
}
