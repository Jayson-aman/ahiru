import React from 'react';
import { View } from 'react-native';
import {
  PressureTestGauge, DischargeOpeningSpace, BackflowPreventerSection,
  FreezeTestDiagram, FreezeProtectionCrossSection, DurabilityCycleDiagram,
  LeachingTestDiagram, StrayCurrentCorrosionDiagram, BuriedPipeDepthDiagram,
  PipeEndCorrosionDiagram, SleeveContinuityDiagram, BranchTapDiagram,
  StagnantWaterDiagram,
} from './KyusuiKozoSvg';
import {
  WaterHammerMechanism, CrossConnectionDiagram, ReceivingTankStructure,
  SayakanHeaderDiagram, QuadCompareGrid, C,
} from './KenchikuKyuhaisuiSvg';
import { SpecTable, ComparePanel, FlowSteps, CathodicProtection, CorrosionCell } from './GasSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

// 主要な給水管材質（4種）の比較データ
const MAIN_PIPE_MATERIAL_ITEMS = [
  { name: 'ダクタイル鋳鉄管', feature: '黒鉛球状化で強度・靭性大\n外面は防食が必要', color: C.gray },
  { name: 'ステンレス鋼鋼管', feature: '薄肉・軽量・耐食性が高い\n異種金属接触腐食に注意', color: C.blue },
  { name: '銅管', feature: '耐食性・耐熱性に優れる\n水質により孔食のおそれ', color: C.orange },
  { name: '硬質ポリ塩化ビニル管', feature: '軽量・接着接合が容易\n耐熱性に劣り低温で脆い', color: C.green },
];
// 樹脂管（給湯対応系）4種の比較データ
const RESIN_PIPE_ITEMS = [
  { name: 'ポリエチレン管(二層管)', feature: '可とう性・耐寒性に優れる\n有機溶剤の浸透・紫外線に注意', color: C.blue },
  { name: '架橋ポリエチレン管', feature: '架橋構造で耐熱性・耐圧性UP\n接合は熱融着不可・メカニカル式', color: C.green },
  { name: '耐衝撃性ポリ塩化ビニル管(HIVP)', feature: '低温での耐衝撃性を強化\n寒冷地・露出配管向け', color: C.orange },
  { name: 'ポリブテン管', feature: '高温クリープ強度に優れる\n給湯・床暖房に適する', color: C.purple },
];
// 給水方式の比較データ（既存kenchikuKyuhaisuiDiagramsと同系統）
const SUPPLY_METHOD_ITEMS = [
  { name: '直結直圧式', feature: '配水管の水圧で直接給水\n水槽不要・水質面で有利', color: C.green },
  { name: '直結増圧式', feature: '増圧ポンプで直接給水\n上流側に逆流防止装置が必要', color: C.blue },
  { name: '高置水槽方式', feature: '屋上水槽から重力給水\n断水・停電時も給水可', color: C.orange },
  { name: 'ポンプ直送方式／圧力タンク方式', feature: '受水槽＋ポンプ等で送水\n一時的な多量使用にも対応', color: C.purple },
];

export const kyusuiKozoDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 基準の全体像（性能基準／システム基準の二本柱） =====
  ...entry(['ky-kozo-001', 'ky-kozo-003', 'ky-kozo-097', 'ky-kozo-124', 'ky-kozo-198'], () => (
    <ComparePanel
      title="構造及び材質の基準＝二本柱"
      left={{ head: '性能基準（モノ）', items: ['個々の給水管・給水用具が対象', '耐圧・浸出・水撃限界・逆流防止', '負圧破壊・耐寒・耐久の7項目', '主に製造者が試験で確認'] }}
      right={{ head: 'システム基準（据付け方）', items: ['施行された給水装置全体が対象', '配管・防護・凍結防止', '逆流防止・侵食防止', '主に施工者が現場で確保'] }}
      note="⚠ モノの性能＋据付けの確かさの両方が必要"
    />
  )),
  ...entry(['ky-kozo-002'], () => (
    <ComparePanel
      title="基準適合の証明方法"
      left={{ head: '自己認証', items: ['製造業者等が自らの責任で証明', '試験成績書等を提示', '第三者認証は義務ではない'] }}
      right={{ head: '第三者認証', items: ['中立機関が製品試験＋工場審査', '認証マークの表示を認める', 'いずれも基準適合なら使用可'] }}
      note="⚠ 認証は義務ではなく「適合していること」が本質"
    />
  )),
  // ===== 性能基準7項目・数値まとめ／適用範囲 =====
  ...entry(['ky-kozo-004', 'ky-kozo-100', 'ky-kozo-123', 'ky-kozo-190', 'ky-kozo-191'], () => (
    <SpecTable
      title="性能基準7項目の数値まとめ"
      head={['基準', '数値・内容']}
      rows={[
        { k: '耐圧性能', v: '1.75MPa・1分間（原則すべてに適用）', color: C.red },
        { k: '浸出性能', v: '飲用に供する水が接触する部分', color: C.blue },
        { k: '水撃限界性能', v: '2m/s又は0.15MPaで急閉止→上昇1.5MPa以下', color: C.orange },
        { k: '逆流防止性能', v: '3kPa及び1.5MPaを各1分間', color: C.green },
        { k: '負圧破壊性能', v: '-54kPa（許容値は器具ごとに異なる）', color: C.purple },
        { k: '耐寒性能', v: '零下20℃±2℃・1時間保持', color: C.gray },
        { k: '耐久性能', v: '10万回の開閉操作', color: C.dark },
      ]}
      note="⚠ 7項目は数値ごと・適用対象ごとに正確に区別する"
    />
  )),
  ...entry(['ky-kozo-005'], () => (
    <SpecTable
      title="性能基準の適用対象の考え方"
      head={['基準', '適用される場合']}
      rows={[
        { k: '浸出性能', v: '飲用に供する水が接触する部分のみ' },
        { k: '耐寒性能', v: '凍結のおそれのある場所の給水用具のみ' },
        { k: '水撃限界性能', v: '水撃作用を生じるおそれのある用具のみ' },
        { k: '耐久性能', v: '頻繁に作動する弁類（減圧弁・逆止弁等）' },
      ]}
      note="→ 「どこに、何のために付けるか」で適用が決まる"
    />
  )),
  ...entry(['ky-kozo-015'], () => (
    <SpecTable
      title="基準不適合時の措置"
      head={['主体', '取れる措置']}
      rows={[
        { k: '水道事業者', v: '給水契約の申込みの拒否ができる' },
        { k: '水道事業者', v: '給水の停止ができる' },
        { k: '需要者', v: '給水装置は所有物。改造費用は原則需要者負担' },
      ]}
      note="→ 基準適合は給水を受けるための前提条件"
    />
  )),
  // ===== 耐圧性能基準 =====
  ...entry(['ky-kozo-006', 'ky-kozo-047'], () => (
    <PressureTestGauge pressure="1.75MPa" duration="1分間" note="⚠ 原則としてすべての給水管・給水用具に適用" title="耐圧性能基準の核心" />
  )),
  ...entry(['ky-kozo-007', 'ky-kozo-101', 'ky-kozo-175'], () => (
    <PressureTestGauge
      pressure="1.75MPa"
      duration="1分間"
      exclude={['大気圧式バキュームブレーカの大気開放部分', '水受け部と吐水口が一体の給水用具', '最終の止水機構の流出側（シャワーヘッド等）']}
      title="耐圧性能基準の適用除外"
    />
  )),
  ...entry(['ky-kozo-102', 'ky-kozo-174'], () => (
    <PressureTestGauge pressure="加圧装置の最大吐出圧力" duration="1分間" note="⚠ 加圧装置とその下流側はポンプの吐出圧力で試験（バルブ類を除く）" title="加圧装置がある場合の耐圧性能" />
  )),
  ...entry(['ky-kozo-048'], () => (
    <SpecTable
      title="性能試験と現場の耐圧試験の違い"
      head={['試験', '内容']}
      rows={[
        { k: '性能基準（製品）', v: '1.75MPaの静水圧を1分間保持' },
        { k: '現場の耐圧試験', v: '法令に定量的規定なし。水道事業者が定める' },
      ]}
      note="⚠ 「製品の基準」と「工事後の確認」を混同しない"
    />
  )),
  ...entry(['ky-kozo-049'], () => (
    <FlowSteps
      title="耐圧試験の注意点"
      steps={[
        { label: '空気排除', sub: '管内の空気を十分に抜く' },
        { label: '区間の閉止', sub: '試験区間の端部を確実に閉止' },
        { label: '加圧', sub: '許容圧力を超えて加圧しない' },
        { label: '保持・判定', sub: '圧力低下・漏水の有無を確認' },
      ]}
      note="⚠ 空気抜きは精度と安全の前提条件"
    />
  )),
  ...entry(['ky-kozo-103'], () => (
    <ComparePanel
      title="耐圧の二層構造"
      left={{ head: '性能基準（モノ）', items: ['給水管・給水用具単体で', '1.75MPa・1分間に耐える', '製品単体の試験で確認'] }}
      right={{ head: '施行基準（システム）', items: ['継手接合を含む配管工事全体', '使用実態上の水圧・土圧・荷重', 'に耐える構造とする'] }}
      note="⚠ いずれか一方だけでは安全は確保できない"
    />
  )),
  ...entry(['ky-kozo-073'], () => (
    <FlowSteps
      title="接合と耐圧性能"
      steps={[
        { label: '管種に応じた接合', sub: '接着・ねじ・融着・メカニカル' },
        { label: '管端の清掃', sub: '異物・油分を除去' },
        { label: '挿入寸法の管理', sub: '差し込み代を確保' },
        { label: '締付けトルク管理', sub: '過不足のない締付け' },
      ]}
      note="⚠ 漏水の多くは「接合部」から発生する"
    />
  )),
  ...entry(['ky-kozo-197'], () => (
    <FlowSteps
      title="施行後の耐圧試験の要点"
      steps={[
        { label: '試験区間の設定', sub: '末端・分岐部を確実に閉止' },
        { label: '弱点機器の確認', sub: '逃し弁・湯沸器等は許容圧力を確認' },
        { label: '切り離し又は低圧試験', sub: '許容圧力の低い機器に配慮' },
        { label: '試験の実施', sub: '水道事業者が定める圧力・保持時間' },
      ]}
      note="⚠ 区間内で最も弱い用具に合わせて圧力を決める"
    />
  )),
  // ===== 水撃限界性能（既存のWaterHammerMechanismを活用） =====
  ...entry(['ky-kozo-008', 'ky-kozo-025', 'ky-kozo-026', 'ky-kozo-082', 'ky-kozo-106', 'ky-kozo-180'], () => (
    <WaterHammerMechanism title="ウォーターハンマ（水撃作用）の発生メカニズム" />
  )),
  ...entry(['ky-kozo-104', 'ky-kozo-105'], () => (
    <SpecTable
      title="水撃限界性能試験の数値"
      head={['条件', '数値']}
      rows={[
        { k: '試験条件', v: '流速2m/s 又は 動水圧0.15MPa' },
        { k: '閉止時間', v: '0.5秒程度を標準に急閉止' },
        { k: '判定基準', v: '上昇圧力が1.5MPa以下' },
      ]}
      note="⚠ 「2m/s又は0.15MPa→1.5MPa以下」を一体で暗記"
    />
  )),
  // ===== 逆流防止性能／クロスコネクション（既存のCrossConnectionDiagramを活用） =====
  ...entry(['ky-kozo-016', 'ky-kozo-017', 'ky-kozo-134', 'ky-kozo-196'], () => (
    <CrossConnectionDiagram title="クロスコネクション（直接連結）は一切禁止" />
  )),
  ...entry(['ky-kozo-009', 'ky-kozo-010', 'ky-kozo-090', 'ky-kozo-091', 'ky-kozo-135'], () => (
    <ComparePanel
      title="逆流の2つの型と対策"
      left={{ head: '逆サイホン作用（負圧型）', items: ['給水管内が負圧になる', '吐水口が水没していると吸込む', '対策：吐水口空間／バキュームブレーカ'] }}
      right={{ head: '逆圧（背圧）による逆流', items: ['二次側の圧力が給水管側より高い', '押し戻されるように逆流する', '対策：逆止弁・逆流防止器'] }}
      note="⚠ バキュームブレーカは負圧専用。逆圧には効かない"
    />
  )),
  ...entry(['ky-kozo-079', 'ky-kozo-107', 'ky-kozo-108', 'ky-kozo-109'], () => (
    <SpecTable
      title="逆流防止性能試験の条件"
      head={['区分', '静水圧・1分間']}
      rows={[
        { k: '低水圧側', v: '3kPa（わずかな逆圧でも確実に閉止）' },
        { k: '高水圧側', v: '1.5MPa（高い逆圧に耐えて閉止）' },
        { k: '対象外', v: 'バキュームブレーカ（負圧破壊性能基準で規定）' },
      ]}
      note="⚠ 耐圧性能の1.75MPaと混同しない"
    />
  )),
  // ===== 吐水口空間 =====
  ...entry(['ky-kozo-018', 'ky-kozo-019', 'ky-kozo-020', 'ky-kozo-092', 'ky-kozo-129', 'ky-kozo-172'], () => (
    <DischargeOpeningSpace title="吐水口空間の測り方（越流面からの垂直距離）" />
  )),
  ...entry(['ky-kozo-125'], () => <DischargeOpeningSpace highlight="13" title="呼び径13mm以下の吐水口空間" />),
  ...entry(['ky-kozo-126'], () => <DischargeOpeningSpace highlight="20" title="呼び径13mm超20mm以下の吐水口空間" />),
  ...entry(['ky-kozo-127'], () => <DischargeOpeningSpace highlight="25" title="呼び径20mm超25mm以下の吐水口空間" />),
  ...entry(['ky-kozo-128'], () => <DischargeOpeningSpace highlight="over25" title="呼び径25mm超の吐水口空間" />),
  // ===== 逆止弁・逆流防止器・バキュームブレーカ =====
  ...entry(['ky-kozo-024', 'ky-kozo-130'], () => (
    <SpecTable
      title="逆止弁の構造と特徴"
      head={['形式', '特徴']}
      rows={[
        { k: 'リフト式', v: '弁体が自重で上下。原則水平配管' },
        { k: 'スイング式', v: 'ヒンジで回転。損失水頭が小さい' },
        { k: 'ばね式', v: 'ばねで押し付け。取付け自由度が高い' },
        { k: 'ダイヤフラム式', v: 'ゴム膜で開閉。逆圧への追従性が良い' },
      ]}
      note="⚠ 異物のかみ込みに注意し定期点検が必要"
    />
  )),
  ...entry(['ky-kozo-021', 'ky-kozo-132'], () => (
    <BackflowPreventerSection type="reducedPressure" title="減圧式逆流防止器の構造" />
  )),
  ...entry(['ky-kozo-131'], () => (
    <BackflowPreventerSection type="checkDual" title="複式逆流防止器（二重逆止弁）" />
  )),
  ...entry(['ky-kozo-022', 'ky-kozo-064', 'ky-kozo-067', 'ky-kozo-133'], () => (
    <BackflowPreventerSection type="vacuumCompare" title="バキュームブレーカ2種の使い分け" />
  )),
  ...entry(['ky-kozo-023', 'ky-kozo-066'], () => (
    <BackflowPreventerSection type="vacuumAtmospheric" title="バキュームブレーカの設置高さ" />
  )),
  ...entry(['ky-kozo-110', 'ky-kozo-111', 'ky-kozo-112', 'ky-kozo-113', 'ky-kozo-114', 'ky-kozo-199'], () => (
    <SpecTable
      title="負圧破壊性能の許容水位上昇（-54kPa共通）"
      head={['対象', '許容値']}
      rows={[
        { k: 'バキュームブレーカ', v: '水位上昇 75mm以下' },
        { k: '減圧式逆流防止器', v: '水位上昇 3mm以下（より厳格）' },
        { k: 'その他の負圧破壊装置', v: '空気取入口〜水面の垂直距離の1/2以下' },
      ]}
      note="⚠ 「3」と「75」を入れ替えない"
    />
  )),
  // ===== 耐寒性能 =====
  ...entry(['ky-kozo-011', 'ky-kozo-115', 'ky-kozo-117', 'ky-kozo-193'], () => (
    <FreezeTestDiagram title="耐寒性能試験（零下20℃±2℃・1時間）" />
  )),
  ...entry(['ky-kozo-116'], () => (
    <SpecTable
      title="耐寒性能の適用除外の考え方"
      head={['区分', '内容']}
      rows={[
        { k: '原則', v: '凍結のおそれのある場所の給水用具に適用' },
        { k: '除外', v: '断熱材被覆等、確実な凍結防止措置がある場合' },
      ]}
      note="→ 措置済みなら基準自体を課さなくてよい"
    />
  )),
  ...entry(['ky-kozo-050', 'ky-kozo-051', 'ky-kozo-052', 'ky-kozo-188'], () => (
    <FreezeProtectionCrossSection title="寒冷地における凍結防止の3本柱" />
  )),
  // ===== 耐久性能 =====
  ...entry(['ky-kozo-012', 'ky-kozo-081', 'ky-kozo-118', 'ky-kozo-119', 'ky-kozo-192'], () => (
    <DurabilityCycleDiagram title="耐久性能試験（10万回の開閉操作）" />
  )),
  ...entry(['ky-kozo-120'], () => (
    <SpecTable
      title="耐久性能基準の対象と対象外"
      head={['区分', '具体例']}
      rows={[
        { k: '対象', v: '減圧弁・逃し弁・逆止弁・空気弁・電磁弁' },
        { k: '対象外', v: '給水栓（手動操作）、止水栓（低頻度）' },
      ]}
      note="⚠ 対象外でも耐圧性能・浸出性能は適用される"
    />
  )),
  // ===== 浸出性能 =====
  ...entry(['ky-kozo-013', 'ky-kozo-014', 'ky-kozo-077', 'ky-kozo-121', 'ky-kozo-122', 'ky-kozo-176', 'ky-kozo-195'], () => (
    <LeachingTestDiagram title="浸出性能試験の流れ" />
  )),
  // ===== 侵食・腐食 =====
  ...entry(['ky-kozo-034', 'ky-kozo-148'], () => (
    <SpecTable
      title="金属管の腐食の分類"
      head={['大分類', '小分類・原因']}
      rows={[
        { k: '自然侵食', v: 'ミクロセル腐食（同一箇所の微小電池）' },
        { k: '自然侵食', v: 'マクロセル腐食（通気差・異種金属等）' },
        { k: '電食', v: '迷走電流（直流電気鉄道等）による腐食' },
      ]}
      note="⚠ まず「自然か、電気か」で二分する"
    />
  )),
  ...entry(['ky-kozo-035', 'ky-kozo-146'], () => (
    <StrayCurrentCorrosionDiagram title="電食のメカニズムと排流法" />
  )),
  ...entry(['ky-kozo-036', 'ky-kozo-039'], () => (
    <CorrosionCell title="異種金属接触腐食（卑な金属が陽極となり腐食）" />
  )),
  ...entry(['ky-kozo-040', 'ky-kozo-147'], () => (
    <SpecTable
      title="マクロセル腐食の型"
      head={['型', '腐食する側']}
      rows={[
        { k: '通気差腐食', v: '酸素の供給が少ない側' },
        { k: '異種金属接触腐食', v: '電位的に卑な金属側' },
        { k: 'コンクリート／土壌', v: '土壌に接する側' },
      ]}
      note="⚠ 環境の差が大きいほど腐食電池は強くなる"
    />
  )),
  ...entry(['ky-kozo-037'], () => (
    <SleeveContinuityDiagram title="ポリエチレンスリーブによる防食" />
  )),
  ...entry(['ky-kozo-038', 'ky-kozo-058', 'ky-kozo-142', 'ky-kozo-182'], () => (
    <PipeEndCorrosionDiagram title="ライニング鋼管の管端・穿孔部の防食" />
  )),
  ...entry(['ky-kozo-145'], () => (
    <CathodicProtection title="電気防食（犠牲陽極法・外部電源法）" />
  )),
  ...entry(['ky-kozo-186'], () => (
    <SpecTable
      title="防食方法の使い分け"
      head={['部位', '方法']}
      rows={[
        { k: '埋設部', v: '防食テープの巻付け（継手部も隙間なく）' },
        { k: '露出部', v: '防食塗装（経年劣化するため補修が必要）' },
        { k: '異種金属接触部', v: '絶縁継手で電気的に縁を切る' },
      ]}
      note="⚠ 一度塗装すれば永久に防食できるわけではない"
    />
  )),
  // ===== 配管の防護・埋設・変位吸収 =====
  ...entry(['ky-kozo-041', 'ky-kozo-042', 'ky-kozo-093', 'ky-kozo-151', 'ky-kozo-152', 'ky-kozo-189'], () => (
    <BuriedPipeDepthDiagram mode="flexJoint" title="貫通部・分岐部の変位吸収（さや管・可とう継手）" />
  )),
  ...entry(['ky-kozo-044', 'ky-kozo-153'], () => (
    <BuriedPipeDepthDiagram mode="depth" title="給水管の埋設深さ（土かぶり）" />
  )),
  ...entry(['ky-kozo-045', 'ky-kozo-089', 'ky-kozo-154'], () => (
    <BuriedPipeDepthDiagram mode="protection" title="外力を受ける箇所の防護" />
  )),
  ...entry(['ky-kozo-094', 'ky-kozo-149'], () => (
    <BuriedPipeDepthDiagram mode="marking" title="埋設管の明示（水道は青色）" />
  )),
  ...entry(['ky-kozo-043'], () => (
    <SpecTable
      title="露出配管の支持"
      head={['要素', '内容']}
      rows={[
        { k: '支持の目的', v: '自重・水重・水撃・振動・温度伸縮への対応' },
        { k: '支持間隔', v: '管種・口径で決まる（樹脂管は金属管より狭い）' },
      ]}
      note="⚠ たわみやすい管ほど、こまめに支える"
    />
  )),
  ...entry(['ky-kozo-046'], () => (
    <SpecTable
      title="離隔と防護の原則"
      head={['区分', '内容']}
      rows={[
        { k: '離隔', v: '汚水管・汚水ます・浄化槽から離して配管' },
        { k: '防護', v: 'やむを得ず近接する場合はさや管等で防護' },
        { k: '禁止', v: '汚水ます内を貫通させる配管は不可' },
      ]}
      note="⚠ 「離す」が第一、「防護する」が次善"
    />
  )),
  // ===== 給水管の材質 =====
  ...entry(['ky-kozo-053', 'ky-kozo-054', 'ky-kozo-055', 'ky-kozo-056'], () => (
    <QuadCompareGrid title="主要な給水管材質の特徴" items={MAIN_PIPE_MATERIAL_ITEMS} note="⚠ 材質ごとの長所・短所と防食上の注意点を区別する" />
  )),
  ...entry(['ky-kozo-057', 'ky-kozo-137', 'ky-kozo-139', 'ky-kozo-140'], () => (
    <QuadCompareGrid title="樹脂管の特徴比較" items={RESIN_PIPE_ITEMS} note="⚠ 耐熱性・可とう性・接合方法の違いに注意" />
  )),
  ...entry(['ky-kozo-059'], () => (
    <SpecTable
      title="給湯に使える管・使えない管"
      head={['区分', '管種']}
      rows={[
        { k: '使える', v: '銅管、ステンレス鋼鋼管、架橋ポリエチレン管、ポリブテン管、耐熱性硬質ポリ塩化ビニル管', color: C.green },
        { k: '使えない', v: '一般の硬質ポリ塩化ビニル管、水道用ポリエチレン二層管', color: C.red },
      ]}
      note="→ 「耐熱」の二文字が付く管種か否かで判断"
    />
  )),
  ...entry(['ky-kozo-141'], () => (
    <SpecTable
      title="波状ステンレス鋼管（フレキシブル管）"
      head={['項目', '内容']}
      rows={[
        { k: '構造', v: '薄肉ステンレス鋼板の波状（コルゲート）加工' },
        { k: '性能', v: '可とう性・耐食性・変位追従性に優れる' },
        { k: '留意点', v: '過度な曲げで座屈。所定の曲げ半径を守る' },
      ]}
      note="⚠ 地震時の変位吸収材として有効"
    />
  )),
  ...entry(['ky-kozo-143'], () => (
    <SpecTable
      title="主な接合方法の比較"
      head={['接合方法', '適用・要点']}
      rows={[
        { k: 'TS接合', v: '硬質ポリ塩化ビニル管。接着剤の硬化まで養生' },
        { k: 'EF接合', v: 'ポリエチレン管。通電により溶融一体化' },
        { k: 'メカニカル接合', v: '樹脂管・鋳鉄管等。締付けで水密性を確保' },
      ]}
      note="⚠ 原理が異なれば手順・養生時間も異なる"
    />
  )),
  ...entry(['ky-kozo-144'], () => (
    <SpecTable
      title="材質選定の着眼点"
      head={['条件', '対応する管種の例']}
      rows={[
        { k: '土壌の腐食性', v: '樹脂管や防食処理をした鋼管' },
        { k: '凍結のおそれ', v: '耐衝撃性のある管種、凍結深度以深埋設' },
        { k: '給湯（高温）', v: '架橋ポリエチレン管、ポリブテン管等' },
      ]}
      note="⚠ 設置環境と用途の両面から選定する"
    />
  )),
  // ===== 水の汚染防止・停滞水 =====
  ...entry(['ky-kozo-060'], () => (
    <SpecTable
      title="有機溶剤による水の汚染"
      head={['区分', '内容']}
      rows={[
        { k: '危険な場所', v: 'ガソリンスタンド跡地、溶剤を扱う工場周辺' },
        { k: '現象', v: '合成樹脂管の管壁を溶剤が透過し水に移行' },
        { k: '対策', v: '金属管の使用、さや管等での防護' },
      ]}
      note="→ 樹脂管は「呼吸する」と考えて対策する"
    />
  )),
  ...entry(['ky-kozo-061', 'ky-kozo-085'], () => (
    <SpecTable
      title="汚染防止の階層・末端の重要性"
      head={['区分', '内容']}
      rows={[
        { k: '最も確実', v: '吐水口空間を確保し物理的に分離' },
        { k: '次善', v: '減圧式逆流防止器など高性能な器具を設置' },
        { k: '急所', v: '便器・浴槽・薬液タンク等「末端」の器具' },
      ]}
      note="⚠ 逆流事故はほぼすべて「末端」で起きる"
    />
  )),
  ...entry(['ky-kozo-062', 'ky-kozo-063', 'ky-kozo-169', 'ky-kozo-171'], () => (
    <StagnantWaterDiagram title="停滞水（死水）対策" />
  )),
  ...entry(['ky-kozo-088'], () => (
    <SpecTable
      title="施工に伴う汚染とその防止"
      head={['区分', '内容']}
      rows={[
        { k: '原因', v: '接着剤・シール材の過剰使用、切削油、切粉' },
        { k: '対策1', v: '材料の使用量を適正にし管内へのはみ出しを防ぐ' },
        { k: '対策2', v: '施工後に十分な通水洗浄を行う' },
      ]}
      note="→ 良い材料でも、使い方を誤れば汚染源"
    />
  )),
  ...entry(['ky-kozo-170'], () => (
    <SpecTable
      title="既設の鉛製給水管への対応"
      head={['項目', '内容']}
      rows={[
        { k: '水質基準', v: '鉛及びその化合物 0.01mg/L以下' },
        { k: '滞留水', v: '朝一番は濃度が高くなる傾向' },
        { k: '対策', v: '計画的な布設替え。使用前の排水' },
      ]}
      note="⚠ 新設には用いず、既設は布設替えを進める"
    />
  )),
  // ===== 給湯機器・混合水栓・末端給水用具 =====
  ...entry(['ky-kozo-027'], () => (
    <SpecTable
      title="減圧弁のポイント"
      head={['項目', '内容']}
      rows={[
        { k: '機能', v: '流入圧力の変動にかかわらず流出圧力を一定に保つ' },
        { k: '構造', v: 'ばね＋ダイヤフラムで弁開度を自動調整' },
        { k: '基準', v: '頻繁に作動する制御弁として耐久性能基準の対象' },
      ]}
      note="→ 過大な水圧による水撃・器具損傷の対策にも使う"
    />
  )),
  ...entry(['ky-kozo-028', 'ky-kozo-030', 'ky-kozo-166', 'ky-kozo-184'], () => (
    <SpecTable
      title="貯湯湯沸器の安全装置"
      head={['装置', '役割']}
      rows={[
        { k: '逃し弁（安全弁）', v: '熱膨張による過圧を外部へ逃がす' },
        { k: '温度過昇防止装置', v: '異常過熱を検知して加熱を停止' },
        { k: '給水側の減圧弁', v: '過大な水圧がかからないようにする' },
      ]}
      note="⚠ 逃し弁の排水を給水管へ戻すのはクロスコネクションで不可"
    />
  )),
  ...entry(['ky-kozo-029', 'ky-kozo-183'], () => (
    <SpecTable
      title="ボールタップ・定水位弁の要点"
      head={['項目', '内容']}
      rows={[
        { k: 'ボールタップ', v: '浮玉の上下で弁を開閉し水位を保持' },
        { k: '定水位弁', v: '副弁（ボールタップ等）＋主弁。大容量向き' },
        { k: '逆流防止', v: '受水槽への給水は吐水口空間が必須' },
      ]}
      note="⚠ 頻繁に作動するため耐久性能基準の対象にもなる"
    />
  )),
  ...entry(['ky-kozo-031'], () => (
    <ComparePanel
      title="湯沸器の2タイプ"
      left={{ head: '瞬間湯沸器', items: ['貯湯部をもたない', '通水を検知して瞬間加熱', '号数で能力を表示'] }}
      right={{ head: '貯湯湯沸器', items: ['貯湯部をもつ', '逃し弁・温度過昇防止装置が必要', '熱膨張対策が不可欠'] }}
      note="→ 「貯めるか、通しながら沸かすか」で区別する"
    />
  )),
  ...entry(['ky-kozo-032', 'ky-kozo-033', 'ky-kozo-065'], () => (
    <SpecTable
      title="給湯まわりの逆流防止"
      head={['場面', '対策']}
      rows={[
        { k: '給湯→給水への逆流', v: '逆止弁等で逆流を防ぐ' },
        { k: '湯水混合水栓', v: '湯側・水側間の逆流を防ぐ構造が必要' },
        { k: 'ふろ用給湯', v: '浴槽の越流面から吐水口空間を確保' },
      ]}
      note="⚠ 湯だから逆流しても問題ない、は誤り"
    />
  )),
  ...entry(['ky-kozo-086'], () => (
    <SpecTable
      title="湯沸器：部位ごとの基準適用"
      head={['部位', '適用される基準']}
      rows={[
        { k: '水圧が加わる部分', v: '耐圧性能基準（1.75MPa・1分間）' },
        { k: '飲用に供する水が接触する部分', v: '浸出性能基準' },
        { k: '貯湯部', v: '逃し弁・温度過昇防止装置' },
      ]}
      note="→ 器具単位ではなく「部位単位」で基準を考える"
    />
  )),
  ...entry(['ky-kozo-087'], () => (
    <SpecTable
      title="水道直結型スプリンクラー設備"
      head={['項目', '内容']}
      rows={[
        { k: '位置づけ', v: '給水管に直結 → 給水装置に該当' },
        { k: '適用', v: '構造及び材質の基準が適用される' },
        { k: '配慮', v: '配管内に停滞水を生じない構造とする' },
      ]}
      note="→ 「直結しているか」が給水装置の判定基準"
    />
  )),
  ...entry(['ky-kozo-167'], () => (
    <SpecTable
      title="潜熱回収型給湯器の凝縮水"
      head={['段階', '内容']}
      rows={[
        { k: '発生', v: '排気の潜熱回収時に凝縮する' },
        { k: '性質', v: '酸性を示すことがある' },
        { k: '処理', v: '中和器で中和してから排水。給水管へは戻さない' },
      ]}
      note="⚠ そのまま排水してよいは誤り"
    />
  )),
  ...entry(['ky-kozo-168'], () => (
    <SpecTable
      title="太陽熱利用給湯機の方式"
      head={['方式', '特徴']}
      rows={[
        { k: '直圧式', v: '水道水を直接集熱。常時水圧がかかり該当する' },
        { k: '熱交換式', v: '熱交換器で熱媒と水道水を分離' },
        { k: 'シスターン式', v: '大気圧下で循環。循環系統は該当しない' },
      ]}
      note="⚠ 熱媒（不凍液等）の混入は水質汚染となる"
    />
  )),
  // ===== 給水装置の定義・範囲・給水方式 =====
  ...entry(['ky-kozo-070', 'ky-kozo-187'], () => (
    <SpecTable
      title="給水装置の範囲と所有"
      head={['部分', '該当・所有']}
      rows={[
        { k: '配水管分岐〜給水管', v: '該当。原則として需要者の所有物' },
        { k: 'これに直結する給水用具', v: '該当。原則として需要者の所有物' },
        { k: '受水槽以降の配管・設備', v: '該当しない（建物所有者が管理）' },
      ]}
      note="⚠ 「分岐から、直結する範囲まで」が守備範囲"
    />
  )),
  ...entry(['ky-kozo-098', 'ky-kozo-162'], () => (
    <QuadCompareGrid title="給水方式の比較" items={SUPPLY_METHOD_ITEMS} note="⚠ 建物の規模・用途・停電時対応で方式を選定する" />
  )),
  ...entry(['ky-kozo-099'], () => (
    <SpecTable
      title="給水管の口径決定の考え方"
      head={['条件', '内容']}
      rows={[
        { k: '使用水量', v: '計画使用水量（同時使用水量）を供給できる' },
        { k: '損失水頭', v: '配水管の水圧の範囲内に収まる' },
        { k: '流速', v: '過大とならない（摩耗・騒音・水撃の防止）' },
      ]}
      note="→ 「大きすぎず、小さすぎず」が構造上の要求"
    />
  )),
  // ===== 直結増圧式給水設備 =====
  ...entry(['ky-kozo-071', 'ky-kozo-136', 'ky-kozo-159', 'ky-kozo-173'], () => (
    <SpecTable
      title="直結増圧式給水設備の逆流防止"
      head={['項目', '内容']}
      rows={[
        { k: '設置位置', v: 'ポンプユニットの吸込み側に常設' },
        { k: '適合基準', v: '逆流防止性能基準（必要に応じ負圧破壊性能基準）' },
        { k: 'リスク', v: 'ポンプ停止・断水時に建物側の水が配水管へ逆流' },
      ]}
      note="⚠ 配水管を汚さないことが直結方式の絶対条件"
    />
  )),
  ...entry(['ky-kozo-158'], () => (
    <SpecTable
      title="直結増圧式ポンプユニットの保護機能"
      head={['機能', '目的']}
      rows={[
        { k: '吸込側圧力の検知→自動停止', v: '配水管への影響を防止' },
        { k: '圧力回復時の自動復帰', v: '給水の継続' },
        { k: '逆流防止装置（常設）', v: '配水管の水質保護' },
      ]}
      note="→ 配水管を守ることが制御の主眼"
    />
  )),
  // ===== 受水槽（既存のReceivingTankStructureを活用） =====
  ...entry(['ky-kozo-068', 'ky-kozo-069', 'ky-kozo-160', 'ky-kozo-161'], () => (
    <ReceivingTankStructure title="受水槽の構造と逆流防止" />
  )),
  // ===== 配水管からの分岐・分岐部の施工 =====
  ...entry(['ky-kozo-072', 'ky-kozo-177'], () => (
    <BranchTapDiagram type="saddle" title="サドル分水栓による不断水分岐" />
  )),
  ...entry(['ky-kozo-178'], () => (
    <BranchTapDiagram type="splitTee" title="割T字管による不断水分岐" />
  )),
  // ===== 止水栓・水道メーター・空気弁 =====
  ...entry(['ky-kozo-074', 'ky-kozo-156'], () => (
    <SpecTable
      title="止水栓・仕切弁の要点"
      head={['項目', '内容']}
      rows={[
        { k: 'ボール止水栓', v: '全開時の損失水頭が小さい。開閉が速い' },
        { k: '甲形止水栓', v: '落しこま構造で損失水頭が大きい' },
        { k: '設置箇所', v: '第一止水栓、メーター前後、各系統の分岐部' },
      ]}
      note="⚠ 仕切弁は全開・全閉で使用（流量調整には不適）"
    />
  )),
  ...entry(['ky-kozo-075', 'ky-kozo-155'], () => (
    <SpecTable
      title="水道メーター設置の要点"
      head={['項目', '内容']}
      rows={[
        { k: '向き', v: '流れの方向表示に従って正しく設置' },
        { k: '姿勢', v: '水平に設置（計量精度を確保）' },
        { k: '保護', v: 'メーターボックス等で凍結・荷重から保護' },
      ]}
      note="→ 「向き」「点検性」「凍結・荷重対策」の3点"
    />
  )),
  ...entry(['ky-kozo-076', 'ky-kozo-157'], () => (
    <SpecTable
      title="空気弁・吸排気弁の機能"
      head={['場面', '動作']}
      rows={[
        { k: '通水中', v: '停滞空気を自動的に排出' },
        { k: '排水時・断水時', v: '大気を吸入し負圧による座屈を防止' },
        { k: '設置位置', v: '空気が集まる管路の凸部（最高部）' },
      ]}
      note="→ 「空気は上に集まる」から凸部に付ける"
    />
  )),
  // ===== 流速・材質と水質 =====
  ...entry(['ky-kozo-078', 'ky-kozo-163'], () => (
    <SpecTable
      title="流速が過大な場合の弊害"
      head={['弊害', '内容']}
      rows={[
        { k: '潰食', v: '管内面の摩耗（銅管等の軟らかい管材で注意）' },
        { k: '水撃圧の増大', v: '急閉時の圧力上昇が大きくなる' },
        { k: '損失水頭の増大', v: '流速のおよそ2乗に比例し増加' },
      ]}
      note="→ 設計流速はおおむね毎秒2m以下が目安"
    />
  )),
  // ===== 負圧破壊性能試験（概要）／主任技術者・維持管理 =====
  ...entry(['ky-kozo-080'], () => (
    <SpecTable
      title="性能試験の条件の整理"
      head={['試験', '加えるもの']}
      rows={[
        { k: '耐圧性能試験', v: '1.75MPaの静水圧を1分間' },
        { k: '逆流防止性能試験', v: '低水圧・高水圧の静水圧を各1分間' },
        { k: '負圧破壊性能試験', v: '負圧（-54kPa）を加え水の吸上げを確認' },
      ]}
      note="→ 「何を加える試験か」で区別する"
    />
  )),
  ...entry(['ky-kozo-083', 'ky-kozo-084', 'ky-kozo-181'], () => (
    <SpecTable
      title="主任技術者の役割・維持管理の責任分担"
      head={['担当', '内容']}
      rows={[
        { k: '資機材の確認', v: '性能基準に適合した給水管・給水用具か確認' },
        { k: '施工の管理', v: 'システム基準（配管・防護・凍結防止等）に適合' },
        { k: '維持管理', v: '原則は需要者の責任。事業者は情報提供・指導' },
      ]}
      note="→ モノの確認と施工の管理、その両方が職務"
    />
  )),
  ...entry(['ky-kozo-096'], () => (
    <FlowSteps
      title="異常時の対応手順"
      steps={[
        { label: '止水栓を閉じる', sub: '給水を止め被害拡大を防ぐ' },
        { label: '修繕を手配', sub: '速やかに修繕の措置を講じる' },
        { label: '濁水の排水', sub: '復旧後はしばらく排水してから使用' },
      ]}
      note="⚠ 少量の漏水でも放置は禁物"
    />
  )),
  // ===== さや管ヘッダ工法（既存のSayakanHeaderDiagramを活用） =====
  ...entry(['ky-kozo-095', 'ky-kozo-138', 'ky-kozo-150'], () => (
    <SayakanHeaderDiagram title="さや管ヘッダ工法の構成と特徴" />
  )),
  // ===== 給水栓・水撃対策・パッキン =====
  ...entry(['ky-kozo-179'], () => (
    <SpecTable
      title="給水栓の分類"
      head={['種類', '特徴']}
      rows={[
        { k: '単水栓', v: '水または湯の一方のみを供給。構造が簡単' },
        { k: 'ミキシング式混合水栓', v: 'ハンドルで湯水の割合を調整' },
        { k: 'サーモスタット式混合水栓', v: '設定温度を自動的に保つ' },
      ]}
      note="⚠ 混合水栓では湯水相互の逆流防止（逆止弁）が必要"
    />
  )),
  ...entry(['ky-kozo-185'], () => (
    <SpecTable
      title="ゴム材料（パッキン等）の劣化とその影響"
      head={['部位', '影響']}
      rows={[
        { k: '弁座のパッキン', v: '硬化・変形により逆止機能が低下' },
        { k: '継手部のパッキン', v: 'ひび割れにより漏水が発生' },
        { k: '水栓のこま', v: '摩耗により止水不良・水漏れ' },
      ]}
      note="⚠ 外見からは判断できないため定期点検が必要"
    />
  )),
  // ===== 複合判断（性能基準の組合せ） =====
  ...entry(['ky-kozo-164'], () => (
    <SpecTable
      title="減圧弁に適用される性能基準の組合せ"
      head={['基準', '適用される理由']}
      rows={[
        { k: '耐圧性能', v: '常時水圧がかかる' },
        { k: '水撃限界性能', v: '急閉時に圧力が上昇する' },
        { k: '耐久性能', v: '頻繁に作動する弁類（10万回試験）' },
        { k: '耐寒性能', v: '凍結のおそれのある場所では追加' },
      ]}
      note="⚠ 一つの用具に複数の基準が重ねて適用される"
    />
  )),
  ...entry(['ky-kozo-165'], () => (
    <SpecTable
      title="耐圧性能基準の適用除外まとめ"
      head={['部分', '理由']}
      rows={[
        { k: '最終の止水機構の流出側', v: '通常は水圧がかからない（シャワーヘッド等）' },
        { k: '大気に開放された部分', v: '大気圧式バキュームブレーカの大気開放部' },
        { k: '水受け部と吐水口が一体', v: '構造上加圧されない' },
      ]}
      note="⚠ 常時水圧がかかるかどうかで判断する"
    />
  )),
  ...entry(['ky-kozo-194'], () => (
    <SpecTable
      title="負圧破壊装置の要否の考え方"
      head={['状況', '考え方']}
      rows={[
        { k: '吐水口空間が確保できる', v: 'それ自体が確実な逆流防止手段' },
        { k: '確保できない構造', v: 'バキュームブレーカ等が重要（フラッシュバルブ等）' },
      ]}
      note="→ 「空間で防げるか、器具で防ぐしかないか」で判断"
    />
  )),
  ...entry(['ky-kozo-200'], () => (
    <SpecTable
      title="大便器洗浄弁について確認する基準（複合判断）"
      head={['基準', '適用の理由']}
      rows={[
        { k: '水撃限界性能', v: '急閉止により水撃が生じる' },
        { k: '逆流防止・負圧破壊', v: '便器側からの逆流を防ぐ（バキュームブレーカ併用）' },
        { k: '耐寒性能', v: '凍結のおそれのある場所では追加される' },
      ]}
      note="→ 構造と設置環境の両面から基準を確認する"
    />
  )),
};
