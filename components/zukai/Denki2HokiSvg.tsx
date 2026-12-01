import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, Polygon, G, Circle } from 'react-native-svg';

/**
 * 第二種電気工事士「法令・配線図」のSVG図解部品。
 * 複線図(電源→ジョイントボックス→スイッチ/電灯/コンセント)の結線構造と、
 * 各区間の電線本数を視覚化する。実際の試験では配線図が与えられるため、
 * 文字だけの説明よりも結線の形を見せることを優先する。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

function ArrowLine({ x1, y1, x2, y2, color = C.gray, w = 1.8 }:
  { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  return <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} />;
}

/** 線の中央に電線本数のバッジを表示する */
function WireBadge({ x, y, wires, color = C.red }: { x: number; y: number; wires: number; color?: string }) {
  return (
    <G>
      <Circle cx={x} cy={y} r={11} fill="#FFFFFF" stroke={color} strokeWidth={1.8} />
      <SvgText x={x} y={y + 4} fontSize={11} fill={color} fontWeight="bold" textAnchor="middle">{wires}</SvgText>
    </G>
  );
}

function NodeBox({ x, y, w, h, label, color = C.blue }:
  { x: number; y: number; w: number; h: number; label: string; color?: string }) {
  return (
    <G>
      <Rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={color} strokeWidth={2} rx={6} />
      <SvgText x={x + w / 2} y={y + h / 2 + 4} fontSize={11} fill={color} fontWeight="bold" textAnchor="middle">{label}</SvgText>
    </G>
  );
}

/**
 * 直列つなぎの複線図: 電源 → ノード1 → ノード2 → ... を一直線に描き、
 * 各区間の電線本数をバッジで示す。
 * nodes: 各箱のラベル(先頭が電源)。wires: nodes.length-1 個、各区間の本数。
 */
export function WiringPath({
  nodes, wires, title, note,
}: { nodes: string[]; wires: number[]; title?: string; note?: string }) {
  const n = nodes.length;
  const W = 340, boxW = Math.min(78, (W - 20 - (n - 1) * 30) / n);
  const gap = (W - 20 - n * boxW) / Math.max(1, n - 1);
  const H = 90;
  const colors = [C.blue, C.orange, C.green, C.purple, C.dark];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {nodes.map((label, i) => {
          const x = 10 + i * (boxW + gap);
          const col = colors[i % colors.length];
          return (
            <G key={i}>
              <NodeBox x={x} y={23} w={boxW} h={40} label={label} color={col} />
              {i < n - 1 && (
                <G>
                  <ArrowLine x1={x + boxW} y1={43} x2={x + boxW + gap} y2={43} />
                  <WireBadge x={x + boxW + gap / 2} y={43} wires={wires[i] ?? 0} />
                </G>
              )}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/**
 * 分岐つなぎの複線図: 中心ノード(ジョイントボックス等)から複数の行先へ
 * 線が伸び、各区間の電線本数をバッジで示す。
 */
export function WiringBranch({
  center, branches, title, note,
}: { center: string; branches: { label: string; wires: number }[]; title?: string; note?: string }) {
  const W = 340, H = 36 + branches.length * 46;
  const cx = 60, cy = H / 2;
  const colors = [C.blue, C.orange, C.green, C.purple, C.dark];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <NodeBox x={10} y={cy - 20} w={92} h={40} label={center} color={C.dark} />
        {branches.map((b, i) => {
          const ty = 26 + i * 46 + 18;
          const col = colors[i % colors.length];
          return (
            <G key={i}>
              <ArrowLine x1={102} y1={cy} x2={230} y2={ty} />
              <WireBadge x={166} y={(cy + ty) / 2} wires={b.wires} />
              <NodeBox x={238} y={ty - 18} w={92} h={36} label={b.label} color={col} />
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 3路・4路スイッチ回路の結線構造(電源～3路①～4路～3路②～電灯) */
export function ThreeWayCircuit({
  hasFourWay = false, title, note,
}: { hasFourWay?: boolean; title?: string; note?: string }) {
  const nodes = hasFourWay
    ? ['電源', '3路①', '4路', '3路②', '電灯']
    : ['電源', '3路①', '3路②', '電灯'];
  const wires = hasFourWay ? [2, 3, 3, 2] : [2, 3, 2];
  return <WiringPath nodes={nodes} wires={wires} title={title} note={note} />;
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 10.5, color: C.orange, marginTop: 6, textAlign: 'center', fontWeight: '600' },
});
