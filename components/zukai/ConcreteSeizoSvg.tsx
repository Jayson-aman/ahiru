import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * コンクリート技士・診断士「製造・品質管理」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg）で表現しづらい、
 * 計量許容差の判定、強度の合否判定、統計計算、供試体寸法など
 * 製造・品質管理に特有の数値判定図をここに追加する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * 数値の判定図：目標値・許容範囲（帯）・測定値・しきい値を1本の数直線上に示す。
 * 計量誤差の判定、スランプや空気量の許容差判定、強度のしきい値判定など汎用に使える。
 */
export function ValueBar({
  unit = '',
  band,
  markers = [],
  thresholds = [],
  pass,
  note,
  title,
}: {
  unit?: string;
  band?: { lower: number; upper: number; label?: string };
  markers?: { value: number; label: string; color?: string }[];
  thresholds?: { value: number; label: string; color?: string }[];
  pass?: boolean;
  note?: string;
  title?: string;
}) {
  const allValues = [
    ...(band ? [band.lower, band.upper] : []),
    ...markers.map(m => m.value),
    ...thresholds.map(t => t.value),
  ];
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const span = Math.max(rawMax - rawMin, 0.0001);
  const pad = span * 0.22;
  const vMin = rawMin - pad;
  const vMax = rawMax + pad;
  const x0 = 28, x1 = 272, y = 108;
  const px = (v: number) => x0 + ((v - vMin) / (vMax - vMin)) * (x1 - x0);
  const H = 190;
  const markerOffsets = [-28, 34, -44, 48];
  const thOffsets = [-56, -42, -70];

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={y} x2={x1} y2={y} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={x0} y={y + 16} fontSize={8} fill={C.gray} textAnchor="middle">{vMin.toFixed(1)}</SvgText>
        <SvgText x={x1} y={y + 16} fontSize={8} fill={C.gray} textAnchor="middle">{vMax.toFixed(1)}</SvgText>
        {unit ? (
          <SvgText x={(x0 + x1) / 2} y={y + 16} fontSize={8} fill={C.gray} textAnchor="middle">単位：{unit}</SvgText>
        ) : null}

        {band ? (
          <G>
            <Rect x={px(band.lower)} y={y - 10} width={Math.max(px(band.upper) - px(band.lower), 1)} height={20} fill={C.green} opacity={0.22} stroke={C.green} strokeWidth={1.2} rx={3} />
            <SvgText x={(px(band.lower) + px(band.upper)) / 2} y={y - 16} fontSize={8.5} fill={C.green} textAnchor="middle" fontWeight="bold">
              {band.label ?? `許容範囲 ${band.lower}～${band.upper}`}
            </SvgText>
          </G>
        ) : null}

        {thresholds.map((t, i) => {
          const tx = px(t.value);
          const col = t.color ?? C.red;
          const off = thOffsets[i % thOffsets.length];
          return (
            <G key={`th-${i}`}>
              <Line x1={tx} y1={y - 50} x2={tx} y2={y + 50} stroke={col} strokeWidth={1.5} strokeDasharray="4 3" />
              <SvgText x={tx} y={y + off} fontSize={8} fill={col} textAnchor="middle" fontWeight="bold">
                {t.label}（{t.value}）
              </SvgText>
            </G>
          );
        })}

        {markers.map((m, i) => {
          const mx = px(m.value);
          const col = m.color ?? (pass === false ? C.red : C.blue);
          const off = markerOffsets[i % markerOffsets.length];
          const isAbove = off < 0;
          return (
            <G key={`mk-${i}`}>
              <Line x1={mx} y1={y} x2={mx} y2={y + off + (isAbove ? 6 : -6)} stroke={col} strokeWidth={1.4} />
              <Circle cx={mx} cy={y} r={4.5} fill={col} stroke="#FFFFFF" strokeWidth={1} />
              <SvgText x={mx} y={y + off} fontSize={8.5} fill={col} textAnchor="middle" fontWeight="bold">
                {m.label}（{m.value}）
              </SvgText>
            </G>
          );
        })}

        {typeof pass === 'boolean' ? (
          <SvgText x={150} y={H - 24} fontSize={12} fill={pass ? C.green : C.red} textAnchor="middle" fontWeight="bold">
            {pass ? '○ 合格（許容差内）' : '✕ 不合格（許容差外）'}
          </SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 圧縮強度の合格判定図：3回の試験値を棒グラフで示し、呼び強度の85％ライン（条件1）と
 * 呼び強度そのもののライン（条件2・平均で判定）を重ねて合否を自動判定する。
 */
export function StrengthJudgment({
  nominal,
  values,
  unit = 'N/mm²',
  note,
  title,
}: {
  nominal: number;
  values: number[];
  unit?: string;
  note?: string;
  title?: string;
}) {
  const threshold85 = nominal * 0.85;
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const cond1 = values.every(v => v >= threshold85 - 1e-9);
  const cond2 = avg >= nominal - 1e-9;
  const pass = cond1 && cond2;

  const vMax = Math.max(...values, nominal, threshold85) * 1.12;
  const vMin = Math.min(...values, nominal, threshold85, 0) * 0.92;
  const chartTop = 26, chartBottom = 128;
  const py = (v: number) => chartBottom - ((v - vMin) / (vMax - vMin)) * (chartBottom - chartTop);
  const n = values.length;
  const barW = 36;
  const gap = (260 - n * barW) / (n + 1);
  const H = 196;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={20} y1={chartBottom} x2={280} y2={chartBottom} stroke={C.dark} strokeWidth={1.4} />
        <Line x1={20} y1={py(nominal)} x2={280} y2={py(nominal)} stroke={C.blue} strokeWidth={1.6} strokeDasharray="5 3" />
        <SvgText x={24} y={py(nominal) - 3} fontSize={7.5} fill={C.blue} fontWeight="bold">呼び強度 {nominal}（条件2：平均）</SvgText>
        <Line x1={20} y1={py(threshold85)} x2={280} y2={py(threshold85)} stroke={C.red} strokeWidth={1.6} strokeDasharray="3 3" />
        <SvgText x={24} y={py(threshold85) - 3} fontSize={7.5} fill={C.red} fontWeight="bold">85% = {threshold85.toFixed(2)}（条件1：各回）</SvgText>

        {values.map((v, i) => {
          const x = 20 + gap + i * (barW + gap);
          const barOk = v >= threshold85 - 1e-9;
          const col = barOk ? C.blue : C.red;
          return (
            <G key={i}>
              <Rect x={x} y={py(v)} width={barW} height={Math.max(chartBottom - py(v), 1)} fill={col} opacity={0.75} rx={3} />
              <SvgText x={x + barW / 2} y={py(v) - 6} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{v}</SvgText>
              <SvgText x={x + barW / 2} y={chartBottom + 14} fontSize={8.5} fill={C.gray} textAnchor="middle">{i + 1}回目</SvgText>
            </G>
          );
        })}

        <SvgText x={150} y={chartBottom + 32} fontSize={9.5} fill={C.dark} textAnchor="middle">
          3回の平均 = {avg.toFixed(2)}{unit}
        </SvgText>
        <SvgText x={150} y={H - 24} fontSize={11.5} fill={pass ? C.green : C.red} textAnchor="middle" fontWeight="bold">
          {pass ? '○ 合格（2条件とも満足）' : '✕ 不合格'}
        </SvgText>
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * データ点と平均値の図：標準偏差や範囲Rの計算で使う生データを点で示し、
 * 平均線からの偏差、または最大・最小の範囲を視覚化する。
 */
export function DataPointsMean({
  values,
  unit = 'N/mm²',
  showDeviations = true,
  showRange = false,
  note,
  title,
}: {
  values: number[];
  unit?: string;
  showDeviations?: boolean;
  showRange?: boolean;
  note?: string;
  title?: string;
}) {
  const n = values.length;
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const vMax = Math.max(...values);
  const vMin = Math.min(...values);
  const span = Math.max(vMax - vMin, 1);
  const pad = span * 0.35;
  const yTop = vMax + pad, yBot = vMin - pad;
  const chartLeft = 42, chartTop = 24, chartBottom = 118, chartRight = 272;
  const py = (v: number) => chartBottom - ((v - yBot) / (yTop - yBot)) * (chartBottom - chartTop);
  const px = (i: number) => chartLeft + (i + 0.5) * ((chartRight - chartLeft) / n);
  const H = 182;

  const maxIdx = values.indexOf(vMax);
  const minIdx = values.indexOf(vMin);

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={chartLeft} y1={chartBottom} x2={chartRight} y2={chartBottom} stroke={C.light} strokeWidth={1} />
        <Line x1={chartLeft} y1={py(mean)} x2={chartRight} y2={py(mean)} stroke={C.green} strokeWidth={1.6} strokeDasharray="5 3" />
        <SvgText x={chartLeft - 4} y={py(mean) + 3} fontSize={8} fill={C.green} textAnchor="end" fontWeight="bold">
          平均{mean.toFixed(1)}
        </SvgText>
        {values.map((v, i) => {
          const x = px(i), yv = py(v);
          const isMax = showRange && i === maxIdx;
          const isMin = showRange && i === minIdx;
          const col = isMax ? C.red : isMin ? C.blue : C.dark;
          return (
            <G key={i}>
              {showDeviations ? (
                <Line x1={x} y1={yv} x2={x} y2={py(mean)} stroke={C.orange} strokeWidth={1.1} strokeDasharray="2 2" />
              ) : null}
              <Circle cx={x} cy={yv} r={5} fill={col} stroke="#FFFFFF" strokeWidth={1.2} />
              <SvgText x={x} y={yv - 9} fontSize={8.5} fill={col} textAnchor="middle" fontWeight="bold">{v}</SvgText>
              <SvgText x={x} y={chartBottom + 14} fontSize={8} fill={C.gray} textAnchor="middle">No.{i + 1}</SvgText>
            </G>
          );
        })}
        {showRange ? (
          <SvgText x={150} y={chartBottom + 30} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
            範囲R = {vMax} − {vMin} = {(vMax - vMin).toFixed(1)}{unit}
          </SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 管理図の簡易図：中心線・上方管理限界・下方管理限界を帯状に示す。
 * xバー管理図やR管理図の管理限界の計算結果を示すのに用いる。
 */
export function ControlChartMini({
  centerLine,
  ucl,
  lcl,
  points,
  label = '管理図',
  note,
  title,
}: {
  centerLine: number;
  ucl?: number;
  lcl?: number;
  points?: number[];
  unit?: string;
  label?: string;
  note?: string;
  title?: string;
}) {
  const vals = [centerLine, ucl, lcl, ...(points ?? [])].filter((v): v is number => typeof v === 'number');
  const vMax = Math.max(...vals);
  const vMin = Math.min(...vals);
  const span = Math.max(vMax - vMin, 1);
  const pad = span * 0.3 || 1;
  const yTop = vMax + pad, yBot = vMin - pad;
  const top = 30, bottom = 128, left = 36, right = 250;
  const py = (v: number) => bottom - ((v - yBot) / (yTop - yBot)) * (bottom - top);
  const pts = points && points.length > 0 ? points : [centerLine];
  const px = (i: number) => left + (i + 0.5) * ((right - left) / pts.length);
  const H = 170;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">{label}</SvgText>
        {ucl !== undefined ? (
          <G>
            <Line x1={left} y1={py(ucl)} x2={right} y2={py(ucl)} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 3" />
            <SvgText x={right + 4} y={py(ucl) + 3} fontSize={7.5} fill={C.red} fontWeight="bold">UCL {ucl.toFixed(1)}</SvgText>
          </G>
        ) : null}
        <Line x1={left} y1={py(centerLine)} x2={right} y2={py(centerLine)} stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={right + 4} y={py(centerLine) + 3} fontSize={7.5} fill={C.blue} fontWeight="bold">CL {centerLine.toFixed(1)}</SvgText>
        {lcl !== undefined ? (
          <G>
            <Line x1={left} y1={py(lcl)} x2={right} y2={py(lcl)} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 3" />
            <SvgText x={right + 4} y={py(lcl) + 3} fontSize={7.5} fill={C.red} fontWeight="bold">LCL {lcl.toFixed(1)}</SvgText>
          </G>
        ) : null}
        {pts.map((v, i) => (
          <Circle key={i} cx={px(i)} cy={py(v)} r={4} fill={C.green} stroke="#FFFFFF" strokeWidth={1} />
        ))}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 工程能力指数の図：規格の幅（または片側規格）と工程のばらつき幅（±3σ）を帯で比較し、
 * 工程能力指数Cpを計算して評価を示す。
 */
export function CapabilityBar({
  specLower,
  specUpper,
  mean,
  sigma,
  note,
  title,
}: {
  specLower?: number;
  specUpper?: number;
  mean: number;
  sigma: number;
  unit?: string;
  note?: string;
  title?: string;
}) {
  const procLower = mean - 3 * sigma;
  const procUpper = mean + 3 * sigma;
  const oneSided = specLower === undefined || specUpper === undefined;
  let cp: number;
  let cpLabel: string;
  if (!oneSided) {
    cp = (specUpper! - specLower!) / (6 * sigma);
    cpLabel = `Cp＝(${specUpper}－${specLower})÷(6×${sigma})＝${cp.toFixed(2)}`;
  } else if (specLower !== undefined) {
    cp = (mean - specLower) / (3 * sigma);
    cpLabel = `Cp＝(${mean}－${specLower})÷(3×${sigma})＝${cp.toFixed(2)}`;
  } else {
    cp = (specUpper! - mean) / (3 * sigma);
    cpLabel = `Cp＝(${specUpper}－${mean})÷(3×${sigma})＝${cp.toFixed(2)}`;
  }
  const allVals = [procLower, procUpper, mean, specLower, specUpper].filter((v): v is number => typeof v === 'number');
  const vMax = Math.max(...allVals);
  const vMin = Math.min(...allVals);
  const span = Math.max(vMax - vMin, 1);
  const pad = span * 0.18;
  const x0 = 26, x1 = 274, y1 = 60, y2 = 96;
  const scaleMin = vMin - pad, scaleMax = vMax + pad;
  const px = (v: number) => x0 + ((v - scaleMin) / (scaleMax - scaleMin)) * (x1 - x0);
  const H = 180;
  const verdict = cp >= 1.33 ? '○ 十分' : cp >= 1.0 ? '△ やや不足' : '✕ 不足';
  const verdictColor = cp >= 1.33 ? C.green : cp >= 1.0 ? C.orange : C.red;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {!oneSided ? (
          <G>
            <Rect x={px(specLower!)} y={y1 - 14} width={Math.max(px(specUpper!) - px(specLower!), 1)} height={14} fill={C.green} opacity={0.25} stroke={C.green} strokeWidth={1.2} />
            <SvgText x={(px(specLower!) + px(specUpper!)) / 2} y={y1 - 20} fontSize={8.5} fill={C.green} textAnchor="middle" fontWeight="bold">規格の幅</SvgText>
          </G>
        ) : (
          <G>
            <Line x1={px(specLower ?? specUpper!)} y1={y1 - 20} x2={px(specLower ?? specUpper!)} y2={y2 + 20} stroke={C.green} strokeWidth={1.8} strokeDasharray="4 3" />
            <SvgText x={px(specLower ?? specUpper!)} y={y1 - 26} fontSize={8.5} fill={C.green} textAnchor="middle" fontWeight="bold">
              規格{specLower !== undefined ? '下限' : '上限'}
            </SvgText>
          </G>
        )}
        <Rect x={px(procLower)} y={y2} width={Math.max(px(procUpper) - px(procLower), 1)} height={14} fill={C.blue} opacity={0.3} stroke={C.blue} strokeWidth={1.2} />
        <SvgText x={(px(procLower) + px(procUpper)) / 2} y={y2 + 28} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">工程のばらつき幅（±3σ）</SvgText>
        <Circle cx={px(mean)} cy={y2 + 7} r={3.5} fill={C.dark} />
        <SvgText x={px(mean)} y={y2 - 6} fontSize={8} fill={C.dark} textAnchor="middle">平均{mean}</SvgText>

        <SvgText x={150} y={H - 44} fontSize={9.5} fill={C.dark} textAnchor="middle">{cpLabel}</SvgText>
        <SvgText x={150} y={H - 24} fontSize={11.5} fill={verdictColor} textAnchor="middle" fontWeight="bold">{verdict}</SvgText>
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 円柱供試体またはコアの寸法図：直径D・高さHと、H/D比の標準値（2.0）を示す。
 */
export function SpecimenDimension({
  diameter,
  height,
  maxAggregate,
  kind = 'cylinder',
  note,
  title,
}: {
  diameter: number;
  height: number;
  maxAggregate?: number;
  kind?: 'cylinder' | 'core';
  note?: string;
  title?: string;
}) {
  const cx = 140, cyTop = 36, cH = 120, rx = 46, ry = 12;
  const H = 210;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Path
          d={`M ${cx - rx} ${cyTop} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyTop} L ${cx + rx} ${cyTop + cH} A ${rx} ${ry} 0 0 0 ${cx - rx} ${cyTop + cH} Z`}
          fill="#E3F2FD" stroke={C.dark} strokeWidth={2}
        />
        <Path
          d={`M ${cx - rx} ${cyTop} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cyTop}`}
          fill="none" stroke={C.dark} strokeWidth={2}
        />
        <SvgText x={cx} y={cyTop + cH / 2 + 4} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">
          {kind === 'core' ? 'コア' : '供試体'}
        </SvgText>

        <Arrow x1={cx - rx} y1={cyTop - 20} x2={cx + rx} y2={cyTop - 20} color={C.green} w={1.6} />
        <Arrow x1={cx + rx} y1={cyTop - 20} x2={cx - rx} y2={cyTop - 20} color={C.green} w={1.6} />
        <SvgText x={cx} y={cyTop - 26} fontSize={10} fill={C.green} textAnchor="middle" fontWeight="bold">D＝{diameter}mm</SvgText>

        <Arrow x1={cx + rx + 20} y1={cyTop} x2={cx + rx + 20} y2={cyTop + cH} color={C.orange} w={1.6} />
        <Arrow x1={cx + rx + 20} y1={cyTop + cH} x2={cx + rx + 20} y2={cyTop} color={C.orange} w={1.6} />
        <SvgText x={cx + rx + 26} y={cyTop + cH / 2} fontSize={10} fill={C.orange} fontWeight="bold">H＝{height}mm</SvgText>

        <SvgText x={150} y={cyTop + cH + 30} fontSize={9.5} fill={C.dark} textAnchor="middle">
          H÷D＝{(height / diameter).toFixed(2)}（標準は2.00）
        </SvgText>
        {maxAggregate ? (
          <SvgText x={150} y={cyTop + cH + 46} fontSize={8.5} fill={C.gray} textAnchor="middle">
            粗骨材最大寸法{maxAggregate}mm×3＝{maxAggregate * 3}mm以上、かつ100mm以上
          </SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 骨材の表面水率補正図：表乾質量と表面水率から持込み水量を求め、
 * 単位水量からその合計を差し引いて実際に計量する練混ぜ水量を示す。
 */
export function MoistureAdjust({
  items,
  targetWater,
  resultWater,
  note,
  title,
}: {
  items: { label: string; ssdMass: number; moisturePct: number }[];
  targetWater: number;
  resultWater: number;
  note?: string;
  title?: string;
}) {
  const rowH = 30;
  const H = 46 + items.length * rowH + 56;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          骨材は増量、練混ぜ水はその分を減量する
        </SvgText>
        {items.map((it, i) => {
          const y = 30 + i * rowH;
          const surfaceWater = it.ssdMass * (it.moisturePct / 100);
          return (
            <G key={i}>
              <Rect x={14} y={y} width={176} height={22} fill="#F2F7FD" stroke={C.blue} strokeWidth={1.2} rx={4} />
              <SvgText x={20} y={y + 15} fontSize={8.5} fill={C.blue} fontWeight="bold">
                {it.label}　{it.ssdMass}kg×{it.moisturePct}%
              </SvgText>
              <Arrow x1={192} y1={y + 11} x2={216} y2={y + 11} color={C.orange} w={1.6} />
              <SvgText x={220} y={y + 15} fontSize={9} fill={C.orange} fontWeight="bold">
                ＋{surfaceWater.toFixed(1)}kg
              </SvgText>
            </G>
          );
        })}
        <Line x1={14} y1={30 + items.length * rowH + 6} x2={286} y2={30 + items.length * rowH + 6} stroke={C.gray} strokeWidth={1} />
        <SvgText x={150} y={30 + items.length * rowH + 24} fontSize={9.5} fill={C.dark} textAnchor="middle">
          練混ぜ水＝{targetWater}kg－表面水合計＝{resultWater.toFixed(1)}kg
        </SvgText>
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * スランプ試験の模式図：スランプコーンの寸法（上端100mm・下端200mm・高さ300mm）と
 * 3層×25回の突き固め、引き上げ後の沈下（スランプ）の考え方を示す。
 */
export function SlumpConeDiagram({ note, title }: { note?: string; title?: string }) {
  const topY = 24, botY = 150;
  const topHalfW = 22, botHalfW = 44;
  const cx = 104;
  const H = 210;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Path
          d={`M ${cx - topHalfW} ${topY} L ${cx + topHalfW} ${topY} L ${cx + botHalfW} ${botY} L ${cx - botHalfW} ${botY} Z`}
          fill="#ECEFF1" stroke={C.dark} strokeWidth={2}
        />
        <Line
          x1={cx - topHalfW - ((topHalfW - botHalfW) * (1 / 3))}
          y1={topY + (botY - topY) / 3}
          x2={cx + topHalfW + ((botHalfW - topHalfW) * (1 / 3))}
          y2={topY + (botY - topY) / 3}
          stroke={C.gray} strokeWidth={1} strokeDasharray="3 2"
        />
        <Line
          x1={cx - topHalfW - ((topHalfW - botHalfW) * (2 / 3))}
          y1={topY + (botY - topY) * 2 / 3}
          x2={cx + topHalfW + ((botHalfW - topHalfW) * (2 / 3))}
          y2={topY + (botY - topY) * 2 / 3}
          stroke={C.gray} strokeWidth={1} strokeDasharray="3 2"
        />
        <SvgText x={cx} y={topY - 8} fontSize={8.5} fill={C.gray} textAnchor="middle">上端内径100mm</SvgText>
        <SvgText x={cx} y={botY + 16} fontSize={8.5} fill={C.gray} textAnchor="middle">下端内径200mm</SvgText>
        <Arrow x1={cx + botHalfW + 16} y1={botY} x2={cx + botHalfW + 16} y2={topY} color={C.blue} w={1.6} />
        <Arrow x1={cx + botHalfW + 16} y1={topY} x2={cx + botHalfW + 16} y2={botY} color={C.blue} w={1.6} />
        <SvgText x={cx + botHalfW + 22} y={(topY + botY) / 2} fontSize={9} fill={C.blue} fontWeight="bold">高さ300mm</SvgText>
        <SvgText x={cx} y={(topY + botY) / 2 + 42} fontSize={8} fill={C.dark} textAnchor="middle">3層×各層25回突く</SvgText>

        <G>
          <Path d="M 216 160 L 256 160 L 246 138 L 226 138 Z" fill="#D7CCC8" stroke={C.dark} strokeWidth={1.4} opacity={0.9} />
          <Arrow x1={236} y1={130} x2={236} y2={100} color={C.red} w={1.6} />
          <SvgText x={236} y={94} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">スランプ（沈下量）</SvgText>
          <SvgText x={236} y={176} fontSize={8} fill={C.gray} textAnchor="middle">コーン引上げ後</SvgText>
        </G>

        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 4 },
});
