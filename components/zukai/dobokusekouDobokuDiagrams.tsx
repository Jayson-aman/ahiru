import React from 'react';
import { View } from 'react-native';
import { C } from './ZukaiSvg';
import { ComparePanel, ThreeWayCompare, FlowSteps, SpecTable } from './GasSvg';
import { LayerVibratorDiagram } from './ConcreteSekouSvg';
import { RestraintCrackDiagram, PrestressIntroDiagram } from './ConcreteKakushuSvg';
import { VolumeStack } from './ConcreteHaigoSvg';
import {
  CarbonationCrossSection, ChlorideProfileChart, ASRMechanism, FreezeThawPore, NDTSetup,
} from './ConcreteShindanSvg';
import { StrengthJudgment, ValueBar } from './ConcreteSeizoSvg';
import { GradingFM } from './ConcreteZairyoSvg';
import { RebarCoverDiagram, FormworkSupportSection, FormworkPressureSection } from './Nikkyu1SekouSvg';
import {
  InfoTable, KeyPoints, SlopeCrossSection, PileFoundationDiagram,
} from './KikaisekouDobokuSvg';
import {
  PenetrationTestDiagram, LoadSettlementCurveDiagram, CompactionCurveDiagram,
  SoftGroundTreatmentSection, GroundwaterLoweringDiagram, ExcavationBottomFailureDiagram,
  ExcavationWallSection, VolumeChangeDiagram, BoredPileConstructionDiagram, DirectFoundationDiagram,
} from './DobokusekouDobokuSvg';

/** 同じ図解を複数の問題IDに割り当てる場合に使うヘルパー。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

/**
 * 1級土木施工管理技士「土木一般」(ds-doboku-87〜178, 92問) のクイズ画面用SVG図解。
 * diagramRegistry.tsx 側で dobokusekouDobokuDiagrams をスプレッドして REGISTRY に統合する。
 */
export const dobokusekouDobokuDiagrams: Record<string, () => React.ReactNode> = {
  // 87 標準貫入試験
  'ds-doboku-87': () => (
    <PenetrationTestDiagram
      variant="spt"
      title="標準貫入試験（SPT）"
      note="N値が大きいほど地盤は締まっている（良好）"
    />
  ),

  // 88 平板載荷試験
  'ds-doboku-88': () => (
    <View>
      <LoadSettlementCurveDiagram mode="plate" title="平板載荷試験" />
      <InfoTable
        title="平板載荷試験の要点"
        header={['項目', '内容', '留意点']}
        rows={[
          ['載荷板', '直径30cmの剛な円形板', '段階的に荷重を加える'],
          ['評価範囲', '載荷板直径の1.5〜2倍程度の深さ', '広範囲・深部は代表しない'],
          ['礫の影響', '大きな礫の混入で結果が乱れる', '試験地盤の均質性を確認'],
        ]}
        insight="K値（地盤反力係数）等を求める原位置試験"
        warn="礫の混入は結果に影響しないという記述は誤り"
      />
    </View>
  ),

  // 89 CBR試験
  'ds-doboku-89': () => (
    <InfoTable
      title="CBR試験の使い分け"
      header={['区分', '試料', '用途']}
      rows={[
        ['設計CBR', '現地の路床土', 'アスファルト舗装厚の決定'],
        ['修正CBR', '最大乾燥密度に締固めた供試体', '路盤材料の品質規定'],
        ['CBR値', '貫入量2.5mmの荷重強さを採用', '5.0mm値が上回る時のみ再試験'],
      ]}
      insight="設計CBRは路床、修正CBRは路盤材料に用いる"
      warn="乱さない試料のまま修正CBRを求める、は誤り"
    />
  ),

  // 90 締固め試験（突固めによる土の締固め試験）
  'ds-doboku-90': () => (
    <CompactionCurveDiagram
      title="締固め試験（突固め試験）"
      note="エネルギー増で最大乾燥密度↑・最適含水比↓"
    />
  ),

  // 91 土の含水比試験
  'ds-doboku-91': () => (
    <KeyPoints
      title="土の含水比試験"
      points={[
        { icon: 'formula', text: '含水比 w＝(水の質量／土粒子の乾燥質量)×100%' },
        { icon: 'ok', text: '110±5℃程度で炉乾燥し、前後の質量差から求める' },
        { icon: 'ng', text: '湿潤質量を乾燥質量で除す、は誤り（分子が違う）' },
        { icon: 'note', text: '天候・排水条件で変化する動的な指標' },
        { icon: 'next', text: '粘性土は砂質土より含水比が高く管理が重要' },
      ]}
    />
  ),

  // 92 現場透水試験
  'ds-doboku-92': () => (
    <InfoTable
      title="現場透水試験の活用"
      header={['項目', '内容', '留意点']}
      rows={[
        ['透水係数', '粘性土は小さく、砂質土は大きい', '浸透流の速さを表す指標'],
        ['活用例', '湧水量予測・地下水低下工法の設計', '堤防の浸透対策検討にも利用'],
        ['試験結果', '試験孔近傍の局所条件の影響を受ける', '地盤全体を代表するとは限らない'],
      ]}
      insight="原位置での透水係数を求める試験"
      warn="局所条件の影響を受けない、は誤り"
    />
  ),

  // 93 盛土の敷均し厚さ
  'ds-doboku-93': () => (
    <InfoTable
      title="盛土の敷均し厚さ"
      header={['項目', '目安', '考え方']}
      rows={[
        ['路体', '締固め後20〜30cm程度', '締固め機械の能力に応じ設定'],
        ['路床', '締固め後20cm程度', '細粒分が多いほど薄くする'],
        ['目的', '均一な締固め品質の確保', '運搬効率は主目的ではない'],
      ]}
      insight="機械能力・土質条件に応じて厚さを設定"
      warn="常に一律50cmとする、は誤り"
    />
  ),

  // 94 トラフィカビリティ
  'ds-doboku-94': () => (
    <ValueBar
      unit="kN/m²（コーン指数qc）"
      band={{ lower: 300, upper: 1200, label: '走行に必要なコーン指数の目安' }}
      markers={[
        { value: 300, label: '湿地ブルドーザ', color: C.green },
        { value: 1200, label: 'ダンプトラック', color: C.red },
      ]}
      note="接地圧が大きい機械ほど必要なコーン指数は大きい"
      title="トラフィカビリティ（コーン指数の目安）"
    />
  ),

  // 95 サンドマット工法
  'ds-doboku-95': () => (
    <SoftGroundTreatmentSection
      variant="sandMat"
      title="サンドマット工法"
      note="①トラフィカビリティ確保 ②水平排水層の形成"
    />
  ),

  // 96 プレローディング工法
  'ds-doboku-96': () => (
    <SoftGroundTreatmentSection
      variant="preloading"
      title="プレローディング工法"
      note="軟弱層が厚い・工期が短いほど適用しにくい"
    />
  ),

  // 97 バーチカルドレーン工法（サンドドレーン工法）
  'ds-doboku-97': () => (
    <SoftGroundTreatmentSection
      variant="verticalDrain"
      title="バーチカルドレーン工法"
      note="砂柱の間隔を狭くするほど圧密促進効果は大きい"
    />
  ),

  // 98 盛土の締固め管理方式
  'ds-doboku-98': () => (
    <InfoTable
      title="締固め管理方式の使い分け"
      header={['方式', '規定する内容', '適する条件']}
      rows={[
        ['品質規定方式', '締固め度など仕上がり品質', '土質が変化しやすい現場'],
        ['工法規定方式', '機種・敷均し厚・締固め回数', '土質が均一で実績ある材料'],
        ['締固め度', '現場乾燥密度／室内最大乾燥密度', '×100%で表す'],
      ]}
      insight="土質が変化しやすい現場は品質規定方式が適する"
      warn="工法規定方式の方が広く採用される、は逆"
    />
  ),

  // 99 RI計器による盛土の密度管理
  'ds-doboku-99': () => (
    <ComparePanel
      title="RI計器と砂置換法の比較"
      left={{ head: 'RI計器', items: ['非破壊・短時間', 'ガンマ線で密度', '中性子線で含水比', '放射線の法令規制あり'] }}
      right={{ head: '砂置換法', items: ['掘出しを伴う直接法', '測定に時間がかかる', '定期的な対比・校正に使用', '広範囲管理には不向き'] }}
      note="⚠ RI計器は定期的に直接法と対比・校正するのが望ましい"
    />
  ),

  // 100 盛土材料として望ましい条件
  'ds-doboku-100': () => (
    <KeyPoints
      title="盛土材料として望ましい条件"
      points={[
        { icon: 'ok', text: '締固めが容易でせん断強度が高く、圧縮性が小さい' },
        { icon: 'ok', text: '雨水浸食に強く、吸水による膨潤性が低い' },
        { icon: 'ok', text: '施工機械のトラフィカビリティを確保できる強度' },
        { icon: 'ng', text: '有機物や高含水比の粘性土を多く含む、は不適' },
      ]}
    />
  ),

  // 101 のり面保護工（植生工）
  'ds-doboku-101': () => (
    <SlopeCrossSection
      title="のり面保護工（植生工）"
      callouts={[
        { label: '種子散布工（緩勾配）', x: 184, y: 65, color: C.blue },
        { label: '客土吹付工（急勾配・やや厳しい条件）', x: 213, y: 97, color: C.green },
        { label: '張芝工（緑化が早い）', x: 150, y: 50, color: C.orange },
      ]}
      note="植生工は浸食防止・景観保全が主目的。崩壊のおそれが高い法面は構造物工で補う"
    />
  ),

  // 102 のり面保護工（構造物工）
  'ds-doboku-102': () => (
    <SlopeCrossSection
      title="のり面保護工（構造物工）"
      callouts={[
        { label: 'コンクリート法枠工', x: 150, y: 50, color: C.blue },
        { label: 'モルタル・コンクリート吹付工', x: 213, y: 97, color: C.green },
        { label: 'グラウンドアンカー工', x: 245, y: 133, color: C.red },
      ]}
      note="構造物工は植生工より施工費用が高く、景観・環境への影響が大きい傾向"
    />
  ),

  // 103 法面排水工
  'ds-doboku-103': () => (
    <SlopeCrossSection
      mode="cut"
      title="法面排水工の配置"
      callouts={[
        { label: '法肩排水溝（上方からの表面水を遮断）', x: 213, y: 55, color: C.blue },
        { label: '小段排水溝（のり面の水を集水）', x: 240, y: 95, color: C.green },
        { label: '縦排水路（上下方向に導水）', x: 280, y: 120, color: C.orange },
        { label: '地下排水工（地下水位を低下）', x: 150, y: 148, color: C.red },
      ]}
      note="地下排水工は表面水ではなく地下水の排除が目的"
    />
  ),

  // 104 土留め工（親杭横矢板工法）
  'ds-doboku-104': () => (
    <ExcavationWallSection
      variant="soldierPile"
      title="親杭横矢板工法"
      note="硬質地盤・礫質土にも適用しやすいが遮水性は低い"
    />
  ),

  // 105 土留め工（鋼矢板工法）
  'ds-doboku-105': () => (
    <ExcavationWallSection
      variant="sheetPile"
      title="鋼矢板工法"
      note="引抜き跡には沈下防止のため砂等を充填することがある"
    />
  ),

  // 106 切梁・腹起し
  'ds-doboku-106': () => (
    <ExcavationWallSection
      variant="strut"
      title="切梁・腹起し"
      note="あらかじめ最下段まで一括設置するのは誤り"
    />
  ),

  // 107 ヒービング
  'ds-doboku-107': () => (
    <ExcavationBottomFailureDiagram
      variant="heaving"
      title="ヒービング"
      note="対策：根入れ長の確保・背面荷重の軽減・地盤改良"
    />
  ),

  // 108 ボイリング
  'ds-doboku-108': () => (
    <ExcavationBottomFailureDiagram
      variant="boiling"
      title="ボイリング"
      note="難透水性の粘性土層では発生しにくい（ヒービングに注意）"
    />
  ),

  // 109 盤ぶくれ
  'ds-doboku-109': () => (
    <ExcavationBottomFailureDiagram
      variant="upheaval"
      title="盤ぶくれ"
      note="砂質土のみで発生、は誤り（難透水性層で発生）"
    />
  ),

  // 110 掘削工事における法面勾配
  'ds-doboku-110': () => (
    <InfoTable
      title="掘削のり面勾配の考え方"
      header={['項目', '内容', '留意点']}
      rows={[
        ['決定要素', '土質・地下水位・掘削深さ・周辺環境', '総合的に検討して設定'],
        ['砂質土', '安息角が小さい', '粘性土よりも緩やかな勾配が必要'],
        ['安衛則の基準', '満たせば常に土留め不要とは限らない', '湧水・地盤の不均一性を踏まえ検討'],
      ]}
      insight="地下水位が高い地盤では水位低下工法の併用を検討"
      warn="基準を満たせば土留め工は一切不要、は誤り"
    />
  ),

  // 111 ウェルポイント工法
  'ds-doboku-111': () => (
    <GroundwaterLoweringDiagram
      variant="wellpoint"
      title="ウェルポイント工法"
      note="透水性の高い砂質土地盤に適用"
    />
  ),

  // 112 ディープウェル工法
  'ds-doboku-112': () => (
    <GroundwaterLoweringDiagram
      variant="deepwell"
      title="ディープウェル工法"
      note="周辺井戸水位・地盤沈下の事前調査が必要"
    />
  ),

  // 113 サンドコンパクションパイル工法
  'ds-doboku-113': () => (
    <SoftGroundTreatmentSection
      variant="scp"
      title="サンドコンパクションパイル工法"
      note="砂質・粘性土のいずれにも適用可能"
    />
  ),

  // 114 深層混合処理工法
  'ds-doboku-114': () => (
    <SoftGroundTreatmentSection
      variant="deepMixing"
      title="深層混合処理工法"
      note="固化材の添加量・攪拌の均一性による品質管理が重要"
    />
  ),

  // 115 表層混合処理工法
  'ds-doboku-115': () => (
    <SoftGroundTreatmentSection
      variant="surfaceMixing"
      title="表層混合処理工法"
      note="セメント系・石灰系いずれの固化材も使用できる"
    />
  ),

  // 116 押え盛土工法
  'ds-doboku-116': () => (
    <SoftGroundTreatmentSection
      variant="counterweight"
      title="押え盛土工法"
      note="広い用地が必要。一定の圧密促進効果も期待できる"
    />
  ),

  // 117 スウェーデン式サウンディング試験
  'ds-doboku-117': () => (
    <PenetrationTestDiagram
      variant="sws"
      title="スウェーデン式サウンディング試験"
      note="戸建住宅等の小規模建築物の地盤調査に多用"
    />
  ),

  // 118 土の粒度試験
  'ds-doboku-118': () => (
    <GradingFM
      title="土の粒度試験と均等係数"
      rows={[
        { size: '0.075mm', residual: 8, cumulative: 8 },
        { size: '0.25mm', residual: 14, cumulative: 22 },
        { size: '0.85mm', residual: 20, cumulative: 42 },
        { size: '2mm', residual: 18, cumulative: 60 },
        { size: '4.75mm', residual: 22, cumulative: 82 },
        { size: '19mm', residual: 18, cumulative: 100 },
      ]}
      fm={3.14}
      note="均等係数Uc＝D60／D10（大きいほど粒度分布が広い＝不均一）"
    />
  ),

  // 119 一軸圧縮試験・三軸圧縮試験
  'ds-doboku-119': () => (
    <InfoTable
      title="一軸圧縮試験・三軸圧縮試験"
      header={['試験', '側圧', '適用']}
      rows={[
        ['一軸圧縮試験', '側圧ゼロで簡便', '飽和粘性土の不撹乱試料'],
        ['三軸圧縮試験(UU)', '非圧密非排水', '施工直後の急速な安定検討'],
        ['三軸圧縮試験(CD)', '圧密排水', '長期的な安定検討'],
      ]}
      insight="三軸圧縮試験は砂質土・粘性土いずれにも適用可能"
      warn="一軸圧縮試験も側圧を作用させる、は誤り"
    />
  ),

  // 120 地盤の液状化対策工法
  'ds-doboku-120': () => (
    <SoftGroundTreatmentSection
      variant="scp"
      title="地盤の液状化対策工法（締固め系）"
      note="液状化は細粒分の少ない飽和砂質土で生じやすい"
    />
  ),

  // 121 岩の掘削（発破掘削）
  'ds-doboku-121': () => (
    <InfoTable
      title="発破掘削の留意点"
      header={['項目', '内容', '留意点']}
      rows={[
        ['法規制', '火薬類取締法に基づく規制', '取扱保安責任者の選任等'],
        ['周辺影響', '騒音・振動・飛石が大きい', '市街地では制約が多い'],
        ['発破後', '有害ガスの滞留に注意', '換気・安全確認後に立入り'],
      ]}
      insight="装薬量は岩質・周辺条件に応じて個別に設計"
      warn="市街地に最も適した工法、は誤り"
    />
  ),

  // 122 建設機械の選定（ブルドーザ・スクレーパ）
  'ds-doboku-122': () => (
    <ValueBar
      unit="m（運搬距離）"
      band={{ lower: 60, upper: 100, label: 'ブルドーザが適する距離' }}
      markers={[
        { value: 100, label: 'ブルドーザの限界', color: C.red },
        { value: 300, label: 'スクレーパ（中〜長距離）', color: C.blue },
      ]}
      note="距離が長くなるほどダンプトラック等が経済的"
      title="建設機械の選定（運搬距離の目安）"
    />
  ),

  // 123 土量の変化率（L値・C値）
  'ds-doboku-123': () => (
    <VolumeChangeDiagram L={1.2} Cc={0.9} title="土量の変化率（L値・C値）" />
  ),

  // 124 情報化施工における締固め管理（TS・GNSS）
  'ds-doboku-124': () => (
    <FlowSteps
      title="TS・GNSSを用いた締固め管理システム"
      steps={[
        { label: '走行軌跡を計測', sub: 'GNSS等で位置を記録' },
        { label: '締固め回数を記録', sub: '面的にリアルタイム' },
        { label: '未転圧箇所を可視化', sub: '品質の均一化' },
        { label: '必要に応じ密度測定', sub: '回数管理＝工法管理' },
      ]}
      note="⚠ 回数管理は密度を直接測定するものではない"
    />
  ),

  // 125 ICT土工（マシンコントロール・マシンガイダンス）
  'ds-doboku-125': () => (
    <ComparePanel
      title="マシンコントロールとマシンガイダンス"
      left={{ head: 'マシンコントロール(MC)', items: ['3次元データで機械を自動制御', 'ブレード等の位置を自動調整', 'オペレーターの操作を支援'] }}
      right={{ head: 'マシンガイダンス(MG)', items: ['設計データとの差を提示', '操作自体はオペレーターが行う', '全自動ではない'] }}
      note="⚠ ICT土工は起工測量・3次元設計データ作成が前提"
    />
  ),

  // 126 盛土のり面の小段
  'ds-doboku-126': () => (
    <SlopeCrossSection
      title="盛土のり面の小段"
      callouts={[
        { label: '小段（点検・補修の作業スペース）', x: 184, y: 65, color: C.blue },
        { label: '小段排水溝→縦排水路へ', x: 240, y: 110, color: C.green },
      ]}
      note="幅・設置間隔は盛土高さ・勾配・土質で個別に設計"
    />
  ),

  // 127 盛土の安定計算（円弧すべり法）
  'ds-doboku-127': () => (
    <SlopeCrossSection
      slipCircle
      title="円弧すべり法"
      note="安全率＝抵抗力／滑動力。1.0未満は不安定"
    />
  ),

  // 128 高含水比の粘性土に対する安定処理
  'ds-doboku-128': () => (
    <ComparePanel
      title="高含水比粘性土の安定処理"
      left={{ head: 'セメント系固化材', items: ['幅広い土質に対応', '長期強度の発現', '添加量は配合試験で決定'] }}
      right={{ head: '石灰系固化材', items: ['水分を吸収・反応', '短期間で含水比低下', 'ハンドリング性を改善'] }}
      note="⚠ 添加量は土質・必要効果に応じ事前配合試験で決定"
    />
  ),

  // 129 土工事の施工計画における留意事項
  'ds-doboku-129': () => (
    <KeyPoints
      title="土工事の施工計画の留意事項"
      points={[
        { icon: 'ok', text: '事前の地質・土質調査結果を踏まえて計画する' },
        { icon: 'ng', text: '気象条件（降雨・積雪）を考慮しない、は誤り' },
        { icon: 'ng', text: '機械の作業能力を補正しない、は誤り' },
        { icon: 'next', text: '仮設計画は本体工事と整合させて検討する' },
      ]}
    />
  ),

  // 130 切土の施工
  'ds-doboku-130': () => (
    <SlopeCrossSection
      mode="cut"
      title="切土の施工"
      callouts={[
        { label: '湧水状況の確認・排水対策', x: 240, y: 90, color: C.blue },
        { label: '想定外地質なら設計見直し', x: 200, y: 60, color: C.orange },
      ]}
      note="施工後も風化・浸食による変状があり点検・維持管理が必要"
    />
  ),

  // 131 盛土の品質管理項目
  'ds-doboku-131': () => (
    <InfoTable
      title="盛土の品質管理項目"
      header={['項目', '方法', '確認内容']}
      rows={[
        ['締固め度', '現場密度試験', '最大乾燥密度との比'],
        ['含水比', '含水比試験', '施工含水比の適否'],
        ['支持力・均一性', 'プルーフローリング', 'たわみ観察で軟弱箇所確認'],
      ]}
      insight="プルーフローリングは支持力・均一性の確認に用いる"
      warn="外観検査のみで数値管理は行わない、は誤り"
    />
  ),

  // 132 建設機械の走行と地盤支持力の関係
  'ds-doboku-132': () => (
    <ComparePanel
      title="接地圧とトラフィカビリティ"
      left={{ head: '履帯式（クローラ）', items: ['接地面積が広い', '接地圧が小さい', '軟弱地盤への適応性が高い'] }}
      right={{ head: 'タイヤ式（ホイール）', items: ['接地面積が小さい', '接地圧が大きい', '軟弱地盤では沈下しやすい'] }}
      note="⚠ 接地圧が支持力を上回ると沈下・スリップが生じる"
    />
  ),

  // 133 コンクリートに用いるセメントの種類
  'ds-doboku-133': () => (
    <SpecTable
      title="コンクリート用セメントの種類"
      head={['種類', '特徴']}
      rows={[
        { k: '普通ポルトランドセメント', v: '最も汎用的で一般工事に広く使用', color: C.blue },
        { k: '早強ポルトランドセメント', v: '初期強度の発現が早い（寒中等）', color: C.red },
        { k: '中庸熱ポルトランドセメント', v: '水和熱が低くマスコンに適する', color: C.green },
        { k: '高炉セメント', v: '長期強度・化学抵抗性に優れる', color: C.orange },
      ]}
      note="用途・目的に応じて使い分ける"
    />
  ),

  // 134 コンクリート用骨材
  'ds-doboku-134': () => (
    <GradingFM
      title="コンクリート用骨材の粗粒率（FM）"
      rows={[
        { size: '0.15mm', residual: 2, cumulative: 2 },
        { size: '0.3mm', residual: 8, cumulative: 10 },
        { size: '0.6mm', residual: 15, cumulative: 25 },
        { size: '1.2mm', residual: 20, cumulative: 45 },
        { size: '2.5mm', residual: 20, cumulative: 65 },
        { size: '5mm', residual: 20, cumulative: 85 },
        { size: '10mm', residual: 15, cumulative: 100 },
      ]}
      fm={3.27}
      note="FMが大きいほど粒度が粗い（値が小さいほど細かい）"
    />
  ),

  // 135 コンクリートに用いる混和材料
  'ds-doboku-135': () => (
    <ComparePanel
      title="混和材と混和剤の区分"
      left={{ head: '混和材（量が多い）', items: ['フライアッシュ', '高炉スラグ微粉末', '配合計算の容積に算入'] }}
      right={{ head: '混和剤（量が少ない）', items: ['AE剤・減水剤', '促進剤・遅延剤', '容積に算入しない'] }}
      note="⚠ フライアッシュはワーカビリティー改善・水和熱低減に効果"
    />
  ),

  // 136 コンクリートの空気量
  'ds-doboku-136': () => (
    <ValueBar
      unit="%（空気量）"
      band={{ lower: 4, upper: 7, label: '普通コンクリートの目標範囲' }}
      markers={[{ value: 4.5, label: '標準値', color: C.blue }]}
      note="空気量1%増で圧縮強度は4〜6%程度低下する傾向"
      title="コンクリートの空気量"
    />
  ),

  // 137 コンクリートの運搬・打込み（コールドジョイント）
  'ds-doboku-137': () => (
    <ValueBar
      unit="分（打重ね時間間隔の目安）"
      band={{ lower: 0, upper: 120, label: '外気温25℃超の許容範囲' }}
      thresholds={[
        { value: 120, label: '外気温25℃超', color: C.red },
        { value: 150, label: '外気温25℃以下', color: C.orange },
      ]}
      note="時間間隔を長くとる・横流しはコールドジョイントの原因"
      title="コールドジョイント防止（打重ね時間間隔）"
    />
  ),

  // 138 コンクリートの締固め（バイブレータ）
  'ds-doboku-138': () => (
    <LayerVibratorDiagram title="コンクリートの締固め（棒状バイブレータ）" note="引き抜きは穴が残らないようゆっくりと行う" />
  ),

  // 139 コンクリートの養生
  'ds-doboku-139': () => (
    <InfoTable
      title="コンクリートの養生"
      header={['項目', '内容', '留意点']}
      rows={[
        ['目的', '水和反応の促進・ひび割れ抑制', '湿潤状態と温度を保持'],
        ['養生期間', 'セメント種類で異なる', '早強＜普通＜混合セメント'],
        ['寒中コンクリート', '初期凍害防止が最優先', '保温・給熱養生で温度を保つ'],
      ]}
      insight="早強ポルトランドセメントは養生期間が短くてよい"
      warn="養生期間は一律に定められている、は誤り"
    />
  ),

  // 140 コンクリートの継目（打継目・伸縮目地）
  'ds-doboku-140': () => (
    <InfoTable
      title="コンクリートの継目"
      header={['継目', '設ける位置・処理', '役割']}
      rows={[
        ['打継目', 'せん断力が小さく圧縮方向に直角', '新旧一体化の弱点を管理'],
        ['打継面処理', 'レイタンス・脆弱層を除去', '健全な面を露出させる'],
        ['伸縮目地', '構造物を構造的に分離', '温度変化による伸縮を吸収'],
      ]}
      insight="打継目は強度・耐久性・水密性に影響する重要箇所"
      warn="位置や処理方法への配慮は不要、は誤り"
    />
  ),

  // 141 鉄筋工事（かぶり・継手）
  'ds-doboku-141': () => (
    <RebarCoverDiagram
      title="鉄筋のかぶり厚さ"
      coverLabel="鉄筋の防錆・耐火性・付着強度の確保に必要"
      note="かぶりが小さいほど劣化因子が到達しやすく腐食リスクが増す"
    />
  ),

  // 142 型枠支保工
  'ds-doboku-142': () => (
    <FormworkSupportSection
      title="型枠支保工"
      note="脱型時期は部材・強度発現・セメント種類等で個別に判断"
    />
  ),

  // 143 既製杭工法（打込み杭工法）
  'ds-doboku-143': () => (
    <PileFoundationDiagram
      mode="friction"
      title="既製杭工法（打込み杭工法）"
      note="施工速度は速いが騒音・振動が大きく、鉛直精度管理が必須"
    />
  ),

  // 144 オールケーシング工法
  'ds-doboku-144': () => (
    <BoredPileConstructionDiagram variant="allCasing" title="オールケーシング工法" />
  ),

  // 145 アースドリル工法
  'ds-doboku-145': () => (
    <BoredPileConstructionDiagram variant="earthDrill" title="アースドリル工法" />
  ),

  // 146 リバース工法
  'ds-doboku-146': () => (
    <BoredPileConstructionDiagram variant="reverse" title="リバース工法（リバースサーキュレーション工法）" />
  ),

  // 147 直接基礎
  'ds-doboku-147': () => (
    <DirectFoundationDiagram title="直接基礎" />
  ),

  // 148 オープンケーソン工法
  'ds-doboku-148': () => (
    <BoredPileConstructionDiagram variant="openCaisson" title="オープンケーソン工法" />
  ),

  // 149 ニューマチックケーソン工法
  'ds-doboku-149': () => (
    <BoredPileConstructionDiagram variant="pneumaticCaisson" title="ニューマチックケーソン工法" />
  ),

  // 150 深礎工法
  'ds-doboku-150': () => (
    <BoredPileConstructionDiagram variant="shinso" title="深礎工法" />
  ),

  // 151 コンクリートのひび割れ（乾燥収縮ひび割れ）
  'ds-doboku-151': () => (
    <KeyPoints
      title="乾燥収縮ひび割れ"
      points={[
        { icon: 'formula', text: '水分の逸散→体積収縮→拘束部に引張応力が発生' },
        { icon: 'ng', text: '単位水量を大きくすると発生しにくくなる、は誤り' },
        { icon: 'ok', text: '抑制策：単位水量の低減・収縮低減剤・誘発目地' },
        { icon: 'next', text: '十分な湿潤養生で初期の急激な乾燥を防ぐ' },
      ]}
    />
  ),

  // 152 マスコンクリート（温度ひび割れ）
  'ds-doboku-152': () => (
    <RestraintCrackDiagram title="マスコンクリートの温度ひび割れ（内部拘束／外部拘束）" />
  ),

  // 153 寒中コンクリート
  'ds-doboku-153': () => (
    <ValueBar
      unit="℃"
      band={{ lower: 5, upper: 20, label: '打込み時のコンクリート温度' }}
      thresholds={[{ value: 4, label: '日平均気温の目安', color: C.blue }]}
      note="単位水量は小さく、AE剤を使用して耐凍害性を確保"
      title="寒中コンクリート"
    />
  ),

  // 154 暑中コンクリート
  'ds-doboku-154': () => (
    <ValueBar
      unit="℃"
      band={{ lower: 0, upper: 35, label: '練上り温度の目安（以下）' }}
      thresholds={[{ value: 25, label: '日平均気温の目安', color: C.red }]}
      note="練上り温度を高く保つのは誤り（低く抑えるのが基本）"
      title="暑中コンクリート"
    />
  ),

  // 155 コンクリートの非破壊検査
  'ds-doboku-155': () => (
    <View>
      <NDTSetup variant="rebound" title="シュミットハンマー（反発硬度法）" />
      <ThreeWayCompare
        title="非破壊検査手法の目的"
        panels={[
          { head: '反発硬度法', items: ['表面の反発度', '強度を簡易推定'] },
          { head: '超音波法', items: ['伝播速度・時間', '強度推定＋内部欠陥検出'] },
          { head: '電磁誘導法', items: ['鉄筋位置・かぶり', '強度推定は目的外'] },
        ]}
        note="⚠ コア採取による強度試験は微破壊検査に分類される"
      />
    </View>
  ),

  // 156 コンクリートの中性化
  'ds-doboku-156': () => (
    <CarbonationCrossSection coverMm={40} carbonationMm={15} title="コンクリートの中性化" />
  ),

  // 157 コンクリートの塩害
  'ds-doboku-157': () => (
    <ChlorideProfileChart
      title="コンクリートの塩害（塩化物イオンの深さ方向分布）"
      bars={[
        { label: '0-1cm', value: 3.2 },
        { label: '1-3cm', value: 2.1 },
        { label: '3-5cm', value: 1.0 },
        { label: '5-7cm', value: 0.4 },
      ]}
      threshold={1.2}
    />
  ),

  // 158 コンクリート構造物の凍害
  'ds-doboku-158': () => (
    <FreezeThawPore title="コンクリートの凍害（凍結膨張のメカニズム）" />
  ),

  // 159 鉄筋コンクリートの付着・定着
  'ds-doboku-159': () => (
    <KeyPoints
      title="鉄筋の付着・定着"
      points={[
        { icon: 'formula', text: '付着＝鉄筋とコンクリート界面に生じるせん断抵抗' },
        { icon: 'ok', text: '異形鉄筋は節のかみ合わせで付着強度が高い' },
        { icon: 'ng', text: '定着長さが鉄筋径等に関わらず一律、は誤り' },
        { icon: 'next', text: 'かぶり不足は付着割裂破壊のリスクを高める' },
      ]}
    />
  ),

  // 160 プレストレストコンクリート（PC）
  'ds-doboku-160': () => (
    <PrestressIntroDiagram title="プレストレストコンクリート（PC）の原理" />
  ),

  // 161 レディーミクストコンクリートの受入検査
  'ds-doboku-161': () => (
    <SpecTable
      title="レディーミクストコンクリートの受入検査（荷卸し地点）"
      head={['項目', '確認内容']}
      rows={[
        { k: 'スランプ試験', v: '指定値に対する許容差内か確認', color: C.blue },
        { k: '空気量試験', v: '規定の空気量に対する許容差内か確認', color: C.green },
        { k: '塩化物含有量', v: '塩化物イオン量0.30kg/m³以下が原則', color: C.orange },
        { k: '圧縮強度試験', v: '荷卸し地点で採取し標準養生して試験', color: C.red },
      ]}
      note="いずれも荷卸し地点での確認が原則"
    />
  ),

  // 162 既製杭の中掘り工法
  'ds-doboku-162': () => (
    <BoredPileConstructionDiagram variant="innerBoring" title="既製杭の中掘り工法" />
  ),

  // 163 杭基礎の載荷試験（鉛直載荷試験）
  'ds-doboku-163': () => (
    <LoadSettlementCurveDiagram mode="pile" title="杭基礎の鉛直載荷試験" />
  ),

  // 164 盛土基礎地盤の処理
  'ds-doboku-164': () => (
    <InfoTable
      title="盛土基礎地盤の処理"
      header={['処理', '内容', '目的']}
      rows={[
        ['伐開除根', '表土・草木の根を除去', '盛土品質・安定性の確保'],
        ['軟弱地盤対策', '表層混合処理・サンドマット', 'トラフィカビリティ・支持力改善'],
        ['段切り', '傾斜地盤を階段状に処理', '盛土と基礎地盤の一体化'],
      ]}
      insight="基礎地盤の状態は盛土全体の安定性に大きく影響する"
      warn="盛土材料の品質のみ管理すればよい、は誤り"
    />
  ),

  // 165 土量計算・搬出計画における留意事項
  'ds-doboku-165': () => (
    <InfoTable
      title="土量配分計画の留意事項"
      header={['項目', '内容', '留意点']}
      rows={[
        ['流用', '現場内での切土・盛土のバランス', '残土・購入土量を削減'],
        ['品質', '盛土材料としての適否を確認', '距離のみで決定しない'],
        ['変化率', 'L値・C値を考慮', '運搬台数・盛土量の算定に必須'],
      ]}
      insight="購入土であっても品質確認は必須"
      warn="品質を考慮せず距離のみで決定、は誤り"
    />
  ),

  // 166 コンクリートの単位水量と乾燥収縮の関係
  'ds-doboku-166': () => (
    <ValueBar
      unit="kg/m³（単位水量）"
      band={{ lower: 0, upper: 175, label: '望ましい単位水量の目安（以下）' }}
      note="単位水量低減にはAE減水剤・高性能AE減水剤が有効"
      title="単位水量と乾燥収縮の関係"
    />
  ),

  // 167 型枠の側圧
  'ds-doboku-167': () => (
    <FormworkPressureSection
      headLabel="コンクリートヘッド"
      conditions={['打込み速度が速いほど側圧は増加', '気温が低いほど側圧は増加', '単位容積質量にも依存']}
      title="型枠の側圧"
      note="側圧は打込み高さ・打込み速度・気温に影響される"
    />
  ),

  // 168 既製杭（コンクリート杭）の運搬・仮置き
  'ds-doboku-168': () => (
    <KeyPoints
      title="既製コンクリート杭の運搬・仮置き"
      points={[
        { icon: 'ok', text: '平坦で締まった地盤上に台木で保管（不同沈下防止）' },
        { icon: 'ok', text: '積み重ね段数・台木位置は設計上の支持点を考慮' },
        { icon: 'ng', text: '任意の位置でつり上げてよい、は誤り' },
        { icon: 'next', text: 'ひび割れ・損傷確認時は使用可否を事前検討' },
      ]}
    />
  ),

  // 169 法面の点検・維持管理
  'ds-doboku-169': () => (
    <SlopeCrossSection
      title="法面の点検・維持管理"
      callouts={[
        { label: '亀裂・はらみ出し', x: 184, y: 65, color: C.red },
        { label: '新たな湧水', x: 240, y: 110, color: C.blue },
        { label: '沈下', x: 150, y: 148, color: C.orange },
      ]}
      note="大雨・地震の後は臨時点検を実施することが望ましい"
    />
  ),

  // 170 コンクリートのアルカリシリカ反応（ASR）対策
  'ds-doboku-170': () => (
    <ASRMechanism title="アルカリシリカ反応（ASR）対策" />
  ),

  // 171 土留め工の計測管理
  'ds-doboku-171': () => (
    <ExcavationWallSection
      variant="measurement"
      title="土留め工の計測管理"
      note="基準値を超過したら直ちに施工を中断し原因調査"
    />
  ),

  // 172 コンクリートの配合設計における単位セメント量
  'ds-doboku-172': () => (
    <VolumeStack
      title="単位セメント量の考え方（絶対容積法）"
      items={[
        { label: '水', value: 165, color: C.blue },
        { label: 'セメント', value: 110, color: C.orange },
        { label: '空気', value: 45, color: C.gray },
        { label: '骨材', value: 680, color: '#6A1B9A' },
      ]}
      note="単位セメント量＝単位水量／水セメント比（独立しては決まらない）"
    />
  ),

  // 173 軟弱地盤における盛土の急速施工
  'ds-doboku-173': () => (
    <SoftGroundTreatmentSection variant="stagedLoading" title="軟弱地盤における盛土の急速施工" />
  ),

  // 174 サウンディングの総称的な定義
  'ds-doboku-174': () => (
    <ThreeWayCompare
      title="サウンディングの種類"
      panels={[
        { head: '標準貫入試験', items: ['打撃で貫入', '試料採取あり', 'N値を測定'] },
        { head: 'スウェーデン式', items: ['静的荷重＋回転', '試料採取なし', '戸建住宅等で多用'] },
        { head: 'ポータブルコーン', items: ['静的に貫入', '試料採取なし', 'トラフィカビリティ判定'] },
      ]}
      note="⚠ すべてが試料採取を伴うわけではない"
    />
  ),

  // 175 盛土の排水対策
  'ds-doboku-175': () => (
    <SlopeCrossSection
      mode="fill"
      title="盛土の排水対策"
      callouts={[
        { label: '表面勾配で速やかに排水', x: 150, y: 50, color: C.blue },
        { label: '水平排水層（浸透水対策）', x: 213, y: 120, color: C.green },
      ]}
      note="完成後も排水施設の点検・維持管理が必要"
    />
  ),

  // 176 コンクリートの品質管理（強度管理）
  'ds-doboku-176': () => (
    <StrengthJudgment
      nominal={24}
      values={[23.5, 25.8, 26.4]}
      title="コンクリートの強度管理（1回の試験結果＝3供試体の平均）"
      note="材齢28日、温度20±2℃の水中で標準養生"
    />
  ),

  // 177 既製杭・場所打ち杭の使い分け
  'ds-doboku-177': () => (
    <ComparePanel
      title="既製杭と場所打ち杭の使い分け"
      left={{ head: '既製杭', items: ['工場製品で品質が安定', '口径・長さに運搬上の制約', '狭小地では搬入が課題'] }}
      right={{ head: '場所打ち杭', items: ['大口径・大深度に対応', '現場施工で品質がばらつきやすい', '狭小地でも施工しやすい'] }}
      note="⚠ 周辺環境・地盤条件を踏まえて選定する"
    />
  ),

  // 178 建設機械の安全な作業（地盤の安定）
  'ds-doboku-178': () => (
    <InfoTable
      title="建設機械の安全な作業（地盤の安定）"
      header={['項目', '内容', '根拠・留意点']}
      rows={[
        ['のり肩離隔', '掘削のり肩から機械を離す', '崩壊・転倒の防止'],
        ['地盤養生', '敷き鉄板等で接地圧を分散', '労働安全衛生規則上の義務'],
        ['降雨後の注意', '地盤強度が低下しやすい', '走行位置・作業範囲に注意'],
      ]}
      insight="地盤養生は法令上の義務であり省略できない"
      warn="現場の判断で省略してよい、は誤り"
    />
  ),
};
