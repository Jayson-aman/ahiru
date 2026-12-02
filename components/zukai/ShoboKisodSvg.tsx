import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/**
 * 消防設備士甲種「基礎的知識（電気）」科目のSVG図解部品。
 * 既存プリミティブ(ZukaiSvg/GasSvg/KenchikuDenkiSvg/ShoboKozodSvg)で表現しにくい、
 * 電気基礎理論特有の図解パターン(コンデンサの直並列・ホイートストンブリッジ・
 * 分流器/倍率器・変圧器の巻数比・複数電源回路・テブナンの等価回路・
 * 正弦波の各種値・2電力計法)を汎用コンポーネント化する。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title }:
  { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
    </View>
  );
}

/** 矢印付き直線 */
function Arrow({ x1, y1, x2, y2, color = C.gray, w = 2 }:
  { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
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

/* ============================================================
 * CapacitorBank — コンデンサの直列・並列・単体接続図
 * 抵抗とは逆に「並列で容量が増える(和)・直列で容量が減る(和分の積)」ことを
 * 回路図として可視化する。単体(single)はQ=CVの図解に用いる。
 * ============================================================ */
export function CapacitorBank({
  mode, items, source, title,
}: { mode: 'series' | 'parallel' | 'single'; items: string[]; source?: string; title?: string }) {
  const capSymbol = (cx: number, color: string) => (
    <G>
      <Line x1={cx - 6} y1={6} x2={cx - 6} y2={26} stroke={color} strokeWidth={3} />
      <Line x1={cx + 6} y1={6} x2={cx + 6} y2={26} stroke={color} strokeWidth={3} />
    </G>
  );
  const pal = [C.blue, C.green, C.orange, C.purple];

  if (mode === 'parallel') {
    const n = items.length;
    const x0 = 70, x1 = 230, rowGap = 36, topY = 16, botY = 16 + (n - 1) * rowGap + 44;
    return (
      <Wrap ratio={300 / (botY + 30)} title={title}>
        <Svg viewBox={`0 0 300 ${botY + 30}`} width="100%" height="100%">
          {source ? <SvgText x={20} y={(topY + botY) / 2} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">{source}</SvgText> : null}
          <Line x1={40} y1={topY} x2={40} y2={botY} stroke={C.dark} strokeWidth={2} />
          <Line x1={260} y1={topY} x2={260} y2={botY} stroke={C.dark} strokeWidth={2} />
          {items.map((it, i) => {
            const y = topY + i * rowGap;
            const cx = 150;
            const col = pal[i % pal.length];
            return (
              <G key={i} transform={`translate(0, ${y})`}>
                <Line x1={40} y1={13} x2={x0} y2={13} stroke={C.dark} strokeWidth={2} />
                <G transform={`translate(${cx}, 0)`}>{capSymbol(0, col)}</G>
                <Line x1={cx + 6} y1={13} x2={260} y2={13} stroke={C.dark} strokeWidth={2} />
                <Line x1={x0} y1={13} x2={cx - 6} y2={13} stroke={C.dark} strokeWidth={2} />
                <SvgText x={cx} y={-3} fontSize={10} fill={col} fontWeight="bold" textAnchor="middle">{it}</SvgText>
              </G>
            );
          })}
          <SvgText x={150} y={botY + 20} fontSize={10.5} fill={C.gray} textAnchor="middle">並列は合成容量が増える(C＝C₁＋C₂＋…)</SvgText>
        </Svg>
      </Wrap>
    );
  }

  if (mode === 'single') {
    return (
      <Wrap ratio={2.3} title={title}>
        <Svg viewBox="0 0 300 108" width="100%" height="100%">
          <Line x1={24} y1={54} x2={130} y2={54} stroke={C.dark} strokeWidth={2} />
          <G transform="translate(150,41)">{capSymbol(0, C.blue)}</G>
          <Line x1={156} y1={54} x2={276} y2={54} stroke={C.dark} strokeWidth={2} />
          <SvgText x={150} y={30} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{items[0]}</SvgText>
          {source ? <SvgText x={150} y={78} fontSize={10} fill={C.dark} textAnchor="middle">{source}</SvgText> : null}
        </Svg>
      </Wrap>
    );
  }

  // series
  const n = items.length;
  const x0 = 30, x1 = 272, seg = (x1 - x0) / n;
  return (
    <Wrap ratio={2.3} title={title}>
      <Svg viewBox="0 0 300 108" width="100%" height="100%">
        <Line x1={x0} y1={54} x2={x1} y2={54} stroke={C.dark} strokeWidth={2} />
        {items.map((it, i) => {
          const cx = x0 + seg * (i + 0.5);
          const col = pal[i % pal.length];
          return (
            <G key={i}>
              <G transform={`translate(${cx},41)`}>{capSymbol(0, col)}</G>
              <SvgText x={cx} y={30} fontSize={10} fill={col} fontWeight="bold" textAnchor="middle">{it}</SvgText>
            </G>
          );
        })}
        {source ? <SvgText x={150} y={86} fontSize={10} fill={C.dark} textAnchor="middle">{source}</SvgText> : null}
        <SvgText x={150} y={100} fontSize={10} fill={C.gray} textAnchor="middle">直列は合成容量が減る(和分の積、電荷Qは共通)</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * WheatstoneBridge — ホイートストンブリッジ(平衡条件 P・X＝Q・R)
 * ============================================================ */
export function WheatstoneBridge({
  p, q, r, x, title, note,
}: { p: string; q: string; r: string; x: string; title?: string; note?: string }) {
  const top = { x: 150, y: 16 }, left = { x: 60, y: 90 }, right = { x: 240, y: 90 }, bot = { x: 150, y: 150 };
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 166" width="100%" height="100%">
        <Line x1={top.x} y1={top.y} x2={left.x} y2={left.y} stroke={C.dark} strokeWidth={2} />
        <Line x1={top.x} y1={top.y} x2={right.x} y2={right.y} stroke={C.dark} strokeWidth={2} />
        <Line x1={left.x} y1={left.y} x2={bot.x} y2={bot.y} stroke={C.dark} strokeWidth={2} />
        <Line x1={right.x} y1={right.y} x2={bot.x} y2={bot.y} stroke={C.dark} strokeWidth={2} />
        <Line x1={left.x} y1={left.y} x2={right.x} y2={right.y} stroke={C.red} strokeWidth={2} />
        <Circle cx={150} cy={90} r={13} fill="#FFF" stroke={C.red} strokeWidth={2} />
        <SvgText x={150} y={94} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">G</SvgText>
        <Circle cx={150} cy={150} r={11} fill="#FFF" stroke={C.dark} strokeWidth={2} />
        <SvgText x={150} y={154} fontSize={9} fill={C.dark} textAnchor="middle">E</SvgText>
        <SvgText x={97} y={48} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{p}</SvgText>
        <SvgText x={203} y={48} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{q}</SvgText>
        <SvgText x={90} y={126} fontSize={11} fill={C.green} fontWeight="bold" textAnchor="middle">{r}</SvgText>
        <SvgText x={210} y={126} fontSize={11} fill={C.orange} fontWeight="bold" textAnchor="middle">{x}</SvgText>
        <SvgText x={150} y={16} fontSize={10.5} fill={C.gray} textAnchor="middle">平衡：P・X＝Q・R（検流計G＝0）</SvgText>
        {note ? <SvgText x={150} y={164} fontSize={10} fill={C.gray} textAnchor="middle">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * ShuntMultiplier — 分流器(並列・小抵抗)／倍率器(直列・大抵抗)
 * ============================================================ */
export function ShuntMultiplier({
  mode, title, note,
}: { mode: 'shunt' | 'multiplier'; title?: string; note?: string }) {
  if (mode === 'shunt') {
    return (
      <Wrap ratio={1.9} title={title}>
        <Svg viewBox="0 0 300 158" width="100%" height="100%">
          <Line x1={30} y1={40} x2={270} y2={40} stroke={C.dark} strokeWidth={2} />
          <Line x1={30} y1={40} x2={30} y2={110} stroke={C.dark} strokeWidth={2} />
          <Line x1={270} y1={40} x2={270} y2={110} stroke={C.dark} strokeWidth={2} />
          <Line x1={30} y1={110} x2={270} y2={110} stroke={C.dark} strokeWidth={2} />
          <Circle cx={150} cy={40} r={17} fill="#FFF" stroke={C.blue} strokeWidth={2.4} />
          <SvgText x={150} y={45} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">A</SvgText>
          <SvgText x={150} y={18} fontSize={10} fill={C.blue} textAnchor="middle">電流計 Ra</SvgText>
          <Rect x={132} y={95} width={36} height={16} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} rx={3} />
          <SvgText x={150} y={107} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">Rs</SvgText>
          <SvgText x={150} y={128} fontSize={10} fill={C.orange} textAnchor="middle">分流器(並列・小さい抵抗)</SvgText>
          <SvgText x={150} y={146} fontSize={10.5} fill={C.gray} textAnchor="middle">Rs＝Ra／(n－1)　n倍に拡大</SvgText>
        </Svg>
      </Wrap>
    );
  }
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Line x1={30} y1={70} x2={90} y2={70} stroke={C.dark} strokeWidth={2} />
        <Rect x={90} y={60} width={46} height={20} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} rx={3} />
        <SvgText x={113} y={74} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">Rm</SvgText>
        <Line x1={136} y1={70} x2={178} y2={70} stroke={C.dark} strokeWidth={2} />
        <Circle cx={200} cy={70} r={20} fill="#FFF" stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={200} y={75} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">V</SvgText>
        <Line x1={220} y1={70} x2={270} y2={70} stroke={C.dark} strokeWidth={2} />
        <SvgText x={113} y={44} fontSize={10} fill={C.orange} textAnchor="middle">倍率器(直列・大きい抵抗)</SvgText>
        <SvgText x={200} y={100} fontSize={10} fill={C.blue} textAnchor="middle">電圧計 Ra</SvgText>
        <SvgText x={150} y={132} fontSize={10.5} fill={C.gray} textAnchor="middle">Rm＝Ra×(n－1)　n倍に拡大</SvgText>
      </Svg>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </Wrap>
  );
}

/* ============================================================
 * TransformerRatio — 変圧器の巻数比(V1/V2＝N1/N2＝I2/I1)
 * ============================================================ */
export function TransformerRatio({
  n1, n2, v1, v2, i1, i2, title, note,
}: { n1?: string; n2?: string; v1?: string; v2?: string; i1?: string; i2?: string; title?: string; note?: string }) {
  return (
    <Wrap ratio={1.95} title={title}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Rect x={138} y={20} width={24} height={94} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.5} />
        {Array.from({ length: 5 }, (_, i) => (
          <Path key={`l${i}`} d={`M 138 ${28 + i * 18} a 10 9 0 0 1 0 -18`} stroke={C.blue} strokeWidth={2.4} fill="none" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <Path key={`r${i}`} d={`M 162 ${28 + i * 18} a 10 9 0 0 0 0 -18`} stroke={C.orange} strokeWidth={2.4} fill="none" />
        ))}
        <SvgText x={108} y={26} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">一次 N1</SvgText>
        <SvgText x={192} y={26} fontSize={11} fill={C.orange} fontWeight="bold" textAnchor="middle">二次 N2</SvgText>
        {v1 ? <SvgText x={70} y={70} fontSize={10.5} fill={C.blue} textAnchor="middle">{v1}</SvgText> : null}
        {v2 ? <SvgText x={230} y={70} fontSize={10.5} fill={C.orange} textAnchor="middle">{v2}</SvgText> : null}
        {i1 ? <SvgText x={70} y={88} fontSize={10.5} fill={C.blue} textAnchor="middle">{i1}</SvgText> : null}
        {i2 ? <SvgText x={230} y={88} fontSize={10.5} fill={C.orange} textAnchor="middle">{i2}</SvgText> : null}
        {n1 ? <SvgText x={108} y={128} fontSize={10.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{n1}</SvgText> : null}
        {n2 ? <SvgText x={192} y={128} fontSize={10.5} fill={C.orange} fontWeight="bold" textAnchor="middle">{n2}</SvgText> : null}
        <SvgText x={150} y={146} fontSize={10} fill={C.gray} textAnchor="middle">V1／V2＝N1／N2＝I2／I1</SvgText>
      </Svg>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </Wrap>
  );
}

/* ============================================================
 * NodeNetwork — 複数電源が共通接続点に並列接続された回路
 * (キルヒホッフの法則・ミルマンの定理の設問に用いる)
 * ============================================================ */
export function NodeNetwork({
  sources, load, title, note,
}: { sources: { e: string; r: string }[]; load: string; title?: string; note?: string }) {
  const n = sources.length;
  const gap = 70;
  const totalW = (n - 1) * gap;
  const startX = 150 - totalW / 2;
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Circle cx={150} cy={95} r={4} fill={C.dark} />
        <SvgText x={150} y={86} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">節点 V</SvgText>
        {sources.map((src, i) => {
          const x = startX + i * gap;
          const col = i % 2 === 0 ? C.blue : C.purple;
          return (
            <G key={i}>
              <Line x1={x} y1={20} x2={x} y2={95} stroke={col} strokeWidth={2} />
              <Line x1={x} y1={95} x2={150} y2={95} stroke={col} strokeWidth={2} />
              <Circle cx={x} cy={20} r={2.6} fill={col} />
              <SvgText x={x} y={12} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{src.e}</SvgText>
              <SvgText x={x} y={36} fontSize={9} fill={col} textAnchor="middle">{src.r}</SvgText>
            </G>
          );
        })}
        <Line x1={150} y1={95} x2={150} y2={130} stroke={C.red} strokeWidth={2} />
        <Rect x={132} y={130} width={36} height={16} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={3} />
        <SvgText x={150} y={142} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">{load}</SvgText>
        {note ? <SvgText x={150} y={H - 2} fontSize={9.5} fill={C.gray} textAnchor="middle">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * TheveninReduce — 元の回路 → テブナンの等価回路(Vth・Rth・RL直列)
 * ============================================================ */
export function TheveninReduce({ title, note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.95} title={title}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Rect x={10} y={16} width={90} height={70} fill="#F2F7FD" stroke={C.blue} strokeWidth={2} rx={6} />
        <SvgText x={55} y={40} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">元の回路</SvgText>
        <SvgText x={55} y={58} fontSize={9} fill={C.blue} textAnchor="middle">(電源＋抵抗網)</SvgText>
        <SvgText x={55} y={72} fontSize={9} fill={C.gray} textAnchor="middle">出力端子a-b</SvgText>
        <Arrow x1={108} y1={51} x2={132} y2={51} color={C.dark} w={2} />
        <SvgText x={120} y={44} fontSize={8.5} fill={C.dark} textAnchor="middle">等価</SvgText>
        <Circle cx={160} cy={51} r={15} fill="#FFF" stroke={C.purple} strokeWidth={2.2} />
        <SvgText x={160} y={55} fontSize={9} fill={C.purple} fontWeight="bold" textAnchor="middle">Vth</SvgText>
        <Line x1={175} y1={51} x2={205} y2={51} stroke={C.dark} strokeWidth={2} />
        <Rect x={205} y={41} width={34} height={20} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} rx={3} />
        <SvgText x={222} y={55} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">Rth</SvgText>
        <Line x1={239} y1={51} x2={260} y2={51} stroke={C.dark} strokeWidth={2} />
        <Rect x={260} y={41} width={30} height={20} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={3} />
        <SvgText x={275} y={55} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">RL</SvgText>
        <SvgText x={150} y={108} fontSize={10.5} fill={C.dark} textAnchor="middle">I＝Vth／(Rth＋RL)</SvgText>
        <SvgText x={150} y={124} fontSize={9.5} fill={C.gray} textAnchor="middle">Vth：負荷を外した端子電圧　Rth：電源を短絡して見た抵抗</SvgText>
        {note ? <SvgText x={150} y={142} fontSize={9.5} fill={C.gray} textAnchor="middle">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * SineWaveDiagram — 正弦波の最大値・実効値・平均値などの位置関係
 * ============================================================ */
export function SineWaveDiagram({
  markers, title, note,
}: { markers: { frac: number; label: string; color?: string }[]; title?: string; note?: string }) {
  const pts: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const t = (i / 100) * 2 * Math.PI;
    pts.push(`${40 + i * 2.3},${90 - Math.sin(t) * 62}`);
  }
  return (
    <Wrap ratio={1.95} title={title}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Line x1={30} y1={90} x2={288} y2={90} stroke={C.dark} strokeWidth={1.5} />
        <Line x1={40} y1={140} x2={40} y2={20} stroke={C.dark} strokeWidth={1.5} />
        <Path d={`M ${pts.join(' L ')}`} stroke={C.blue} strokeWidth={2.6} fill="none" />
        {markers.map((m, i) => {
          const y = 90 - m.frac * 62;
          const col = m.color ?? C.red;
          return (
            <G key={i}>
              <Line x1={40} y1={y} x2={288} y2={y} stroke={col} strokeWidth={1.2} strokeDasharray="4 3" />
              <SvgText x={36} y={y + 3} fontSize={9} fill={col} textAnchor="end">{m.label}</SvgText>
            </G>
          );
        })}
        <SvgText x={288} y={105} fontSize={10} fill={C.dark} textAnchor="end">t</SvgText>
        {note ? <SvgText x={160} y={140} fontSize={9.5} fill={C.gray} textAnchor="middle">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * TwoWattmeterDiagram — 三相電力の2電力計法(P＝W1＋W2)
 * ============================================================ */
export function TwoWattmeterDiagram({ w1, w2, title, note }: { w1: string; w2: string; title?: string; note?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <SvgText x={28} y={30} fontSize={9.5} fill={C.dark} fontWeight="bold">三相</SvgText>
        <SvgText x={28} y={44} fontSize={9.5} fill={C.dark} fontWeight="bold">電源</SvgText>
        <Rect x={10} y={16} width={40} height={40} fill="#F2F7FD" stroke={C.blue} strokeWidth={2} rx={4} />
        {[0, 1, 2].map(i => (
          <Line key={i} x1={50} y1={26 + i * 13} x2={150} y2={26 + i * 13} stroke={C.dark} strokeWidth={1.6} />
        ))}
        <Circle cx={95} cy={26} r={11} fill="#FFF" stroke={C.orange} strokeWidth={2} />
        <SvgText x={95} y={30} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">W1</SvgText>
        <Circle cx={95} cy={52} r={11} fill="#FFF" stroke={C.purple} strokeWidth={2} />
        <SvgText x={95} y={56} fontSize={8} fill={C.purple} fontWeight="bold" textAnchor="middle">W2</SvgText>
        <Rect x={150} y={16} width={56} height={44} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={178} y={34} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">三相</SvgText>
        <SvgText x={178} y={48} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">負荷</SvgText>
        <SvgText x={95} y={90} fontSize={11} fill={C.orange} fontWeight="bold" textAnchor="middle">W1＝{w1}</SvgText>
        <SvgText x={95} y={108} fontSize={11} fill={C.purple} fontWeight="bold" textAnchor="middle">W2＝{w2}</SvgText>
        <SvgText x={150} y={128} fontSize={11} fill={C.dark} fontWeight="bold" textAnchor="middle">全消費電力 P＝W1＋W2</SvgText>
        {note ? <SvgText x={150} y={146} fontSize={9.5} fill={C.gray} textAnchor="middle">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: C.gray, textAlign: 'center', marginTop: 4 },
});
