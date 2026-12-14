'use client';

import { useEffect, useRef, useState } from 'react';
import {
  calculatorFields, diagnosisQuestions, estimateImpact, industryExamples, recommendPlan,
} from '../../lib/ai-partner.mjs';
import { formatNumber } from '../../lib/savings.mjs';

const examples = [
  ['請求書', [
    ['受け取る','メールや紙で届いた請求書を、担当者が回収。','所定の受信箱に請求書を集約。紙の書類はスキャンします。'],
    ['整理する','取引先・日付・金額を読み取り、Excelに手入力。','AIが必要な項目を読み取り、台帳の入力案を作ります。'],
    ['確認する','原本とExcelを一件ずつ照らし合わせる。','担当者は読み取りが不確かな欄を優先して原本と照合し、登録します。'],
  ]],
  ['問い合わせ', [
    ['受け取る','届いたメールを読み、担当者を探す。','AIが質問を分類し、担当部署の候補を示します。'],
    ['調べる','似た問い合わせを過去のメールから探す。','承認済みのFAQや返信例から、根拠と回答案をまとめます。'],
    ['返信する','回答を一から書き、条件を確認する。','担当者が条件と文面を確認して送信。例外は責任者に相談します。'],
  ]],
  ['社内検索', [
    ['探す','共有フォルダから手順書や規程を探す。','普段の言葉で質問すると、権限のある資料だけを検索します。'],
    ['読む','複数の資料を開いて関連箇所を読み比べる。','AIが該当箇所と出典を並べ、要点を整理します。'],
    ['判断する','最新版か分からず同僚に聞く。','担当者が原文と更新日を確認。不明な点だけ所管部署に尋ねます。'],
  ]],
  ['営業提案', [
    ['振り返る','商談メモから要望や制約を書き出す。','AIが要望、予算、未確認事項に分けて整理します。'],
    ['作成する','過去の提案書を探して構成を考える。','承認済みの事例と商品情報を基に、提案書のたたき台を作ります。'],
    ['提案する','資料を整える作業に時間がかかる。','営業担当が価格や納期を確認し、お客様に合わせて提案を練ります。'],
  ]],
];

export function WorkPreview() {
  const [active,setActive]=useState(0);
  return <>
    <div className="ap-examples" role="group" aria-label="業務を選択">
      {examples.map(([name],i)=><button key={name} type="button" aria-pressed={active===i}
        aria-controls="work-preview" onClick={()=>setActive(i)}>{name}</button>)}
    </div>
    <div id="work-preview" aria-live="polite">
      <div className="ap-flow-head"><span>工程</span><span>導入前</span><span>導入後のイメージ</span></div>
      <ol key={active} className="ap-flow-list" aria-label={examples[active][0]}>
        {examples[active][1].map(([step,before,after],i)=><li key={step} style={{'--row':i}}>
          <h3><span aria-hidden="true">0{i+1}</span>{step}</h3>
          <p><span>導入前</span>{before}</p>
          <p><span>導入後</span>{after}</p>
        </li>)}
      </ol>
    </div>
  </>;
}

function TimeComparison({ label, before, after, unit }) {
  const improvement = before > 0 ? Math.round((before - after) / before * 100) : 0;
  return <figure className="ap-time-bars">
    <figcaption>{label}</figcaption>
    {improvement > 0 && <span className="ap-time-chart-change">約{improvement}%短縮</span>}
    <div className="ap-time-chart-rows">
      {[['導入前', before], ['導入後', after]].map(([stage, value]) => <div className="ap-time-chart-row" key={stage}>
        <div className="ap-time-bar-label"><span>{stage}</span><strong>{formatNumber(value)}<small>{unit}</small></strong></div>
        <div className="ap-time-bar-track" aria-hidden="true"><span style={{ width: (100 * value / Math.max(before, after, 1)) + '%' }}/></div>
      </div>)}
    </div>
  </figure>;
}

function IndustryOutcome({ model }) {
  const before = model.count * model.before / 60;
  const after = model.count * model.after / 60;
  const savedMinutes = model.count * (model.before - model.after);
  const hours = formatNumber(savedMinutes / 60);
  return <section className="ap-outcome">
    <p className="ap-kicker">自社での試算例</p>
    <h4><strong>月{hours}<small>時間</small></strong><span>{model.reuse}に充てられる時間</span></h4>
    <TimeComparison label={model.task + 'に使う月間時間'} before={before} after={after} unit="時間"/>
    <p>{model.unit}を月{model.count}件処理する想定です。1件あたり{model.before}分の作業が、確認・修正を含めて{model.after}分になる場合の試算です。</p>
    <p><strong>{model.reuse}に1回{model.perAction}分使うと、月{Math.floor(savedMinutes / model.perAction)}回分です。</strong></p>
  </section>;
}

export function PartnerIndustries() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  function handleKey(event, index) {
    const last = industryExamples.length - 1;
    const keys = { ArrowRight: (index + 1) % (last + 1), ArrowLeft: (index + last) % (last + 1), Home: 0, End: last };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    setActive(keys[event.key]);
    tabs.current[keys[event.key]]?.focus();
  }

  return <>
    <div className="ap-tabs" role="tablist" aria-label="業界別AI活用例">
      {industryExamples.map((example, index) => (
        <button key={example.name} type="button" role="tab" id={'ap-industry-tab-' + index} aria-selected={active === index} aria-controls={'ap-industry-panel-' + index} tabIndex={active === index ? 0 : -1} ref={element => { tabs.current[index] = element; }} onClick={() => setActive(index)} onKeyDown={event => handleKey(event, index)}>{example.name}</button>
      ))}
    </div>
    {industryExamples.map((example, index) => (
      <div className="ap-industry-panel" key={example.name} role="tabpanel" id={'ap-industry-panel-' + index} aria-labelledby={'ap-industry-tab-' + index} tabIndex={0} hidden={active !== index}>
        <div className="ap-industry-case">
          <p className="ap-industry-case-label">公開事例 <span>{example.caseStudy.type}</span></p>
          <h3>{example.caseStudy.company}</h3>
          <p>{example.caseStudy.description}</p>
          {example.caseStudy.comparison && <TimeComparison {...example.caseStudy.comparison} unit="時間"/>}
          <p className="ap-industry-source"><a href={example.caseStudy.url}>{example.caseStudy.publisher}の公開資料</a><time dateTime={example.caseStudy.date}>{example.caseStudy.date.replaceAll('-', '.')}</time></p>
        </div>
        <p className="ap-industry-case-label">自社で試すなら</p>
        <h3 className="ap-industry-scenario">{example.title}</h3>
        <dl>
          <div><dt>今の仕事</dt><dd>{example.before}</dd></div>
          <div><dt>AIで支援</dt><dd>{example.after}</dd></div>
          <div><dt>人が確認</dt><dd>{example.review}</dd></div>
        </dl>
        <IndustryOutcome model={example.model}/>
      </div>
    ))}
    <details className="ap-pay-example">
      <summary>空いた時間を、社員の賃上げにつなげるには？</summary>
      <p>例えば、空いた時間で追加受注に対応し、ツール代や追加の作業費を引いて毎月6万円の利益が増えたとします。半分の3万円を人件費に回せば、社員5人で1人あたり月6,000円の予算になります。</p>
      <p>これは会社負担分を含む人件費の試算です。実際の昇給額は、増益が続くか、会社がいくら配分するかで変わります。</p>
    </details>
  </>;
}

export function PartnerDiagnosis() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const heading = useRef(null);
  const moveFocus = useRef(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (moveFocus.current) heading.current?.focus();
  }, [step]);
  const question = diagnosisQuestions[step];
  const result = question ? null : recommendPlan(answers);
  function go(next) {
    moveFocus.current = true;
    setStep(next);
  }

  return <div className="ap-survey">
    <nav className="ap-survey-steps" aria-label="診断の進み具合">
      {diagnosisQuestions.map(({ name, label }, index) => <button type="button" key={name}
        disabled={index >= step} aria-current={index === step ? 'step' : undefined}
        onClick={() => go(index)}><span>{index < step ? '✓' : '0' + (index + 1)}</span>{label}</button>)}
    </nav>
    {question ? <form className="ap-survey-body" onSubmit={event => { event.preventDefault(); go(step + 1); }}>
      <fieldset key={question.name}>
        <legend ref={heading} tabIndex={-1}>{question.label}</legend>
        <div className="ap-survey-options">{Object.entries(question.options).map(([value, label]) =>
          <label key={value}><input type="radio" name={question.name} value={value} required disabled={!ready}
            checked={answers[question.name] === value}
            onChange={() => setAnswers({ ...answers, [question.name]: value })}/><span>{label}</span></label>
        )}</div>
      </fieldset>
      <div className="ap-survey-actions">
        {step > 0 && <button type="button" className="ap-survey-back" onClick={() => go(step - 1)}>前の質問へ</button>}
        <button className="ap-button ap-gold" disabled={!ready}>{step === diagnosisQuestions.length - 1 ? 'おすすめの支援を見る' : '次の質問へ'}</button>
      </div>
    </form> : <div className="ap-survey-body ap-survey-result">
      <p className="ap-kicker">診断結果</p><h3 tabIndex={-1} ref={heading}>{result.plan.name}</h3>
      <p>{[result.plan.period, result.plan.price].filter(Boolean).join(' ')}{result.plan.fees && '（税別）'}</p>
      <p>{result.reason}</p><a className="ap-button ap-gold" href="#contact-form" data-ap-plan={result.plan.id} data-ap-diagnosis={JSON.stringify(answers)}>この内容で無料相談する</a>
      <button type="button" className="ap-survey-back" onClick={() => go(0)}>回答を見直す</button>
    </div>}
  </div>;
}

const initialImpact = Object.fromEntries(calculatorFields.map(({ key, initial }) => [key, String(initial)]));

const impactPresets = [
  { label: '1人で試す', values: { ...initialImpact, people: '1', minutes: '15' } },
  { label: '5人のチーム', values: initialImpact },
  { label: '10人の部署', values: { ...initialImpact, people: '10' } },
];

const adjustmentByField = { people: 1, minutes: 5, hourlyCost: 100, days: 1 };

export function PartnerCalculator() {
  const [input, setInput] = useState(initialImpact);
  const impact = estimateImpact(input);

  function adjust({ key, min, max, initial }, direction) {
    setInput(current => {
      const number = current[key] === '' ? initial : Math.round(Number(current[key]));
      const next = Math.max(min, Math.min(max, number + direction * adjustmentByField[key]));
      return { ...current, [key]: String(next) };
    });
  }

  return <div className="ap-tool-shell ap-calc">
    <div className="ap-tool-inputs">
      <fieldset className="ap-calc-presets">
        <legend>条件の例から始める</legend>
        <div>{impactPresets.map(({ label, values }) =>
          <button type="button" key={label}
            aria-pressed={calculatorFields.every(({ key }) => input[key] === values[key])}
            onClick={() => setInput(values)}>{label}</button>
        )}</div>
      </fieldset>
      <div className="ap-calc-fields">
        {calculatorFields.map(field => {
          const { key, label, unit, min, max, step } = field;
          const adjustment = formatNumber(adjustmentByField[key]) + unit;
          const value = Number(input[key]);
          const valid = input[key] !== '' && Number.isInteger(value) && value >= min && value <= max;
          const id = 'ap-calc-' + key;
          return <div className="ap-calc-field" key={key}>
            <label htmlFor={id}>{label}</label>
            <div className="ap-calc-adjuster">
              <button type="button" aria-label={label + 'を' + adjustment + '減らす'} disabled={valid && value === min}
                onClick={() => adjust(field, -1)}>−</button>
              <div className="ap-unit">
                <input id={id} type="number" inputMode="numeric" min={min} max={max} step={step} value={input[key]} aria-invalid={!valid}
                  aria-describedby={valid ? undefined : id + '-hint'}
                  onChange={event => setInput({ ...input, [key]: event.target.value })}
                  onPaste={event => {
                    const pasted = event.clipboardData.getData('text');
                    const normalized = pasted.trim().replace(/[０-９，]/g, char =>
                      String.fromCharCode(char.charCodeAt(0) - 0xfee0)
                    );
                    if ((pasted === normalized && !normalized.includes(',')) || !/^\d+$|^\d{1,3}(,\d{3})+$/.test(normalized)) return;
                    event.preventDefault();
                    setInput({ ...input, [key]: normalized.replaceAll(',', '') });
                  }}/>
                <span aria-hidden="true">{unit}</span>
              </div>
              <button type="button" aria-label={label + 'を' + adjustment + '増やす'} disabled={valid && value === max}
                onClick={() => adjust(field, 1)}>＋</button>
            </div>
            {!valid && <small id={id + '-hint'}>{formatNumber(min)}〜{formatNumber(max)}{unit}の整数を入力してください。</small>}
          </div>;
        })}
      </div>
      <p className="ap-calc-input-note">人件費の目安が分からない場合は、0円で時間だけ試算できます。</p>
      <a className="ap-calc-result-link" href="#ap-calc-result">試算結果へ <span aria-hidden="true">↓</span></a>
    </div>
    <div className="ap-tool-result" id="ap-calc-result" tabIndex={-1}>
      <h3 className="ap-kicker">削減できる作業時間の試算</h3>
      <div aria-live="polite" aria-atomic="true">
        {impact ? <p className="ap-big-number">{formatNumber(impact.monthlyHours)} <span>時間 / 月</span></p>
          : <p>入力欄の案内に沿って数値を確認すると、試算結果が表示されます。</p>}
      </div>
      {impact && <>
        <p className="ap-calc-formula">{formatNumber(Number(input.people))}人 × {formatNumber(Number(input.minutes))}分 / 日 × 月{formatNumber(Number(input.days))}日</p>
        <dl>
          <div><dt>年間の削減時間</dt><dd>{formatNumber(impact.annualHours)} 時間</dd></div>
          {Number(input.hourlyCost) > 0 && <>
            <div><dt>月間の人件費相当額</dt><dd>{formatNumber(impact.monthlyValue)} 円</dd></div>
            <div><dt>年間の人件費相当額</dt><dd>{formatNumber(impact.annualValue)} 円</dd></div>
          </>}
        </dl>
        {Number(input.hourlyCost) > 0 && <p className="ap-calc-result-note">人件費相当額は、削減時間をもとにした金額換算です。</p>}
      </>}
    </div>
  </div>;
}
