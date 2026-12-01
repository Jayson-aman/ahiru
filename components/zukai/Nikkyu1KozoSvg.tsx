import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { C } from './KozoSvg';

/**
 * 二級建築士「構造」追加分のSVG図解部品。
 * KozoSvg.tsx（梁・トラス）、Ikkyu1KozoSvg.tsx（トラス・座屈）、GasSvg.tsx（比較表・フロー）
 * だけでは表現できない構造特有の図解パターン（断面性能・応力度分布・層せん断力・
 * 偏心率・基礎形式・接地圧・RC柱断面）を、汎用的なパラメータ付きコンポーネントとして追加する。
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

function Arrow({ x1, y1, x2, y2, color = C.red, w = 2.2 }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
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
   断面形状と寸法（長方形・正方形・円形）
   ══════════════════════════════════════════ */
export function SectionShape({
  shape = 'rect', b = 'b', h = 'h', d, axisLabel = '強軸', title = '断面の形状と寸法', note,
}: { shape?: 'rect' | 'square' | 'circle'; b?: string; h?: string; d?: string; axisLabel?: string; title?: string; note?: string }) {
  const cx = 150, cy = 86;
  const bw = shape === 'square' ? 90 : 76, hh = 118;
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 172" {...box}>
        {shape === 'circle' ? (
          <Circle cx={cx} cy={cy} r={58} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.4} />
        ) : (
          <Rect x={cx - bw / 2} y={cy - hh / 2} width={bw} height={hh} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.4} />
        )}
        {/* 図心を通る軸 */}
        <Line x1={cx} y1={cy - hh / 2 - 14} x2={cx} y2={cy + hh / 2 + 14} stroke={C.red} strokeWidth={1.6} strokeDasharray="5 3" />
        <SvgText x={cx + 8} y={cy - hh / 2 - 6} fontSize={10.5} fill={C.red} fontWeight="bold">{axisLabel}</SvgText>
        <Circle cx={cx} cy={cy} r={2.6} fill={C.dark} />
        {shape === 'circle' ? (
          <>
            <Line x1={cx - 58} y1={cy + 76} x2={cx + 58} y2={cy + 76} stroke={C.gray} strokeWidth={1.2} />
            <Line x1={cx - 58} y1={cy + 71} x2={cx - 58} y2={cy + 81} stroke={C.gray} strokeWidth={1.2} />
            <Line x1={cx + 58} y1={cy + 71} x2={cx + 58} y2={cy + 81} stroke={C.gray} strokeWidth={1.2} />
            <SvgText x={cx} y={cy + 94} fontSize={12} fill={C.gray} fontWeight="bold" textAnchor="middle">直径 {d ?? 'd'}</SvgText>
          </>
        ) : (
          <>
            <Line x1={cx - bw / 2} y1={cy + hh / 2 + 10} x2={cx + bw / 2} y2={cy + hh / 2 + 10} stroke={C.gray} strokeWidth={1.2} />
            <Line x1={cx - bw / 2} y1={cy + hh / 2 + 5} x2={cx - bw / 2} y2={cy + hh / 2 + 15} stroke={C.gray} strokeWidth={1.2} />
            <Line x1={cx + bw / 2} y1={cy + hh / 2 + 5} x2={cx + bw / 2} y2={cy + hh / 2 + 15} stroke={C.gray} strokeWidth={1.2} />
            <SvgText x={cx} y={cy + hh / 2 + 28} fontSize={12} fill={C.gray} fontWeight="bold" textAnchor="middle">幅 {b}</SvgText>
            <Line x1={cx + bw / 2 + 10} y1={cy - hh / 2} x2={cx + bw / 2 + 10} y2={cy + hh / 2} stroke={C.gray} strokeWidth={1.2} />
            <Line x1={cx + bw / 2 + 5} y1={cy - hh / 2} x2={cx + bw / 2 + 15} y2={cy - hh / 2} stroke={C.gray} strokeWidth={1.2} />
            <Line x1={cx + bw / 2 + 5} y1={cy + hh / 2} x2={cx + bw / 2 + 15} y2={cy + hh / 2} stroke={C.gray} strokeWidth={1.2} />
            <SvgText x={cx + bw / 2 + 24} y={cy + 4} fontSize={12} fill={C.gray} fontWeight="bold">せい {h}</SvgText>
          </>
        )}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   断面の寸法変更・向きの比較（左右2つ）
   ══════════════════════════════════════════ */
export function SectionCompare({
  left, right, title = '断面の比較', note,
}: { left: { b: number; h: number; label: string }; right: { b: number; h: number; label: string }; title?: string; note?: string }) {
  const scale = 0.5;
  const draw = (cx: number, item: { b: number; h: number; label: string }) => {
    const bw = item.b * scale, hh = item.h * scale;
    return (
      <G>
        <Rect x={cx - bw / 2} y={104 - hh} width={bw} height={hh} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <Line x1={cx} y1={104 - hh - 10} x2={cx} y2={116} stroke={C.red} strokeWidth={1.4} strokeDasharray="4 3" />
        <SvgText x={cx} y={132} fontSize={10.5} fill={C.dark} fontWeight="bold" textAnchor="middle">b＝{item.b}</SvgText>
        <SvgText x={cx} y={146} fontSize={10.5} fill={C.dark} fontWeight="bold" textAnchor="middle">h＝{item.h}</SvgText>
        <SvgText x={cx} y={20} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{item.label}</SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 300 158" {...box}>
        {draw(80, left)}
        {draw(220, right)}
        <Arrow x1={130} y1={70} x2={170} y2={70} color={C.gray} w={2} />
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   断面内の応力度分布（曲げ・せん断・軸方向）
   ══════════════════════════════════════════ */
export function StressProfile({
  kind = 'bending', title = '断面内の応力度分布', note,
}: { kind?: 'bending' | 'shear' | 'axial'; title?: string; note?: string }) {
  const x0 = 60, x1 = 110, yTop = 20, yBot = 140, yMid = (yTop + yBot) / 2;
  const curveX = 160;
  let path = '';
  if (kind === 'bending') {
    path = `M ${curveX - 45} ${yTop} L ${curveX} ${yMid} L ${curveX + 45} ${yBot}`;
  } else if (kind === 'shear') {
    path = `M ${curveX} ${yTop} Q ${curveX + 46} ${yMid} ${curveX} ${yBot}`;
  } else {
    path = `M ${curveX - 30} ${yTop} L ${curveX + 30} ${yTop} L ${curveX + 30} ${yBot} L ${curveX - 30} ${yBot} Z`;
  }
  return (
    <Wrap ratio={1.85} title={title} note={note}>
      <Svg viewBox="0 0 300 160" {...box}>
        {/* 断面（長方形） */}
        <Rect x={x0} y={yTop} width={x1 - x0} height={yBot - yTop} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        <Line x1={x0} y1={yMid} x2={x1} y2={yMid} stroke={C.red} strokeWidth={1.4} strokeDasharray="4 3" />
        <SvgText x={x0 - 6} y={yMid + 4} fontSize={9.5} fill={C.red} textAnchor="end">中立軸</SvgText>
        {/* 基準線 */}
        <Line x1={curveX} y1={yTop} x2={curveX} y2={yBot} stroke={C.gray} strokeWidth={1.2} />
        {/* 応力度分布 */}
        <Path
          d={path}
          fill={kind === 'axial' ? (kind === 'axial' ? '#E8F5E9' : 'none') : 'none'}
          stroke={kind === 'bending' ? C.purple : kind === 'shear' ? C.orange : C.green}
          strokeWidth={2.6}
        />
        <SvgText x={x0 - 6} y={yTop + 6} fontSize={9} fill={C.gray} textAnchor="end">上縁</SvgText>
        <SvgText x={x0 - 6} y={yBot + 2} fontSize={9} fill={C.gray} textAnchor="end">下縁</SvgText>
        {kind === 'bending' && (
          <>
            <SvgText x={curveX - 46} y={yTop - 6} fontSize={10} fill={C.purple} fontWeight="bold">圧縮（最大）</SvgText>
            <SvgText x={curveX + 46} y={yBot + 16} fontSize={10} fill={C.purple} fontWeight="bold" textAnchor="end">引張（最大）</SvgText>
            <SvgText x={curveX + 6} y={yMid - 4} fontSize={9.5} fill={C.red}>0</SvgText>
          </>
        )}
        {kind === 'shear' && (
          <>
            <SvgText x={curveX + 50} y={yMid + 4} fontSize={10} fill={C.orange} fontWeight="bold">最大（中立軸）</SvgText>
            <SvgText x={curveX + 6} y={yTop + 10} fontSize={9.5} fill={C.orange}>0</SvgText>
            <SvgText x={curveX + 6} y={yBot - 4} fontSize={9.5} fill={C.orange}>0</SvgText>
          </>
        )}
        {kind === 'axial' && (
          <SvgText x={curveX} y={yTop - 6} fontSize={10} fill={C.green} fontWeight="bold" textAnchor="middle">断面内で一様</SvgText>
        )}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   各階の地震層せん断力（建物の階ごとの矢印）
   ══════════════════════════════════════════ */
export function StoryShearDiagram({
  floors, title = '各階の地震層せん断力', note,
}: { floors: { label: string; ci: string; value: string }[]; title?: string; note?: string }) {
  const n = floors.length;
  const floorH = 46, x0 = 70, x1 = 190, baseY = 30 + n * floorH;
  const maxLen = 80;
  return (
    <Wrap ratio={1.5} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${baseY + 26}`} {...box}>
        {floors.map((f, i) => {
          const yTop = 30 + i * floorH;
          const yBot = yTop + floorH;
          const len = maxLen * (1 - i * (0.22 / Math.max(1, n - 1 || 1)));
          return (
            <G key={i}>
              <Rect x={x0} y={yTop} width={x1 - x0} height={floorH - 6} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} />
              <SvgText x={x0 - 8} y={yTop + (floorH - 6) / 2 + 4} fontSize={10.5} fill={C.dark} fontWeight="bold" textAnchor="end">{f.label}</SvgText>
              <Arrow x1={x1 + 6} y1={yTop + (floorH - 6) / 2} x2={x1 + 6 + len} y2={yTop + (floorH - 6) / 2} color={C.red} w={2.6} />
              <SvgText x={x1 + 12 + len} y={yTop + (floorH - 6) / 2 - 6} fontSize={10} fill={C.red} fontWeight="bold">Ci＝{f.ci}</SvgText>
              <SvgText x={x1 + 12 + len} y={yTop + (floorH - 6) / 2 + 12} fontSize={10.5} fill={C.blue} fontWeight="bold">Q＝{f.value}</SvgText>
            </G>
          );
        })}
        <Line x1={x0 - 20} y1={baseY - 6} x2={x1 + 10} y2={baseY - 6} stroke={C.dark} strokeWidth={3} />
        {[...Array(6)].map((_, i) => (
          <Line key={i} x1={x0 - 14 + i * 24} y1={baseY - 6} x2={x0 - 20 + i * 24} y2={baseY + 2} stroke={C.dark} strokeWidth={1.4} />
        ))}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   偏心率（重心と剛心のずれ）平面図
   ══════════════════════════════════════════ */
export function EccentricityPlan({
  e = '0.6m', re = '6.0m', title = '偏心率（重心と剛心のずれ）', note,
}: { e?: string; re?: string; title?: string; note?: string }) {
  const cx = 150, cy = 90;
  const gx = cx - 30;
  return (
    <Wrap ratio={1.85} title={title} note={note}>
      <Svg viewBox="0 0 300 162" {...box}>
        <Rect x={40} y={30} width={220} height={120} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} />
        <Circle cx={cx} cy={cy} r={54} fill="none" stroke={C.green} strokeWidth={1.6} strokeDasharray="5 4" />
        <SvgText x={cx + 40} y={cy - 48} fontSize={10} fill={C.green} fontWeight="bold">弾力半径 re＝{re}</SvgText>
        <Circle cx={gx} cy={cy} r={5} fill={C.blue} />
        <SvgText x={gx} y={cy - 14} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">重心G</SvgText>
        <Circle cx={cx} cy={cy} r={5} fill={C.red} />
        <SvgText x={cx} y={cy - 14} fontSize={11} fill={C.red} fontWeight="bold" textAnchor="middle">剛心S</SvgText>
        <Line x1={gx} y1={cy} x2={cx} y2={cy} stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={(gx + cx) / 2} y={cy + 18} fontSize={11} fill={C.orange} fontWeight="bold" textAnchor="middle">偏心距離 e＝{e}</SvgText>
        <SvgText x={150} y={20} fontSize={10.5} fill={C.dark} textAnchor="middle" fontWeight="bold">偏心率＝e÷re</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   基礎の分類（地盤断面に各形式を並べる）
   ══════════════════════════════════════════ */
type FoundationKind = 'independent' | 'strip' | 'mat' | 'pile-support' | 'pile-friction';
const FOUNDATION_LABEL: Record<FoundationKind, string> = {
  independent: '独立基礎', strip: '布基礎', mat: 'べた基礎',
  'pile-support': '支持杭', 'pile-friction': '摩擦杭',
};
function FoundationGlyph({ x, kind, groundY }: { x: number; kind: FoundationKind; groundY: number }) {
  if (kind === 'independent') {
    return (
      <G>
        <Rect x={x - 6} y={groundY - 40} width={12} height={40} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
        <Rect x={x - 20} y={groundY} width={40} height={14} fill={C.blue} stroke={C.dark} strokeWidth={1.4} />
      </G>
    );
  }
  if (kind === 'strip') {
    return (
      <G>
        <Rect x={x - 5} y={groundY - 40} width={10} height={40} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
        <Rect x={x - 26} y={groundY} width={52} height={11} fill={C.blue} stroke={C.dark} strokeWidth={1.4} />
      </G>
    );
  }
  if (kind === 'mat') {
    return (
      <G>
        <Rect x={x - 6} y={groundY - 40} width={12} height={40} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
        <Rect x={x - 36} y={groundY} width={72} height={10} fill={C.blue} stroke={C.dark} strokeWidth={1.4} />
      </G>
    );
  }
  // pile types
  const toSupport = kind === 'pile-support';
  return (
    <G>
      <Rect x={x - 16} y={groundY - 36} width={32} height={10} fill={C.blue} stroke={C.dark} strokeWidth={1.4} />
      <Line x1={x - 4} y1={groundY - 26} x2={x - 4} y2={groundY + 54} stroke={C.gray} strokeWidth={5} />
      <Line x1={x + 4} y1={groundY - 26} x2={x + 4} y2={groundY + 54} stroke={C.gray} strokeWidth={5} />
      {toSupport ? (
        <>
          <Rect x={x - 26} y={groundY + 54} width={52} height={8} fill={C.orange} />
          <SvgText x={x} y={groundY + 72} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">支持層</SvgText>
        </>
      ) : (
        <SvgText x={x} y={groundY + 66} fontSize={8.5} fill={C.gray} textAnchor="middle">周面摩擦で支持</SvgText>
      )}
    </G>
  );
}
export function FoundationTypes({
  keys = ['independent', 'strip', 'mat'], title = '基礎の分類', note,
}: { keys?: FoundationKind[]; title?: string; note?: string }) {
  const n = keys.length;
  const w = 300 / n;
  const groundY = 58;
  return (
    <Wrap ratio={300 / 150} title={title} note={note}>
      <Svg viewBox="0 0 300 150" {...box}>
        <Rect x={0} y={groundY} width={300} height={92} fill="#F3EFE7" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.6} />
        {keys.map((k, i) => (
          <G key={k}>
            <FoundationGlyph x={w * i + w / 2} kind={k} groundY={groundY} />
            <SvgText x={w * i + w / 2} y={groundY - 8} fontSize={10.5} fill={C.dark} fontWeight="bold" textAnchor="middle">
              {FOUNDATION_LABEL[k]}
            </SvgText>
          </G>
        ))}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   接地圧（建物重量÷基礎底面積）
   ══════════════════════════════════════════ */
export function ContactPressure({
  weight = 'N＝1200kN', area = 'A＝80m²', result = '15kN/m²', title = '接地圧の計算', note,
}: { weight?: string; area?: string; result?: string; title?: string; note?: string }) {
  const x0 = 70, x1 = 230, topY = 60, botY = 92;
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 154" {...box}>
        <Rect x={x0} y={20} width={x1 - x0} height={40} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
        <SvgText x={(x0 + x1) / 2} y={44} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{weight}</SvgText>
        <Arrow x1={(x0 + x1) / 2} y1={60} x2={(x0 + x1) / 2} y2={topY + 14} color={C.red} w={3} />
        <Rect x={x0} y={botY} width={x1 - x0} height={10} fill={C.gray} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={(x0 + x1) / 2} y={botY - 6} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">底面積 {area}</SvgText>
        {[0, 1, 2, 3, 4].map(i => {
          const x = x0 + ((x1 - x0) * i) / 4;
          return <Arrow key={i} x1={x} y1={botY + 32} x2={x} y2={botY + 12} color={C.orange} w={2} />;
        })}
        <SvgText x={(x0 + x1) / 2} y={botY + 48} fontSize={12} fill={C.orange} fontWeight="bold" textAnchor="middle">
          接地圧 ＝ {result}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   RC柱断面（主筋・帯筋・かぶり厚さ）
   ══════════════════════════════════════════ */
export function RCColumnSection({
  size = '500×500', bars = 8, cover, tieLabel, title = 'RC柱の断面', note,
}: { size?: string; bars?: number; cover?: string; tieLabel?: string; title?: string; note?: string }) {
  const cx = 150, cy = 86, half = 70;
  const barR = 5.5;
  const barPositions: { x: number; y: number }[] = [];
  const perSide = Math.max(2, Math.ceil(bars / 4));
  const inset = half - 16;
  for (let i = 0; i < perSide; i++) {
    const t = perSide === 1 ? 0 : (i / (perSide - 1)) * 2 - 1;
    barPositions.push({ x: -inset * t, y: -inset });
    barPositions.push({ x: -inset * t, y: inset });
  }
  for (let i = 1; i < perSide - 1; i++) {
    const t = (i / (perSide - 1)) * 2 - 1;
    barPositions.push({ x: -inset, y: -inset * t });
    barPositions.push({ x: inset, y: -inset * t });
  }
  const used = barPositions.slice(0, bars);
  return (
    <Wrap ratio={1.75} title={title} note={note}>
      <Svg viewBox="0 0 300 172" {...box}>
        <Rect x={cx - half} y={cy - half} width={half * 2} height={half * 2} fill="#ECEFF1" stroke={C.dark} strokeWidth={2.4} />
        <Rect x={cx - inset - 8} y={cy - inset - 8} width={(inset + 8) * 2} height={(inset + 8) * 2} fill="none" stroke={C.green} strokeWidth={2} />
        {used.map((p, i) => (
          <Circle key={i} cx={cx + p.x} cy={cy + p.y} r={barR} fill={C.red} stroke={C.dark} strokeWidth={0.8} />
        ))}
        <SvgText x={cx} y={cy + half + 20} fontSize={11} fill={C.dark} fontWeight="bold" textAnchor="middle">断面 {size}</SvgText>
        <SvgText x={cx} y={cy - half - 10} fontSize={10.5} fill={C.red} fontWeight="bold" textAnchor="middle">主筋 {bars}本</SvgText>
        <SvgText x={cx + half + 6} y={cy - inset - 4} fontSize={10} fill={C.green} fontWeight="bold">{tieLabel ?? '帯筋'}</SvgText>
        {cover ? (
          <>
            <Line x1={cx - half} y1={cy - half + 24} x2={cx - inset - 8} y2={cy - half + 24} stroke={C.orange} strokeWidth={1.6} />
            <SvgText x={cx - half + 2} y={cy - half + 20} fontSize={9} fill={C.orange} fontWeight="bold">かぶり{cover}</SvgText>
          </>
        ) : null}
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
