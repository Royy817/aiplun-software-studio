import PartnerPlanLink from '../../../../components/ai-partner/PartnerPlanLink';
import { PlanCharts } from '../../../../components/ai-partner/PlanCharts';
import { plans } from '../../../../lib/ai-partner.mjs';
import { pageMetadata } from '../../../../lib/seo';
import '../partner.css';

export const metadata = pageMetadata('services/ai-automation/plans');

const servicePath = '/services/ai-automation';
const examples = {
  consult: 'たとえば、転記・問い合わせ・議事録のうち、どれから見直すか決まっていない場合。現在のやり方を伺い、最初の検証候補を整理します。',
  start: 'たとえば、営業チームで日報やメールの下書きにAIを使い始めたい場合。実際の業務に近い題材で練習し、研修後に使えるプロンプトを用意します。',
  support: 'たとえば、すでにAIを使い始めたものの、担当者によって使い方や成果物の質に差がある場合。よく使う指示文を見直し、毎月の定例で改善点を確認します。',
  partner: 'たとえば、請求書の転記を対象に、AIが登録候補を作り、担当者が原本を確認する流れを試す場合。確認と修正も含めた処理時間を導入前後で比較します。',
  pro: 'たとえば、営業の商談記録と管理部門の書類処理を並行して見直したい場合。経営者と優先順位を決め、施策の進捗と成果を月次で共有します。',
  development: 'たとえば、利用権限に沿って社内資料を検索できる専用システムが必要な場合。対象データや権限、既存システムとの連携を確認して見積もります。',
};

export default function PlanComparisonPage() {
  return <main className="ap ap-plan-page" id="main-content">
    <header className="ap-plan-hero ap-dark">
      <div className="ap-wrap">
        <a className="ap-text-link" href={servicePath}>AI導入支援トップ</a>
        <h1>AI導入支援の<br/>料金・プラン比較</h1>
        <p>単発の研修から外部AI・DX部門まで。費用と対応時間、対象となる業務で支援を選べます。</p>
        <PartnerPlanLink className="ap-button ap-gold" href={servicePath + '?plan=consult#contact-form'}>無料で相談する</PartnerPlanLink>
      </div>
    </header>
    <section className="ap-section" aria-labelledby="ap-compare-heading">
      <div className="ap-wrap">
        <h2 id="ap-compare-heading">費用と対応時間</h2>
        <PlanCharts/>
        <nav className="ap-plan-index" aria-label="6プランの詳細へ">
          {plans.map(plan => <a href={'#' + plan.id} key={plan.id}>{plan.name}<span>{plan.purpose}</span></a>)}
        </nav>
      </div>
    </section>
    <section className="ap-section ap-paper" aria-labelledby="ap-plan-details-heading">
      <div className="ap-wrap">
        <h2 id="ap-plan-details-heading">各プランの支援内容</h2>
        <div className="ap-detail-plans">
          {plans.map(plan => <article id={plan.id} key={plan.id} aria-labelledby={'ap-plan-' + plan.id}>
            <div className="ap-detail-plan-intro">
              <h3 id={'ap-plan-' + plan.id}>{plan.name}</h3>
              <p className="ap-plan-purpose">{plan.purpose}</p>
              <p className="ap-plan-price"><small>{plan.period}</small> {plan.price}{plan.fees && <small>（税別）</small>}</p>
              <p>{plan.scope}</p>
              <PartnerPlanLink className="ap-button ap-gold" href={servicePath + '?plan=' + plan.id + '#contact-form'}>{plan.id === 'start' ? 'AI STARTに申し込む' : plan.id === 'consult' ? '無料で相談する' : plan.name + 'を相談する'}</PartnerPlanLink>
            </div>
            <div className="ap-detail-plan-content">
              <p className="ap-detail-outcome">{plan.outcome}</p>
              {plan.id === 'partner' ? <ol className="ap-plan-timeline">{plan.details.map(detail => {
                const [month, task] = detail.split('｜');
                return <li key={month}><strong>{month}</strong><span>{task}</span></li>;
              })}</ol> : <ul>{plan.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
              <p className="ap-detail-example">{examples[plan.id]}</p>
            </div>
          </article>)}
        </div>
        <p className="ap-fineprint">料金は税別です。外部AIツール利用料、追加訪問、大規模な個別開発などは別途お見積もりします。対応時間は目安です。</p>
        <a className="ap-text-link" href={servicePath + '#ai-diagnosis'}>AI導入診断で自社に合う支援を探す</a>
      </div>
    </section>
  </main>;
}
