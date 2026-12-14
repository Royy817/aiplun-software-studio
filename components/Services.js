const services = [
  {
    name: 'AI導入・業務改善',
    tone: 'ai',
    description: '実際に使う帳票やメールを例に、AIに任せる作業と、人が確認する箇所を決めます。使い方の研修も行います。',
    examples: [
      ['請求書の転記', '取引先・日付・金額を台帳の入力候補に。担当者は原本との照合と承認を行います。'],
      ['問い合わせ対応', 'FAQや返信例をもとに下書きを作成。担当者は内容を確認してから返信します。'],
      ['社内資料の検索', '手順書や規程を質問で探し、回答の根拠となる資料を確認できるようにします。'],
    ],
    links: [{ label: 'AI導入支援・料金を見る', href: '/services/ai-automation' }],
  },
  {
    name: 'システム・アプリ開発',
    tone: 'system',
    description: 'まず画面の試作をお見せします。実際に使う方と入力の順序や項目を確かめてから、開発を進めます。',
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
  return <div className="studio-index">
    {services.map(service => <article key={service.tone} data-reveal>
      <div><h3>{service.name}</h3><p>{service.description}</p></div>
      <dl>{service.examples.map(([name,outcome]) =>
        <div key={name}><dt>{name}</dt><dd>{outcome}</dd></div>
      )}</dl>
      <nav aria-label={service.name}>{service.links.map(({href,label}) =>
        <a key={href} href={href}>{label} <span aria-hidden="true">↗</span></a>
      )}</nav>
    </article>)}
  </div>;
}
