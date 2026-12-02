import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G, Circle } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級建築施工管理技士「法規」専用のSVG図解部品。
 * 標準カラーパレット: C.blue/C.red/C.green/C.orange/C.gray/C.dark + PURPLE(本ファイル)。
 * 既存の汎用プリミティブ(ComparePanel/ThreeWayCompare/FlowSteps/SpecTable/LegalHierarchy 等 = GasSvg、
 * MultiColTable/AreaDivisionDiagram/FloorRangeHighlight等 = KenchikuHokiSvg、
 * RoadSlantSection/SetbackDiagram/CoverageRatioDiagram/FloorAreaRatioDiagram/LimitCompareBar = Nikkyu1HokiSvg、
 * SlantLineSection/ShadowTimeDiagram = Ikkyu1HokiSvg)で表現しにくい、
 * 建設業法の技術者制度・下請関係・金額基準などの論点のみをここで描く。
 */

const PURPLE = '#6A1B9A';

function Wrap({ children, ratio = 1.6, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 複数行テキストを描く(\nで改行) */
function MultiLineText({
  x, y0, lines, fontSize = 8, fill = '#FFFFFF', bold = false, lineH = 11, anchor = 'middle',
}: {
  x: number; y0: number; lines: string; fontSize?: number; fill?: string; bold?: boolean; lineH?: number;
  anchor?: 'start' | 'middle' | 'end';
}) {
  const arr = lines.split('\n');
  return (
    <G>
      {arr.map((ln, i) => (
        <SvgText key={i} x={x} y={y0 + i * lineH} fontSize={fontSize} fill={fill} fontWeight={bold ? 'bold' : 'normal'} textAnchor={anchor}>
          {ln}
        </SvgText>
      ))}
    </G>
  );
}

/**
 * 組織図：1つの統括的な立場(root)から複数の実務担当(children)へ指揮・分担が及ぶ体制図。
 * 安全衛生管理体制(統括安全衛生責任者→安全衛生責任者等)や統括防火管理の体制を表現する。
 */
export function OrgChart({
  title,
  root,
  children,
  note,
}: {
  title?: string;
  root: { label: string; sub?: string };
  children: { label: string; sub?: string; color?: string }[];
  note?: string;
}) {
  const W = 300;
  const n = Math.max(1, children.length);
  const boxW = Math.min(132, (W - 20 - (n - 1) * 10) / n);
  const gap = n > 1 ? (W - 20 - n * boxW) / (n - 1) : 0;
  const H = 150 + (note ? 22 : 4);
  const cols = [C.blue, C.green, C.orange, C.red, PURPLE];
  const rootH = root.sub ? 40 : 30;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={W / 2 - 74} y={8} width={148} height={rootH} fill={C.dark} rx={5} />
        <SvgText x={W / 2} y={8 + 16} fontSize={10} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{root.label}</SvgText>
        {root.sub ? <SvgText x={W / 2} y={8 + 29} fontSize={8} fill="#FFFFFF" textAnchor="middle">{root.sub}</SvgText> : null}
        <Line x1={W / 2} y1={8 + rootH} x2={W / 2} y2={8 + rootH + 14} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={10 + boxW / 2} y1={8 + rootH + 14} x2={W - 10 - boxW / 2} y2={8 + rootH + 14} stroke={C.gray} strokeWidth={1.6} />
        {children.map((ch, i) => {
          const x = 10 + i * (boxW + gap);
          const col = ch.color ?? cols[i % cols.length];
          const y = 8 + rootH + 14;
          return (
            <G key={i}>
              <Line x1={x + boxW / 2} y1={y} x2={x + boxW / 2} y2={y + 12} stroke={C.gray} strokeWidth={1.6} />
              <Rect x={x} y={y + 12} width={boxW} height={54} fill="#FFFFFF" stroke={col} strokeWidth={2} rx={5} />
              <MultiLineText x={x + boxW / 2} y0={y + 28} lines={ch.label} fontSize={9} fill={col} bold lineH={11} />
              {ch.sub ? <MultiLineText x={x + boxW / 2} y0={y + 50} lines={ch.sub} fontSize={7.5} fill={C.dark} lineH={9} /> : null}
            </G>
          );
        })}
        {note ? (
          <SvgText x={W / 2} y={H - 8} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 金額・規模のしきい値で義務や許可の内容が切り替わる論点を表現する(専任技術者・特定建設業許可・
 * 施工体制台帳の作成義務等)。閾値未満／以上で2区分に分かれることを横方向の数直線で示す。
 */
export function ThresholdSplit({
  title,
  thresholdLabel,
  belowLabel,
  belowResult,
  aboveLabel,
  aboveResult,
  note,
}: {
  title?: string;
  thresholdLabel: string;
  belowLabel: string;
  belowResult: string;
  aboveLabel: string;
  aboveResult: string;
  note?: string;
}) {
  const W = 300, H = 160;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={20} y1={66} x2={280} y2={66} stroke={C.dark} strokeWidth={2} />
        <Circle cx={150} cy={66} r={4.5} fill={C.red} />
        <SvgText x={150} y={52} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">{thresholdLabel}</SvgText>
        <Rect x={16} y={80} width={122} height={56} fill="#ECEFF1" rx={6} />
        <MultiLineText x={77} y0={96} lines={belowLabel} fontSize={9} fill={C.gray} bold lineH={11} />
        <MultiLineText x={77} y0={belowLabel.includes('\n') ? 96 + 22 : 96 + 14} lines={belowResult} fontSize={8} fill={C.dark} lineH={10} />
        <Rect x={162} y={80} width={122} height={56} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.4} rx={6} />
        <MultiLineText x={223} y0={96} lines={aboveLabel} fontSize={9} fill={C.blue} bold lineH={11} />
        <MultiLineText x={223} y0={aboveLabel.includes('\n') ? 96 + 22 : 96 + 14} lines={aboveResult} fontSize={8} fill={C.dark} lineH={10} />
        <SvgText x={78} y={H - (note ? 30 : 12)} fontSize={8} fill={C.gray} textAnchor="middle">◀ 未満</SvgText>
        <SvgText x={222} y={H - (note ? 30 : 12)} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">以上 ▶</SvgText>
      </Svg>
    </Wrap>
  );
}

/**
 * 元請→一次下請→二次下請…という請負関係の重なりを示すピラミッド型の図。
 * 施工体制台帳・施工体系図、技術者の配置、一括下請負の禁止などの説明に用いる。
 */
export function SubcontractChain({
  title,
  levels,
  note,
}: {
  title?: string;
  levels: { label: string; sub?: string; color?: string }[];
  note?: string;
}) {
  const W = 300;
  const rowH = 38, gap = 16;
  const H = 16 + levels.length * (rowH + gap) - gap + (note ? 24 : 10);
  const cols = [C.dark, C.blue, C.green, C.orange, C.red];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {levels.map((lv, i) => {
          const y = 10 + i * (rowH + gap);
          const w = 262 - i * 32;
          const x = (W - w) / 2;
          const col = lv.color ?? cols[Math.min(i, cols.length - 1)];
          return (
            <G key={i}>
              <Rect x={x} y={y} width={w} height={rowH} fill={col} opacity={0.88} rx={5} />
              <SvgText x={W / 2} y={y + 16} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{lv.label}</SvgText>
              {lv.sub ? <SvgText x={W / 2} y={y + 29} fontSize={7.8} fill="#FFFFFF" textAnchor="middle">{lv.sub}</SvgText> : null}
              {i < levels.length - 1 && (
                <Arrow x1={W / 2} y1={y + rowH + 1} x2={W / 2} y2={y + rowH + gap - 2} color={C.gray} w={1.6} />
              )}
            </G>
          );
        })}
        {note ? (
          <SvgText x={W / 2} y={H - 8} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 違反の重大性に応じて段階的に重くなる行政対応(汎用版・内容はパラメータで指定) */
export function ViolationLadder({
  title,
  steps,
  note,
  headline,
}: {
  title?: string;
  steps: { name: string; desc: string; color?: string }[];
  note?: string;
  headline?: string;
}) {
  const cols = [C.green, C.orange, C.red, PURPLE];
  const H = 42 + steps.length * 29 + (note ? 0 : -16);
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={13} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {headline ?? '違反の重大性に応じて段階的に重くなる'}
        </SvgText>
        {steps.map((st, i) => {
          const y = 20 + i * 29;
          const w = 140 + i * 42;
          const col = st.color ?? cols[i % cols.length];
          return (
            <G key={st.name}>
              <Rect x={20} y={y} width={w} height={24} fill={col} opacity={0.86} rx={4} />
              <SvgText x={30} y={y + 16} fontSize={10} fill="#FFFFFF" fontWeight="bold">{st.name}</SvgText>
              <SvgText x={w + 26} y={y + 16} fontSize={8.3} fill={C.gray}>{st.desc}</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/**
 * 1つの敷地が容積率(又は建蔽率)の異なる複数の地域にわたる場合の、面積による加重平均の考え方。
 */
export function WeightedAverageAreaDiagram({
  title,
  zones,
  resultLabel,
  note,
}: {
  title?: string;
  zones: { area: number; ratio: number; label?: string }[];
  resultLabel: string;
  note?: string;
}) {
  const total = zones.reduce((sum, z) => sum + z.area, 0);
  const W = 300, H = 180;
  const barW = 260, x0 = 20;
  const cols = [C.blue, C.green, C.orange, C.red];
  let x = x0;
  const segs = zones.map((z, i) => {
    const w = (z.area / total) * barW;
    const seg = (
      <G key={i}>
        <Rect x={x} y={34} width={Math.max(0, w - 2)} height={48} fill={cols[i % cols.length]} opacity={0.78} />
        <SvgText x={x + w / 2} y={54} fontSize={8.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{z.area}㎡</SvgText>
        <SvgText x={x + w / 2} y={68} fontSize={8} fill="#FFFFFF" textAnchor="middle">容積率{z.ratio}%</SvgText>
        {z.label ? <SvgText x={x + w / 2} y={96} fontSize={7.5} fill={C.dark} textAnchor="middle">{z.label}</SvgText> : null}
      </G>
    );
    x += w;
    return seg;
  });
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={W / 2} y={16} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          敷地が複数の容積率地域にわたる場合
        </SvgText>
        {segs}
        <SvgText x={W / 2} y={122} fontSize={8.5} fill={C.dark} textAnchor="middle">
          限度＝Σ(各地域の面積×容積率)÷敷地面積の合計
        </SvgText>
        <SvgText x={W / 2} y={146} fontSize={12} fill={C.red} textAnchor="middle" fontWeight="bold">{resultLabel}</SvgText>
        <SvgText x={W / 2} y={H - 6} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 単純平均ではなく面積比に応じた加重平均で求める
        </SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 10, alignItems: 'center' },
  title: { fontSize: 13, fontWeight: '800', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#607D8B', marginTop: 6, textAlign: 'center', paddingHorizontal: 8 },
});
