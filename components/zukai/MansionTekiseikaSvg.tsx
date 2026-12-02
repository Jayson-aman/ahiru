import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Text as SvgText, Rect, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * マンション管理適正化法の図解で使う専用プリミティブ。
 * - AttributeCompareGrid: マンション管理士／管理業務主任者／マンション管理業者など
 *   複数の資格・制度を横に並べ、同じ項目（有効期間・欠格期間など）で数値を比較するグリッド。
 * - ProcedureTimeline: 重要事項説明の「契約締結日の何日前」のような、日数・時期を伴う
 *   手続の流れを時系列で示すタイムライン。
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

/** 複数の資格・制度を同じ項目で横並び比較するグリッド（例：マンション管理士／管理業務主任者／マンション管理業者） */
export function AttributeCompareGrid({
  columns,
  rows,
  note,
  title,
}: {
  columns: { name: string; color?: string }[];
  rows: { label: string; values: string[] }[];
  note?: string;
  title?: string;
}) {
  const pal = [C.blue, C.green, C.orange, C.red];
  const n = columns.length;
  const labelW = 70;
  const gridW = 284;
  const colW = (gridW - labelW) / n;
  const headH = 30;
  const rowH = 28;
  const top = 8;
  const H = top + headH + rows.length * rowH + (note ? 24 : 8);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {/* ヘッダー */}
        {columns.map((c, j) => {
          const x = 8 + labelW + j * colW;
          const col = c.color ?? pal[j % pal.length];
          return (
            <G key={c.name}>
              <Rect x={x} y={top} width={colW - 3} height={headH - 4} fill={col} opacity={0.92} rx={4} />
              <SvgText x={x + (colW - 3) / 2} y={top + headH / 2} fontSize={9} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {c.name}
              </SvgText>
            </G>
          );
        })}
        {/* 行 */}
        {rows.map((r, i) => {
          const y = top + headH + i * rowH;
          return (
            <G key={r.label}>
              <Rect x={8} y={y} width={gridW} height={rowH - 3} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={3} />
              <SvgText x={12} y={y + rowH / 2 - 2} fontSize={9} fill={C.dark} fontWeight="bold">{r.label}</SvgText>
              {r.values.map((v, j) => {
                const x = 8 + labelW + j * colW;
                const col = columns[j]?.color ?? pal[j % pal.length];
                return (
                  <SvgText
                    key={j}
                    x={x + (colW - 3) / 2}
                    y={y + rowH / 2 - 2}
                    fontSize={8.5}
                    fill={col}
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {v}
                  </SvgText>
                );
              })}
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

/** 「契約締結日の1週間前」のような日数・時期を伴う手続の流れを時系列で示すタイムライン */
export function ProcedureTimeline({
  steps,
  note,
  title,
}: {
  steps: { offset: string; label: string; detail?: string }[];
  note?: string;
  title?: string;
}) {
  const n = Math.max(steps.length, 1);
  const W = 320;
  const x0 = 30, x1 = W - 30;
  const stepX = (i: number) => (n === 1 ? (x0 + x1) / 2 : x0 + (i * (x1 - x0)) / (n - 1));
  const cy = 62;
  const H = 150 + (note ? 20 : 0);
  const cols = [C.blue, C.green, C.orange, C.red, C.purple];
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={cy} x2={x1} y2={cy} stroke={C.light} strokeWidth={2.4} />
        {steps.map((st, i) => {
          const x = stepX(i);
          const col = cols[i % cols.length];
          return (
            <G key={i}>
              {i < steps.length - 1 ? (
                <Arrow x1={x + 11} y1={cy} x2={stepX(i + 1) - 11} y2={cy} color={C.light} w={1.8} />
              ) : null}
              <Circle cx={x} cy={cy} r={9} fill={col} />
              <SvgText x={x} y={cy + 3.5} fontSize={8} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{i + 1}</SvgText>
              <SvgText x={x} y={cy - 18} fontSize={10.5} fill={col} fontWeight="bold" textAnchor="middle">{st.offset}</SvgText>
              <SvgText x={x} y={cy + 26} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{st.label}</SvgText>
              {st.detail ? (
                <SvgText x={x} y={cy + 40} fontSize={8} fill={C.gray} textAnchor="middle">{st.detail}</SvgText>
              ) : null}
            </G>
          );
        })}
        {note ? (
          <SvgText x={W / 2} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
