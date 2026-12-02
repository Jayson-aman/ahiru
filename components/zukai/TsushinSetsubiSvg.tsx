import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G, Ellipse } from 'react-native-svg';

/**
 * 1級電気通信工事施工管理技士「設備」科目のSVG図解部品。
 * 既存の汎用プリミティブ(ZukaiSvg/GasSvg/KenchikuDenkiSvg)で表現しにくい、
 * 電気通信設備特有の構造・トポロジー図(PON構成、リング冗長化、
 * フレネルゾーン、スター型衛星網、ケーブル断面、電位降下法)をまとめる。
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

function Arrow({ x1, y1, x2, y2, color = C.dark, w = 1.8 }:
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

/** PON構成：OLT(局側) → 光スプリッタ(無給電・受動) → 複数のONU(加入者側) のツリー図 */
export function PONTopology({
  title, branches = 4, note,
}: { title?: string; branches?: number; note?: string }) {
  const W = 320, H = 190;
  const oltX = 28, oltY = 85;
  const spX = 150, spY = 85;
  const onuX = 276;
  const top = 26, bot = 150;
  const step = branches > 1 ? (bot - top) / (branches - 1) : 0;
  const onuYs = Array.from({ length: branches }).map((_, i) => (branches > 1 ? top + i * step : spY));
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={oltX - 22} y={oltY - 20} width={52} height={40} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={5} />
        <SvgText x={oltX + 4} y={oltY - 2} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">OLT</SvgText>
        <SvgText x={oltX + 4} y={oltY + 12} fontSize={8} fill={C.blue} textAnchor="middle">局側</SvgText>
        <SvgText x={oltX + 4} y={oltY - 28} fontSize={8} fill={C.gray} textAnchor="middle">通信局舎</SvgText>

        <Line x1={oltX + 30} y1={oltY} x2={spX - 14} y2={spY} stroke={C.dark} strokeWidth={2.2} />
        <SvgText x={(oltX + 30 + spX - 14) / 2} y={oltY - 8} fontSize={8} fill={C.dark} textAnchor="middle">光ファイバ1心</SvgText>

        <Polygon points={`${spX - 14},${spY - 16} ${spX - 14},${spY + 16} ${spX + 16},${spY}`} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} />
        <SvgText x={spX + 1} y={spY + 32} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">光スプリッタ</SvgText>
        <SvgText x={spX + 1} y={spY + 43} fontSize={7.5} fill={C.orange} textAnchor="middle">(無給電・受動)</SvgText>

        {onuYs.map((y, i) => (
          <G key={i}>
            <Line x1={spX + 16} y1={spY} x2={onuX - 26} y2={y} stroke={C.gray} strokeWidth={1.4} />
            <Rect x={onuX - 26} y={y - 12} width={48} height={24} fill="#E8F5E9" stroke={C.green} strokeWidth={1.8} rx={4} />
            <SvgText x={onuX - 2} y={y + 4} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">ONU</SvgText>
          </G>
        ))}
        <SvgText x={onuX - 2} y={bot + 26} fontSize={8} fill={C.gray} textAnchor="middle">加入者宅</SvgText>
        {note ? (
          <SvgText x={W / 2} y={H - 4} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** リング冗長化とループ遮断：スイッチをリング接続し、1リンクをブロッキングでループ防止 */
export function RingLoopDiagram({
  title, note, blockedLabel = 'ブロッキング',
}: { title?: string; note?: string; blockedLabel?: string }) {
  const cx = 150, cy = 90, r = 58;
  const n = 4;
  const pos = Array.from({ length: n }).map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        {pos.map((p, i) => {
          const q = pos[(i + 1) % n];
          const blocked = i === n - 1;
          return (
            <Line
              key={i}
              x1={p.x} y1={p.y} x2={q.x} y2={q.y}
              stroke={blocked ? C.red : C.green}
              strokeWidth={blocked ? 2.4 : 2.4}
              strokeDasharray={blocked ? '6 4' : undefined}
            />
          );
        })}
        {pos.map((p, i) => (
          <G key={i}>
            <Rect x={p.x - 24} y={p.y - 15} width={48} height={30} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} rx={5} />
            <SvgText x={p.x} y={p.y + 4} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">SW{i + 1}</SvgText>
          </G>
        ))}
        {(() => {
          const p = pos[n - 1], q = pos[0];
          const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
          return (
            <G>
              <Circle cx={mx} cy={my} r={11} fill="#FDECEA" stroke={C.red} strokeWidth={1.8} />
              <SvgText x={mx} y={my + 3} fontSize={11} fill={C.red} textAnchor="middle" fontWeight="bold">×</SvgText>
              <SvgText x={mx + (mx > cx ? 20 : -20)} y={my - 10} fontSize={8} fill={C.red} textAnchor={mx > cx ? 'start' : 'end'} fontWeight="bold">{blockedLabel}</SvgText>
            </G>
          );
        })()}
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">物理的にはリング、論理的にはツリー</SvgText>
        {note ? (
          <SvgText x={150} y={164} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** マイクロ波回線の見通しとフレネルゾーン：障害物によるクリアランス不足を示す */
export function FresnelZoneLink({
  title, note, blocked = true,
}: { title?: string; note?: string; blocked?: boolean }) {
  const x0 = 34, x1 = 266, yBase = 140;
  const towerH = 70;
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 162" width="100%" height="100%">
        <Line x1={10} y1={yBase} x2={290} y2={yBase} stroke={C.light} strokeWidth={1.4} />
        <Line x1={x0} y1={yBase} x2={x0} y2={yBase - towerH} stroke={C.dark} strokeWidth={3} />
        <Line x1={x1} y1={yBase} x2={x1} y2={yBase - towerH} stroke={C.dark} strokeWidth={3} />
        <Polygon points={`${x0 - 8},${yBase - towerH} ${x0 + 8},${yBase - towerH} ${x0},${yBase - towerH - 12}`} fill={C.blue} />
        <Polygon points={`${x1 - 8},${yBase - towerH} ${x1 + 8},${yBase - towerH} ${x1},${yBase - towerH - 12}`} fill={C.blue} />
        <SvgText x={x0} y={yBase + 14} fontSize={8.5} fill={C.dark} textAnchor="middle">送信局</SvgText>
        <SvgText x={x1} y={yBase + 14} fontSize={8.5} fill={C.dark} textAnchor="middle">受信局</SvgText>

        <Line x1={x0} y1={yBase - towerH - 12} x2={x1} y2={yBase - towerH - 12} stroke={C.gray} strokeWidth={1.6} strokeDasharray="4 3" />
        <Ellipse cx={(x0 + x1) / 2} cy={yBase - towerH - 12} rx={(x1 - x0) / 2 - 10} ry={18} fill={C.blue} opacity={0.14} stroke={C.blue} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={(x0 + x1) / 2} y={yBase - towerH - 36} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">第1フレネルゾーン</SvgText>

        {blocked ? (
          <G>
            <Polygon points={`${150 - 22},${yBase} ${150 + 22},${yBase} ${150 + 10},${yBase - towerH - 8} ${150 - 10},${yBase - towerH - 8}`} fill="#C8D2D8" stroke={C.gray} strokeWidth={1.4} />
            <SvgText x={150} y={yBase - towerH - 14} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">障害物</SvgText>
            <SvgText x={150} y={yBase + 28} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">⚠ クリアランス不足 → 回折損失が発生</SvgText>
          </G>
        ) : null}
        {note ? (
          <SvgText x={150} y={158} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** ハブ局を中心としたスター型網（VSAT等）：子局が衛星・ハブ経由で中心に接続 */
export function HubSpokeStar({
  title, hubLabel = 'ハブ局', spokeLabel = 'VSAT局', spokes = 5, centerLabel = '衛星', note,
}: { title?: string; hubLabel?: string; spokeLabel?: string; spokes?: number; centerLabel?: string; note?: string }) {
  const cx = 150, cy = 56, r = 52;
  const hubX = 150, hubY = 150;
  const pos = Array.from({ length: spokes }).map((_, i) => {
    const a = Math.PI * 0.12 + (i * (Math.PI * 0.76)) / (spokes - 1);
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) * 0.9 };
  });
  return (
    <Wrap ratio={1.68} title={title}>
      <Svg viewBox="0 0 300 178" width="100%" height="100%">
        <Polygon points={`${cx},${cy - 14} ${cx - 13},${cy + 8} ${cx + 13},${cy + 8}`} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} />
        <SvgText x={cx} y={cy + 24} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">{centerLabel}</SvgText>

        {pos.map((p, i) => (
          <G key={i}>
            <Line x1={p.x} y1={p.y} x2={cx} y2={cy} stroke={C.light} strokeWidth={1.3} />
            <Rect x={p.x - 24} y={p.y - 11} width={48} height={22} fill="#E8F5E9" stroke={C.green} strokeWidth={1.6} rx={4} />
            <SvgText x={p.x} y={p.y + 4} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">{spokeLabel}</SvgText>
          </G>
        ))}
        <Line x1={cx} y1={cy} x2={hubX} y2={hubY - 20} stroke={C.blue} strokeWidth={1.8} />
        <Rect x={hubX - 40} y={hubY - 20} width={80} height={28} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} rx={5} />
        <SvgText x={hubX} y={hubY - 3} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">{hubLabel}</SvgText>
        <SvgText x={hubX} y={hubY + 22} fontSize={8} fill={C.gray} textAnchor="middle">大型アンテナ・回線制御</SvgText>
        {note ? (
          <SvgText x={150} y={172} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 周波数・レベル等の帯域割当てを示す範囲バー（下り/上り、各帯の範囲を軸上に表示） */
export function RangeBar({
  title, xLabel, unit = '', min, max, bands, ticks,
}: {
  title?: string; xLabel: string; unit?: string; min: number; max: number;
  bands: { name: string; lo: number; hi: number; color?: string }[];
  ticks?: number[];
}) {
  const W = 320, rowH = 32, top = 26;
  const H = top + bands.length * rowH + 30;
  const x0 = 70, x1 = 300;
  const px = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const tk = ticks ?? [min, (min + max) / 2, max];
  const pal = [C.blue, C.green, C.orange, C.red, C.purple];
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {tk.map(t => (
          <G key={t}>
            <Line x1={px(t)} y1={top - 6} x2={px(t)} y2={top + bands.length * rowH - 4} stroke="#E3EAF2" strokeWidth={1} />
            <SvgText x={px(t)} y={top + bands.length * rowH + 12} fontSize={8.5} fill={C.gray} textAnchor="middle">{t}{unit}</SvgText>
          </G>
        ))}
        <SvgText x={(x0 + x1) / 2} y={top + bands.length * rowH + 25} fontSize={9.5} fill={C.dark} textAnchor="middle">{xLabel}</SvgText>
        {bands.map((b, i) => {
          const y = top + i * rowH;
          const col = b.color ?? pal[i % pal.length];
          return (
            <G key={b.name}>
              <SvgText x={x0 - 6} y={y + 13} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="end">{b.name}</SvgText>
              <Rect x={x0} y={y} width={x1 - x0} height={16} fill="#F5F8FC" rx={3} />
              <Rect x={px(b.lo)} y={y} width={Math.max(2, px(b.hi) - px(b.lo))} height={16} fill={col} opacity={0.82} rx={3} />
              <SvgText x={(px(b.lo) + px(b.hi)) / 2} y={y + 12} fontSize={8} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {b.lo}〜{b.hi}{unit}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 光ファイバケーブル(テープスロット型)の断面構造：中心から外側へ層状に示す */
export function CableLayerCrossSection({ title, note }: { title?: string; note?: string }) {
  const cx = 150, cy = 90;
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <Circle cx={cx} cy={cy} r={62} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        <Circle cx={cx} cy={cy} r={62} fill="none" stroke={C.dark} strokeWidth={1} />
        <Circle cx={cx} cy={cy} r={44} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.8} />
        {[0, 60, 120, 180, 240, 300].map(ang => {
          const a = (ang * Math.PI) / 180;
          const rx = cx + 30 * Math.cos(a), ry = cy + 30 * Math.sin(a);
          return <Rect key={ang} x={rx - 10} y={ry - 5} width={20} height={10} rx={2} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.2} transform={`rotate(${ang + 90} ${rx} ${ry})`} />;
        })}
        <Circle cx={cx} cy={cy} r={9} fill={C.gray} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={cx} y1={cy - 148 / 2} x2={cx} y2={cy - 9} stroke={C.dark} strokeWidth={1} strokeDasharray="2 2" />

        <SvgText x={cx} y={cy + 3} fontSize={7} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">抗張力体</SvgText>
        <SvgText x={cx + 38} y={cy - 34} fontSize={8} fill={C.blue} fontWeight="bold">テープ心線</SvgText>
        <SvgText x={cx - 70} y={cy + 56} fontSize={8} fill={C.orange} fontWeight="bold">スロットロッド</SvgText>
        <SvgText x={cx + 46} y={cy + 66} fontSize={8} fill={C.dark} fontWeight="bold">外被(シース)</SvgText>
        {note ? (
          <SvgText x={150} y={170} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 電位降下法による接地抵抗測定：被測定極E・電位補助極P・電流補助極Cを一直線に配置 */
export function FallOfPotentialMethod({ title, note }: { title?: string; note?: string }) {
  const y = 90, xE = 40, xP = 150, xC = 260;
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 162" width="100%" height="100%">
        <Line x1={xE} y1={y} x2={xC} y2={y} stroke={C.gray} strokeWidth={1.4} strokeDasharray="3 3" />
        {[{ x: xE, l: 'E', s: '被測定接地極', col: C.red }, { x: xP, l: 'P', s: '電位用補助極', col: C.blue }, { x: xC, l: 'C', s: '電流用補助極', col: C.green }].map(p => (
          <G key={p.l}>
            <Line x1={p.x} y1={y} x2={p.x} y2={y + 32} stroke={p.col} strokeWidth={3} />
            <Circle cx={p.x} cy={y - 16} r={14} fill="#FFFFFF" stroke={p.col} strokeWidth={2.2} />
            <SvgText x={p.x} y={y - 12} fontSize={12} fill={p.col} fontWeight="bold" textAnchor="middle">{p.l}</SvgText>
            <SvgText x={p.x} y={y + 48} fontSize={8.5} fill={p.col} fontWeight="bold" textAnchor="middle">{p.s}</SvgText>
          </G>
        ))}
        <Arrow x1={xE} y1={y - 34} x2={xC} y2={y - 34} color={C.dark} w={1.6} />
        <SvgText x={(xE + xC) / 2} y={y - 40} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">E-C間に電流を流す</SvgText>
        <Arrow x1={xE} y1={y + 70} x2={xP} y2={y + 70} color={C.purple} w={1.6} />
        <SvgText x={(xE + xP) / 2} y={y + 83} fontSize={9} fill={C.purple} textAnchor="middle" fontWeight="bold">E-P間の電位差を測定</SvgText>
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">E・P・Cをほぼ一直線上に、各10m程度の間隔で配置</SvgText>
        {note ? (
          <SvgText x={150} y={158} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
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
});
