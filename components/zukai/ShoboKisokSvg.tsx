import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 消防設備士甲種「基礎的知識（機械）」専用のSVG図解部品。
 * 力学の基礎・材料力学・流体力学・機械材料のうち、
 * 既存のZukaiSvg/KozoSvg/GasSvgでは表現できない図解パターンをここに集約する。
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
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/* ══════════════════════════════════════════
   てこ（支点まわりのモーメントのつり合い）
   ══════════════════════════════════════════ */
export function LeverBalance({
  leftLoads, rightLoads, title = 'てこのモーメントつり合い', note,
}: {
  leftLoads: { dist: number; label: string }[];
  rightLoads: { dist: number; label: string }[];
  title?: string; note?: string;
}) {
  const cx = 150, yBeam = 70;
  const maxDist = Math.max(1, ...leftLoads.map(l => l.dist), ...rightLoads.map(l => l.dist));
  const scale = 118 / maxDist;
  const px = (side: 1 | -1, dist: number) => cx + side * dist * scale;
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Line x1={16} y1={yBeam} x2={284} y2={yBeam} stroke={C.dark} strokeWidth={5} />
        <Polygon points={`${cx},${yBeam + 2} ${cx - 12},${yBeam + 24} ${cx + 12},${yBeam + 24}`} fill="#FFF" stroke={C.dark} strokeWidth={1.8} />
        <Line x1={cx - 16} y1={yBeam + 24} x2={cx + 16} y2={yBeam + 24} stroke={C.dark} strokeWidth={2} />
        <SvgText x={cx} y={yBeam + 40} fontSize={9} fill={C.gray} textAnchor="middle">支点</SvgText>
        {leftLoads.map((l, i) => {
          const x = px(-1, l.dist);
          return (
            <G key={`l${i}`}>
              <Arrow x1={x} y1={yBeam - 44} x2={x} y2={yBeam - 4} color={C.red} w={2.4} />
              <SvgText x={x} y={yBeam - 50} fontSize={11} fill={C.red} fontWeight="bold" textAnchor="middle">{l.label}</SvgText>
              <Line x1={cx} y1={yBeam + 54} x2={x} y2={yBeam + 54} stroke={C.gray} strokeWidth={1.1} strokeDasharray="3 2" />
              <SvgText x={(cx + x) / 2} y={yBeam + 68} fontSize={9.5} fill={C.gray} textAnchor="middle">{l.dist}</SvgText>
            </G>
          );
        })}
        {rightLoads.map((l, i) => {
          const x = px(1, l.dist);
          return (
            <G key={`r${i}`}>
              <Arrow x1={x} y1={yBeam - 44} x2={x} y2={yBeam - 4} color={C.blue} w={2.4} />
              <SvgText x={x} y={yBeam - 50} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{l.label}</SvgText>
              <Line x1={cx} y1={yBeam + 54} x2={x} y2={yBeam + 54} stroke={C.gray} strokeWidth={1.1} strokeDasharray="3 2" />
              <SvgText x={(cx + x) / 2} y={yBeam + 68} fontSize={9.5} fill={C.gray} textAnchor="middle">{l.dist}</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          左回りモーメントの合計＝右回りモーメントの合計
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 偶力（大きさが等しく逆向きの平行な2力） */
export function CoupleForces({ F = 'F', d = 'd', title = '偶力のモーメント' }: { F?: string; d?: string; title?: string }) {
  const y = 70, x1 = 110, x2 = 190;
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={x1} y1={y + 30} x2={x1} y2={y - 30} stroke={C.light} strokeWidth={1.4} strokeDasharray="3 2" />
        <Line x1={x2} y1={y + 30} x2={x2} y2={y - 30} stroke={C.light} strokeWidth={1.4} strokeDasharray="3 2" />
        <Arrow x1={x1} y1={y + 30} x2={x1} y2={y - 20} color={C.red} w={2.6} />
        <Arrow x1={x2} y1={y - 30} x2={x2} y2={y + 20} color={C.blue} w={2.6} />
        <SvgText x={x1} y={y - 36} fontSize={11} fill={C.red} fontWeight="bold" textAnchor="middle">{F}</SvgText>
        <SvgText x={x2} y={y + 42} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">{F}</SvgText>
        <Line x1={x1} y1={y + 44} x2={x2} y2={y + 44} stroke={C.gray} strokeWidth={1.2} />
        <SvgText x={(x1 + x2) / 2} y={y + 58} fontSize={10} fill={C.gray} textAnchor="middle">{d}</SvgText>
        <Path d={`M ${(x1 + x2) / 2 - 16} ${y - 44} A 18 18 0 1 1 ${(x1 + x2) / 2 + 16} ${y - 44}`} stroke={C.purple} strokeWidth={2} fill="none" />
        <Polygon points={`${(x1 + x2) / 2 + 16},${y - 44} ${(x1 + x2) / 2 + 8},${y - 48} ${(x1 + x2) / 2 + 12},${y - 36}`} fill={C.purple} />
        <SvgText x={150} y={134} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          M＝F×d（合力はゼロでも回転だけが残る）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   力の分解（水平・鉛直分力）
   ══════════════════════════════════════════ */
export function ForceComponents({ angleDeg = 30, F = 'F', title = '力の分解' }: { angleDeg?: number; F?: string; title?: string }) {
  const ox = 44, oy = 130, L = 190;
  const rad = (angleDeg * Math.PI) / 180;
  const ex = ox + L * Math.cos(rad), ey = oy - L * Math.sin(rad);
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Line x1={ox} y1={oy} x2={286} y2={oy} stroke={C.dark} strokeWidth={1.4} />
        <Arrow x1={ox} y1={oy} x2={ex} y2={ey} color={C.red} w={3} />
        <Line x1={ex} y1={ey} x2={ex} y2={oy} stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 3" />
        <Line x1={ox} y1={oy} x2={ex} y2={oy} stroke={C.green} strokeWidth={1.6} strokeDasharray="4 3" />
        <Path d={`M ${ox + 26} ${oy} A 26 26 0 0 0 ${ox + 26 * Math.cos(rad)} ${oy - 26 * Math.sin(rad)}`} stroke={C.dark} strokeWidth={1.3} fill="none" />
        <SvgText x={ox + 32} y={oy - 10} fontSize={10.5} fill={C.dark}>θ</SvgText>
        <SvgText x={(ox + ex) / 2 + 10} y={(oy + ey) / 2 - 8} fontSize={12} fill={C.red} fontWeight="bold">{F}</SvgText>
        <SvgText x={(ox + ex) / 2} y={oy + 16} fontSize={11} fill={C.green} fontWeight="bold" textAnchor="middle">Fx＝F cosθ（水平）</SvgText>
        <SvgText x={ex + 8} y={(oy + ey) / 2} fontSize={11} fill={C.blue} fontWeight="bold">Fy＝F sinθ（鉛直）</SvgText>
        <SvgText x={150} y={156} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          横（水平）はコサイン、縦（鉛直）はサイン
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2力の合成（平行四辺形の法則／余弦定理）
   ══════════════════════════════════════════ */
export function TwoForceResultant({
  angleDeg = 90, f1 = 'F₁', f2 = 'F₂', r = 'R', title = '2力の合成',
}: { angleDeg?: number; f1?: string; f2?: string; r?: string; title?: string }) {
  const ox = 70, oy = 120, L = 90;
  const a1 = 0, a2 = -(angleDeg * Math.PI) / 180;
  const p1x = ox + L * Math.cos(a1), p1y = oy + L * Math.sin(a1);
  const p2x = ox + L * Math.cos(a2), p2y = oy + L * Math.sin(a2);
  const rx = p1x + (p2x - ox), ry = p1y + (p2y - oy);
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Circle cx={ox} cy={oy} r={3.6} fill={C.dark} />
        <Arrow x1={ox} y1={oy} x2={p1x} y2={p1y} color={C.green} w={2.8} />
        <Arrow x1={ox} y1={oy} x2={p2x} y2={p2y} color={C.blue} w={2.8} />
        <Line x1={p1x} y1={p1y} x2={rx} y2={ry} stroke={C.light} strokeWidth={1.3} strokeDasharray="4 3" />
        <Line x1={p2x} y1={p2y} x2={rx} y2={ry} stroke={C.light} strokeWidth={1.3} strokeDasharray="4 3" />
        <Arrow x1={ox} y1={oy} x2={rx} y2={ry} color={C.red} w={3.2} />
        <Path d={`M ${ox + 24} ${oy} A 24 24 0 0 0 ${ox + 24 * Math.cos(a2)} ${oy + 24 * Math.sin(a2)}`} stroke={C.dark} strokeWidth={1.3} fill="none" />
        <SvgText x={ox + 30} y={oy - 4} fontSize={10} fill={C.dark}>θ</SvgText>
        <SvgText x={p1x + 6} y={p1y + 14} fontSize={12} fill={C.green} fontWeight="bold">{f1}</SvgText>
        <SvgText x={p2x - 10} y={p2y - 8} fontSize={12} fill={C.blue} fontWeight="bold">{f2}</SvgText>
        <SvgText x={rx + 6} y={ry - 6} fontSize={12} fill={C.red} fontWeight="bold">{r}</SvgText>
        <SvgText x={150} y={156} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          R＝√(F₁²＋F₂²＋2F₁F₂cosθ)（平行四辺形の対角線）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   直角をなす2本のひもで荷物を支える
   ══════════════════════════════════════════ */
export function RopeAngleSupport({ title = '直交する2本のひもの張力' }: { title?: string }) {
  const px = 150, py = 110;
  const a1x = 46, a1y = 18, a2x = 254, a2y = 42;
  return (
    <Wrap ratio={1.8} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Line x1={10} y1={14} x2={290} y2={14} stroke={C.dark} strokeWidth={3} />
        <Line x1={a1x} y1={a1y} x2={px} y2={py} stroke={C.green} strokeWidth={2.6} />
        <Line x1={a2x} y1={a2y} x2={px} y2={py} stroke={C.blue} strokeWidth={2.6} />
        <Path d={`M ${a1x + 10} ${a1y + 6} L ${px - 8} ${py - 8} L ${a2x - 10} ${a2y + 6}`} stroke="none" fill="none" />
        <Circle cx={px} cy={py} r={4} fill={C.dark} />
        <Arrow x1={px} y1={py} x2={px} y2={py + 34} color={C.red} w={3} />
        <SvgText x={px + 8} y={py + 46} fontSize={12} fill={C.red} fontWeight="bold">W（重さ）</SvgText>
        <SvgText x={(a1x + px) / 2 - 24} y={(a1y + py) / 2 - 4} fontSize={11} fill={C.green} fontWeight="bold">T₆₀°（60°）</SvgText>
        <SvgText x={(a2x + px) / 2 + 6} y={(a2y + py) / 2 - 4} fontSize={11} fill={C.blue} fontWeight="bold">T₃₀°（30°）</SvgText>
        <Path d={`M ${px - 22} ${py - 4} A 26 26 0 0 1 ${px + 10} ${py - 24}`} stroke={C.purple} strokeWidth={1.6} fill="none" />
        <SvgText x={px - 2} y={py - 30} fontSize={10} fill={C.purple} fontWeight="bold">90°</SvgText>
        <SvgText x={150} y={150} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          直交する2本の張力：T＝W cos（相手側の角度）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   斜面上の物体（重力の分解・摩擦力）
   ══════════════════════════════════════════ */
export function InclinedPlane({
  angleDeg = 30, friction = false, title = '斜面上の物体',
}: { angleDeg?: number; friction?: boolean; title?: string }) {
  const baseY = 130, baseX0 = 20, baseX1 = 280;
  const rad = (angleDeg * Math.PI) / 180;
  const topX = baseX0, topY = baseY - (baseX1 - baseX0) * Math.tan(rad);
  const bx = baseX0 + (baseX1 - baseX0) * 0.55;
  const by = baseY - (bx - baseX0) * Math.tan(rad);
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Polygon points={`${baseX0},${baseY} ${baseX1},${baseY} ${topX},${topY}`} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} />
        <SvgText x={baseX0 + 30} y={baseY - 10} fontSize={11} fill={C.dark} fontWeight="bold">θ＝{angleDeg}°</SvgText>
        <Rect x={bx - 14} y={by - 38} width={28} height={20} fill="#FFE0B2" stroke={C.orange} strokeWidth={1.8}
          transform={`rotate(${-angleDeg} ${bx} ${by - 28})`} />
        <Arrow x1={bx} y1={by - 20} x2={bx} y2={by + 36} color={C.red} w={2.6} />
        <SvgText x={bx + 8} y={by + 40} fontSize={10.5} fill={C.red} fontWeight="bold">mg（重さ）</SvgText>
        <Arrow x1={bx} y1={by - 20} x2={bx - 70 * Math.cos(rad)} y2={by - 20 + 70 * Math.sin(rad)} color={C.blue} w={2.4} />
        <SvgText x={bx - 76 * Math.cos(rad)} y={by - 26 + 70 * Math.sin(rad)} fontSize={10} fill={C.blue} fontWeight="bold">mg sinθ（斜面方向）</SvgText>
        <Arrow x1={bx} y1={by - 20} x2={bx + 46 * Math.sin(rad)} y2={by - 20 + 46 * Math.cos(rad)} color={C.green} w={2.2} />
        <SvgText x={bx + 50 * Math.sin(rad)} y={by - 14 + 46 * Math.cos(rad)} fontSize={10} fill={C.green} fontWeight="bold">mg cosθ（垂直成分）</SvgText>
        {friction ? (
          <G>
            <Arrow x1={bx - 16} y1={by - 2} x2={bx + 28 * Math.cos(rad)} y2={by - 2 - 28 * Math.sin(rad)} color={C.purple} w={2.2} />
            <SvgText x={bx + 30 * Math.cos(rad)} y={by - 10 - 28 * Math.sin(rad)} fontSize={10} fill={C.purple} fontWeight="bold">摩擦力 μmg cosθ</SvgText>
          </G>
        ) : null}
        <SvgText x={150} y={160} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          滑る方向＝サイン、押しつける方向＝コサイン
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   滑車装置（定滑車・動滑車）
   ══════════════════════════════════════════ */
export function PulleySystem({
  strands = 4, title = '滑車装置の力のつり合い', note,
}: { strands?: number; title?: string; note?: string }) {
  const topY = 20, botY = 110, cx0 = 90, gap = 16;
  const xs = Array.from({ length: strands }, (_, i) => cx0 + i * gap);
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={60} y={8} width={xs[xs.length - 1] - 60 + 30} height={14} fill={C.dark} rx={2} />
        <Circle cx={200} cy={15} r={0} />
        {xs.map((x, i) => (
          <Line key={i} x1={x} y1={22} x2={x} y2={i % 2 === strands % 2 ? botY : topY + 86} stroke={C.gray} strokeWidth={2} />
        ))}
        <Rect x={xs[0] - 20} y={botY} width={xs[xs.length - 1] - xs[0] + 40} height={22} fill="#FFE0B2" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={(xs[0] + xs[xs.length - 1]) / 2} y={botY + 16} fontSize={10} fill={C.orange} fontWeight="bold" textAnchor="middle">動滑車＋荷物</SvgText>
        <Arrow x1={(xs[0] + xs[xs.length - 1]) / 2} y1={botY + 60} x2={(xs[0] + xs[xs.length - 1]) / 2} y2={botY + 24} color={C.red} w={2.6} />
        <SvgText x={(xs[0] + xs[xs.length - 1]) / 2 + 10} y={botY + 56} fontSize={11} fill={C.red} fontWeight="bold">W</SvgText>
        <Line x1={xs[xs.length - 1]} y1={22} x2={250} y2={22} stroke={C.gray} strokeWidth={2} />
        <Arrow x1={250} y1={60} x2={250} y2={24} color={C.blue} w={2.8} />
        <SvgText x={256} y={50} fontSize={11} fill={C.blue} fontWeight="bold">F（引く力）</SvgText>
        <SvgText x={150} y={150} fontSize={10.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          荷物を支えるロープの本数 ＝ {strands} 本
        </SvgText>
        <SvgText x={150} y={164} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          F＝W／（支持本数）、引く距離は本数倍必要（仕事の原理）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   輪軸
   ══════════════════════════════════════════ */
export function WheelAxle({ title = '輪軸のつり合い' }: { title?: string }) {
  const cx = 150, cy = 80, R = 56, r = 16;
  return (
    <Wrap ratio={1.8} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Circle cx={cx} cy={cy} r={R} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.4} />
        <Circle cx={cx} cy={cy} r={r} fill="#FFE0B2" stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={cx} y={cy + 4} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">軸 r</SvgText>
        <SvgText x={cx - R + 14} y={cy - R + 18} fontSize={9.5} fill={C.blue} fontWeight="bold">車輪 R</SvgText>
        <Arrow x1={cx - R} y1={cy + 34} x2={cx - R} y2={cy - 10} color={C.blue} w={2.6} />
        <SvgText x={cx - R - 8} y={cy + 46} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">F</SvgText>
        <Arrow x1={cx + r} y1={cy + 60} x2={cx + r} y2={cy + 14} color={C.red} w={2.6} />
        <SvgText x={cx + r + 20} y={cy + 56} fontSize={11} fill={C.red} fontWeight="bold">W</SvgText>
        <SvgText x={150} y={150} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          F×R＝W×r（てこを丸めた装置）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   油圧装置（パスカルの原理）
   ══════════════════════════════════════════ */
export function HydraulicPress({ title = 'パスカルの原理（油圧装置）' }: { title?: string }) {
  return (
    <Wrap ratio={1.8} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Path d="M 40 70 L 40 128 L 260 128 L 260 40 L 150 40 L 150 70 Z" fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <Rect x={24} y={40} width={32} height={30} fill="#FFE0B2" stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={40} y={36} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">小ピストン A₁</SvgText>
        <Arrow x1={40} y1={16} x2={40} y2={38} color={C.red} w={2.8} />
        <SvgText x={48} y={22} fontSize={10} fill={C.red} fontWeight="bold">F₁</SvgText>
        <Rect x={190} y={10} width={74} height={30} fill="#FFE0B2" stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={227} y={6} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">大ピストン A₂</SvgText>
        <Arrow x1={227} y1={40} x2={227} y2={14} color={C.green} w={3} />
        <SvgText x={236} y={48} fontSize={10} fill={C.green} fontWeight="bold">F₂</SvgText>
        <SvgText x={150} y={116} fontSize={10.5} fill={C.blue} textAnchor="middle" fontWeight="bold">圧力 p は流体のどの場所でも同じ</SvgText>
        <SvgText x={150} y={150} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          p＝F₁／A₁＝F₂／A₂ → F₂＝F₁×(A₂／A₁)
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   水深と水圧（p＝ρgh）
   ══════════════════════════════════════════ */
export function WaterColumnPressure({ title = '水深と水圧の関係' }: { title?: string }) {
  const top = 20, bot = 128, x0 = 70, x1 = 220, hy = 84;
  return (
    <Wrap ratio={1.65} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Rect x={x0} y={top} width={x1 - x0} height={bot - top} fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <Line x1={x0} y1={top} x2={x1} y2={top} stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={x0 - 6} y={top - 6} fontSize={9} fill={C.gray} textAnchor="end">水面</SvgText>
        <Line x1={x0} y1={hy} x2={x1} y2={hy} stroke={C.red} strokeWidth={1.6} strokeDasharray="5 4" />
        <Arrow x1={x0 - 24} y1={top} x2={x0 - 24} y2={hy} color={C.red} w={2} />
        <SvgText x={x0 - 30} y={(top + hy) / 2} fontSize={10} fill={C.red} fontWeight="bold" textAnchor="end">h（水深）</SvgText>
        <Arrow x1={x1 + 10} y1={hy} x2={x1 + 46} y2={hy} color={C.green} w={2.4} />
        <SvgText x={x1 + 50} y={hy + 4} fontSize={10} fill={C.green} fontWeight="bold">p＝ρgh</SvgText>
        <SvgText x={150} y={148} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          水圧は深さに比例。0.1 MPa ≒ 水頭10 m で換算できる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   管の断面変化（連続の式）
   ══════════════════════════════════════════ */
export function PipeNarrowing({ title = '連続の式（A₁v₁＝A₂v₂）' }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Path d="M 20 40 L 150 40 L 200 62 L 280 62 L 280 96 L 200 96 L 150 118 L 20 118 Z"
          fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <Arrow x1={40} y1={79} x2={100} y2={79} color={C.red} w={2.6} />
        <SvgText x={70} y={34} fontSize={11} fill={C.red} fontWeight="bold" textAnchor="middle">d₁・v₁（遅い）</SvgText>
        <Arrow x1={215} y1={79} x2={260} y2={79} color={C.green} w={3.4} />
        <SvgText x={238} y={56} fontSize={11} fill={C.green} fontWeight="bold" textAnchor="middle">d₂・v₂（速い）</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          v₂＝v₁×(d₁／d₂)²（細くなるほど2乗で速くなる）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   トリチェリの定理（小孔からの噴出）
   ══════════════════════════════════════════ */
export function TorricelliTank({ title = 'トリチェリの定理' }: { title?: string }) {
  const top = 18, bot = 134, x0 = 50, x1 = 180, holeY = 96;
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={x0} y={top} width={x1 - x0} height={bot - top} fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <Line x1={x0} y1={top} x2={x1} y2={top} stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={x0 - 4} y={top - 6} fontSize={9} fill={C.gray} textAnchor="end">水面</SvgText>
        <Circle cx={x1} cy={holeY} r={5} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
        <Arrow x1={x0 - 22} y1={top} x2={x0 - 22} y2={holeY} color={C.red} w={2} />
        <SvgText x={x0 - 28} y={(top + holeY) / 2} fontSize={10} fill={C.red} fontWeight="bold" textAnchor="end">h</SvgText>
        <Path d="M 180 96 Q 230 100 250 128 Q 262 148 240 158" stroke={C.green} strokeWidth={2.8} fill="none" />
        <Polygon points="240,158 232,152 246,150" fill={C.green} />
        <SvgText x={210} y={92} fontSize={11} fill={C.green} fontWeight="bold">v＝√(2gh)</SvgText>
        <SvgText x={150} y={164} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          速度水頭 v²／2g ＝ 落差 h（ベルヌーイの定理の特殊形）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   水頭・圧力の積み上げ（全揚程・NPSHなど加減算の可視化）
   ══════════════════════════════════════════ */
export function HeadStack({
  items, totalLabel, title = '水頭の積み上げ',
}: { items: { label: string; value: string; sign: '+' | '-' }[]; totalLabel: string; title?: string }) {
  const H = 42 + items.length * 26 + 30;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {items.map((it, i) => {
          const y = 14 + i * 26;
          const col = it.sign === '+' ? C.blue : C.red;
          return (
            <G key={i}>
              <Rect x={20} y={y} width={220} height={21} fill={col} opacity={0.14} stroke={col} strokeWidth={1.6} rx={4} />
              <Circle cx={34} cy={y + 10.5} r={9} fill={col} />
              <SvgText x={34} y={y + 14} fontSize={11} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{it.sign}</SvgText>
              <SvgText x={50} y={y + 14.5} fontSize={9.5} fill={col} fontWeight="bold">{it.label}</SvgText>
              <SvgText x={234} y={y + 14.5} fontSize={9.5} fill={C.dark} textAnchor="end">{it.value}</SvgText>
            </G>
          );
        })}
        <Line x1={20} y1={14 + items.length * 26} x2={240} y2={14 + items.length * 26} stroke={C.dark} strokeWidth={1.4} />
        <Rect x={20} y={20 + items.length * 26} width={220} height={24} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.8} rx={4} />
        <SvgText x={130} y={37 + items.length * 26} fontSize={11} fill={C.orange} textAnchor="middle" fontWeight="bold">{totalLabel}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   粘性流体のせん断（ニュートンの粘性法則）
   ══════════════════════════════════════════ */
export function ViscousShearPlates({ title = 'ニュートンの粘性法則' }: { title?: string }) {
  const x0 = 50, x1 = 250, yTop = 30, yBot = 110;
  const n = 6;
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Rect x={x0} y={yTop - 8} width={x1 - x0} height={8} fill={C.dark} />
        <Arrow x1={x1 - 30} y1={yTop - 20} x2={x1} y2={yTop - 20} color={C.red} w={2.6} />
        <SvgText x={x1 - 8} y={yTop - 26} fontSize={10} fill={C.red} fontWeight="bold">動く板 v</SvgText>
        <Rect x={x0} y={yBot} width={x1 - x0} height={8} fill={C.dark} />
        <SvgText x={x0 - 4} y={yBot + 22} fontSize={9} fill={C.gray} textAnchor="end">固定板</SvgText>
        {Array.from({ length: n }).map((_, i) => {
          const y = yTop + ((yBot - yTop) * i) / (n - 1);
          const frac = 1 - i / (n - 1);
          const len = 10 + frac * 70;
          return <Arrow key={i} x1={x0 + 10} y1={y} x2={x0 + 10 + len} y2={y} color={C.blue} w={1.6} />;
        })}
        <SvgText x={x1 + 8} y={(yTop + yBot) / 2} fontSize={10} fill={C.blue} fontWeight="bold">速度勾配 du／dy</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          せん断応力 τ＝μ×(du／dy)
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   レイノルズ数と流れの状態（層流・乱流）
   ══════════════════════════════════════════ */
export function ReynoldsFlowRegime({ title = 'レイノルズ数と流れの状態' }: { title?: string }) {
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={20} y={28} width={120} height={80} fill="#F1F8F2" stroke={C.green} strokeWidth={1.8} rx={4} />
        <SvgText x={80} y={22} fontSize={10.5} fill={C.green} textAnchor="middle" fontWeight="bold">層流（Re小）</SvgText>
        {[42, 58, 74, 90].map((y, i) => (
          <Line key={i} x1={30} y1={y} x2={130} y2={y} stroke={C.green} strokeWidth={1.8} />
        ))}
        <Rect x={160} y={28} width={120} height={80} fill="#FDF2F2" stroke={C.red} strokeWidth={1.8} rx={4} />
        <SvgText x={220} y={22} fontSize={10.5} fill={C.red} textAnchor="middle" fontWeight="bold">乱流（Re大）</SvgText>
        <Path d="M 170 42 Q 185 32 198 42 Q 212 54 226 42 Q 240 32 252 44 Q 262 52 270 42" stroke={C.red} strokeWidth={1.6} fill="none" />
        <Path d="M 170 62 Q 182 74 196 60 Q 210 48 224 64 Q 236 76 250 60 Q 260 50 270 62" stroke={C.red} strokeWidth={1.6} fill="none" />
        <Path d="M 170 86 Q 184 98 200 84 Q 214 72 228 88 Q 240 98 252 84 Q 262 76 270 86" stroke={C.red} strokeWidth={1.6} fill="none" />
        <SvgText x={150} y={128} fontSize={10.5} fill={C.dark} textAnchor="middle" fontWeight="bold">Re＝ρvd／μ（無次元数）</SvgText>
        <SvgText x={150} y={156} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          目安：Re≒2000〜2300 を境に層流→乱流へ遷移
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   管路の急拡大損失
   ══════════════════════════════════════════ */
export function PipeExpansionLoss({ title = '急拡大による損失' }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Path d="M 20 60 L 140 60 L 140 28 L 280 28 L 280 110 L 140 110 L 140 78 L 20 78 Z"
          fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <Arrow x1={40} y1={69} x2={100} y2={69} color={C.red} w={3} />
        <SvgText x={70} y={54} fontSize={11} fill={C.red} fontWeight="bold" textAnchor="middle">v₁（速い）</SvgText>
        <Path d="M 150 52 Q 170 60 150 68" stroke={C.orange} strokeWidth={1.6} fill="none" />
        <Path d="M 150 86 Q 170 78 150 70" stroke={C.orange} strokeWidth={1.6} fill="none" />
        <SvgText x={178} y={100} fontSize={9} fill={C.orange} fontWeight="bold">渦（損失の原因）</SvgText>
        <Arrow x1={200} y1={69} x2={250} y2={69} color={C.green} w={2.2} />
        <SvgText x={225} y={120} fontSize={11} fill={C.green} fontWeight="bold" textAnchor="middle">v₂（遅い）</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          損失水頭 h＝(v₁－v₂)²／2g（ボルダ・カルノーの式）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   サイフォンの原理
   ══════════════════════════════════════════ */
export function SiphonDiagram({ title = 'サイフォンの原理' }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Rect x={20} y={30} width={70} height={54} fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <Line x1={20} y1={44} x2={90} y2={44} stroke={C.blue} strokeWidth={2} />
        <SvgText x={55} y={24} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">高い水槽</SvgText>
        <Rect x={210} y={92} width={70} height={30} fill="#E1F5FE" stroke={C.gray} strokeWidth={1.8} />
        <SvgText x={245} y={86} fontSize={9.5} fill={C.gray} textAnchor="middle" fontWeight="bold">低い排出口</SvgText>
        <Path d="M 60 44 L 60 20 Q 60 10 100 10 L 160 10 Q 200 10 200 20 L 200 92"
          stroke={C.dark} strokeWidth={4} fill="none" />
        <Path d="M 60 50 L 60 24 Q 60 16 100 16 L 160 16 Q 194 16 194 24 L 194 92"
          stroke="#90CAF9" strokeWidth={3.4} fill="none" />
        <Arrow x1={194} y1={70} x2={194} y2={92} color={C.green} w={2.4} />
        <SvgText x={130} y={6} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">頂部（大気圧より低い）</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          大気圧を利用し、高所を経由して低所へ水を導く
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   浮力（アルキメデスの原理）
   ══════════════════════════════════════════ */
export function BuoyancyDiagram({ title = '浮力（アルキメデスの原理）' }: { title?: string }) {
  return (
    <Wrap ratio={1.8} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Rect x={20} y={20} width={260} height={110} fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <Line x1={20} y1={30} x2={280} y2={30} stroke={C.blue} strokeWidth={2.2} />
        <Rect x={120} y={60} width={60} height={50} fill="#CFD8DC" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={150} y={89} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">物体</SvgText>
        <Arrow x1={150} y1={118} x2={150} y2={70} color={C.green} w={2.8} />
        <SvgText x={158} y={64} fontSize={11} fill={C.green} fontWeight="bold">浮力 F＝ρgV</SvgText>
        <Arrow x1={110} y1={85} x2={110} y2={128} color={C.red} w={2.8} />
        <SvgText x={62} y={122} fontSize={11} fill={C.red} fontWeight="bold">重さ W</SvgText>
        <SvgText x={150} y={150} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          浮力＝押しのけた流体の重さ（流体の密度を使う）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   炭素量と機械的性質（炭素鋼）
   ══════════════════════════════════════════ */
export function CarbonSteelTrend({ title = '炭素含有量と機械的性質' }: { title?: string }) {
  return (
    <Wrap ratio={1.78} title={title}>
      <Svg viewBox="0 0 300 169" width="100%" height="100%">
        <Line x1={40} y1={128} x2={286} y2={128} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={40} y1={128} x2={40} y2={16} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={163} y={146} fontSize={10} fill={C.dark} textAnchor="middle">炭素含有量 →</SvgText>
        <SvgText x={8} y={70} fontSize={9.5} fill={C.dark}>性質</SvgText>
        <Path d="M 46 118 Q 130 90 282 26" stroke={C.red} strokeWidth={2.8} fill="none" />
        <SvgText x={210} y={44} fontSize={10} fill={C.red} fontWeight="bold">硬さ・引張強さ（↑）</SvgText>
        <Path d="M 46 30 Q 130 70 282 120" stroke={C.blue} strokeWidth={2.8} fill="none" />
        <SvgText x={150} y={100} fontSize={10} fill={C.blue} fontWeight="bold">伸び・じん性（↓）</SvgText>
        <SvgText x={150} y={162} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          硬くなるほどねばり（じん性）を失う
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   溶接欠陥（アンダカット・オーバラップ）
   ══════════════════════════════════════════ */
export function WeldDefects({ title = '溶接部の外観欠陥' }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={20} y={70} width={110} height={16} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.6} />
        <Path d="M 55 70 Q 65 46 85 70" stroke={C.dark} strokeWidth={1.8} fill="#FFE0B2" />
        <Path d="M 60 70 Q 65 58 70 70" stroke={C.red} strokeWidth={2.2} fill="none" />
        <Path d="M 80 70 Q 85 58 90 70" stroke={C.red} strokeWidth={2.2} fill="none" />
        <SvgText x={75} y={38} fontSize={10} fill={C.red} textAnchor="middle" fontWeight="bold">アンダカット</SvgText>
        <SvgText x={75} y={100} fontSize={8.5} fill={C.gray} textAnchor="middle">止端部が溝状にえぐれる</SvgText>

        <Rect x={160} y={70} width={110} height={16} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.6} />
        <Path d="M 195 70 Q 205 50 215 70" stroke={C.dark} strokeWidth={1.8} fill="#FFE0B2" />
        <Path d="M 180 68 Q 205 44 230 68" stroke={C.orange} strokeWidth={2.2} fill="none" />
        <SvgText x={215} y={38} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">オーバラップ</SvgText>
        <SvgText x={215} y={100} fontSize={8.5} fill={C.gray} textAnchor="middle">溶接金属が母材に被さる</SvgText>

        <SvgText x={150} y={140} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          「アンダ＝下にえぐれる」「オーバ＝上に乗る」
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   複合図形の重心（面積による重み付け平均）
   ══════════════════════════════════════════ */
export function CompositeCentroid({ title = '複合図形の重心' }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Path d="M 40 40 L 100 40 L 100 90 L 160 90 L 160 130 L 40 130 Z" fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <Rect x={40} y={90} width={60} height={40} fill="none" stroke={C.green} strokeWidth={1.4} strokeDasharray="4 3" />
        <Rect x={100} y={40} width={60} height={50} fill="none" stroke={C.orange} strokeWidth={1.4} strokeDasharray="4 3" />
        <Circle cx={70} cy={110} r={4} fill={C.green} />
        <SvgText x={70} y={144} fontSize={9} fill={C.green} textAnchor="middle" fontWeight="bold">底辺部 A₁</SvgText>
        <Circle cx={130} cy={65} r={4} fill={C.orange} />
        <SvgText x={190} y={60} fontSize={9} fill={C.orange} fontWeight="bold">縦部 A₂</SvgText>
        <Circle cx={97} cy={92} r={4.5} fill={C.red} stroke="#FFF" strokeWidth={1} />
        <SvgText x={230} y={100} fontSize={10} fill={C.red} fontWeight="bold">全体の重心</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          x̄＝Σ(Aᵢxᵢ)／ΣAᵢ（面積で重みを付けた平均）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   長方形断面はりの断面係数
   ══════════════════════════════════════════ */
export function RectSection({ b = 'b', h = 'h', title = '長方形断面の断面係数' }: { b?: string; h?: string; title?: string }) {
  const x0 = 110, y0 = 30, w = 80, ht = 100;
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={x0} y={y0} width={w} height={ht} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.4} />
        <Line x1={x0} y1={y0 - 12} x2={x0 + w} y2={y0 - 12} stroke={C.gray} strokeWidth={1.2} />
        <Line x1={x0} y1={y0 - 17} x2={x0} y2={y0 - 7} stroke={C.gray} strokeWidth={1.2} />
        <Line x1={x0 + w} y1={y0 - 17} x2={x0 + w} y2={y0 - 7} stroke={C.gray} strokeWidth={1.2} />
        <SvgText x={x0 + w / 2} y={y0 - 20} fontSize={11} fill={C.green} fontWeight="bold" textAnchor="middle">幅 {b}</SvgText>
        <Line x1={x0 + w + 14} y1={y0} x2={x0 + w + 14} y2={y0 + ht} stroke={C.gray} strokeWidth={1.2} />
        <Line x1={x0 + w + 9} y1={y0} x2={x0 + w + 19} y2={y0} stroke={C.gray} strokeWidth={1.2} />
        <Line x1={x0 + w + 9} y1={y0 + ht} x2={x0 + w + 19} y2={y0 + ht} stroke={C.gray} strokeWidth={1.2} />
        <SvgText x={x0 + w + 48} y={y0 + ht / 2} fontSize={11} fill={C.orange} fontWeight="bold">高さ {h}</SvgText>
        <Line x1={x0} y1={y0 + ht / 2} x2={x0 + w} y2={y0 + ht / 2} stroke={C.dark} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={150} y={146} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          Z＝bh²／6（高さが2乗で効く）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   丸軸のねじり／動力伝達
   ══════════════════════════════════════════ */
export function ShaftTorsion({ mode = 'torsion', title }: { mode?: 'torsion' | 'power'; title?: string }) {
  const cy = 80, x0 = 60, x1 = 240;
  return (
    <Wrap ratio={1.86} title={title ?? (mode === 'torsion' ? '丸軸のねじり' : '軸の動力伝達')}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={x0} y={cy - 16} width={x1 - x0} height={32} fill="#CFD8DC" stroke={C.dark} strokeWidth={2.2} rx={10} />
        <Path d={`M ${x0 + 10} ${cy - 30} A 20 20 0 1 1 ${x0 + 34} ${cy - 10}`} stroke={C.purple} strokeWidth={2.2} fill="none" />
        <Polygon points={`${x0 + 34},${cy - 10} ${x0 + 24},${cy - 12} ${x0 + 32},${cy - 2}`} fill={C.purple} />
        <SvgText x={x0 - 4} y={cy - 36} fontSize={11} fill={C.purple} fontWeight="bold">T</SvgText>
        <Path d={`M ${x1 - 10} ${cy + 30} A 20 20 0 1 1 ${x1 - 34} ${cy + 10}`} stroke={C.purple} strokeWidth={2.2} fill="none" />
        <Polygon points={`${x1 - 34},${cy + 10} ${x1 - 24},${cy + 12} ${x1 - 32},${cy + 2}`} fill={C.purple} />
        <SvgText x={x1 + 2} y={cy + 42} fontSize={11} fill={C.purple} fontWeight="bold">T</SvgText>
        {mode === 'power' ? (
          <G>
            <Path d={`M ${(x0 + x1) / 2 - 16} ${cy - 2} A 16 16 0 1 1 ${(x0 + x1) / 2 + 16} ${cy - 2}`} stroke={C.orange} strokeWidth={2} fill="none" />
            <SvgText x={(x0 + x1) / 2} y={cy - 22} fontSize={10} fill={C.orange} fontWeight="bold" textAnchor="middle">ω（角速度）</SvgText>
            <SvgText x={150} y={140} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">P＝Tω（ω＝2πN／60）</SvgText>
          </G>
        ) : (
          <SvgText x={150} y={140} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
            τmax＝T／Zp、Zp＝πd³／16（中実丸軸）
          </SvgText>
        )}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   歯車の噛み合い（回転速度とトルクの関係）
   ══════════════════════════════════════════ */
export function GearPair({ title = '歯車の回転速度とトルク' }: { title?: string }) {
  const c1x = 90, c2x = 210, cy = 80, r1 = 46, r2 = 24;
  const teeth = (cx: number, cy2: number, r: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n;
      const x1 = cx + r * Math.cos(a), y1 = cy2 + r * Math.sin(a);
      const x2 = cx + (r + 5) * Math.cos(a), y2 = cy2 + (r + 5) * Math.sin(a);
      return <Line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.dark} strokeWidth={2} />;
    });
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        {teeth(c1x, cy, r1, 14)}
        <Circle cx={c1x} cy={cy} r={r1} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
        <SvgText x={c1x} y={cy + 4} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">駆動歯車</SvgText>
        <SvgText x={c1x} y={cy + 20} fontSize={9} fill={C.blue} textAnchor="middle">N₁・T₁</SvgText>
        {teeth(c2x, cy, r2, 8)}
        <Circle cx={c2x} cy={cy} r={r2} fill="#FFE0B2" stroke={C.orange} strokeWidth={2} />
        <SvgText x={c2x} y={cy + 4} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">従動</SvgText>
        <SvgText x={c2x} y={cy + 20} fontSize={9} fill={C.orange} textAnchor="middle">N₂・T₂</SvgText>
        <Path d={`M ${c1x + 30} ${cy - 34} A 34 34 0 0 1 ${c1x + 2} ${cy - 46}`} stroke={C.dark} strokeWidth={1.6} fill="none" />
        <Path d={`M ${c2x - 14} ${cy - 22} A 16 16 0 0 0 ${c2x + 6} ${cy - 14}`} stroke={C.dark} strokeWidth={1.6} fill="none" />
        <SvgText x={150} y={142} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          T₁N₁＝T₂N₂（減速するほどトルクは増える）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   ばねの直列・並列
   ══════════════════════════════════════════ */
export function SpringCombo({ mode = 'series', title }: { mode?: 'series' | 'parallel'; title?: string }) {
  const zig = (x0: number, x1: number, y: number, n = 6) => {
    const pts: string[] = [`${x0},${y}`];
    const seg = (x1 - x0) / (n + 1);
    for (let i = 1; i <= n; i++) {
      pts.push(`${x0 + i * seg},${y + (i % 2 === 0 ? 10 : -10)}`);
    }
    pts.push(`${x1},${y}`);
    return pts.join(' ');
  };
  return (
    <Wrap ratio={1.86} title={title ?? (mode === 'series' ? 'ばねの直列接続' : 'ばねの並列接続')}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={16} y={30} width={14} height={98} fill={C.dark} />
        {mode === 'series' ? (
          <G>
            <Polyline1 points={zig(30, 140, 78)} color={C.blue} />
            <SvgText x={85} y={56} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">k₁</SvgText>
            <Polyline1 points={zig(140, 250, 78)} color={C.green} />
            <SvgText x={195} y={56} fontSize={10} fill={C.green} fontWeight="bold" textAnchor="middle">k₂</SvgText>
            <Rect x={250} y={60} width={34} height={36} fill="#FFE0B2" stroke={C.orange} strokeWidth={2} />
          </G>
        ) : (
          <G>
            <Polyline1 points={zig(30, 220, 50)} color={C.blue} />
            <SvgText x={120} y={30} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">k₁</SvgText>
            <Polyline1 points={zig(30, 220, 108)} color={C.green} />
            <SvgText x={120} y={132} fontSize={10} fill={C.green} fontWeight="bold" textAnchor="middle">k₂</SvgText>
            <Line x1={220} y1={40} x2={220} y2={118} stroke={C.dark} strokeWidth={2} />
            <Rect x={220} y={60} width={34} height={36} fill="#FFE0B2" stroke={C.orange} strokeWidth={2} />
          </G>
        )}
        <SvgText x={150} y={146} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {mode === 'series' ? '1／k＝1／k₁＋1／k₂（直列は抵抗の並列と同じ考え方）' : 'k＝k₁＋k₂（並列は単純に足す）'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

function Polyline1({ points, color }: { points: string; color: string }) {
  const pts = points.split(' ').map(p => {
    const [x, y] = p.split(',').map(Number);
    return { x, y };
  });
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) d += ` L ${pts[i].x} ${pts[i].y}`;
  return <Path d={d} stroke={color} strokeWidth={2.4} fill="none" />;
}

/* ══════════════════════════════════════════
   応力ひずみ線図（軟鋼）
   ══════════════════════════════════════════ */
export function StressStrainCurve({ title = '軟鋼の応力ひずみ線図' }: { title?: string }) {
  const x0 = 40, y0 = 130;
  const pts: { x: number; y: number; label: string; color: string }[] = [
    { x: x0, y: y0, label: '', color: C.dark },
    { x: x0 + 50, y: y0 - 60, label: '比例限度', color: C.blue },
    { x: x0 + 58, y: y0 - 66, label: '弾性限度', color: C.green },
    { x: x0 + 70, y: y0 - 92, label: '上降伏点', color: C.orange },
    { x: x0 + 90, y: y0 - 84, label: '下降伏点', color: C.orange },
    { x: x0 + 170, y: y0 - 104, label: '引張強さ', color: C.red },
    { x: x0 + 220, y: y0 - 90, label: '破断点', color: C.purple },
  ];
  const path = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  return (
    <Wrap ratio={1.5} title={title}>
      <Svg viewBox="0 0 300 180" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={286} y2={y0} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={x0} y1={y0} x2={x0} y2={16} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={180} y={y0 + 16} fontSize={10} fill={C.dark} textAnchor="middle">ひずみ ε →</SvgText>
        <SvgText x={10} y={60} fontSize={10} fill={C.dark}>応力σ</SvgText>
        <Path d={path} stroke={C.dark} strokeWidth={2.6} fill="none" />
        {pts.slice(1).map((p, i) => (
          <G key={i}>
            <Circle cx={p.x} cy={p.y} r={3.6} fill={p.color} />
            <SvgText x={p.x + (i >= 4 ? -4 : 6)} y={p.y - 6} fontSize={8.5} fill={p.color} fontWeight="bold" textAnchor={i >= 4 ? 'end' : 'start'}>
              {p.label}
            </SvgText>
          </G>
        ))}
        <SvgText x={150} y={168} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          比例限度までσ＝Eε。弾性限度を超えると永久ひずみが残る
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   座屈（オイラーの座屈荷重）
   ══════════════════════════════════════════ */
export function BucklingColumn({ title = '柱の座屈（オイラーの公式）' }: { title?: string }) {
  const x0 = 150, y0 = 140, y1 = 20;
  return (
    <Wrap ratio={1.25} title={title}>
      <Svg viewBox="0 0 300 220" width="100%" height="100%">
        <Line x1={x0 - 60} y1={y0} x2={x0 + 60} y2={y0} stroke={C.dark} strokeWidth={3} />
        <Line x1={x0 - 60} y1={y1} x2={x0 + 60} y2={y1} stroke={C.dark} strokeWidth={3} />
        <Path d={`M ${x0} ${y0} Q ${x0 + 46} ${(y0 + y1) / 2} ${x0} ${y1}`} stroke={C.blue} strokeWidth={3.2} fill="none" />
        <Line x1={x0} y1={y0} x2={x0} y2={y1} stroke={C.light} strokeWidth={1.2} strokeDasharray="4 3" />
        <Arrow x1={x0} y1={y0 + 30} x2={x0} y2={y0 + 4} color={C.red} w={2.8} />
        <SvgText x={x0 + 10} y={y0 + 26} fontSize={11} fill={C.red} fontWeight="bold">Pcr</SvgText>
        <Arrow x1={x0} y1={y1 - 30} x2={x0} y2={y1 - 4} color={C.red} w={2.8} />
        <SvgText x={x0 + 10} y={y1 - 14} fontSize={11} fill={C.red} fontWeight="bold">Pcr</SvgText>
        <SvgText x={x0 + 60} y={(y0 + y1) / 2} fontSize={10} fill={C.blue} fontWeight="bold">座屈変形</SvgText>
        <SvgText x={150} y={200} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          Pcr＝π²EI／Le²（長さの2乗に反比例、細長い柱ほど座屈しやすい）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   薄肉円筒容器の内圧応力（周方向・軸方向）
   ══════════════════════════════════════════ */
export function PressureVesselStress({ dir = 'hoop', title }: { dir?: 'hoop' | 'axial'; title?: string }) {
  const cx = 150, cy = 80;
  return (
    <Wrap ratio={1.86} title={title ?? (dir === 'hoop' ? '薄肉円筒容器の周方向応力' : '薄肉円筒容器の軸方向応力')}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={70} y={40} width={160} height={80} fill="#E3F2FD" stroke={C.dark} strokeWidth={2.4} rx={6} />
        <Line x1={102} y1={40} x2={102} y2={120} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        <Line x1={198} y1={40} x2={198} y2={120} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        {dir === 'hoop' ? (
          <G>
            <Arrow x1={cx} y1={60} x2={cx} y2={30} color={C.red} w={2.6} />
            <Arrow x1={cx} y1={100} x2={cx} y2={130} color={C.red} w={2.6} />
            <SvgText x={cx + 10} y={26} fontSize={10} fill={C.red} fontWeight="bold">σθ（周方向）</SvgText>
            <SvgText x={150} y={140} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">σθ＝pd／2t（軸方向応力の2倍）</SvgText>
          </G>
        ) : (
          <G>
            <Arrow x1={78} y1={80} x2={48} y2={80} color={C.blue} w={2.6} />
            <Arrow x1={222} y1={80} x2={252} y2={80} color={C.blue} w={2.6} />
            <SvgText x={252} y={70} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="end">σz（軸方向）</SvgText>
            <SvgText x={150} y={140} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">σz＝pd／4t（周方向応力の2分の1）</SvgText>
          </G>
        )}
        <SvgText x={150} y={24} fontSize={9.5} fill={C.dark} textAnchor="middle">内圧 p</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   ポアソン比（軸方向の伸びと横方向の収縮）
   ══════════════════════════════════════════ */
export function PoissonRatio({ title = 'ポアソン比' }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={90} y={54} width={80} height={50} fill="none" stroke={C.light} strokeWidth={1.4} strokeDasharray="4 3" />
        <Rect x={78} y={60} width={108} height={38} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <Arrow x1={170} y1={79} x2={200} y2={79} color={C.red} w={2.4} />
        <Arrow x1={78} y1={79} x2={48} y2={79} color={C.red} w={2.4} />
        <SvgText x={150} y={44} fontSize={10} fill={C.red} textAnchor="middle" fontWeight="bold">軸方向ひずみ ε（伸び）</SvgText>
        <Arrow x1={132} y1={60} x2={132} y2={34} color={C.green} w={2} />
        <Arrow x1={132} y1={98} x2={132} y2={124} color={C.green} w={2} />
        <SvgText x={210} y={94} fontSize={10} fill={C.green} fontWeight="bold">横方向ひずみ ε'（収縮）</SvgText>
        <SvgText x={150} y={146} fontSize={10.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ν＝ε'（横）／ε（縦）（鋼は約0.3）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   クリープ曲線（高温・一定応力下のひずみ増加）
   ══════════════════════════════════════════ */
export function CreepCurve({ title = 'クリープ曲線' }: { title?: string }) {
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Line x1={40} y1={128} x2={286} y2={128} stroke={C.dark} strokeWidth={1.7} />
        <Line x1={40} y1={128} x2={40} y2={18} stroke={C.dark} strokeWidth={1.7} />
        <SvgText x={163} y={146} fontSize={10} fill={C.dark} textAnchor="middle">時間 →</SvgText>
        <SvgText x={10} y={70} fontSize={10} fill={C.dark}>ひずみ</SvgText>
        <Path d="M 46 118 Q 70 70 110 62 Q 180 50 230 70 Q 260 90 278 24" stroke={C.red} strokeWidth={2.8} fill="none" />
        <Line x1={110} y1={128} x2={110} y2={14} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        <Line x1={230} y1={128} x2={230} y2={14} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={76} y={132} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">1次（減速）</SvgText>
        <SvgText x={170} y={132} fontSize={9} fill={C.green} textAnchor="middle" fontWeight="bold">2次（定常）</SvgText>
        <SvgText x={258} y={132} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">3次（加速→破断）</SvgText>
        <SvgText x={150} y={162} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          高温下で一定の応力を受け続け、時間とともにひずみが増加
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   鉄の同素変態（α鉄BCC／γ鉄FCC）
   ══════════════════════════════════════════ */
export function IronAllotropy({ title = '鉄の同素変態' }: { title?: string }) {
  const cube = (x: number, y: number, color: string, extra: 'center' | 'face') => (
    <G>
      <Polygon points={`${x},${y} ${x + 50},${y} ${x + 62},${y - 14} ${x + 12},${y - 14}`} fill="none" stroke={color} strokeWidth={1.6} />
      <Polygon points={`${x},${y} ${x},${y - 50} ${x + 12},${y - 64} ${x + 12},${y - 14}`} fill="none" stroke={color} strokeWidth={1.6} />
      <Rect x={x} y={y - 50} width={50} height={50} fill="none" stroke={color} strokeWidth={1.6} />
      {[[x, y], [x + 50, y], [x, y - 50], [x + 50, y - 50], [x + 12, y - 14], [x + 62, y - 14], [x + 12, y - 64], [x + 62, y - 64]].map((p, i) => (
        <Circle key={i} cx={p[0]} cy={p[1]} r={4} fill={color} />
      ))}
      {extra === 'center' ? <Circle cx={x + 25} cy={y - 25} r={5} fill={C.red} /> : null}
      {extra === 'face' ? (
        <G>
          <Circle cx={x + 25} cy={y - 7} r={4} fill={C.red} />
          <Circle cx={x + 25} cy={y - 50 + 7} r={4} fill={C.red} />
          <Circle cx={x + 37} cy={y - 25} r={4} fill={C.red} />
        </G>
      ) : null}
    </G>
  );
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        {cube(30, 134, C.blue, 'center')}
        <SvgText x={60} y={148} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">常温 α鉄（BCC）</SvgText>
        <Arrow x1={130} y1={90} x2={180} y2={90} color={C.orange} w={2.4} />
        <SvgText x={155} y={82} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">加熱</SvgText>
        {cube(200, 134, C.red, 'face')}
        <SvgText x={230} y={148} fontSize={10} fill={C.red} textAnchor="middle" fontWeight="bold">高温 γ鉄（FCC）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   円運動の向心力
   ══════════════════════════════════════════ */
export function CircularMotion({ title = '等速円運動の向心力' }: { title?: string }) {
  const cx = 150, cy = 80, r = 54;
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Circle cx={cx} cy={cy} r={r} fill="none" stroke={C.light} strokeWidth={1.6} strokeDasharray="5 4" />
        <Circle cx={cx + r} cy={cy} r={6} fill={C.orange} />
        <Arrow x1={cx + r} y1={cy} x2={cx} y2={cy} color={C.red} w={2.8} />
        <SvgText x={cx + r / 2} y={cy - 8} fontSize={10.5} fill={C.red} fontWeight="bold" textAnchor="middle">向心力 F＝mv²／r</SvgText>
        <Arrow x1={cx + r} y1={cy} x2={cx + r} y2={cy - 40} color={C.blue} w={2.4} />
        <SvgText x={cx + r + 6} y={cy - 30} fontSize={10} fill={C.blue} fontWeight="bold">v（接線方向）</SvgText>
        <Line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={C.gray} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={cx + r / 2} y={cy + 16} fontSize={9.5} fill={C.gray} textAnchor="middle">r</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          速度は2乗、半径は反比例で効く
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   直径と断面積・応力の関係
   ══════════════════════════════════════════ */
export function DiameterAreaCompare({ title = '直径と応力の関係' }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Circle cx={70} cy={80} r={26} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={70} y={84} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">d</SvgText>
        <SvgText x={70} y={118} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">A（応力σ）</SvgText>
        <Circle cx={210} cy={80} r={52} fill="#FFE0B2" stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={210} y={84} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">2d</SvgText>
        <SvgText x={210} y={142} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">4A（応力σ／4）</SvgText>
        <Arrow x1={100} y1={80} x2={154} y2={80} color={C.gray} w={1.8} />
        <SvgText x={150} y={146} fontSize={10} fill={C.red} textAnchor="middle" fontWeight="bold">
          直径n倍なら面積n²倍、応力は1／n²
        </SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1A2A44', marginBottom: 4 },
  note: { fontSize: 11.5, color: '#555', marginTop: 8, marginHorizontal: 4, lineHeight: 18, fontWeight: '500' },
});
