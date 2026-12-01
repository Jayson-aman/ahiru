import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G, Circle } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 建築設備士「防災設備」専用の汎用SVG図解プリミティブ。
 * 既存の GasSvg.tsx / ZukaiSvg.tsx の汎用コンポーネント（SpecTable, ComparePanel,
 * ThreeWayCompare, FlowSteps, DefenseLayers, Steps, CombustionRangeBar 等）では
 * 表現しづらい、防災設備特有の断面図・配置図・系統図をここに追加する。
 * 他科目（kenchikuDiagramRegistry の他エントリ）とは独立したファイルであり、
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
    <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
      {note}
    </SvgText>
  );
}

/* ----------------------------------------------------------------------
 * 1. SpecBarChart — 単一指標（距離・時間・音圧など）の横棒グラフ比較
 *    水平距離25m／歩行距離50mのような基準数値の大小を一目で比較する。
 * -------------------------------------------------------------------- */
export function SpecBarChart({
  rows,
  unit = '',
  title,
  note,
}: {
  rows: { label: string; value: number; color?: string; valueLabel?: string }[];
  unit?: string;
  title?: string;
  note?: string;
}) {
  const max = Math.max(...rows.map(r => r.value)) * 1.2 || 1;
  const x0 = 104, x1 = 280;
  const rowH = 28;
  const H = 14 + rows.length * rowH + (note ? 24 : 8);
  const px = (v: number) => (v / max) * (x1 - x0);
  const pal = [C.blue, C.green, C.orange, C.red, C.purple];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {rows.map((r, i) => {
          const y = 10 + i * rowH;
          const col = r.color ?? pal[i % pal.length];
          const w = Math.max(px(r.value), 2);
          return (
            <G key={r.label}>
              <SvgText x={x0 - 6} y={y + 14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="end">{r.label}</SvgText>
              <Rect x={x0} y={y} width={x1 - x0} height={18} fill="#F5F8FC" rx={3} />
              <Rect x={x0} y={y} width={w} height={18} fill={col} opacity={0.85} rx={3} />
              <SvgText x={x0 + w + 6} y={y + 14} fontSize={9.5} fill={col} fontWeight="bold">
                {r.valueLabel ?? `${r.value}${unit}`}
              </SvgText>
            </G>
          );
        })}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 2. CeilingHeightChart — 天井高さに応じた感知器種別の適用範囲チャート
 * -------------------------------------------------------------------- */
export function CeilingHeightChart({
  types,
  targetHeight,
  maxScale = 24,
  title,
  note,
}: {
  types: { name: string; maxHeight: number; ok?: boolean; color?: string }[];
  targetHeight?: number;
  maxScale?: number;
  title?: string;
  note?: string;
}) {
  const x0 = 78, x1 = 282;
  const rowH = 26;
  const H = 28 + types.length * rowH + (note ? 24 : 10);
  const px = (v: number) => x0 + (Math.min(v, maxScale) / maxScale) * (x1 - x0);
  const ticks = [0, maxScale / 3, (maxScale / 3) * 2, maxScale].map(v => Math.round(v));
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {ticks.map(t => (
          <G key={t}>
            <Line x1={px(t)} y1={16} x2={px(t)} y2={18 + types.length * rowH} stroke="#E3EAF2" strokeWidth={1} />
            <SvgText x={px(t)} y={12} fontSize={8} fill={C.gray} textAnchor="middle">{t}m</SvgText>
          </G>
        ))}
        {types.map((t, i) => {
          const y = 20 + i * rowH;
          const col = t.color ?? (t.ok === false ? C.light : C.blue);
          const w = Math.max(px(t.maxHeight) - x0, 2);
          const fullRange = t.maxHeight >= maxScale;
          return (
            <G key={t.name}>
              <SvgText x={x0 - 6} y={y + 13} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="end">{t.name}</SvgText>
              <Rect x={x0} y={y} width={x1 - x0} height={16} fill="#F5F8FC" rx={3} />
              <Rect x={x0} y={y} width={w} height={16} fill={col} opacity={t.ok === false ? 0.3 : 0.82} rx={3} />
              <SvgText x={x0 + Math.min(w + 4, x1 - x0 - 2)} y={y + 12} fontSize={8} fill={C.dark} textAnchor="start">
                {fullRange ? '制限なし' : `${t.maxHeight}mまで`}
              </SvgText>
            </G>
          );
        })}
        {targetHeight != null && (
          <G>
            <Line x1={px(targetHeight)} y1={16} x2={px(targetHeight)} y2={20 + types.length * rowH} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
            <SvgText x={px(targetHeight)} y={20 + types.length * rowH + 10} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">
              対象 {targetHeight}m
            </SvgText>
          </G>
        )}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 3. CeilingMountClearance — 感知器の取付け離隔（天井・壁・吹出口）断面図
 * -------------------------------------------------------------------- */
export function CeilingMountClearance({
  belowCeiling = '0.6m以内',
  fromWall = '0.6m以上',
  fromOutlet = '1.5m以上',
  title,
  note,
}: { belowCeiling?: string; fromWall?: string; fromOutlet?: string; title?: string; note?: string }) {
  const H = 178;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={20} y={18} width={260} height={10} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={24} y={14} fontSize={9} fill={C.gray}>天井面</SvgText>

        <Rect x={130} y={32} width={40} height={16} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} rx={3} />
        <SvgText x={150} y={43} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">感知器</SvgText>
        <Line x1={150} y1={32} x2={150} y2={28} stroke={C.blue} strokeWidth={1.4} />
        <SvgText x={174} y={28} fontSize={8.5} fill={C.blue}>下端：取付面から{belowCeiling}</SvgText>

        <Rect x={20} y={18} width={10} height={118} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={44} y={70} fontSize={8.5} fill={C.green} fontWeight="bold">壁・はりから{fromWall}</SvgText>
        <Arrow x1={30} y1={76} x2={70} y2={76} color={C.green} w={1.4} />

        <Rect x={220} y={18} width={30} height={10} fill="#B3E5FC" stroke={C.purple} strokeWidth={1.4} />
        <SvgText x={236} y={13} fontSize={7.5} fill={C.purple} textAnchor="middle">吹出口</SvgText>
        <Arrow x1={232} y1={28} x2={195} y2={50} color={C.purple} w={1.4} />
        <SvgText x={150} y={64} fontSize={8.5} fill={C.purple} fontWeight="bold" textAnchor="middle">吹出口から{fromOutlet}</SvgText>

        <Line x1={20} y1={136} x2={280} y2={136} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={24} y={150} fontSize={9} fill={C.gray}>床面</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 4. WiringTopologyCompare — 2方式の配線トポロジー比較（例：P型／R型）
 * -------------------------------------------------------------------- */
export function WiringTopologyCompare({
  left = { label: 'P型', desc: '感知器ごとに個別配線（共通信号）', note: '配線本数が多い' },
  right = { label: 'R型', desc: 'アドレス信号で1本の伝送線を共用', note: '配線本数が少ない' },
  title,
  note,
}: {
  left?: { label: string; desc: string; note: string };
  right?: { label: string; desc: string; note: string };
  title?: string;
  note?: string;
}) {
  const H = 172;
  const panel = (x: number, d: { label: string; desc: string; note: string }, col: string, loop: boolean) => (
    <G>
      <Rect x={x + 8} y={30} width={30} height={26} fill="#FFFFFF" stroke={col} strokeWidth={2} rx={4} />
      <SvgText x={x + 23} y={46} fontSize={8} fill={col} textAnchor="middle" fontWeight="bold">受信機</SvgText>
      {loop ? (
        <G>
          <Line x1={x + 38} y1={43} x2={x + 118} y2={43} stroke={col} strokeWidth={2} />
          {[0, 1, 2].map(i => (
            <Circle key={i} cx={x + 60 + i * 28} cy={43} r={5} fill={col} />
          ))}
        </G>
      ) : (
        [0, 1, 2].map(i => (
          <Line key={i} x1={x + 38} y1={38 + i * 2} x2={x + 118} y2={20 + i * 22} stroke={col} strokeWidth={1.5} />
        ))
      )}
      {!loop && [0, 1, 2].map(i => (
        <Circle key={i} cx={x + 118} cy={20 + i * 22} r={5} fill={col} />
      ))}
      <SvgText x={x + 70} y={70} fontSize={8} fill={C.gray} textAnchor="middle">感知器</SvgText>
      <Rect x={x} y={84} width={132} height={60} fill="#F7FAFD" stroke={col} strokeWidth={1.4} rx={6} />
      <SvgText x={x + 66} y={100} fontSize={10.5} fill={col} textAnchor="middle" fontWeight="bold">{d.label}</SvgText>
      <SvgText x={x + 66} y={116} fontSize={8} fill={C.dark} textAnchor="middle">{d.desc}</SvgText>
      <SvgText x={x + 66} y={132} fontSize={8} fill={col} textAnchor="middle" fontWeight="bold">{d.note}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(2, left, C.blue, false)}
        {panel(154, right, C.green, true)}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 5. StairTypesPlan — 避難階段の種類（屋内・屋外・特別避難階段）平面図
 * -------------------------------------------------------------------- */
export function StairTypesPlan({
  types,
  title,
  note,
}: {
  types: { name: string; hasAnteroom?: boolean; desc: string }[];
  title?: string;
  note?: string;
}) {
  const n = types.length;
  const w = 92, gap = (300 - 16 - n * w) / Math.max(1, n - 1);
  const H = 158;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {types.map((t, i) => {
          const x = 8 + i * (w + gap);
          return (
            <G key={t.name}>
              {t.hasAnteroom ? (
                <G>
                  <Rect x={x} y={20} width={w * 0.42} height={56} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={3} />
                  <SvgText x={x + w * 0.21} y={50} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">付室</SvgText>
                  <Rect x={x + w * 0.46} y={20} width={w * 0.54} height={56} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={3} />
                  <SvgText x={x + w * 0.73} y={50} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">階段室</SvgText>
                </G>
              ) : (
                <G>
                  <Rect x={x} y={20} width={w} height={56} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={3} />
                  <SvgText x={x + w / 2} y={50} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">階段室</SvgText>
                </G>
              )}
              <SvgText x={x + w / 2} y={92} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">{t.name}</SvgText>
              <SvgText x={x + w / 2} y={106} fontSize={7.8} fill={C.gray} textAnchor="middle">{t.desc}</SvgText>
            </G>
          );
        })}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 6. PressurizationBalance — 加圧防排煙（付室等）の圧力バランス図
 * -------------------------------------------------------------------- */
export function PressurizationBalance({
  closedNote = '扉閉鎖時：付室と室の圧力差を確保',
  openNote = '扉開放時：煙を押し返す遮煙風速を確保',
  warnNote = '⚠ 過加圧になると扉が開かなくなる → 過圧防止装置が必須',
  title,
}: { closedNote?: string; openNote?: string; warnNote?: string; title?: string }) {
  const H = 168;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {/* 閉鎖時 */}
        <Rect x={10} y={16} width={130} height={70} fill="#F1F8F2" stroke={C.green} strokeWidth={1.6} rx={6} />
        <SvgText x={75} y={30} fontSize={9.5} fill={C.green} textAnchor="middle" fontWeight="bold">扉：閉鎖時</SvgText>
        <Rect x={70} y={40} width={8} height={38} fill={C.dark} />
        <Arrow x1={30} y1={58} x2={62} y2={58} color={C.green} w={1.6} />
        <SvgText x={46} y={52} fontSize={7.5} fill={C.green} textAnchor="middle">加圧</SvgText>
        <SvgText x={75} y={82} fontSize={7.5} fill={C.dark} textAnchor="middle">付室 ⇄ 室　圧力差を保持</SvgText>

        {/* 開放時 */}
        <Rect x={160} y={16} width={130} height={70} fill="#FDECEA" stroke={C.red} strokeWidth={1.6} rx={6} />
        <SvgText x={225} y={30} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">扉：開放時</SvgText>
        <Line x1={220} y1={40} x2={220} y2={78} stroke={C.dark} strokeWidth={2} strokeDasharray="3 2" />
        <Arrow x1={190} y1={58} x2={214} y2={58} color={C.red} w={1.6} />
        <SvgText x={200} y={52} fontSize={7.5} fill={C.red} textAnchor="middle">風速</SvgText>
        <SvgText x={225} y={82} fontSize={7.5} fill={C.dark} textAnchor="middle">煙の侵入を風圧で押し返す</SvgText>

        <SvgText x={75} y={100} fontSize={8} fill={C.dark} textAnchor="middle">{closedNote}</SvgText>
        <SvgText x={225} y={100} fontSize={8} fill={C.dark} textAnchor="middle">{openNote}</SvgText>
        <NoteText note={warnNote} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 7. FireCompartmentTypes — 防火区画の種類（面積・高層・竪穴・異種用途）
 * -------------------------------------------------------------------- */
export function FireCompartmentTypes({
  types,
  title,
  note,
}: {
  types: { name: string; desc: string; color?: string }[];
  title?: string;
  note?: string;
}) {
  const n = types.length;
  const rowH = 32;
  const H = 14 + n * rowH + (note ? 24 : 8);
  const pal = [C.blue, C.green, C.orange, C.purple];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {types.map((t, i) => {
          const y = 10 + i * rowH;
          const col = t.color ?? pal[i % pal.length];
          return (
            <G key={t.name}>
              <Rect x={14} y={y} width={272} height={rowH - 6} fill="#FFFFFF" stroke={col} strokeWidth={1.6} rx={5} />
              <Rect x={14} y={y} width={6} height={rowH - 6} fill={col} rx={3} />
              <SvgText x={26} y={y + 14} fontSize={9.5} fill={col} fontWeight="bold">{t.name}</SvgText>
              <SvgText x={26} y={y + 25} fontSize={8} fill={C.dark}>{t.desc}</SvgText>
            </G>
          );
        })}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 8. DuctPenetration — 配管・ダクトの防火区画貫通処理（温度ヒューズ比較付き）
 * -------------------------------------------------------------------- */
export function DuctPenetration({
  fdTemps = [
    { label: '一般換気', temp: 72, color: C.blue },
    { label: '厨房排気', temp: 120, color: C.orange },
    { label: '排煙系統', temp: 280, color: C.red },
  ],
  pipeNote = '配管貫通部：すき間をモルタル等で充填し、両側1m以上を不燃材の管とする',
  title,
  note,
}: { fdTemps?: { label: string; temp: number; color?: string }[]; pipeNote?: string; title?: string; note?: string }) {
  const H = 196;
  const max = Math.max(...fdTemps.map(f => f.temp)) * 1.15;
  const x0 = 70, x1 = 282;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={126} y={6} width={48} height={70} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        <SvgText x={150} y={20} fontSize={8} fill={C.gray} textAnchor="middle">防火区画の壁</SvgText>
        <Rect x={60} y={32} width={180} height={18} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} rx={3} />
        <SvgText x={150} y={45} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">ダクト（防火ダンパーFD内蔵）</SvgText>
        <Circle cx={150} cy={41} r={4} fill={C.red} />

        {fdTemps.map((f, i) => {
          const y = 86 + i * 22;
          const col = f.color ?? C.blue;
          const w = Math.max((f.temp / max) * (x1 - x0), 4);
          return (
            <G key={f.label}>
              <SvgText x={x0 - 6} y={y + 12} fontSize={8.5} fill={col} fontWeight="bold" textAnchor="end">{f.label}</SvgText>
              <Rect x={x0} y={y} width={x1 - x0} height={14} fill="#F5F8FC" rx={3} />
              <Rect x={x0} y={y} width={w} height={14} fill={col} opacity={0.85} rx={3} />
              <SvgText x={x0 + w + 6} y={y + 11} fontSize={8.5} fill={col} fontWeight="bold">{f.temp}℃</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={86 + fdTemps.length * 22 + 14} fontSize={7.8} fill={C.dark} textAnchor="middle">{pipeNote}</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 9. RiserSystemDiagram — 連結送水管・連結散水設備の系統（立て管）図
 * -------------------------------------------------------------------- */
export function RiserSystemDiagram({
  floorsShown = 6,
  startFloor = 3,
  interval = 50,
  boosterAbove = 70,
  extra,
  title,
  note,
}: {
  floorsShown?: number;
  startFloor?: number;
  interval?: number;
  boosterAbove?: number;
  extra?: string;
  title?: string;
  note?: string;
}) {
  const topY = 16, botY = 150;
  const H = 196;
  const x = 150;
  const step = (botY - topY) / floorsShown;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x} y1={topY} x2={x} y2={botY} stroke={C.dark} strokeWidth={4} />
        {Array.from({ length: floorsShown }, (_, i) => {
          const y = topY + i * step;
          const floorNo = floorsShown - i + startFloor - 1;
          return (
            <G key={i}>
              <Line x1={x - 60} y1={y} x2={x} y2={y} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
              {i >= 0 && i < floorsShown && (
                <G>
                  <Rect x={x - 2} y={y - 6} width={16} height={12} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} rx={2} />
                  <SvgText x={x + 22} y={y + 4} fontSize={7.5} fill={C.blue}>{floorNo}階 放水口</SvgText>
                </G>
              )}
            </G>
          );
        })}
        <Rect x={x - 14} y={botY} width={28} height={16} fill="#E3F2FD" stroke={C.green} strokeWidth={1.8} rx={3} />
        <SvgText x={x} y={botY + 30} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">送水口（双口・道路側）</SvgText>
        <SvgText x={x} y={12} fontSize={8} fill={C.dark} textAnchor="middle">最上部</SvgText>
        <SvgText x={x - 90} y={topY - 2} fontSize={8} fill={C.orange} textAnchor="middle">各階：水平距離{interval}m以内</SvgText>
        <Rect x={10} y={46} width={60} height={18} fill="#FDECEA" stroke={C.red} strokeWidth={1.6} rx={3} />
        <SvgText x={40} y={58} fontSize={7.2} fill={C.red} textAnchor="middle" fontWeight="bold">{boosterAbove}m超：ブースターポンプ</SvgText>
        {extra ? <SvgText x={150} y={178} fontSize={8} fill={C.dark} textAnchor="middle">{extra}</SvgText> : null}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 10. ZoneRingFloors — 自火報の区分鳴動（出火階に応じた鳴動範囲）
 * -------------------------------------------------------------------- */
export function ZoneRingFloors({
  title,
  note = '条件：地階を除く階数5以上かつ延べ面積3,000m²超の場合に区分鳴動',
}: { title?: string; note?: string }) {
  const floors = ['5F', '4F', '3F(出火)', '2F', '1F', 'B1F'];
  const ringing = [false, false, true, true, false, false]; // 3F出火の例：出火階＋直上階
  const H = 198;
  const rowH = 22;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">例：3階で出火した場合</SvgText>
        {floors.map((f, i) => {
          const y = 22 + i * rowH;
          const ring = ringing[i];
          return (
            <G key={f}>
              <Rect x={70} y={y} width={160} height={rowH - 4} fill={ring ? '#FDECEA' : '#F5F8FC'} stroke={ring ? C.red : C.light} strokeWidth={1.6} rx={3} />
              <SvgText x={150} y={y + 13} fontSize={9} fill={ring ? C.red : C.gray} textAnchor="middle" fontWeight={ring ? 'bold' : 'normal'}>
                {f}{ring ? '　🔔 鳴動' : ''}
              </SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={22 + floors.length * rowH + 14} fontSize={8} fill={C.dark} textAnchor="middle">
          2階以上で出火→出火階＋直上階／1階出火→＋地階／地階出火→＋他の地階
        </SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 11. EmergencyElevatorDiagram — 非常用エレベーターの位置づけ（高さ・用途）
 * -------------------------------------------------------------------- */
export function EmergencyElevatorDiagram({
  heightThreshold = 31,
  title,
  note = '非常用エレベーターは消防隊の活動用。避難は原則として階段を使用する',
}: { heightThreshold?: number; title?: string; note?: string }) {
  const H = 178;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={60} y={10} width={180} height={120} fill="#F7FAFD" stroke={C.dark} strokeWidth={1.8} />
        <Line x1={60} y1={46} x2={240} y2={46} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 3" />
        <SvgText x={244} y={50} fontSize={8} fill={C.red} fontWeight="bold">高さ{heightThreshold}m超</SvgText>

        <Rect x={78} y={10} width={38} height={120} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={97} y={66} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">非常用{'\n'}EV</SvgText>
        <Rect x={78} y={30} width={38} height={14} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.2} />
        <SvgText x={97} y={40} fontSize={6.5} fill={C.blue} textAnchor="middle">乗降ロビー</SvgText>

        <Rect x={184} y={10} width={38} height={120} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} />
        <SvgText x={203} y={76} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">避難{'\n'}階段</SvgText>

        <SvgText x={97} y={142} fontSize={8} fill={C.blue} textAnchor="middle">消防隊専用</SvgText>
        <SvgText x={203} y={142} fontSize={8} fill={C.orange} textAnchor="middle">在館者の避難経路</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 12. RackWarehouseSP — ラック式倉庫のスプリンクラー配置断面図
 * -------------------------------------------------------------------- */
export function RackWarehouseSP({
  title,
  note = '火災荷重が大きいため基準個数・水源水量が増加し、ラック内にもヘッドを設置する',
}: { title?: string; note?: string }) {
  const H = 178;
  const rackX = [40, 130, 220];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={20} y={12} width={260} height={8} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={24} y={8} fontSize={8} fill={C.gray}>天井</SvgText>
        {[70, 150, 230].map(x => (
          <Circle key={x} cx={x} cy={24} r={4} fill={C.red} />
        ))}
        {rackX.map(x => (
          <G key={x}>
            <Rect x={x} y={30} width={40} height={100} fill="none" stroke={C.gray} strokeWidth={1.4} />
            {[55, 80, 105].map(y => (
              <G key={y}>
                <Line x1={x} y1={y} x2={x + 40} y2={y} stroke={C.gray} strokeWidth={1} />
                <Circle cx={x + 20} cy={y} r={3} fill={C.blue} />
              </G>
            ))}
          </G>
        ))}
        <SvgText x={150} y={146} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">ラック内ヘッド（各段）</SvgText>
        <Line x1={20} y1={130} x2={280} y2={130} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={24} y={144} fontSize={8} fill={C.gray}>床面</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 13. GasDetectorPlacement — ガス比重に応じた検知器設置位置（天井付近／床面付近）
 * -------------------------------------------------------------------- */
export function GasDetectorPlacement({
  heavierThanAir = false,
  gasName = '可燃性ガス',
  title,
  note = '⚠ ガスの比重を誤ると検知器が全く働かない',
}: { heavierThanAir?: boolean; gasName?: string; title?: string; note?: string }) {
  const ceil = 30, floor = 130;
  const H = 168;
  const detY = heavierThanAir ? floor - 16 : ceil + 2;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={26} y={ceil} width={248} height={floor - ceil} fill="#FAFCFE" stroke={C.dark} strokeWidth={2} />
        <Line x1={26} y1={ceil} x2={274} y2={ceil} stroke={C.dark} strokeWidth={3} />
        <Line x1={26} y1={floor} x2={274} y2={floor} stroke={C.dark} strokeWidth={3} />
        <SvgText x={30} y={ceil - 6} fontSize={9} fill={C.gray}>天井</SvgText>
        <SvgText x={30} y={floor + 12} fontSize={9} fill={C.gray}>床面</SvgText>

        <Rect x={130} y={floor - 30} width={40} height={30} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.6} rx={3} />
        <SvgText x={150} y={floor - 12} fontSize={8.5} fill={C.dark} textAnchor="middle">ガス使用機器</SvgText>

        <Rect x={200} y={detY} width={48} height={20} fill={heavierThanAir ? '#FDECEA' : '#E3F2FD'} stroke={heavierThanAir ? C.red : C.blue} strokeWidth={2} rx={3} />
        <SvgText x={224} y={detY + 13} fontSize={8} fill={heavierThanAir ? C.red : C.blue} textAnchor="middle" fontWeight="bold">検知器</SvgText>

        <SvgText x={150} y={heavierThanAir ? ceil - 10 : floor + 28} fontSize={9} fill={C.gray} textAnchor="middle">
          {gasName}（比重 {heavierThanAir ? '1より大' : '1より小'}）
        </SvgText>
        <SvgText x={224} y={heavierThanAir ? detY - 6 : detY + 32} fontSize={8} fill={heavierThanAir ? C.red : C.blue} textAnchor="middle">
          {heavierThanAir ? '床面付近に滞留' : '天井付近に滞留'}
        </SvgText>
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
