import React from 'react';
import { View } from 'react-native';
import {
  ComparePanel, ThreeWayCompare, FlowSteps, SpecTable, DefenseLayers,
  CombustionRangeBar,
} from './GasSvg';
import { Steps } from './ZukaiSvg';
import {
  SpecBarChart, CeilingHeightChart, CeilingMountClearance, WiringTopologyCompare,
  StairTypesPlan, PressurizationBalance, FireCompartmentTypes, DuctPenetration,
  RiserSystemDiagram, ZoneRingFloors, EmergencyElevatorDiagram, RackWarehouseSP,
  GasDetectorPlacement,
} from './KenchikuBousaiSvg';

/**
 * 建築設備士「防災設備」(subject: 'bousai') 用のクイズ画面SVG図解レジストリ。
 * data/kenchiku/bousai-questions.ts（bousai-001〜bousai-124）および
 * data/kenchiku/bousai-questions-part2.ts（bs2-001〜bs2-232）の全280問に対応する。
 *
 * 他科目を担当するエージェントと並行作業するため diagramRegistry.tsx は編集せず、
 * このファイル単独で `kenchikuBousaiDiagrams` をエクスポートする。
 * 呼び出し側（diagramRegistry.tsx）で REGISTRY にスプレッド展開して統合する想定。
 */

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

/** bs2-001 のような3桁連番IDを範囲で生成する。 */
function range(prefix: string, start: number, end: number): string[] {
  const ids: string[] = [];
  for (let i = start; i <= end; i++) ids.push(`${prefix}-${String(i).padStart(3, '0')}`);
  return ids;
}

export const kenchikuBousaiDiagrams: Record<string, () => React.ReactNode> = {
  // ===================================================================
  // bousai-001〜024（基礎）
  // ===================================================================
  ...entry(['bousai-001'], () => (
    <ThreeWayCompare
      title="感知器の3系統"
      panels={[
        { head: '熱感知器', items: ['差動式スポット型', '定温式スポット型'], color: '#D32F2F' },
        { head: '煙感知器', items: ['光電式スポット型', 'イオン化式スポット型'], color: '#1E5FBE' },
        { head: '炎感知器', items: ['紫外線式', '赤外線式'], color: '#E65100' },
      ]}
      note="⚠ 光電式は煙の散乱光を検出する。紫外線検出は炎感知器"
    />
  )),
  ...entry(['bousai-002'], () => (
    <SpecBarChart
      title="地区音響装置と発信機の距離基準"
      rows={[
        { label: '地区音響装置', value: 25, valueLabel: '水平距離25m以下・90dB以上' },
        { label: '発信機', value: 50, valueLabel: '歩行距離50m以下' },
      ]}
      unit="m"
      note="⚠「水平距離25m＝ベル」「歩行距離50m＝発信機」"
    />
  )),
  ...entry(['bousai-003'], () => (
    <SpecTable
      title="スプリンクラー方式の適材適所"
      head={['方式', '適用場所']}
      rows={[
        { k: '閉鎖型湿式', v: '一般の事務所ビル' },
        { k: '閉鎖型乾式', v: '凍結のおそれのある寒冷地' },
        { k: '閉鎖型予作動式', v: '電算機室・通信機械室（水損回避）' },
        { k: '開放型', v: '劇場の舞台部等（急速延焼空間）' },
      ]}
      note="⚠ ホテル客室等の居室系には閉鎖型湿式を用いる"
    />
  )),
  ...entry(['bousai-004'], () => (
    <SpecTable
      title="放水性能の比較"
      head={['設備', '放水圧力・放水量']}
      rows={[
        { k: 'SPヘッド（標準型）', v: '0.1MPa以上・80L/min以上' },
        { k: '屋内消火栓1号', v: '0.17MPa以上・130L/min以上' },
        { k: '屋内消火栓2号', v: '0.25MPa以上・60L/min以上' },
      ]}
      note="⚠ 水源水量1.6m³は「80L/min×20分」から導かれる"
    />
  )),
  ...entry(['bousai-005'], () => (
    <SpecBarChart
      title="屋内消火栓の3類型（警戒距離）"
      rows={[
        { label: '1号消火栓', value: 25, valueLabel: '25m・130L/min・工場OK', color: '#1E5FBE' },
        { label: '易操作性1号', value: 25, valueLabel: '25m・130L/min・1人操作', color: '#2E7D32' },
        { label: '2号消火栓', value: 15, valueLabel: '15m・60L/min・工場不可', color: '#E65100' },
      ]}
      unit="m"
      note="⚠ 2号消火栓は放水量が小さく工場・倉庫には設置不可"
    />
  )),
  ...entry(['bousai-006'], () => (
    <SpecBarChart
      title="非常電源の容量比較（継続時間）"
      rows={[
        { label: '誘導灯', value: 20, valueLabel: '20分（大規模60分）', color: '#1E5FBE' },
        { label: '非常用照明', value: 30, valueLabel: '30分（建築基準法）', color: '#2E7D32' },
        { label: '自火報', value: 10, valueLabel: '10分', color: '#E65100' },
      ]}
      unit="分"
      note="⚠ 誘導灯20分・非常用照明30分・自火報10分を混同しない"
    />
  )),
  ...entry(['bousai-007'], () => (
    <CombustionRangeBar
      title="排煙口 手動開放装置の設置高さ"
      gases={[
        { name: '壁付け', lower: 0.8, upper: 1.5, color: '#1E5FBE' },
        { name: '天井吊り', lower: 1.8, upper: 1.8, color: '#E65100' },
      ]}
    />
  )),
  ...entry(['bousai-008'], () => (
    <DuctPenetration
      title="防火ダンパー 温度ヒューズの作動温度"
      fdTemps={[
        { label: '一般換気系統', temp: 72, color: '#1E5FBE' },
        { label: '厨房排気系統', temp: 120, color: '#E65100' },
        { label: '排煙系統', temp: 280, color: '#D32F2F' },
      ]}
      pipeNote="排煙系統は火災時も機能を維持する必要があるため最も高温に設定される"
    />
  )),
  ...entry(['bousai-009'], () => (
    <SpecTable
      title="非常用の照明装置（建築基準法）の要点"
      head={['項目', '基準']}
      rows={[
        { k: '照度', v: '1lx以上（蛍光灯・LEDは2lx以上）' },
        { k: '予備電源', v: '無充電で30分間継続点灯' },
        { k: '免除対象', v: '住戸・病室・学校の教室等' },
      ]}
    />
  )),
  ...entry(['bousai-010'], () => (
    <DefenseLayers
      title="CO₂（二酸化炭素）消火設備の安全対策"
      layers={[
        { name: '検知', desc: '感知器で火災を検知', color: '#1E5FBE' },
        { name: '放出前警報', desc: '音響・光で在室者に退避を促す', color: '#2E7D32' },
        { name: '起動遅延', desc: '20秒以上の遅延で退避時間を確保', color: '#E65100' },
        { name: '放出・区画閉鎖', desc: '常時人がいない区画に限定して放出', color: '#D32F2F' },
      ]}
    />
  )),
  ...entry(['bousai-011'], () => (
    <CeilingMountClearance
      title="煙感知器の取付け離隔"
      belowCeiling="0.6m以内"
      fromWall="0.6m以上"
      fromOutlet="1.5m以上"
    />
  )),
  ...entry(['bousai-012'], () => (
    <SpecTable
      title="消防設備の点検・報告の周期"
      head={['項目', '周期']}
      rows={[
        { k: '機器点検', v: '6か月ごと' },
        { k: '総合点検', v: '1年ごと' },
        { k: '報告（特定防火対象物）', v: '1年ごと' },
        { k: '報告（非特定防火対象物）', v: '3年ごと' },
      ]}
    />
  )),
  ...entry(['bousai-013'], () => (
    <FlowSteps
      title="非火災報対策の考え方"
      steps={[
        { label: '環境調査', sub: '室の用途・温度変化を確認' },
        { label: '感知器選定', sub: '環境に応じた種別を選ぶ' },
        { label: '受信機選定', sub: '蓄積機能付きを採用' },
        { label: '非火災報低減', sub: '感知器削減は逆効果' },
      ]}
    />
  )),
  ...entry(['bousai-014'], () => (
    <SpecTable
      title="補助散水栓の位置づけ"
      head={['項目', '内容']}
      rows={[
        { k: '使用者', v: '在館者による初期消火（屋内消火栓に類似）' },
        { k: '役割', v: 'SPヘッドの未警戒部分を補完' },
      ]}
    />
  )),
  ...entry(['bousai-015'], () => (
    <SpecTable
      title="屋外消火栓設備の役割"
      head={['項目', '内容']}
      rows={[
        { k: '警戒範囲', v: '建物外周部＝1・2階＋延焼防止' },
        { k: '接続口の位置', v: '低い位置に設置' },
      ]}
    />
  )),
  ...entry(['bousai-016'], () => (
    <StairTypesPlan
      title="避難階段の種類"
      types={[
        { name: '屋内避難階段', desc: '建物内部の階段室' },
        { name: '屋外避難階段', desc: '建物外部に設ける階段' },
        { name: '特別避難階段', desc: '付室付き（防煙性能が高い）', hasAnteroom: true },
      ]}
    />
  )),
  ...entry(['bousai-017'], () => (
    <SpecTable
      title="自然排煙（排煙口）の技術基準"
      head={['項目', '基準']}
      rows={[
        { k: '有効開口面積', v: '防煙区画の床面積の1/50以上' },
        { k: '設置位置', v: '天井付近（天井から80cm以内）' },
      ]}
    />
  )),
  ...entry(['bousai-018'], () => (
    <FireCompartmentTypes
      title="防火区画の種類"
      types={[
        { name: '面積区画', desc: '一定面積ごとに区画し延焼範囲を限定（水平）', color: '#1E5FBE' },
        { name: '高層区画', desc: '高層部分をより厳しい基準で区画（水平）', color: '#2E7D32' },
        { name: '竪穴区画', desc: '階段・EV昇降路等の縦方向の延焼を防止（垂直）', color: '#E65100' },
        { name: '異種用途区画', desc: '用途が異なる部分間を区画', color: '#6A1B9A' },
      ]}
    />
  )),
  ...entry(['bousai-019'], () => (
    <SpecTable
      title="耐震クラスの考え方"
      head={['項目', '内容']}
      rows={[
        { k: '基本原則', v: '人命・二次災害への影響が大きい設備ほど高クラス' },
        { k: '代表例', v: '受水槽・消火ポンプ等は上位クラスを適用' },
      ]}
    />
  )),
  ...entry(['bousai-020'], () => (
    <SpecTable
      title="非常電源専用受電設備の位置づけ"
      head={['項目', '内容']}
      rows={[
        { k: '電源方式', v: '商用電源の専用回路' },
        { k: '弱点', v: '停電時には機能しない' },
        { k: '適用', v: '小規模防火対象物に限定' },
      ]}
    />
  )),
  ...entry(['bousai-021'], () => (
    <FlowSteps
      title="防火管理者選任の流れ"
      steps={[
        { label: '管理権原者', sub: '防火管理の責任者' },
        { label: '有資格者を選任', sub: '甲種・乙種防火管理講習修了者等' },
        { label: '消防署長等へ届出', sub: '選任を届け出る' },
      ]}
    />
  )),
  ...entry(['bousai-022'], () => (
    <WiringTopologyCompare
      title="P型とR型（自動火災報知設備）の違い"
      left={{ label: 'P型', desc: '感知器ごとに共通信号線で個別配線', note: '配線本数が多い' }}
      right={{ label: 'R型', desc: 'アドレス信号を1本の伝送線で共用', note: '配線本数が少ない' }}
    />
  )),
  ...entry(['bousai-023'], () => (
    <SpecBarChart
      title="消火器の設置基準"
      rows={[{ label: '消火器', value: 20, valueLabel: '歩行距離20m以下ごと' }]}
      unit="m"
    />
  )),
  ...entry(['bousai-024'], () => (
    <ThreeWayCompare
      title="特別避難階段の付室（防煙対策）"
      panels={[
        { head: '自然排煙', items: ['外気に開放する開口を確保'], color: '#1E5FBE' },
        { head: '機械排煙', items: ['排煙機により強制排出'], color: '#2E7D32' },
        { head: '加圧防排煙', items: ['付室を加圧し煙の侵入を防止'], color: '#E65100' },
      ]}
      note="⚠ 付室は階段室と別区画とする"
    />
  )),

  // ===================================================================
  // bousai-101〜124（応用）
  // ===================================================================
  ...entry(['bousai-101'], () => (
    <CeilingHeightChart
      title="高天井と感知器の適用範囲"
      types={[
        { name: '熱感知器', maxHeight: 8, color: '#D32F2F' },
        { name: '煙感知器', maxHeight: 15, color: '#1E5FBE' },
        { name: '光電式分離型', maxHeight: 20, color: '#2E7D32' },
        { name: '炎感知器', maxHeight: 24, ok: true, color: '#E65100' },
      ]}
      targetHeight={22}
      note="⚠ 22mの高天井では炎感知器のみが有効"
    />
  )),
  ...entry(['bousai-102'], () => (
    <FlowSteps
      title="R型システムの弱点対策"
      steps={[
        { label: '受信機', sub: '中央で監視' },
        { label: '伝送線', sub: '多数の感知器を接続' },
        { label: '断線リスク', sub: '先の感知器が全滅する恐れ' },
        { label: '対策', sub: 'ループ化・断線監視機能' },
      ]}
    />
  )),
  ...entry(['bousai-103'], () => (
    <Steps
      title="SP水源水量の計算"
      steps={[
        '基準個数を確認：百貨店・11階以上の階＝15個',
        '基準水量：1.6m³（＝80L/min×20分）',
        '計算：15個×1.6m³＝24m³ ✓',
      ]}
    />
  )),
  ...entry(['bousai-104'], () => (
    <Steps
      title="排煙機容量の計算"
      steps={[
        '2以上の防煙区画を同時に負担する場合の能力：2m³/(min・m²)',
        '対象は「最大の防煙区画」の面積（合計面積ではない）',
        '計算：500m²×2m³/(min・m²)＝1,000m³/min ✓',
      ]}
    />
  )),
  ...entry(['bousai-105'], () => (
    <PressurizationBalance title="加圧防排煙のバランス" />
  )),
  ...entry(['bousai-106'], () => (
    <RiserSystemDiagram
      title="連結送水管の構成"
      interval={50}
      boosterAbove={70}
      extra="放水口は3階以上の各階に設置し、70m超の建物にはブースターポンプを設ける"
    />
  )),
  ...entry(['bousai-107'], () => (
    <DuctPenetration
      title="防火区画貫通部の処理（配管・ダクト）"
      fdTemps={[
        { label: '一般換気系統', temp: 72, color: '#1E5FBE' },
        { label: '厨房排気系統', temp: 120, color: '#E65100' },
        { label: '排煙系統', temp: 280, color: '#D32F2F' },
      ]}
      pipeNote="配管：すき間をモルタル等で充填し、両側1m以上は不燃材の管とする"
    />
  )),
  ...entry(['bousai-108'], () => (
    <SpecTable
      title="耐震クラスの選定"
      head={['クラス', '対象']}
      rows={[
        { k: 'S・A', v: '防災上重要な設備（受水槽・消火ポンプ・自家発電設備）' },
        { k: 'B', v: '一般設備' },
        { k: '留意点', v: '上層階ほど設計震度が大きくなる' },
      ]}
    />
  )),
  ...entry(['bousai-109'], () => (
    <SpecTable
      title="非常電源の要件"
      head={['電源', '要件']}
      rows={[
        { k: '自家発電設備', v: '40秒以内に電圧確立' },
        { k: '蓄電池設備', v: '無瞬断で切替' },
        { k: 'SP系統', v: '30分以上作動できる容量' },
      ]}
    />
  )),
  ...entry(['bousai-110'], () => (
    <ZoneRingFloors title="区分鳴動の範囲" />
  )),
  ...entry(['bousai-111'], () => (
    <ComparePanel
      title="避難器具の適応（用途別）"
      left={{ head: '病院等', items: ['すべり台', '救助袋（介助避難）'] }}
      right={{ head: '事務所等', items: ['避難はしご', '緩降機（自力避難）'] }}
      note="自力避難が困難な施設では介助避難向けの器具を選定する"
    />
  )),
  ...entry(['bousai-112'], () => (
    <EmergencyElevatorDiagram title="非常用エレベーターの位置づけ" />
  )),
  ...entry(['bousai-113'], () => (
    <RackWarehouseSP title="ラック式倉庫スプリンクラーの特徴" />
  )),
  ...entry(['bousai-114'], () => (
    <FlowSteps
      title="排煙の給排気バランス"
      steps={[
        { label: '給気', sub: '排煙区画に外気を導入' },
        { label: '排気', sub: '排煙機等で煙を排出' },
        { label: 'バランス安定', sub: '大規模空間で特に重要' },
      ]}
    />
  )),
  ...entry(['bousai-115'], () => (
    <SpecTable
      title="竪穴区画 緩和の考え方"
      head={['要件', '内容']}
      rows={[
        { k: '階数・用途', v: '一定の条件を満たす場合' },
        { k: 'SP設置等', v: '自動消火設備の設置等により緩和されうる' },
      ]}
    />
  )),
  ...entry(['bousai-116'], () => (
    <ComparePanel
      title="蓄積式とアナログ式"
      left={{ head: '蓄積式', items: ['一定時間後に発報', '非火災報を低減'] }}
      right={{ head: 'アナログ式', items: ['検出値を送信', '受信機で段階的に判断'] }}
    />
  )),
  ...entry(['bousai-117'], () => (
    <ThreeWayCompare
      title="泡消火薬剤 混合方式の種類"
      panels={[
        { head: 'ポンプ式', items: ['薬剤ポンプで加圧混合'], color: '#1E5FBE' },
        { head: 'ライン式', items: ['水流によるベンチュリ効果で混合'], color: '#2E7D32' },
        { head: 'プレッシャー式', items: ['加圧水で薬剤を押し出して混合'], color: '#E65100' },
      ]}
    />
  )),
  ...entry(['bousai-118'], () => (
    <SpecTable
      title="非常用進入口の目的"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '消防隊の外部からの進入用（避難用ではない）' },
        { k: '緩和', v: '代替進入口の設置で緩和されうる' },
      ]}
    />
  )),
  ...entry(['bousai-119'], () => (
    <SpecTable
      title="特定天井の考え方"
      head={['項目', '内容']}
      rows={[
        { k: '対象', v: '高さ・面積等が基準を超える天井' },
        { k: '背景', v: '脱落時の人的被害リスクが大きい' },
        { k: '対策', v: '脱落防止の構造方法等が必要' },
      ]}
    />
  )),
  ...entry(['bousai-120'], () => (
    <SpecTable
      title="非常電源専用受電設備の適用範囲"
      head={['規模', '対応']}
      rows={[
        { k: '小規模施設', v: '非常電源専用受電設備で対応可' },
        { k: '大規模施設', v: '自家発電設備等が必要' },
      ]}
    />
  )),
  ...entry(['bousai-121'], () => (
    <SpecTable
      title="防火対象物点検の位置づけ"
      head={['項目', '内容']}
      rows={[
        { k: '対象', v: '防火管理体制・避難施設等を含む総合点検' },
        { k: '結果表示', v: '基準適合で点検済証を表示できる' },
      ]}
    />
  )),
  ...entry(['bousai-122'], () => (
    <SpecTable
      title="無線式感知器システムの特徴"
      head={['項目', '内容']}
      rows={[
        { k: '利点', v: '無線伝送で配線を省略、既存建物の改修に有利' },
        { k: '留意点', v: '電波法上の規制・電池管理に注意' },
      ]}
    />
  )),
  ...entry(['bousai-123'], () => (
    <FlowSteps
      title="排煙口と空調ダンパーの連動"
      steps={[
        { label: '排煙口作動', sub: '当該防煙区画の排煙口が開く' },
        { label: '空調ダンパー閉鎖', sub: '当該区画の空調を遮断' },
        { label: '排煙効果維持', sub: '誤流入による効果低下を防止' },
      ]}
    />
  )),
  ...entry(['bousai-124'], () => (
    <SpecTable
      title="統括防火管理者の役割"
      head={['項目', '内容']}
      rows={[
        { k: '選任契機', v: '管理権原が複数に分かれる建物' },
        { k: '役割', v: '建物全体の防火管理を統括' },
      ]}
    />
  )),

  // ===================================================================
  // bs2-001〜232（part2：8問ずつ同一テーマ）
  // ===================================================================
  ...entry(range('bs2', 1, 8), () => (
    <ThreeWayCompare
      title="感知器選定の要点"
      panels={[
        { head: '炎感知器', items: ['紫外線・赤外線を検出', '高天井向き'], color: '#E65100' },
        { head: 'イオン化式', items: ['イオン電流の変化を検出', '煙感知器の一種'], color: '#1E5FBE' },
        { head: '定温式', items: ['厨房等に適する', '差動式は非火災報のおそれ'], color: '#D32F2F' },
      ]}
      note="⚠ 設置場所の天井高・用途に応じた種別選定が必要"
    />
  )),
  ...entry(range('bs2', 9, 16), () => (
    <SpecTable
      title="警戒区域の要点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '火災発生箇所の識別性確保' },
        { k: '面積・辺長', v: '上限の目安あり（過大な区域は不可）' },
        { k: 'たて穴区画', v: '独立した警戒区域とするのが原則' },
        { k: '総合操作盤', v: '大規模建物の防災設備を集中監視' },
      ]}
    />
  )),
  ...entry(range('bs2', 17, 24), () => (
    <SpecTable
      title="スプリンクラーヘッドの要点"
      head={['項目', '内容']}
      rows={[
        { k: '配置', v: '水平距離基準に基づき配置' },
        { k: '標示温度', v: '設置場所の温度条件に応じ選定' },
        { k: '予作動式', v: '感知器連動で誤放水対策' },
        { k: '補助散水栓', v: '散水の死角を補完' },
      ]}
    />
  )),
  ...entry(range('bs2', 25, 32), () => (
    <SpecTable
      title="消火器の要点"
      head={['項目', '内容']}
      rows={[
        { k: '適応火災種別', v: '普通・油・電気火災等で選定が必要' },
        { k: '粉末消火器', v: '負触媒作用等で幅広い火災に対応' },
        { k: '設置間隔', v: '歩行距離基準に基づき配置' },
        { k: '点検・維持管理', v: '経年劣化への対応が必要' },
      ]}
    />
  )),
  ...entry(range('bs2', 33, 40), () => (
    <SpecTable
      title="屋内消火栓の要点"
      head={['項目', '内容']}
      rows={[
        { k: '1号消火栓', v: '放水量が多く複数人操作を想定' },
        { k: '2号消火栓', v: '1人操作向け・放水量が小さい' },
        { k: '消火栓箱', v: 'ホース・ノズル・バルブ・起動装置を収納' },
        { k: '非常電源', v: '停電時のポンプ稼働に必須' },
      ]}
    />
  )),
  ...entry(range('bs2', 41, 48), () => (
    <SpecTable
      title="排煙設備の要点"
      head={['項目', '内容']}
      rows={[
        { k: '特別避難階段附室', v: '煙侵入防止の配慮が重要（加圧防排煙等）' },
        { k: '防煙区画', v: '防煙垂れ壁等で煙の拡散を抑制' },
        { k: '排煙口', v: '自動起動＋手動開放装置を併設' },
        { k: '意義', v: '避難・消火活動の安全確保に直結' },
      ]}
    />
  )),
  ...entry(range('bs2', 49, 56), () => (
    <SpecTable
      title="防火戸・防火ダンパーの要点"
      head={['項目', '内容']}
      rows={[
        { k: '防火戸', v: '常時開放式（連動閉鎖）／常時閉鎖式' },
        { k: '維持管理', v: '閉鎖障害となる物品放置に注意' },
        { k: '防火ダンパー', v: 'ダクト経由の延焼防止が目的' },
        { k: '温度ヒューズ', v: '所定温度で溶断しダンパーを閉鎖' },
      ]}
    />
  )),
  ...entry(range('bs2', 57, 64), () => (
    <SpecTable
      title="点検・報告制度の要点"
      head={['項目', '内容']}
      rows={[
        { k: '点検種別', v: '機器点検／総合点検' },
        { k: '点検結果の報告', v: '定められた期間ごとに消防機関へ報告' },
        { k: '点検実施者', v: '有資格者が行う場合がある' },
        { k: '不備発見時', v: '是正措置（改修）が必要' },
      ]}
    />
  )),
  ...entry(range('bs2', 65, 72), () => (
    <FlowSteps
      title="防火管理者制度の要点"
      steps={[
        { label: '選任', sub: '管理権原者が選任' },
        { label: '資格', sub: '甲種・乙種防火管理講習修了等' },
        { label: '業務', sub: '消防計画作成・避難訓練・設備監督' },
        { label: '届出', sub: '消防計画の届出が求められる場合あり' },
      ]}
    />
  )),
  ...entry(range('bs2', 73, 80), () => (
    <SpecTable
      title="避難器具の要点"
      head={['項目', '内容']}
      rows={[
        { k: '種類', v: '避難はしご・緩降機・救助袋等' },
        { k: '緩降機', v: '調速器で自重降下速度を一定に制御' },
        { k: '設置基準', v: '収容人員・用途・階数に応じて規定' },
        { k: '降下経路', v: '物品放置の防止が重要' },
      ]}
    />
  )),
  ...entry(range('bs2', 81, 88), () => (
    <SpecTable
      title="非常電源・非常コンセントの要点"
      head={['項目', '内容']}
      rows={[
        { k: '非常電源の種類', v: '専用受電設備・自家発電・蓄電池等' },
        { k: '非常コンセント', v: '消防隊の活動支援が目的（一般用ではない）' },
        { k: '容量・継続時間', v: '設備種類ごとに基準あり' },
        { k: '専用受電設備', v: '常用系統と分離し信頼性を確保' },
      ]}
    />
  )),
  ...entry(range('bs2', 89, 96), () => (
    <SpecTable
      title="防火対象物・設置単位の要点"
      head={['項目', '内容']}
      rows={[
        { k: '用途区分', v: '用途区分ごとに異なる設備基準が適用' },
        { k: '複合用途防火対象物', v: '用途部分＋建物全体の基準の両方が適用' },
        { k: '設置基準の面積等', v: '設備種類ごとに個別に規定' },
        { k: '遡及適用', v: '一部設備は改正後基準が既存にも適用されうる' },
      ]}
    />
  )),
  ...entry(range('bs2', 97, 104), () => (
    <ComparePanel
      title="住宅用火災警報器の要点"
      left={{ head: '煙式', items: ['寝室向き', '早期発見に有利'] }}
      right={{ head: '熱式', items: ['台所向き', '非火災報対策'] }}
      note="電池交換・作動確認が必要。特定小規模施設用自動火災報知設備は小規模施設向けの簡易構成"
    />
  )),
  ...entry(range('bs2', 105, 112), () => (
    <RiserSystemDiagram
      title="連結送水管・連結散水設備の要点"
      interval={50}
      boosterAbove={70}
      extra="連結散水設備は地階・地下街の消防活動支援用。放水口は階段室付近等に設置"
    />
  )),
  ...entry(range('bs2', 113, 120), () => (
    <SpecTable
      title="泡・不活性ガス消火設備の要点"
      head={['項目', '内容']}
      rows={[
        { k: '泡消火設備', v: '油火災に適する（窒息・冷却効果）' },
        { k: '不活性ガス消火設備', v: '酸欠状態にして消火（人体への安全対策必須）' },
        { k: '放出前警報・遅延装置', v: '在室者の退避のため重要' },
      ]}
    />
  )),
  ...entry(range('bs2', 121, 128), () => (
    <SpecTable
      title="非常放送設備の要点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '火災発生の周知・避難誘導' },
        { k: '兼用方式', v: '業務放送等との兼用も可（非常時優先制御）' },
        { k: '感知器連動', v: '自動的な警報放送が可能' },
        { k: 'スピーカー配置', v: '音圧・配置間隔に配慮' },
      ]}
    />
  )),
  ...entry(range('bs2', 129, 136), () => (
    <SpecTable
      title="耐震対策の要点"
      head={['項目', '内容']}
      rows={[
        { k: '配管・ダクト', v: '耐震支持金物・ブレース等が必要' },
        { k: 'エキスパンションジョイント部', v: '可とう継手で変位を吸収' },
        { k: '水槽類', v: 'アンカーボルト等で床に緊結' },
        { k: '重量機器', v: '転倒・移動防止の固定が必要' },
      ]}
    />
  )),
  ...entry(range('bs2', 137, 144), () => (
    <GasDetectorPlacement
      title="ガス漏れ火災警報設備の要点"
      heavierThanAir={false}
      gasName="都市ガス等"
      note="ガスの比重に応じ、天井付近（軽いガス）／床面付近（重いガス）に検知器を設置する"
    />
  )),
  ...entry(range('bs2', 145, 152), () => (
    <FireCompartmentTypes
      title="面積区画・高層区画の要点"
      types={[
        { name: '面積区画', desc: '一定面積ごとに区画し被害範囲を限定', color: '#1E5FBE' },
        { name: '高層区画', desc: '高層部分はより厳格な基準が適用される場合あり', color: '#2E7D32' },
        { name: '緩和', desc: '自動消火設備の設置等により区画基準が緩和されうる', color: '#E65100' },
        { name: '区画材', desc: '所定の耐火性能が必要', color: '#6A1B9A' },
      ]}
    />
  )),
  ...entry(range('bs2', 153, 160), () => (
    <SpecTable
      title="危険物施設の要点"
      head={['項目', '内容']}
      rows={[
        { k: '設備・構造基準', v: '危険物の種類・数量により異なる' },
        { k: '適応消火設備', v: '性質に応じて選定（泡消火設備等）' },
        { k: '危険物取扱者', v: '資格者による取扱い・立会いが必要な場合あり' },
        { k: '保管', v: '温度管理等、性質に応じた配慮が必要' },
      ]}
    />
  )),
  ...entry(range('bs2', 161, 168), () => (
    <DefenseLayers
      title="ガス系消火設備の安全対策の要点"
      layers={[
        { name: '放出前警報', desc: '音響・光で退避を促す', color: '#1E5FBE' },
        { name: 'クロスゾーニング', desc: '複数感知器の連動で誤放出を防止', color: '#2E7D32' },
        { name: '手動起動装置', desc: '誤操作防止構造', color: '#E65100' },
        { name: '標識掲示', desc: '在室者・関係者への周知が必要', color: '#D32F2F' },
      ]}
    />
  )),
  ...entry(range('bs2', 169, 176), () => (
    <SpecTable
      title="設置維持命令・違反対応の要点"
      head={['項目', '内容']}
      rows={[
        { k: '関係者の維持義務', v: '設置後も基準適合を維持する義務' },
        { k: '指導・命令', v: '基準不適合時に行われうる' },
        { k: '点検・整備未実施', v: '改善要求の対象' },
        { k: '重大な不備', v: '使用制限等の強い措置もありうる' },
      ]}
    />
  )),
  ...entry(range('bs2', 177, 184), () => (
    <SpecTable
      title="スプリンクラー水源・加圧送水装置の要点"
      head={['項目', '内容']}
      rows={[
        { k: '水源', v: '放水継続時間分の有効水量を確保' },
        { k: 'ポンプ能力', v: '最も不利な条件のヘッドを基準に選定' },
        { k: '非常電源', v: '停電時のポンプ稼働に必要' },
        { k: '起動用水圧開閉装置', v: '圧力低下の検知で自動起動' },
      ]}
    />
  )),
  ...entry(range('bs2', 185, 192), () => (
    <SpecTable
      title="排煙機・排煙風道の要点"
      head={['項目', '内容']}
      rows={[
        { k: '排煙機', v: '機械排煙方式の主要機器' },
        { k: '排煙ダクト', v: '耐熱性能への配慮が必要' },
        { k: '非常電源', v: '停電時の排煙機作動に必要' },
        { k: '連動', v: '排煙口開放と排煙機起動の連動が一般的' },
      ]}
    />
  )),
  ...entry(range('bs2', 193, 200), () => (
    <SpecTable
      title="無線通信補助設備・防災センターの要点"
      head={['項目', '内容']}
      rows={[
        { k: '無線通信補助設備', v: '消防隊無線の通信補助（地下街等）' },
        { k: '接続端子', v: '消防隊の無線機接続用' },
        { k: '防災センター', v: '監視・操作機能の集約が一般的' },
        { k: '大規模建物', v: '複数の消防活動支援設備を組合せ整備' },
      ]}
    />
  )),
  ...entry(range('bs2', 201, 208), () => (
    <SpecTable
      title="BCP対策の要点"
      head={['項目', '内容']}
      rows={[
        { k: '重要負荷への電力供給', v: '自家発電・蓄電池等で確保' },
        { k: '水源確保', v: '受水槽容量・代替水源の検討' },
        { k: '免震・制振', v: '設備損傷リスクの低減に寄与' },
        { k: '燃料備蓄量', v: '必要な運転継続時間を踏まえて計画' },
      ]}
    />
  )),
  ...entry(range('bs2', 209, 216), () => (
    <SpecTable
      title="非常用進入口の要点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '消防隊の進入・消火救助活動' },
        { k: '標識', v: '赤色灯等で識別可能にする' },
        { k: '設置間隔', v: '消防活動効率を踏まえた基準あり' },
        { k: '代替進入口', v: '要件を満たせば代替可能' },
      ]}
    />
  )),
  ...entry(range('bs2', 217, 224), () => (
    <SpecTable
      title="防炎規制の要点"
      head={['項目', '内容']}
      rows={[
        { k: '対象', v: 'カーテン・じゅうたん・どん帳・舞台幕等' },
        { k: '防炎表示', v: '防炎性能を示すラベル等' },
        { k: '防炎性能', v: '燃えにくさの性能（不燃とは異なる）' },
        { k: '対象施設', v: '高層建築物・地下街・劇場等' },
      ]}
    />
  )),
  ...entry(range('bs2', 225, 232), () => (
    <SpecTable
      title="消防用水・防火水槽の要点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '大規模建物の消火活動用水利確保' },
        { k: '設置位置', v: '消防車が取水しやすい位置が望ましい' },
        { k: '水量基準', v: '規模・用途に応じて定められる' },
        { k: '耐震性', v: '地震時にも使用できることへの配慮' },
      ]}
    />
  )),
};
