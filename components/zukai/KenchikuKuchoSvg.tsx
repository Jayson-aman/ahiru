import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G, Ellipse } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 建築設備士「空調・換気設備」科目専用のSVG図解部品。
 * 湿り空気線図・冷凍サイクル(p-h線図)・換気方式比較・システム系統図など、
 * 空調分野に頻出する図解パターンを汎用パラメータ化コンポーネントとして提供する。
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

/* ══════════════════════════════════════════════════════════
   1. 湿り空気線図（h-x線図）— 空調科目で最頻出の汎用プリミティブ
   横軸：乾球温度[℃]　縦軸：絶対湿度[g/kg(DA)]
   ══════════════════════════════════════════════════════════ */

const PSY_T0 = -10, PSY_T1 = 45, PSY_X0 = 0, PSY_X1 = 28;
const PX0 = 34, PX1 = 290, PY0 = 18, PY1 = 150; // plot area in viewBox 0 0 320 176

/** 飽和水蒸気圧[Pa]（Magnus近似） */
function pws(tC: number): number {
  return 611.2 * Math.exp((17.62 * tC) / (243.12 + tC));
}
/** 絶対湿度[g/kg(DA)]（全圧101325Pa、RH[%]指定） */
function humidityAt(tC: number, rhPct: number): number {
  const p = (rhPct / 100) * pws(tC);
  return (622 * p) / (101325 - p);
}
function psyPx(t: number): number { return PX0 + ((t - PSY_T0) / (PSY_T1 - PSY_T0)) * (PX1 - PX0); }
function psyPy(x: number): number { return PY1 - ((x - PSY_X0) / (PSY_X1 - PSY_X0)) * (PY1 - PY0); }

export type PsyPoint = { t: number; rh?: number; x?: number; label?: string; color?: string; dy?: number };
export type PsyProcess = { from: number; to: number; color?: string; label?: string; dashed?: boolean };

/** 湿り空気線図（h-x線図）：飽和曲線＋状態点＋状態変化ベクトルを描く汎用プリミティブ */
export function PsychChart({
  points,
  processes,
  title = '湿り空気線図（h-x線図）',
  note,
}: {
  points: PsyPoint[];
  processes?: PsyProcess[];
  title?: string;
  note?: string;
}) {
  const resolved = points.map(p => ({
    ...p,
    x: p.x ?? humidityAt(p.t, p.rh ?? 100),
  }));
  const satPts: string[] = [];
  for (let t = PSY_T0; t <= PSY_T1; t += 1) {
    satPts.push(`${psyPx(t)},${psyPy(Math.min(PSY_X1, humidityAt(t, 100)))}`);
  }
  const rhLines = [60, 40, 20];
  return (
    <Wrap ratio={320 / 190} title={title} note={note}>
      <Svg viewBox="0 0 320 190" width="100%" height="100%">
        {/* 軸 */}
        <Arrow x1={PX0} y1={PY1} x2={PX1 + 6} y2={PY1} color={C.dark} w={1.4} />
        <Arrow x1={PX0} y1={PY1} x2={PX0} y2={PY0 - 4} color={C.dark} w={1.4} />
        <SvgText x={PX1 + 2} y={PY1 + 15} fontSize={9} fill={C.dark} textAnchor="end">乾球温度[℃]</SvgText>
        <SvgText x={PX0 - 2} y={PY0 - 6} fontSize={9} fill={C.dark} textAnchor="start">絶対湿度[g/kg]</SvgText>
        {/* 相対湿度の目安曲線（薄色） */}
        {rhLines.map(rh => {
          const pts: string[] = [];
          for (let t = PSY_T0; t <= PSY_T1; t += 2) {
            pts.push(`${psyPx(t)},${psyPy(Math.min(PSY_X1, humidityAt(t, rh)))}`);
          }
          return <Path key={rh} d={`M ${pts.join(' L ')}`} stroke={C.light} strokeWidth={0.9} strokeDasharray="2 3" fill="none" />;
        })}
        {/* 飽和曲線（100%RH） */}
        <Path d={`M ${satPts.join(' L ')}`} stroke={C.blue} strokeWidth={2.2} fill="none" />
        <SvgText x={psyPx(30)} y={psyPy(humidityAt(30, 100)) - 6} fontSize={8.5} fill={C.blue} fontWeight="bold">飽和曲線(100%RH)</SvgText>

        {/* 状態変化ベクトル */}
        {(processes ?? []).map((pr, i) => {
          const a = resolved[pr.from], b = resolved[pr.to];
          if (!a || !b) return null;
          const x1 = psyPx(a.t), y1 = psyPy(Math.min(PSY_X1, a.x!));
          const x2 = psyPx(b.t), y2 = psyPy(Math.min(PSY_X1, b.x!));
          const col = pr.color ?? C.orange;
          return (
            <G key={i}>
              {pr.dashed ? (
                <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={1.8} strokeDasharray="4 3" />
              ) : (
                <Arrow x1={x1} y1={y1} x2={x2} y2={y2} color={col} w={1.8} />
              )}
              {pr.label ? (
                <SvgText x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} fontSize={8.5} fill={col} fontWeight="bold" textAnchor="middle">{pr.label}</SvgText>
              ) : null}
            </G>
          );
        })}

        {/* 状態点 */}
        {resolved.map((p, i) => {
          const px = psyPx(p.t), py = psyPy(Math.min(PSY_X1, p.x!));
          const col = p.color ?? C.red;
          return (
            <G key={i}>
              <Circle cx={px} cy={py} r={3.4} fill={col} stroke="#FFFFFF" strokeWidth={1} />
              {p.label ? (
                <SvgText x={px + 5} y={py + (p.dy ?? -6)} fontSize={9} fill={col} fontWeight="bold">{p.label}</SvgText>
              ) : null}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   2. 冷凍サイクル p-h線図（モリエル線図）
   ══════════════════════════════════════════════════════════ */

/** 蒸気圧縮式冷凍サイクルのp-h線図（モリエル線図）。圧縮→凝縮→膨張→蒸発の4過程を示す */
export function MollierCycle({
  title = '蒸気圧縮冷凍サイクル（p-h線図）',
  note,
  labels = { c1: '蒸発器出口\n(圧縮機吸込)', c2: '圧縮機吐出\n(凝縮器入口)', c3: '凝縮器出口\n(膨張弁入口)', c4: '蒸発器入口' },
}: { title?: string; note?: string; labels?: { c1: string; c2: string; c3: string; c4: string } }) {
  // ドーム（飽和曲線）の簡易形状
  const domeL = 'M 70,40 Q 95,120 150,150 Q 130,100 112,70 Q 95,48 70,40';
  const domeR = 'M 150,150 Q 205,120 230,40';
  const p1 = { x: 150, y: 150 }; // 蒸発器出口＝圧縮機吸込（低圧・飽和蒸気）
  const p2 = { x: 232, y: 55 };  // 圧縮機吐出（高圧・過熱蒸気）
  const p3 = { x: 150, y: 55 };  // 凝縮器出口（高圧・飽和液）
  const p4 = { x: 150, y: 150 }; // 蒸発器入口（低圧・膨張後、h同じ）
  const p4x = { x: 150, y: 150 };
  return (
    <Wrap ratio={300 / 178} title={title} note={note}>
      <Svg viewBox="0 0 300 178" width="100%" height="100%">
        <Arrow x1={30} y1={160} x2={280} y2={160} color={C.dark} w={1.4} />
        <Arrow x1={30} y1={160} x2={30} y2={16} color={C.dark} w={1.4} />
        <SvgText x={282} y={158} fontSize={9} fill={C.dark} textAnchor="end">エンタルピ h</SvgText>
        <SvgText x={16} y={20} fontSize={9} fill={C.dark}>圧力 p</SvgText>
        {/* 飽和ドーム */}
        <Path d={domeL} stroke={C.light} strokeWidth={1.6} fill="none" />
        <Path d={domeR} stroke={C.light} strokeWidth={1.6} fill="none" />
        <SvgText x={150} y={168} fontSize={8} fill={C.gray} textAnchor="middle">湿り蒸気域（ドーム内）</SvgText>

        {/* 高圧線・低圧線 */}
        <Line x1={30} y1={55} x2={280} y2={55} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
        <Line x1={30} y1={120} x2={280} y2={120} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={32} y={51} fontSize={8} fill={C.gray}>高圧 PH</SvgText>
        <SvgText x={32} y={116} fontSize={8} fill={C.gray}>低圧 PL</SvgText>

        {/* 1→2 圧縮（断熱圧縮、やや右上がり曲線） */}
        <Path d={`M ${p1.x},${p1.y} Q ${p1.x + 50},${p1.y - 60} ${p2.x},${p2.y}`} stroke={C.red} strokeWidth={2.4} fill="none" />
        <Arrow x1={(p1.x + p2.x) / 2 + 30} y1={75} x2={p2.x - 4} y2={p2.y + 2} color={C.red} w={0} />
        <SvgText x={(p1.x + p2.x) / 2 + 18} y={95} fontSize={9} fill={C.red} fontWeight="bold">①圧縮</SvgText>

        {/* 2→3 凝縮（高圧一定、左へ） */}
        <Arrow x1={p2.x} y1={p2.y} x2={p3.x + 2} y2={p3.y} color={C.orange} w={1.8} />
        <SvgText x={(p2.x + p3.x) / 2} y={p3.y - 6} fontSize={9} fill={C.orange} fontWeight="bold">②凝縮</SvgText>

        {/* 3→4 膨張（エンタルピ一定、下へ） */}
        <Arrow x1={p3.x} y1={p3.y} x2={p4.x} y2={p4.y - 2} color={C.purple} w={1.8} />
        <SvgText x={p3.x + 6} y={(p3.y + p4.y) / 2} fontSize={9} fill={C.purple} fontWeight="bold">③膨張</SvgText>

        {/* 4→1 蒸発（低圧一定、右へ） */}
        <Arrow x1={p4.x - 60} y1={p1.y} x2={p1.x - 2} y2={p1.y} color={C.blue} w={1.8} />
        <SvgText x={p1.x - 50} y={p1.y + 14} fontSize={9} fill={C.blue} fontWeight="bold">④蒸発</SvgText>

        <Circle cx={p1.x} cy={p1.y} r={3.2} fill={C.dark} />
        <Circle cx={p2.x} cy={p2.y} r={3.2} fill={C.dark} />
        <Circle cx={p3.x} cy={p3.y} r={3.2} fill={C.dark} />
        <SvgText x={p1.x + 4} y={p1.y + 16} fontSize={7.5} fill={C.dark}>{labels.c1}</SvgText>
        <SvgText x={p2.x + 4} y={p2.y - 4} fontSize={7.5} fill={C.dark}>{labels.c2}</SvgText>
        <SvgText x={p3.x - 70} y={p3.y - 4} fontSize={7.5} fill={C.dark}>{labels.c3}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   3. 設備サイクル（吸収式冷凍機・氷蓄熱・排熱回収など、箱＋矢印で
      閉じたサイクルを示す汎用プリミティブ）
   ══════════════════════════════════════════════════════════ */

export function EquipmentCycle({
  nodes,
  title,
  note,
}: { nodes: { label: string; sub?: string; color?: string }[]; title?: string; note?: string }) {
  const n = nodes.length;
  const cx = 150, cy = 90, rx = 108, ry = 62;
  const pos = nodes.map((_, i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang) };
  });
  return (
    <Wrap ratio={300 / 190} title={title} note={note}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        {pos.map((p, i) => {
          const q = pos[(i + 1) % n];
          const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
          const dx = q.x - p.x, dy = q.y - p.y;
          const len = Math.sqrt(dx * dx + dy * dy) || 1;
          const ux = dx / len, uy = dy / len;
          const ax1 = p.x + ux * 30, ay1 = p.y + uy * 16;
          const ax2 = q.x - ux * 30, ay2 = q.y - uy * 16;
          return <Arrow key={i} x1={ax1} y1={ay1} x2={ax2} y2={ay2} color={C.gray} w={1.6} />;
        })}
        {pos.map((p, i) => {
          const nd = nodes[i];
          const col = nd.color ?? C.blue;
          return (
            <G key={i}>
              <Rect x={p.x - 46} y={p.y - 18} width={92} height={36} fill="#FFFFFF" stroke={col} strokeWidth={2} rx={6} />
              <SvgText x={p.x} y={p.y - 2} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{nd.label}</SvgText>
              {nd.sub ? <SvgText x={p.x} y={p.y + 11} fontSize={7.5} fill={C.gray} textAnchor="middle">{nd.sub}</SvgText> : null}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   4. 分岐型システム系統図（AHU・熱源 → 主管/主ダクト → 複数末端機器）
   ══════════════════════════════════════════════════════════ */

export function BranchSystemFlow({
  source,
  branches,
  controller,
  title,
  note,
  mainLabel,
}: {
  source: { label: string; sub?: string };
  branches: { label: string; sub?: string }[];
  controller?: { label: string };
  title?: string;
  note?: string;
  mainLabel?: string;
}) {
  const n = branches.length;
  const W = 300;
  const bw = Math.min(78, (W - 24 - (n - 1) * 10) / n);
  const gap = n > 1 ? (W - 24 - n * bw) / (n - 1) : 0;
  const H = controller ? 168 : 146;
  const mainY = 56;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={10} y={16} width={88} height={40} fill="#E8F0FB" stroke={C.blue} strokeWidth={2} rx={6} />
        <SvgText x={54} y={34} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{source.label}</SvgText>
        {source.sub ? <SvgText x={54} y={47} fontSize={7.5} fill={C.gray} textAnchor="middle">{source.sub}</SvgText> : null}

        <Line x1={98} y1={mainY} x2={W - 14} y2={mainY} stroke={C.dark} strokeWidth={2.4} />
        {mainLabel ? <SvgText x={(98 + W - 14) / 2} y={mainY - 6} fontSize={8} fill={C.dark} textAnchor="middle">{mainLabel}</SvgText> : null}

        {branches.map((b, i) => {
          const x = 12 + i * (bw + gap);
          const topY = mainY + 18;
          return (
            <G key={i}>
              <Arrow x1={x + bw / 2} y1={mainY} x2={x + bw / 2} y2={topY} color={C.gray} w={1.4} />
              <Rect x={x} y={topY} width={bw} height={38} fill="#FFFFFF" stroke={C.green} strokeWidth={1.8} rx={5} />
              <SvgText x={x + bw / 2} y={topY + 16} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">{b.label}</SvgText>
              {b.sub ? <SvgText x={x + bw / 2} y={topY + 29} fontSize={7} fill={C.gray} textAnchor="middle">{b.sub}</SvgText> : null}
              {controller ? (
                <Line x1={x + bw / 2} y1={topY + 38} x2={x + bw / 2} y2={H - 30} stroke={C.orange} strokeWidth={1} strokeDasharray="3 2" />
              ) : null}
            </G>
          );
        })}
        {controller ? (
          <G>
            <Rect x={W / 2 - 60} y={H - 28} width={120} height={22} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={5} />
            <SvgText x={W / 2} y={H - 13} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">{controller.label}</SvgText>
          </G>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 二重ダクト方式：冷風・温風の2系統が各室のミキシングボックスで混合される */
export function DualDuctFlow({ title = '二重ダクト方式の系統図', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={300 / 170} title={title} note={note}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={8} y={14} width={70} height={50} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={6} />
        <SvgText x={43} y={36} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">AHU</SvgText>
        <SvgText x={43} y={49} fontSize={8} fill={C.blue} textAnchor="middle">冷却コイル</SvgText>
        <Rect x={8} y={70} width={70} height={50} fill="#FFEBEE" stroke={C.red} strokeWidth={2} rx={6} />
        <SvgText x={43} y={92} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">AHU</SvgText>
        <SvgText x={43} y={105} fontSize={8} fill={C.red} textAnchor="middle">加熱コイル</SvgText>

        <Line x1={78} y1={32} x2={220} y2={32} stroke={C.blue} strokeWidth={4} />
        <SvgText x={150} y={24} fontSize={8} fill={C.blue} textAnchor="middle">冷風ダクト</SvgText>
        <Line x1={78} y1={100} x2={220} y2={100} stroke={C.red} strokeWidth={4} />
        <SvgText x={150} y={116} fontSize={8} fill={C.red} textAnchor="middle">温風ダクト</SvgText>

        <Rect x={224} y={48} width={62} height={36} fill="#FFFFFF" stroke={C.purple} strokeWidth={2} rx={5} />
        <SvgText x={255} y={62} fontSize={8} fill={C.purple} fontWeight="bold" textAnchor="middle">ミキシング</SvgText>
        <SvgText x={255} y={74} fontSize={8} fill={C.purple} fontWeight="bold" textAnchor="middle">ボックス</SvgText>
        <Arrow x1={220} y1={32} x2={238} y2={50} color={C.blue} w={1.6} />
        <Arrow x1={220} y1={100} x2={238} y2={82} color={C.red} w={1.6} />
        <Arrow x1={255} y1={84} x2={255} y2={140} color={C.dark} w={1.6} />
        <SvgText x={255} y={152} fontSize={8} fill={C.dark} textAnchor="middle">室内へ（混合空気）</SvgText>
        <SvgText x={150} y={160} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 冷風と温風を常時送り混合比で温度調整→搬送エネルギーが大きい
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   5. 第1種・第2種・第3種換気方式の比較
   ══════════════════════════════════════════════════════════ */

export function VentilationMethodTypes({ title = '換気方式の分類（第1種〜第3種）', note }:
  { title?: string; note?: string }) {
  const panel = (x: number, name: string, supply: 'fan' | 'natural', exhaust: 'fan' | 'natural', pressure: string, col: string) => (
    <G>
      <Rect x={x} y={22} width={90} height={92} fill="#FAFCFE" stroke={C.dark} strokeWidth={1.6} rx={4} />
      <SvgText x={x + 45} y={16} fontSize={10} fill={col} textAnchor="middle" fontWeight="bold">{name}</SvgText>
      {/* 給気側（左） */}
      {supply === 'fan' ? (
        <>
          <Rect x={x + 6} y={48} width={18} height={18} fill={C.blue} rx={3} />
          <SvgText x={x + 15} y={60} fontSize={7} fill="#FFF" textAnchor="middle">F</SvgText>
        </>
      ) : (
        <Rect x={x + 6} y={52} width={18} height={10} fill="none" stroke={C.blue} strokeWidth={1.6} />
      )}
      <Arrow x1={x + 28} y1={57} x2={x + 40} y2={57} color={C.blue} w={1.6} />
      <SvgText x={x + 15} y={76} fontSize={7} fill={C.blue} textAnchor="middle">給気</SvgText>
      {/* 排気側（右） */}
      {exhaust === 'fan' ? (
        <>
          <Rect x={x + 66} y={48} width={18} height={18} fill={C.red} rx={3} />
          <SvgText x={x + 75} y={60} fontSize={7} fill="#FFF" textAnchor="middle">F</SvgText>
        </>
      ) : (
        <Rect x={x + 66} y={52} width={18} height={10} fill="none" stroke={C.red} strokeWidth={1.6} />
      )}
      <Arrow x1={x + 52} y1={57} x2={x + 64} y2={57} color={C.red} w={1.6} />
      <SvgText x={x + 75} y={76} fontSize={7} fill={C.red} textAnchor="middle">排気</SvgText>
      <SvgText x={x + 45} y={104} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">{pressure}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={300 / 150} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {panel(5, '第1種換気', 'fan', 'fan', '室内圧：給排気バランス', C.green)}
        {panel(105, '第2種換気', 'fan', 'natural', '室内圧：正圧(+)', C.orange)}
        {panel(205, '第3種換気', 'natural', 'fan', '室内圧：負圧(−)', C.purple)}
        <SvgText x={150} y={140} fontSize={8.5} fill={C.gray} textAnchor="middle">■＝機械（ファン）　□＝自然（給排気口）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   6. 断面図系（温度差換気・コールドドラフト・置換換気など）
   ══════════════════════════════════════════════════════════ */

/** 温度差換気（重力換気・スタック効果）の原理断面図 */
export function StackEffectSection({ title = '温度差換気（スタック効果）の原理', note }:
  { title?: string; note?: string }) {
  return (
    <Wrap ratio={260 / 190} title={title} note={note}>
      <Svg viewBox="0 0 260 190" width="100%" height="100%">
        <Rect x={60} y={16} width={120} height={150} fill="#FDF6EC" stroke={C.dark} strokeWidth={2} />
        <Rect x={100} y={16} width={16} height={10} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.3} />
        <Rect x={100} y={156} width={16} height={-10} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.3} />
        <Rect x={95} y={146} width={26} height={10} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.3} />
        <Line x1={60} y1={90} x2={180} y2={90} stroke={C.red} strokeWidth={1.4} strokeDasharray="5 3" />
        <SvgText x={184} y={94} fontSize={9} fill={C.red} fontWeight="bold">中性帯(NPL)</SvgText>
        <Arrow x1={108} y1={26} x2={108} y2={4} color={C.red} w={1.8} />
        <SvgText x={120} y={14} fontSize={8.5} fill={C.red}>室内暖気が流出</SvgText>
        <Arrow x1={108} y1={150} x2={108} y2={172} color={C.blue} w={1.8} />
        <SvgText x={120} y={180} fontSize={8.5} fill={C.blue}>外気(冷気)が流入</SvgText>
        <SvgText x={65} y={55} fontSize={8} fill={C.orange} fontWeight="bold">室内：暖かく軽い空気</SvgText>
        <SvgText x={65} y={130} fontSize={8} fill={C.blue} fontWeight="bold">下部：外気が侵入</SvgText>
        <Line x1={20} y1={16} x2={20} y2={156} stroke={C.gray} strokeWidth={1} />
        <SvgText x={14} y={90} fontSize={9} fill={C.gray} textAnchor="middle" transform="rotate(-90 14 90)">高さH</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 窓際のコールドドラフト断面図 */
export function ColdDraftSection({ title = 'コールドドラフトの発生', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={260 / 160} title={title} note={note}>
      <Svg viewBox="0 0 260 160" width="100%" height="100%">
        <Rect x={10} y={10} width={70} height={130} fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <SvgText x={45} y={28} fontSize={8} fill={C.blue} textAnchor="middle">窓(低温)</SvgText>
        <Rect x={80} y={140} width={170} height={10} fill="#ECEFF1" />
        <Path d="M 45,40 Q 40,80 70,110 Q 110,130 180,135" stroke={C.purple} strokeWidth={2.2} fill="none" />
        <Arrow x1={70} y1={108} x2={75} y2={118} color={C.purple} w={1.6} />
        <Arrow x1={160} y1={131} x2={190} y2={135} color={C.purple} w={1.6} />
        <SvgText x={120} y={70} fontSize={8.5} fill={C.purple} fontWeight="bold">冷えた空気が下降し</SvgText>
        <SvgText x={120} y={84} fontSize={8.5} fill={C.purple} fontWeight="bold">床面に沿って室内側へ</SvgText>
        <SvgText x={150} y={20} fontSize={8.5} fill={C.orange} fontWeight="bold">⚠ ペリメーター部の不快感・結露の原因</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 置換換気（ディスプレイスメント）の原理断面図 */
export function DisplacementVentSection({ title = '置換換気の原理', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={280 / 170} title={title} note={note}>
      <Svg viewBox="0 0 280 170" width="100%" height="100%">
        <Rect x={20} y={14} width={240} height={130} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
        <Rect x={20} y={104} width={240} height={40} fill="#E3F2FD" opacity={0.7} />
        <Rect x={20} y={64} width={240} height={40} fill="#FFF8E1" opacity={0.7} />
        <Rect x={20} y={14} width={240} height={50} fill="#FFEBEE" opacity={0.6} />
        <SvgText x={30} y={128} fontSize={8} fill={C.blue} fontWeight="bold">低温・清浄（下部）</SvgText>
        <SvgText x={30} y={28} fontSize={8} fill={C.red} fontWeight="bold">高温・汚染（上部）</SvgText>
        <Rect x={28} y={122} width={16} height={18} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={36} y={148} fontSize={7} fill={C.blue} textAnchor="middle">低速給気</SvgText>
        <Arrow x1={44} y1={131} x2={60} y2={131} color={C.blue} w={1.5} />
        <Ellipse cx={150} cy={116} rx={10} ry={26} fill="#FFCDD2" opacity={0.7} />
        <SvgText x={150} y={118} fontSize={8} fill={C.dark} textAnchor="middle">熱源</SvgText>
        <Path d="M 150,92 Q 150,50 150,20" stroke={C.red} strokeWidth={2} fill="none" />
        <Arrow x1={150} y1={30} x2={150} y2={16} color={C.red} w={1.6} />
        <Rect x={236} y={14} width={16} height={14} fill="#FFFFFF" stroke={C.red} strokeWidth={1.6} />
        <SvgText x={244} y={8} fontSize={7} fill={C.red} textAnchor="middle">天井排気</SvgText>
        <Arrow x1={220} y1={20} x2={234} y2={20} color={C.red} w={1.5} />
        <SvgText x={150} y={160} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">
          熱源の上昇気流が汚染質を天井排気口へ運ぶ（温度・汚染質の成層化）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   7. 2〜3パネルの平面・断面比較図（汎用）
   ══════════════════════════════════════════════════════════ */

export type ScenePanel = { label: string; color?: string; render: (x: number, w: number) => React.ReactNode };

export function PanelsRow({
  panels,
  title,
  note,
  panelW = 140,
  H = 150,
}: { panels: ScenePanel[]; title?: string; note?: string; panelW?: number; H?: number }) {
  const gap = 10;
  const W = panels.length * panelW + (panels.length - 1) * gap + 12;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {panels.map((p, i) => {
          const x = 6 + i * (panelW + gap);
          const col = p.color ?? C.blue;
          return (
            <G key={i}>
              <Rect x={x} y={20} width={panelW} height={H - 30} fill="#FAFCFE" stroke={col} strokeWidth={1.6} rx={5} />
              <SvgText x={x + panelW / 2} y={13} fontSize={10} fill={col} fontWeight="bold" textAnchor="middle">{p.label}</SvgText>
              {p.render(x, panelW)}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 給気口・排気口のショートサーキット比較（悪い配置／良い配置） */
export function ShortCircuitCompare({ title = '給排気口の配置と気流', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={138} H={128}
      panels={[
        {
          label: '近接配置（悪例）', color: C.red,
          render: (x, w) => (
            <G>
              <Rect x={x + 10} y={34} width={w - 20} height={60} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.2} />
              <Rect x={x + 16} y={40} width={12} height={10} fill={C.blue} />
              <Rect x={x + 36} y={40} width={12} height={10} fill={C.red} />
              <Path d={`M ${x + 22},50 Q ${x + 32},62 ${x + 42},50`} stroke={C.purple} strokeWidth={2} fill="none" />
              <SvgText x={x + w / 2} y={108} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">ショートサーキット</SvgText>
              <SvgText x={x + w / 2} y={119} fontSize={7.5} fill={C.gray} textAnchor="middle">室内に換気不足域</SvgText>
            </G>
          ),
        },
        {
          label: '対角離隔配置（良例）', color: C.green,
          render: (x, w) => (
            <G>
              <Rect x={x + 10} y={34} width={w - 20} height={60} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.2} />
              <Rect x={x + 16} y={40} width={12} height={10} fill={C.blue} />
              <Rect x={x + w - 38} y={76} width={12} height={10} fill={C.red} />
              <Path d={`M ${x + 22},50 Q ${x + w / 2},80 ${x + w - 32},82`} stroke={C.purple} strokeWidth={2} fill="none" />
              <SvgText x={x + w / 2} y={108} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">室内全体を経由</SvgText>
              <SvgText x={x + w / 2} y={119} fontSize={7.5} fill={C.gray} textAnchor="middle">換気効率が高い</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** 各種フード形状（囲い型・外付け型・レシーバー型）の比較断面図 */
export function HoodCompare({ title = 'フード形状の比較', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={96} H={132}
      panels={[
        {
          label: '囲い型', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 16} y={48} width={w - 32} height={40} fill="none" stroke={C.blue} strokeWidth={2} />
              <Circle cx={x + w / 2} cy={70} r={6} fill={C.orange} />
              <Arrow x1={x + w / 2} y1={48} x2={x + w / 2} y2={34} color={C.blue} w={1.6} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.gray} textAnchor="middle">発生源を覆う</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">捕集効率：高</SvgText>
            </G>
          ),
        },
        {
          label: '外付け型', color: C.orange,
          render: (x, w) => (
            <G>
              <Rect x={x + 10} y={40} width={30} height={14} fill="none" stroke={C.orange} strokeWidth={2} />
              <Circle cx={x + w - 24} cy={70} r={6} fill={C.orange} />
              <Arrow x1={x + w - 24} y1={64} x2={x + 28} y2={48} color={C.orange} w={1.6} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.gray} textAnchor="middle">発生源の近傍に設置</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">捕集効率：中〜低</SvgText>
            </G>
          ),
        },
        {
          label: 'レシーバー型', color: C.purple,
          render: (x, w) => (
            <G>
              <Path d={`M ${x + 20},40 L ${x + w - 14},40 L ${x + w - 26},56 L ${x + 30},56 Z`} fill="none" stroke={C.purple} strokeWidth={2} />
              <Circle cx={x + w / 2} cy={76} r={6} fill={C.orange} />
              <Arrow x1={x + w / 2} y1={70} x2={x + w / 2} y2={58} color={C.purple} w={1.6} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.gray} textAnchor="middle">上昇熱気流を受ける</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">高温プロセス向け</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** 開放式／密閉式冷却塔の比較断面図 */
export function CoolingTowerCompare({ title = '冷却塔：開放式と密閉式', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={140} H={150}
      panels={[
        {
          label: '開放式', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 20} y={36} width={w - 40} height={54} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} />
              <SvgText x={x + w / 2} y={58} fontSize={7.5} fill={C.blue} textAnchor="middle">充填材</SvgText>
              <Arrow x1={x + w / 2} y1={36} x2={x + w / 2} y2={24} color={C.blue} w={1.5} />
              <SvgText x={x + w / 2} y={18} fontSize={7} fill={C.blue} textAnchor="middle">冷却水を直接散布</SvgText>
              <Rect x={x + 20} y={92} width={w - 40} height={16} fill="#B3E5FC" stroke={C.blue} strokeWidth={1.2} />
              <SvgText x={x + w / 2} y={126} fontSize={7.5} fill={C.gray} textAnchor="middle">冷却水＝外気と直接接触</SvgText>
              <SvgText x={x + w / 2} y={138} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">水質汚染リスク：高</SvgText>
            </G>
          ),
        },
        {
          label: '密閉式', color: C.green,
          render: (x, w) => (
            <G>
              <Rect x={x + 20} y={36} width={w - 40} height={54} fill="#E8F5E9" stroke={C.green} strokeWidth={1.6} />
              <Line x1={x + 30} y1={46} x2={x + w - 30} y2={46} stroke={C.green} strokeWidth={3} />
              <Line x1={x + 30} y1={58} x2={x + w - 30} y2={58} stroke={C.green} strokeWidth={3} />
              <Line x1={x + 30} y1={70} x2={x + w - 30} y2={70} stroke={C.green} strokeWidth={3} />
              <SvgText x={x + w / 2} y={88} fontSize={7} fill={C.green} textAnchor="middle">コイル内を冷却水が通る</SvgText>
              <SvgText x={x + w / 2} y={126} fontSize={7.5} fill={C.gray} textAnchor="middle">散布水はコイル外側のみ</SvgText>
              <SvgText x={x + w / 2} y={138} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">水質汚染リスク：低</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** ダブルスキンファサードの夏季／冬季の違い */
export function DoubleSkinCompare({ title = 'ダブルスキンファサード：夏季と冬季', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={130} H={160}
      panels={[
        {
          label: '夏季', color: C.red,
          render: (x, w) => (
            <G>
              <Rect x={x + 16} y={20} width={w - 32} height={110} fill="none" stroke={C.gray} strokeWidth={1.4} />
              <Line x1={x + 16 + (w - 32) * 0.4} y1={20} x2={x + 16 + (w - 32) * 0.4} y2={130} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
              <SvgText x={x + 26} y={70} fontSize={7} fill={C.gray} textAnchor="middle">外</SvgText>
              <SvgText x={x + w - 30} y={70} fontSize={7} fill={C.gray} textAnchor="middle">室内</SvgText>
              <Arrow x1={x + 16 + (w - 32) * 0.4} y1={100} x2={x + 16 + (w - 32) * 0.4} y2={26} color={C.red} w={1.8} />
              <Rect x={x + 16} y={14} width={(w - 32) * 0.4} height={10} fill="#FFCDD2" stroke={C.red} strokeWidth={1} />
              <SvgText x={x + w / 2} y={144} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">中間層の熱気を上部排気</SvgText>
            </G>
          ),
        },
        {
          label: '冬季', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 16} y={20} width={w - 32} height={110} fill="none" stroke={C.gray} strokeWidth={1.4} />
              <Rect x={x + 16} y={20} width={(w - 32) * 0.4} height={110} fill="#E3F2FD" opacity={0.7} />
              <SvgText x={x + 16 + (w - 32) * 0.2} y={70} fontSize={7} fill={C.blue} textAnchor="middle">緩衝</SvgText>
              <SvgText x={x + 16 + (w - 32) * 0.2} y={82} fontSize={7} fill={C.blue} textAnchor="middle">空間</SvgText>
              <SvgText x={x + w / 2} y={144} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">中間層が断熱層として機能</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** 外付けブラインドと室内側ブラインドの日射遮蔽比較 */
export function BlindCompare({ title = '日射遮蔽：外付けブラインドと室内側ブラインド', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={130} H={120}
      panels={[
        {
          label: '外付けブラインド', color: C.green,
          render: (x, w) => (
            <G>
              <Line x1={x + 70} y1={20} x2={x + 70} y2={100} stroke={C.gray} strokeWidth={2} />
              <Line x1={x + 46} y1={30} x2={x + 46} y2={90} stroke={C.green} strokeWidth={4} strokeDasharray="4 3" />
              <Arrow x1={x + 14} y1={50} x2={x + 42} y2={50} color={C.orange} w={1.8} />
              <SvgText x={x + 28} y={44} fontSize={7} fill={C.orange}>日射</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">ガラス透過前に遮蔽＝効果大</SvgText>
            </G>
          ),
        },
        {
          label: '室内側ブラインド', color: C.red,
          render: (x, w) => (
            <G>
              <Line x1={x + 46} y1={20} x2={x + 46} y2={100} stroke={C.gray} strokeWidth={2} />
              <Line x1={x + 70} y1={30} x2={x + 70} y2={90} stroke={C.red} strokeWidth={4} strokeDasharray="4 3" />
              <Arrow x1={x + 14} y1={50} x2={x + 42} y2={50} color={C.orange} w={1.8} />
              <SvgText x={x + 28} y={44} fontSize={7} fill={C.orange}>日射</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">ガラス透過後に遮蔽＝効果小</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   8. 平面ゾーニング図（ペリメーター・インテリア）
   ══════════════════════════════════════════════════════════ */

export function ZoningPlan({ title = '平面ゾーニング（ペリメーター・インテリア）', note }:
  { title?: string; note?: string }) {
  return (
    <Wrap ratio={300 / 220} title={title} note={note}>
      <Svg viewBox="0 0 300 220" width="100%" height="100%">
        <Rect x={20} y={20} width={260} height={160} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
        <Rect x={20} y={20} width={260} height={28} fill="#FFEBEE" opacity={0.85} />
        <Rect x={20} y={152} width={260} height={28} fill="#E3F2FD" opacity={0.85} />
        <Rect x={20} y={20} width={28} height={160} fill="#FFF3E0" opacity={0.85} />
        <Rect x={252} y={20} width={28} height={160} fill="#F1F8E9" opacity={0.85} />
        <Rect x={48} y={48} width={204} height={104} fill="#ECEFF1" opacity={0.8} />
        <SvgText x={150} y={100} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">インテリアゾーン</SvgText>
        <SvgText x={150} y={116} fontSize={8} fill={C.gray} textAnchor="middle">（外気負荷の影響小・年間冷房主体）</SvgText>
        <SvgText x={150} y={14} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">南：日射大・冬季暖房負荷大</SvgText>
        <SvgText x={150} y={204} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">北：日射小・一年中暖房寄り</SvgText>
        <SvgText x={34} y={110} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle" transform="rotate(-90 34 110)">東：午前日射</SvgText>
        <SvgText x={266} y={110} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle" transform="rotate(90 266 110)">西：午後日射</SvgText>
        <SvgText x={150} y={196} fontSize={7.5} fill={C.dark} textAnchor="middle">ペリメーターゾーン＝外壁から3〜5m、方位ごとに熱負荷特性が異なる</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   9. 汎用：複数系列の折れ線グラフ（時刻・温度・COP等）
   ══════════════════════════════════════════════════════════ */

export type CurveSeries = { label: string; color?: string; pts: { x: number; y: number }[]; dashed?: boolean };

export function MultiCurveChart({
  curves,
  xLabel,
  yLabel,
  title,
  note,
  xDomain,
  yDomain,
  thresholdY,
  thresholdLabel,
}: {
  curves: CurveSeries[];
  xLabel?: string;
  yLabel?: string;
  title?: string;
  note?: string;
  xDomain?: [number, number];
  yDomain?: [number, number];
  thresholdY?: number;
  thresholdLabel?: string;
}) {
  const allX = curves.flatMap(c => c.pts.map(p => p.x));
  const allY = curves.flatMap(c => c.pts.map(p => p.y));
  const [x0, x1] = xDomain ?? [Math.min(...allX), Math.max(...allX)];
  const [y0, y1] = yDomain ?? [Math.min(0, ...allY), Math.max(...allY)];
  const PX0 = 36, PX1 = 288, PY0 = 16, PY1 = 136;
  const px = (x: number) => PX0 + ((x - x0) / (x1 - x0 || 1)) * (PX1 - PX0);
  const py = (y: number) => PY1 - ((y - y0) / (y1 - y0 || 1)) * (PY1 - PY0);
  const cols = [C.blue, C.red, C.green, C.orange, C.purple];
  return (
    <Wrap ratio={300 / 176} title={title} note={note}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <Arrow x1={PX0} y1={PY1} x2={PX1 + 6} y2={PY1} color={C.dark} w={1.3} />
        <Arrow x1={PX0} y1={PY1} x2={PX0} y2={PY0 - 4} color={C.dark} w={1.3} />
        {xLabel ? <SvgText x={PX1} y={PY1 + 14} fontSize={8.5} fill={C.dark} textAnchor="end">{xLabel}</SvgText> : null}
        {yLabel ? <SvgText x={PX0 - 2} y={PY0 - 6} fontSize={8.5} fill={C.dark}>{yLabel}</SvgText> : null}

        {thresholdY !== undefined ? (
          <G>
            <Line x1={PX0} y1={py(thresholdY)} x2={PX1} y2={py(thresholdY)} stroke={C.orange} strokeWidth={1.3} strokeDasharray="4 3" />
            <Rect x={PX0} y={py(thresholdY)} width={PX1 - PX0} height={PY1 - py(thresholdY)} fill={C.orange} opacity={0.12} />
            {thresholdLabel ? <SvgText x={PX1 - 2} y={py(thresholdY) - 4} fontSize={7.5} fill={C.orange} textAnchor="end">{thresholdLabel}</SvgText> : null}
          </G>
        ) : null}

        {curves.map((c, i) => {
          const col = c.color ?? cols[i % cols.length];
          const d = c.pts.map(p => `${px(p.x)},${py(p.y)}`).join(' L ');
          return (
            <G key={i}>
              <Path d={`M ${d}`} stroke={col} strokeWidth={2.2} fill="none" strokeDasharray={c.dashed ? '5 3' : undefined} />
              <SvgText x={px(c.pts[c.pts.length - 1].x)} y={py(c.pts[c.pts.length - 1].y) - 6} fontSize={8} fill={col} fontWeight="bold" textAnchor="end">{c.label}</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   10. 2値の対比バー（露点温度 vs 表面温度、改修前後の数値比較など）
   ══════════════════════════════════════════════════════════ */

export function ThresholdCompare({
  labelA, valueA, labelB, valueB, unit = '', title, note, danger,
}: { labelA: string; valueA: number; labelB: string; valueB: number; unit?: string; title?: string; note?: string; danger?: boolean }) {
  const maxV = Math.max(valueA, valueB, 1) * 1.25;
  const H = 150, barY0 = 20, barY1 = 110;
  const h = (v: number) => (v / maxV) * (barY1 - barY0);
  return (
    <Wrap ratio={260 / H} title={title} note={note}>
      <Svg viewBox={`0 0 260 ${H}`} width="100%" height="100%">
        <Line x1={30} y1={barY1} x2={240} y2={barY1} stroke={C.dark} strokeWidth={1.4} />
        {[
          { x: 70, label: labelA, v: valueA, col: C.blue },
          { x: 170, label: labelB, v: valueB, col: danger ? C.red : C.green },
        ].map((b, i) => (
          <G key={i}>
            <Rect x={b.x - 26} y={barY1 - h(b.v)} width={52} height={h(b.v)} fill={b.col} opacity={0.85} rx={3} />
            <SvgText x={b.x} y={barY1 - h(b.v) - 6} fontSize={10} fill={b.col} fontWeight="bold" textAnchor="middle">{b.v}{unit}</SvgText>
            <SvgText x={b.x} y={barY1 + 16} fontSize={8.5} fill={C.dark} textAnchor="middle">{b.label}</SvgText>
          </G>
        ))}
        {danger !== undefined ? (
          <SvgText x={130} y={140} fontSize={9} fill={danger ? C.red : C.green} fontWeight="bold" textAnchor="middle">
            {danger ? '⚠ 表面温度が露点温度を下回ると結露発生' : '✓ 表面温度が露点温度を上回り結露なし'}
          </SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   11. 個別断面図（防火ダンパー・陰圧室陽圧室・2管式4管式・
       ダクトアスペクト比・スクリュー冷凍機・チルドビーム・床吹出し）
   ══════════════════════════════════════════════════════════ */

/** 防火ダンパーの平常時／火災時の断面比較 */
export function FireDamperStates({ title = '防火ダンパーの作動', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={130} H={128}
      panels={[
        {
          label: '平常時（開放）', color: C.green,
          render: (x, w) => (
            <G>
              <Rect x={x + 14} y={40} width={w - 28} height={26} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.6} />
              <Rect x={x + 14} y={40} width={w - 28} height={26} fill={C.green} opacity={0.18} />
              <Arrow x1={x + 18} y1={53} x2={x + w - 22} y2={53} color={C.green} w={2} />
              <SvgText x={x + w / 2} y={82} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">気流が通過</SvgText>
              <SvgText x={x + w / 2} y={96} fontSize={7} fill={C.gray} textAnchor="middle">温度ヒューズ：健全</SvgText>
            </G>
          ),
        },
        {
          label: '火災時（閉鎖）', color: C.red,
          render: (x, w) => (
            <G>
              <Rect x={x + 14} y={40} width={w - 28} height={26} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.6} />
              <Rect x={x + w / 2 - 3} y={38} width={6} height={30} fill={C.red} />
              <SvgText x={x + w / 2} y={82} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">気流を遮断</SvgText>
              <SvgText x={x + w / 2} y={96} fontSize={7} fill={C.gray} textAnchor="middle">温度ヒューズ：溶断</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** 陰圧室・陽圧室の気流方向比較 */
export function PressureRoomSection({ title = '陰圧室・陽圧室の気流方向', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={130} H={128}
      panels={[
        {
          label: '陰圧室（−）', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 30} y={40} width={w - 60} height={50} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
              <Arrow x1={x + 14} y1={65} x2={x + 28} y2={65} color={C.blue} w={1.8} />
              <Arrow x1={x + w - 14} y1={65} x2={x + w - 28} y2={65} color={C.blue} w={1.8} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">周囲→室内へ流入</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7} fill={C.gray} textAnchor="middle">汚染拡散を防止</SvgText>
            </G>
          ),
        },
        {
          label: '陽圧室（＋）', color: C.orange,
          render: (x, w) => (
            <G>
              <Rect x={x + 30} y={40} width={w - 60} height={50} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} />
              <Arrow x1={x + 28} y1={65} x2={x + 14} y2={65} color={C.orange} w={1.8} />
              <Arrow x1={x + w - 28} y1={65} x2={x + w - 14} y2={65} color={C.orange} w={1.8} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">室内→周囲へ流出</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7} fill={C.gray} textAnchor="middle">外部汚染の侵入を防止</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** 2管式・4管式の冷温水配管系統比較 */
export function TwoFourPipeCompare({ title = '2管式と4管式の冷温水配管', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={132} H={132}
      panels={[
        {
          label: '2管式', color: C.purple,
          render: (x, w) => (
            <G>
              <Rect x={x + 10} y={34} width={30} height={22} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.6} />
              <SvgText x={x + 25} y={48} fontSize={6.5} fill={C.purple} textAnchor="middle">切替弁</SvgText>
              <Line x1={x + 40} y1={45} x2={x + w - 14} y2={45} stroke={C.purple} strokeWidth={3} />
              <SvgText x={x + w / 2} y={36} fontSize={7} fill={C.purple} textAnchor="middle">共用配管（冷/温共用）</SvgText>
              <SvgText x={x + w / 2} y={104} fontSize={7.5} fill={C.gray} textAnchor="middle">冷暖同時運転不可</SvgText>
            </G>
          ),
        },
        {
          label: '4管式', color: C.blue,
          render: (x, w) => (
            <G>
              <Line x1={x + 14} y1={40} x2={x + w - 14} y2={40} stroke={C.blue} strokeWidth={3} />
              <Line x1={x + 14} y1={50} x2={x + w - 14} y2={50} stroke={C.blue} strokeWidth={2} strokeDasharray="3 2" />
              <Line x1={x + 14} y1={64} x2={x + w - 14} y2={64} stroke={C.red} strokeWidth={3} />
              <Line x1={x + 14} y1={74} x2={x + w - 14} y2={74} stroke={C.red} strokeWidth={2} strokeDasharray="3 2" />
              <SvgText x={x + w / 2} y={32} fontSize={7} fill={C.blue} textAnchor="middle">冷水往還（独立）</SvgText>
              <SvgText x={x + w / 2} y={86} fontSize={7} fill={C.red} textAnchor="middle">温水往還（独立）</SvgText>
              <SvgText x={x + w / 2} y={104} fontSize={7.5} fill={C.gray} textAnchor="middle">冷暖同時運転が可能</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** 同一断面積のダクトでアスペクト比1と4を比較 */
export function DuctAspectCompare({ title = 'ダクトのアスペクト比と摩擦損失', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={120} H={128}
      panels={[
        {
          label: 'アスペクト比1（正方形）', color: C.green,
          render: (x, w) => (
            <G>
              <Rect x={x + w / 2 - 24} y={34} width={48} height={48} fill="#E8F5E9" stroke={C.green} strokeWidth={2} />
              <SvgText x={x + w / 2} y={96} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">周長：最小</SvgText>
              <SvgText x={x + w / 2} y={108} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">摩擦損失：小</SvgText>
            </G>
          ),
        },
        {
          label: 'アスペクト比4（扁平）', color: C.red,
          render: (x, w) => (
            <G>
              <Rect x={x + w / 2 - 44} y={48} width={88} height={22} fill="#FFEBEE" stroke={C.red} strokeWidth={2} />
              <SvgText x={x + w / 2} y={96} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">周長：大（同一断面積）</SvgText>
              <SvgText x={x + w / 2} y={108} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">摩擦損失：大</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/** スクリュー冷凍機：オス・メスローターの噛み合い圧縮 */
export function ScrewRotorSection({ title = 'スクリュー冷凍機のローター圧縮', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={280 / 150} title={title} note={note}>
      <Svg viewBox="0 0 280 150" width="100%" height="100%">
        <Circle cx={110} cy={75} r={46} fill="#E8F0FB" stroke={C.blue} strokeWidth={2} />
        <Circle cx={178} cy={75} r={38} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
        {[0, 1, 2, 3].map(i => {
          const ang = (i * Math.PI) / 2;
          return <Line key={i} x1={110} y1={75} x2={110 + 44 * Math.cos(ang)} y2={75 + 44 * Math.sin(ang)} stroke={C.blue} strokeWidth={2} />;
        })}
        {[0, 1, 2, 3, 4, 5].map(i => {
          const ang = (i * Math.PI) / 3;
          return <Line key={i} x1={178} y1={75} x2={178 + 36 * Math.cos(ang)} y2={75 + 36 * Math.sin(ang)} stroke={C.orange} strokeWidth={2} />;
        })}
        <SvgText x={110} y={132} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">オスローター（4枚歯）</SvgText>
        <SvgText x={178} y={28} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">メスローター（6枚歯）</SvgText>
        <Arrow x1={30} y1={120} x2={60} y2={100} color={C.gray} w={1.4} />
        <SvgText x={20} y={128} fontSize={7.5} fill={C.gray}>冷媒ガス吸込</SvgText>
        <Arrow x1={230} y1={30} x2={255} y2={20} color={C.gray} w={1.4} />
        <SvgText x={210} y={14} fontSize={7.5} fill={C.gray}>圧縮ガス吐出</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 冷輻射パネル（チルドビーム）天井設置型の断面 */
export function ChilledBeamSection({ title = '冷輻射パネル（チルドビーム）方式', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={280 / 160} title={title} note={note}>
      <Svg viewBox="0 0 280 160" width="100%" height="100%">
        <Rect x={20} y={14} width={240} height={14} fill={C.gray} opacity={0.3} />
        <Rect x={40} y={14} width={200} height={10} fill={C.blue} opacity={0.75} />
        <SvgText x={140} y={10} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">冷水配管パネル（天井）</SvgText>
        {[70, 140, 210].map((x, i) => (
          <Path key={i} d={`M ${x - 14},30 L ${x},46 L ${x + 14},30`} stroke={C.blue} strokeWidth={1.6} fill="none" />
        ))}
        <SvgText x={140} y={58} fontSize={7.5} fill={C.blue} textAnchor="middle">放射冷却</SvgText>
        <Rect x={230} y={30} width={20} height={70} fill="#E3F2FD" stroke={C.green} strokeWidth={1.6} />
        <SvgText x={240} y={25} fontSize={7} fill={C.green} textAnchor="middle">外調機</SvgText>
        <Arrow x1={240} y1={100} x2={240} y2={116} color={C.green} w={1.6} />
        <SvgText x={240} y={128} fontSize={7} fill={C.green} textAnchor="middle">除湿外気</SvgText>
        <Rect x={20} y={100} width={240} height={30} fill="#FFEBEE" opacity={0.5} />
        <SvgText x={140} y={120} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">⚠ パネル表面温度が露点温度を下回ると結露</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 床吹出し（アンダーフロア）空調の断面：OAフロア・スワール吹出し・天井リターン */
export function UnderfloorAirSection({ title = '床吹出し（アンダーフロア）空調', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={280 / 180} title={title} note={note}>
      <Svg viewBox="0 0 280 180" width="100%" height="100%">
        <Rect x={20} y={100} width={240} height={30} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.4} />
        <SvgText x={140} y={118} fontSize={8} fill={C.gray} textAnchor="middle">OAフロア（給気チャンバー／プレナム）</SvgText>
        <Rect x={60} y={90} width={24} height={10} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} />
        <Rect x={190} y={90} width={24} height={10} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} />
        <Arrow x1={72} y1={90} x2={72} y2={70} color={C.blue} w={1.6} />
        <Arrow x1={202} y1={90} x2={202} y2={70} color={C.blue} w={1.6} />
        <SvgText x={72} y={64} fontSize={7} fill={C.blue} textAnchor="middle">スワール吹出口</SvgText>
        <Rect x={20} y={14} width={240} height={30} fill="#FFEBEE" opacity={0.5} />
        <SvgText x={140} y={32} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">天井リターングリル（排気）</SvgText>
        <Arrow x1={220} y1={44} x2={220} y2={60} color={C.red} w={1.6} />
        <SvgText x={140} y={78} fontSize={7.5} fill={C.dark} textAnchor="middle">足元：低温・清浄　／　天井付近：高温</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 外壁の熱抵抗等価回路（室内側表面抵抗→各材料層→室外側表面抵抗の直列接続） */
export function ThermalResistanceChain({
  layers,
  title = '熱貫流率U値：熱抵抗の直列等価回路',
  note,
}: { layers: { label: string; value?: string }[]; title?: string; note?: string }) {
  const n = layers.length;
  const x0 = 26, x1 = 290, y = 50;
  const seg = (x1 - x0) / n;
  return (
    <Wrap ratio={300 / 128} title={title} note={note}>
      <Svg viewBox="0 0 300 128" width="100%" height="100%">
        <SvgText x={10} y={20} fontSize={9} fill={C.red} fontWeight="bold">室内 Ti</SvgText>
        <SvgText x={290} y={20} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="end">室外 To</SvgText>
        <Arrow x1={14} y1={30} x2={286} y2={30} color={C.orange} w={1.6} />
        <SvgText x={150} y={26} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">熱流 q（室内→室外）</SvgText>
        <Line x1={x0} y1={y} x2={x1} y2={y} stroke={C.dark} strokeWidth={2} />
        {layers.map((l, i) => {
          const xs = x0 + i * seg, xe = x0 + (i + 1) * seg;
          const cx = (xs + xe) / 2;
          const lead = Math.min(10, (xe - xs - 30) / 2);
          return (
            <G key={i}>
              <Path d={`M ${xs + lead} ${y} l 4 -9 l 6 18 l 6 -18 l 6 18 l 6 -18 l 4 9`} stroke={C.orange} strokeWidth={2} fill="none" />
              <Line x1={xs} y1={y} x2={xs + lead} y2={y} stroke={C.dark} strokeWidth={2} />
              <Line x1={xe - lead} y1={y} x2={xe} y2={y} stroke={C.dark} strokeWidth={2} />
              <SvgText x={cx} y={y + 22} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">{l.label}</SvgText>
              {l.value ? <SvgText x={cx} y={y + 34} fontSize={8} fill={C.gray} textAnchor="middle">{l.value}</SvgText> : null}
            </G>
          );
        })}
        <Line x1={x0} y1={y} x2={x0} y2={y + 46} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={x1} y1={y} x2={x1} y2={y + 46} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={x0} y1={y + 46} x2={x1} y2={y + 46} stroke={C.green} strokeWidth={1.4} />
        <SvgText x={150} y={y + 60} fontSize={9} fill={C.green} textAnchor="middle" fontWeight="bold">Rt＝各抵抗の合計　U＝1/Rt</SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 4 },
  note: { fontSize: 11, color: '#E65100', fontWeight: '700', marginTop: 6, textAlign: 'center' },
});
