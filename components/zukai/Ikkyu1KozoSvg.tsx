import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { C } from './KozoSvg';

/**
 * 一級建築士「建築構造」追加分のSVG図解部品。
 * KozoSvg.tsx の単純梁・片持ち梁だけではカバーできない
 * トラス接合部（斜材の軸力）と、柱の座屈（支持条件によるK値の違い）を描く。
 * 色・矢印・支点の描き方は KozoSvg.tsx の作法を踏襲する。
 */

const box = { width: '100%' as const, height: '100%' as const };

function Wrap({ children, ratio = 2.0, title, note }:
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

function DownArrow({ x, y1, y2, color = C.red, w = 2.6 }: { x: number; y1: number; y2: number; color?: string; w?: number }) {
  return (
    <G>
      <Line x1={x} y1={y1} x2={x} y2={y2 - 5} stroke={color} strokeWidth={w} />
      <Polygon points={`${x},${y2} ${x - 4},${y2 - 8} ${x + 4},${y2 - 8}`} fill={color} />
    </G>
  );
}

/* ══════════════════════════════════════════
   トラス接合部：斜材1本、または左右対称2本の軸力
   角度は水平からの角度（度）。symmetric=true で頂点に2本の斜材（三角形トラス頂点）を描く。
   ══════════════════════════════════════════ */
export function DiagonalTruss({
  angleDeg = 45, symmetric = false, loadLabel = 'P', forceLabel = 'N', title = 'トラス接合部の軸力', note,
}: { angleDeg?: number; symmetric?: boolean; loadLabel?: string; forceLabel?: string; title?: string; note?: string }) {
  const joint = { x: 190, y: 50 };
  const rad = (angleDeg * Math.PI) / 180;
  const len = 110;

  if (symmetric) {
    const dx = len * Math.cos(rad);
    const dy = len * Math.sin(rad);
    const left = { x: joint.x - dx, y: joint.y + dy };
    const right = { x: joint.x + dx, y: joint.y + dy };
    return (
      <Wrap ratio={1.9} title={title} note={note}>
        <Svg viewBox="0 0 380 170" {...box}>
          {/* 左右の斜材（圧縮材） */}
          <Line x1={joint.x} y1={joint.y} x2={left.x} y2={left.y} stroke={C.purple} strokeWidth={3.4} />
          <Line x1={joint.x} y1={joint.y} x2={right.x} y2={right.y} stroke={C.purple} strokeWidth={3.4} />
          {/* 支点（下端） */}
          <Circle cx={left.x} cy={left.y} r={4} fill={C.dark} />
          <Circle cx={right.x} cy={right.y} r={4} fill={C.dark} />
          <Line x1={left.x - 14} y1={left.y} x2={left.x + 14} y2={left.y} stroke={C.gray} strokeWidth={1.4} />
          <Line x1={right.x - 14} y1={right.y} x2={right.x + 14} y2={right.y} stroke={C.gray} strokeWidth={1.4} />
          {/* 頂点・荷重 */}
          <Circle cx={joint.x} cy={joint.y} r={4.5} fill={C.dark} />
          <DownArrow x={joint.x} y1={joint.y - 36} y2={joint.y - 4} color={C.red} w={3.2} />
          <SvgText x={joint.x} y={joint.y - 42} fontSize={14} fill={C.red} fontWeight="bold" textAnchor="middle">{loadLabel}</SvgText>
          {/* 角度表示 */}
          <SvgText x={(joint.x + left.x) / 2 - 8} y={(joint.y + left.y) / 2 + 6} fontSize={11} fill={C.purple} fontWeight="bold">{forceLabel}</SvgText>
          <SvgText x={(joint.x + right.x) / 2 + 4} y={(joint.y + right.y) / 2 + 6} fontSize={11} fill={C.purple} fontWeight="bold">{forceLabel}</SvgText>
          <SvgText x={left.x + 20} y={left.y - 6} fontSize={11} fill={C.gray}>{angleDeg}°</SvgText>
          <SvgText x={right.x - 20} y={right.y - 6} fontSize={11} fill={C.gray} textAnchor="end">{angleDeg}°</SvgText>
        </Svg>
      </Wrap>
    );
  }

  // 非対称：水平材＋1本の斜材
  const dx = len * Math.cos(rad);
  const dy = len * Math.sin(rad);
  const top = { x: joint.x, y: joint.y };
  const bottom = { x: joint.x - dx, y: joint.y + dy };
  const horiz = { x: joint.x + 130, y: joint.y };
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 380 170" {...box}>
        {/* 水平材 */}
        <Line x1={top.x} y1={top.y} x2={horiz.x} y2={horiz.y} stroke={C.blue} strokeWidth={3.4} />
        {/* 斜材 */}
        <Line x1={top.x} y1={top.y} x2={bottom.x} y2={bottom.y} stroke={C.purple} strokeWidth={3.4} />
        <Circle cx={bottom.x} cy={bottom.y} r={4} fill={C.dark} />
        <Line x1={bottom.x - 14} y1={bottom.y} x2={bottom.x + 14} y2={bottom.y} stroke={C.gray} strokeWidth={1.4} />
        <Circle cx={horiz.x} cy={horiz.y} r={4} fill={C.dark} />
        <Line x1={horiz.x - 10} y1={horiz.y + 10} x2={horiz.x + 10} y2={horiz.y - 10} stroke={C.gray} strokeWidth={1.2} />
        <Circle cx={top.x} cy={top.y} r={4.5} fill={C.dark} />
        <DownArrow x={top.x} y1={top.y - 34} y2={top.y - 4} color={C.red} w={3.2} />
        <SvgText x={top.x} y={top.y - 40} fontSize={14} fill={C.red} fontWeight="bold" textAnchor="middle">{loadLabel}</SvgText>
        <SvgText x={(top.x + bottom.x) / 2 - 20} y={(top.y + bottom.y) / 2} fontSize={12} fill={C.purple} fontWeight="bold">{forceLabel}（斜材）</SvgText>
        <SvgText x={(top.x + horiz.x) / 2} y={top.y + 16} fontSize={11} fill={C.blue} textAnchor="middle">水平材</SvgText>
        <SvgText x={bottom.x + 22} y={bottom.y - 6} fontSize={11} fill={C.gray}>{angleDeg}°</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   柱の支持条件と座屈長さ係数K・弾性座屈荷重の相対比較
   ══════════════════════════════════════════ */
type ColCond = { label: string; k: number; top: 'free' | 'pin' | 'fixed'; bottom: 'pin' | 'fixed' };

const COND_PRESETS: Record<string, ColCond> = {
  pinpin: { label: '両端ピン', k: 1.0, top: 'pin', bottom: 'pin' },
  fixedfree: { label: '一端固定・他端自由（片持ち柱）', k: 2.0, top: 'free', bottom: 'fixed' },
  fixedfixed: { label: '両端固定', k: 0.5, top: 'fixed', bottom: 'fixed' },
  fixedpin: { label: '一端固定・他端ピン', k: 0.7, top: 'pin', bottom: 'fixed' },
};

function ColumnGlyph({ x, cond, baseline }: { x: number; cond: ColCond; baseline: number }) {
  const yTop = baseline - 86, yBot = baseline;
  const endMark = (y: number, type: 'free' | 'pin' | 'fixed', isTop: boolean) => {
    if (type === 'fixed') {
      return <Line x1={x - 14} y1={y} x2={x + 14} y2={y} stroke={C.dark} strokeWidth={4} />;
    }
    if (type === 'pin') {
      const dy = isTop ? -10 : 10;
      return (
        <G>
          <Polygon points={`${x},${y} ${x - 8},${y + dy} ${x + 8},${y + dy}`} fill="#FFF" stroke={C.dark} strokeWidth={1.6} />
          <Line x1={x - 12} y1={y + dy} x2={x + 12} y2={y + dy} stroke={C.dark} strokeWidth={1.8} />
        </G>
      );
    }
    return null; // free: 何も描かない（自由端）
  };
  return (
    <G>
      <Line x1={x} y1={yTop} x2={x} y2={yBot} stroke={C.blue} strokeWidth={4} />
      {endMark(yTop, cond.top, true)}
      {endMark(yBot, cond.bottom, false)}
      {cond.top === 'free' && (
        <Polygon points={`${x},${yTop} ${x - 5},${yTop + 10} ${x + 5},${yTop + 10}`} fill={C.red} />
      )}
      <SvgText x={x} y={baseline + 20} fontSize={10.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{cond.label}</SvgText>
      <SvgText x={x} y={baseline + 34} fontSize={12} fill={C.purple} fontWeight="bold" textAnchor="middle">K＝{cond.k}</SvgText>
      <SvgText x={x} y={baseline + 48} fontSize={10.5} fill={C.gray} textAnchor="middle">
        Pcr比：{(1 / (cond.k * cond.k)).toFixed(2)}
      </SvgText>
    </G>
  );
}

export function ColumnBucklingTypes({
  keys = ['pinpin', 'fixedfree', 'fixedfixed', 'fixedpin'],
  title = '柱の支持条件と座屈長さ係数K（Pcr∝1/K²）',
  note,
}: { keys?: (keyof typeof COND_PRESETS)[]; title?: string; note?: string }) {
  const n = keys.length;
  const w = 380 / n;
  return (
    <Wrap ratio={380 / 190} title={title} note={note}>
      <Svg viewBox="0 0 380 190" {...box}>
        {keys.map((k, i) => (
          <ColumnGlyph key={k} x={w * i + w / 2} cond={COND_PRESETS[k]} baseline={120} />
        ))}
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
