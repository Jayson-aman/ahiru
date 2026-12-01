import React from 'react';
import { View } from 'react-native';
import { Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, G } from 'react-native-svg';

/** 宅建・権利関係(民法)特有のSVG図解部品 */

const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.7, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 440, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 法定相続分の家系図(配偶者+子、配偶者+直系尊属、配偶者+兄弟姉妹の3パターン) */
export function InheritanceTree({
  pattern,
  title,
}: {
  pattern: 'spouse-children' | 'spouse-parents' | 'spouse-siblings';
  title?: string;
}) {
  const rows: { label: string; share: string; color: string }[] =
    pattern === 'spouse-children'
      ? [
          { label: '配偶者', share: '1/2', color: C.blue },
          { label: '子(全員で)', share: '1/2', color: C.green },
        ]
      : pattern === 'spouse-parents'
      ? [
          { label: '配偶者', share: '2/3', color: C.blue },
          { label: '直系尊属(父母等・全員で)', share: '1/3', color: C.orange },
        ]
      : [
          { label: '配偶者', share: '3/4', color: C.blue },
          { label: '兄弟姉妹(全員で)', share: '1/4', color: C.purple },
        ];
  const H = 40 + rows.length * 46;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">被相続人の遺産 ＝ 1</SvgText>
        {rows.map((r, i) => {
          const y = 30 + i * 46;
          const w = 260 * Number(r.share.split('/')[0]) / Number(r.share.split('/')[1]);
          return (
            <G key={r.label}>
              <Rect x={20} y={y} width={260} height={32} fill="#F5F7FA" rx={5} />
              <Rect x={20} y={y} width={w} height={32} fill={r.color} opacity={0.85} rx={5} />
              <SvgText x={30} y={y + 20} fontSize={10.5} fill="#FFFFFF" fontWeight="bold">{r.label}</SvgText>
              <SvgText x={270} y={y + 20} fontSize={11} fill={r.color} fontWeight="bold" textAnchor="end">{r.share}</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={H - 6} fontSize={9} fill={C.gray} textAnchor="middle">
          同順位が複数いる場合は、その順位の取り分をさらに頭数で均等に分ける
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 対抗要件の時系列(誰がいつ何をしたかを横軸で示す) */
export function TimelineRace({
  events,
  title,
  note,
}: {
  events: { label: string; sub?: string; color?: string }[];
  title?: string;
  note?: string;
}) {
  const n = events.length;
  const W = 320, H = 110;
  const x0 = 20, x1 = W - 20;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={50} x2={x1} y2={50} stroke={C.gray} strokeWidth={2} />
        <SvgText x={x1 + 2} y={54} fontSize={9} fill={C.gray}>時間→</SvgText>
        {events.map((e, i) => {
          const x = x0 + (x1 - x0) * (n === 1 ? 0.5 : i / (n - 1));
          const col = e.color ?? C.blue;
          return (
            <G key={i}>
              <Circle cx={x} cy={50} r={6} fill={col} />
              <SvgText x={x} y={36} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{e.label}</SvgText>
              {e.sub ? <SvgText x={x} y={70} fontSize={8} fill={C.dark} textAnchor="middle">{e.sub}</SvgText> : null}
            </G>
          );
        })}
        {note ? <SvgText x={W / 2} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginTop: 10, marginBottom: 4 },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1A2A44', marginBottom: 8, textAlign: 'center' },
  note: { fontSize: 11, color: '#607D8B', marginTop: 8, textAlign: 'center', lineHeight: 16 },
});
