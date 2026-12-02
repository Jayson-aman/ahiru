import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/** マンション管理士・民法その他法令 特有のSVG図解部品 */

const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.7, title }:
  { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 440, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
    </View>
  );
}

/** 矢印付き直線(破線・両方向対応) */
function PArrow({
  x1, y1, x2, y2, color = C.dark, w = 2, dashed = false,
}: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; dashed?: boolean }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = 8;
  const p1 = `${x2},${y2}`;
  const p2 = `${x2 - L * Math.cos(ang - 0.42)},${y2 - L * Math.sin(ang - 0.42)}`;
  const p3 = `${x2 - L * Math.cos(ang + 0.42)},${y2 - L * Math.sin(ang + 0.42)}`;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeDasharray={dashed ? '5 4' : undefined} />
      <Polygon points={`${p1} ${p2} ${p3}`} fill={color} />
    </G>
  );
}

/**
 * 当事者関係図（2〜4者の法律関係を矢印で結ぶ汎用コンポーネント）
 * 無権代理・連帯債務・転貸借・第三者のためにする契約・債権者代位権など、
 * 複数の当事者の関係性そのものが問われる場面で使う。
 */
export function PartyRelation({
  nodes,
  edges,
  note,
  title,
}: {
  nodes: { id: string; label: string; sub?: string; color?: string }[];
  edges: { from: string; to: string; label?: string; color?: string; dashed?: boolean; two?: boolean }[];
  note?: string;
  title?: string;
}) {
  const n = nodes.length;
  const W = 300;
  const positions: Record<string, { x: number; y: number }> = {};
  let H = 170;
  if (n <= 2) {
    H = 140;
    nodes.forEach((nd, i) => { positions[nd.id] = { x: i === 0 ? 58 : 242, y: 70 }; });
  } else if (n === 3) {
    H = 190;
    positions[nodes[0].id] = { x: 150, y: 34 };
    positions[nodes[1].id] = { x: 54, y: 142 };
    positions[nodes[2].id] = { x: 246, y: 142 };
  } else {
    H = 216;
    const cx = 150, cy = 100, r = 74;
    nodes.forEach((nd, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      positions[nd.id] = { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    });
  }
  const boxW = 82, boxH = 40;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {edges.map((e, i) => {
          const a = positions[e.from], b = positions[e.to];
          if (!a || !b) return null;
          const dx = b.x - a.x, dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len, uy = dy / len;
          const pad = 38;
          const sx = a.x + ux * pad, sy = a.y + uy * pad;
          const ex = b.x - ux * pad, ey = b.y - uy * pad;
          const col = e.color ?? C.dark;
          const mx = (sx + ex) / 2, my = (sy + ey) / 2;
          return (
            <G key={i}>
              <PArrow x1={sx} y1={sy} x2={ex} y2={ey} color={col} dashed={e.dashed} />
              {e.two ? <PArrow x1={ex} y1={ey} x2={sx} y2={sy} color={col} dashed={e.dashed} /> : null}
              {e.label ? (
                <G>
                  <Rect x={mx - 36} y={my - 9} width={72} height={14} fill="#FFFFFF" opacity={0.92} rx={3} />
                  <SvgText x={mx} y={my + 2} fontSize={8.5} fill={col} textAnchor="middle" fontWeight="bold">{e.label}</SvgText>
                </G>
              ) : null}
            </G>
          );
        })}
        {nodes.map(nd => {
          const p = positions[nd.id];
          const col = nd.color ?? C.blue;
          return (
            <G key={nd.id}>
              <Rect x={p.x - boxW / 2} y={p.y - boxH / 2} width={boxW} height={boxH} fill="#FFFFFF" stroke={col} strokeWidth={2} rx={6} />
              <SvgText x={p.x} y={p.y - (nd.sub ? 2 : -4)} fontSize={10.5} fill={col} fontWeight="bold" textAnchor="middle">{nd.label}</SvgText>
              {nd.sub ? <SvgText x={p.x} y={p.y + 12} fontSize={8} fill={C.gray} textAnchor="middle">{nd.sub}</SvgText> : null}
            </G>
          );
        })}
        {note ? <SvgText x={W / 2} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/** 期間（年数・月数等）の長さを横棒で比較する汎用コンポーネント（時効期間・権利行使期間など） */
export function PeriodBars({
  items,
  unit = '年',
  maxValue,
  note,
  title,
}: {
  items: { label: string; value: number; sub?: string; color?: string }[];
  unit?: string;
  maxValue?: number;
  note?: string;
  title?: string;
}) {
  const max = maxValue ?? Math.max(...items.map(it => it.value)) * 1.12;
  const x0 = 108, x1 = 284;
  const rowH = 30;
  const H = 20 + items.length * rowH + (note ? 24 : 10);
  const pal = [C.blue, C.red, C.green, C.orange, C.purple, C.gray];
  const px = (v: number) => x0 + (v / max) * (x1 - x0);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={14} x2={x0} y2={14 + items.length * rowH} stroke={C.light} strokeWidth={1} />
        {items.map((it, i) => {
          const y = 16 + i * rowH;
          const col = it.color ?? pal[i % pal.length];
          const w = px(it.value) - x0;
          return (
            <G key={it.label}>
              <SvgText x={x0 - 6} y={y + 15} fontSize={9.5} fill={C.dark} textAnchor="end" fontWeight="bold">{it.label}</SvgText>
              <Rect x={x0} y={y} width={x1 - x0} height={20} fill="#F5F7FA" rx={4} />
              <Rect x={x0} y={y} width={Math.max(w, 2)} height={20} fill={col} opacity={0.85} rx={4} />
              <SvgText x={x0 + Math.max(w, 2) + 6} y={y + 14} fontSize={10} fill={col} fontWeight="bold">
                {it.value}{unit}{it.sub ? `（${it.sub}）` : ''}
              </SvgText>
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
  wrap: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginTop: 10, marginBottom: 4 },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1A2A44', marginBottom: 8, textAlign: 'center' },
});
