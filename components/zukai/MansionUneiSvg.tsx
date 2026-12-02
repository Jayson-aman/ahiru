import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

// マンション管理士「管理組合の運営」科目専用の汎用図解プリミティブ。
// 標準カラーパレット（他科目の新規プリミティブとも揺れがないよう統一）。
export const C = {
  blue: '#1E5FBE',
  red: '#D32F2F',
  green: '#2E7D32',
  orange: '#E65100',
  purple: '#6A1B9A',
  gray: '#607D8B',
  dark: '#1A2A44',
  light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * 管理費会計と修繕積立金会計の区分管理（流用禁止）を示す図。
 * 「管理組合の運営」科目で頻出の、区分経理・使途限定・流用禁止を可視化する。
 */
export function AccountSeparation({
  leftLabel = '管理費会計',
  leftItems,
  rightLabel = '修繕積立金会計',
  rightItems,
  note,
  title,
}: {
  leftLabel?: string;
  leftItems: string[];
  rightLabel?: string;
  rightItems: string[];
  note?: string;
  title?: string;
}) {
  const rows = Math.max(leftItems.length, rightItems.length);
  const boxH = 26 + rows * 17;
  const H = 14 + boxH + 20 + (note ? 24 : 6);
  const midY = 14 + boxH / 2;
  const panel = (x: number, head: string, items: string[], col: string, bg: string) => (
    <G>
      <Rect x={x} y={14} width={128} height={boxH} fill={bg} stroke={col} strokeWidth={1.7} rx={6} />
      <Rect x={x} y={14} width={128} height={22} fill={col} rx={6} />
      <Rect x={x} y={28} width={128} height={8} fill={col} />
      <SvgText x={x + 64} y={30} fontSize={10.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{head}</SvgText>
      {items.map((it, i) => (
        <SvgText key={i} x={x + 8} y={52 + i * 17} fontSize={9} fill={C.dark}>• {it}</SvgText>
      ))}
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(6, leftLabel, leftItems, C.blue, '#F2F7FD')}
        {panel(166, rightLabel, rightItems, C.green, '#F1F8F2')}
        <Line x1={150} y1={10} x2={150} y2={14 + boxH + 6} stroke={C.red} strokeWidth={2} strokeDasharray="5 4" />
        <Circle cx={150} cy={midY} r={15} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
        <SvgText x={150} y={midY + 5} fontSize={14} fill={C.red} fontWeight="bold" textAnchor="middle">✕</SvgText>
        <SvgText x={150} y={midY - 22} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">流用禁止</SvgText>
        <SvgText x={150} y={midY + 26} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">区分経理</SvgText>
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 決議要件のスケール（普通決議・特別決議・建替え決議等のパーセント位置を比較）。
 */
export function DecisionScale({
  items = [
    { label: '普通決議', frac: '出席者の議決権の過半数', pos: 0.5, color: C.blue },
    { label: '特別決議', frac: '各4分の3以上', pos: 0.75, color: C.orange },
    { label: '建替え決議', frac: '各5分の4以上', pos: 0.8, color: C.red },
  ],
  highlight,
  note,
  title,
}: {
  items?: { label: string; frac: string; pos: number; color?: string }[];
  highlight?: number;
  note?: string;
  title?: string;
}) {
  const x0 = 24, x1 = 282;
  const px = (p: number) => x0 + p * (x1 - x0);
  const H = 150;
  const base = 72;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={base} x2={x1} y2={base} stroke={C.dark} strokeWidth={2.2} />
        <SvgText x={x0} y={base + 16} fontSize={8.5} fill={C.gray}>0%</SvgText>
        <SvgText x={x1} y={base + 16} fontSize={8.5} fill={C.gray} textAnchor="end">100%</SvgText>
        {items.map((it, i) => {
          const x = px(it.pos);
          const col = it.color ?? C.blue;
          const active = highlight === undefined || highlight === i;
          const up = i % 2 === 0;
          return (
            <G key={it.label} opacity={active ? 1 : 0.32}>
              <Line x1={x} y1={base - 10} x2={x} y2={base + 10} stroke={col} strokeWidth={2.4} />
              <Circle cx={x} cy={base} r={5.5} fill={col} />
              <SvgText x={x} y={up ? base - 34 : base + 42} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{it.label}</SvgText>
              <SvgText x={x} y={up ? base - 20 : base + 56} fontSize={8} fill={col} textAnchor="middle">{it.frac}</SvgText>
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

/**
 * 長期修繕計画のタイムライン（周期的な大規模修繕・診断等の時期を可視化）。
 */
export function RepairPlanTimeline({
  totalYears = 30,
  milestones = [
    { year: 1, label: '診断', color: C.gray },
    { year: 12, label: '1回目\n大規模修繕', color: C.blue },
    { year: 24, label: '2回目\n大規模修繕', color: C.blue },
    { year: 30, label: '3回目\n大規模修繕', color: C.orange },
  ],
  note,
  title,
}: {
  totalYears?: number;
  milestones?: { year: number; label: string; color?: string }[];
  note?: string;
  title?: string;
}) {
  const x0 = 24, x1 = 282;
  const px = (y: number) => x0 + (y / totalYears) * (x1 - x0);
  const H = 160;
  const base = 76;
  const ticks: number[] = [];
  for (let y = 0; y <= totalYears; y += 5) ticks.push(y);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={base} x2={x1} y2={base} stroke={C.dark} strokeWidth={2.2} />
        {ticks.map(y => (
          <G key={y}>
            <Line x1={px(y)} y1={base - 5} x2={px(y)} y2={base + 5} stroke={C.light} strokeWidth={1.4} />
            <SvgText x={px(y)} y={base + 18} fontSize={8} fill={C.gray} textAnchor="middle">{y}年</SvgText>
          </G>
        ))}
        {milestones.map((m, i) => {
          const x = px(m.year);
          const up = i % 2 === 0;
          const col = m.color ?? C.blue;
          const lines = m.label.split('\n');
          return (
            <G key={`${m.year}-${i}`}>
              <Line x1={x} y1={base} x2={x} y2={up ? base - 26 : base + 26} stroke={col} strokeWidth={2} />
              <Circle cx={x} cy={base} r={5} fill={col} />
              {lines.map((ln, li) => (
                <SvgText
                  key={li}
                  x={x}
                  y={(up ? base - 32 : base + 40) + (up ? -1 : 1) * li * 11}
                  fontSize={9}
                  fill={col}
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {ln}
                </SvgText>
              ))}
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

/**
 * 管理組合の機関構成（総会・理事会・役員・監事の関係）を示す組織図。
 */
export function GovernanceChart({ note, title }: { note?: string; title?: string }) {
  const H = 190;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={85} y={8} width={130} height={34} fill={C.blue} opacity={0.92} rx={5} />
        <SvgText x={150} y={25} fontSize={10.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">総会（区分所有者全員）</SvgText>
        <SvgText x={150} y={38} fontSize={8} fill="#FFFFFF" textAnchor="middle">最高意思決定機関</SvgText>
        <Arrow x1={150} y1={42} x2={150} y2={57} color={C.gray} w={1.8} />

        <Rect x={64} y={59} width={172} height={32} fill={C.green} opacity={0.92} rx={5} />
        <SvgText x={150} y={76} fontSize={10.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">理事会（執行機関）</SvgText>
        <SvgText x={150} y={88} fontSize={7.5} fill="#FFFFFF" textAnchor="middle">理事長・副理事長・会計担当理事・理事</SvgText>

        <Rect x={240} y={59} width={54} height={32} fill={C.orange} opacity={0.92} rx={5} />
        <SvgText x={267} y={76} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">監事</SvgText>
        <SvgText x={267} y={87} fontSize={7} fill="#FFFFFF" textAnchor="middle">監査</SvgText>
        <Line x1={240} y1={75} x2={236} y2={75} stroke={C.orange} strokeWidth={1.6} strokeDasharray="4 3" />
        <SvgText x={267} y={50} fontSize={7.5} fill={C.orange} textAnchor="middle">議決権なし</SvgText>
        <Line x1={267} y1={54} x2={267} y2={59} stroke={C.orange} strokeWidth={1.6} strokeDasharray="4 3" />

        {['理事長', '副理事長', '会計担当理事'].map((lbl, i) => {
          const x = 30 + i * 80;
          return (
            <G key={lbl}>
              <Line x1={150} y1={91} x2={x + 32} y2={108} stroke={C.gray} strokeWidth={1.3} />
              <Rect x={x} y={108} width={64} height={26} fill="#FFFFFF" stroke={C.green} strokeWidth={1.6} rx={4} />
              <SvgText x={x + 32} y={124} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">{lbl}</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={154} fontSize={9.5} fill={C.dark} textAnchor="middle">役職は理事の互選で決める（理事会決議）</SvgText>
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
