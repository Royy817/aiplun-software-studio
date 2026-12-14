import './studio-edit.css';
import Image from 'next/image';
import './studio-finish.css';
import BlogCards from '../components/BlogCards';
import StudioHero from '../components/StudioHero';
import './sales-home.css';
import WorksShowcase from '../components/WorksShowcase';
import {pageMetadata,siteUrl} from '../lib/seo';
import {existsSync} from 'node:fs';
import path from 'node:path';
export const metadata=pageMetadata('');
import Services from '../components/Services';
import SwipeRail from '../components/SwipeRail';
import ContactBrief from '../components/ContactBrief';
import WorkChoices from '../components/WorkChoices';
import './home-restructure.css';
import './home-photos.css';
import './portfolio.css';
import StudioPricing from '../components/StudioPricing';
import MobileFold from '../components/MobileFold';
import ContactRoutes from '../components/ContactRoutes';
import MobileActionBar from '../components/MobileActionBar';
const steps=[["無料相談", "経営者と現場の声を伺い、困っている業務とご予算を確認します。"], ["改善目標の設定", "現状の作業時間・ミス・費用を整理し、目標と効果の確かめ方を決めます。"], ["小さな実証", "最小限の機能で使いやすさと効果の見込みを確認。既存ツールの活用も検討します。"], ["導入と定着", "操作説明と利用状況の確認を行い、現場の使い方に合わせて改善します。"], ["成果報告と継続改善", "合意した指標で導入前後を比較。改善できない場合も原因を共有し、次の方針を考えます。"]];
const faq=[["開発を依頼するか決めていなくても相談できますか？", "はい。初回相談は無料です。既存のSaaSや業務の見直しが適していれば、その選択肢もご案内します。導入しない選択も含めて検討できます。"], ["相談したら契約しなければなりませんか？", "いいえ。初回相談は無料です。ご提案とお見積もりをご確認いただいたうえで、ご依頼をご判断ください。"], ["システムのことが全く分からなくても大丈夫ですか？", "はい。今の業務で困っていることを教えてください。必要な機能や導入方法は一緒に整理します。"], ["小規模な制作・改修にも対応していますか？", "はい。LP制作、既存サイトの改善、小さな業務ツール、機能追加など、必要な範囲に絞って対応します。"], ["アプリとWebシステム、どちらがよいですか？", "利用場面、必要な機能、予算、運用方法を伺ってご提案します。Web版で検証してからアプリ化する進め方も可能です。"], ["開発期間はどのくらいですか？", "Webサイトは1〜4週間程度が目安です。アプリ・業務システムは機能により異なるため、ヒアリング後にスケジュールをご提示します。"], ["導入後に使いこなせなかった場合は？", "操作方法や運用上のお困りごともご相談いただけます。必要な支援の内容・料金・対応時間は契約前にご説明し、合意した範囲で対応します。"], ["本当に効果が出るか分かりますか？", "導入前に業務の現状と評価する指標を整理し、必要に応じて小さく試します。導入後に実際の結果を確認し、改善につなげます。効果を無条件に保証するものではありません。"]];

const memberPhoto='/team/ojima-roy.webp';
const hasMemberPhoto=existsSync(path.join(process.cwd(),'public',memberPhoto));
export default function Home(){return <main id="main-content" className="home-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':siteUrl+'/#website',url:siteUrl,name:'AIPLUN STUDIO',inLanguage:'ja',publisher:{'@id':siteUrl+'/#organization'}},{'@type':'WebPage','@id':siteUrl+'/#webpage',url:siteUrl+'/',name:metadata.title,description:metadata.description,inLanguage:'ja',isPartOf:{'@id':siteUrl+'/#website'},about:{'@id':siteUrl+'/#organization'}},{'@type':'FAQPage','@id':siteUrl+'/#faq',mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}]}).replace(/</g,'\\u003c')}}/><StudioHero>
<div className="dawn-choices"><p className="eyebrow">中小企業・個人事業の方へ</p><div className="section-heading"><h2 id="audience-title">どの仕事を、<br/>ラクにしたいですか？</h2><p>気になる業務を選ぶと、今の手順と改善後を比較できます。</p></div><WorkChoices/><nav className="phone-guide" aria-label="相談する前に確認"><a href="#works">制作実例を見る ↓</a><a href="/plans#scope-examples">費用を比べる →</a><a href="#contact">無料相談へ ↓</a></nav></div></StudioHero>
<section className="works-section" id="works"><div className="wrap"><p className="folio-label">01 制作実績</p><WorksShowcase/><MobileFold label="対応可能な開発例を見る" className="fold-examples"><div className="examples"><p>こんな開発にも対応しています <small>※ 対応可能な開発例です。</small></p><SwipeRail id="examples-track" label="対応可能な開発例" className="examples-track"><a href="/services/business-systems"><span>01 / SYSTEM</span><h3>顧客・案件管理</h3><p>情報と対応履歴をまとめ、毎日の管理をスムーズに。</p><p className="before-after">情報を探して確認 → 対応履歴をまとめて見られる</p><strong>対応範囲を見る →</strong></a><a href="/services/ai-automation"><span>02 / AI</span><h3>AIナレッジ検索</h3><p>社内の資料や情報から、必要な答えを探せる仕組み。</p><p className="before-after">資料を一つずつ探す → 必要な情報を探しやすくする</p><strong>対応範囲を見る →</strong></a><a href="/services/web-production"><span>03 / WEB</span><h3>サービス・企業サイト</h3><p>事業の強みを伝え、相談につながるホームページ。</p><p className="before-after">事業の魅力が伝わりにくい → 強みを伝えて相談につなげる</p><strong>対応範囲を見る →</strong></a></SwipeRail></div></MobileFold></div></section>
<section className="section wrap" id="services">
 <div className="section-top"><p className="eyebrow">02 サービス</p></div>
 <div className="section-heading">
  <h2>AIの導入と、<br/>システムの開発。</h2>
  <p>今のExcelを使い続けたい。予約の受付から顧客管理まで一つにまとめたい。どちらのご相談も承ります。</p>
 </div>
 <Services/>
</section>
<section className="section wrap" id="strengths"><div className="section-top"><p className="eyebrow">03 私たちの進め方</p></div><div className="pillars-heading"><h2>最初の打ち合わせで<br/>伺うこと</h2><p>「誰が、どの画面で、何を入力していますか？」普段の手順を伺いながら、今お使いの道具で解決できることから探します。</p></div>

<div className="pillar-grid"><article className="pillar"><p className="pillar-label"><span>01</span>ADVISE</p><h3>必要かどうかから、<br/>一緒に考える。</h3><MobileFold label="詳しく見る" className="fold-pillar"><p>現場の業務と予算を伺い、まず解決すべき問題を整理します。既存SaaSや業務の見直し、導入しない選択も含めて検討し、不要な開発はすすめません。</p></MobileFold></article><article className="pillar"><p className="pillar-label"><span>02</span>MEASURE</p><h3>作業時間やミスの数で<br/>効果を確かめる。</h3><MobileFold label="詳しく見る" className="fold-pillar"><p>導入前に目標と測定方法を決め、導入後の結果を共有します。測定する項目や報告方法は、業務と契約内容に合わせて合意します。</p><ul className="pillar-details"><li>作業時間、ミス・手戻り件数、利用率や使用頻度。支出・受注率・粗利益なども、測定可能な範囲で確認します。</li><li>サイト内の削減額はモデルケース・試算です。導入成果ではありません。実際の結果を正確に示し、目標に届かない場合も原因と次の改善を考えます。</li></ul></MobileFold></article><article className="pillar"><p className="pillar-label"><span>03</span>SUPPORT</p><h3>導入後も、相談できる。</h3><MobileFold label="詳しく見る" className="fold-pillar"><p>操作方法や活用方法に迷ったときも、ご相談いただけます。継続サポートでは、相談対応・利用状況の確認・改善提案などを、契約内容に応じて提供します。</p><ul className="pillar-details"><li>受付窓口・対応時間・障害対応・定例会・改修の範囲・料金は、契約前に確認します。</li></ul></MobileFold></article></div><div className="process-section flow-within-pillars" id="flow"><div className="section-heading"><h2>進め方</h2><p>専門用語に詳しくなくても大丈夫。進捗と判断材料を共有しながら進めます。</p></div><MobileFold label="進め方を見る" className="fold-flow"><SwipeRail id="process-track" label="成果までの支援の流れ" className="process-grid" as="ol">{steps.map(([title,text],i)=><li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</SwipeRail></MobileFold></div></section>
<StudioPricing/>
<section id="team" className="studio-letter" aria-labelledby="team-title">
 <picture aria-hidden="true">
  <Image src="https://upload.wikimedia.org/wikipedia/commons/9/9d/Kinkaku-Snow-8.jpg" alt="" width={2859} height={1849} sizes="100vw" quality={90} loading="lazy" decoding="async" style={{objectFit:'cover',objectPosition:'center 45%'}}/>
 </picture>
 <div className="wrap">
  <p className="folio-label">代表メッセージ</p>
  <h2 data-reveal="rise" id="team-title">お客様の想いを起点に、<br/>作ったものが役に立つ<br/>ところまで向き合いたい。</h2>
  <div className="letter-body">
   <p>誰かの夢や挑戦を聞き、現場を知り、自分に何ができるかを考えて形にする。その過程にやりがいを感じています。</p>
   <p>デートプランを提案する「アイプラ」と、セミナー運営を支える「クエストAI」を自社で開発しています。お客様のご予算や日々の使い方に目を向け、本当に必要なものを一緒に考えます。</p>
  </div>
  <div className="letter-signature">
   {hasMemberPhoto&&<img src={memberPhoto} alt="" width={72} height={72} loading="lazy" decoding="async"/>}
   <div><p>AIPLUN 代表 ／ 立命館大学 法学部</p>
    <h3>尾島 蓮瑛 <span>おじま ろい</span></h3></div>
  </div>
  <div className="letter-links"><a href="#contact">代表に相談する →</a><a href="/blog">読み物を見る ↗</a></div>
 </div>
</section>
<section className="section wrap" id="journal"><div className="section-heading"><h2>仕事で使うAIの読み物</h2><a className="text-link" href="/blog">記事一覧を見る ↗</a></div><BlogCards limit={3} swipe/></section>
<section className="faq-section wrap section" id="faq"><div><p className="eyebrow">05 ご相談の前に</p><h2>よくあるご質問</h2></div><div className="faq-list">{faq.slice(0,3).map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}<MobileFold label="ほかの質問を見る" className="fold-faq">{faq.slice(3).map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</MobileFold></div></section>
<section className="contact" id="contact"><div className="wrap"><p className="eyebrow">お問い合わせ</p><div className="contact-grid"><h2 className="contact-two-line"><span>困っている業務を、</span><span>聞かせてください。</span></h2><p className="contact-form-lead">初回相談は無料です。全国からオンラインでご相談いただけます。</p></div><ContactRoutes/>
<ContactBrief/><div className="contact-foot"><p>ご相談後に、進め方とお見積もりに必要な情報をご案内します。</p><p>初回相談無料 / 全国オンライン対応</p></div></div></section><MobileActionBar/></main>}
