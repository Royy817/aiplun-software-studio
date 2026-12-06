import { plans } from '../../lib/ai-partner.mjs';

export const planComparisonPath = '/services/ai-automation/plans';

const timeRows = plans.filter(plan => plan.hours).map(plan => ({
  name: plan.name,
  hours: plan.hours[0] * (plan.monthly ? 3 : 1),
}));
const scale = Math.max(...timeRows.map(row => row.hours));

export function PlanCharts() {
  return <div className="ap-plan-comparison">
    <h3>費用と対応時間の目安</h3>
    <p>掲載料金はAI CONSULTとAI STARTです。その他のプランは、支援内容を伺い、費用を個別にご案内します。</p>
    <div className="ap-comparison-charts">
      <figure className="ap-comparison-chart">
        <figcaption>掲載料金</figcaption>
        <ul className="ap-comparison-rows">
          {plans.filter(plan => plan.id === 'consult' || plan.fees).map(plan => <li className="ap-comparison-row" key={plan.id}>
            <span>{plan.name}</span>
            <strong>{plan.period} {plan.price}{plan.fees && '（税別）'}</strong>
          </li>)}
        </ul>
      </figure>
      <figure className="ap-comparison-chart">
        <figcaption>AIPLUNの対応時間（目安）</figcaption>
        <ul className="ap-comparison-rows">
          {timeRows.map(({ name, hours }) => <li key={name}>
            <div className="ap-comparison-row"><span>{name}</span><strong>約{hours}時間</strong></div>
            <div className="ap-comparison-track" aria-hidden="true"><span style={{ width: (hours / scale * 100) + '%' }}/></div>
          </li>)}
        </ul>
      </figure>
    </div>
    <p className="ap-fineprint">対応時間はAI STARTが1回、AI SUPPORTが3か月分、AI PARTNERが90日間の目安です。</p>
  </div>;
}
