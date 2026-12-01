import React from 'react';
import { View } from 'react-native';
import {
  SimpleBeamUDL, SimpleBeamPoint, SimpleBeamLoads, Cantilever,
  BeamQMDiagram, SupportTypes, Steps as KozoSteps,
} from './KozoSvg';
import { SpecTable, ComparePanel } from './GasSvg';
import { DiagonalTruss, ColumnBucklingTypes } from './Ikkyu1KozoSvg';

/**
 * 一級建築士「建築構造」のクイズ画面用SVG図解レジストリ。
 * data/ikkyu1_questions_kozo.ts の各問題IDに対応する。
 * diagramRegistry.tsx には統合せず、ここで単独管理する
 * （他科目の同時編集との衝突を避けるため）。
 */
export const ikkyu1KozoDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 単純梁・等分布荷重 =====
  'ik1-ko-058': () => (
    <View>
      <SimpleBeamUDL w="w＝4kN/m" L="L＝8m" title="単純梁＋等分布荷重" />
      <BeamQMDiagram load="udl" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '公式：Mmax＝wL²/8（中央でQ＝0となり最大）',
        '代入：4×8²/8',
        '計算：4×64÷8＝32 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-066': () => (
    <View>
      <SimpleBeamUDL w="w＝6kN/m" L="L＝10m" title="単純梁＋等分布荷重（反力＝最大せん断力）" />
      <KozoSteps title="支点反力（最大せん断力）の計算" steps={[
        '公式：R＝wL/2（全荷重wLの半分）',
        '代入：6×10÷2',
        '計算：60÷2＝30 kN ✓',
      ]} />
    </View>
  ),
  'ik1-ko-124': () => (
    <View>
      <SimpleBeamUDL w="w＝4kN/m" L="L＝5m" title="単純梁＋等分布荷重" />
      <BeamQMDiagram load="udl" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '公式：Mmax＝wL²/8',
        '代入：4×5²/8＝4×25÷8',
        '計算：100÷8＝12.5 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-205': () => (
    <View>
      <SimpleBeamUDL w="w＝8kN/m" L="L＝9m" title="単純梁＋等分布荷重" />
      <BeamQMDiagram load="udl" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '公式：Mmax＝wL²/8',
        '代入：8×9²/8＝8×81÷8',
        '計算：648÷8＝81 kN・m ✓',
      ]} />
    </View>
  ),

  // ===== 単純梁・中央集中荷重 =====
  'ik1-ko-060': () => (
    <View>
      <SimpleBeamPoint P="P＝20kN" L="L＝6m" title="単純梁＋中央集中荷重" />
      <BeamQMDiagram load="point" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '公式：Mmax＝PL/4（中央）',
        '代入：20×6÷4',
        '計算：120÷4＝30 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-115': () => (
    <View>
      <SimpleBeamPoint P="P＝12kN" L="L＝6m" title="単純梁＋中央集中荷重" />
      <BeamQMDiagram load="point" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '公式：Mmax＝PL/4',
        '代入：12×6÷4＝18 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-207': () => (
    <View>
      <SimpleBeamPoint P="P＝16kN" L="L＝8m" title="単純梁＋中央集中荷重" />
      <BeamQMDiagram load="point" />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '公式：Mmax＝PL/4',
        '代入：16×8÷4＝32 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-062': () => (
    <View>
      <SimpleBeamPoint P="P" L="L" title="単純梁＋中央集中荷重のたわみ" />
      <KozoSteps title="スパンを2倍にした場合のたわみ" steps={[
        'たわみの公式：δ＝PL³/48EI（Lの3乗に比例）',
        'スパンを2倍にすると、L³は2³＝8倍になる',
        '他の条件(P・E・I)は変えないので、たわみは8倍になる ✓',
      ]} />
    </View>
  ),

  // ===== 片持ち梁 =====
  'ik1-ko-059': () => (
    <View>
      <Cantilever load="point" P="P＝12kN" L="L＝3m" title="片持ち梁＋先端集中荷重" />
      <KozoSteps title="固定端モーメントの計算" steps={[
        '公式：M＝P×L（荷重×固定端までの距離）',
        '代入：12×3',
        '計算：36 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-116': () => (
    <View>
      <Cantilever load="point" P="P＝8kN" L="L＝4m" title="片持ち梁＋先端集中荷重のたわみ" />
      <KozoSteps title="先端たわみの計算" steps={[
        '公式：δ＝PL³/(3EI)',
        '代入：8×4³/(3×4.0×10⁴)＝8×64/120,000',
        '計算：512÷120,000＝0.00427m＝約4.3mm ✓',
      ]} />
    </View>
  ),
  'ik1-ko-206': () => (
    <View>
      <Cantilever load="point" P="P＝10kN" L="L＝5m" title="片持ち梁＋先端集中荷重" />
      <KozoSteps title="固定端モーメントの計算" steps={[
        '公式：M＝P×L',
        '代入：10×5＝50 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-218': () => (
    <View>
      <Cantilever load="point" P="P＝6kN" L="L＝3m" title="片持ち梁＋先端集中荷重のたわみ" />
      <KozoSteps title="先端たわみの計算" steps={[
        '公式：δ＝PL³/(3EI)',
        '代入：6×3³/(3×1.8×10⁴)＝6×27/54,000',
        '計算：162÷54,000＝0.003m＝3.0mm ✓',
      ]} />
    </View>
  ),

  // ===== 単純梁・複数／偏心荷重 =====
  'ik1-ko-211': () => (
    <View>
      <SimpleBeamLoads
        L="L＝9m"
        RA="RA＝9kN"
        RB="RB＝9kN"
        loads={[
          { label: 'P1＝9kN', pos: 1 / 3, at: 'Aから3m' },
          { label: 'P2＝9kN', pos: 2 / 3, at: 'Aから6m' },
        ]}
        title="単純梁＋左右対称な集中荷重2つ"
        note="荷重点に挟まれた中央区間は曲げモーメントが一定（最大）になる。"
      />
      <KozoSteps title="最大曲げモーメントの計算" steps={[
        '左右対称な2点荷重では各支点反力＝P＝9kN',
        '荷重点間の区間ではM一定：M＝P×(L/3)',
        '代入：9×(9/3)＝9×3＝27 kN・m ✓',
      ]} />
    </View>
  ),
  'ik1-ko-219': () => (
    <View>
      <SimpleBeamLoads
        L="L＝8m"
        RA="RA＝15kN"
        RB="RB＝5kN"
        loads={[{ label: 'P＝20kN', pos: 2 / 8, at: 'Aから2m' }]}
        title="単純梁＋偏心位置の集中荷重"
        note="荷重から遠い支点ほど大きな反力を負担する（てこの原理）。"
      />
      <KozoSteps title="支点Aの反力の計算" steps={[
        '公式：RA＝P×(L−a)/L（aは荷重位置、Aからの距離）',
        '代入：20×(8−2)/8＝20×6/8',
        '計算：120÷8＝15 kN ✓',
      ]} />
    </View>
  ),

  // ===== トラス接合部（斜材の軸力） =====
  'ik1-ko-061': () => (
    <View>
      <DiagonalTruss angleDeg={45} loadLabel="P＝10kN" forceLabel="N" title="トラス接合部：45度の斜材のみで鉛直荷重を支持" />
      <KozoSteps title="斜材の軸力の計算" steps={[
        '鉛直方向のつり合い：N×sin45°＝P',
        'N＝P/sin45°＝P×√2',
        '代入：10×√2＝10√2 kN（≒14.1kN）✓',
      ]} />
    </View>
  ),
  'ik1-ko-210': () => (
    <View>
      <DiagonalTruss angleDeg={45} loadLabel="P＝14kN" forceLabel="N" title="トラス接合部：45度の斜材のみで鉛直荷重を支持" />
      <KozoSteps title="斜材の軸力の計算" steps={[
        '鉛直方向のつり合い：N×sin45°＝P',
        'N＝P×√2＝14×1.41',
        '計算：約19.7 kN ✓',
      ]} />
    </View>
  ),
  'ik1-ko-117': () => (
    <View>
      <DiagonalTruss angleDeg={45} loadLabel="水平荷重P" forceLabel="N" title="正方形トラス節点：水平荷重を45度の斜材で負担" />
      <KozoSteps title="斜材の軸力の計算" steps={[
        '水平方向のつり合い：N×cos45°＝P',
        'N＝P/cos45°＝P×√2 ✓',
      ]} />
    </View>
  ),
  'ik1-ko-032': () => (
    <View>
      <DiagonalTruss angleDeg={45} loadLabel="P" forceLabel="N（圧縮）" title="静定トラス：部材AC・BCの軸力" note="BCの軸力(√2P)の方がACの軸力(P)より大きく、先に降伏する。" />
      <KozoSteps title="塑性崩壊荷重の計算" steps={[
        '節点Cのつり合い：鉛直→N(BC)/√2＝P、水平→N(AC)＝N(BC)/√2',
        'N(BC)＝√2P、N(AC)＝P（BCの方が大きい＝先に降伏）',
        '√2P＝Aσyのとき崩壊：Pu＝Aσy/√2 ✓',
      ]} />
    </View>
  ),
  'ik1-ko-225': () => (
    <View>
      <DiagonalTruss angleDeg={30} symmetric loadLabel="P＝20kN" forceLabel="F" title="左右対称の三角形トラス：頂点の鉛直荷重" />
      <KozoSteps title="斜材の軸力の計算" steps={[
        '頂点の鉛直つり合い：2×F×sin30°＝P',
        'F＝P/(2×sin30°)＝P/(2×0.5)＝P',
        '代入：F＝20 kN（圧縮）✓',
      ]} />
    </View>
  ),

  // ===== 柱の座屈・支持条件 =====
  'ik1-ko-006': () => (
    <ColumnBucklingTypes
      keys={['pinpin', 'fixedfree', 'fixedfixed']}
      title="柱の支持条件と弾性座屈荷重の大小関係"
      note="X＝両端ピン、Y＝一端固定・他端自由（水平移動自由）、Z＝固定＋水平移動拘束。Kが小さいほど座屈荷重は大きい。"
    />
  ),
  'ik1-ko-099': () => (
    <ColumnBucklingTypes title="柱の支持条件と座屈長さ係数K（代表値）" />
  ),
  'ik1-ko-118': () => (
    <View>
      <ColumnBucklingTypes keys={['pinpin']} title="両端ピン支持の柱（基準）" />
      <KozoSteps title="長さを2倍にした場合の座屈荷重" steps={[
        '公式：Pcr＝π²EI/(KL)²（長さLの2乗に反比例）',
        '長さを2倍にすると分母(KL)²は4倍になる',
        'したがって座屈荷重は1/4になる ✓',
      ]} />
    </View>
  ),
  'ik1-ko-213': () => (
    <ColumnBucklingTypes
      keys={['pinpin', 'fixedfree']}
      title="支持条件の変更（両端ピン→片持ち柱）"
      note="K＝1→K＝2になると、座屈荷重は1/K²＝1/4倍になる。"
    />
  ),
  'ik1-ko-223': () => (
    <View>
      <ColumnBucklingTypes keys={['pinpin']} title="両端ピン支持の柱（K＝1.0）" />
      <KozoSteps title="弾性座屈荷重の計算" steps={[
        '公式：Pcr＝π²EI/(KL)²',
        '代入：π²×2.0×10⁵×4.0×10⁷/(1.0×5,000)²',
        '計算：≒3.16×10⁶ N ≒ 3,160 kN ✓',
      ]} />
    </View>
  ),

  // ===== 支点の種類（反力数）＝静定・不静定判別 =====
  'ik1-ko-067': () => (
    <View>
      <SupportTypes title="支点の種類と反力の数（静定・不静定の判別の基礎）" />
      <KozoSteps title="静定・不静定の判別" steps={[
        '安定度 n＝(反力数)－3－(内部ヒンジ等の条件式数)',
        'n＝0 なら静定、n＞0 なら不静定、n＜0 なら不安定な機構',
        '両端固定の梁は反力数6・ヒンジ0でn＝3（不静定）→単純梁(n=0)とは異なる ✓',
      ]} />
    </View>
  ),
  'ik1-ko-033': () => (
    <View>
      <SupportTypes title="支点の種類と反力の数" />
      <KozoSteps title="各選択肢の安定度n" steps={[
        '安定度 n＝(反力数)－3－(内部ヒンジ数)',
        'A：ピン+ローラー+ヒンジ1 → n＝3－3－1＝－1（不安定）',
        'B：片持ち梁（固定端）→ n＝3－3－0＝0（静定）✓',
        'C：両端ピン+ヒンジ2 → n＝4－3－2＝－1（不安定）',
        'D：両端固定+ヒンジ1 → n＝6－3－1＝2（2次不静定）',
      ]} />
    </View>
  ),

  // ===== 柱の座屈区分（短柱・中間柱・長柱） =====
  'ik1-ko-168': () => (
    <SpecTable
      title="柱の座屈区分（細長比λによる分類）"
      head={['区分', '特徴']}
      rows={[
        { k: '短柱（λ小）', v: '座屈より材料の圧壊が支配的' },
        { k: '中間柱', v: '座屈と材料強度の両方が関与。補正式が必要' },
        { k: '長柱（λ大）', v: '弾性座屈（オイラー座屈）が支配的' },
      ]}
      note="⚠ 区分は断面寸法だけでなく、座屈長さ(柱の実長さ・支持条件)にも左右される"
    />
  ),

  // ===== 接合形式・部材形式の比較 =====
  'ik1-ko-101': () => (
    <ComparePanel
      title="鉄骨造の柱梁接合部：仕口の種類"
      left={{ head: '剛接合', items: ['曲げモーメントを伝達', 'ラーメン構造の基本', '溶接・高力ボルトで一体化'] }}
      right={{ head: 'ピン接合', items: ['曲げモーメントを伝達しない', 'せん断力のみ伝達', 'ブレース構造等で採用'] }}
      note="⚠ 接合形式により架構の力の流れ方(剛性・崩壊機構)が変わる"
    />
  ),
  'ik1-ko-190': () => (
    <ComparePanel
      title="鉄骨梁端接合の形式比較"
      left={{ head: 'スプリットティー等', items: ['フランジを高力ボルトで接合', '半剛接合に近い挙動', '現場施工性に配慮した形式'] }}
      right={{ head: '完全溶込み溶接', items: ['フランジを溶接で一体化', '剛接合として扱う', '溶接品質の管理が重要'] }}
      note="⚠ 接合の剛性(剛・半剛・ピン)を正しく設計モデルに反映することが重要"
    />
  ),
};
