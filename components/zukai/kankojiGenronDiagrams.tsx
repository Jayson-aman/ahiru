import React from 'react';
import { View } from 'react-native';
import {
  SeriesCircuit, TriangleDiagram, VectorSum, YDeltaDiagram, VCurve,
  PeakCurve, Steps,
} from './ZukaiSvg';
import {
  SimpleBeamUDL, SimpleBeamPoint,
} from './KozoSvg';
import {
  LeverBalance, HeadStack, ReynoldsFlowRegime, ViscousShearPlates,
  PipeNarrowing, TorricelliTank, WaterColumnPressure, HydraulicPress,
  PipeExpansionLoss, SiphonDiagram, BuoyancyDiagram, CarbonSteelTrend,
  WeldDefects, RectSection, StressStrainCurve, BucklingColumn,
} from './ShoboKisokSvg';
import {
  TransformerRatio, TwoWattmeterDiagram,
} from './ShoboKisodSvg';
import {
  ComparePanel, ThreeWayCompare, SpecTable, TrendCurve,
  CorrosionCell, VaporPressureCurve, AirRatio, CombustionTypes,
  HeatValueBar, PressureLossFactors, CathodicProtection, PumpCurve,
  SurgingCurve, HeatExchangerU, GasLaws, AdiabaticPV, VentilationTypes,
  PipeSupportSpan,
} from './GasSvg';
import {
  FoundationTypes, ContactPressure, RCColumnSection, StressProfile,
  StoryShearDiagram,
} from './Nikkyu1KozoSvg';
import { DiagonalTruss, ColumnBucklingTypes } from './Ikkyu1KozoSvg';
import { MoistureStates } from './ConcreteZairyoSvg';
import { CarbonationCrossSection } from './ConcreteShindanSvg';
import { WCStrengthCurve, MaturityCurve, CarbonationCurve } from './ConcreteHaigoSvg';
import { SlumpConeDiagram } from './ConcreteSeizoSvg';
import { RebarCoverDiagram } from './Nikkyu1SekouSvg';
import { VoltageDropCircuit } from './KenchikuDenkiSvg';
import { PsychChart, MollierCycle, ThermalResistanceChain, VentilationMethodTypes } from './KenchikuKuchoSvg';
import { DuctPenetration } from './KenchikuBousaiSvg';
import { WallLayerSection, PeriodShiftCurve, BoundaryScale, InverseRelation } from './SekokanKenchikugakuSvg';
import {
  BernoulliVenturi, PipeVelocityProfile, CavitationNPSH, UTubeManometer,
  EjectorDiagram, CentrifugalPumpTypes, PumpCombination,
  ProtectionCoordinationTCC, HighVoltageSwitchgear, HarmonicWaveform,
  InsulationResistanceTest, EarthLeakageBreaker, MeterConnectionBasic,
  PowerTriangleBeforeAfter, RebarAnchorage, GeneratorStartingLoad,
  SoundLevelAdd,
} from './KankojiGenronSvg';

/**
 * 1級管工事施工管理技士「原論・電気・建築」科目(subject: 'genron', id prefix: kj-genron)
 * 設問ID → 図解コンポーネントのマップ。
 * data/kankoji_questions_genron2.ts (kj-genron-061〜120)
 * data/kankoji_questions_genron3.ts (kj-genron-121〜240) を対象とする。
 */

function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const kankojiGenronDiagrams: Record<string, () => React.ReactNode> = {
  // ── 流体力学・ポンプ基礎 ──
  'kj-genron-061': () => <BernoulliVenturi />,
  'kj-genron-062': () => (
    <View>
      <PumpCurve title="ポンプの運転点（特性曲線と抵抗曲線の交点）" />
      <HeadStack
        items={[
          { label: '実揚程 Ha', value: '', sign: '+' },
          { label: '配管の摩擦損失水頭 hf', value: '', sign: '+' },
          { label: '速度水頭等', value: '', sign: '+' },
        ]}
        totalLabel="全揚程 H ＝ 上記の合計"
        title="全揚程の内訳"
      />
    </View>
  ),
  'kj-genron-063': () => (
    <SpecTable
      title="ポンプの相似則（回転数Nとの関係）"
      head={['量', '回転数Nとの関係']}
      rows={[
        { k: '流量 Q', v: 'Nに比例（Q∝N）', color: '#1E5FBE' },
        { k: '揚程 H', v: 'N²に比例（H∝N²）', color: '#2E7D32' },
        { k: '軸動力 P', v: 'N³に比例（P∝N³）', color: '#D32F2F' },
      ]}
      note="⚠ 回転数をわずかに下げるだけで動力は大きく減少（インバータ制御が省エネに有効な理由）"
    />
  ),
  'kj-genron-064': () => <SurgingCurve title="ポンプのサージング（不安定運転領域）" />,
  'kj-genron-065': () => (
    <ThreeWayCompare
      title="熱の伝わり方（伝導・対流・放射）"
      panels={[
        { head: '伝導', items: ['物質内部を熱が伝わる', '固体どうしの接触が必要'], color: '#1E5FBE' },
        { head: '対流', items: ['流体の移動により熱が運ばれる', '自然対流・強制対流'], color: '#2E7D32' },
        { head: '放射', items: ['電磁波で直接熱が伝わる', '真空中でも伝わる（太陽熱）'], color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-066': () => (
    <PsychChart
      title="結露の発生（表面温度が露点温度以下になる）"
      points={[
        { t: 20, rh: 60, label: '室内空気', color: '#1E5FBE' },
        { t: 12, rh: 100, label: '壁表面（露点以下）', color: '#D32F2F', dy: 12 },
      ]}
      processes={[{ from: 0, to: 1, dashed: true, color: '#D32F2F', label: '冷却されて飽和曲線に到達→結露' }]}
    />
  ),
  'kj-genron-067': () => (
    <PsychChart
      title="湿り空気線図の基本（乾球温度・絶対湿度・相対湿度）"
      points={[{ t: 26, rh: 50, label: '状態点' }]}
    />
  ),
  'kj-genron-068': () => (
    <View>
      <AirRatio />
      <CombustionTypes />
    </View>
  ),
  'kj-genron-069': () => <CorrosionCell title="金属材料の腐食（アノード・カソード反応）" />,
  'kj-genron-070': () => (
    <ComparePanel
      title="音・振動の基礎"
      left={{ head: '音', items: ['音圧レベル[dB]は対数尺度', '周波数が高いほど高音'] }}
      right={{ head: '振動', items: ['振動レベル[dB]・加速度で評価', '固有振動数との共振に注意'] }}
    />
  ),

  // ── 電気の基礎 ──
  'kj-genron-071': () => <YDeltaDiagram title="三相交流回路（Y結線・Δ結線）" />,
  'kj-genron-072': () => <TransformerRatio n1="N1" n2="N2" v1="V1" v2="V2" i1="I1" i2="I2" title="変圧器の巻数比" />,
  'kj-genron-073': () => (
    <PowerTriangleBeforeAfter
      before={{ p: 'P', q: 'Q（遅れ）', s: 'S' }}
      after={{ q: 'Q′（縮小）', s: 'S′（縮小）' }}
      qc="Qc"
      title="電動機の力率改善（進相コンデンサの効果）"
    />
  ),
  'kj-genron-074': () => (
    <ThreeWayCompare
      title="電動機の始動方式"
      panels={[
        { head: '直入れ始動', items: ['始動電流が大（定格の6〜8倍）', '小容量機に適用'], color: '#D32F2F' },
        { head: 'スターデルタ始動', items: ['始動時はY結線で約1/3に抑制', '中容量機に多用'], color: '#E65100' },
        { head: 'リアクトル始動', items: ['直列リアクトルで緩やかに抑制', '大容量機に適用'], color: '#1E5FBE' },
      ]}
    />
  ),
  'kj-genron-075': () => (
    <ComparePanel
      title="蓄電池の種類"
      left={{ head: '鉛蓄電池', items: ['公称電圧 約2.0V/セル', '大容量・据置用に多用'] }}
      right={{ head: 'アルカリ蓄電池', items: ['公称電圧 約1.2V/セル', '過放電・低温に強く長寿命'] }}
    />
  ),
  'kj-genron-076': () => (
    <SpecTable
      title="照明の基礎用語"
      head={['用語', '意味・単位']}
      rows={[
        { k: '光束', v: '光源から出る光の量［lm］', color: '#1E5FBE' },
        { k: '光度', v: '方向あたりの光の強さ［cd］', color: '#2E7D32' },
        { k: '照度', v: '受照面に入る光束の密度［lx］', color: '#E65100' },
        { k: '輝度', v: '見かけの明るさ［cd/m²］', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-077': () => (
    <SpecTable
      title="接地工事の種類と接地抵抗値"
      head={['種類', '主な適用・接地抵抗']}
      rows={[
        { k: 'A種', v: '高圧・特別高圧機器の外箱等（10Ω以下）', color: '#D32F2F' },
        { k: 'B種', v: '高圧側と低圧側の混触防止用', color: '#E65100' },
        { k: 'C種', v: '300V超の低圧機器の外箱等（10Ω以下）', color: '#2E7D32' },
        { k: 'D種', v: '300V以下の低圧機器の外箱等（100Ω以下）', color: '#1E5FBE' },
      ]}
    />
  ),
  'kj-genron-078': () => <EarthLeakageBreaker />,
  'kj-genron-098': () => <GeneratorStartingLoad />,

  // ── 建築の基礎 ──
  'kj-genron-079': () => <WCStrengthCurve />,
  'kj-genron-080': () => <RCColumnSection />,
  'kj-genron-081': () => (
    <StoryShearDiagram
      title="建築構造の耐震設計（地震層せん断力）"
      floors={[
        { label: '3F', ci: '0.30', value: 'Q3' },
        { label: '2F', ci: '0.25', value: 'Q2' },
        { label: '1F', ci: '0.20', value: 'Q1' },
      ]}
    />
  ),
  'kj-genron-082': () => (
    <SpecTable
      title="建築物に作用する荷重の種類"
      head={['荷重', '内容']}
      rows={[
        { k: '固定荷重', v: '構造自体の重量（常時作用）', color: '#1E5FBE' },
        { k: '積載荷重', v: '人や家具等の重量', color: '#2E7D32' },
        { k: '地震力', v: '地震による水平力', color: '#D32F2F' },
        { k: '風荷重', v: '風圧による力', color: '#E65100' },
        { k: '雪荷重', v: '積雪による荷重', color: '#6A1B9A' },
      ]}
    />
  ),
  'kj-genron-083': () => <FoundationTypes />,
  'kj-genron-084': () => <PumpCurve title="送風機の特性曲線（圧力曲線と抵抗曲線の交点）" />,
  'kj-genron-085': () => <HeatExchangerU />,
  'kj-genron-086': () => (
    <ThermalResistanceChain
      title="保温材の断熱性能（熱抵抗の直列合成）"
      layers={[{ label: '配管（鋼管）' }, { label: '保温材（λ小）' }, { label: '外気側表面' }]}
    />
  ),
  'kj-genron-087': () => (
    <SpecTable
      title="配管材料の特性比較"
      head={['材料', '特徴']}
      rows={[
        { k: '鋼管', v: '強度大・腐食対策が必要', color: '#607D8B' },
        { k: '銅管', v: '耐食性に優れるが高価', color: '#E65100' },
        { k: '樹脂管', v: '軽量・耐食性良好・耐熱性に制約', color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-088': () => (
    <ComparePanel
      title="弁類の種類と特徴"
      left={{ head: '仕切弁', items: ['全開時の損失が小さい', '流量調整には不向き'] }}
      right={{ head: '玉形弁（グローブ弁）', items: ['流量調整に適する', '全開時も損失が大きい'] }}
    />
  ),
  'kj-genron-089': () => (
    <SpecTable
      title="配管の伸縮継手の種類"
      head={['種類', '特徴']}
      rows={[
        { k: 'ベローズ型', v: '波形の蛇腹で伸縮を吸収・省スペース', color: '#1E5FBE' },
        { k: 'スリーブ型', v: 'スリーブの摺動で伸縮を吸収', color: '#2E7D32' },
        { k: 'ループ型（曲げ配管）', v: '配管自体を曲げて吸収・保守性が高い', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-090': () => <PipeSupportSpan />,

  // ── 力学・計測・換気 ──
  'kj-genron-091': () => <StressStrainCurve />,
  'kj-genron-092': () => (
    <SpecTable
      title="流量・圧力の測定方法"
      head={['方式', '原理']}
      rows={[
        { k: 'オリフィス', v: '絞りの前後差圧から流量を求める', color: '#1E5FBE' },
        { k: 'ベンチュリ管', v: '絞り部の圧力低下量から流量を求める', color: '#2E7D32' },
        { k: 'ピトー管', v: '全圧と静圧の差から流速を求める', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-093': () => <VentilationMethodTypes />,
  'kj-genron-094': () => (
    <SpecTable
      title="温熱環境の評価要素"
      head={['要素', '内容']}
      rows={[
        { k: '気温', v: '室内の空気温度', color: '#1E5FBE' },
        { k: '湿度', v: '相対湿度・絶対湿度', color: '#2E7D32' },
        { k: '気流', v: '風速（コールドドラフト等）', color: '#607D8B' },
        { k: '放射（輻射）', v: '周囲表面からの熱放射', color: '#D32F2F' },
        { k: 'PMV', v: '温熱感を表す総合指標', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-095': () => <HydraulicPress title="流体の圧力（パスカルの原理）" />,
  'kj-genron-096': () => (
    <InverseRelation
      title="木造建築の耐震性"
      aLabel="耐力壁の量・バランスの良い配置"
      aDir="up"
      bLabel="建物の耐震性能"
      bDir="up"
      relationLabel="壁量とバランスが耐震性能を決める"
    />
  ),
  'kj-genron-097': () => (
    <ComparePanel
      title="空気清浄装置（エアフィルタ）"
      left={{ head: '粗じん用フィルタ', items: ['比較的大きな粉じんを捕集', '圧力損失が小さい'] }}
      right={{ head: 'HEPAフィルタ', items: ['微細な粒子まで高効率で捕集', '圧力損失は大きい'] }}
    />
  ),
  'kj-genron-099': () => (
    <View>
      <LeverBalance leftLoads={[{ dist: 60, label: '機器振動' }]} rightLoads={[{ dist: 60, label: '防振支持' }]} title="防振支持のイメージ" />
      <PeakCurve xLabel="振動数比" yLabel="伝達率" peakLabel="共振点" note="共振点を避ける設計が防振の基本" title="防振効果と振動数比" />
    </View>
  ),
  'kj-genron-100': () => <WeldDefects />,
  'kj-genron-101': () => (
    <SpecTable
      title="国際単位系（SI）の基本単位"
      head={['量', '単位']}
      rows={[
        { k: '長さ', v: 'メートル［m］', color: '#1E5FBE' },
        { k: '質量', v: 'キログラム［kg］', color: '#2E7D32' },
        { k: '時間', v: '秒［s］', color: '#607D8B' },
        { k: '電流', v: 'アンペア［A］', color: '#E65100' },
        { k: '熱力学温度', v: 'ケルビン［K］', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-102': () => (
    <SpecTable
      title="流量測定・計装の方式比較"
      head={['方式', '特徴']}
      rows={[
        { k: '差圧式（オリフィス等）', v: '絞りの前後差圧から流量を算出', color: '#1E5FBE' },
        { k: '電磁式', v: '導電性流体の起電力から流量を算出', color: '#2E7D32' },
        { k: '超音波式', v: '伝播時間差から流速・流量を算出', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-103': () => <MeterConnectionBasic />,
  'kj-genron-104': () => <PressureLossFactors />,
  'kj-genron-105': () => (
    <ThreeWayCompare
      title="建築構造の種類"
      panels={[
        { head: 'RC構造', items: ['耐火性・耐久性が高い', '自重が大きい'], color: '#1E5FBE' },
        { head: 'S構造', items: ['軽量で大スパンが可能', '耐火被覆が必要'], color: '#607D8B' },
        { head: '木構造', items: ['軽量で施工性が良い', '耐火・耐久性に配慮が必要'], color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-106': () => (
    <SpecTable
      title="熱放射の基礎"
      head={['用語', '内容']}
      rows={[
        { k: '放射率ε', v: '黒体を1としたときの放射の割合', color: '#D32F2F' },
        { k: 'ステファン・ボルツマンの法則', v: '放射熱量は絶対温度の4乗に比例', color: '#E65100' },
        { k: '形態係数', v: '放射が相手にどれだけ届くかの割合', color: '#1E5FBE' },
      ]}
    />
  ),
  'kj-genron-107': () => <ViscousShearPlates />,
  'kj-genron-108': () => <MoistureStates />,
  'kj-genron-109': () => (
    <SpecTable
      title="電動機の保護・監視要素"
      head={['保護要素', '役割']}
      rows={[
        { k: 'サーマルリレー', v: '過負荷による巻線過熱を保護', color: '#D32F2F' },
        { k: '過電流継電器(OCR)', v: '過電流による故障を検出・遮断', color: '#E65100' },
        { k: '欠相保護', v: '三相のうち1相欠落を検出', color: '#1E5FBE' },
      ]}
    />
  ),
  'kj-genron-110': () => <PipeNarrowing />,
  'kj-genron-111': () => (
    <View>
      <LeverBalance leftLoads={[{ dist: 50, label: '機器' }]} rightLoads={[{ dist: 50, label: '防振基礎' }]} title="熱源機器の防振支持" />
      <ComparePanel
        left={{ head: '騒音対策', items: ['消音器・遮音壁の設置', '発生源の密閉化'] }}
        right={{ head: '振動対策', items: ['防振ゴム・防振ばねの採用', '可とう継手の使用'] }}
      />
    </View>
  ),
  'kj-genron-112': () => (
    <PsychChart
      title="湿り空気線図上の状態変化"
      points={[
        { t: 15, rh: 90, label: '①冷却後', color: '#1E5FBE', dy: 12 },
        { t: 26, rh: 40, label: '②加熱後', color: '#D32F2F', dy: -8 },
      ]}
      processes={[{ from: 0, to: 1, color: '#E65100', label: '加熱（絶対湿度は一定）' }]}
    />
  ),
  'kj-genron-113': () => (
    <SpecTable
      title="建築設備における荷重・耐震対策"
      head={['項目', '内容']}
      rows={[
        { k: '機器の自重', v: '床・スラブへの荷重として考慮', color: '#1E5FBE' },
        { k: '耐震クラス', v: '設備の重要度に応じて区分', color: '#E65100' },
        { k: '転倒防止', v: 'アンカーボルト等で固定', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-114': () => (
    <ComparePanel
      title="照明用光源の比較"
      left={{ head: 'LED', items: ['長寿命・高効率', '発熱が少ない'] }}
      right={{ head: '蛍光灯', items: ['LEDより寿命が短い', '放電管特有の点灯回路が必要'] }}
    />
  ),
  'kj-genron-115': () => <CavitationNPSH />,
  'kj-genron-116': () => (
    <ThermalResistanceChain
      title="熱伝導・熱伝達の直列合成"
      layers={[{ label: '室内側境界層' }, { label: '壁体（熱伝導）' }, { label: '室外側境界層' }]}
    />
  ),
  'kj-genron-117': () => (
    <InverseRelation
      title="電動機のインバータ制御（V/f一定制御）"
      aLabel="インバータの出力周波数"
      aDir="down"
      bLabel="同期速度・回転数"
      bDir="down"
      relationLabel="Ns＝120f/pなので周波数に比例して回転速度が変わる"
    />
  ),
  'kj-genron-118': () => <CarbonationCurve />,
  'kj-genron-119': () => <PressureLossFactors title="配管の管内圧力損失を低減する方法" />,
  'kj-genron-120': () => (
    <PsychChart
      title="露点温度・結露"
      points={[{ t: 26, rh: 50, label: '室内空気' }, { t: 14.9, rh: 100, label: '露点温度', color: '#D32F2F', dy: 12 }]}
    />
  ),

  // ── genron3（121〜240） ──
  'kj-genron-121': () => (
    <InverseRelation
      title="流体の圧縮性"
      aLabel="気体にかかる圧力"
      aDir="up"
      bLabel="体積（気体は大きく変化）"
      bDir="down"
      relationLabel="気体は圧縮性が大きく、液体はほぼ非圧縮性"
    />
  ),
  'kj-genron-122': () => <HydraulicPress />,
  'kj-genron-123': () => (
    <View>
      <WaterColumnPressure title="水深とゲージ圧（静水圧）" />
      <Steps steps={['p＝ρ×g×h', '＝1,000×9.8×5', '＝49,000Pa≒49kPa ✓']} />
    </View>
  ),
  'kj-genron-124': () => <ViscousShearPlates title="流体の粘性（ニュートンの粘性法則）" />,
  'kj-genron-125': () => <PressureLossFactors title="配管の摩擦損失" />,
  'kj-genron-126': () => <PipeVelocityProfile />,
  'kj-genron-127': () => (
    <View>
      <PumpCurve title="ポンプ軸動力の算出" />
      <Steps steps={['Q＝1.2m³/min＝0.02m³/s', '水動力Pw＝ρgQH＝1,000×9.8×0.02×20＝3,920W', '軸動力P＝Pw／η＝3,920／0.65≒6.0kW ✓']} />
    </View>
  ),
  'kj-genron-128': () => (
    <SpecTable
      title="送風機の圧力（全圧・静圧・動圧）"
      head={['用語', '内容']}
      rows={[
        { k: '動圧', v: '流速に基づく圧力（v²に比例）', color: '#1E5FBE' },
        { k: '静圧', v: '管壁に垂直にかかる圧力', color: '#2E7D32' },
        { k: '全圧', v: '全圧＝静圧＋動圧', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-129': () => (
    <SpecTable
      title="ポンプの比速度Nsとポンプ形式"
      head={['比速度Ns', '適したポンプ形式']}
      rows={[
        { k: '低い', v: '渦巻きポンプ（高揚程・小流量向き）', color: '#1E5FBE' },
        { k: '中間', v: '斜流ポンプ', color: '#2E7D32' },
        { k: '高い', v: '軸流ポンプ（低揚程・大流量向き）', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-130': () => <UTubeManometer />,
  'kj-genron-131': () => <PumpCurve title="ポンプの締切運転（吐出し量ゼロ）" />,
  'kj-genron-132': () => (
    <TrendCurve
      title="配管径の決定に用いる経済流速"
      xLabel="流速（配管径）"
      yLabel="コスト"
      path="M 50 40 Q 110 60 150 90 Q 190 60 278 32"
      zones={[{ x: 130, w: 40, color: '#E65100', label: '経済流速' }]}
      note="配管費と運転（ポンプ動力）費の合計が最小となる流速を選ぶ"
    />
  ),
  'kj-genron-133': () => <SiphonDiagram />,
  'kj-genron-134': () => <EjectorDiagram />,
  'kj-genron-135': () => <CavitationNPSH title="ポンプのキャビテーションとNPSH" />,
  'kj-genron-136': () => <CentrifugalPumpTypes />,
  'kj-genron-137': () => (
    <SpecTable
      title="ダクト設計法「等摩擦法」"
      head={['項目', '内容']}
      rows={[
        { k: '基本方針', v: '単位長さあたりの摩擦損失を一定にして断面を決める', color: '#1E5FBE' },
        { k: '特徴', v: '設計が簡便で広く用いられる', color: '#2E7D32' },
        { k: '注意点', v: '末端ほど風量が減り断面を絞っていく', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-138': () => (
    <View>
      <PumpCurve title="送風機軸動力の算出" />
      <Steps steps={['Q＝600m³/min＝10m³/s', '水動力＝Q×Pt＝10×500＝5,000W', '軸動力＝水動力／η＝5,000／0.6≒8.3kW ✓']} />
    </View>
  ),
  'kj-genron-139': () => <PipeNarrowing title="オリフィスによる流量測定（絞りによる差圧）" />,
  'kj-genron-140': () => (
    <View>
      <PipeExpansionLoss title="局部損失のイメージ（形状変化による損失）" />
      <Steps steps={['h＝n・ζ・v²／2g', '＝2×0.5×(2.0)²／(2×9.8)', '＝1.0×4／19.6≒0.20m ✓']} />
    </View>
  ),
  'kj-genron-141': () => (
    <SpecTable
      title="熱力学第一法則（エネルギー保存則）"
      head={['式', '意味']}
      rows={[
        { k: 'ΔU＝Q－W', v: '内部エネルギー変化＝加えた熱－系がした仕事', color: '#1E5FBE' },
        { k: 'Q', v: '系に加えられた熱量', color: '#D32F2F' },
        { k: 'W', v: '系が外部にした仕事', color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-142': () => (
    <SpecTable
      title="熱力学第二法則"
      head={['内容', '説明']}
      rows={[
        { k: 'エントロピー増大則', v: '孤立系のエントロピーは自然には減少しない', color: '#1E5FBE' },
        { k: '熱の移動方向', v: '熱は高温側から低温側へ自然に移動する', color: '#D32F2F' },
        { k: '不可逆性', v: '現実の過程はすべて不可逆（損失を伴う）', color: '#607D8B' },
      ]}
    />
  ),
  'kj-genron-143': () => (
    <View>
      <GasLaws />
      <Steps steps={['p₁V₁／T₁＝p₂V₂／T₂', '200×2／300＝300×1.5／T₂', 'T₂＝450×300／400≒338K ✓']} />
    </View>
  ),
  'kj-genron-144': () => <GasLaws title="ボイル・シャルルの法則" />,
  'kj-genron-145': () => (
    <View>
      <TrendCurve
        xLabel="加えた熱量"
        yLabel="水の温度"
        path="M 50 110 L 270 30"
        note="顕熱：温度変化を伴う熱量 Q＝m・c・ΔT"
        title="顕熱量の計算"
      />
      <Steps steps={['Q＝m・c・ΔT', '＝50×4.2×(80－20)', '＝50×4.2×60＝12,600kJ≒12.6MJ ✓']} />
    </View>
  ),
  'kj-genron-146': () => (
    <ThermalResistanceChain
      title="壁体の熱抵抗の直列合成"
      layers={[{ label: '室内側表面' }, { label: '断熱材' }, { label: '外壁材' }, { label: '外気側表面' }]}
    />
  ),
  'kj-genron-147': () => (
    <View>
      <ThermalResistanceChain
        title="熱貫流率と熱抵抗の関係"
        layers={[{ label: '表面熱伝達抵抗等含む合計', value: 'R＝2.5m²・K/W' }]}
      />
      <Steps steps={['K＝1／R', '＝1／2.5＝0.4W/(m²・K) ✓']} />
    </View>
  ),
  'kj-genron-148': () => (
    <ThermalResistanceChain
      title="中空層（空気層）の断熱性能"
      layers={[{ label: '外壁材' }, { label: '中空層（空気）' }, { label: '断熱材' }, { label: '内壁材' }]}
      note="中空層は厚さを増しても対流が生じ、断熱性能の向上には限界がある"
    />
  ),
  'kj-genron-149': () => <MollierCycle title="逆カルノーサイクルとCOP" />,
  'kj-genron-150': () => (
    <View>
      <MollierCycle title="逆カルノーサイクルのCOP計算" />
      <Steps steps={['Te＝268K、Tc＝318K', 'COP＝Te／(Tc－Te)＝268／(318－268)', '＝268／50＝5.36≒5.4 ✓']} />
    </View>
  ),
  'kj-genron-151': () => (
    <PsychChart
      title="空気調和における顕熱比（SHF）"
      points={[{ t: 26, rh: 50, label: '室内状態点' }, { t: 14, rh: 90, label: '冷却コイル出口', color: '#1E5FBE', dy: 12 }]}
      processes={[{ from: 0, to: 1, color: '#1E5FBE', label: 'SHF＝顕熱／(顕熱＋潜熱)＝プロセス線の傾き' }]}
    />
  ),
  'kj-genron-152': () => (
    <PsychChart
      title="湿球温度・乾球温度"
      points={[{ t: 26, rh: 50, label: '乾球温度26℃' }]}
      note="湿球温度は乾球温度以下。相対湿度100%で両者は一致する"
    />
  ),
  'kj-genron-153': () => (
    <View>
      <PsychChart title="比エンタルピーの計算（状態点）" points={[{ t: 26, x: 10, label: 't＝26℃, x＝0.010kg/kg(DA)' }]} />
      <Steps steps={['h＝1.006t＋(1.86t＋2501)x', '＝1.006×26＋(1.86×26＋2501)×0.010', '＝26.16＋25.49≒51.6kJ/kg(DA) ✓']} />
    </View>
  ),
  'kj-genron-154': () => (
    <View>
      <HeadStack
        title="氷から水蒸気までの熱量の内訳"
        items={[
          { label: '①氷の顕熱（－10→0℃）', value: '42kJ', sign: '+' },
          { label: '②融解潜熱（0℃一定）', value: '668kJ', sign: '+' },
          { label: '③水の顕熱（0→100℃）', value: '840kJ', sign: '+' },
          { label: '④蒸発潜熱（100℃一定）', value: '4,514kJ', sign: '+' },
        ]}
        totalLabel="合計 ≒ 6,064kJ ≒ 6.1MJ"
      />
      <Steps steps={['①42kJ＋②668kJ＋③840kJ＋④4,514kJ', '＝6,064kJ≒6.1MJ ✓']} />
    </View>
  ),
  'kj-genron-155': () => <CombustionTypes title="燃料の燃焼（予混合・拡散燃焼）" />,
  'kj-genron-156': () => <HeatValueBar />,
  'kj-genron-157': () => (
    <HeadStack
      title="ボイラー効率（入力＝有効熱＋損失）"
      items={[{ label: '有効に伝わった熱', value: '', sign: '+' }, { label: '排ガス損失等', value: '', sign: '+' }]}
      totalLabel="入力熱量＝有効熱＋損失（効率＝有効熱／入力熱量）"
    />
  ),
  'kj-genron-158': () => <ThermalResistanceChain title="熱伝達（境界層を介した熱移動）" layers={[{ label: '流体' }, { label: '境界層' }, { label: '固体表面' }]} />,
  'kj-genron-159': () => (
    <SpecTable
      title="熱放射の基礎（再確認）"
      head={['用語', '内容']}
      rows={[
        { k: '放射率ε', v: '黒体を1とした放射の割合（0〜1）', color: '#D32F2F' },
        { k: 'ステファン・ボルツマンの法則', v: '放射エネルギーは絶対温度の4乗に比例', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-160': () => (
    <WallLayerSection
      title="熱橋（ヒートブリッジ）"
      layers={[{ label: '断熱材' }, { label: '柱・梁（熱を通しやすい）', highlight: true }, { label: '断熱材' }]}
      note="断熱材が切れる部分（熱橋）で熱損失・表面結露が生じやすい"
    />
  ),
  'kj-genron-161': () => (
    <BoundaryScale
      title="音圧レベルの目安スケール"
      bands={[
        { label: '静か', sub: '30〜40dB', color: '#2E7D32' },
        { label: '通常の会話', sub: '60dB前後', color: '#1E5FBE' },
        { label: '騒音', sub: '80dB以上', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-162': () => (
    <SoundLevelAdd
      sources={[{ label: '騒音源1', db: 80 }, { label: '騒音源2', db: 80 }]}
      totalLabel="L合成＝80＋10log₁₀2＝80＋3.0＝83dB"
    />
  ),
  'kj-genron-163': () => (
    <View>
      <LeverBalance leftLoads={[{ dist: 50, label: '機器の振動' }]} rightLoads={[{ dist: 50, label: '防振ゴム・ばね' }]} title="機器の防振支持" />
      <TrendCurve xLabel="振動数比" yLabel="振動伝達率" path="M 40 30 Q 100 120 150 70 Q 220 20 280 90" note="共振点（振動数比＝1）を避けることが防振設計の要点" />
    </View>
  ),
  'kj-genron-164': () => <PeakCurve xLabel="振動数" yLabel="振幅" peakLabel="固有振動数" note="固有振動数に近い外力が働くと共振し振幅が急増する" title="固有振動数と共振" />,
  'kj-genron-165': () => (
    <ComparePanel
      title="遮音と吸音"
      left={{ head: '遮音', items: ['音を反射・遮断して透過を防ぐ', '重く密な材料が有効'] }}
      right={{ head: '吸音', items: ['音のエネルギーを吸収する', '多孔質材料が有効（反射を減らす）'] }}
    />
  ),
  'kj-genron-166': () => <VaporPressureCurve title="湿り空気の飽和水蒸気圧（温度との関係）" />,
  'kj-genron-167': () => <PsychChart title="湿り空気線図の読み方" points={[{ t: 26, rh: 50, label: '状態点' }]} />,
  'kj-genron-168': () => <PsychChart title="露点温度" points={[{ t: 26, rh: 50, label: '状態点' }, { t: 14.9, rh: 100, label: '露点温度', color: '#D32F2F', dy: 12 }]} />,
  'kj-genron-169': () => (
    <ThreeWayCompare
      title="加湿方式の比較"
      panels={[
        { head: '蒸気式', items: ['即効性が高い', 'ボイラー等の熱源が必要'], color: '#D32F2F' },
        { head: '水噴霧式（気化式含む）', items: ['加湿時に室温が下がりやすい', '水質管理が必要'], color: '#1E5FBE' },
        { head: '気化式', items: ['加湿エレメントに水を供給し自然蒸発', '衛生的だが加湿量が限定的'], color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-170': () => (
    <View>
      <PsychChart
        title="混合空気の絶対湿度"
        points={[
          { t: 32, x: 18, label: '外気100m³/min', color: '#D32F2F' },
          { t: 26, x: 10, label: '還気300m³/min', color: '#1E5FBE', dy: 14 },
          { t: 27.5, x: 12, label: '混合後', color: '#2E7D32', dy: -8 },
        ]}
      />
      <Steps steps={['x混合＝(G₁x₁＋G₂x₂)／(G₁＋G₂)', '＝(100×0.018＋300×0.010)／400', '＝4.8／400＝0.012kg/kg(DA) ✓']} />
    </View>
  ),

  // ── 電気（171〜200） ──
  'kj-genron-171': () => (
    <View>
      <SeriesCircuit items={[{ type: 'R', label: 'R＝20Ω' }]} source="V＝100V" title="オームの法則による消費電力" />
      <Steps steps={['P＝V²／R＝100²／20＝500W', '検算：I＝V／R＝5A、P＝VI＝500W ✓']} />
    </View>
  ),
  'kj-genron-172': () => <TriangleDiagram base="P（有効電力）" height="Q（無効電力）" hyp="S（皮相電力）" angle="θ" title="単相交流回路の電力三角形" />,
  'kj-genron-173': () => <SeriesCircuit items={[{ type: 'L', label: 'XL' }, { type: 'C', label: 'XC' }]} title="交流回路のリアクタンス" />,
  'kj-genron-174': () => <PeakCurve xLabel="周波数" yLabel="電流" peakLabel="共振周波数f₀" note="RLC直列回路ではXL＝XCとなる周波数で電流が最大になる" title="RLC直列回路の共振" />,
  'kj-genron-175': () => <YDeltaDiagram title="三相交流回路の結線（Y結線・Δ結線）" />,
  'kj-genron-176': () => <TransformerRatio n1="N1" n2="N2" title="変圧器の原理（電磁誘導）" />,
  'kj-genron-177': () => (
    <View>
      <HeadStack
        title="変圧器の効率（入力＝出力＋損失）"
        items={[{ label: '出力', value: '9.5kW', sign: '+' }, { label: '損失（鉄損＋銅損）', value: '0.5kW', sign: '+' }]}
        totalLabel="入力＝10kW、η＝9.5／10＝95%"
      />
      <Steps steps={['入力＝出力＋損失＝9.5＋0.5＝10kW', 'η＝出力／入力＝9.5／10＝0.95＝95% ✓']} />
    </View>
  ),
  'kj-genron-178': () => (
    <SpecTable
      title="かご形誘導電動機の構造・特性"
      head={['部位', '役割']}
      rows={[
        { k: '固定子', v: '回転磁界をつくる巻線を持つ', color: '#1E5FBE' },
        { k: '回転子（かご形）', v: '誘導電流を生じ回転力を発生', color: '#E65100' },
        { k: 'すべりs', v: '同期速度と回転速度の差の割合', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-179': () => <VCurve />,
  'kj-genron-180': () => (
    <ComparePanel
      title="直流電動機の種類"
      left={{ head: '直巻電動機', items: ['始動トルクが大きい', '無負荷運転は危険（回転数過大）'] }}
      right={{ head: '分巻電動機', items: ['回転数がほぼ一定', '始動トルクは直巻より小さい'] }}
    />
  ),
  'kj-genron-181': () => (
    <InverseRelation
      title="インバータ（VVVF）制御"
      aLabel="出力周波数f"
      aDir="down"
      bLabel="同期速度Ns（Ns＝120f／p）"
      bDir="down"
      relationLabel="周波数を変えると回転速度が連続的に変化する"
    />
  ),
  'kj-genron-182': () => (
    <ThreeWayCompare
      title="三相誘導電動機の始動方式"
      panels={[
        { head: '全電圧（直入れ）始動', items: ['始動電流が最大', '小容量機向き'], color: '#D32F2F' },
        { head: 'スターデルタ始動', items: ['始動電流を約1/3に抑制', '中容量機向き'], color: '#E65100' },
        { head: 'リアクトル始動・インバータ始動', items: ['始動電流を緩やかに抑制', '大容量機向き'], color: '#1E5FBE' },
      ]}
    />
  ),
  'kj-genron-183': () => <PeakCurve xLabel="すべり s" yLabel="トルク T" peakLabel="最大トルク" note="誘導電動機のトルクはすべりに応じて変化する（トルク-すべり曲線）" title="誘導電動機のすべりとトルク" />,
  'kj-genron-184': () => (
    <View>
      <PowerTriangleBeforeAfter
        before={{ p: '100kW', q: '133.3kvar', s: 'S' }}
        after={{ q: '0kvar', s: 'S′＝P' }}
        qc="133.3kvar"
        title="進相コンデンサ容量の計算（力率1.0へ改善）"
      />
      <Steps steps={['Q₁＝P・tanθ₁＝100×(0.8／0.6)≒133.3kvar', '力率1.0改善→Q₂＝0', 'Qc＝Q₁－Q₂≒133.3kvar ✓']} />
    </View>
  ),
  'kj-genron-185': () => <VoltageDropCircuit title="配電線路における電圧降下" />,
  'kj-genron-186': () => (
    <SpecTable
      title="電線の許容電流の考え方"
      head={['要因', '許容電流への影響']}
      rows={[
        { k: '電線の太さ', v: '太いほど許容電流は大きい', color: '#1E5FBE' },
        { k: '周囲温度', v: '高いほど許容電流は小さくなる', color: '#D32F2F' },
        { k: '配線方法（敷設状態）', v: '密集・管内配線は補正が必要', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-187': () => (
    <SpecTable
      title="電気設備の接地工事の種類（再確認）"
      head={['種類', '主な適用']}
      rows={[
        { k: 'A種', v: '高圧・特別高圧機器の外箱等', color: '#D32F2F' },
        { k: 'B種', v: '高圧と低圧の混触防止用', color: '#E65100' },
        { k: 'C種・D種', v: '低圧機器の外箱等（電圧区分で分ける）', color: '#1E5FBE' },
      ]}
    />
  ),
  'kj-genron-188': () => <EarthLeakageBreaker title="漏電遮断器の動作" />,
  'kj-genron-189': () => <ProtectionCoordinationTCC />,
  'kj-genron-190': () => <HighVoltageSwitchgear />,
  'kj-genron-191': () => <GeneratorStartingLoad title="非常用予備発電設備の負荷投入" />,
  'kj-genron-192': () => (
    <ComparePanel
      title="蓄電池の種類（再確認）"
      left={{ head: '鉛蓄電池', items: ['大容量・据置に多用', '公称電圧約2.0V/セル'] }}
      right={{ head: 'アルカリ蓄電池', items: ['過放電・低温に強い', '公称電圧約1.2V/セル'] }}
    />
  ),
  'kj-genron-193': () => (
    <SpecTable
      title="照明の測光量"
      head={['測光量', '単位']}
      rows={[
        { k: '光束', v: 'ルーメン［lm］', color: '#1E5FBE' },
        { k: '光度', v: 'カンデラ［cd］', color: '#2E7D32' },
        { k: '照度', v: 'ルクス［lx］', color: '#E65100' },
        { k: '輝度', v: 'cd/m²', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-194': () => (
    <ThreeWayCompare
      title="照明器具・光源の比較"
      panels={[
        { head: '白熱灯', items: ['演色性は良いが効率が低い', '寿命が短い'], color: '#E65100' },
        { head: '蛍光灯', items: ['効率は白熱灯より高い', '点灯回路（安定器）が必要'], color: '#1E5FBE' },
        { head: 'LED', items: ['長寿命・高効率', '発熱が少なく調光も容易'], color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-195': () => (
    <ComparePanel
      title="自動制御方式の比較"
      left={{ head: 'フィードバック制御', items: ['出力を検出して入力を修正', '外乱に強い'] }}
      right={{ head: 'シーケンス制御', items: ['あらかじめ決めた順序で動作', '出力の検出は行わない'] }}
    />
  ),
  'kj-genron-196': () => <MeterConnectionBasic title="電気計測器の接続方法" />,
  'kj-genron-197': () => (
    <SpecTable
      title="国際単位系（SI）の基本単位（再確認）"
      head={['量', '単位']}
      rows={[
        { k: '長さ・質量・時間', v: 'm・kg・s', color: '#1E5FBE' },
        { k: '電流', v: 'アンペア［A］', color: '#E65100' },
        { k: '熱力学温度・物質量・光度', v: 'K・mol・cd', color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-198': () => <TwoWattmeterDiagram w1="W1" w2="W2" />,
  'kj-genron-199': () => <HarmonicWaveform />,
  'kj-genron-200': () => <InsulationResistanceTest />,

  // ── 建築（201〜230） ──
  'kj-genron-201': () => (
    <ThreeWayCompare
      title="建築構造の分類"
      panels={[
        { head: 'RC構造', items: ['耐火・耐久性が高い', '自重が大きい'], color: '#1E5FBE' },
        { head: 'S構造', items: ['軽量・大スパンが可能', '耐火被覆が必要'], color: '#607D8B' },
        { head: '木構造', items: ['軽量・施工性が良い', '耐火・耐久性に配慮が必要'], color: '#2E7D32' },
      ]}
    />
  ),
  'kj-genron-202': () => (
    <SpecTable
      title="建築物に作用する荷重の種類（再確認）"
      head={['荷重', '内容']}
      rows={[
        { k: '固定荷重・積載荷重', v: '常時作用する荷重', color: '#1E5FBE' },
        { k: '地震力・風荷重', v: '水平方向に作用する荷重', color: '#D32F2F' },
        { k: '雪荷重', v: '積雪地域で考慮', color: '#6A1B9A' },
      ]}
    />
  ),
  'kj-genron-203': () => (
    <StoryShearDiagram
      title="地震層せん断力の算定（Qi＝Ci・Wi）"
      floors={[
        { label: '最上階', ci: '大', value: 'Ai：最大' },
        { label: '中間階', ci: '中', value: 'Ai：中間' },
        { label: '1階', ci: '小', value: 'Ai：1.0' },
      ]}
      note="Ci＝Z・Rt・Ai・Co。Aiは一般に上層階ほど大きくなる"
    />
  ),
  'kj-genron-204': () => (
    <View>
      <ThreeWayCompare
        panels={[
          { head: '耐震', items: ['建物自体の強度・粘りで耐える'], color: '#607D8B' },
          { head: '制震', items: ['ダンパーで振動エネルギーを吸収'], color: '#E65100' },
          { head: '免震', items: ['積層ゴム等で地震力の伝達を低減'], color: '#1E5FBE' },
        ]}
      />
      <PeriodShiftCurve />
    </View>
  ),
  'kj-genron-205': () => <RebarAnchorage />,
  'kj-genron-206': () => <SlumpConeDiagram title="コンクリートの調合・スランプ" />,
  'kj-genron-207': () => <MaturityCurve title="コンクリートの養生と強度発現" />,
  'kj-genron-208': () => (
    <SpecTable
      title="鉄骨構造の高力ボルト接合"
      head={['項目', '内容']}
      rows={[
        { k: '接合原理', v: '板間の摩擦力で力を伝達する摩擦接合', color: '#1E5FBE' },
        { k: '管理方法', v: 'トルクコントロール法・耐力点法等', color: '#2E7D32' },
        { k: '注意点', v: '接合面の油・さびの除去が必要', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-209': () => (
    <SpecTable
      title="鉄骨構造の耐火被覆"
      head={['材料・方式', '内容']}
      rows={[
        { k: 'ロックウール吹付け', v: '軽量で耐火性能に優れる', color: '#1E5FBE' },
        { k: '耐火塗料（発泡系）', v: '火災時に発泡して断熱層を形成', color: '#E65100' },
        { k: '必要性', v: '鉄骨は高温で強度が急激に低下するため必須', color: '#D32F2F' },
      ]}
    />
  ),
  'kj-genron-210': () => (
    <SpecTable
      title="木構造の接合部"
      head={['接合金物等', '役割']}
      rows={[
        { k: '羽子板ボルト・かど金物', v: '引張力に対する接合を補強', color: '#1E5FBE' },
        { k: '筋かい', v: '水平力（地震・風）に抵抗', color: '#D32F2F' },
        { k: 'かすがい', v: '簡易な接合に用いるが引張耐力は小さい', color: '#607D8B' },
      ]}
    />
  ),
  'kj-genron-211': () => <FoundationTypes title="建築物の基礎の種類（再確認）" />,
  'kj-genron-212': () => (
    <SpecTable
      title="地盤調査（標準貫入試験）"
      head={['項目', '内容']}
      rows={[
        { k: '試験方法', v: '63.5kgのハンマーを76cm落下させ30cm打込む回数(N値)を測定', color: '#1E5FBE' },
        { k: 'N値の意味', v: '値が大きいほど地盤が密で強固', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-213': () => <ContactPressure title="地盤の許容応力度（接地圧の考え方）" />,
  'kj-genron-214': () => (
    <SpecTable
      title="木材の性質"
      head={['項目', '内容']}
      rows={[
        { k: '含水率と強度', v: '含水率が下がるほど強度は増加（繊維飽和点以下）', color: '#1E5FBE' },
        { k: '繊維方向', v: '繊維方向の強度は直交方向より大きい', color: '#2E7D32' },
        { k: '収縮', v: '乾燥により接線方向の収縮が最も大きい', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-215': () => <CorrosionCell title="金属材料の腐食（再確認）" />,
  'kj-genron-216': () => (
    <ComparePanel
      title="建築の防水工法"
      left={{ head: 'アスファルト防水', items: ['信頼性が高く実績が多い', '重量があり工程が多い'] }}
      right={{ head: 'シート防水・塗膜防水', items: ['軽量で工期が短い', '下地の動きに追従する材料選定が重要'] }}
    />
  ),
  'kj-genron-217': () => (
    <ThermalResistanceChain
      title="建築物の断熱・気密"
      layers={[{ label: '室内' }, { label: '気密層' }, { label: '断熱材' }, { label: '外装材' }]}
      note="断熱と気密は対で機能する（気密層の欠損は断熱性能も損なう）"
    />
  ),
  'kj-genron-218': () => <StressProfile kind="bending" title="材料力学における応力度分布" />,
  'kj-genron-219': () => (
    <View>
      <BucklingColumn />
      <ColumnBucklingTypes />
    </View>
  ),
  'kj-genron-220': () => <SimpleBeamUDL title="はりのたわみ（等分布荷重）" />,
  'kj-genron-221': () => (
    <View>
      <RectSection b="300mm" h="500mm" title="RC梁の断面（自重計算）" />
      <Steps steps={['断面積＝0.3m×0.5m＝0.15m²', '体積V＝0.15×4＝0.6m³', '自重W＝0.6×24＝14.4kN ✓']} />
    </View>
  ),
  'kj-genron-222': () => (
    <TrendCurve
      title="制振ダンパーの効果"
      xLabel="振動数比"
      yLabel="応答振幅"
      path="M 40 30 Q 100 120 150 70 Q 220 30 280 90"
      zones={[{ x: 120, w: 60, color: '#1E5FBE', label: 'ダンパーで低減' }]}
      note="ダンパーが振動エネルギーを吸収し、共振時の応答を抑える"
    />
  ),
  'kj-genron-223': () => <DuctPenetration />,
  'kj-genron-224': () => <StressStrainCurve title="材料の弾性係数（ヤング係数＝直線部分の傾き）" />,
  'kj-genron-225': () => <DiagonalTruss symmetric />,
  'kj-genron-226': () => <VentilationMethodTypes title="建築基準法のシックハウス対策・換気" />,
  'kj-genron-227': () => (
    <BoundaryScale
      title="建築物の層間変形角の目安"
      bands={[
        { label: '一般の建物', sub: '1/200以下', color: '#1E5FBE' },
        { label: '層間変形角が性能に影響しない場合', sub: '1/120以下（条件あり）', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-228': () => <CarbonationCrossSection coverMm={40} carbonationMm={15} title="コンクリートの中性化" />,
  'kj-genron-229': () => <RebarCoverDiagram />,
  'kj-genron-230': () => (
    <ComparePanel
      title="免震装置の種類"
      left={{ head: '積層ゴム支承', items: ['水平方向に柔らかく変形', '鉛直方向の荷重は支持'] }}
      right={{ head: 'すべり支承・ダンパー', items: ['摩擦や減衰で地震力を低減', '復元力は積層ゴム等と組み合わせる'] }}
    />
  ),

  // ── 231〜240 ──
  'kj-genron-231': () => (
    <View>
      <PressureLossFactors title="摩擦損失水頭の計算（ダルシー・ワイスバッハの式）" />
      <Steps steps={['h＝λ(L／D)(v²／2g)', 'L/D＝50／0.1＝500、v²/2g≒0.204', 'h＝0.02×500×0.204≒2.04m ✓']} />
    </View>
  ),
  'kj-genron-232': () => (
    <View>
      <PumpCombination mode="parallel" />
      <PumpCombination mode="series" />
    </View>
  ),
  'kj-genron-233': () => <SurgingCurve title="送風機のサージング" />,
  'kj-genron-234': () => (
    <View>
      <HeatExchangerU />
      <Steps steps={['A＝Q／(K・ΔTlm)', '＝50,000／(500×20)', '＝5.0m² ✓']} />
    </View>
  ),
  'kj-genron-235': () => (
    <SpecTable
      title="冷凍能力の単位「冷凍トン」"
      head={['量', '内容']}
      rows={[
        { k: '1日本冷凍トン', v: '≒3.86kW（冷凍能力＝蒸発器での吸熱量）', color: '#1E5FBE' },
        { k: '軸動力', v: '冷凍能力／COP（COPが大きいほど動力は小さい）', color: '#E65100' },
      ]}
      note="⚠ 冷凍トンは「冷凍能力」の単位であり、圧縮機の軸動力そのものではない"
    />
  ),
  'kj-genron-236': () => (
    <InverseRelation
      title="電動機の出力とトルク（P＝Tω）"
      aLabel="回転数N（同じ出力の場合）"
      aDir="up"
      bLabel="トルクT"
      bDir="down"
      relationLabel="P＝T×(2πN／60)が一定なら、Nが大きいほどTは小さい"
    />
  ),
  'kj-genron-237': () => (
    <View>
      <PowerTriangleBeforeAfter
        before={{ p: '200kW', q: '150kvar', s: 'S₁' }}
        after={{ q: '75kvar', s: 'S₂≒213.7kVA' }}
        qc="75kvar"
        title="力率改善後の力率の計算"
      />
      <Steps steps={['Q₂＝Q₁－Qc＝150－75＝75kvar', 'S₂＝√(200²＋75²)≒213.7kVA', 'cosθ₂＝200／213.7≒0.94 ✓']} />
    </View>
  ),
  'kj-genron-238': () => (
    <SpecTable
      title="建築物の耐風設計"
      head={['要素', '内容']}
      rows={[
        { k: '速度圧q', v: '風速に基づく基準の圧力', color: '#1E5FBE' },
        { k: '風力係数Cf', v: '建物形状による圧力の補正係数', color: '#2E7D32' },
        { k: 'ガスト影響係数Gf', v: '風の変動（突風）の影響を考慮', color: '#E65100' },
      ]}
    />
  ),
  'kj-genron-239': () => <CathodicProtection title="配管の腐食・防食対策" />,
  'kj-genron-240': () => (
    <ThreeWayCompare
      title="流体・熱・電気の基礎（複合）"
      panels={[
        { head: '流体', items: ['ベルヌーイの定理', '連続の式 A₁v₁＝A₂v₂'], color: '#1E5FBE' },
        { head: '熱', items: ['熱貫流率 U＝1／R', '顕熱・潜熱の計算'], color: '#D32F2F' },
        { head: '電気', items: ['オームの法則 V＝IR', '力率改善（進相コンデンサ）'], color: '#E65100' },
      ]}
    />
  ),
};
