import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/**
 * 危険物乙4「性質・火災予防・消火」向けのSVG図解部品。
 * 既存の GasSvg.tsx のパレット（C）・Wrap パターンを踏襲する。
 */
const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.7, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/**
 * 引火点（または発火点）を数直線上に並べて比較する汎用図解。
 * 第4類は物質ごとに温度域が大きく異なるため、個々の問題の数値をそのまま渡して使う。
 */
export function FlashPointScale({
  points,
  min = -60,
  max = 320,
  roomTempLine = true,
  title,
  note,
}: {
  points: { name: string; value: number; color?: string }[];
  min?: number;
  max?: number;
  roomTempLine?: boolean;
  title?: string;
  note?: string;
}) {
  const W = 320, top = 26, axisY = 30 + points.length * 30;
  const H = axisY + 34;
  const x0 = 20, x1 = 300;
  const px = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const pal = [C.blue, C.red, C.green, C.orange, C.purple, C.gray];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={axisY} x2={x1} y2={axisY} stroke={C.dark} strokeWidth={1.6} />
        {[min, 0, max].map(t => (
          <G key={t}>
            <Line x1={px(t)} y1={axisY - 4} x2={px(t)} y2={axisY + 4} stroke={C.dark} strokeWidth={1.2} />
            <SvgText x={px(t)} y={axisY + 16} fontSize={8.5} fill={C.gray} textAnchor="middle">{t}℃</SvgText>
          </G>
        ))}
        {roomTempLine ? (
          <G>
            <Line x1={px(20)} y1={top - 8} x2={px(20)} y2={axisY} stroke={C.gray} strokeWidth={1} strokeDasharray="3 3" />
            <SvgText x={px(20)} y={top - 12} fontSize={8} fill={C.gray} textAnchor="middle">常温(約20℃)</SvgText>
          </G>
        ) : null}
        {points.map((p, i) => {
          const col = p.color ?? pal[i % pal.length];
          const y = top + i * 30;
          const x = Math.max(x0 + 10, Math.min(x1 - 10, px(p.value)));
          return (
            <G key={p.name}>
              <Line x1={x} y1={y + 6} x2={x} y2={axisY} stroke={col} strokeWidth={1.2} strokeDasharray="2 3" opacity={0.6} />
              <Circle cx={x} cy={y + 6} r={5} fill={col} />
              <SvgText x={x} y={y - 2} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{p.name}</SvgText>
              <SvgText x={x} y={y + 20} fontSize={8.5} fill={col} textAnchor="middle">{p.value}℃</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 石油類の分類を引火点の範囲で示す（第4類の骨格となる分類図） */
export function PetroleumClassScale({ highlight, title, note }: { highlight?: string; title?: string; note?: string }) {
  const classes = [
    { name: '特殊引火物', range: '発火点100℃以下 又は 引火点-20℃以下かつ沸点40℃以下', ex: 'ジエチルエーテル・二硫化炭素', color: C.red },
    { name: '第1石油類', range: '引火点21℃未満', ex: 'ガソリン・アセトン', color: C.orange },
    { name: 'アルコール類', range: '炭素数1〜3の飽和1価アルコール', ex: 'メタノール・エタノール', color: C.purple },
    { name: '第2石油類', range: '引火点21℃以上70℃未満', ex: '灯油・軽油', color: C.blue },
    { name: '第3石油類', range: '引火点70℃以上200℃未満', ex: '重油・クレオソート油', color: C.green },
    { name: '第4石油類', range: '引火点200℃以上250℃未満', ex: 'ギヤー油・シリンダー油', color: C.gray },
  ];
  const rowH = 32;
  const H = 14 + classes.length * rowH;
  return (
    <Wrap ratio={320 / H} title={title} note={note}>
      <Svg viewBox={`0 0 320 ${H}`} width="100%" height="100%">
        {classes.map((c, i) => {
          const y = 10 + i * rowH;
          const on = highlight === c.name;
          return (
            <G key={c.name}>
              <Rect x={8} y={y} width={304} height={rowH - 5} fill={on ? c.color : '#FFFFFF'} opacity={on ? 0.16 : 1}
                stroke={c.color} strokeWidth={on ? 2.2 : 1.3} rx={5} />
              <Rect x={8} y={y} width={5} height={rowH - 5} fill={c.color} rx={2} />
              <SvgText x={20} y={y + 12} fontSize={10} fill={c.color} fontWeight="bold">{c.name}</SvgText>
              <SvgText x={20} y={y + 23} fontSize={8} fill={C.dark}>{c.range}</SvgText>
              <SvgText x={312} y={y + 17} fontSize={7.5} fill={C.gray} textAnchor="end">{c.ex}</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 類ごとの消火方針（原則と例外）を示す2段表 */
export function ExtinguishPolicy({
  rows,
  title,
  note,
}: {
  rows: { label: string; policy: string; ok: boolean }[];
  title?: string;
  note?: string;
}) {
  const H = 20 + rows.length * 30;
  return (
    <Wrap ratio={320 / H} title={title} note={note}>
      <Svg viewBox={`0 0 320 ${H}`} width="100%" height="100%">
        {rows.map((r, i) => {
          const y = 10 + i * 30;
          const col = r.ok ? C.green : C.red;
          return (
            <G key={r.label}>
              <Rect x={8} y={y} width={304} height={25} fill={r.ok ? '#F1F8F2' : '#FDF2F2'} stroke={col} strokeWidth={1.4} rx={5} />
              <SvgText x={16} y={y + 16} fontSize={9.5} fill={col} fontWeight="bold">{r.ok ? '○' : '×'} {r.label}</SvgText>
              <SvgText x={312} y={y + 16} fontSize={8.5} fill={C.dark} textAnchor="end">{r.policy}</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 10, padding: 10, backgroundColor: '#FAFBFD', borderRadius: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 4, textAlign: 'center' },
  note: { fontSize: 10.5, color: C.orange, fontWeight: '700', textAlign: 'center', marginTop: 4 },
});
