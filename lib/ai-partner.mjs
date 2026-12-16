const startFees = [20000];
const formatFees = fees => fees.map(fee => fee.toLocaleString('ja-JP')).join('〜') + '円';

export const plans = [
  {
    id: 'consult', name: 'AI CONSULT', purpose: '自社で何ができるか知りたい',
    price: '無料', period: '初回', scope: 'オンライン20〜30分',
    outcome: '見直しやすい業務と、次に試すことを整理します。',
    details: ['業務課題とAI利用状況の整理', 'AIを活用できる業務と、適した支援の提案'],
  },
  {
    id: 'start', name: 'AI START', purpose: 'まず1部署で使い始めたい',
    price: formatFees(startFees), fees: startFees, hours: [2], period: '単発', scope: '原則1部署・5名程度、AIツール1種類、総対応約2時間',
    outcome: '初期設定と業界別のAI活用動画の提供。自社業務で使えるプロンプト3種を用意します。',
    details: ['業務ヒアリング', 'AIツールの選定', '初期設定支援', '業界別のAI活用動画の提供', '業務に合わせたプロンプト3種類', 'AI利用上の注意事項', '今後の活用提案'],
  },
  {
    id: 'support', name: 'AI SUPPORT', purpose: '日々の使い方を相談したい',
    price: '個別相談', hours: [4], monthly: true, period: '月額', scope: '総対応 月約4時間',
    outcome: '月1回の定例とチャットで、現場の疑問やプロンプトを見直します。',
    details: ['専任AI担当者・チャット相談', '月1回の定例面談', '使い方の指導・業務用プロンプトの改善', '最新AI情報の共有・業務改善提案', 'AI活用状況の管理'],
  },
  {
    id: 'partner', name: 'AI PARTNER', purpose: '一つの業務を本格的に改善したい',
    price: '個別相談', hours: [36], period: '90日間', scope: '原則1部署・1業務、総対応約36時間',
    outcome: '1業務を対象に、小規模実装、手順書の整備、効果測定まで進めます。',
    details: ['1か月目｜業務分析・AI導入計画', '2か月目｜AI導入・小規模実装・社員教育', '3か月目｜定着支援・成果測定・マニュアル整備'],
  },
  {
    id: 'pro', name: 'AI PARTNER PRO', purpose: '外部のAI・DX部門を持ちたい',
    price: '個別相談', monthly: true, period: '月額', scope: '対象部門と支援範囲に応じてご提案',
    outcome: '部門をまたぐ改善の優先順位を決め、実行内容と成果を月次で共有します。',
    details: ['経営者へのAI戦略提案', '専任担当者による継続支援', '社員教育・業務分析', '業務改善・自動化', 'システム・AIエージェント導入支援', '月次成果報告'],
  },
  {
    id: 'development', name: 'DEVELOPMENT', purpose: '自社専用の仕組みをつくりたい',
    price: '個別相談', period: '', scope: '要件に合わせてご提案',
    outcome: '社内AI検索や業務システムなど、専用の仕組みを設計・開発します。',
    details: ['業務システム・Webアプリ', 'AIエージェント・業務自動化システム', '社内AI検索システム'],
  },
];

export const industryExamples = [
  {
    name: '営業会社',
    model: { task: '商談記録とCRM入力', unit: '商談', count: 60, before: 20, after: 8, reuse: '既存顧客へのフォロー', perAction: 30 },
    title: '商談の後処理を、次の提案につなげる。',
    caseStudy: {
      company: 'ソフトバンク',
      type: '導入事例',
      description: '商談解析ツール「amptalk analysis」を導入し、商談内容の記録を蓄積。Salesforceへの入力負担を軽くしました。',
      publisher: 'amptalk',
      date: '2026-03-26',
      url: 'https://amptalk.co.jp/news/zkU6gsh4',
    },
    before: '商談メモを整え、顧客管理に転記し、お礼メールを書く。',
    after: '承認済みの商談メモから要点と次のアクションを抽出し、顧客管理の登録案とお礼メールを下書き。',
    review: '営業担当者が約束事項と宛先を確認して送信。',
  },
  {
    name: '建設会社',
    model: { task: '現場日報の下書きと写真整理', unit: '日報', count: 40, before: 30, after: 15, reuse: '翌日の工程打ち合わせ', perAction: 30 },
    title: '現場の資料から、確認すべき点を見つける。',
    caseStudy: {
      company: '大林組',
      type: '業務検証',
      comparison: { label: '法令調査・要件整理（1人・週平均）', before: 4.3, after: 1.4 },
      description: '設計初期の法令調査と要件整理で、法令データと社内知見を参照する生成AIを検証。対象業務にかかる時間を67％短縮したと発表しました。',
      publisher: '大林組',
      date: '2026-08-19',
      url: 'https://www.obayashi.co.jp/news/detail/news20260819_1.html',
    },
    before: '現場ごとに、施工手順書や過去の記録を開いて確認項目を拾う。',
    after: '承認済みの社内資料から該当箇所を探し、出典付きの確認リストを下書きする。',
    review: '現場責任者が現場条件と資料の最新版を確認し、判断する。',
  },
  {
    name: '不動産会社',
    model: { task: '候補物件の比較資料づくり', unit: '提案', count: 30, before: 40, after: 20, reuse: '内見後の希望条件ヒアリング', perAction: 30 },
    title: '物件情報をまとめ、提案に時間を使う。',
    caseStudy: {
      company: "LIFULL HOME'S × リコー",
      type: '提供機能',
      description: '賃貸物件の360度パノラマ画像から、部屋の特徴を伝える紹介動画をAIで作る掲載機能を提供しています。',
      publisher: 'LIFULL',
      date: '2026-05-11',
      url: 'https://lifull.com/news/48572/',
    },
    before: '資料から賃料や設備を拾い、候補を比較して提案文を作る。',
    after: '利用が許可された物件資料から比較表を作り、希望条件に沿う点と確認事項を整理。',
    review: '担当者が空室、費用、募集条件の最新情報を確認。',
  },
  {
    name: '一般企業',
    model: { task: '社内問い合わせへの回答', unit: '問い合わせ', count: 100, before: 12, after: 6, reuse: '新人への操作説明', perAction: 30 },
    title: '社内の問い合わせを、根拠のある回答へ。',
    caseStudy: {
      company: 'パナソニック コネクト',
      type: '社内活用',
      description: '社内AI「ConnectAI」を議事録や提案書の作成に活用。文書・図面・仕様書などの社内資料と生成AIを連携。2025年度の全社の生成AI活用による削減効果を年間78.8万時間と公表しています。',
      publisher: 'パナソニック ニュースルーム',
      date: '2026-07-29',
      url: 'https://news.panasonic.com/jp/press/jn260729-1',
    },
    before: '経費や手続きの質問が来るたび、規程や過去の回答を探す。',
    after: '閲覧権限のある社内資料を検索し、出典付きの回答案を作る。',
    review: '担当者が根拠と規程の更新日を確認。',
  },
];

export const diagnosisQuestions = [
  { name: 'stage', label: '現在のAI活用状況', options: { new: 'ほとんど使っていない', trial: '一部の社員が使っている', active: '業務で使っている' } },
  { name: 'goal', label: '優先したい課題', options: { unsure: '課題や使い道を整理したい', start: 'ツール選定・活用動画', support: '継続的な使い方の相談', partner: '一つの業務を改善', pro: '複数部門のAI活用を推進', development: '自社専用の仕組みを開発' } },
  { name: 'budget', label: '費用についてのご希望', options: { unknown: 'まずは無料で相談したい', start: '単発2万円（税別）で始めたい', custom: '支援内容に合わせて費用を相談したい' } },
];

const reasons = {
  consult: '無料相談で、優先する業務・進め方・必要な予算を一緒に整理できます。',
  start: '一つの部署で、ツール選び・初期設定と、業界別のAI活用動画で使い方を学べます。',
  support: '専任担当者と相談しながら、日々の活用やプロンプトの見直しを継続できます。',
  partner: '一つの業務に範囲を絞り、90日で導入・教育・成果測定まで進められます。',
  pro: '複数部門の方針や優先順位を管理し、経営と現場の両方を継続して支援します。',
  development: '必要な機能と連携先を整理し、専用システムの範囲と費用をご提案します。',
};

export function recommendPlan({ stage, goal, budget }) {
  let id = 'consult';
  if (goal === 'start' && ['start', 'custom'].includes(budget)) id = 'start';
  if (goal === 'support' && budget === 'custom') id = stage === 'new' ? 'start' : 'support';
  if (['partner', 'pro', 'development'].includes(goal) && budget === 'custom') id = goal;
  return { plan: plans.find(plan => plan.id === id), reason: reasons[id] };
}

export const calculatorFields = [
  { key: 'people', label: 'AIを使う従業員数', unit: '人', min: 1, max: 10000, step: 1, initial: 5 },
  { key: 'minutes', label: '1人あたりの削減作業時間 / 日', unit: '分', min: 0, max: 1440, step: 1, initial: 30 },
  { key: 'hourlyCost', label: '1時間あたりの人件費相当額', unit: '円', min: 0, max: 100000, step: 1, initial: 2500 },
  { key: 'days', label: '月間営業日数', unit: '日', min: 1, max: 31, step: 1, initial: 20 },
];

export function estimateImpact(input) {
  const values = calculatorFields.map(({ key, min, max }) => {
    const value = Number(input[key]);
    return String(input[key] ?? '').trim() !== '' && Number.isInteger(value) && value >= min && value <= max ? value : null;
  });
  if (values.includes(null)) return null;
  const [people, minutes, hourlyCost, days] = values;
  const monthlyMinutes = people * minutes * days;
  return {
    monthlyHours: monthlyMinutes / 60,
    annualHours: monthlyMinutes * 12 / 60,
    monthlyValue: Math.round(monthlyMinutes * hourlyCost / 60),
    annualValue: Math.round(monthlyMinutes * hourlyCost * 12 / 60),
  };
}

const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];

export function readAttribution(searchParams) {
  return Object.fromEntries(attributionKeys.flatMap(key => {
    const value = searchParams.get(key)?.replace(/[\r\n\t]/g, ' ').trim().slice(0, 120);
    return value ? [[key, value]] : [];
  }));
}
