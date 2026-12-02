import React from 'react';
import {
  WaterSupplySystemDiagram, QuadCompareGrid, CrossConnectionDiagram, WaterHammerMechanism,
  TrapCrossSection, TrapAnatomyDiagram, DoubleTrapDiagram, VentSystemDiagram,
  StackFlowSection, StackPressureProfile, OffsetVentDiagram, BranchFittingCompare,
  SpecialFittingCrossSection, GreaseTrapDiagram, SumpPitDiagram, DrainageSlopeSection,
  SayakanHeaderDiagram, ReceivingTankStructure, PipeInsulationDiagram, SprinklerWetDryDiagram,
  DelugeSystemDiagram,
} from './KenchikuKyuhaisuiSvg';
import {
  CheckValveCompare, AirValveDiagram,
  FrostProtectionSection, WaterSupplyScopeDiagram, OverflowPipeDiagram,
} from './KyusuiKohoSvg';
import {
  FloatValveDiagram, PressureControlDiagram, VacuumBreakerDiagram, CrossFlowDiagram,
} from './KyusuiGaiyoSvg';
import { PressureTestGauge, PipeEndCorrosionDiagram } from './KyusuiKozoSvg';
import { TankRatioDiagram, SimultaneousFixtureGrid } from './KyusuiKeikakuSvg';
import {
  SpecTable, ComparePanel, ThreeWayCompare, FlowSteps, AlarmPlacement, MicomMeter,
  BulkSupply, GasDensityDrift, CathodicProtection, PipeSupportSpan,
} from './GasSvg';
import {
  FireHydrantCompare, FirePumpPerformanceCurve, PrimingDeviceDiagram, SendWaterInletDiagram,
  AuxiliaryHoseDiagram, PackageFireUnitDiagram, GasApplianceVentTypes, FuseGasCockDiagram,
  CirculationReturnDiagram, EmergencyPowerDiagram,
} from './KankojiEiseiSvg';

const C_BLUE = '#1E5FBE';
const C_RED = '#D32F2F';
const C_GREEN = '#2E7D32';
const C_ORANGE = '#E65100';
const C_GRAY = '#607D8B';

/**
 * 1級管工事施工管理技士「給排水衛生設備」(kj-eisei-061〜240) の
 * 問題ID → SVG図解のレジストリ。diagramRegistry.tsx から読み込まれる。
 */
export const kankojiEiseiDiagrams: Record<string, () => React.ReactNode> = {
  // ===== data/kankoji_questions_eisei2.ts (061〜120) =====
  'kj-eisei-061': () => (
    <QuadCompareGrid
      title="給水方式の比較"
      items={[
        { name: '直結直圧方式', feature: '本管圧力をそのまま利用\n受水槽不要・低層向け', color: '#1E5FBE' },
        { name: '直結増圧方式', feature: '増圧ポンプで中高層対応\n逆流防止装置が必須', color: '#D32F2F' },
        { name: '高置水槽方式', feature: '受水槽→揚水→高置水槽\n重力給水で停電に強い', color: '#2E7D32' },
      ]}
      note="⚠ 直結増圧方式は逆流防止装置の設置省略不可"
    />
  ),
  'kj-eisei-062': () => <CrossConnectionDiagram title="クロスコネクションの禁止" />,
  'kj-eisei-063': () => (
    <VacuumBreakerDiagram
      type="atmospheric"
      title="水没使用の器具とバキュームブレーカ"
      note="⚠ 吐水口空間が取れない器具ほど代替の逆流防止器具が必須"
    />
  ),
  'kj-eisei-064': () => <WaterHammerMechanism title="ウォーターハンマーの発生メカニズム" />,
  'kj-eisei-065': () => (
    <SpecTable
      title="膨張を逃がす経路の原則"
      head={['方式', '要点']}
      rows={[
        { k: '開放式(膨張管)', v: '大気へ開放。経路に弁を設けない', color: C_RED },
        { k: '密閉式', v: '密閉式膨張タンク＋逃し弁で吸収', color: C_BLUE },
        { k: '共通事項', v: '逃し弁の吹出口も閉塞させない', color: C_GREEN },
      ]}
      note="⚠ 点検用に膨張管へ仕切弁を設けるのは誤り（閉め忘れ＝即異常昇圧）"
    />
  ),
  'kj-eisei-066': () => <SayakanHeaderDiagram title="さや管ヘッダ工法" />,
  'kj-eisei-067': () => <TrapAnatomyDiagram title="トラップの封水深と破封原因" />,
  'kj-eisei-068': () => <DrainageSlopeSection title="排水横管の勾配と流れ" />,
  'kj-eisei-069': () => <VentSystemDiagram mode="combined" title="結合通気管（高層建物の圧力緩和）" />,
  'kj-eisei-070': () => (
    <SpecTable
      title="排水口空間の最小寸法"
      head={['管径区分', '最小排水口空間']}
      rows={[
        { k: '25mm以下', v: '50mm', color: C_BLUE },
        { k: '30〜50mm', v: '100mm', color: C_ORANGE },
        { k: '飲料用水槽の排水', v: '管径にかかわらず150mm', color: C_RED },
      ]}
      note="⚠ 管径が大きいほど空間も大きく。「大口径ほど小さくてよい」は逆"
    />
  ),
  'kj-eisei-071': () => (
    <SpecTable
      title="ますの構造（雨水ます・汚水ます）"
      head={['種類', '底部の構造']}
      rows={[
        { k: '雨水ます', v: '泥だめ150mm以上、封水なし', color: C_BLUE },
        { k: '汚水ます', v: 'インバート（半円形の溝）、泥だめなし', color: C_GREEN },
        { k: 'トラップます', v: '封水深50mm以上で臭気逆流を防止', color: C_ORANGE },
      ]}
      note="⚠ 「雨水ますにも封水が標準」は誤り。臭気対策は接続部のトラップますで行う"
    />
  ),
  'kj-eisei-072': () => (
    <SpecTable
      title="浄化槽の維持管理義務"
      head={['項目', '内容']}
      rows={[
        { k: '生物処理', v: '流入汚水の負荷・水温の影響を受ける', color: C_BLUE },
        { k: '保守点検・清掃', v: '浄化槽法に基づき定期的に実施', color: C_GREEN },
        { k: '法定検査', v: '設置後検査＋毎年の定期検査', color: C_ORANGE },
      ]}
      note="⚠ 「水温・性状の影響を受けない」は誤り。生物処理だからこそ変動の影響を受ける"
    />
  ),
  'kj-eisei-073': () => <FireHydrantCompare title="1号消火栓・2号消火栓の性能基準" />,
  'kj-eisei-074': () => <SprinklerWetDryDiagram title="湿式・乾式スプリンクラー設備の比較" />,
  'kj-eisei-075': () => (
    <ComparePanel
      title="消火設備の使い分け（泡消火と電気室）"
      left={{ head: '泡消火設備が適する', items: ['駐車場・格納庫', '油類取扱い設備(B火災)', '窒息＋冷却効果'] }}
      right={{ head: '電気室・電算室に適する', items: ['不活性ガス消火設備', 'ハロゲン化物消火設備', '水損・感電のおそれなし'] }}
      note="⚠ 泡は水分を含み導電性があるため通電中の電気設備には不適"
    />
  ),
  'kj-eisei-076': () => (
    <FlowSteps
      title="全域放出方式（不活性ガス消火設備）の手順"
      steps={[
        { label: '放射前', sub: '開口部を自動閉鎖' },
        { label: '放射', sub: '遅延装置20秒以上' },
        { label: '放射後', sub: '気密を保持し立入禁止' },
        { label: '消火確認後', sub: '排出装置で換気' },
      ]}
      note="⚠ 放射後すぐに開口部を全開するのは誤り。濃度保持が消火成立の条件"
    />
  ),
  'kj-eisei-077': () => (
    <SpecTable
      title="消火設備の使用者"
      head={['設備', '主な使用者']}
      rows={[
        { k: '消火器・屋内消火栓', v: '建物の関係者（初期消火用）', color: C_BLUE },
        { k: '連結送水管', v: '消防隊（消火活動上必要な施設）', color: C_RED },
        { k: '連結散水設備', v: '消防隊（地階の消火活動用）', color: C_ORANGE },
      ]}
      note="⚠ 「利用者が日常的に使う設備」は誤り。消防車からの送水が前提"
    />
  ),
  'kj-eisei-078': () => <AlarmPlacement title="ガス漏れ警報器の設置高さ（比重による違い）" />,
  'kj-eisei-079': () => <ReceivingTankStructure title="受水槽の六面点検スペース" />,
  'kj-eisei-080': () => (
    <SpecTable
      title="受水槽方式の区分（簡易専用水道）"
      head={['区分', '水槽の有効容量']}
      rows={[
        { k: '簡易専用水道', v: '合計が10m³を超える', color: C_RED },
        { k: '小規模貯水槽水道', v: '合計が10m³以下（条例で管理）', color: C_BLUE },
      ]}
      note="⚠ 「10m³以下が簡易専用水道」は逆。清掃・検査はいずれも1年以内ごと"
    />
  ),
  'kj-eisei-081': () => <SumpPitDiagram title="排水槽の構造と排水ポンプ" />,
  'kj-eisei-082': () => <VentSystemDiagram mode="special" title="特殊継手排水システム" />,
  'kj-eisei-083': () => (
    <SpecTable
      title="大便器洗浄方式と必要最低圧力"
      head={['方式', '必要最低圧力など']}
      rows={[
        { k: '洗浄弁式(フラッシュバルブ)', v: '70kPa以上。管径25mm以上必要', color: C_RED },
        { k: 'ロータンク式', v: '30kPa程度でも使用可', color: C_BLUE },
      ]}
      note="⚠ 「圧力にかかわらず一定性能」は誤り。圧力確認は設計上必須"
    />
  ),
  'kj-eisei-084': () => (
    <SpecTable
      title="節水化の効果"
      head={['器具', '削減できるもの']}
      rows={[
        { k: '大便器（節水型）', v: '洗浄水量（13L前後→4〜6L）', color: C_BLUE },
        { k: '節水型シャワーヘッド', v: '給水量と給湯エネルギーの両方', color: C_GREEN },
      ]}
      note="⚠ 「給湯エネルギー削減効果はない」は誤り。加熱水量自体が減る"
    />
  ),
  'kj-eisei-085': () => (
    <SpecTable
      title="雑用水の水質基準"
      head={['用途', '基準']}
      rows={[
        { k: '大腸菌', v: '検出されないこと', color: C_RED },
        { k: '濁度', v: '散水・修景・清掃用で2度以下', color: C_BLUE },
        { k: '上水系統との接続', v: '処理の程度にかかわらず禁止', color: C_ORANGE },
      ]}
      note="⚠ 「処理していれば接続してよい」は誤り。色分け・飲用不可表示も必須"
    />
  ),
  'kj-eisei-086': () => (
    <TankRatioDiagram
      title="受水槽・高置水槽の容量比率"
      dailyValue={100}
      dailyLabel="計画1日使用水量"
      unit="%"
      tanks={[
        { label: '受水槽', ratioText: '4〜6割', value: 50, color: '#1E5FBE' },
        { label: '高置水槽', ratioText: '1割程度', value: 10, color: '#E65100' },
      ]}
    />
  ),
  'kj-eisei-087': () => (
    <SpecTable
      title="給水装置の性能基準"
      head={['基準', '内容']}
      rows={[
        { k: '耐圧性能', v: '1.75MPaで変形・漏れがない', color: C_BLUE },
        { k: '浸出性能', v: '溶出する物質が基準値以下', color: C_RED },
        { k: '水撃限界性能', v: '水撃圧が1.5MPa以下', color: C_ORANGE },
      ]}
      note="⚠ 「浸出性能は考慮不要」は誤り。水質への影響確認は必須項目"
    />
  ),
  'kj-eisei-088': () => (
    <SpecTable
      title="異種金属接触腐食（ガルバニック腐食）"
      head={['接続の組合せ', '対策']}
      rows={[
        { k: '鋼管と銅管', v: '絶縁継手を挿入する', color: C_BLUE },
        { k: '鋼管とステンレス鋼管', v: '絶縁継手を挿入する', color: C_GREEN },
        { k: '対象となる配管', v: '給水・消火・排水配管など全般', color: C_RED },
      ]}
      note="⚠ 「給水管だけの問題」は誤り。消火配管や排水配管も対象"
    />
  ),
  'kj-eisei-089': () => <FirePumpPerformanceCurve title="消火ポンプの性能基準" />,
  'kj-eisei-090': () => (
    <CrossConnectionDiagram title="逆サイホン作用と吐水口空間（負圧時に発生）" />
  ),
  'kj-eisei-091': () => <TrapAnatomyDiagram title="トラップの破封原因（毛細管現象は異物が原因）" />,
  'kj-eisei-092': () => (
    <SpecTable
      title="排水系統の扱い（合併処理浄化槽）"
      head={['処理方式', '汚水と雑排水']}
      rows={[
        { k: '単独処理浄化槽', v: '汚水のみ処理、雑排水は分離放流', color: C_BLUE },
        { k: '合併処理浄化槽', v: '汚水・雑排水を合わせて処理', color: C_GREEN },
      ]}
      note="⚠ 「合併処理でも最終放流まで完全分離」は誤り。合流させるのが前提"
    />
  ),
  'kj-eisei-093': () => (
    <PressureControlDiagram
      type="relief"
      title="給湯設備の逃し弁（安全弁）"
      note="⚠ 常時閉止は安全装置を無効化する危険な運用"
    />
  ),
  'kj-eisei-094': () => (
    <SpecTable
      title="レジオネラ増殖の条件と対策"
      head={['条件', '対策']}
      rows={[
        { k: '水温20〜50℃で増殖', v: '貯湯60℃以上・末端55℃以上', color: C_RED },
        { k: '生物膜（配管付着）', v: '定期的な逆洗・消毒清掃', color: C_BLUE },
        { k: '滞留（死水域）', v: '循環と塩素消毒を継続', color: C_ORANGE },
      ]}
      note="⚠ 「人工系統でのみ発生」は誤り。自然界に広く存在する菌"
    />
  ),
  'kj-eisei-095': () => (
    <SpecTable
      title="掃除口（クリーンアウト）の設置"
      head={['項目', '基準']}
      rows={[
        { k: '横管の設置間隔', v: '管径100mm以下で15m以内', color: C_BLUE },
        { k: '掃除口径', v: '管径100mm以下は管径と同径', color: C_GREEN },
        { k: '設置場所', v: '容易にアクセスできる位置が必須', color: C_RED },
      ]}
      note="⚠ 「到達できない場所が望ましい」は誤り。清掃できなければ用をなさない"
    />
  ),
  'kj-eisei-096': () => (
    <ComparePanel
      title="連結散水設備とスプリンクラー設備"
      left={{ head: '連結散水設備', items: ['消火活動上必要な施設', '水源・加圧送水装置なし', '消防隊の送水で機能'] }}
      right={{ head: 'スプリンクラー設備', items: ['消火設備', '専用の水源と加圧送水装置', '火災を感知して自動放水'] }}
      note="⚠ 「両者は同一で区別がない」は誤り"
    />
  ),
  'kj-eisei-097': () => (
    <SpecTable
      title="消火用水源の考え方"
      head={['設備', '水源の形態']}
      rows={[
        { k: '消防用水', v: '防火水槽・池など独立水源が基本', color: C_BLUE },
        { k: '屋内消火栓設備', v: '専用の水槽と加圧送水装置', color: C_GREEN },
        { k: '共用の可否', v: '共用は可能だが義務ではない', color: C_ORANGE },
      ]}
      note="⚠ 「同一水源の共用が常に義務」は誤り"
    />
  ),
  'kj-eisei-098': () => (
    <SpecTable
      title="上水と雑用水（再利用水）の区分"
      head={['項目', '雑用水']}
      rows={[
        { k: '適用基準', v: '建築物衛生法の雑用水基準', color: C_BLUE },
        { k: '用途', v: '便器洗浄・散水・清掃など', color: C_GREEN },
        { k: '飲用への転用', v: 'どれだけ処理しても不可', color: C_RED },
      ]}
      note="⚠ 「適切に処理すれば飲用可」は誤り。色分け・飲用不可表示も必須"
    />
  ),
  'kj-eisei-099': () => <CirculationReturnDiagram title="給湯循環ポンプと返湯管" />,
  'kj-eisei-100': () => <WaterSupplySystemDiagram method="directBoost" title="直結増圧方式と逆流防止" />,
  'kj-eisei-101': () => <WaterSupplySystemDiagram method="pumpDirect" title="ポンプ直送方式" />,
  'kj-eisei-102': () => <WaterSupplySystemDiagram method="pressureTank" title="圧力水槽方式" />,
  'kj-eisei-103': () => (
    <SimultaneousFixtureGrid
      title="器具給水負荷単位法（同時使用率）"
      total={30}
      selected={10}
      totalLabel="器具数"
      selectedLabel="同時使用で想定する栓数"
      flowLabel="⚠ 同時使用流量は単純合計より必ず小さい（ハンター曲線）"
    />
  ),
  'kj-eisei-104': () => (
    <SpecTable
      title="受水槽以降の水質管理"
      head={['項目', '頻度・基準']}
      rows={[
        { k: '遊離残留塩素の測定', v: '7日以内ごとに1回、0.1mg/L以上', color: C_BLUE },
        { k: '水質検査', v: '6か月以内ごとに1回', color: C_GREEN },
        { k: '貯水槽の清掃', v: '1年以内ごとに1回', color: C_ORANGE },
      ]}
      note="⚠ 「追加の管理は不要」は誤り。管理責任は受水槽以降は設置者にある"
    />
  ),
  'kj-eisei-105': () => (
    <SpecTable
      title="排水の性状と材料選定"
      head={['排水の種類', '対応']}
      rows={[
        { k: '厨房排水（高温・油脂分）', v: '耐熱管とグリース阻集器', color: C_ORANGE },
        { k: '実験系の特殊排水（酸・アルカリ）', v: '耐酸管と中和槽', color: C_RED },
        { k: '一般の雑排水', v: '一般の排水用管材で対応可', color: C_BLUE },
      ]}
      note="⚠ 「性状の考慮は不要」は誤り。性状に応じた材料選定が原則"
    />
  ),
  'kj-eisei-106': () => (
    <ComparePanel
      title="通気弁と屋外開放の通気管"
      left={{ head: '通気弁（ドルゴ通気弁等）', items: ['負圧時のみ吸気', '正圧時は閉じて排気しない', '配管ルートを簡略化'] }}
      right={{ head: '屋外開放の通気管', items: ['負圧時の吸気も可能', '正圧時の排気も可能', '立て管底部の正圧対策に必須'] }}
      note="⚠ 「屋外開放通気管と完全に同等」は誤り"
    />
  ),
  'kj-eisei-107': () => (
    <SpecTable
      title="洗浄弁と洗浄タンクの比較"
      head={['項目', '洗浄弁(フラッシュバルブ)']}
      rows={[
        { k: '必要最低圧力', v: '70kPa', color: C_RED },
        { k: '瞬時最大流量', v: '110〜130L/min', color: C_ORANGE },
        { k: '給水管径', v: '25mm以上', color: C_BLUE },
      ]}
      note="⚠ 「圧力にかかわらず一定性能」は誤り。管径・水圧の検討は不可欠"
    />
  ),
  'kj-eisei-108': () => <DoubleTrapDiagram title="二重トラップの禁止" />,
  'kj-eisei-109': () => (
    <SpecTable
      title="処理区域内の下水道接続義務"
      head={['項目', '内容']}
      rows={[
        { k: '下水道法第10条', v: '遅滞なく排水設備を設け接続', color: C_BLUE },
        { k: '下水道法第11条の3', v: 'くみ取便所は3年以内に水洗化', color: C_ORANGE },
        { k: '既存浄化槽の扱い', v: '接続義務の免除理由にならない', color: C_RED },
      ]}
      note="⚠ 「既存浄化槽があれば免除」は誤り"
    />
  ),
  'kj-eisei-110': () => <WaterSupplyScopeDiagram variant="juisou" title="給水装置と受水槽以下の管理区分" />,
  'kj-eisei-111': () => <WaterHammerMechanism title="水撃圧を決める要因（流速と閉止時間）" />,
  'kj-eisei-112': () => (
    <SpecTable
      title="給水圧力の上下限"
      head={['項目', '目安']}
      rows={[
        { k: '必要最低圧力', v: '一般水栓30kPa、洗浄弁70kPa', color: C_BLUE },
        { k: '実用上の上限', v: '0.3〜0.4MPa程度', color: C_ORANGE },
        { k: '過大圧力の弊害', v: '水撃・器具損傷・騒音', color: C_RED },
      ]}
      note="⚠ 「高いほど良好で上限不要」は誤り"
    />
  ),
  'kj-eisei-113': () => <OffsetVentDiagram title="排水立て管のオフセット部の通気" />,
  'kj-eisei-114': () => (
    <SpecTable
      title="飲料用貯水槽まわりの禁止事項"
      head={['対象', '取扱い']}
      rows={[
        { k: '貯水槽の直上の排水管', v: '設けてはならない', color: C_RED },
        { k: '貯水槽の直上の空調機', v: '設けてはならない（ドレン漏れ）', color: C_ORANGE },
        { k: 'オーバフロー管の管端', v: '間接排水とし150mm確保', color: C_BLUE },
      ]}
      note="⚠ 「勾配を確保すれば問題ない」は誤り。漏水時の汚染リスクは排除できない"
    />
  ),
  'kj-eisei-115': () => (
    <PressureControlDiagram
      type="reducing"
      title="減圧弁と高層建築物のゾーニング"
      note="⚠ 超高層建物を減圧弁のみで1系統計画するのは誤り"
    />
  ),
  'kj-eisei-116': () => (
    <QuadCompareGrid
      title="通気方式の比較（通気管の本数）"
      items={[
        { name: '各個通気方式', feature: '通気管の本数は最も多い\n封水保護の性能は最も高い', color: '#1E5FBE' },
        { name: 'ループ通気方式', feature: '通気管の本数は中程度\n性能も中程度', color: '#2E7D32' },
        { name: '伸頂通気方式', feature: '通気管の本数は最も少ない\n条件付きで確保', color: '#E65100' },
      ]}
      note="⚠ 「各個通気は本数が最少」は誤り。性能と本数はトレードオフ"
    />
  ),
  'kj-eisei-117': () => (
    <SpecTable
      title="線膨張係数と熱伸縮（10mが40℃上昇）"
      head={['管種', '伸び量の目安']}
      rows={[
        { k: '配管用炭素鋼鋼管', v: '約5mm', color: C_BLUE },
        { k: '銅管', v: '約7mm', color: C_GREEN },
        { k: '硬質ポリ塩化ビニル管', v: '約28mm', color: C_RED },
      ]}
      note="⚠ 「給湯配管の伸縮は給水配管より小さい」は逆。樹脂管は特に大きい"
    />
  ),
  'kj-eisei-118': () => (
    <SpecTable
      title="排水管径の原則（下流に向かって細くしない）"
      head={['区間', '管径の決め方']}
      rows={[
        { k: '器具排水管', v: 'トラップ口径以上かつ30mm以上', color: C_BLUE },
        { k: '排水横枝管', v: '接続する器具排水管の最大径以上', color: C_GREEN },
        { k: '排水立て管', v: '最大の横枝管径以上で全長同一', color: C_ORANGE },
      ]}
      note="⚠ 「トラップ口径より小さくする」は誤り。縮径は絶対禁止"
    />
  ),
  'kj-eisei-119': () => (
    <SpecTable
      title="水道メーターの取扱い"
      head={['項目', '内容']}
      rows={[
        { k: '検定有効期間', v: '8年（計量法の特定計量器）', color: C_RED },
        { k: '取付け姿勢', v: '原則として水平', color: C_BLUE },
        { k: '設置位置', v: '検針と交換が容易な場所', color: C_GREEN },
      ]}
      note="⚠ 「永久に使用できる」は誤り。有効期間ごとの取替えが必要"
    />
  ),
  'kj-eisei-120': () => (
    <SpecTable
      title="配管の耐震対策の使い分け"
      head={['部位', '対策']}
      rows={[
        { k: '一般の横引き管・立て管', v: '斜材付きの耐震支持で固定', color: C_BLUE },
        { k: 'エキスパンション部・免震層', v: '可とう継手で変位を吸収', color: C_ORANGE },
        { k: '建物と屋外埋設管の取合い', v: '可とう継手とたわみ配管', color: C_RED },
      ]}
      note="⚠ 「すべて剛に固定するのが原則」は誤り。可とう性は逃げであって手抜きではない"
    />
  ),

  // ===== data/kankoji_questions_eisei3.ts (121〜240) =====
  'kj-eisei-121': () => (
    <SpecTable
      title="残留塩素の管理（給水栓）"
      head={['区分', '基準値']}
      rows={[
        { k: '遊離残留塩素', v: '0.1mg/L以上', color: C_BLUE },
        { k: '結合残留塩素', v: '0.4mg/L以上', color: C_GREEN },
        { k: '傾向', v: '時間経過・滞留で減少しやすい', color: C_RED },
      ]}
      note="⚠ 「経過するほど増加」「末端ほど高濃度」はいずれも逆"
    />
  ),
  'kj-eisei-122': () => (
    <FloatValveDiagram
      type="sub-valve"
      title="定水位弁（パイロット式）による水位制御"
      note="⚠ ボールタップ故障時の保険としてオーバーフロー管は必須"
    />
  ),
  'kj-eisei-123': () => <OverflowPipeDiagram title="オーバーフロー管の役割と勾配" />,
  'kj-eisei-124': () => (
    <SpecTable
      title="ポンプ吸込み配管の計画"
      head={['項目', '要点']}
      rows={[
        { k: '吸込み管', v: '短く・曲がりを少なく（損失低減）', color: C_BLUE },
        { k: 'フート弁', v: '逆流防止＋渦流防止スクリーンを兼ねる', color: C_GREEN },
        { k: '壁面・底面への近接', v: '渦流（空気混入）の原因', color: C_RED },
      ]}
      note="⚠ 「近接させるほど効率が上がる」は誤り。離隔・水没深さが必要"
    />
  ),
  'kj-eisei-125': () => (
    <SpecTable
      title="水撃防止器の設置と維持管理"
      head={['項目', '内容']}
      rows={[
        { k: '設置位置', v: '急閉止弁の直近上流側が効果的', color: C_BLUE },
        { k: '防止の原理', v: '封入空気のクッション作用', color: C_GREEN },
        { k: '維持管理', v: '封入圧は経年で低下、定期点検が必要', color: C_RED },
      ]}
      note="⚠ 「設置後は点検不要」は誤り。永久メンテナンスフリーではない"
    />
  ),
  'kj-eisei-126': () => (
    <ThreeWayCompare
      title="給水設備の弁類の使い分け"
      panels={[
        { head: '仕切弁', items: ['全開・全閉専用', '損失水頭が小さい', '半開常用は損傷の原因'], color: '#1E5FBE' },
        { head: '玉形弁', items: ['流量調整向き', '損失水頭は大きい'], color: '#E65100' },
        { head: 'バタフライ弁', items: ['設置スペースが小さい', '90度回転で開閉'], color: '#2E7D32' },
      ]}
      note="⚠ 仕切弁は開閉専用。流量調整には玉形弁などが適する"
    />
  ),
  'kj-eisei-127': () => <PipeEndCorrosionDiagram title="ライニング鋼管の管端防食" />,
  'kj-eisei-128': () => (
    <SpecTable
      title="給水立て管のゾーニング"
      head={['項目', '目安・内容']}
      rows={[
        { k: '目的', v: '下層階の過大圧力（水撃・器具損傷）を抑制', color: C_RED },
        { k: '方式', v: '減圧弁方式、高置水槽分割方式', color: C_BLUE },
        { k: '目安圧力', v: '0.3〜0.5MPa程度', color: C_GREEN },
      ]}
      note="⚠ 「給水量を増やす目的」は誤り"
    />
  ),
  'kj-eisei-129': () => <WaterSupplyScopeDiagram variant="juisou" title="給水装置と受水槽以下の設備区分" />,
  'kj-eisei-130': () => (
    <SpecTable
      title="水道用ポリエチレン二層管"
      head={['項目', '内容']}
      rows={[
        { k: '用途', v: '地中埋設の給水引込み管が中心', color: C_BLUE },
        { k: '特徴', v: '可とう性に優れ地盤変動に追従', color: C_GREEN },
        { k: '耐熱性', v: '高温給湯配管への標準使用は不可', color: C_RED },
      ]}
      note="⚠ 給湯には架橋ポリエチレン管等、耐熱樹脂管を用いる"
    />
  ),
  'kj-eisei-131': () => (
    <SimultaneousFixtureGrid
      title="器具給水負荷単位法（単純合計ではない）"
      total={24}
      selected={8}
      totalLabel="器具数"
      selectedLabel="同時使用で想定する栓数"
      flowLabel="⚠ 器具数が増えても同時使用率は低下する統計的性質"
    />
  ),
  'kj-eisei-132': () => (
    <SpecTable
      title="給水器具の最低必要圧力"
      head={['器具', '必要最低圧力']}
      rows={[
        { k: '一般水栓', v: 'おおむね30kPa程度', color: C_BLUE },
        { k: '洗浄弁(フラッシュバルブ)', v: '70kPa程度以上', color: C_RED },
      ]}
      note="⚠ 「圧力0でも支障なし」は誤り。圧力不足は出水・洗浄不良の原因"
    />
  ),
  'kj-eisei-133': () => (
    <SpecTable
      title="配管の熱伸縮対策"
      head={['項目', '内容']}
      rows={[
        { k: '樹脂管', v: '金属管より線膨張係数が大きい', color: C_BLUE },
        { k: '支持点計画', v: '固定点・可動点の配置で応力を制御', color: C_GREEN },
        { k: '対象', v: '給水配管も屋外露出部等では対策が必要', color: C_RED },
      ]}
      note="⚠ 「給水配管は伸縮対策不要」は誤り"
    />
  ),
  'kj-eisei-134': () => <ReceivingTankStructure title="貯水槽マンホールの構造（立上り・施錠）" />,
  'kj-eisei-135': () => (
    <SpecTable
      title="水質の継続監視"
      head={['項目', '内容']}
      rows={[
        { k: '残留塩素', v: '定期測定・記録が基本', color: C_BLUE },
        { k: '自動残留塩素計', v: '連続監視も可能', color: C_GREEN },
        { k: '検査の継続性', v: '一度良好でも省略不可', color: C_RED },
      ]}
      note="⚠ 水質は経時的に変化しうるため継続監視が原則"
    />
  ),
  'kj-eisei-136': () => (
    <SpecTable
      title="貯水槽の材質"
      head={['材質', '特徴']}
      rows={[
        { k: 'FRP製', v: '軽量・耐食だが紫外線対策（遮光）が必要', color: C_BLUE },
        { k: 'ステンレス製', v: '耐食性に優れ大容量にも対応', color: C_GREEN },
        { k: '木製・コンクリート製', v: '現在はほぼ新設されない', color: C_GRAY },
      ]}
      note="⚠ 「紫外線の影響を全く受けない」は誤り"
    />
  ),
  'kj-eisei-137': () => <PressureTestGauge title="給水配管の水圧試験" />,
  'kj-eisei-138': () => (
    <PressureControlDiagram
      type="relief"
      title="圧力逃し弁（安全弁）"
      note="⚠ 設定圧力以下に戻れば自動的に再閉止する"
    />
  ),
  'kj-eisei-139': () => (
    <FloatValveDiagram
      type="electrode"
      title="高置水槽方式の揚水ポンプ（水位連動発停）"
      note="⚠ 常時連続運転は溢水・ポンプ損耗の原因"
    />
  ),
  'kj-eisei-140': () => (
    <CrossConnectionDiagram title="用途の異なる給水系統の区分（上水同士でも区分が必要）" />
  ),
  'kj-eisei-141': () => (
    <SpecTable
      title="可とう継手の設置箇所"
      head={['設置箇所', '目的']}
      rows={[
        { k: '振動源機器（ポンプ等）との接続部', v: '振動の伝達抑制', color: C_BLUE },
        { k: 'エキスパンションジョイント部', v: '建物の変位を吸収', color: C_GREEN },
        { k: '地盤変位が生じやすい埋設管接続部', v: '相対変位を吸収', color: C_ORANGE },
      ]}
      note="⚠ 「美観目的のみ」は誤り。振動絶縁・変位吸収が本質"
    />
  ),
  'kj-eisei-142': () => (
    <SpecTable
      title="貯水槽水道の区分"
      head={['区分', '容量']}
      rows={[
        { k: '簡易専用水道', v: '10m³超（水道法の直接規制）', color: C_RED },
        { k: '小規模貯水槽水道', v: '10m³以下（条例等による管理）', color: C_BLUE },
      ]}
      note="⚠ 「一切適用を受けない」は実態に反する"
    />
  ),
  'kj-eisei-143': () => (
    <SpecTable
      title="配管材料規格と施工品質"
      head={['項目', '内容']}
      rows={[
        { k: 'JIS・JWWA規格', v: '材料そのものの品質基準', color: C_BLUE },
        { k: '浸出性能試験', v: '水質影響を評価', color: C_GREEN },
        { k: '施工品質', v: '接合方法・継手選定で別途左右される', color: C_RED },
      ]}
      note="⚠ 「規格適合＝施工含め性能保証」は誤り"
    />
  ),
  'kj-eisei-144': () => <AirValveDiagram title="給水配管の勾配と空気溜まり対策" />,
  'kj-eisei-145': () => (
    <SpecTable
      title="緊急遮断弁"
      head={['項目', '内容']}
      rows={[
        { k: '作動', v: '感震器連動で地震時に自動閉止', color: C_RED },
        { k: '用途', v: '防災用水の確保等の目的にも活用', color: C_BLUE },
        { k: '復帰', v: '点検・復旧後に復帰操作で通常給水へ', color: C_GREEN },
      ]}
      note="⚠ 「復帰不可構造が法令上必須」は誤り"
    />
  ),
  'kj-eisei-146': () => (
    <SpecTable
      title="貯水槽の耐震設計"
      head={['項目', '内容']}
      rows={[
        { k: '耐震クラス', v: '重要度・設置階で設定（S・A・B等）', color: C_BLUE },
        { k: '屋上設置の高置水槽', v: '地震時の応答加速度が増幅しやすい', color: C_RED },
        { k: '配管側の配慮', v: '可とう性の確保も併せて重要', color: C_GREEN },
      ]}
      note="⚠ 「地上と屋上で挙動が同じ」は誤り"
    />
  ),
  'kj-eisei-147': () => <PipeSupportSpan title="配管の支持間隔とたわみ" />,
  'kj-eisei-148': () => <FrostProtectionSection variant="suikonuki" title="給水配管の凍結防止対策" />,
  'kj-eisei-149': () => (
    <SpecTable
      title="エアチャンバー（空気室）"
      head={['項目', '内容']}
      rows={[
        { k: '原理', v: '空気層のクッション作用で圧力変動を緩和', color: C_BLUE },
        { k: '経年変化', v: '封入空気は水に溶解し徐々に減少', color: C_RED },
        { k: '維持管理', v: '定期的な点検・空気補充が必要', color: C_ORANGE },
      ]}
      note="⚠ 「永久にメンテナンスフリー」は誤り"
    />
  ),
  'kj-eisei-150': () => (
    <SpecTable
      title="水質異常の主な原因"
      head={['原因', '内容']}
      rows={[
        { k: '配管腐食（赤水）', v: '鋼管等の金属配管の腐食', color: C_RED },
        { k: '受水槽の滞留', v: '残留塩素減少・雑菌繁殖', color: C_BLUE },
        { k: 'クロスコネクション', v: '他系統の水が混入', color: C_ORANGE },
      ]}
      note="⚠ 「水源側のみに起因」は誤り。建物内設備の管理も重要"
    />
  ),
  'kj-eisei-151': () => (
    <SpecTable
      title="レジオネラ属菌対策（給湯設備）"
      head={['項目', '目安']}
      rows={[
        { k: '増殖しやすい水温', v: '20〜50℃', color: C_RED },
        { k: '貯湯温度', v: '60℃以上に保つ', color: C_BLUE },
        { k: '末端給湯栓', v: '55℃程度以上を維持', color: C_GREEN },
      ]}
      note="⚠ 「貯湯槽の管理だけで完結」は誤り。配管・末端まで含めた管理が必要"
    />
  ),
  'kj-eisei-152': () => <CirculationReturnDiagram title="給湯循環配管（返湯管）" />,
  'kj-eisei-153': () => (
    <SpecTable
      title="瞬間式ガス給湯機の号数"
      head={['項目', '内容']}
      rows={[
        { k: '号数の定義', v: '入水温度を25℃上昇させた1分間の出湯量(L)', color: C_BLUE },
        { k: '号数と能力', v: '号数が大きいほど同時使用に強い', color: C_GREEN },
        { k: '実際の出湯量', v: '入水温度（季節）により変動', color: C_ORANGE },
      ]}
      note="⚠ 「設置年数を表す」は誤り"
    />
  ),
  'kj-eisei-154': () => (
    <TankRatioDiagram
      title="貯湯槽容量計画"
      dailyValue={100}
      dailyLabel="時間最大予想給湯量を100とした目安"
      unit="%"
      tanks={[{ label: '貯湯槽容量', ratioText: '過不足のない設定が重要', value: 60, color: '#1E5FBE' }]}
    />
  ),
  'kj-eisei-155': () => (
    <SpecTable
      title="給湯配管の伸縮継手"
      head={['項目', '内容']}
      rows={[
        { k: '伸縮量', v: '給湯配管は給水配管より大きい傾向', color: C_RED },
        { k: 'ベローズ形伸縮継手', v: '蛇腹状の伸縮部で軸方向を吸収', color: C_BLUE },
        { k: '両側の支持', v: 'ガイド（案内）支持が望ましい', color: C_GREEN },
      ]}
      note="⚠ 「完全固定で伸縮ゼロ」という設計は誤り。伸縮は吸収するのが基本"
    />
  ),
  'kj-eisei-156': () => <PipeInsulationDiagram title="給湯配管の保温と熱損失" />,
  'kj-eisei-157': () => (
    <PressureControlDiagram
      type="relief"
      title="給湯設備の逃し弁（安全弁）"
      note="⚠ 逃し弁は化粧部材ではなく異常昇圧を防ぐ安全装置"
    />
  ),
  'kj-eisei-158': () => <CathodicProtection title="貯湯槽の犠牲陽極による防食" />,
  'kj-eisei-159': () => (
    <SpecTable
      title="中央式給湯の熱源構成"
      head={['項目', '内容']}
      rows={[
        { k: '基本構成', v: '機械室にボイラー・貯湯槽等を集中設置', color: C_BLUE },
        { k: 'ヒートポンプ', v: '高COPで省エネに有利', color: C_GREEN },
        { k: '台数構成', v: '複数台構成（分散・バックアップ）も一般的', color: C_ORANGE },
      ]}
      note="⚠ 「1台構成が法令上必須」は誤り"
    />
  ),
  'kj-eisei-160': () => <WaterHammerMechanism title="給湯配管でも発生する水撃作用" />,
  'kj-eisei-161': () => <CrossFlowDiagram title="湯水混合水栓とクロスフロー現象" />,
  'kj-eisei-162': () => <CirculationReturnDiagram title="給湯循環ポンプの制御" />,
  'kj-eisei-163': () => (
    <SpecTable
      title="給湯負荷の算定"
      head={['項目', '内容']}
      rows={[
        { k: '算定方法', v: '器具給湯負荷単位×同時使用率', color: C_BLUE },
        { k: '時間最大予想給湯量', v: 'ピーク時間帯の使用量の指標', color: C_GREEN },
        { k: '建物用途の影響', v: 'ホテル・病院・住宅等で傾向が異なる', color: C_ORANGE },
      ]}
      note="⚠ 「用途にかかわらず常に一定」は誤り"
    />
  ),
  'kj-eisei-164': () => (
    <SpecTable
      title="瞬間湯沸器の給湯方式"
      head={['方式', '内容']}
      rows={[
        { k: '元止め式', v: '本体の栓で直接止水・通水', color: C_BLUE },
        { k: '先止め式', v: '末端栓の開閉に連動して着火・消火', color: C_GREEN },
      ]}
      note="⚠ 「栓の開閉と無関係に出湯し続ける」は誤り"
    />
  ),
  'kj-eisei-165': () => <CheckValveCompare title="給湯設備の逆流防止（逆止弁）" />,
  'kj-eisei-166': () => <BranchFittingCompare title="排水横枝管の合流部（45°Y管 vs 90°Tチーズ）" />,
  'kj-eisei-167': () => <StackPressureProfile title="排水立て管のブランチ間隔と圧力変動" />,
  'kj-eisei-168': () => (
    <QuadCompareGrid
      title="各個通気方式とループ通気方式"
      items={[
        { name: '各個通気方式', feature: '器具ごとに個別に設置\n通気効果高いが配管量多い', color: '#1E5FBE' },
        { name: 'ループ通気方式', feature: '複数器具をまとめて1本\n配管量少ないが効果はやや劣る', color: '#2E7D32' },
      ]}
      note="⚠ 「両者は同一構成」は誤り"
    />
  ),
  'kj-eisei-169': () => <VentSystemDiagram mode="relief" title="逃し通気管" />,
  'kj-eisei-170': () => (
    <SpecTable
      title="湿り通気管"
      head={['項目', '内容']}
      rows={[
        { k: '定義', v: '器具排水管と通気管を兼用（排水＋空気）', color: C_BLUE },
        { k: '適する器具', v: '洗面器等、排水量の少ない器具', color: C_GREEN },
        { k: '適さない器具', v: '大便器等、多量排水の器具', color: C_RED },
      ]}
      note="⚠ 「常に空気のみ」は定義と矛盾し誤り"
    />
  ),
  'kj-eisei-171': () => <VentSystemDiagram mode="stack" title="伸頂通気方式と管径（排水立て管と同径が基本）" />,
  'kj-eisei-172': () => (
    <SpecTable
      title="通気管末端の大気開放位置"
      head={['配慮事項', '内容']}
      rows={[
        { k: '窓・換気口との離隔', v: '臭気流入防止のため確保が原則', color: C_BLUE },
        { k: '積雪地域', v: '屋根面からの高さも確保', color: C_GREEN },
        { k: '出入口付近', v: '臭気拡散への配慮が特に必要', color: C_ORANGE },
      ]}
      note="⚠ 「位置は無関係、どこでもよい」は誤り"
    />
  ),
  'kj-eisei-173': () => (
    <SpecTable
      title="排水ますの設置基準"
      head={['箇所', '要否']}
      rows={[
        { k: '合流・方向変換・勾配変化箇所', v: '必須', color: C_RED },
        { k: '直線部', v: '清掃性確保のため一定間隔で必要', color: C_BLUE },
        { k: '設置間隔', v: '管径が大きいほど長くとれる傾向', color: C_GREEN },
      ]}
      note="⚠ 「直線部は不要」は誤り"
    />
  ),
  'kj-eisei-174': () => (
    <SpecTable
      title="器具排水負荷単位法"
      head={['器具', '排水負荷単位の傾向']}
      rows={[
        { k: '大便器', v: '洗面器等より大きく設定', color: C_RED },
        { k: '管径の決め方', v: '負荷単位合計＋許容排水量表で決定', color: C_BLUE },
      ]}
      note="⚠ 「配管長のみで管径決定」は誤り"
    />
  ),
  'kj-eisei-175': () => <SumpPitDiagram title="排水槽の通気管（単独で大気開放）" />,
  'kj-eisei-176': () => <SumpPitDiagram title="排水ポンプの台数計画（交互・並列運転）" />,
  'kj-eisei-177': () => (
    <SpecTable
      title="非自然流下型の排水方式"
      head={['方式', '内容']}
      rows={[
        { k: '圧送式', v: '排水槽＋ポンプで圧送。地下階等に有効', color: C_BLUE },
        { k: '真空式', v: '真空装置の負圧で輸送。勾配制約が少ない', color: C_GREEN },
      ]}
      note="⚠ 「いずれも重力のみに依存」は誤り"
    />
  ),
  'kj-eisei-178': () => (
    <SpecTable
      title="排水立て管の管径"
      head={['項目', '内容']}
      rows={[
        { k: '原則', v: '全区間で同一（縮小しない）管径', color: C_BLUE },
        { k: '細くした場合', v: '閉塞・跳ね出し作用のリスク増大', color: C_RED },
        { k: 'オフセット部', v: '流れが乱れやすく配慮が必要', color: C_ORANGE },
      ]}
      note="⚠ 「上階ほど細くする」は誤り"
    />
  ),
  'kj-eisei-179': () => (
    <SpecTable
      title="器具排水管の延長"
      head={['項目', '内容']}
      rows={[
        { k: '延長過大', v: '自己サイホン作用のリスクを高める', color: C_RED },
        { k: '許容延長', v: '管径・勾配に応じた目安がある', color: C_BLUE },
        { k: '長い場合の対応', v: '通気管の追加設置等で補強', color: C_GREEN },
      ]}
      note="⚠ 「延長は自由でよい」は誤り"
    />
  ),
  'kj-eisei-180': () => <VentSystemDiagram mode="loop" title="ループ通気方式における通気管の構成" />,
  'kj-eisei-181': () => <VentSystemDiagram mode="combined" title="高層建物における結合通気管" />,
  'kj-eisei-182': () => <SpecialFittingCrossSection title="特殊継手排水システムの適用限界" />,
  'kj-eisei-183': () => <StackFlowSection title="排水立て管内の流速（終端速度に達する）" />,
  'kj-eisei-184': () => <SumpPitDiagram title="排水槽の悪臭・腐敗防止対策" />,
  'kj-eisei-185': () => (
    <SpecTable
      title="雨水浸透ます"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '下水道・河川への流出負荷軽減、地下水涵養', color: C_BLUE },
        { k: '効果の制約', v: '透水性が低い地盤では効果が得にくい', color: C_RED },
        { k: '設置前の確認', v: '土質調査（浸透試験等）が必要', color: C_ORANGE },
      ]}
      note="⚠ 「土質調査不要、常に高性能」は誤り"
    />
  ),
  'kj-eisei-186': () => <DrainageSlopeSection title="敷地内排水管の勾配" />,
  'kj-eisei-187': () => <OffsetVentDiagram title="排水立て管のオフセット部における配管計画" />,
  'kj-eisei-188': () => (
    <SpecTable
      title="排水管の材質選定（防火区画貫通部）"
      head={['管材', '特徴']}
      rows={[
        { k: '樹脂製（硬質塩化ビニル管等）', v: '火災時に変形・焼失しやすい', color: C_RED },
        { k: '排水用鋳鉄管', v: '遮音性・耐火性に優れる', color: C_BLUE },
        { k: '防火区画貫通部', v: '不燃材料による埋め戻し等が必要', color: C_ORANGE },
      ]}
      note="⚠ 「樹脂管は防火措置一切不要」は誤り"
    />
  ),
  'kj-eisei-189': () => (
    <SpecTable
      title="大便器の洗浄水量"
      head={['項目', '内容']}
      rows={[
        { k: '節水型大便器', v: '水量低減と洗浄性能確保を両立', color: C_BLUE },
        { k: 'ロータンク式', v: 'タンク貯留水を一気に流下', color: C_GREEN },
        { k: '洗浄水量', v: '製品ごとに差があり洗浄性能と密接', color: C_ORANGE },
      ]}
      note="⚠ 「水量は製品差なし」は誤り"
    />
  ),
  'kj-eisei-190': () => (
    <SpecTable
      title="小便器の自動洗浄方式"
      head={['項目', '内容']}
      rows={[
        { k: '赤外線センサー式', v: '衛生性・節水性に優れる', color: C_BLUE },
        { k: '定時洗浄タイプ', v: '一定時間ごとに洗浄', color: C_GREEN },
        { k: '断水・停電時', v: '電気式は常に正常作動とは限らない', color: C_RED },
      ]}
      note="⚠ 「断水・停電時も常に正常作動」は誤り"
    />
  ),
  'kj-eisei-191': () => (
    <SpecTable
      title="洗面器の設置高さ"
      head={['項目', '内容']}
      rows={[
        { k: '一般的な目安', v: '床面から70〜75cm程度', color: C_BLUE },
        { k: 'バリアフリー対応', v: '低め＋足元スペース確保', color: C_GREEN },
      ]}
      note="⚠ 「常に一律高さが法定」は誤り。利用者・用途に応じた計画が原則"
    />
  ),
  'kj-eisei-192': () => (
    <SpecTable
      title="バリアフリー衛生器具"
      head={['項目', '内容']}
      rows={[
        { k: '便器高さ・手すり配置', v: '移乗動作を支援', color: C_BLUE },
        { k: 'レバー式・センサー式水栓', v: '操作性を向上', color: C_GREEN },
        { k: '非常呼び出しボタン等', v: '緊急時対応も重要', color: C_ORANGE },
      ]}
      note="⚠ 「美観のみが目的」は誤り"
    />
  ),
  'kj-eisei-193': () => (
    <SpecTable
      title="浴槽の排水設備"
      head={['項目', '内容']}
      rows={[
        { k: 'オーバーフロー口', v: '溢水を防止する', color: C_BLUE },
        { k: '排水・オーバーフロー一体型金具', v: '両方を受けられる', color: C_GREEN },
        { k: '排水管', v: 'トラップを設置し臭気逆流防止', color: C_ORANGE },
      ]}
      note="⚠ 「あふれるおそれは全くない」は誤り"
    />
  ),
  'kj-eisei-194': () => (
    <SpecTable
      title="衛生器具の材質"
      head={['材質', '特徴']}
      rows={[
        { k: 'サニタリー陶器', v: '清掃性に優れ一般器具に多用', color: C_BLUE },
        { k: 'ほうろう・ステンレス', v: '耐食性・耐久性に優れる', color: C_GREEN },
        { k: '選定の考え方', v: '用途（厨房・実験室等）に応じて選定', color: C_ORANGE },
      ]}
      note="⚠ 「どの材質でも常に同等に適する」は誤り"
    />
  ),
  'kj-eisei-195': () => (
    <VacuumBreakerDiagram
      type="atmospheric"
      title="フラッシュバルブ内蔵バキュームブレーカ"
      note="⚠ 内蔵形も可動部の経年劣化に備えた定期点検が必要"
    />
  ),
  'kj-eisei-196': () => (
    <SpecTable
      title="自動水栓（センサー水栓）"
      head={['項目', '内容']}
      rows={[
        { k: '閉め忘れ防止', v: '無駄な水の流出を抑制', color: C_BLUE },
        { k: '電源方式', v: '電池式・AC電源式など', color: C_GREEN },
        { k: '衛生性', v: '接触機会減少で向上', color: C_ORANGE },
      ]}
      note="⚠ 「節水効果は一切期待できない」は誤り"
    />
  ),
  'kj-eisei-197': () => (
    <SpecTable
      title="大便器の給水方式"
      head={['方式', '特徴']}
      rows={[
        { k: '洗浄弁式', v: '給水管から直接給水（連続使用に強い）', color: C_BLUE },
        { k: 'ロータンク式', v: 'タンク貯留水を利用（静音性に優れる）', color: C_GREEN },
      ]}
      note="⚠ 「和風・洋風で方式が一義的に決まる」は誤り"
    />
  ),
  'kj-eisei-198': () => (
    <SpecTable
      title="掃除流し・汚物流し"
      head={['器具', '内容']}
      rows={[
        { k: '掃除流し', v: '清掃用具洗浄等に用いる深めの水受け', color: C_BLUE },
        { k: '汚物流し', v: '病院等の汚物処理に配慮した設計', color: C_GREEN },
        { k: '排水管', v: 'いずれもトラップ設置が標準', color: C_ORANGE },
      ]}
      note="⚠ 「トラップなしで直結が標準」は誤り"
    />
  ),
  'kj-eisei-199': () => <GreaseTrapDiagram title="厨房用シンクとグリース阻集器" />,
  'kj-eisei-200': () => (
    <SpecTable
      title="バリアフリートイレの計画"
      head={['項目', '内容']}
      rows={[
        { k: '水栓・紙巻器', v: 'アプローチ方向を考慮して配置', color: C_BLUE },
        { k: 'L型手すり等', v: '移乗動作を補助', color: C_GREEN },
        { k: '扉形式・有効スペース', v: '重要な検討要素', color: C_ORANGE },
      ]}
      note="⚠ 「一般トイレと同一仕様でよい」は誤り"
    />
  ),
  'kj-eisei-201': () => <FireHydrantCompare title="屋内消火栓の放水性能（1号・2号）" />,
  'kj-eisei-202': () => (
    <SpecTable
      title="広範囲型2号消火栓"
      head={['項目', '内容']}
      rows={[
        { k: '操作人数', v: '1人操作が可能な構造が特徴', color: C_BLUE },
        { k: '防護範囲', v: '一般2号より広くカバーできる', color: C_GREEN },
        { k: '性能', v: '放水量・放水圧力等が高められている', color: C_ORANGE },
      ]}
      note="⚠ 「必ず2人以上での操作が必要」は誤り（1号との混同）"
    />
  ),
  'kj-eisei-203': () => (
    <SpecTable
      title="消火栓箱・ホース接続口の設置"
      head={['項目', '基準']}
      rows={[
        { k: 'ホース接続口の設置高さ', v: '床面から1.5m以下', color: C_RED },
        { k: '消火栓箱', v: '扉開閉・ホース引き出しが容易な構造', color: C_BLUE },
      ]}
      note="⚠ 「規定なし、任意の高さでよい」は誤り"
    />
  ),
  'kj-eisei-204': () => <PackageFireUnitDiagram title="パッケージ型消火設備" />,
  'kj-eisei-205': () => (
    <SpecTable
      title="住宅用スプリンクラー設備"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '初期延焼抑制と避難時間の確保', color: C_BLUE },
        { k: '水源・配管仕様', v: '業務用より簡易な構成が可能', color: C_GREEN },
      ]}
      note="⚠ 「業務用と全く同一仕様が必須」は誤り"
    />
  ),
  'kj-eisei-206': () => (
    <SpecTable
      title="スプリンクラーヘッドの標示温度"
      head={['項目', '内容']}
      rows={[
        { k: '定義', v: '感熱部が作動する温度の目安値', color: C_BLUE },
        { k: '厨房等の高温場所', v: '標示温度の高いヘッドを選定', color: C_ORANGE },
      ]}
      note="⚠ 「常に同一標示温度」は誤り"
    />
  ),
  'kj-eisei-207': () => (
    <ThreeWayCompare
      title="スプリンクラーヘッドの種類"
      panels={[
        { head: '標準型', items: ['天井設置', '下方に散水'], color: '#1E5FBE' },
        { head: '小区画型', items: ['ホテル客室等', '小区画向けの散水'], color: '#2E7D32' },
        { head: '側壁型', items: ['壁面に設置', '側方から散水'], color: '#E65100' },
      ]}
      note="⚠ 「常に標準型のみ使用」は誤り"
    />
  ),
  'kj-eisei-208': () => <DelugeSystemDiagram title="感知器と一斉開放弁の連動" />,
  'kj-eisei-209': () => <EmergencyPowerDiagram title="消火設備の非常電源" />,
  'kj-eisei-210': () => (
    <ComparePanel
      title="連結散水設備の位置づけ"
      left={{ head: '連結散水設備', items: ['地下階等を支援', '専用水源・ポンプ不要', '消防隊の送水が前提'] }}
      right={{ head: '建物利用者の消火', items: ['屋内消火栓等が対応', '自己消火が主目的ではない'] }}
      note="⚠ 「利用者の自己消火が主目的」は誤り"
    />
  ),
  'kj-eisei-211': () => (
    <FlowSteps
      title="ガス系消火設備の防護区画"
      steps={[
        { label: '開口部', sub: '放出前に自動閉鎖' },
        { label: '放出', sub: '濃度を保持' },
        { label: '気密維持', sub: '立入禁止を継続' },
        { label: '確認後', sub: '排出装置で換気' },
      ]}
      note="⚠ 「常時開口部を開放」が基準というのは誤り"
    />
  ),
  'kj-eisei-212': () => (
    <SpecTable
      title="粉末消火設備"
      head={['項目', '内容']}
      rows={[
        { k: '消火原理', v: '消火粉末による負触媒効果', color: C_BLUE },
        { k: '適応火災', v: '油火災(B)・電気火災(C)', color: C_ORANGE },
        { k: '適用場所', v: '駐車場・通信機器室等、水損回避先', color: C_GREEN },
      ]}
      note="⚠ 「水を用いる設備」は誤り"
    />
  ),
  'kj-eisei-213': () => (
    <SpecTable
      title="移動式消火設備"
      head={['項目', '内容']}
      rows={[
        { k: '操作方式', v: 'ホースリール等を人が操作', color: C_BLUE },
        { k: '設置', v: '固定式より簡易な設置が可能', color: C_GREEN },
      ]}
      note="⚠ 「固定式と同一の自動作動機構」は誤り"
    />
  ),
  'kj-eisei-214': () => (
    <SpecTable
      title="消防用水源（防火水槽・消火水槽）"
      head={['項目', '内容']}
      rows={[
        { k: '有効水量', v: '放水量・放水継続時間等から算定', color: C_BLUE },
        { k: '採水口', v: '消防車が吸管で採水できるよう設置', color: C_GREEN },
        { k: '用途変更時', v: '所要性能が変われば再検討が必要', color: C_RED },
      ]}
      note="⚠ 「用途変更があっても再検討不要」は誤り"
    />
  ),
  'kj-eisei-215': () => <SendWaterInletDiagram title="消防用の送水口・採水口" />,
  'kj-eisei-216': () => <AuxiliaryHoseDiagram title="スプリンクラー設備の補助散水栓" />,
  'kj-eisei-217': () => (
    <ComparePanel
      title="屋外消火栓の形式選定"
      left={{ head: '地上式', items: ['一般的な設置形式', '視認しやすい'] }}
      right={{ head: '地下式（ピット内）', items: ['積雪・寒冷地等に適する', '設置環境に応じ選定'] }}
      note="⚠ 「設置間隔・ホース長さは無視してよい」は誤り"
    />
  ),
  'kj-eisei-218': () => <FirePumpPerformanceCurve title="消火ポンプの性能試験" />,
  'kj-eisei-219': () => <PrimingDeviceDiagram title="消火ポンプの呼水装置" />,
  'kj-eisei-220': () => <DelugeSystemDiagram title="一斉開放弁と自動警報装置" />,
  'kj-eisei-221': () => <GasDensityDrift title="LPガスの比重と容器設置上の配慮" />,
  'kj-eisei-222': () => (
    <SpecTable
      title="ガス配管の材質"
      head={['設置場所', '材質']}
      rows={[
        { k: '埋設部', v: 'ポリエチレン管（耐食性・可とう性）', color: C_BLUE },
        { k: '屋内露出部', v: '鋼管（白管等）', color: C_GREEN },
        { k: '器具接続部', v: 'ガス用フレキシブル管', color: C_ORANGE },
      ]}
      note="⚠ 「設置場所にかかわらず同等」は誤り"
    />
  ),
  'kj-eisei-223': () => <MicomMeter title="マイコンメーターの保安機能" />,
  'kj-eisei-224': () => <GasApplianceVentTypes title="ガス燃焼機器の給排気方式" />,
  'kj-eisei-225': () => (
    <SpecTable
      title="ガス漏れ警報器の作動濃度"
      head={['項目', '内容']}
      rows={[
        { k: '警報の目的', v: '爆発を未然に防止すること', color: C_BLUE },
        { k: '作動濃度', v: '爆発下限界に達する前の低濃度で警報', color: C_RED },
        { k: '検知素子', v: 'ガス種別に応じた特性を使用', color: C_GREEN },
      ]}
      note="⚠ 「爆発限界到達の瞬間にのみ作動」は誤り"
    />
  ),
  'kj-eisei-226': () => (
    <SpecTable
      title="ガス導管の圧力区分"
      head={['区分', '内容']}
      rows={[
        { k: '低圧・中圧・高圧', v: '供給圧力の実態を反映した区分', color: C_BLUE },
        { k: 'ガバナ（整圧器）', v: '中圧を減圧し低圧で需要家へ', color: C_GREEN },
        { k: '設計への影響', v: '配管材料・埋設深さの基準が異なる', color: C_ORANGE },
      ]}
      note="⚠ 「形式的分類で設計上考慮不要」は誤り"
    />
  ),
  'kj-eisei-227': () => <FuseGasCockDiagram title="ヒューズガス栓" />,
  'kj-eisei-228': () => <BulkSupply title="LPガスのバルク供給方式" />,
  'kj-eisei-229': () => (
    <SpecTable
      title="浄化槽の処理性能"
      head={['項目', '内容']}
      rows={[
        { k: 'BOD除去率', v: '流入水と放流水のBODを比較して評価', color: C_BLUE },
        { k: '放流水質基準', v: '規模・処理方式に応じて規定', color: C_GREEN },
        { k: '性能維持', v: '保守点検・清掃・水質検査が継続的に必要', color: C_RED },
      ]}
      note="⚠ 「設置直後の性能が自動的に維持される」は誤り"
    />
  ),
  'kj-eisei-230': () => (
    <SpecTable
      title="単独処理浄化槽と合併処理浄化槽"
      head={['区分', '処理範囲']}
      rows={[
        { k: '単独処理浄化槽', v: 'し尿のみ処理。雑排水は未処理のまま排出', color: C_RED },
        { k: '合併処理浄化槽', v: 'し尿と雑排水を併せて処理', color: C_GREEN },
        { k: '新設の扱い', v: '単独処理浄化槽の新設は原則不可', color: C_BLUE },
      ]}
      note="⚠ 「合併処理浄化槽と処理性能上の違いはない」は誤り"
    />
  ),
  'kj-eisei-231': () => (
    <SpecTable
      title="浄化槽の維持管理義務"
      head={['項目', '頻度・内容']}
      rows={[
        { k: '保守点検・清掃', v: '浄化槽法上の義務', color: C_BLUE },
        { k: '清掃', v: '年1回以上が基準の目安', color: C_GREEN },
        { k: '法定検査', v: '水質検査も義務', color: C_ORANGE },
      ]}
      note="⚠ 「いずれも任意で省略可」は誤り"
    />
  ),
  'kj-eisei-232': () => (
    <SpecTable
      title="下水道への接続義務"
      head={['項目', '内容']}
      rows={[
        { k: '供用開始区域', v: '一定期間内の接続が原則義務', color: C_RED },
        { k: '排水設備の範囲', v: '宅地内配管〜公共汚水ますまで', color: C_BLUE },
        { k: '接続方式', v: '分流式・合流式に応じた接続が必要', color: C_GREEN },
      ]}
      note="⚠ 「いかなる場合も義務なし」は誤り"
    />
  ),
  'kj-eisei-233': () => (
    <SpecTable
      title="下水道の除害施設"
      head={['項目', '内容']}
      rows={[
        { k: '対象', v: '有害物質等を含む特定施設', color: C_RED },
        { k: '目的', v: '下水処理機能・他利用者への悪影響防止', color: C_BLUE },
        { k: '排出基準', v: '水質基準値への適合確認が必須', color: C_ORANGE },
      ]}
      note="⚠ 「無条件に排出可能」は誤り"
    />
  ),
  'kj-eisei-234': () => (
    <SpecTable
      title="貯水槽の構造体設計"
      head={['項目', '内容']}
      rows={[
        { k: '荷重検討', v: '満水時荷重（自重＋水重量）を考慮', color: C_RED },
        { k: '床の措置', v: '防水措置・排水勾配・排水口', color: C_BLUE },
        { k: '架台固定', v: 'アンカーボルトで地震時水平力に対応', color: C_GREEN },
      ]}
      note="⚠ 「自重のみで十分」は誤り"
    />
  ),
  'kj-eisei-235': () => (
    <SpecTable
      title="受水槽以下の水質管理責任"
      head={['項目', '内容']}
      rows={[
        { k: '簡易専用水道', v: '設置者に定期水質検査等が義務付け', color: C_BLUE },
        { k: '点検・清掃不足', v: '残留塩素減少・微生物繁殖の原因', color: C_RED },
        { k: '異常時対応', v: '原因調査・清掃消毒等の対策が必要', color: C_ORANGE },
      ]}
      note="⚠ 「供給水が安全なら末端も常に安全」は誤り"
    />
  ),
  'kj-eisei-236': () => (
    <FlowSteps
      title="CO2ヒートポンプ給湯機（エコキュート等）"
      steps={[
        { label: '大気熱', sub: 'ヒートポンプで集熱' },
        { label: '沸き上げ', sub: '深夜電力を活用' },
        { label: '貯湯槽', sub: '蓄えて保持' },
        { label: '給湯', sub: '日中に使用' },
      ]}
      note="⚠ 「貯湯槽なしで無限供給」は誤り（瞬間式との混同）"
    />
  ),
  'kj-eisei-237': () => <StackPressureProfile title="排水立て管内の圧力変動とトラップ保護" />,
  'kj-eisei-238': () => <TrapCrossSection type="P" title="洗面器の排水トラップ（着脱可能な構造）" />,
  'kj-eisei-239': () => (
    <SpecTable
      title="消火設備配管の耐震対策"
      head={['項目', '内容']}
      rows={[
        { k: 'エキスパンション部', v: '可とう継手で変位吸収', color: C_BLUE },
        { k: '消火水槽・ポンプ', v: 'アンカーボルトで転倒防止', color: C_GREEN },
        { k: '対象', v: '火災は地震に伴って発生することもある', color: C_RED },
      ]}
      note="⚠ 「火災時のみ使用だから地震対策不要」は誤り"
    />
  ),
  'kj-eisei-240': () => (
    <SpecTable
      title="ガス漏れ警報設備の設置義務"
      head={['項目', '内容']}
      rows={[
        { k: '対象', v: '地下街・特定の地下室等、滞留の危険が高い場所', color: C_RED },
        { k: '機能', v: '防災センター等へ警報を発する', color: C_BLUE },
        { k: '法令', v: '対象規模・用途は消防法施行令等で規定', color: C_GREEN },
      ]}
      note="⚠ 「全ての建築物に一律に義務」は誤り"
    />
  ),
};
