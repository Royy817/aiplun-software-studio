import PartnerPlanLink from './PartnerPlanLink';
import { plans } from '../../lib/ai-partner.mjs';

export const planComparisonPath = '/services/ai-automation/plans';

const timeRows = plans.filter(plan => plan.hours).map(plan => ({
  name: plan.name,
  hours: plan.hours[0] * (plan.monthly ? 3 : 1),
}));
const scale = Math.max(...timeRows.map(row => row.hours));

const planGroups = [
  { title: '相談・動画学習から始める', ids: ['consult', 'start'] },
  { title: '今の業務を改善する', ids: ['support', 'partner'] },
  { title: '部門をまたぐ支援・専用開発を頼む', ids: ['pro', 'development'] },
];

// A mark denotes a primary service, not every task that could be discussed.
const focusAreas = ['課題整理', '活用学習', '継続相談', '業務改善', '部門横断', '専用開発'];
const focusByPlan = {
  consult: ['課題整理'],
  start: ['課題整理', '活用学習'],
  support: ['継続相談', '業務改善'],
  partner: ['課題整理', '活用学習', '業務改善'],
  pro: ['活用学習', '継続相談', '業務改善', '部門横断'],
  development: ['専用開発'],
};

export function PlanCharts({ detailPage = false }) {
  return <div className="ap-plan-comparison">
    <table className="ap-focus-map">
      <caption>どの支援が中心？<small>〇 は各プランの主な支援です。AI STARTの活用学習は動画提供です</small></caption>
      <thead><tr><th scope="col">プラン</th>{focusAreas.map(area => <th key={area} scope="col">{area}</th>)}</tr></thead>
      <tbody>{plans.map(plan => <tr key={plan.id}>
        <th scope="row">{plan.name}</th>
        {focusAreas.map(area => <td key={area} aria-label={focusByPlan[plan.id].includes(area) ? '主な支援' : '主な支援としての掲載なし'}>{focusByPlan[plan.id].includes(area) ? '〇' : '—'}</td>)}
      </tr>)}</tbody>
    </table>
    <section className="ap-focus-list" aria-label="各プランの主な支援">
      <h3>各プランの主な支援</h3>
      <dl>{plans.map(plan => <div key={plan.id}>
        <dt><PartnerPlanLink className="ap-focus-plan" href={(detailPage ? '' : planComparisonPath) + '#' + plan.id}>
          <span>{plan.name}</span>
          <span>{plan.period} {plan.price}{plan.fees && '（税別）'}</span>
        </PartnerPlanLink></dt>
        <dd><p>{plan.purpose}</p><ul>{focusByPlan[plan.id].map(area => <li key={area}>{area}</li>)}</ul></dd>
      </div>)}</dl>
    </section>
    <details className="ap-plan-scope-detail" open={detailPage}>
      <summary>各プランの料金・支援内容を見る</summary>
      <div className="ap-choice-groups">
      {planGroups.map(group => <section className="ap-choice-group" key={group.title}>
        <h3>{group.title}</h3>
        {group.ids.map(id => {
          const plan = plans.find(item => item.id === id);
          return <PartnerPlanLink key={id} className="ap-choice-row" href={(detailPage ? '' : planComparisonPath) + '#' + id}>
            <span className="ap-choice-intro"><b>{plan.name}</b><strong>{plan.purpose}</strong></span>
            <span className="ap-choice-delivery"><b>支援内容</b>{plan.outcome}</span>
            <span className="ap-choice-terms"><b>{plan.period} {plan.price}{plan.fees && '（税別）'}</b>{plan.scope}</span>
            <span className="ap-choice-arrow" aria-hidden="true">↗</span>
          </PartnerPlanLink>;
        })}
      </section>)}
      </div>
    </details>
    <details className="ap-time-detail" open={detailPage}>
      <summary>対応時間をグラフで比較する</summary>
      <figure className="ap-comparison-chart">
        <figcaption>AIPLUNの対応時間（目安）</figcaption>
        <ul className="ap-comparison-rows">
          {timeRows.map(({ name, hours }) => <li key={name}>
            <div className="ap-comparison-row"><span>{name}</span><strong>約{hours}時間</strong></div>
            <div className="ap-comparison-track" aria-hidden="true"><span style={{ width: (hours / scale * 100) + '%' }}/></div>
          </li>)}
        </ul>
      </figure>
    <p className="ap-fineprint">対応時間はAI STARTが1回、AI SUPPORTが3か月分、AI PARTNERが90日間の目安です。AI CONSULTは初回20〜30分、AI PARTNER PROとDEVELOPMENTの対応時間は個別にご案内します。</p>
    </details>
  </div>;
}
