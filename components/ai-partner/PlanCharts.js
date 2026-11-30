import { plans } from '../../lib/ai-partner.mjs';

export const planComparisonPath = '/services/ai-automation/plans';

const formatNumber = new Intl.NumberFormat('ja-JP');
const quantitativePlans = plans.filter(plan => plan.fees);

function PlanChart({ title, unit, metric, factor = 1, approximate = false }) {
  const rows = quantitativePlans.map(plan => {
    const periods = plan.monthly ? 3 : 1;
    const [min, max = min] = plan[metric].map(value => value * periods / factor);
    return { plan, min, max };
  });
  const scale = Math.max(...rows.map(row => row.max));
  return <figure className="ap-comparison-chart">
    <figcaption>{title}</figcaption>
    <ul className="ap-comparison-rows">
      {rows.map(({ plan, min, max }) => <li key={plan.id}>
        <div className="ap-comparison-row">
          <span>{plan.name}</span>
          <strong>{approximate ? '約' : ''}{formatNumber.format(min)}{max > min ? '〜' + formatNumber.format(max) : ''}{unit}</strong>
        </div>
        <div className="ap-comparison-track" aria-hidden="true">
          <span style={{width: (min / scale * 100) + '%'}}/>
          {max > min && <span className="ap-comparison-range" style={{width: ((max - min) / scale * 100) + '%'}}/>}
        </div>
      </li>)}
    </ul>
    <div className="ap-comparison-axis" aria-hidden="true">
      {[0, scale / 2, scale].map(value => <span key={value}>{formatNumber.format(value)}{unit}</span>)}
    </div>
  </figure>;
}

export function PlanCharts() {
  return <div className="ap-plan-comparison">
    <h3>最初の3か月で、費用と対応時間を比べる</h3>
    <p>単発のAI STARTは1回、AI PARTNERは90日間、月額プランは3か月分で比較しています。</p>
    <div className="ap-comparison-charts">
      <PlanChart title="費用（税別）" unit="万円" metric="fees" factor={10000}/>
      <PlanChart title="AIPLUNの対応時間（目安）" unit="時間" metric="hours" approximate/>
    </div>
    <p className="ap-fineprint">斜線はAI PARTNER PROの下限から上限までの幅です。AI CONSULTは初回無料、DEVELOPMENTは個別見積もりです。</p>
  </div>;
}
