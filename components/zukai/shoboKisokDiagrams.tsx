import React from 'react';
import { View } from 'react-native';
import { Steps, VectorSum } from './ZukaiSvg';
import {
  SimpleBeamUDL, SimpleBeamPoint, SimpleBeamLoads, Cantilever, BeamQMDiagram,
  Steps as KozoSteps,
} from './KozoSvg';
import {
  GasLaws, StressConcentration, TrendCurve, VaporPressureCurve, CorrosionCell,
  ComparePanel, SpecTable, FlowSteps, PumpCurve,
} from './GasSvg';
import {
  LeverBalance, CoupleForces, ForceComponents, TwoForceResultant, RopeAngleSupport,
  InclinedPlane, PulleySystem, WheelAxle, HydraulicPress, WaterColumnPressure,
  PipeNarrowing, TorricelliTank, HeadStack, ViscousShearPlates, ReynoldsFlowRegime,
  PipeExpansionLoss, SiphonDiagram, BuoyancyDiagram, CarbonSteelTrend, WeldDefects,
  CompositeCentroid, RectSection, ShaftTorsion, GearPair, SpringCombo,
  StressStrainCurve, BucklingColumn, PressureVesselStress, PoissonRatio, CreepCurve,
  IronAllotropy, CircularMotion, DiameterAreaCompare,
} from './ShoboKisokSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

/**
 * 消防設備士甲種「基礎的知識（機械）」(sb-kisok-001〜100) の
 * 問題ID → SVG図解のレジストリ。diagramRegistry.tsx から読み込まれる。
 */
export const shoboKisokDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 力の合成・分解・モーメント =====
  'sb-kisok-001': () => (
    <View>
      <VectorSum l1="30 N（東）" l2="40 N（北）" lr="50 N（合力）" title="直交する2力の合成" />
      <Steps title="計算のしかた" steps={[
        '直交する2力の合力は三平方の定理で求める',
        'R＝√(F₁²＋F₂²)＝√(30²＋40²)＝√2500',
        '答え：50 N（3：4：5の直角三角形）',
      ]} />
    </View>
  ),
  'sb-kisok-002': () => (
    <View>
      <LeverBalance
        leftLoads={[{ dist: 0.4, label: '600 N' }]}
        rightLoads={[{ dist: 1.2, label: 'F' }]}
        title="てこのモーメントのつり合い"
      />
      <Steps title="計算のしかた" steps={[
        '左回りのモーメント＝右回りのモーメント：600×0.4＝F×1.2',
        '240＝1.2F',
        '答え：F＝200 N（腕が長いほど小さい力でつり合う）',
      ]} />
    </View>
  ),
  'sb-kisok-003': () => (
    <View>
      <ForceComponents angleDeg={30} F="200 N" title="力の水平分力・鉛直分力" />
      <Steps title="計算のしかた" steps={[
        'Fx＝F cosθ、Fy＝F sinθ',
        'Fx＝200×cos30°＝200×0.866',
        '答え：約173 N（鉛直分力は100 N）',
      ]} />
    </View>
  ),
  'sb-kisok-051': () => (
    <View>
      <TwoForceResultant angleDeg={60} f1="100 N" f2="100 N" r="R" title="60°をなす2力の合成" />
      <Steps title="計算のしかた" steps={[
        'R＝√(F₁²＋F₂²＋2F₁F₂cosθ)（余弦定理）',
        'R＝√(10000＋10000＋2×100×100×0.5)＝√30000',
        '答え：約173 N',
      ]} />
    </View>
  ),
  'sb-kisok-052': () => (
    <View>
      <RopeAngleSupport title="直交する2本のひもの張力" />
      <Steps title="計算のしかた" steps={[
        '直交する2本のひもでは T＝W×cos（相手側の角度）',
        'T₆₀°＝W cos30°＝100×0.866',
        '答え：約86.6 N（30°側は50 N）',
      ]} />
    </View>
  ),
  'sb-kisok-053': () => (
    <View>
      <LeverBalance
        leftLoads={[{ dist: 2, label: '180 N' }]}
        rightLoads={[{ dist: 1, label: '120 N' }, { dist: 3, label: 'F' }]}
        title="複数の荷重があるてこのつり合い"
      />
      <Steps title="計算のしかた" steps={[
        '左回りのモーメント＝右回りのモーメントの和',
        '180×2＝120×1＋F×3 → 360＝120＋3F',
        '答え：F＝80 N',
      ]} />
    </View>
  ),
  'sb-kisok-054': () => (
    <View>
      <CoupleForces F="50 N" d="0.4 m" title="偶力のモーメント" />
      <Steps title="計算のしかた" steps={[
        '偶力のモーメント M＝F×d',
        'M＝50×0.4',
        '答え：20 N・m（合力は0でも回転だけが残る）',
      ]} />
    </View>
  ),
  'sb-kisok-055': () => (
    <View>
      <CompositeCentroid title="L字形平板の重心" />
      <Steps title="計算のしかた" steps={[
        'x̄＝Σ(Aᵢxᵢ)／ΣAᵢ（面積で重みを付けた平均）',
        'x̄＝(8×2＋8×1)÷(8＋8)＝24÷16',
        '答え：1.5 cm（高さ方向の重心は2.5 cm）',
      ]} />
    </View>
  ),

  // ===== 応力・ひずみの基礎 =====
  'sb-kisok-004': () => (
    <Steps title="引張応力の計算" steps={[
      '式：σ＝W／A（応力＝荷重÷断面積）',
      '代入：σ＝10×10³ N ÷ 200 mm²',
      '答え：50 N/mm²（＝50 MPa）',
    ]} />
  ),
  'sb-kisok-005': () => (
    <Steps title="縦ひずみの計算" steps={[
      '式：ε＝λ／L（ひずみ＝伸び÷元の長さ）',
      '代入：ε＝1.2 mm ÷ 2000 mm＝0.0006',
      '答え：6×10⁻⁴（無次元）',
    ]} />
  ),
  'sb-kisok-006': () => (
    <Steps title="縦弾性係数（ヤング率）の計算" steps={[
      '式：σ＝Eε → E＝σ／ε（フックの法則）',
      '代入：E＝120 ÷ 6×10⁻⁴＝2×10⁵ N/mm²',
      '答え：約200 GPa',
    ]} />
  ),
  'sb-kisok-007': () => (
    <Steps title="棒の伸びの計算" steps={[
      '式：λ＝WL／(AE)',
      '代入：λ＝20000×3000 ÷ (100×200000)',
      '答え：3 mm',
    ]} />
  ),
  'sb-kisok-008': () => (
    <Steps title="安全率の計算" steps={[
      '式：安全率 S＝基準強さ／許容応力',
      '代入：S＝400 N/mm² ÷ 100 N/mm²',
      '答え：4（必ず1より大きい）',
    ]} />
  ),
  'sb-kisok-009': () => (
    <Steps title="必要断面積の計算" steps={[
      '式：σ＝W／A を変形して A＝W／σa',
      '代入：A＝60×10³ N ÷ 120 N/mm²',
      '答え：500 mm²（これ以上必要）',
    ]} />
  ),
  'sb-kisok-010': () => (
    <Steps title="ボルトのせん断応力の計算" steps={[
      '式：A＝πd²／4、τ＝W／A',
      '代入：A＝3.14×400÷4＝314 mm²、τ＝31400÷314',
      '答え：100 N/mm²（2面せん断ならAを2倍にして半分）',
    ]} />
  ),
  'sb-kisok-011': () => <StressStrainCurve title="軟鋼の応力ひずみ線図" />,
  'sb-kisok-012': () => (
    <View>
      <DiameterAreaCompare title="直径と引張応力の関係" />
      <Steps title="計算のしかた" steps={[
        'A＝πd²／4、σ＝W／A（応力は面積に反比例）',
        'd→2d で A→4A、よって σ→σ／4',
        '答え：4分の1倍（2乗で効くことに注意）',
      ]} />
    </View>
  ),

  // ===== はり（力学の基礎） =====
  'sb-kisok-013': () => (
    <View>
      <Cantilever load="point" P="5 kN" L="2 m" title="片持ちばり＋先端集中荷重" />
      <KozoSteps title="固定端モーメントの計算" steps={[
        '式：M＝WL（片持ちばり先端荷重は固定端が最大）',
        '代入：M＝5 kN×2 m',
        '答え：10 kN・m',
      ]} />
    </View>
  ),
  'sb-kisok-014': () => (
    <View>
      <Cantilever load="udl" w="4 kN/m" L="3 m" title="片持ちばり＋等分布荷重" />
      <KozoSteps title="固定端モーメントの計算" steps={[
        '式：M＝wL²／2',
        '代入：M＝4×3²÷2＝4×9÷2',
        '答え：18 kN・m',
      ]} />
    </View>
  ),
  'sb-kisok-015': () => (
    <View>
      <SimpleBeamPoint P="8 kN" L="6 m" title="単純ばり＋中央集中荷重" />
      <BeamQMDiagram load="point" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '式：Mmax＝WL／4',
        '代入：M＝8×6÷4',
        '答え：12 kN・m（中央位置）',
      ]} />
    </View>
  ),
  'sb-kisok-016': () => (
    <View>
      <SimpleBeamUDL w="2 kN/m" L="4 m" title="単純ばり＋等分布荷重" />
      <BeamQMDiagram load="udl" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '式：Mmax＝wL²／8',
        '代入：M＝2×4²÷8＝32÷8',
        '答え：4 kN・m（中央位置）',
      ]} />
    </View>
  ),
  'sb-kisok-017': () => (
    <View>
      <SimpleBeamLoads
        L="6 m" RA="RA" RB="RB"
        loads={[{ label: '9 kN', pos: 2 / 6, at: 'Aから2m' }]}
        title="単純ばり＋偏った集中荷重"
        note="反力は反対側支点まわりのモーメントのつり合いで求める。"
      />
      <KozoSteps title="支点Aの反力の求め方" steps={[
        'B点まわりのモーメントのつり合い：RA×6＝9×4',
        'RA＝36÷6',
        '答え：RA＝6 kN（RBは3 kN）',
      ]} />
    </View>
  ),
  'sb-kisok-018': () => (
    <View>
      <Cantilever load="udl" w="4 kN/m" L="3 m" title="片持ちばり＋等分布荷重（最大せん断力）" />
      <KozoSteps title="最大せん断力の計算" steps={[
        '式：片持ちばりではFmax＝wL（固定端）',
        '代入：F＝4 kN/m×3 m',
        '答え：12 kN（単位はkN、kN・mと見分ける）',
      ]} />
    </View>
  ),
  'sb-kisok-061': () => (
    <View>
      <SimpleBeamLoads
        L="9 m" RA="RA" RB="RB"
        loads={[{ label: '6 kN', pos: 3 / 9, at: 'Aから3m' }, { label: '3 kN', pos: 6 / 9, at: 'Aから6m' }]}
        title="単純ばり＋集中荷重2つ"
        note="Bまわりのモーメントのつり合いでRAを求める。"
      />
      <KozoSteps title="支点Aの反力の求め方" steps={[
        'RA×9＝6×6＋3×3＝36＋9＝45',
        'RA＝45÷9',
        '答え：RA＝5 kN（RBは4 kN、検算：5＋4＝9＝6＋3）',
      ]} />
    </View>
  ),
  'sb-kisok-062': () => (
    <View>
      <SimpleBeamLoads
        L="12 m" RA="RA＝8 kN" RB="RB"
        loads={[{ label: '9 kN', pos: 4 / 12, at: 'Aから4m' }, { label: '6 kN', pos: 8 / 12, at: 'Aから8m' }]}
        title="単純ばり＋集中荷重2つ（最大曲げモーメント）"
        note="各荷重の位置でMを求めて比較し、大きい方を採用する。"
      />
      <KozoSteps title="最大曲げモーメントの求め方" steps={[
        'RA＝8 kN。各荷重位置のMを求める',
        'M₁＝8×4＝32、M₂＝8×8－9×4＝64－36＝28',
        '答え：32 kN・m（Aから4mの位置が最大）',
      ]} />
    </View>
  ),

  // ===== 曲げ応力・ねじり・軸・ばね =====
  'sb-kisok-063': () => (
    <View>
      <Cantilever load="point" P="3 kN" L="2 m" title="片持ちばり＋先端集中荷重（曲げ応力）" />
      <RectSection b="50 mm" h="100 mm" title="断面（幅×高さ）" />
      <KozoSteps title="最大曲げ応力の計算" steps={[
        'M＝WL＝3000×2000＝6×10⁶ N・mm',
        'Z＝bh²／6＝50×100²÷6＝83333 mm³',
        'σ＝M／Z＝6×10⁶÷83333',
        '答え：72 N/mm²（＝72 MPa）',
      ]} />
    </View>
  ),
  'sb-kisok-064': () => (
    <View>
      <RectSection b="40 mm" h="60 mm" title="長方形断面の断面係数" />
      <Steps title="計算のしかた" steps={[
        '式：Z＝bh²／6',
        '代入：Z＝40×60²÷6＝40×3600÷6',
        '答え：24000 mm³',
      ]} />
    </View>
  ),
  'sb-kisok-065': () => (
    <Steps title="許容曲げモーメントの計算" steps={[
      '式：σ＝M／Z を変形して Ma＝σa×Z',
      '代入：Ma＝100×20000＝2,000,000 N・mm',
      '答え：2000 N・m（＝2 kN・m）',
    ]} />
  ),
  'sb-kisok-066': () => (
    <View>
      <ShaftTorsion mode="torsion" />
      <Steps title="計算のしかた" steps={[
        '式：Zp＝πd³／16、τ＝T／Zp',
        '代入：Zp＝3.14×64000÷16＝12560、τ＝125600÷12560',
        '答え：10 N/mm²',
      ]} />
    </View>
  ),
  'sb-kisok-067': () => (
    <View>
      <ShaftTorsion mode="power" />
      <Steps title="計算のしかた" steps={[
        '式：ω＝2πN／60、P＝Tω',
        '代入：ω＝2×3.14×600÷60＝62.8、P＝50×62.8',
        '答え：約3.14 kW',
      ]} />
    </View>
  ),
  'sb-kisok-068': () => (
    <View>
      <GearPair title="歯車の回転速度とトルク" />
      <Steps title="計算のしかた" steps={[
        '式：T₁N₁＝T₂N₂（動力一定）',
        '代入：T₂＝20×1200÷400＝20×3',
        '答え：60 N・m（減速するほどトルクは増える）',
      ]} />
    </View>
  ),
  'sb-kisok-069': () => (
    <View>
      <SpringCombo mode="series" />
      <Steps title="計算のしかた" steps={[
        '式：直列ばね 1／k＝1／k₁＋1／k₂＝k₁k₂／(k₁＋k₂)',
        '代入：k＝200×300÷(200＋300)＝60000÷500',
        '答え：120 N/m',
      ]} />
    </View>
  ),
  'sb-kisok-070': () => (
    <View>
      <SpringCombo mode="parallel" />
      <Steps title="計算のしかた" steps={[
        '式：並列ばね k＝k₁＋k₂',
        '代入：k＝150＋250',
        '答え：400 N/m',
      ]} />
    </View>
  ),
  'sb-kisok-071': () => <StressConcentration title="切欠きによる応力集中" />,
  'sb-kisok-072': () => (
    <TrendCurve
      title="S-N曲線（疲労寿命）"
      xLabel="繰り返し回数 N →"
      yLabel="応力振幅"
      path="M 46 34 Q 110 52 160 82 Q 210 108 282 112"
      zones={[
        { x: 40, w: 100, color: '#D32F2F', label: '高応力：短寿命' },
        { x: 180, w: 108, color: '#2E7D32', label: '疲労限度に漸近' },
      ]}
      note="⚠ 鋼には明瞭な疲労限度が存在する"
    />
  ),
  'sb-kisok-073': () => <CreepCurve title="金属材料のクリープ現象" />,
  'sb-kisok-074': () => (
    <View>
      <BucklingColumn title="オイラーの座屈荷重" />
      <Steps title="計算のしかた" steps={[
        '式：Pcr＝π²EI／Le²（両端ピンはLe＝L）',
        '代入：Pcr＝9.87×200000×4×10⁶÷2000²',
        '答え：約1974 kN（長さの2乗に反比例）',
      ]} />
    </View>
  ),
  'sb-kisok-075': () => (
    <View>
      <PressureVesselStress dir="hoop" />
      <Steps title="計算のしかた" steps={[
        '式：σ（周方向）＝pd／2t',
        '代入：σ＝2×500÷(2×5)＝1000÷10',
        '答え：100 N/mm²（軸方向応力の2倍）',
      ]} />
    </View>
  ),
  'sb-kisok-076': () => (
    <View>
      <PressureVesselStress dir="axial" />
      <Steps title="計算のしかた" steps={[
        '式：σ（軸方向）＝pd／4t',
        '代入：σ＝2×500÷(4×5)＝1000÷20',
        '答え：50 N/mm²（周方向応力の2分の1）',
      ]} />
    </View>
  ),
  'sb-kisok-077': () => (
    <View>
      <PoissonRatio />
      <Steps title="計算のしかた" steps={[
        '式：ν＝横ひずみ／縦ひずみ',
        '代入：ν＝2.4×10⁻⁴÷8×10⁻⁴',
        '答え：0.3（金属材料の代表的な値）',
      ]} />
    </View>
  ),
  'sb-kisok-095': () => (
    <Steps title="許容応力（疲労）の計算" steps={[
      '式：σa＝疲労限度／安全率',
      '代入：σa＝200÷2.5',
      '答え：80 N/mm²（静荷重用の引張強さと混同しない）',
    ]} />
  ),

  // ===== 仕事・エネルギー・簡単な機械 =====
  'sb-kisok-019': () => (
    <Steps title="仕事の計算" steps={[
      '式：W＝F×s（仕事＝力×距離）',
      '代入：W＝500 N×3 m',
      '答え：1500 J',
    ]} />
  ),
  'sb-kisok-020': () => (
    <Steps title="仕事率の計算" steps={[
      '式：P＝W／t',
      '代入：W＝500×3＝1500 J、P＝1500÷5',
      '答え：300 W（1 W＝1 J/s）',
    ]} />
  ),
  'sb-kisok-021': () => (
    <View>
      <PulleySystem strands={4} title="動滑車2個の滑車装置" />
      <Steps title="計算のしかた" steps={[
        '式：F＝W／2ⁿ（nは動滑車の個数）',
        '代入：F＝800÷2²＝800÷4',
        '答え：200 N（引く長さは荷の4倍必要）',
      ]} />
    </View>
  ),
  'sb-kisok-022': () => (
    <Steps title="位置エネルギーの計算" steps={[
      '式：E＝mgh',
      '代入：E＝20×9.8×5',
      '答え：980 J',
    ]} />
  ),
  'sb-kisok-023': () => (
    <Steps title="運動エネルギーの計算" steps={[
      '式：E＝½mv²',
      '代入：E＝0.5×2000×10²',
      '答え：100 kJ（速度2倍でエネルギーは4倍）',
    ]} />
  ),
  'sb-kisok-024': () => (
    <Steps title="最大静止摩擦力の計算" steps={[
      '式：F＝μN、水平面では N＝mg',
      '代入：N＝50×9.8＝490 N、F＝0.3×490',
      '答え：147 N',
    ]} />
  ),
  'sb-kisok-025': () => (
    <View>
      <InclinedPlane angleDeg={30} friction={false} title="摩擦のない斜面上の物体" />
      <Steps title="計算のしかた" steps={[
        '式：斜面方向の成分＝mg sinθ',
        '代入：F＝100×9.8×sin30°＝980×0.5',
        '答え：490 N（重さのちょうど半分）',
      ]} />
    </View>
  ),
  'sb-kisok-026': () => (
    <View>
      <InclinedPlane angleDeg={30} friction={true} title="滑り出す角度と摩擦係数" />
      <Steps title="計算のしかた" steps={[
        '式：mg sinθ＝μ mg cosθ → μ＝tanθ',
        '代入：μ＝tan30°＝0.5773',
        '答え：約0.58（摩擦角）',
      ]} />
    </View>
  ),
  'sb-kisok-056': () => (
    <Steps title="自由落下の計算" steps={[
      '式：h＝½gt²（初速度0）',
      '代入：h＝0.5×9.8×2²',
      '答え：19.6 m（落下距離は時間の2乗に比例）',
    ]} />
  ),
  'sb-kisok-057': () => (
    <Steps title="等加速度直線運動の計算" steps={[
      '式：s＝v₀t＋½at²',
      '代入：s＝5×4＋0.5×2×16',
      '答え：36 m',
    ]} />
  ),
  'sb-kisok-058': () => (
    <Steps title="運動方程式（摩擦あり）の計算" steps={[
      '式：a＝(加えた力－摩擦力)／質量',
      '代入：a＝(100－25)÷25',
      '答え：3 m/s²',
    ]} />
  ),
  'sb-kisok-059': () => (
    <View>
      <InclinedPlane angleDeg={30} friction={true} title="摩擦のある斜面を滑り降りる加速度" />
      <Steps title="計算のしかた" steps={[
        '式：a＝g(sinθ－μcosθ)',
        '代入：a＝9.8×(0.5－0.2×0.866)',
        '答え：約3.2 m/s²（摩擦なしなら4.9 m/s²）',
      ]} />
    </View>
  ),
  'sb-kisok-060': () => (
    <View>
      <CircularMotion title="等速円運動の向心力" />
      <Steps title="計算のしかた" steps={[
        '式：F＝mv²／r',
        '代入：F＝2×4²÷0.5',
        '答え：64 N',
      ]} />
    </View>
  ),
  'sb-kisok-093': () => (
    <View>
      <PulleySystem strands={5} title="ロープの支持本数5本の滑車装置" />
      <Steps title="計算のしかた" steps={[
        '式：F＝W／n（nは荷を支えるロープの本数）',
        '代入：F＝500÷5',
        '答え：100 N（引く距離は荷の5倍必要）',
      ]} />
    </View>
  ),
  'sb-kisok-094': () => (
    <View>
      <WheelAxle title="輪軸のつり合い" />
      <Steps title="計算のしかた" steps={[
        '式：F×R＝W×r',
        '代入：F＝800×5÷20',
        '答え：200 N（車輪を回す距離は軸の4倍必要）',
      ]} />
    </View>
  ),
  'sb-kisok-100': () => (
    <Steps title="複合機械（動滑車＋てこ）の計算" steps={[
      '式：総合利得＝（てこの利得）×（動滑車の利得）、F＝W／総合利得',
      '代入：てこの利得＝0.6÷0.15＝4、総合利得＝4×4＝16',
      'F＝800÷16',
      '答え：50 N（利得は各装置の利得の積になる）',
    ]} />
  ),

  // ===== 流体力学 =====
  'sb-kisok-027': () => (
    <View>
      <HydraulicPress title="パスカルの原理（油圧装置）" />
      <Steps title="計算のしかた" steps={[
        '式：p＝F₁／A₁＝F₂／A₂',
        '代入：p＝100÷10＝10 N/cm²、F₂＝10×200',
        '答え：2000 N（面積比20倍）',
      ]} />
    </View>
  ),
  'sb-kisok-028': () => (
    <View>
      <WaterColumnPressure title="水深20mの水圧" />
      <Steps title="計算のしかた" steps={[
        '式：p＝ρgh',
        '代入：p＝1000×9.8×20＝196000 Pa',
        '答え：約0.196 MPa',
      ]} />
    </View>
  ),
  'sb-kisok-029': () => (
    <View>
      <WaterColumnPressure title="圧力から水頭への換算" />
      <Steps title="計算のしかた" steps={[
        '式：h＝p／(ρg)',
        '代入：h＝500000 Pa ÷ (1000×9.8)',
        '答え：約51 m（0.1 MPa ≒ 10 m水柱）',
      ]} />
    </View>
  ),
  'sb-kisok-030': () => (
    <View>
      <PipeNarrowing title="管の絞りと連続の式" />
      <Steps title="計算のしかた" steps={[
        '式：A₁v₁＝A₂v₂ → v₂＝v₁(d₁／d₂)²',
        '代入：v₂＝2×(100／50)²＝2×4',
        '答え：8 m/s',
      ]} />
    </View>
  ),
  'sb-kisok-031': () => (
    <Steps title="管内流量の計算" steps={[
      '式：Q＝A×v、A＝πd²／4',
      '代入：A＝3.14×0.1²÷4＝0.00785 m²、Q＝0.00785×2',
      '答え：約942 L/min（m³/sに60000を掛けてL/minへ）',
    ]} />
  ),
  'sb-kisok-032': () => (
    <Steps title="ベルヌーイの定理（速度水頭）の計算" steps={[
      '式：全水頭＝位置水頭＋圧力水頭＋速度水頭v²／2g',
      '代入：速度水頭＝14²÷(2×9.8)＝196÷19.6',
      '答え：10 m',
    ]} />
  ),
  'sb-kisok-033': () => (
    <View>
      <TorricelliTank title="トリチェリの定理" />
      <Steps title="計算のしかた" steps={[
        '式：v＝√(2gh)',
        '代入：v＝√(2×9.8×5)＝√98',
        '答え：約9.9 m/s',
      ]} />
    </View>
  ),
  'sb-kisok-034': () => (
    <Steps title="ダルシー・ワイスバッハの式による損失水頭" steps={[
      '式：h＝λ×(L／d)×(v²／2g)',
      '代入：h＝0.03×(100／0.1)×(2²／19.6)',
      '答え：約6.12 m（損失は流速の2乗に比例、管径に反比例）',
    ]} />
  ),
  'sb-kisok-035': () => (
    <View>
      <HeadStack
        items={[
          { label: '実揚程', value: '30 m', sign: '+' },
          { label: '全損失水頭', value: '8 m', sign: '+' },
          { label: 'ノズル圧換算水頭', value: '17 m', sign: '+' },
        ]}
        totalLabel="全揚程 H＝55 m"
        title="消火ポンプの全揚程"
      />
      <Steps title="計算のしかた" steps={[
        '式：全揚程＝実揚程＋損失水頭＋放水圧力換算水頭',
        '代入：H＝30＋8＋17',
        '答え：55 m（0.17 MPa≒17 m）',
      ]} />
    </View>
  ),
  'sb-kisok-036': () => (
    <Steps title="ポンプの軸動力の計算" steps={[
      '式：P[kW]＝0.163×Q[m³/min]×H[m]／η',
      '代入：P＝0.163×2.4×50÷0.6',
      '答え：約32.6 kW（効率で割る）',
    ]} />
  ),
  'sb-kisok-037': () => (
    <Steps title="ポンプの水動力（理論動力）の計算" steps={[
      '式：P＝ρgQH（Qはm³/s、Hはm）',
      '代入：P＝1000×9.8×0.02×40＝7840 W',
      '答え：約7.84 kW（軸動力＝水動力÷効率）',
    ]} />
  ),
  'sb-kisok-038': () => (
    <View>
      <VaporPressureCurve title="キャビテーションと飽和蒸気圧" />
      <Steps title="発生条件の整理" steps={[
        '発生条件：吸込側の圧力 ≦ その水温の飽和蒸気圧',
        '水温が高いほど飽和蒸気圧が上がり発生しやすい',
        '答え：水温が高いほど発生しやすい（ウォータハンマとは別現象）',
      ]} />
    </View>
  ),
  'sb-kisok-039': () => (
    <Steps title="ウォータハンマ（水撃作用）の整理" steps={[
      '原理：流速の急変（急閉）で圧力波が生じる',
      'Δp ∝ 圧力波速度×流速変化Δv',
      '答え：流速の急変による異常圧力上昇（対策はゆっくり閉じる）',
    ]} />
  ),
  'sb-kisok-040': () => (
    <SpecTable
      title="ポンプの相似則（回転速度を1.2倍）"
      head={['物理量', '比例関係と結果']}
      rows={[
        { k: '吐出量 Q', v: 'N に比例 → 1.2倍', color: '#1E5FBE' },
        { k: '全揚程 H', v: 'N² に比例 → 1.44倍（約57.6 m）', color: '#D32F2F' },
        { k: '軸動力 P', v: 'N³ に比例 → 1.728倍', color: '#E65100' },
      ]}
      note="量は1乗・揚程は2乗・動力は3乗で増える"
    />
  ),
  'sb-kisok-081': () => (
    <View>
      <BuoyancyDiagram title="浮力（アルキメデスの原理）" />
      <Steps title="計算のしかた" steps={[
        '式：F＝ρgV',
        '代入：F＝1000×9.8×0.02',
        '答え：196 N（押しのけた流体の重さ）',
      ]} />
    </View>
  ),
  'sb-kisok-082': () => (
    <Steps title="密度の計算" steps={[
      '式：ρ＝m／V',
      '代入：ρ＝780÷100',
      '答え：7.8 g/cm³（鋼に相当）',
    ]} />
  ),
  'sb-kisok-083': () => (
    <View>
      <ViscousShearPlates title="ニュートンの粘性法則" />
      <Steps title="計算のしかた" steps={[
        '式：τ＝μ×(du／dy)',
        '代入：du／dy＝0.5÷0.001＝500、τ＝0.001×500',
        '答え：0.5 Pa',
      ]} />
    </View>
  ),
  'sb-kisok-084': () => (
    <View>
      <ReynoldsFlowRegime title="レイノルズ数と流れの状態" />
      <Steps title="計算のしかた" steps={[
        '式：Re＝ρvd／μ（無次元）',
        '代入：Re＝1000×2×0.05÷0.001',
        '答え：100000（乱流域、目安は約2000〜2300）',
      ]} />
    </View>
  ),
  'sb-kisok-085': () => (
    <View>
      <PipeExpansionLoss title="急拡大による損失水頭" />
      <Steps title="計算のしかた" steps={[
        '式：h＝(v₁－v₂)²／2g（ボルダ・カルノーの式）',
        '代入：h＝(4－1)²÷(2×9.8)＝9÷19.6',
        '答え：約0.46 m',
      ]} />
    </View>
  ),
  'sb-kisok-086': () => (
    <Steps title="オリフィスの実流量の計算" steps={[
      '式：Q実際＝Cd×Q理論（流量係数は通常1未満）',
      '代入：Q＝0.62×50',
      '答え：約31 L/min',
    ]} />
  ),
  'sb-kisok-087': () => <SiphonDiagram title="サイフォン（サイホン）の原理" />,
  'sb-kisok-088': () => (
    <ComparePanel
      title="遠心ポンプの種類"
      left={{ head: '渦巻きポンプ', items: ['案内羽根なし', '構造が簡単', '消火ポンプで多用'] }}
      right={{ head: 'タービンポンプ', items: ['案内羽根あり', '渦巻きポンプの一種', '高揚程・多段化に適する'] }}
      note="⚠ 案内羽根の有無で区別する（キャビテーション防止ではない）"
    />
  ),
  'sb-kisok-089': () => (
    <View>
      <PumpCurve title="遠心ポンプの特性曲線（Q-H）" />
      <Steps title="特徴の整理" steps={[
        'Q-H曲線は右下がり、締切運転（Q＝0）でも締切揚程を示す',
        'Q-η曲線は山形で最高効率点が存在する',
        '答え：締切運転でも揚程（締切揚程）を示す',
      ]} />
    </View>
  ),
  'sb-kisok-090': () => (
    <View>
      <HeadStack
        items={[
          { label: '大気圧水頭 Ha', value: '10.3 m', sign: '+' },
          { label: '飽和蒸気圧水頭 Hvp', value: '0.3 m', sign: '-' },
          { label: '吸込み実揚程 Hs', value: '3 m', sign: '-' },
          { label: '吸込み損失水頭 Hfs', value: '0.5 m', sign: '-' },
        ]}
        totalLabel="NPSHav＝約6.5 m"
        title="有効吸込ヘッド（NPSHav）"
      />
      <Steps title="計算のしかた" steps={[
        '式：NPSHav＝Ha－Hvp－Hs－Hfs',
        '代入：10.3－0.3－3－0.5',
        '答え：約6.5 m（NPSHav≧必要値でキャビテーション回避）',
      ]} />
    </View>
  ),
  'sb-kisok-091': () => (
    <SpecTable
      title="配管用弁（バルブ）の種類と役割"
      head={['弁の種類', '主な役割']}
      rows={[
        { k: '仕切弁', v: '全開・全閉用（損失小）', color: '#1E5FBE' },
        { k: '玉形弁', v: '流量調整用（損失大）', color: '#E65100' },
        { k: '逆止弁', v: '逆流防止（一方向のみ）', color: '#2E7D32' },
        { k: '安全弁', v: '圧力超過時に開放', color: '#D32F2F' },
      ]}
      note="⚠ 仕切弁は流量調整には使わない（全開全閉が基本）"
    />
  ),
  'sb-kisok-092': () => (
    <ComparePanel
      title="軸受の種類（ころがり軸受・すべり軸受）"
      left={{ head: 'ころがり軸受', items: ['転がり摩擦（抵抗小）', '始動抵抗が小さい', '玉軸受・ころ軸受など'] }}
      right={{ head: 'すべり軸受', items: ['滑り摩擦（抵抗大）', '構造が単純', '衝撃荷重に強い'] }}
      note="⚠「ころがる＝抵抗が小さい」で対応づけて覚える"
    />
  ),

  // ===== 機械材料 =====
  'sb-kisok-041': () => (
    <View>
      <CarbonSteelTrend />
      <Steps title="整理" steps={[
        '炭素量↑ ⇒ 硬さ・引張強さ↑／伸び・じん性・溶接性↓',
        '軟鋼（炭素少）はねばく溶接しやすい、高炭素鋼は硬いがもろい',
        '答え：強さ・硬さは増し、伸びとじん性は低下する',
      ]} />
    </View>
  ),
  'sb-kisok-042': () => (
    <FlowSteps
      title="焼入れの工程"
      steps={[
        { label: '加熱', sub: 'オーステナイト化' },
        { label: '急冷', sub: '水冷・油冷' },
        { label: '硬化', sub: 'マルテンサイト生成' },
      ]}
      note="⚠ 急冷により硬くなるがもろくなる"
    />
  ),
  'sb-kisok-043': () => (
    <SpecTable
      title="鋼の熱処理の種類"
      head={['処理名', '冷却方法と目的']}
      rows={[
        { k: '焼入れ', v: '急冷（水・油）→硬化', color: '#D32F2F' },
        { k: '焼戻し', v: '焼入れ後に再加熱→ねばりを戻す', color: '#E65100' },
        { k: '焼なまし', v: '炉冷（徐冷）→軟化', color: '#1E5FBE' },
        { k: '焼ならし', v: '空冷→組織を均一・微細化', color: '#2E7D32' },
      ]}
      note="⚠ 冷却速度：焼入れ＞焼ならし＞焼なまし"
    />
  ),
  'sb-kisok-044': () => (
    <ComparePanel
      title="ねずみ鋳鉄の性質"
      left={{ head: '鋳鉄（C 2.1%以上）', items: ['片状黒鉛を含む', '圧縮に強い', '制振性・鋳造性が良好', 'もろく引張りに弱い'] }}
      right={{ head: '鋼（C 2.1%未満）', items: ['黒鉛を含まない', '引張りに強い', '展延性に富む', '熱処理で強化しやすい'] }}
      note="⚠ 圧縮強さは引張強さの3〜4倍、ベッドや弁箱に使われる"
    />
  ),
  'sb-kisok-045': () => (
    <ComparePanel
      title="ステンレス鋼の系統"
      left={{ head: 'オーステナイト系(SUS304)', items: ['18%Cr＋8%Ni', '非磁性', '耐食性・溶接性に優れる', '焼入れ硬化しない'] }}
      right={{ head: 'マルテンサイト系', items: ['Crのみ主体', '磁性あり', '焼入れで硬化する', '耐食性は劣る'] }}
      note="⚠ 耐食性はクロムの不動態皮膜による"
    />
  ),
  'sb-kisok-046': () => (
    <SpecTable
      title="非鉄金属・合金の組成"
      head={['名称', '組成・特徴']}
      rows={[
        { k: '黄銅（真ちゅう）', v: '銅＋亜鉛。管継手・バルブに使用', color: '#E65100' },
        { k: '青銅（ブロンズ）', v: '銅＋スズ。耐食・耐摩耗に優れる', color: '#607D8B' },
        { k: 'アルミニウム', v: '比重約2.7（鉄の約1／3）。軽量', color: '#1E5FBE' },
      ]}
      note="⚠「黄（おう）＝亜鉛（あえん）」で覚える"
    />
  ),
  'sb-kisok-047': () => (
    <View>
      <CorrosionCell title="腐食電池とイオン化傾向" />
      <Steps title="整理" steps={[
        'イオン化傾向：大＝陽極（溶ける）、小＝陰極（守られる）',
        'Mg＞Al＞Zn＞Fe＞Sn＞Cu の順で左側が犠牲になる',
        '答え：イオン化傾向の大きい金属が腐食する（犠牲防食の原理）',
      ]} />
    </View>
  ),
  'sb-kisok-048': () => <WeldDefects title="溶接部の外観欠陥" />,
  'sb-kisok-049': () => (
    <ComparePanel
      title="管用ねじの種類"
      left={{ head: '管用テーパねじ', items: ['1／16のこう配', 'ねじ部で密封できる', '消火配管の基本'] }}
      right={{ head: '管用平行ねじ', items: ['平行なねじ', '別途パッキンが必要', '密封性はねじ部にない'] }}
      note="⚠ 「M12」の12は呼び径（外径）であり、ピッチではない"
    />
  ),
  'sb-kisok-050': () => (
    <Steps title="多条ねじのリードの計算" steps={[
      '式：リード L＝ピッチP×条数n、進む距離＝L×回転数',
      '代入：L＝2×3＝6 mm、距離＝6×5',
      '答え：30 mm（多条ねじは条数倍だけ早く進む）',
    ]} />
  ),
  'sb-kisok-096': () => (
    <View>
      <IronAllotropy />
      <Steps title="整理" steps={[
        '常温のα鉄＝体心立方格子（BCC）',
        '高温のγ鉄＝面心立方格子（FCC）',
        '答え：焼入れはγ鉄（オーステナイト）化してから急冷する',
      ]} />
    </View>
  ),
  'sb-kisok-097': () => (
    <ComparePanel
      title="非破壊検査の使い分け"
      left={{ head: '内部欠陥', items: ['RT：放射線透過試験', 'UT：超音波探傷試験', '空洞・内部の欠陥を検出'] }}
      right={{ head: '表面欠陥', items: ['MT：磁粉探傷試験（磁性体のみ）', 'PT：浸透探傷試験（材質を問わない）', '表面のき裂を検出'] }}
      note="⚠ 非磁性材料の表面検査には浸透探傷試験（PT）を使う"
    />
  ),
  'sb-kisok-098': () => (
    <SpecTable
      title="金属材料の硬さ試験"
      head={['試験法', '測定方法の特徴']}
      rows={[
        { k: 'ブリネル', v: '圧痕の面積から求める', color: '#1E5FBE' },
        { k: 'ロックウェル', v: '圧痕深さの差を直読。迅速', color: '#2E7D32' },
        { k: 'ビッカース', v: '微小四角錐の圧痕。薄物に向く', color: '#E65100' },
        { k: 'ショア', v: '反発高さを利用。大型現場向き', color: '#607D8B' },
      ]}
      note="⚠ 試験片の大きさ・厚さで適した方式を選ぶ"
    />
  ),
  'sb-kisok-078': () => (
    <Steps title="熱量の計算" steps={[
      '式：Q＝mcΔT',
      '代入：Q＝5×4.2×(40－20)',
      '答え：420 kJ（水の比熱4.2 kJ/(kg・K)は暗記）',
    ]} />
  ),
  'sb-kisok-079': () => (
    <Steps title="線膨張（熱による伸び）の計算" steps={[
      '式：Δl＝lαΔt',
      '代入：Δl＝10×1.2×10⁻⁵×40',
      '答え：4.8 mm（レール継目の遊間でこの伸びを吸収する）',
    ]} />
  ),
  'sb-kisok-080': () => (
    <View>
      <GasLaws title="ボイル・シャルルの法則と状態方程式" />
      <Steps title="計算のしかた" steps={[
        '式：P₁V₁／T₁＝P₂V₂／T₂',
        '代入：V₂＝1×10⁵×2×360÷(1.5×10⁵×300)',
        '答え：1.6 m³（温度は必ず絶対温度Kで代入する）',
      ]} />
    </View>
  ),
  'sb-kisok-099': () => (
    <Steps title="ボルトの締付けトルクの計算" steps={[
      '式：T＝k×F×d（kはトルク係数、dは呼び径）',
      '代入：T＝0.2×20000×0.012＝0.2×240',
      '答え：48 N・m（呼び径はmに換算して代入）',
    ]} />
  ),
};
