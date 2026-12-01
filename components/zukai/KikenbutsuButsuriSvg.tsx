import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/**
 * 危険物取扱者乙4「物理学・化学」向けのSVG図解部品。
 * 燃焼の3要素、物質の三態など、文章だけでは伝わりにくい概念図を描く。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.6, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>🧪 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 燃焼の3要素(可燃物・酸素供給源・点火源)の三角形図。欠けている要素を強調できる。 */
export function CombustionTriangle({ title = '燃焼の3要素', missing }: { title?: string; missing?: '可燃物' | '酸素供給源' | '点火源' }) {
  const items: { label: string; x: number; y: number }[] = [
    { label: '可燃物', x: 150, y: 24 },
    { label: '酸素供給源', x: 40, y: 190 },
    { label: '点火源', x: 260, y: 190 },
  ];
  return (
    <Wrap title={title} ratio={1.5} note={missing ? `⚠ 「${missing}」が欠けると燃焼は成立しない` : '⚠ 3つすべてが揃って初めて燃焼する'}>
      <Svg viewBox="0 0 300 220" width="100%" height="100%">
        <Polygon points="150,40 56,176 244,176" fill="#FFF3E0" stroke={C.orange} strokeWidth={2.5} />
        {items.map((it, i) => {
          const dim = missing === it.label;
          return (
            <G key={i}>
              <Circle cx={it.x} cy={it.y} r={30} fill={dim ? '#ECEFF1' : '#FFE0B2'} stroke={dim ? C.gray : C.orange} strokeWidth={2} strokeDasharray={dim ? '4,3' : undefined} />
              <SvgText x={it.x} y={it.y + 5} fontSize={13} fontWeight="700" fill={dim ? C.gray : C.dark} textAnchor="middle">{it.label}</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 物質の三態と状態変化の名称(融解・凝固・気化・凝縮・昇華)を示す図。 */
export function StateChangeDiagram({ title = '物質の三態と状態変化' }: { title?: string }) {
  const nodes = [
    { label: '固体', x: 50, y: 110 },
    { label: '液体', x: 150, y: 110 },
    { label: '気体', x: 250, y: 110 },
  ];
  return (
    <Wrap title={title} ratio={1.8}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        {nodes.map((n, i) => (
          <G key={i}>
            <Rect x={n.x - 35} y={n.y - 22} width={70} height={44} rx={10} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
            <SvgText x={n.x} y={n.y + 5} fontSize={14} fontWeight="700" fill={C.dark} textAnchor="middle">{n.label}</SvgText>
          </G>
        ))}
        {/* 固体→液体: 融解 / 液体→固体: 凝固 */}
        <Line x1={85} y1={100} x2={115} y2={100} stroke={C.red} strokeWidth={2} markerEnd="url(#arrow)" />
        <SvgText x={100} y={92} fontSize={10} fill={C.red} textAnchor="middle">融解</SvgText>
        <Line x1={115} y1={122} x2={85} y2={122} stroke={C.blue} strokeWidth={2} />
        <SvgText x={100} y={138} fontSize={10} fill={C.blue} textAnchor="middle">凝固</SvgText>
        {/* 液体→気体: 気化 / 気体→液体: 凝縮 */}
        <Line x1={185} y1={100} x2={215} y2={100} stroke={C.red} strokeWidth={2} />
        <SvgText x={200} y={92} fontSize={10} fill={C.red} textAnchor="middle">気化</SvgText>
        <Line x1={215} y1={122} x2={185} y2={122} stroke={C.blue} strokeWidth={2} />
        <SvgText x={200} y={138} fontSize={10} fill={C.blue} textAnchor="middle">凝縮</SvgText>
        {/* 固体→気体: 昇華(上を通る矢印) */}
        <Path d="M 50 85 Q 150 10 250 85" stroke={C.purple} strokeWidth={2} fill="none" />
        <SvgText x={150} y={28} fontSize={10} fill={C.purple} textAnchor="middle">昇華</SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { backgroundColor: '#FAFAFA', borderRadius: 12, padding: 12, marginVertical: 8 },
  title: { fontSize: 13, fontWeight: '800', color: C.dark, marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: C.gray, marginTop: 6, textAlign: 'center' },
});
