'use client';
import {useState} from 'react';
import './work-choices.css';

const ai = 'AI業務効率化・自動化について';
const system = '業務システム開発について';
const choices = [
  {work:'転記・集計', topic:ai, page:'ai-automation', link:'AI導入支援',
   before:'届いた注文書を見ながら、商品名や数量をExcelに手入力。',
   after:'AIが注文書から項目を読み取り、一覧を作成。担当者は原本と照らし合わせて、修正と確定に集中できます。'},
  {work:'問い合わせ対応', topic:ai, page:'ai-automation', link:'AI導入支援',
   before:'同じ質問でも、毎回マニュアルを探して回答を作成。',
   after:'社内資料をもとにAIが返信案と参照箇所を提示。担当者は内容を確認し、お客さまに合わせた一言を添えて送れます。'},
  {work:'情報共有', topic:system, page:'business-systems', link:'業務システム開発',
   before:'案件の進み具合を知るために、メールやチャットを検索。',
   after:'案件ごとに担当者・期限・対応履歴を一画面に集約。担当者が休みの日も、次の対応が分かります。'},
  {work:'予約・顧客管理', topic:system, page:'business-systems', link:'業務システム開発',
   before:'電話で予約を受けるたびに、予約表と顧客台帳の両方を更新。',
   after:'予約を登録すると顧客の履歴にも反映。次回の電話では、空き枠と前回のご要望を一緒に確認できます。'},
  {work:'ホームページ', topic:'Web制作について', page:'web-production', link:'Web制作',
   before:'料金や対応地域が分かりにくく、同じ確認の電話が何度も入る。',
   after:'サービスごとに料金例と対応地域をまとめ、相談ボタンを配置。お客さまは条件を確認してから依頼できます。'},
  {work:'アプリ開発', topic:'アプリ・MVP開発について', page:'app-development', link:'アプリ開発',
   before:'新サービスの案はあるけれど、どの機能が必要か判断できない。',
   after:'予約サービスなら、まず空き枠の検索と予約だけを試作。利用者が迷った箇所を見ながら、次に作る機能を決められます。'},
];

export default function WorkChoices() {
  const [selected,select] = useState(0);
  const {work,topic,page,link,before,after} = choices[selected];
  function consult() {
    window.dispatchEvent(new CustomEvent('aiplun:work-consultation',{detail:{work,topic}}));
    const form=document.getElementById('contact-form');
    if (!form) return;
    history.replaceState(history.state,'','#contact-form');
    form.focus({preventScroll:true});
    const instant=matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('studio-motion-paused');
    form.scrollIntoView({behavior:instant?'instant':'smooth'});
  }
  return <>
    <div className="work-choice-grid" role="group" aria-label="改善例を選択">
      {choices.map((item,index)=>
        <button type="button" key={item.work} aria-pressed={index===selected} aria-controls="work-example"
          onClick={()=>select(index)}>{item.work}<span aria-hidden="true">{index===selected?'✓':'↓'}</span></button>
      )}
    </div>
    <div className="work-example" id="work-example">
      <div aria-live="polite" aria-atomic="true">
        <div key={work} className="work-story">
          <h3>{work}の改善例</h3>
          <dl>
            <div><dt>現状</dt><dd>{before}</dd></div>
            <div><dt>改善後</dt><dd>{after}</dd></div>
          </dl>
        </div>
      </div>
      <div className="work-next">
        <button type="button" onClick={consult}>この業務を無料で相談する ↓</button>
        <a href={'/services/'+page}>{link}の詳細 ↗</a>
      </div>
    </div>
  </>;
}
