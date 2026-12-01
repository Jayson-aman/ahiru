import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G, Circle } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/** 水道行政（給水装置工事主任技術者試験）向けの汎用SVGプリミティブ。
 *  既存の GasSvg / ZukaiSvg のプリミティブで表現しづらい
 *  「数値のしきい値」「OR/AND条件」「責任の境界線」「段階的な措置」
 *  「主体→義務の対応」をパラメータ化して提供する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/** 数値のしきい値で2区分に分かれることを示す数直線（給水人口・水量・容量などの境界値用） */
export function ThresholdGauge({
  title,
  unit = '',
  threshold,
  belowLabel,
  belowNote,
  aboveLabel,
  aboveNote,
  min = 0,
  max,
  lead,
}: {
  title?: string;
  unit?: string;
  threshold: number;
  belowLabel: string;
  belowNote?: string;
  aboveLabel: string;
  aboveNote?: string;
  min?: number;
  max?: number;
  lead?: string;
}) {
  const hi = max ?? (threshold * 2 || 1);
  const x0 = 30, x1 = 282, y = 66;
  const px = (v: number) => x0 + ((v - min) / (hi - min)) * (x1 - x0);
  const tx = Math.min(x1 - 2, Math.max(x0 + 2, px(threshold)));
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {lead ? (
          <SvgText x={150} y={16} fontSize={9.5} fill={C.gray} textAnchor="middle">{lead}</SvgText>
        ) : null}
        <Rect x={x0} y={y - 8} width={tx - x0} height={16} fill={C.blue} opacity={0.22} rx={3} />
        <Rect x={tx} y={y - 8} width={x1 - tx} height={16} fill={C.red} opacity={0.22} rx={3} />
        <Line x1={x0} y1={y} x2={x1} y2={y} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={tx} y1={y - 22} x2={tx} y2={y + 22} stroke={C.orange} strokeWidth={2.2} />
        <Circle cx={tx} cy={y} r={4.5} fill={C.orange} />
        <SvgText x={tx} y={y - 28} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {threshold}{unit}
        </SvgText>
        <SvgText x={(x0 + tx) / 2} y={y + 38} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">{belowLabel}</SvgText>
        {belowNote ? <SvgText x={(x0 + tx) / 2} y={y + 52} fontSize={8} fill={C.gray} textAnchor="middle">{belowNote}</SvgText> : null}
        <SvgText x={(tx + x1) / 2} y={y + 38} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">{aboveLabel}</SvgText>
        {aboveNote ? <SvgText x={(tx + x1) / 2} y={y + 52} fontSize={8} fill={C.gray} textAnchor="middle">{aboveNote}</SvgText> : null}
        <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ しきい値のどちら側かで扱いが変わる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 2つの条件がOR/ANDでどう結果に結びつくかを示す合流図 */
export function DualConditionGate({
  title,
  conditionALabel = '条件A',
  conditionA,
  conditionBLabel = '条件B',
  conditionB,
  operator = 'OR',
  result,
  note,
}: {
  title?: string;
  conditionALabel?: string;
  conditionA: string;
  conditionBLabel?: string;
  conditionB: string;
  operator?: 'OR' | 'AND';
  result: string;
  note?: string;
}) {
  const H = note ? 172 : 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={10} y={14} width={132} height={50} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={6} />
        <SvgText x={76} y={30} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">{conditionALabel}</SvgText>
        <SvgText x={76} y={46} fontSize={8.3} fill={C.dark} textAnchor="middle">{conditionA}</SvgText>

        <Rect x={158} y={14} width={132} height={50} fill="#E8F5E9" stroke={C.green} strokeWidth={1.8} rx={6} />
        <SvgText x={224} y={30} fontSize={9.5} fill={C.green} textAnchor="middle" fontWeight="bold">{conditionBLabel}</SvgText>
        <SvgText x={224} y={46} fontSize={8.3} fill={C.dark} textAnchor="middle">{conditionB}</SvgText>

        <Arrow x1={76} y1={64} x2={138} y2={86} color={C.blue} w={1.6} />
        <Arrow x1={224} y1={64} x2={162} y2={86} color={C.green} w={1.6} />
        <Circle cx={150} cy={92} r={17} fill={C.orange} opacity={0.92} />
        <SvgText x={150} y={96} fontSize={10.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{operator}</SvgText>
        <Arrow x1={150} y1={109} x2={150} y2={124} color={C.orange} w={1.8} />

        <Rect x={62} y={126} width={176} height={28} fill={C.red} opacity={0.88} rx={6} />
        <SvgText x={150} y={144} fontSize={10.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{result}</SvgText>

        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 2者間の責任・管理の境界線（配水管〜給水装置、受水槽の給水口など） */
export function BoundaryFlow({
  title,
  leftZoneLabel,
  rightZoneLabel,
  leftNote,
  rightNote,
  nodes,
  boundaryLabel,
  note,
}: {
  title?: string;
  leftZoneLabel: string;
  rightZoneLabel: string;
  leftNote?: string;
  rightNote?: string;
  nodes: { label: string; side: 'left' | 'right' }[];
  boundaryLabel: string;
  note?: string;
}) {
  const n = nodes.length;
  const W = 300;
  const padX = 8;
  const gap = 6;
  const boxW = (W - padX * 2 - (n - 1) * gap) / n;
  const y = 64;
  const leftCount = nodes.filter(nd => nd.side === 'left').length;
  const bx = leftCount <= 0 || leftCount >= n
    ? W / 2
    : padX + leftCount * (boxW + gap) - gap / 2;
  const H = note ? 156 : 134;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={4} y={40} width={bx - 7} height={56} fill="#E3F2FD" opacity={0.5} rx={6} />
        <Rect x={bx + 3} y={40} width={W - 7 - bx} height={56} fill="#E8F5E9" opacity={0.5} rx={6} />
        <SvgText x={(4 + bx) / 2} y={34} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">{leftZoneLabel}</SvgText>
        <SvgText x={(bx + W) / 2} y={34} fontSize={9.5} fill={C.green} textAnchor="middle" fontWeight="bold">{rightZoneLabel}</SvgText>

        {nodes.map((nd, i) => {
          const x = padX + i * (boxW + gap);
          const col = nd.side === 'left' ? C.blue : C.green;
          return (
            <G key={`${nd.label}-${i}`}>
              <Rect x={x} y={y} width={boxW} height={28} fill="#FFFFFF" stroke={col} strokeWidth={1.8} rx={4} />
              <SvgText x={x + boxW / 2} y={y + 18} fontSize={8} fill={col} textAnchor="middle" fontWeight="bold">{nd.label}</SvgText>
              {i < n - 1 && <Line x1={x + boxW} y1={y + 14} x2={x + boxW + gap} y2={y + 14} stroke={C.dark} strokeWidth={1.4} />}
            </G>
          );
        })}

        <Line x1={bx} y1={22} x2={bx} y2={108} stroke={C.red} strokeWidth={2.2} strokeDasharray="6 4" />
        <SvgText x={bx} y={16} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">{boundaryLabel}</SvgText>

        {leftNote ? <SvgText x={(4 + bx) / 2} y={112} fontSize={7.8} fill={C.blue} textAnchor="middle">{leftNote}</SvgText> : null}
        {rightNote ? <SvgText x={(bx + W) / 2} y={112} fontSize={7.8} fill={C.green} textAnchor="middle">{rightNote}</SvgText> : null}

        {note ? (
          <SvgText x={150} y={H - 10} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 段階的に重くなる措置・処分のはしご（行政指導→処分→罰則など） */
export function EscalationLadder({
  title,
  heading,
  steps,
  note,
}: {
  title?: string;
  heading?: string;
  steps: { name: string; desc: string; color: string }[];
  note?: string;
}) {
  const top = heading ? 22 : 8;
  const rowH = 32;
  const H = top + steps.length * rowH + (note ? 22 : 8);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {heading ? (
          <SvgText x={150} y={13} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">{heading}</SvgText>
        ) : null}
        {steps.map((st, i) => {
          const y = top + i * rowH;
          const w = Math.min(268, 128 + i * 40);
          return (
            <G key={st.name}>
              <Rect x={20} y={y} width={w} height={26} fill={st.color} opacity={0.87} rx={4} />
              <SvgText x={30} y={y + 11} fontSize={9.5} fill="#FFFFFF" fontWeight="bold">{st.name}</SvgText>
              <SvgText x={30} y={y + 22} fontSize={7.6} fill="#FFFFFF" opacity={0.9}>{st.desc}</SvgText>
              {i < steps.length - 1 && <Arrow x1={20 + w / 2} y1={y + 26} x2={20 + w / 2} y2={y + rowH - 2} color={C.gray} w={1.4} />}
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 主体（誰が）→義務・職務（何をするか）の対応表（行政機関・技術者などの役割分担） */
export function ResponsibilityRows({
  title,
  heading,
  rows,
  note,
}: {
  title?: string;
  heading?: string;
  rows: { actor: string; duty: string; color?: string }[];
  note?: string;
}) {
  const pal = [C.blue, C.green, C.orange, C.red, '#6A1B9A', C.gray];
  const top = heading ? 22 : 8;
  const H = top + rows.length * 30 + (note ? 22 : 8);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {heading ? (
          <SvgText x={150} y={13} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">{heading}</SvgText>
        ) : null}
        {rows.map((r, i) => {
          const y = top + i * 30;
          const col = r.color ?? pal[i % pal.length];
          return (
            <G key={r.actor}>
              <Rect x={14} y={y} width={100} height={25} fill={col} opacity={0.9} rx={4} />
              <SvgText x={64} y={y + 16} fontSize={9.3} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{r.actor}</SvgText>
              <Arrow x1={114} y1={y + 12} x2={134} y2={y + 12} color={col} w={1.6} />
              <Rect x={136} y={y} width={150} height={25} fill="#FFFFFF" stroke={col} strokeWidth={1.5} rx={4} />
              <SvgText x={211} y={y + 16} fontSize={8.6} fill={C.dark} textAnchor="middle">{r.duty}</SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 6, padding: 8, backgroundColor: '#FAFCFE', borderRadius: 8 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 4, textAlign: 'center' },
});
