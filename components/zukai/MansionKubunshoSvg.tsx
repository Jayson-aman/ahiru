import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, G, Polygon } from 'react-native-svg';

/**
 * マンション管理士「区分所有法」特有のSVG図解部品。
 * 既存の汎用プリミティブ（GasSvg / ZukaiSvg / TakkeiKenriSvg）で表現しづらい
 * パターン（決議要件の比較、専有部分/共用部分の構造区分、義務違反者への
 * 段階的措置、箇条書きの要点カード）を汎用的にパラメータ化して提供する。
 */

export const C = {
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
      {note ? <Text style={s.note}>⚠ {note}</Text> : null}
    </View>
  );
}

function Arrow({ x1, y1, x2, y2, color = C.red, w = 2 }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = 7;
  const p1 = `${x2},${y2}`;
  const p2 = `${x2 - L * Math.cos(ang - 0.42)},${y2 - L * Math.sin(ang - 0.42)}`;
  const p3 = `${x2 - L * Math.cos(ang + 0.42)},${y2 - L * Math.sin(ang + 0.42)}`;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} />
      <Polygon points={`${p1} ${p2} ${p3}`} fill={color} />
    </G>
  );
}

/**
 * 決議要件の比較（過半数／4分の3以上／5分の4以上など複数の多数決要件を
 * 0〜1の数直線上に並べて視覚的に比較する）。
 */
export function ThresholdScale({
  items,
  title,
  note,
}: {
  items: { label: string; num: number; den: number; desc?: string }[];
  title?: string;
  note?: string;
}) {
  const sorted = [...items].sort((a, b) => a.num / a.den - b.num / b.den);
  const x0 = 26, x1 = 282;
  const H = 70 + sorted.length * 40;
  const palette = [C.green, C.blue, C.orange, C.red, C.purple];
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          必要な多数が大きいほど合意形成のハードルが上がる
        </SvgText>
        <Line x1={x0} y1={34} x2={x1} y2={34} stroke={C.dark} strokeWidth={2} />
        <SvgText x={x0} y={48} fontSize={8.5} fill={C.gray} textAnchor="middle">0</SvgText>
        <SvgText x={x1} y={48} fontSize={8.5} fill={C.gray} textAnchor="middle">全員（1）</SvgText>
        {sorted.map((it, i) => {
          const frac = it.num / it.den;
          const x = x0 + (x1 - x0) * frac;
          const col = palette[i % palette.length];
          const y0 = 60 + i * 40;
          return (
            <G key={i}>
              <Line x1={x} y1={28} x2={x} y2={40} stroke={col} strokeWidth={2.4} />
              <Circle cx={x} cy={34} r={4.5} fill={col} />
              <Line x1={x} y1={40} x2={x} y2={y0} stroke={col} strokeWidth={1.2} strokeDasharray="3 3" />
              <Rect x={14} y={y0} width={272} height={28} fill="#FFFFFF" stroke={col} strokeWidth={1.6} rx={5} />
              <Rect x={14} y={y0} width={6} height={28} fill={col} rx={3} />
              <SvgText x={26} y={y0 + 12} fontSize={10} fill={col} fontWeight="bold">{it.label}</SvgText>
              <SvgText x={26} y={y0 + 24} fontSize={8.5} fill={C.dark}>{it.desc ?? ''}</SvgText>
              <SvgText x={280} y={y0 + 17} fontSize={11} fill={col} fontWeight="bold" textAnchor="end">
                {it.num}/{it.den}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/**
 * 義務違反者への措置などの段階的な対応を、下から上へ重さが増す
 * ハシゴ状のバーで示す（幅が広いほど重い措置）。
 */
export function EscalationLadder({
  steps,
  title,
  note,
}: {
  steps: { name: string; desc: string; color?: string }[];
  title?: string;
  note?: string;
}) {
  const palette = [C.green, C.blue, C.orange, C.red, C.purple];
  const H = 36 + steps.length * 32;
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={12} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          重大性に応じて段階的に強い措置へ進む
        </SvgText>
        {steps.map((st, i) => {
          const y = 18 + i * 32;
          const w = 130 + i * (140 / Math.max(1, steps.length - 1));
          const col = st.color ?? palette[i % palette.length];
          return (
            <G key={i}>
              <Rect x={20} y={y} width={w} height={26} fill={col} opacity={0.88} rx={4} />
              <SvgText x={30} y={y + 17} fontSize={10} fill="#FFFFFF" fontWeight="bold">{st.name}</SvgText>
              <SvgText x={w + 26} y={y + 17} fontSize={8.5} fill={C.gray}>{st.desc}</SvgText>
              {i < steps.length - 1 && <Arrow x1={30 + w / 2} y1={y + 26} x2={30 + w / 2} y2={y + 30} color={C.light} w={1.4} />}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/**
 * 専有部分／共用部分の構造的な区分を示す断面図
 * （躯体＝共用部分、仕上げ＝専有部分といった層構造を横並びのブロックで表す）。
 */
export function SectionDiagram({
  layers,
  title,
  note,
}: {
  layers: { label: string; kind: 'common' | 'exclusive'; desc?: string }[];
  title?: string;
  note?: string;
}) {
  const n = layers.length;
  const W = 300, x0 = 10, x1 = 290;
  const gap = 6;
  const bw = (x1 - x0 - gap * (n - 1)) / n;
  const H = 150;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          住戸の壁・床などを外側から内側へ見た構造
        </SvgText>
        {layers.map((ly, i) => {
          const x = x0 + i * (bw + gap);
          const col = ly.kind === 'common' ? C.blue : C.orange;
          const bg = ly.kind === 'common' ? '#E3F2FD' : '#FFF3E0';
          return (
            <G key={i}>
              <Rect x={x} y={34} width={bw} height={78} fill={bg} stroke={col} strokeWidth={2} rx={4} />
              <SvgText x={x + bw / 2} y={28} fontSize={9} fill={col} textAnchor="middle" fontWeight="bold">
                {ly.kind === 'common' ? '共用部分' : '専有部分'}
              </SvgText>
              <SvgText x={x + bw / 2} y={68} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
                {ly.label}
              </SvgText>
              {ly.desc ? (
                <SvgText x={x + bw / 2} y={86} fontSize={8} fill={C.gray} textAnchor="middle">{ly.desc}</SvgText>
              ) : null}
              {i < n - 1 && <Arrow x1={x + bw + 1} y1={73} x2={x + bw + gap - 1} y2={73} color={C.light} w={1.4} />}
            </G>
          );
        })}
        <Rect x={10} y={122} width={10} height={10} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.5} />
        <SvgText x={24} y={131} fontSize={8.5} fill={C.blue}>共用部分（組合で管理）</SvgText>
        <Rect x={160} y={122} width={10} height={10} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.5} />
        <SvgText x={174} y={131} fontSize={8.5} fill={C.orange}>専有部分（各人で管理）</SvgText>
      </Svg>
    </Wrap>
  );
}

/**
 * 箇条書きの要点（★重要／・補足）と結論（⇒）をまとめて見せるカード。
 * 表形式になっていない短い解説をそのまま流し込むための汎用部品。
 */
export function KeyPointCard({
  points,
  title,
  conclusion,
  warn,
}: {
  points: { text: string; emphasis?: boolean }[];
  title?: string;
  conclusion?: string;
  warn?: string;
}) {
  const rowH = 30;
  const top = 8;
  const H = top + points.length * rowH + (conclusion ? 32 : 4) + (warn ? 26 : 0);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {points.map((p, i) => {
          const y = top + i * rowH;
          const col = p.emphasis ? C.blue : C.gray;
          return (
            <G key={i}>
              {p.emphasis ? (
                <Rect x={10} y={y} width={280} height={rowH - 6} fill="#EEF4FC" stroke={C.blue} strokeWidth={1.4} rx={5} />
              ) : null}
              <SvgText x={20} y={y + 16} fontSize={9.5} fill={col} fontWeight={p.emphasis ? 'bold' : 'normal'}>
                {p.emphasis ? '★ ' : '・ '}{p.text}
              </SvgText>
            </G>
          );
        })}
        {conclusion ? (
          <G>
            <Rect x={10} y={top + points.length * rowH + 2} width={280} height={26} fill="#E8F5E9" stroke={C.green} strokeWidth={1.4} rx={6} />
            <SvgText x={150} y={top + points.length * rowH + 19} fontSize={9.5} fill={C.green} textAnchor="middle" fontWeight="bold">
              ⇒ {conclusion}
            </SvgText>
          </G>
        ) : null}
        {warn ? (
          <SvgText x={150} y={H - 8} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
            ⚠ {warn}
          </SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginTop: 10, marginBottom: 4 },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1A2A44', marginBottom: 8, textAlign: 'center' },
  note: { fontSize: 11, color: '#E65100', marginTop: 8, textAlign: 'center', lineHeight: 16, fontWeight: '700' },
});
