import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G, Circle, Polygon } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 消防設備士 甲種「構造・機能（規格）」専用の汎用SVG図解プリミティブ。
 * 既存の GasSvg.tsx（SpecTable, ComparePanel, ThreeWayCompare, FlowSteps 等）や
 * KenchikuBousaiSvg.tsx（CeilingHeightChart, ZoneRingFloors, GasDetectorPlacement,
 * WiringTopologyCompare, SpecBarChart, RiserSystemDiagram 等）で表現しづらい、
 * 規格省令特有の「3列スペック表」「数値レンジ（範囲・刻み）」「2軸分類」
 * 「区分カードの一覧」「はり・空気管の断面／平面図」をここに追加する。
 * diagramRegistry.tsx の直接編集は行わない。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

function NoteText({ note, H }: { note?: string; H: number }) {
  if (!note) return null;
  return (
    <SvgText x={150} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
      {note}
    </SvgText>
  );
}

/* ----------------------------------------------------------------------
 * 1. SpecTable3 — 3列のスペック表（項目｜基準値｜備考）
 *    規格省令の説明文に頻出する「項目｜基準｜備考」形式の表を図解化する。
 * -------------------------------------------------------------------- */
export function SpecTable3({
  rows,
  head,
  title,
  note,
}: {
  rows: { item: string; value: string; note?: string; color?: string }[];
  head?: [string, string, string];
  title?: string;
  note?: string;
}) {
  const pal = [C.blue, C.green, C.orange, C.red, C.purple, C.gray];
  const top = head ? 24 : 10;
  const rowH = 27;
  const H = top + rows.length * rowH + (note ? 24 : 8);
  const x0 = 12, x1 = 108, x2 = 206, xEnd = 288;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {head ? (
          <G>
            <SvgText x={x0 + 2} y={14} fontSize={8.5} fill={C.gray} fontWeight="bold">{head[0]}</SvgText>
            <SvgText x={x1 + 2} y={14} fontSize={8.5} fill={C.gray} fontWeight="bold">{head[1]}</SvgText>
            <SvgText x={x2 + 2} y={14} fontSize={8.5} fill={C.gray} fontWeight="bold">{head[2]}</SvgText>
            <Line x1={x0} y1={19} x2={xEnd} y2={19} stroke={C.dark} strokeWidth={1.3} />
          </G>
        ) : null}
        {rows.map((r, i) => {
          const y = top + i * rowH;
          const col = r.color ?? pal[i % pal.length];
          return (
            <G key={r.item}>
              <Rect x={x0} y={y} width={xEnd - x0} height={rowH - 4} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={3} />
              <Rect x={x0} y={y} width={3.5} height={rowH - 4} fill={col} rx={2} />
              <SvgText x={x0 + 8} y={y + 15} fontSize={8.3} fill={col} fontWeight="bold">{r.item}</SvgText>
              <SvgText x={x1 + 2} y={y + 15} fontSize={8} fill={C.dark}>{r.value}</SvgText>
              {r.note ? (
                <SvgText x={x2 + 2} y={y + 15} fontSize={7.3} fill={C.gray}>{r.note}</SvgText>
              ) : null}
            </G>
          );
        })}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 2. RangeScale — 数値レンジ（下限〜上限・刻み幅・色分け区分）の横軸図
 * -------------------------------------------------------------------- */
export function RangeScale({
  min,
  max,
  unit = '',
  segments,
  ticks,
  markers,
  title,
  note,
}: {
  min: number;
  max: number;
  unit?: string;
  segments: { from: number; to: number; label: string; color?: string; textColor?: string }[];
  ticks?: number[];
  markers?: { at: number; label: string; color?: string }[];
  title?: string;
  note?: string;
}) {
  const x0 = 22, x1 = 280;
  const barY = 56, barH = 22;
  const H = 96 + (markers?.length ? 20 : 0) + (note ? 22 : 0);
  const px = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const pal = [C.blue, C.green, C.orange, C.red, C.purple, C.gray];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={barY + barH / 2} x2={x1} y2={barY + barH / 2} stroke={C.light} strokeWidth={1} />
        {segments.map((sg, i) => {
          const sx = px(sg.from), ex = px(sg.to);
          const col = sg.color ?? pal[i % pal.length];
          const isLight = col === '#FFFFFF' || col === '#F5F5F5';
          return (
            <G key={i}>
              <Rect x={sx} y={barY} width={Math.max(ex - sx, 2)} height={barH} fill={col} stroke={isLight ? C.gray : 'none'} strokeWidth={isLight ? 1 : 0} />
              <SvgText x={(sx + ex) / 2} y={barY + barH + 13} fontSize={7.3} fill={sg.textColor ?? C.dark} textAnchor="middle" fontWeight="bold">
                {sg.label}
              </SvgText>
            </G>
          );
        })}
        <Rect x={x0} y={barY} width={x1 - x0} height={barH} fill="none" stroke={C.dark} strokeWidth={1.4} />
        {(ticks ?? [min, max]).map(t => (
          <G key={t}>
            <Line x1={px(t)} y1={barY} x2={px(t)} y2={barY - 6} stroke={C.dark} strokeWidth={1.2} />
            <SvgText x={px(t)} y={barY - 10} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">{t}{unit}</SvgText>
          </G>
        ))}
        {markers?.map((m, i) => {
          const mx = px(m.at);
          const y = barY + barH + 28;
          return (
            <G key={i}>
              <Polygon points={`${mx},${barY + barH} ${mx - 5},${y - 6} ${mx + 5},${y - 6}`} fill={m.color ?? C.red} />
              <SvgText x={mx} y={y + 6} fontSize={8} fill={m.color ?? C.red} textAnchor="middle" fontWeight="bold">{m.label}</SvgText>
            </G>
          );
        })}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 3. TwoAxisMatrix — 2軸分類マトリクス（例：温度上昇率×一局所/広範囲）
 * -------------------------------------------------------------------- */
export function TwoAxisMatrix({
  rowHead,
  colHead,
  rowLabels,
  colLabels,
  cells,
  title,
  note,
}: {
  rowHead: string;
  colHead: string;
  rowLabels: string[];
  colLabels: string[];
  cells: string[][];
  title?: string;
  note?: string;
}) {
  const nr = rowLabels.length, nc = colLabels.length;
  const labelW = 86, colW = (288 - labelW) / nc;
  const headH = 30, rowH = 42;
  const H = headH + nr * rowH + (note ? 24 : 10);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={6 + labelW / 2} y={14} fontSize={7.5} fill={C.gray} textAnchor="middle">{colHead} →</SvgText>
        {colLabels.map((c, j) => (
          <G key={c}>
            <Rect x={6 + labelW + j * colW} y={headH - 20} width={colW - 3} height={18} fill={C.dark} rx={3} />
            <SvgText x={6 + labelW + j * colW + (colW - 3) / 2} y={headH - 7} fontSize={7.8} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{c}</SvgText>
          </G>
        ))}
        {rowLabels.map((r, i) => {
          const y = headH + i * rowH;
          return (
            <G key={r}>
              <Rect x={6} y={y} width={labelW - 3} height={rowH - 4} fill={C.blue} opacity={0.12} rx={3} />
              <SvgText x={6 + (labelW - 3) / 2} y={y + (rowH - 4) / 2 + 4} fontSize={7.8} fill={C.blue} textAnchor="middle" fontWeight="bold">{r}</SvgText>
              {colLabels.map((_, j) => {
                const cx = 6 + labelW + j * colW;
                const val = cells[i]?.[j] ?? '—';
                const empty = val === '—' || val === '';
                return (
                  <G key={j}>
                    <Rect x={cx} y={y} width={colW - 3} height={rowH - 4} fill={empty ? '#F5F5F5' : '#FFF8EE'} stroke={C.light} strokeWidth={1} rx={3} />
                    <SvgText x={cx + (colW - 3) / 2} y={y + (rowH - 4) / 2 + 4} fontSize={7.3} fill={empty ? C.gray : C.orange} textAnchor="middle" fontWeight="bold">
                      {val}
                    </SvgText>
                  </G>
                );
              })}
            </G>
          );
        })}
        <SvgText x={6} y={headH + nr * rowH + 12} fontSize={7.5} fill={C.gray}>↑ {rowHead}</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 4. CardGrid — 区分カードの一覧（種類・方式が3〜6個あるときの並列表示）
 * -------------------------------------------------------------------- */
export function CardGrid({
  cards,
  cols = 2,
  title,
  note,
}: {
  cards: { label: string; desc?: string; color?: string }[];
  cols?: number;
  title?: string;
  note?: string;
}) {
  const pal = [C.blue, C.green, C.orange, C.red, C.purple, C.gray];
  const gap = 8;
  const cardW = (300 - 16 - (cols - 1) * gap) / cols;
  const rows = Math.ceil(cards.length / cols);
  const cardH = 46;
  const H = 10 + rows * (cardH + gap) + (note ? 20 : 2);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {cards.map((c, i) => {
          const row = Math.floor(i / cols), col = i % cols;
          const x = 8 + col * (cardW + gap);
          const y = 8 + row * (cardH + gap);
          const cl = c.color ?? pal[i % pal.length];
          return (
            <G key={c.label}>
              <Rect x={x} y={y} width={cardW} height={cardH} fill="#FFFFFF" stroke={cl} strokeWidth={1.6} rx={6} />
              <Rect x={x} y={y} width={5} height={cardH} fill={cl} rx={2.5} />
              <SvgText x={x + 12} y={y + 18} fontSize={8.6} fill={cl} fontWeight="bold">{c.label}</SvgText>
              {c.desc ? (
                <SvgText x={x + 12} y={y + 34} fontSize={7.3} fill={C.dark}>{c.desc}</SvgText>
              ) : null}
            </G>
          );
        })}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 5. BeamClearanceDiagram — はり（突出し）による感知区域の区分
 * -------------------------------------------------------------------- */
export function BeamClearanceDiagram({
  heatThreshold = 0.4,
  smokeThreshold = 0.6,
  title,
  note = '突出しがこの値以上なら「別の感知区域」として区分する',
}: { heatThreshold?: number; smokeThreshold?: number; title?: string; note?: string }) {
  const H = 170;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={10} y1={14} x2={290} y2={14} stroke={C.dark} strokeWidth={2.4} />
        <SvgText x={14} y={10} fontSize={8} fill={C.gray}>天井（取付面）</SvgText>
        <Rect x={118} y={14} width={64} height={46} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={150} y={66} fontSize={7.5} fill={C.dark} textAnchor="middle">はり</SvgText>

        <Rect x={40} y={16} width={30} height={16} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.8} rx={3} />
        <SvgText x={55} y={27} fontSize={6.8} fill={C.blue} textAnchor="middle" fontWeight="bold">熱感知器</SvgText>
        <Arrow x1={70} y1={24} x2={116} y2={24} color={C.blue} w={1.4} />
        <SvgText x={93} y={20} fontSize={7} fill={C.blue} textAnchor="middle">{heatThreshold}m以上で区分</SvgText>

        <Rect x={200} y={16} width={30} height={16} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.8} rx={3} />
        <SvgText x={215} y={27} fontSize={6.8} fill={C.purple} textAnchor="middle" fontWeight="bold">煙感知器</SvgText>
        <Arrow x1={200} y1={24} x2={184} y2={24} color={C.purple} w={1.4} />
        <SvgText x={215} y={82} fontSize={7} fill={C.purple} textAnchor="middle">{smokeThreshold}m以上で区分</SvgText>

        <Line x1={150} y1={14} x2={150} y2={60} stroke={C.red} strokeWidth={1.4} strokeDasharray="3 2" />
        <SvgText x={150} y={92} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">はりの下端までの突出し</SvgText>

        <Rect x={16} y={108} width={268} height={48} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={26} y={124} fontSize={7.6} fill={C.blue} fontWeight="bold">★ 熱感知器（スポット型）＝{heatThreshold}m以上</SvgText>
        <SvgText x={26} y={140} fontSize={7.6} fill={C.purple} fontWeight="bold">★ 差動式分布型・煙感知器＝{smokeThreshold}m以上</SvgText>
        <SvgText x={26} y={153} fontSize={7} fill={C.gray}>未満の突出しは同一の感知区域として扱う</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 6. AirDuctLayout — 空気管（差動式分布型）の配管間隔の平面図
 * -------------------------------------------------------------------- */
export function AirDuctLayout({
  nonFireproof = 6,
  fireproof = 9,
  edgeDistance = 1.5,
  title,
  note = '耐火構造か否かで空気管相互の間隔の上限が変わる',
}: { nonFireproof?: number; fireproof?: number; edgeDistance?: number; title?: string; note?: string }) {
  const H = 196;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={16} y={14} width={268} height={84} fill="#FAFCFE" stroke={C.dark} strokeWidth={2} />
        {[28, 50, 72, 94].map((y, i) => (
          <Line key={i} x1={16} y1={y} x2={284} y2={y} stroke={C.blue} strokeWidth={2} />
        ))}
        <Arrow x1={30} y1={28} x2={30} y2={50} color={C.orange} w={1.3} />
        <SvgText x={38} y={42} fontSize={7} fill={C.orange} fontWeight="bold">間隔</SvgText>
        <SvgText x={150} y={10} fontSize={8} fill={C.dark} textAnchor="middle">天井面の空気管（平面図）</SvgText>
        <Arrow x1={16} y1={28} x2={14} y2={28} color={C.green} w={0} />
        <Line x1={16} y1={14} x2={16} y2={24} stroke={C.green} strokeWidth={1.2} strokeDasharray="2 2" />
        <SvgText x={4} y={118} fontSize={6.6} fill={C.green}>壁から{edgeDistance}m以内</SvgText>

        <Rect x={16} y={128} width={268} height={56} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={26} y={144} fontSize={7.6} fill={C.blue} fontWeight="bold">★ 耐火構造以外＝相互の間隔 {nonFireproof}m以下</SvgText>
        <SvgText x={26} y={160} fontSize={7.6} fill={C.orange} fontWeight="bold">★ 耐火構造＝相互の間隔 {fireproof}m以下</SvgText>
        <SvgText x={26} y={174} fontSize={7} fill={C.gray}>取付面の各辺から{edgeDistance}m以内に配管する</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12, fontWeight: '700', color: '#1A2A44', marginBottom: 6 },
});
