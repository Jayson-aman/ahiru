import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/**
 * 消防設備士甲種「構造・機能（電気）」科目のSVG図解部品。
 * 既存プリミティブ(ZukaiSvg/GasSvg/KenchikuDenkiSvg/KenchikuBousaiSvg)で
 * 表現しにくい、自動火災報知設備特有の図解パターン(作動原理の工程フロー・
 * 取付面高さによる感知器の絞り込み・警戒面積の比較)を汎用コンポーネント化する。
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

/** CJK文字列を一定文字数で折り返す */
function wrapCJK(text: string, maxChars: number): string[] {
  if (!text) return [''];
  const lines: string[] = [];
  let cur = '';
  for (const ch of text) {
    cur += ch;
    if (cur.length >= maxChars) { lines.push(cur); cur = ''; }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

/* ============================================================
 * FlowChain — 作動原理・手順の工程フロー(縦積みボックス＋矢印)
 * 感知器や受信機の「刺激→内部反応→結果」という一方向の流れを示す問題に使う。
 * ============================================================ */
export function FlowChain({
  steps, title, note, warn,
}: { steps: string[]; title?: string; note?: string; warn?: string }) {
  const boxW = 258, gapY = 22, lineH = 13, maxChars = 17;
  const wrapped = steps.map(st => wrapCJK(st, maxChars));
  const boxHeights = wrapped.map(lines => Math.max(26, lines.length * lineH + 12));
  const n = steps.length;
  const pal = [C.blue, C.purple, C.orange, C.green];

  let y = 10;
  const pos: { y: number; h: number }[] = [];
  boxHeights.forEach(h => { pos.push({ y, h }); y += h + gapY; });
  const bodyBottom = y - gapY + 4;

  const noteLines = note ? wrapCJK(note, 26) : [];
  const warnLines = warn ? wrapCJK(warn, 26) : [];
  const footH = (noteLines.length ? noteLines.length * 13 + 10 : 0) + (warnLines.length ? warnLines.length * 12 + 10 : 0) + 6;
  const H = bodyBottom + footH;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {steps.map((_, i) => {
          const { y: by, h } = pos[i];
          const isLast = i === n - 1;
          const col = isLast ? C.red : pal[i % pal.length];
          return (
            <G key={i}>
              <Rect x={21} y={by} width={boxW} height={h} fill={isLast ? '#FDECEA' : '#FFFFFF'} stroke={col} strokeWidth={2} rx={8} />
              {wrapped[i].map((ln, li) => (
                <SvgText
                  key={li}
                  x={150}
                  y={by + 15 + li * lineH + (h - (wrapped[i].length * lineH)) / 2 - 3}
                  fontSize={9.5}
                  fill={col}
                  fontWeight="bold"
                  textAnchor="middle"
                >{ln}</SvgText>
              ))}
              {i < n - 1 && <Arrow x1={150} y1={by + h} x2={150} y2={pos[i + 1].y} color={C.gray} w={2} />}
            </G>
          );
        })}
        {noteLines.map((ln, i) => (
          <SvgText key={`n${i}`} x={150} y={bodyBottom + 15 + i * 13} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">{i === 0 ? `⇒ ${ln}` : ln}</SvgText>
        ))}
        {warnLines.map((ln, i) => (
          <SvgText
            key={`w${i}`}
            x={150}
            y={bodyBottom + (noteLines.length ? noteLines.length * 13 + 14 : 10) + i * 12}
            fontSize={9}
            fill={C.orange}
            fontWeight="bold"
            textAnchor="middle"
          >{i === 0 ? `⚠ ${ln}` : ln}</SvgText>
        ))}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * HeightZoneChart — 取付面の高さによる設置可能感知器の絞り込み図
 * 高さが上がるほど設置できる感知器の種類が減り、最後は炎感知器だけが残ることを
 * 建物の断面を帯状に積み上げて視覚化する。
 * ============================================================ */
export function HeightZoneChart({ title }: { title?: string }) {
  const bands: { range: string; items: string; color: string }[] = [
    { range: '20m以上', items: '炎感知器のみ', color: C.red },
    { range: '15m以上20m未満', items: '煙(1種)、炎感知器', color: C.orange },
    { range: '8m以上15m未満', items: '差動式分布型、煙(1種・2種)、炎感知器', color: '#C98A00' },
    { range: '4m以上8m未満', items: '差動式・補償式スポット(1種・2種)、定温式(特種・1種)、分布型、煙(1種・2種)、炎', color: C.green },
    { range: '4m未満', items: 'ほぼすべての熱・煙感知器(定温式2種、煙3種を含む)', color: C.blue },
  ];
  const maxChars = 20;
  const wrapped = bands.map(b => wrapCJK(b.items, maxChars));
  const rowH = wrapped.map(lines => Math.max(30, lines.length * 11 + 20));
  let y = 36;
  const rowY: number[] = [];
  rowH.forEach(h => { rowY.push(y); y += h + 3; });
  const bottom = y - 3;
  const H = bottom + 14;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">高くなるほど使える感知器が絞られる</SvgText>
        <Arrow x1={14} y1={bottom} x2={14} y2={30} color={C.dark} w={1.6} />
        <SvgText x={14} y={26} fontSize={8} fill={C.dark} textAnchor="middle">高</SvgText>
        {bands.map((b, i) => {
          const by = rowY[i];
          const h = rowH[i];
          return (
            <G key={i}>
              <Rect x={24} y={by} width={262} height={h} fill={b.color} opacity={0.14} stroke={b.color} strokeWidth={1.6} rx={5} />
              <Rect x={24} y={by} width={70} height={h} fill={b.color} opacity={0.85} rx={5} />
              <SvgText x={59} y={by + h / 2 + 3} fontSize={8} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{b.range}</SvgText>
              {wrapped[i].map((ln, li) => (
                <SvgText key={li} x={160} y={by + 14 + li * 11} fontSize={8} fill={C.dark} textAnchor="middle">{ln}</SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * AreaCompareBlocks — 警戒面積(1個が有効に警戒できる床面積)の比較図
 * 構造(耐火／その他)や種別(1種／2種等)によって数値が変わることを、
 * 面積に比例させた正方形の大小で直感的に見せる。
 * ============================================================ */
export function AreaCompareBlocks({
  title, groups, unit = '㎡', note, warn,
}: {
  title?: string;
  groups: { label: string; items: { k: string; v: number; color?: string }[] }[];
  unit?: string;
  note?: string;
  warn?: string;
}) {
  const palette = [C.blue, C.green, C.orange, C.purple, C.red];
  const flat: { groupIdx: number; k: string; v: number; color: string }[] = [];
  groups.forEach((g, gi) => g.items.forEach(it => flat.push({ groupIdx: gi, k: it.k, v: it.v, color: it.color ?? palette[gi % palette.length] })));
  const n = Math.max(1, flat.length);
  const colW = 272 / n;
  const maxV = Math.max(1, ...flat.map(f => f.v));
  const maxSide = 56;
  const baseline = 128;

  const noteLines = note ? wrapCJK(note, 26) : [];
  const warnLines = warn ? wrapCJK(warn, 26) : [];
  const footH = (noteLines.length ? noteLines.length * 13 + 10 : 0) + (warnLines.length ? warnLines.length * 12 + 10 : 0) + 6;
  const H = baseline + 34 + footH;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {groups.map((g, gi) => {
          const idxs = flat.reduce<number[]>((acc, f, i) => (f.groupIdx === gi ? [...acc, i] : acc), []);
          const xStart = 14 + Math.min(...idxs) * colW;
          const xEnd = 14 + (Math.max(...idxs) + 1) * colW;
          return (
            <G key={gi}>
              <Line x1={xStart + 4} y1={26} x2={xEnd - 4} y2={26} stroke={C.light} strokeWidth={1.4} />
              <SvgText x={(xStart + xEnd) / 2} y={18} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{g.label}</SvgText>
            </G>
          );
        })}
        <Line x1={14} y1={baseline} x2={286} y2={baseline} stroke={C.dark} strokeWidth={1.4} />
        {flat.map((f, i) => {
          const side = Math.max(14, Math.sqrt(f.v / maxV) * maxSide);
          const cx = 14 + i * colW + colW / 2;
          return (
            <G key={i}>
              <SvgText x={cx} y={38} fontSize={9} fill={f.color} fontWeight="bold" textAnchor="middle">{f.k}</SvgText>
              <Rect x={cx - side / 2} y={baseline - side} width={side} height={side} fill={f.color} opacity={0.72} stroke={f.color} strokeWidth={1.8} rx={3} />
              <SvgText x={cx} y={baseline + 16} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{f.v}{unit}</SvgText>
            </G>
          );
        })}
        {noteLines.map((ln, i) => (
          <SvgText key={`n${i}`} x={150} y={baseline + 34 + i * 13} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">{i === 0 ? `⇒ ${ln}` : ln}</SvgText>
        ))}
        {warnLines.map((ln, i) => (
          <SvgText
            key={`w${i}`}
            x={150}
            y={baseline + 34 + (noteLines.length ? noteLines.length * 13 + 14 : 10) + i * 12}
            fontSize={9}
            fill={C.orange}
            fontWeight="bold"
            textAnchor="middle"
          >{i === 0 ? `⚠ ${ln}` : ln}</SvgText>
        ))}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
});
