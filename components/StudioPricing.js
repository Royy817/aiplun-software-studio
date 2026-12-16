const estimates = [
 ['web','Web制作','構成やページ数、予約機能などに応じてご提案。制作期間は1〜4週間程度。'],
 ['system','業務システム開発','顧客管理やLINE連携など、対象業務と連携するサービスを確認します。'],
 ['mvp','アプリ・MVP開発','新規サービスで最初に検証したいことを伺い、必要な機能を絞ります。']
];

export default function StudioPricing(){
 return <section id="pricing" className="wrap studio-rates" aria-labelledby="rates-title">
  <div className="rates-intro">
   <p className="folio-label">04 料金</p>
   <h2 id="rates-title">AI導入・開発の<br/>費用の目安</h2>
   <p>必要な作業と費用を、着手前に<br/>わかりやすくお伝えします。</p>
   <a href="/plans">料金と対応範囲の一覧 ↗</a>
  </div>
  <div>
   <div className="rates-pair" data-reveal="pop">
    <a href="/services/ai-automation#ai-start">
     <h3>AI START <span>↗</span></h3>
     <div><strong>2</strong>万円 <small>単発・税別</small></div>
     <p>AIツール選び・初期設定と業界別の活用動画</p>
    </a>
    <a href="/plans#light">
     <h3>ライト制作 <span>↗</span></h3>
     <div><strong>3</strong>万円〜</div>
     <p>内容を絞ったシンプルなWebサイト・LP</p>
    </a>
   </div>
   {estimates.map(([id,title,description])=>
    <a key={id} href={'/plans#'+id} className="rate-row">
     <h3>{title}</h3><b>個別見積もり ↗</b>
     <p>{description}</p>
    </a>)}
   <div className="rates-detail">
    <p>システム・アプリの開発期間はヒアリング後にご案内します。画面数や機能、外部連携、デザイン、公開後の運用・保守により費用が変わります。</p>
    <a href="/plans#scope-examples">開発規模ごとの具体例を見る →</a>
   </div>
  </div>
 </section>
}
