import React from 'react';
import { FlowSteps } from './GasSvg';
import { SpecTable3, RangeScale, AirDuctLayout } from './ShoboKikakuSvg';
import { SpecBarChart, GasDetectorPlacement, ZoneRingFloors, RiserSystemDiagram } from './KenchikuBousaiSvg';
import { PumpSystemSchematic, SprinklerHeadMechanism, SprinklerMountTypes } from './ShoboKozokSvg';
import { DelugeSystemDiagram } from './KenchikuKyuhaisuiSvg';
import {
  C,
  InstrumentPanel, TestToolDiagram, DetectorCutaway, WiringPatternDiagram,
  ReceiverPanelDiagram, SenderBoxCompare, DistributedTypeCompare, ValveCutaway,
  FoamMixingDiagram, WarningZoneDiagram, FloorZoneCalcDiagram, EnvSelectTable,
  DetectionAreaCalcDiagram, CommonWireCountDiagram, WiringBundleDiagram,
  CableHatchDiagram, BeamPathDiagram, ExtinguisherCutaway, FireClassLabels,
  CurrentTransformerDiagram, EmergencyOutletDiagram, OutdoorHydrantBoxDiagram,
  PackagedExtinguishingDiagram, SystemSymbolsDiagram, LinearCoverageCalcDiagram,
  EvacSignCompare, SprinklerCoverageCompare, FoamHeadDiagram, FlowSwitchCutaway,
  LeakyCoaxCableDiagram, SmokeExhaustDiagram, TotalHeadCalcDiagram,
  SquareSpacingDiagram, PortablePumpDiagram,
} from './ShoboJitsugiSvg';

/**
 * 消防設備士 甲種「実技（鑑別等・製図）」（id prefix: sb-jitsugi）専用の図解レジストリ。
 * diagramRegistry.tsx の REGISTRY には組み込まず、このファイル単体で
 * Record<問題ID, () => React.ReactNode> をエクスポートする。
 */

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const shoboJitsugiDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 測定器の鑑別 (001-003) =====
  ...entry(['sb-jitsugi-001'], () => (
    <InstrumentPanel kind="insulation" title="絶縁抵抗計の外観"
      note="⚠ 内部で直流の高電圧を発生させ、単位はMΩ（メガオーム）" />
  )),
  ...entry(['sb-jitsugi-002'], () => (
    <InstrumentPanel kind="earth" title="接地抵抗計の外観（3極法）"
      note="⚠ 補助接地棒2本（E-P-C）を一直線に打ち込んで測定する" />
  )),
  ...entry(['sb-jitsugi-003'], () => (
    <InstrumentPanel kind="multimeter" title="回路計（テスタ）の外観"
      note="⚠ 電圧・抵抗・導通を切替えて測る日常の点検器具" />
  )),

  // ===== 感知器の作動試験器具 (004-008) =====
  ...entry(['sb-jitsugi-004'], () => (
    <TestToolDiagram kind="heat" title="加熱試験器（熱感知器の作動試験）" />
  )),
  ...entry(['sb-jitsugi-005'], () => (
    <TestToolDiagram kind="smoke" title="加煙試験器（煙感知器の作動試験）" />
  )),
  ...entry(['sb-jitsugi-006'], () => (
    <TestToolDiagram kind="dimfilter" title="光電式分離型感知器の機能試験（減光フィルタ）" />
  )),
  ...entry(['sb-jitsugi-007'], () => (
    <TestToolDiagram kind="airtube" title="差動式分布型（空気管式）の試験器具" />
  )),
  ...entry(['sb-jitsugi-008'], () => (
    <TestToolDiagram kind="meterrelay" title="差動式分布型（熱電対式）の試験器具" />
  )),

  // ===== 感知器の内部構造 (009-011) =====
  ...entry(['sb-jitsugi-009'], () => (
    <DetectorCutaway kind="diaphragm" title="差動式スポット型感知器の内部構造" />
  )),
  ...entry(['sb-jitsugi-010'], () => (
    <DetectorCutaway kind="bimetal" title="定温式スポット型感知器の内部構造" />
  )),
  ...entry(['sb-jitsugi-011'], () => (
    <DetectorCutaway kind="photoelectric" title="光電式スポット型（散乱光式）の内部構造" />
  )),

  // ===== 受信機・発信機・中継器 (012-015) =====
  ...entry(['sb-jitsugi-012'], () => (
    <WiringPatternDiagram mode="send_resistor" title="終端抵抗の役割（送り配線の末端）" />
  )),
  ...entry(['sb-jitsugi-013'], () => (
    <ReceiverPanelDiagram highlight="continuity" title="P型1級受信機の試験スイッチ" />
  )),
  ...entry(['sb-jitsugi-014', 'sb-jitsugi-041'], () => (
    <SenderBoxCompare title="P型発信機（1級・2級）の外観比較" />
  )),
  ...entry(['sb-jitsugi-015'], () => (
    <FlowSteps
      title="R型設備における中継器の位置づけ"
      steps={[
        { label: '感知器・発信機' },
        { label: '中継器', sub: '信号を変換・中継' },
        { label: '受信機' },
      ]}
      note="⚠ R型は固有の信号に変換して多重伝送し、配線本数を削減する"
    />
  )),

  // ===== ポンプ室・水系設備の機器 (016-020) =====
  ...entry(['sb-jitsugi-016'], () => (
    <PumpSystemSchematic highlight={['foot_valve']} title="フート弁の位置づけ（ポンプ室系統図）"
      note="⚠ 吸水管の先端でろ過と逆止めの両方を行う" />
  )),
  ...entry(['sb-jitsugi-017'], () => (
    <PumpSystemSchematic highlight={['priming_tank']} title="呼水槽の位置づけ（ポンプ室系統図）"
      note="⚠ 減水警報装置と補給水管を備え、吸水管・ポンプ内の水を保持する" />
  )),
  ...entry(['sb-jitsugi-018'], () => (
    <ValveCutaway kind="endtest" title="末端試験弁の構成" />
  )),
  ...entry(['sb-jitsugi-019'], () => (
    <RiserSystemDiagram title="送水口（連結送水管・スプリンクラー設備等）"
      note="⚠ 消防ポンプ自動車から送水を受ける屋外の口。標識を設け周囲に物を置かない" />
  )),
  ...entry(['sb-jitsugi-020'], () => (
    <FoamMixingDiagram title="泡消火薬剤混合装置" />
  )),

  // ===== 警戒区域の設定 (021-026) =====
  ...entry(['sb-jitsugi-021'], () => (
    <WarningZoneDiagram variant="principle" title="警戒区域の面積・一辺の原則" />
  )),
  ...entry(['sb-jitsugi-022'], () => (
    <WarningZoneDiagram variant="seethrough" title="警戒区域の特例（主要な出入口から見通せる場合）" />
  )),
  ...entry(['sb-jitsugi-023'], () => (
    <WarningZoneDiagram variant="twofloor" title="警戒区域が2の階にわたる場合" />
  )),
  ...entry(['sb-jitsugi-024'], () => (
    <FloorZoneCalcDiagram floors={5} areaPerFloor={1000} divisor={600}
      title="警戒区域数の算定（5階建て・各階1000m²）" />
  )),
  ...entry(['sb-jitsugi-025'], () => (
    <WarningZoneDiagram variant="verticalshaft" title="たて穴区画の警戒区域" />
  )),
  ...entry(['sb-jitsugi-026'], () => (
    <RangeScale
      title="警戒区域の一辺の長さ（光電式分離型の特例）"
      min={0} max={110} unit="m"
      segments={[
        { from: 0, to: 50, label: '原則：一辺50m以下', color: C.blue },
        { from: 50, to: 100, label: '分離型を設ける場合：一辺100m以下', color: C.green },
      ]}
      ticks={[0, 50, 100]}
      note="⚠ 光電式分離型は長い光軸で監視できるため一辺を2倍まで広げられる"
    />
  )),

  // ===== 設置環境に応じた感知器の選定 (027-029) =====
  ...entry(['sb-jitsugi-027'], () => (
    <EnvSelectTable highlight="kitchen" title="設置環境に応じた感知器の選定（厨房・乾燥室）" />
  )),
  ...entry(['sb-jitsugi-028'], () => (
    <EnvSelectTable highlight="parking" title="設置環境に応じた感知器の選定（駐車場）" />
  )),
  ...entry(['sb-jitsugi-029'], () => (
    <EnvSelectTable highlight="corridor" title="設置環境に応じた感知器の選定（階段・廊下）" />
  )),

  // ===== 感知面積・感知個数の算定 (030-032, 058) =====
  ...entry(['sb-jitsugi-030'], () => (
    <DetectionAreaCalcDiagram area={280} perUnit={70} count={4}
      label="差動式スポット型2種・耐火構造・4m未満" title="感知器の必要個数の算定" />
  )),
  ...entry(['sb-jitsugi-031'], () => (
    <DetectionAreaCalcDiagram area={600} perUnit={150} count={4}
      label="光電式スポット型2種・4m未満" title="感知器の必要個数の算定（煙感知器）" />
  )),
  ...entry(['sb-jitsugi-032'], () => (
    <SpecTable3
      title="取付面の高さと感知面積の関係"
      head={['区分', '感知面積', '備考']}
      rows={[
        { item: '差動式2種・耐火・4m未満', value: '70m²' },
        { item: '差動式2種・耐火・4〜8m', value: '35m²' },
        { item: '煙1・2種・4m未満', value: '150m²' },
        { item: '煙1・2種・4m以上', value: '75m²', note: '20m未満まで' },
      ]}
      note="⚠ 高くなるほど感知面積は小さくなり、設置個数は増える"
    />
  )),
  ...entry(['sb-jitsugi-058'], () => (
    <DetectionAreaCalcDiagram area={280} perUnit={35} count={8}
      label="差動式スポット型2種・耐火構造・4m以上8m未満" title="感知器の必要個数の算定（高天井）" />
  )),

  // ===== 配線（共通線・発信機まわり・送り配線） (033-037, 060-062, 078) =====
  ...entry(['sb-jitsugi-033'], () => (
    <CommonWireCountDiagram zones={7} perWire={7} wires={1}
      title="共通線の基本ルール（1本につき7警戒区域以下）" />
  )),
  ...entry(['sb-jitsugi-034', 'sb-jitsugi-060'], () => (
    <WiringBundleDiagram grade="1級" title="発信機まわりの配線（P型1級受信機）" />
  )),
  ...entry(['sb-jitsugi-035'], () => (
    <WiringPatternDiagram mode="branch" title="分岐配線の問題点"
      note="⚠ 感知器回路は分岐させず、送り配線として末端に終端器を設ける" />
  )),
  ...entry(['sb-jitsugi-036'], () => (
    <CommonWireCountDiagram zones={20} perWire={7} wires={3}
      title="共通線本数の算定（20警戒区域）" />
  )),
  ...entry(['sb-jitsugi-037'], () => (
    <CableHatchDiagram count={3} title="配線本数の図面表記（斜線のハッチ）" />
  )),
  ...entry(['sb-jitsugi-061'], () => (
    <CommonWireCountDiagram zones={15} perWire={7} wires={3}
      title="共通線本数の算定（15警戒区域）" />
  )),
  ...entry(['sb-jitsugi-062'], () => (
    <WiringPatternDiagram mode="send_sender" title="送り配線の末端に発信機を設ける配線" />
  )),
  ...entry(['sb-jitsugi-078'], () => (
    <WiringBundleDiagram grade="2級" title="発信機まわりの配線（P型2級受信機）" />
  )),

  // ===== 屋内外消火栓・スプリンクラー・消火器の配置基準 (038-040) =====
  ...entry(['sb-jitsugi-038'], () => (
    <SpecBarChart
      title="屋内消火栓の水平距離の配置基準"
      unit="m"
      rows={[
        { label: '1号消火栓', value: 25, color: C.blue, valueLabel: '水平距離25m以下' },
        { label: '2号消火栓', value: 15, color: C.green, valueLabel: '水平距離15m以下' },
      ]}
      note="⚠ 消火栓は水平距離、消火器は歩行距離で判断する"
    />
  )),
  ...entry(['sb-jitsugi-039'], () => (
    <RangeScale
      title="閉鎖型スプリンクラーヘッドの水平距離"
      min={0} max={3} unit="m"
      segments={[
        { from: 0, to: 2.1, label: 'その他2.1m以下', color: C.gray },
        { from: 2.1, to: 2.3, label: '耐火2.3m以下', color: C.blue },
        { from: 2.3, to: 2.6, label: '高感度2.6m以下', color: C.green },
      ]}
      ticks={[0, 2.1, 2.3, 2.6]}
    />
  )),
  ...entry(['sb-jitsugi-040'], () => (
    <SpecBarChart
      title="消火器の配置基準（歩行距離・各階ごと）"
      unit="m"
      rows={[
        { label: '消火器', value: 20, color: C.orange, valueLabel: '歩行距離20m以下' },
        { label: '大型消火器', value: 30, color: C.red, valueLabel: '歩行距離30m以下' },
      ]}
      note="⚠ 歩行距離は壁等を迂回して実際に歩く距離"
    />
  )),

  // ===== 差動式分布型の方式・空気管式の是正 (042-043) =====
  ...entry(['sb-jitsugi-042'], () => (
    <DistributedTypeCompare emphasize="thermistor" title="差動式分布型の3方式（熱半導体式）" />
  )),
  ...entry(['sb-jitsugi-043'], () => (
    <AirDuctLayout title="空気管式の設置是正（検出部の傾斜・空気管相互の間隔）"
      note="⚠ 検出部は5度以上傾斜させない。間隔の規定値超過も是正が必要" />
  )),

  // ===== 光電式分離型の設置計画 (044) =====
  ...entry(['sb-jitsugi-044'], () => (
    <BeamPathDiagram blocked title="光電式分離型の設置計画（光軸の障害物）" />
  )),

  // ===== 消火器の種類・絵表示 (045-048) =====
  ...entry(['sb-jitsugi-045'], () => (
    <ExtinguisherCutaway kind="stored" title="消火器の内部構造（蓄圧式）" />
  )),
  ...entry(['sb-jitsugi-046'], () => (
    <ExtinguisherCutaway kind="gas" title="消火器の内部構造（加圧式）" />
  )),
  ...entry(['sb-jitsugi-047'], () => (
    <FireClassLabels title="消火器の適応火災の絵表示" />
  )),
  ...entry(['sb-jitsugi-048'], () => (
    <ExtinguisherCutaway kind="co2" title="二酸化炭素消火器の外観・構造" />
  )),

  // ===== ガス漏れ検知器・漏電火災警報器 (049-050) =====
  ...entry(['sb-jitsugi-049'], () => (
    <GasDetectorPlacement heavierThanAir={false} gasName="都市ガス等（空気より軽い燃料用ガス）"
      title="ガス漏れ検知器の設置位置" />
  )),
  ...entry(['sb-jitsugi-050'], () => (
    <CurrentTransformerDiagram title="漏電火災警報器の変流器" />
  )),

  // ===== 非常コンセント・送水口・放水口・屋外消火栓・パッケージ型 (051-054) =====
  ...entry(['sb-jitsugi-051'], () => (
    <EmergencyOutletDiagram title="非常コンセント設備" />
  )),
  ...entry(['sb-jitsugi-052'], () => (
    <RiserSystemDiagram title="送水口と放水口（連結送水管）"
      note="⚠ 送水口は外部から送水を受ける口、放水口は消防隊がホースを接続する口" />
  )),
  ...entry(['sb-jitsugi-053'], () => (
    <OutdoorHydrantBoxDiagram title="屋外消火栓とホース格納箱" />
  )),
  ...entry(['sb-jitsugi-054'], () => (
    <PackagedExtinguishingDiagram title="パッケージ型消火設備" />
  )),

  // ===== 系統図・平面図の図記号 (055-056) =====
  ...entry(['sb-jitsugi-055'], () => (
    <SystemSymbolsDiagram highlight={['heat', 'smoke']} title="自動火災報知設備の図記号（感知器）" />
  )),
  ...entry(['sb-jitsugi-056'], () => (
    <SystemSymbolsDiagram highlight={['receiver', 'sender', 'bell']} title="系統図の図記号（受信機・発信機・地区音響装置）" />
  )),

  // ===== 警戒区域図面の読み取り (057, 077) =====
  ...entry(['sb-jitsugi-057'], () => (
    <FloorZoneCalcDiagram floors={3} areaPerFloor={500} divisor={600} extraShaft
      title="警戒区域図面の読み取り（3階建て＋階段）" />
  )),
  ...entry(['sb-jitsugi-077'], () => (
    <FloorZoneCalcDiagram floors={5} areaPerFloor={400} divisor={600}
      title="警戒区域数の算定（地下1階＋地上4階・各階400m²）" />
  )),

  // ===== 光電式分離型の台数算定 (059) =====
  ...entry(['sb-jitsugi-059'], () => (
    <LinearCoverageCalcDiagram total={180} perUnit={90} count={2} unitLabel="公称監視距離"
      title="光電式分離型の必要台数の算定" />
  )),

  // ===== 区分鳴動 (063) =====
  ...entry(['sb-jitsugi-063'], () => (
    <ZoneRingFloors title="区分鳴動の鳴動範囲（出火階に応じて変える）" />
  )),

  // ===== 誘導灯 (064-065) =====
  ...entry(['sb-jitsugi-064'], () => (
    <EvacSignCompare title="避難口誘導灯と通路誘導灯の比較" />
  )),
  ...entry(['sb-jitsugi-065'], () => (
    <RangeScale
      title="誘導灯の級と表示面の縦寸法"
      min={0} max={0.5} unit="m"
      segments={[
        { from: 0, to: 0.1, label: '規格外', color: '#ECEFF1', textColor: C.gray },
        { from: 0.1, to: 0.2, label: 'C級', color: C.green },
        { from: 0.2, to: 0.4, label: 'B級', color: C.blue },
        { from: 0.4, to: 0.5, label: 'A級', color: C.red },
      ]}
      ticks={[0, 0.1, 0.2, 0.4]}
      markers={[{ at: 0.3, label: '対象0.3m→B級', color: C.orange }]}
    />
  )),

  // ===== スプリンクラーヘッド各種 (066-070) =====
  ...entry(['sb-jitsugi-066'], () => (
    <SprinklerHeadMechanism title="閉鎖型ヘッドの感熱部（ヒュージブルリンク型・グラスバルブ型）" />
  )),
  ...entry(['sb-jitsugi-067'], () => (
    <RangeScale
      title="グラスバルブの封入液の色と表示温度帯"
      min={0} max={4}
      segments={[
        { from: 0, to: 1, label: 'オレンジ/赤(低温)', color: '#E65100' },
        { from: 1, to: 2, label: '黄(中温)', color: '#F9A825' },
        { from: 2, to: 3, label: '緑(中高温)', color: '#2E7D32' },
        { from: 3, to: 4, label: '青(高温)', color: '#1E5FBE' },
      ]}
      ticks={[]}
      note="⚠ 色が変わるごとに表示温度が高くなる体系"
    />
  )),
  ...entry(['sb-jitsugi-068'], () => (
    <SprinklerMountTypes title="ヘッドの取付け方向（アップライト・ペンデント・側壁型）" />
  )),
  ...entry(['sb-jitsugi-069'], () => (
    <SprinklerCoverageCompare title="標準型と小区画型ヘッドの比較" />
  )),
  ...entry(['sb-jitsugi-070'], () => (
    <FoamHeadDiagram title="フォームヘッド（泡消火設備）" />
  )),

  // ===== 一斉開放弁・流水検知装置・無線通信補助設備・排煙設備 (071-074) =====
  ...entry(['sb-jitsugi-071'], () => (
    <DelugeSystemDiagram title="一斉開放弁方式（デリュージュ）" />
  )),
  ...entry(['sb-jitsugi-072'], () => (
    <FlowSwitchCutaway title="流水検知装置（湿式）の内部構成" />
  )),
  ...entry(['sb-jitsugi-073'], () => (
    <LeakyCoaxCableDiagram title="無線通信補助設備の漏えい同軸ケーブル" />
  )),
  ...entry(['sb-jitsugi-074'], () => (
    <SmokeExhaustDiagram title="排煙設備の排煙口と手動開放装置" />
  )),

  // ===== 全揚程の算定・ヘッド配置の幾何学 (075-076) =====
  ...entry(['sb-jitsugi-075'], () => (
    <TotalHeadCalcDiagram type="1号" title="屋内消火栓設備の全揚程の算定" />
  )),
  ...entry(['sb-jitsugi-076'], () => (
    <SquareSpacingDiagram R={2.3} title="スプリンクラーヘッドの正方形配置" />
  )),

  // ===== 動力消防ポンプ (079) =====
  ...entry(['sb-jitsugi-079'], () => (
    <PortablePumpDiagram title="動力消防ポンプ（可搬式）の構成" />
  )),

  // ===== 点検の種類 (080) =====
  ...entry(['sb-jitsugi-080'], () => (
    <SpecTable3
      title="点検の種類と結果の報告"
      head={['区分', '内容', '周期']}
      rows={[
        { item: '機器点検', value: '外観・機能の確認', note: '6か月に1回' },
        { item: '総合点検', value: '作動させ総合的に確認', note: '1年に1回' },
        { item: '結果の報告', value: '消防長または消防署長へ', note: '特定1年・非特定3年' },
      ]}
      note="⚠ 点検の周期と報告の周期は別に定められている"
    />
  )),
};
