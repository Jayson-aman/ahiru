import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/**
 * 1級建築施工管理技士「建築学等」(subject: kenchikugaku) 用の汎用SVG図解部品。
 * KozoSvg/Nikkyu1KozoSvg/Ikkyu1KozoSvg（梁・座屈・断面）、GasSvg（比較表・フロー）、
 * KenchikuKyuhaisuiSvg/KenchikuKuchoSvg/KenchikuDenkiSvg（建築設備）だけでは
 * 表現しづらい図解パターン（壁体の層構成・免震の周期シフト・数値区分のスケール・
 * 逆転関係の整理）を、汎用的なパラメータ付きコンポーネントとして追加する。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

const box = { width: '100%' as const, height: '100%' as const };

function Wrap({ children, ratio = 1.8, title, note }:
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

function Arrow({ x1, y1, x2, y2, color = C.red, w = 2.2 }:
  { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = 7.5;
  const p2 = `${x2 - L * Math.cos(ang - 0.42)},${y2 - L * Math.sin(ang - 0.42)}`;
  const p3 = `${x2 - L * Math.cos(ang + 0.42)},${y2 - L * Math.sin(ang + 0.42)}`;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} />
      <Polygon points={`${x2},${y2} ${p2} ${p3}`} fill={color} />
    </G>
  );
}

/* ══════════════════════════════════════════
   壁体の層構成（室内→屋外）。防湿層・断熱材等の
   正しい位置関係を強調する。
   ══════════════════════════════════════════ */
export function WallLayerSection({
  layers,
  insideLabel = '室内（高温・多湿側）',
  outsideLabel = '屋外（低温側）',
  title = '壁体の層構成',
  note,
}: {
  layers: { label: string; color?: string; highlight?: boolean }[];
  insideLabel?: string;
  outsideLabel?: string;
  title?: string;
  note?: string;
}) {
  const x0 = 24, x1 = 296, top = 46, bot = 112;
  const n = layers.length;
  const w = (x1 - x0) / n;
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 320 170" {...box}>
        <SvgText x={x0} y={30} fontSize={10} fill={C.red} fontWeight="bold">{insideLabel}</SvgText>
        <SvgText x={x1} y={30} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="end">{outsideLabel}</SvgText>
        <Arrow x1={x0} y1={38} x2={x1} y2={38} color={C.light} w={1.4} />
        {layers.map((ly, i) => {
          const x = x0 + i * w;
          const col = ly.color ?? (ly.highlight ? C.orange : C.gray);
          return (
            <G key={i}>
              <Rect x={x} y={top} width={w - 2} height={bot - top} fill={ly.highlight ? '#FFF3E0' : '#F5F8FC'}
                stroke={col} strokeWidth={ly.highlight ? 2.6 : 1.4} />
              <SvgText x={x + (w - 2) / 2} y={(top + bot) / 2} fontSize={9.5} fill={col} fontWeight="bold"
                textAnchor="middle">
                {ly.label}
              </SvgText>
              {ly.highlight ? (
                <SvgText x={x + (w - 2) / 2} y={top - 6} fontSize={11} fill={C.orange} fontWeight="bold" textAnchor="middle">★</SvgText>
              ) : null}
            </G>
          );
        })}
        <Line x1={x0} y1={bot + 16} x2={x1} y2={bot + 16} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   免震の原理：固有周期の長周期化による
   応答加速度の低減（耐震建物→免震建物）
   ══════════════════════════════════════════ */
export function PeriodShiftCurve({
  title = '免震構造の原理（固有周期の長周期化）',
  note,
}: { title?: string; note?: string }) {
  const x0 = 34, x1 = 296, yBase = 150, yTop = 26;
  // 地震動の応答曲線（短周期で高いピーク→長周期で減衰）
  const path = `M ${x0} ${yBase - 18} C ${x0 + 30} ${yTop + 4}, ${x0 + 60} ${yTop}, ${x0 + 86} ${yTop + 10}
                C ${x0 + 120} ${yTop + 50}, ${x0 + 170} ${yBase - 26}, ${x1} ${yBase - 10}`;
  const shortX = x0 + 70, longX = x0 + 210;
  return (
    <Wrap ratio={1.85} title={title} note={note}>
      <Svg viewBox="0 0 320 170" {...box}>
        <Line x1={x0} y1={yBase} x2={x1} y2={yBase} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={x0} y1={yBase} x2={x0} y2={yTop} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={(x0 + x1) / 2} y={yBase + 18} fontSize={10} fill={C.dark} textAnchor="middle">固有周期（長い →）</SvgText>
        <SvgText x={x0 - 6} y={(yTop + yBase) / 2} fontSize={10} fill={C.dark} textAnchor="end">応答加速度</SvgText>
        <Path d={path} stroke={C.red} strokeWidth={2.4} fill="none" />
        <SvgText x={shortX} y={yTop - 4} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">
          地震動の卓越周期帯（共振域）
        </SvgText>
        {/* 通常（耐震）建物：短周期 */}
        <Circle cx={shortX} cy={yTop + 16} r={4.5} fill={C.gray} />
        <SvgText x={shortX} y={yTop + 32} fontSize={9.5} fill={C.gray} fontWeight="bold" textAnchor="middle">
          通常の建物（短周期）
        </SvgText>
        <SvgText x={shortX} y={yTop + 46} fontSize={8.5} fill={C.gray} textAnchor="middle">共振しやすい＝応答大</SvgText>
        {/* 免震建物：長周期 */}
        <Circle cx={longX} cy={yBase - 22} r={4.5} fill={C.blue} />
        <SvgText x={longX} y={yBase - 36} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">
          免震建物（長周期化）
        </SvgText>
        <SvgText x={longX} y={yBase - 50} fontSize={8.5} fill={C.blue} textAnchor="middle">共振を回避＝応答小★</SvgText>
        <Arrow x1={shortX + 10} y1={yTop + 16} x2={longX - 30} y2={yBase - 24} color={C.purple} w={2} />
        <SvgText x={(shortX + longX) / 2} y={(yTop + yBase) / 2 - 6} fontSize={9} fill={C.purple} fontWeight="bold" textAnchor="middle">
          免震装置で周期を延ばす
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   数値区分の帯スケール（電圧区分・PMV尺度など）
   境界値をラベルしたバンドを左から並べる
   ══════════════════════════════════════════ */
export function BoundaryScale({
  bands,
  title,
  note,
}: {
  bands: { label: string; sub?: string; color?: string; width?: number }[];
  title?: string;
  note?: string;
}) {
  const x0 = 10, x1 = 310;
  const totalW = bands.reduce((s, b) => s + (b.width ?? 1), 0);
  const pal = [C.blue, C.orange, C.red, C.green, C.purple];
  let x = x0;
  const H = 96;
  return (
    <Wrap ratio={320 / H} title={title} note={note}>
      <Svg viewBox={`0 0 320 ${H}`} width="100%" height="100%">
        {bands.map((b, i) => {
          const w = ((x1 - x0) * (b.width ?? 1)) / totalW;
          const bx = x;
          x += w;
          const col = b.color ?? pal[i % pal.length];
          return (
            <G key={i}>
              <Rect x={bx} y={28} width={w - 2} height={30} fill={col} opacity={0.82} />
              <SvgText x={bx + w / 2} y={47} fontSize={10} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {b.label}
              </SvgText>
              {b.sub ? (
                <SvgText x={bx + w / 2} y={72} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">{b.sub}</SvgText>
              ) : null}
              {i > 0 ? (
                <Line x1={bx} y1={22} x2={bx} y2={58} stroke={C.dark} strokeWidth={1.4} />
              ) : null}
            </G>
          );
        })}
        <Line x1={x0} y1={28} x2={x1} y2={28} stroke={C.dark} strokeWidth={1.4} />
        <Line x1={x0} y1={58} x2={x1} y2={58} stroke={C.dark} strokeWidth={1.4} />
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2つの量の大小・増減の関係（正／逆）を整理する
   汎用シーソー図（N値と支持力、降伏比と靭性 等）
   ══════════════════════════════════════════ */
export function InverseRelation({
  aLabel,
  aDir = 'up',
  bLabel,
  bDir = 'up',
  relationLabel,
  title = '2つの量の関係',
  note,
}: {
  aLabel: string;
  aDir?: 'up' | 'down';
  bLabel: string;
  bDir?: 'up' | 'down';
  relationLabel?: string;
  title?: string;
  note?: string;
}) {
  const col = aDir === bDir ? C.blue : C.red;
  const bar = (cx: number, dir: 'up' | 'down', label: string) => {
    const y1 = dir === 'up' ? 112 : 54;
    const y2 = dir === 'up' ? 54 : 112;
    return (
      <G>
        <Line x1={cx} y1={118} x2={cx} y2={48} stroke={C.light} strokeWidth={10} strokeLinecap="round" />
        <Arrow x1={cx} y1={y1} x2={cx} y2={y2} color={col} w={3.2} />
        <SvgText x={cx} y={34} fontSize={11} fill={col} fontWeight="bold" textAnchor="middle">
          {dir === 'up' ? '増加 ↑' : '減少 ↓'}
        </SvgText>
        <SvgText x={cx} y={134} fontSize={10.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={2.0} title={title} note={note}>
      <Svg viewBox="0 0 300 150" {...box}>
        {bar(80, aDir, aLabel)}
        <SvgText x={150} y={86} fontSize={16} fill={C.gray} textAnchor="middle" fontWeight="bold">⇒</SvgText>
        {bar(220, bDir, bLabel)}
        <SvgText x={150} y={16} fontSize={11} fill={col} fontWeight="bold" textAnchor="middle">
          {relationLabel ?? (aDir === bDir ? '正比例の関係★' : '反比例（逆）の関係★')}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 8,
    marginVertical: 8, borderWidth: 1, borderColor: '#C9DCF5',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#123B78', marginBottom: 8, marginLeft: 4 },
  note: { fontSize: 11.5, color: '#555', marginTop: 8, marginHorizontal: 4, lineHeight: 18, fontWeight: '500' },
});
