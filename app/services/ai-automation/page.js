import PartnerFilm from '../../../components/ai-partner/PartnerFilm';
import './film.css';
import PartnerNavigation from '../../../components/ai-partner/PartnerNavigation';
import Image from 'next/image';
import { PartnerCalculator, PartnerDiagnosis, PartnerIndustries, WorkPreview } from '../../../components/ai-partner/Interactive';
import PartnerPlanLink from '../../../components/ai-partner/PartnerPlanLink';
import { PlanCharts, planComparisonPath } from '../../../components/ai-partner/PlanCharts';
import PartnerContact from '../../../components/ai-partner/PartnerContact';
import { estimateImpact, plans } from '../../../lib/ai-partner.mjs';
import { pageMetadata, siteUrl } from '../../../lib/seo';
import './partner.css';
import './studio-partner.css';

const route = 'services/ai-automation';
const url = siteUrl + '/' + route;
const seo = pageMetadata(route);
const shareImage = siteUrl + '/media/ai-partner-og.png';
export const metadata = {
  ...seo,
  openGraph: { ...seo.openGraph, images: [{ url: shareImage, width: 1200, height: 630, alt: 'AIPLUN AI PARTNER by Aiplun Studio' }] },
  twitter: { ...seo.twitter, images: [shareImage] },
};

const start = plans.find(plan => plan.id === 'start');

const expertise = [
  {
    title: '導入する業務と、使う技術を選ぶ',
    detail: '処理件数・作業時間・例外を確認。定型の転記ならルールで処理し、書式がばらつく書類の読み取りはAIの候補にします。',
    outcome: '決めること：対象業務・使うツール・導入前の基準',
  },
  {
    title: 'AIに任せる範囲と、担当者の確認を設計する',
    detail: '代表的な書類と例外を含むサンプルで検証。項目ごとの読み取り結果を確かめ、判定できない項目や差異を確認に回す条件を決めます。',
    outcome: '決めること：入力できる情報・確認手順・登録条件',
  },
  {
    title: '現場で試し、運用できる形にする',
    detail: '修正や確認を含めた処理時間と手戻りを導入前と比較。運用担当と例外時の手順を決め、支援範囲に応じて研修・手順書・改善まで進めます。',
    outcome: '確かめること：処理時間・手戻り・担当者が続けられるか',
  },
];

const steps = [
  ['無料相談', '20〜30分で、困っている業務と現在のAI活用状況を伺います。'],
  ['支援範囲のご提案', '対象業務、担当範囲、費用、期間を整理してご提案します。'],
  ['研修・導入・実装', '選んだプランに応じて、現場の仕事に合わせて進めます。'],
  ['効果確認・改善', '一定期間使ったうえで、作業時間や利用状況を確認し、必要な改善を提案します。'],
];

const faqs = [
  ['AIをほとんど使ったことがなくても相談できますか？', 'はい。無料相談で現状をお聞きし、すぐに試せそうな業務を整理します。AI STARTでは、ツール選定・初期設定を支援し、業界別のAI活用動画を提供します。'],
  ['AI STARTだけを利用できますか？', 'はい。単発20,000円（税別）のプランです。原則1部署・5名程度で、AIツール1種類を対象とします。'],
  ['京都・大阪以外でも相談できますか？', '全国からオンラインでご相談いただけます。訪問を希望される場合は、場所と条件を相談時にお知らせください。'],
  ['今使っているシステムと連携できますか？', '連携先の提供機能や利用条件を確認し、実現可能な方法をご提案します。個別開発は要件に応じてお見積もりします。'],
  ['外部AIツールの利用料は含まれますか？', '外部AIツールの利用料、追加訪問、大規模な個別開発などは別途お見積もりです。対象範囲と費用をご契約前にご案内します。'],
];

function TwoLineTitle({ as: Tag = 'h2', id, lines, emphasis }) {
  const longest = Math.max(...lines.map(line => Array.from(line).length));
  const [first, second] = lines;
  return <Tag id={id} className="ap-two-line-title" style={{ '--ap-title-fit': `${100 / (longest + .18)}cqi` }}>
    <span>{first}</span>
    <span>{emphasis ? <><em>{emphasis}</em>{second.slice(emphasis.length)}</> : second}</span>
  </Tag>;
}

function Heading({ label, title, children }) {
  return <header className="ap-heading" data-reveal="pop">
    <div><p className="ap-kicker">{label}</p><TwoLineTitle lines={title}/></div>
    {children && <p className="ap-section-intro">{children}</p>}
  </header>;
}

function ConsultLink({ children = '無料で相談する', plan, className = 'ap-button ap-gold' }) {
  return <a className={className} href="#contact-form" data-ap-plan={plan}>{children} <span aria-hidden="true">↗</span></a>;
}

const impactSignals = [
  { area: '顧客対応', current: '返信が遅れ、他社が先に商談する。', proposed: 'よくある質問の返信案をAIが作り、担当者が確認してすばやく返す。' },
  { area: '人手不足', current: '案件が増えても、転記や集計で手一杯になる。', proposed: '繰り返す入力を減らし、商談や顧客への提案に時間を回す。' },
  { area: '事業の継続', current: '担当者が休むと、手順や資料の場所が分からず作業が止まる。', proposed: '手順と資料を共有し、権限内で参照できる仕組みを整える。' },
];
const monthlyWork = 100;
const illustrativeImpact = estimateImpact({ people: 5, minutes: 30, days: 20, hourlyCost: 0 });
const remainingWork = monthlyWork - illustrativeImpact.monthlyHours;

function PartnerImpact() {
  return <section className="ap-section ap-impact" id="why-ai" aria-labelledby="ap-impact-heading">
    <div className="ap-wrap">
      <div className="ap-impact-heading" data-reveal="pop">
        <p className="ap-kicker">AI導入のメリット</p>
        <TwoLineTitle id="ap-impact-heading" lines={['いまのやり方で、', '来年もお客さまを待たせずに済みますか？']}/>
        <p>返信の遅れや引き継ぎの難しさが重なると、商談機会やサービスを続ける力に響きます。負担の大きい業務から見直すと、人が対応すべき仕事に時間を戻せます。</p>
      </div>
      <div className="ap-impact-grid">
        <div className="ap-impact-compare" data-reveal="pop">
          {impactSignals.map(({ area, current, proposed }) => <article key={area}>
            <h3>{area}</h3>
            <dl>
              <div><dt>手作業が残ると</dt><dd>{current}</dd></div>
              <div><dt>AI・仕組み化を進めると</dt><dd>{proposed}</dd></div>
            </dl>
          </article>)}
        </div>
        <figure className="ap-impact-chart" data-reveal="pop">
          <figcaption>転記・集計にかける時間の試算</figcaption>
          <p className="ap-impact-number"><strong>月{illustrativeImpact.monthlyHours}時間</strong>を他の業務へ</p>
          {[[ '現状の想定', monthlyWork ], [ '見直し後の想定', remainingWork ]].map(([label, hours]) => <div className="ap-impact-bar" key={label}>
            <div><span>{label}</span><strong>月{hours}時間</strong></div>
            <div className="ap-impact-track" aria-hidden="true"><span style={{width: `${hours / monthlyWork * 100}%`}}/></div>
          </div>)}
          <p>5人が月20日、1人1日30分ずつ短縮できた場合。効果は業務や使い方によって変わります。</p>
          <a className="ap-text-link" href="#ai-simulator">自社の条件で試算する <span aria-hidden="true">↓</span></a>
        </figure>
      </div>
      <div className="ap-impact-action">
        <p>無料相談では、繰り返しが多く、効果を測りやすい業務を一緒に選びます。</p>
        <div><a className="ap-text-link" href="#ai-industry-examples">業界別の活用例を見る</a><ConsultLink/></div>
      </div>
    </div>
  </section>;
}

function PartnerPhoto({ scene, alt, className }) {
  return <figure className={`ap-photo ${className ?? ''}`} data-reveal="pop">
    <Image src={`/media/ai-partner-${scene}.webp`} alt={alt} fill sizes="(max-width: 760px) 94vw, 48vw" quality={90} loading="lazy" decoding="async" fetchPriority="low" />
    <figcaption>支援イメージ（AI生成）</figcaption>
  </figure>;
}

export default function AIPartnerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Service', '@id': url + '#service', name: 'AIPLUN AI PARTNER', url, description: seo.description, serviceType: '中小企業向けAI導入支援', provider: { '@id': siteUrl + '/#organization' }, areaServed: { '@type': 'Country', name: '日本' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: siteUrl + '/' },
        { '@type': 'ListItem', position: 2, name: 'AI導入支援', item: url },
      ] },
    ],
  };

  return <main className="ap" id="main-content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/>
    <section className="ap-stage ap-dark">
      <div className="ap-stage-photo">
        <Image src="/partner-kyoto.webp?v=2" fill priority unoptimized alt=""/>
        <small>支援イメージ（AI生成）</small>
      </div>
      <div className="ap-wrap ap-stage-inner">
        <div className="ap-stage-copy">
          <p className="ap-stage-label">AIPLUN AI PARTNER</p>
          <TwoLineTitle as="h1" lines={['あなたの会社に、', 'AI専門部門を']} emphasis="AI専門部門"/>
          <p className="ap-stage-lead">専任のIT担当がいない、中小企業・個人事業の方へ。</p>
          <p className="ap-stage-text">請求書の転記、問い合わせへの返信、社内資料の検索。AIPLUNが仕事に合うAIを選び、初期設定から業務の自動化、専用システムの開発まで支援します。</p><div className="ap-stage-tags" aria-label="対応領域"><span>初回相談は無料</span><span>AI導入は単発2万円（税別）</span><span>開発は個別相談</span></div>
          <div className="ap-hero-actions"><ConsultLink/><a className="ap-button ap-outline" href="#pricing">サービス・料金を見る <span aria-hidden="true">↓</span></a></div>
          <p className="ap-hero-meta">初回相談20〜30分 <span aria-hidden="true">/</span> 全国オンライン対応</p>
        </div>
        <nav className="ap-guide" aria-label="目的から探す">
          <a href="#services-overview"><small>01 サービス紹介</small>依頼できることを見る</a>
          <a href="#ai-simulator"><small>02 効果シミュレーター</small>削減時間を試算する</a>
          <a href="#ai-diagnosis"><small>03 AI導入診断</small>3問でプランを探す</a>
          <a href="#ai-start"><small>04 AI START</small>単発2万円から（税別）</a>
        </nav>
      </div>
    </section>

    <PartnerFilm><ConsultLink/></PartnerFilm>
    <PartnerNavigation/>
    <section className="ap-entry" id="services-overview" aria-labelledby="ap-entry-title">
      <div className="ap-wrap">
        <header className="ap-entry-heading">
          <p className="ap-kicker">サービス紹介</p>
          <TwoLineTitle id="ap-entry-title" lines={['どんな仕事を、', 'どこまで頼める？']}/>
          <p>初回の無料相談では、手間のかかる作業を伺い、今のツールでできることと、開発が必要なことを整理します。</p>
        </header>
        <div className="ap-entry-grid">
          {[
            ['01','AIを使い始めたい','業務に合うAIを選び、初期設定をお手伝いします。業界別の活用動画と、仕事に合わせた指示文を3種類お渡しします。','AI START｜単発2万円（税別）','#ai-start','含まれる内容を見る'],
            ['02','手作業を減らしたい','たとえば、請求書から金額や日付を読み取り、担当者が確認してから台帳に登録する仕組みを作ります。手順書の作成や効果測定も支援します。','業務改善・自動化｜個別相談','#workflow','導入前後を比べる'],
            ['03','自社用の仕組みがほしい','社内マニュアルを検索できるAIや、顧客情報と対応履歴をまとめるシステムを開発します。今お使いのシステムとの連携もご相談ください。','システム開発｜個別相談','#development-work','開発実績を見る']
          ].map(([num,title,desc,fee,href,label])=>
            <a className="ap-entry-card" key={num} href={href}>
              <span className="ap-entry-num">{num}</span>
              <h3>{title}</h3><p>{desc}</p>
              <strong className="ap-entry-fee">{fee}</strong>
              <span className="ap-entry-link">{label}<span aria-hidden="true">↓</span></span>
            </a>
          )}
        </div>
      </div>
    </section>

    <section className="ap-section ap-dark ap-flow" id="workflow">
      <div className="ap-wrap">
        <div className="ap-flow-intro">
          <Heading label="業務改善イメージ" title={['AIに任せること。', '人が決めること。']}>気になる業務を選んで、導入前後の流れを比べてください。取引先への返信や登録の最終判断は、担当者が行う設計です。</Heading>
          <PartnerPhoto scene="workflow" alt="紙の請求書とノートパソコンの表を照合する担当者" className="ap-photo-workflow"/>
        </div>
        <WorkPreview/>
        <p className="ap-fineprint">業務の一例です。実装範囲は資料の形式・連携先・アクセス権を確認したうえでご提案します。</p>
        <a className="ap-text-link" href="#ai-industry-examples">業界別の活用例を見る <span aria-hidden="true">↓</span></a>
      </div>
    </section>

    <section className="ap-section" id="expertise">
      <div className="ap-wrap">
        <Heading label="AIPLUNの強み｜顧客第一" title={['お客様の目線で考え、', '現場で使える仕組みへ。']}>普段の仕事の流れを伺い、現場で無理なく続けられる方法を一緒に考えます。ご予算に合わせて小さく試し、導入後も、使う方の声と実際の作業時間をもとに改善します。</Heading>
        <div className="ap-expertise">
          <div className="ap-expertise-example">
            <PartnerPhoto scene="consultation" alt="資料を見ながら業務について相談する二人" className="ap-photo-consultation"/>
            <p>専任のIT担当がいない場合も、ツール選びから現場での使い方まで一緒に整理します。</p>
            <a className="ap-text-link" href="#implementation">相談から運用までの流れを見る</a>
          </div>
          <ol className="ap-expertise-decisions">
            {expertise.map(({title, detail, outcome}) => <li key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
              <p className="ap-expertise-outcome">{outcome}</p>
            </li>)}
          </ol>
        </div>
      </div>
    </section>

    <section className="ap-section ap-paper" id="ai-impact">
      <div className="ap-wrap" id="ai-industry-examples">
        <Heading label="業界別AI活用" title={['自社の仕事に', '置き換えてみる。']}>営業、建設、不動産、バックオフィスの公開事例から、自社で試せる業務を見つけてみましょう。</Heading>
        <PartnerIndustries/>
      </div>
    </section>

    <PartnerImpact/>

    <section className="ap-section ap-paper" id="ai-simulator">
      <div className="ap-wrap">
        <Heading label="業務改善効果シミュレーター" title={['どれくらい', '時間が生まれるか。']}>条件の例を選ぶか、人数や作業時間を入力すると、月間・年間の削減時間をすぐに確認できます。</Heading>
        <PartnerCalculator/>
        <p className="ap-fineprint">月間削減時間は「人数 × 1人1日あたりの削減時間 × 月間営業日数」、年間は月間の12倍で算出。金額は削減工数を人件費に換算した試算です。AI導入・運用費は含まず、実際の利益・費用削減を保証するものではありません。</p>
      </div>
    </section>

    <section className="ap-section" id="pricing">
      <div className="ap-wrap">
        <Heading label="サービス・料金" title={['課題に合わせて、', '支援を選ぶ。']}>無料相談、単発の研修、月額支援、90日間の業務改善、専用システムの開発まで。</Heading>
        <PlanCharts/>
        <div className="ap-plan-comparison-link ap-next-actions">
          <PartnerPlanLink className="ap-button ap-gold" href={planComparisonPath}>全6プランを詳しく比較する</PartnerPlanLink>
          <a className="ap-button ap-outline" href="#ai-diagnosis">3問で自社に合うプランを探す</a>
        </div>
        <p className="ap-fineprint">すべて税別です。外部AIツール利用料、追加訪問、大規模な個別開発などは別途お見積もりとなります。記載の対応時間は目安です。詳細な提供条件はご提案時にお伝えします。</p>
      </div>
    </section>

    <section className="ap-section ap-paper" id="ai-start">
      <div className="ap-wrap ap-start">
        <div data-reveal="pop">
          <p className="ap-kicker">{start.name}</p>
          <TwoLineTitle lines={['まずは、1部署で。', '自社の仕事でAIを試す。']}/>
          <p className="ap-start-price"><small>{start.period}</small> {start.price} <small>税別</small></p>
          <p className="ap-muted">{start.scope}を想定しています。</p>
          <ConsultLink plan={start.id}>相談する</ConsultLink>
        </div>
        <div className="ap-start-side">
          <PartnerPhoto scene="training" alt="パソコンを囲み、AIの活用方法を確認するチームのイメージ" className="ap-photo-training"/>
          <div className="ap-start-content" data-reveal="pop">
            <h3>AI STARTに含まれる内容</h3>
            <ul>{start.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            <p className="ap-start-example"><strong>活用動画で学ぶ内容の例：</strong>営業の提案文作成や、事務の文書作成・要約など、業界の仕事に合わせたAIの使い方を紹介します。</p>
          </div>
        </div>
      </div>
    </section>

    <section className="ap-section ap-dark" id="ai-diagnosis">
      <div className="ap-wrap">
        <Heading label="AI導入診断" title={['何から始めるか、', '3つの質問で。']}/>
        <PartnerDiagnosis/>
      </div>
    </section>

    <section className="ap-section" id="development-work">
      <div className="ap-wrap">
        <Heading label="開発実績・支援体制" title={['業務に合わせて、', '開発まで。']}>業務を整理するところから、現場で使うシステムの設計・実装まで対応します。</Heading>
        <article className="ap-case" data-reveal="pop">
          <div className="ap-case-image"><Image src="/quest-ai-dashboard.webp" alt="クエストAIの顧客・セミナー管理画面" width={1280} height={800} unoptimized loading="lazy" decoding="async" fetchPriority="low"/></div>
          <div><p className="ap-kicker">自社開発・LINE連携CRM</p><h3>クエストAI</h3><p>セミナー申込み、LINE案内、QR受付、アンケートを一つの運用にまとめた自社開発システムです。複数の工程と外部サービスを、現場で使う仕組みに組み込んだ実例です。</p><a className="ap-text-link" href="/works/quest-ai">開発実績を見る ↗</a><a className="ap-text-link" href="/services/seminar-automation">セミナー運営の自動化を見る ↗</a></div>
        </article>
        <p className="ap-case-more"><a className="ap-text-link" href="/#aiplun-app">自社開発のアイプラアプリを見る ↗</a></p>
      </div>
    </section>

    <section className="ap-section ap-paper" id="implementation">
      <div className="ap-wrap">
        <Heading label="導入までの流れ" title={['一つの業務から、', '順を追って。']}/>
        <ol className="ap-steps">{steps.map(([title, desc], index) => <li key={title} data-reveal="pop"><span>0{index + 1}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
        <aside className="ap-security" aria-label="セキュリティ・AI利用方針">
          <p className="ap-kicker">セキュリティ・AI利用方針</p><TwoLineTitle as="h3" lines={['情報の扱いも、', '導入前に決めます。']}/>
          <ul><li>個人情報・機密情報は、入力できる範囲と利用環境を事前に確認します。</li><li>利用ツールの学習設定・データの保存条件・アクセス権限を確認します。</li><li>社外への送信や重要な判断には、担当者による確認手順を設けます。</li></ul>
        </aside>
        <aside className="ap-security ap-maintenance" aria-labelledby="ap-maintenance-heading" id="maintenance">
          <div>
            <TwoLineTitle as="h3" id="ap-maintenance-heading" lines={['導入後の保守・運用も、', '個別にご相談ください。']}/>
            <p>AIツールの設定変更、業務フローの見直し、システムの運用など。現在の環境とご希望を伺い、対応範囲・頻度・費用をご案内します。</p>
          </div>
          <ConsultLink plan="maintenance">保守・運用を相談する</ConsultLink>
        </aside>
      </div>
    </section>

    <section className="ap-section" id="faq">
      <div className="ap-wrap ap-editorial">
        <Heading label="よくある質問" title={['相談前に', '知っておきたいこと。']}/>
        <div className="ap-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true" className="ap-plus"/></summary><p>{answer}</p></details>)}</div>
      </div>
    </section>

    <section className="ap-section ap-dark" id="contact">
      <div className="ap-wrap ap-contact-layout">
        <div data-reveal="pop"><p className="ap-kicker">AI CONSULT / 初回20〜30分</p><TwoLineTitle id="ap-contact-heading" lines={['困っている業務を、', '聞かせてください。']}/><p>困っている作業を一つ教えてください。業務に合う進め方を、20〜30分のオンライン相談で一緒に整理します。</p>
          <ul className="ap-consult-topics">
            <li>AIで負担を減らせそうな工程</li>
            <li>担当者が確認すべき判断や例外</li>
            <li>今の予算と体制で小さく試す方法</li>
          </ul>
          <p className="ap-contact-note">初回無料 · 送信後は原則48時間以内にメールでご連絡します。</p></div>
        <PartnerContact/>
      </div>
    </section>
  </main>;
}
