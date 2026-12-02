import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G, Polygon } from 'react-native-svg';
import { C } from './ZukaiSvg';

/**
 * 1級電気工事施工管理技士「法規」(subject: 'hoki') 専用のSVG図解部品。
 * 既存の汎用プリミティブ(GasSvg の SpecTable/ComparePanel/ThreeWayCompare/FlowSteps/
 * LegalHierarchy/ResponsibilityChart/PenaltyLadder、SekokanHokiSvg の OrgChart/
 * ThresholdSplit/SubcontractChain/ViolationLadder、KenchikuHokiSvg の MultiColTable)
 * で表現しにくい、電気設備技術基準・電気事業法・電気工事士法等に特有の
 * 「段階的に規模・電圧・資格が積み上がっていく」論点のみをここで描く。
 */

const PURPLE = '#6A1B9A';

function Wrap({ children, ratio = 1.7, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/**
 * 段階的スケール図：規模・電圧・資格区分などが左から右へ段々と積み上がっていく関係を
 * 階段状の棒で表す(届出→登録→許可、1t未満→1t以上5t未満→5t以上、150V→300V等)。
 * 棒の高さが段階の「重さ」を表すだけの模式図であり、実際の数値軸ではない。
 */
export function GradedScale({
  title,
  segments,
  note,
  axisLabel,
}: {
  title?: string;
  segments: { label: string; value: string; desc?: string; color?: string }[];
  note?: string;
  axisLabel?: string;
}) {
  const n = Math.max(1, segments.length);
  const W = 300;
  const x0 = 18, x1 = 286;
  const stepW = (x1 - x0) / n;
  const baseY = 96;
  const H = baseY + 54 + (axisLabel ? 12 : 0) + (note ? 0 : -8);
  const cols = [C.green, C.blue, C.orange, C.red, PURPLE];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={baseY} x2={x1 + 8} y2={baseY} stroke={C.dark} strokeWidth={1.6} />
        <Polygon points={`${x1 + 10},${baseY} ${x1 + 2},${baseY - 4} ${x1 + 2},${baseY + 4}`} fill={C.dark} />
        {segments.map((seg, i) => {
          const segX = x0 + i * stepW;
          const h = 16 + i * (40 / Math.max(1, n - 1 || 1));
          const col = seg.color ?? cols[i % cols.length];
          return (
            <G key={i}>
              <Rect x={segX + 3} y={baseY - h} width={stepW - 6} height={h} fill={col} opacity={0.85} rx={3} />
              <SvgText x={segX + stepW / 2} y={baseY - h - 6} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">
                {seg.label}
              </SvgText>
              <SvgText x={segX + stepW / 2} y={baseY + 15} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">
                {seg.value}
              </SvgText>
              {seg.desc ? (
                <SvgText x={segX + stepW / 2} y={baseY + 27} fontSize={7.3} fill={C.gray} textAnchor="middle">
                  {seg.desc}
                </SvgText>
              ) : null}
            </G>
          );
        })}
        {axisLabel ? (
          <SvgText x={W / 2} y={baseY + 42} fontSize={8} fill={C.gray} textAnchor="middle">{axisLabel}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 複数の関係者が並行して役割を担う現場体制(2～4者)を簡易に示す横並びカード。 */
export function RoleCards({
  title,
  roles,
  note,
}: {
  title?: string;
  roles: { name: string; duty: string; color?: string }[];
  note?: string;
}) {
  const n = Math.max(1, roles.length);
  const W = 300;
  const boxW = Math.min(138, (W - 16 - (n - 1) * 10) / n);
  const gap = n > 1 ? (W - 16 - n * boxW) / (n - 1) : 0;
  const H = 108 + (note ? 0 : -10);
  const cols = [C.blue, C.green, C.orange, C.red];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {roles.map((r, i) => {
          const x = 8 + i * (boxW + gap);
          const col = r.color ?? cols[i % cols.length];
          return (
            <G key={i}>
              <Rect x={x} y={10} width={boxW} height={78} fill="#FFFFFF" stroke={col} strokeWidth={1.8} rx={6} />
              <Rect x={x} y={10} width={boxW} height={22} fill={col} rx={6} />
              <Rect x={x} y={22} width={boxW} height={10} fill={col} />
              <SvgText x={x + boxW / 2} y={25} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{r.name}</SvgText>
              <SvgText x={x + boxW / 2} y={48} fontSize={8} fill={C.dark} textAnchor="middle">{wrapLine(r.duty, 1)}</SvgText>
              <SvgText x={x + boxW / 2} y={62} fontSize={8} fill={C.dark} textAnchor="middle">{wrapLine(r.duty, 2)}</SvgText>
              <SvgText x={x + boxW / 2} y={76} fontSize={8} fill={C.dark} textAnchor="middle">{wrapLine(r.duty, 3)}</SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** duty文字列を「/」区切りで最大3行に割り、指定行目を返す簡易ヘルパー。 */
function wrapLine(duty: string, line: number): string {
  const parts = duty.split('/');
  return parts[line - 1] ?? '';
}

const s = StyleSheet.create({
  wrap: { marginVertical: 10, alignItems: 'center' },
  title: { fontSize: 13, fontWeight: '800', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#607D8B', marginTop: 6, textAlign: 'center', paddingHorizontal: 8 },
});
