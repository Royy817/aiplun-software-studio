import Image from 'next/image';
import ServiceIcon from './ServiceIcon';

const services = [
  {
    name: 'AI導入・業務改善',
    english: 'AI & BUSINESS IMPROVEMENT',
    tone: 'ai',
    photo: { src: '/media/studio-ai-workflow.webp', alt: '業務資料とノートパソコンを見比べる二人' },
    need: '転記、集計、問い合わせ対応など、今ある仕事を減らしたい',
    description: '負担が大きい業務を見つけ、既存ツールの導入、社員研修、自動化まで支援します。',
    examples: [
      ['請求書の転記', '取引先・日付・金額を台帳の入力候補に。担当者は原本との照合と承認を行います。'],
      ['問い合わせ対応', 'FAQや返信例をもとに下書きを作成。担当者は内容を確認してから返信します。'],
      ['社内資料の検索', '手順書や規程を質問で探し、回答の根拠となる資料を確認できるようにします。'],
    ],
    links: [{ label: 'AI導入支援・料金を見る', href: '/services/ai-automation' }],
  },
  {
    name: 'システム・アプリ開発',
    english: 'SYSTEM & APP DEVELOPMENT',
    tone: 'system',
    photo: { src: '/media/studio-system-design.webp', alt: '机上の画面設計スケッチを見ながら作業する開発者' },
    need: '顧客管理、予約、新規サービスなど、自社に合う仕組みをつくりたい',
    description: '現場の業務や新規事業のアイデアを整理し、必要な機能の設計から開発・運用まで支援します。',
    examples: [
      ['顧客・案件管理', '顧客情報、対応履歴、次の対応日を一画面にまとめ、引き継ぎに使える台帳を作ります。'],
      ['予約・受付管理', '予約フォームと管理画面をつなぎ、受付状況や変更を担当者が確認できるようにします。'],
      ['新規サービスの試作', '例えば、申込と管理機能に絞った試作を開発し、実際に使ってもらってから機能を広げます。'],
    ],
    links: [
      { label: '業務システム開発を見る', href: '/services/business-systems' },
      { label: 'アプリ・MVP開発を見る', href: '/services/app-development' },
      { label: '自社開発の実画面を見る（クエストAI）', href: '/works/quest-ai' },
    ],
  },
];

export default function Services() {
  return <div className="capabilities">
    <div className="capability-grid">
      {services.map((service, index) => <article className={`capability-card capability-${service.tone}`} key={service.tone} data-reveal>
        <div className="capability-top">
          <span className="capability-icon"><ServiceIcon type={service.tone}/></span>
          <span aria-hidden="true" className="capability-number">0{index + 1}</span>
        </div>
        <p className="capability-english">{service.english}</p>
        <h3>{service.name}</h3>
        <p className="capability-headline">{service.need}</p>
        <p className="capability-description">{service.description}</p>
        <figure className="studio-service-photo">
          <Image src={service.photo.src} alt={service.photo.alt} width={1536} height={1024} quality={90} sizes="(max-width: 650px) calc(100vw - 88px), (max-width: 1352px) 43vw, 528px"/>
          <figcaption>業務イメージ（AI生成）</figcaption>
        </figure>
        <div className="capability-examples">
          <p>支援できる業務の例</p>
          <dl>{service.examples.map(([name, outcome]) => <div key={name}><dt>{name}</dt><dd>{outcome}</dd></div>)}</dl>
        </div>
        <div className="capability-bottom capability-links">
          {service.links.map(({ href, label }) => <a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>)}
        </div>
      </article>)}
    </div>
  </div>;
}
