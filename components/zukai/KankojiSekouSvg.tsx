import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級管工事施工管理技士「施工管理法」(subject: 'sekou', id prefix: kj-sekou) 専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / Nikkyu1SekouSvg / SekokanKanriSvg / KyusuiKohoSvg）で
 * 表現しづらい、管理図の異常判定パターンや品質コストの構造などをここに追加する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * 管理図の異常判定：限界線を超えなくても「連・傾向・周期性」等の並び方のクセがあれば
 * 異常と判定することを示す（点の位置だけでなく並び方を見る点がポイント）。
 */
export function ControlChartPatternDiagram({
  note,
  title,
}: { note?: string; title?: string }) {
  const x0 = 24, x1 = 284, y0 = 150;
  const uclY = 36, clY = 84, lclY = 132;
  // 限界線内だが右上がりの「傾向（トレンド）」を示す点列
  const pts = [128, 118, 104, 96, 82, 70, 58, 50];
  const px = (i: number) => x0 + 14 + i * ((x1 - x0 - 28) / (pts.length - 1));
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={x0} y1={uclY} x2={x1} y2={uclY} stroke={C.red} strokeWidth={1.6} />
        <SvgText x={x1 + 2} y={uclY + 3} fontSize={8} fill={C.red}>UCL</SvgText>
        <Line x1={x0} y1={clY} x2={x1} y2={clY} stroke={C.blue} strokeWidth={1.3} strokeDasharray="4 3" />
        <SvgText x={x1 + 2} y={clY + 3} fontSize={8} fill={C.blue}>CL</SvgText>
        <Line x1={x0} y1={lclY} x2={x1} y2={lclY} stroke={C.red} strokeWidth={1.6} />
        <SvgText x={x1 + 2} y={lclY + 3} fontSize={8} fill={C.red}>LCL</SvgText>

        <Path
          d={`M ${pts.map((y, i) => `${px(i)},${y}`).join(' L ')}`}
          stroke={C.orange}
          strokeWidth={1.8}
          fill="none"
        />
        {pts.map((y, i) => (
          <Circle key={i} cx={px(i)} cy={y} r={3.2} fill={C.orange} />
        ))}
        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          点はUCL・LCLの内側でも一方向に並び続けている（傾向）
        </SvgText>
        <Rect x={44} y={158} width={212} height={18} fill="#FFF3E0" rx={4} />
        <SvgText x={150} y={171} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          連・傾向・周期性も異常の兆候として判定する
        </SvgText>
        {note ? (
          <SvgText x={150} y={188} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 品質コストの構造：予防コスト・評価コスト・失敗コストの3分類を、
 * 投資額は小さく積み重なる一方で失敗コストが最も大きくなりやすい関係として示す。
 */
export function QualityCostDiagram({
  note,
  title,
}: { note?: string; title?: string }) {
  const bars = [
    { label: '予防コスト', sub: '標準整備・教育訓練（未然防止）', w: 70, col: C.green },
    { label: '評価コスト', sub: '検査・試験（品質確認）', w: 120, col: C.blue },
    { label: '失敗コスト', sub: '手直し・廃棄・クレーム対応', w: 210, col: C.red },
  ];
  const x0 = 96;
  return (
    <Wrap ratio={300 / 176} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        {bars.map((b, i) => {
          const y = 16 + i * 42;
          return (
            <G key={b.label}>
              <SvgText x={x0 - 8} y={y + 15} fontSize={9.5} fill={b.col} textAnchor="end" fontWeight="bold">{b.label}</SvgText>
              <Rect x={x0} y={y} width={b.w} height={22} fill={b.col} opacity={0.88} rx={4} />
              <SvgText x={x0 + b.w + 6} y={y + 15} fontSize={8} fill={C.dark}>{b.sub}</SvgText>
            </G>
          );
        })}
        <Arrow x1={x0 + 8} y1={150} x2={x0 + 8} y2={28} color={C.gray} w={1.4} />
        <SvgText x={x0 + 14} y={148} fontSize={8} fill={C.gray}>予防への投資を増やす</SvgText>
        <SvgText x={150} y={162} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 予防コストを削ると失敗コストが総コストを押し上げる
        </SvgText>
        {note ? (
          <SvgText x={150} y={173} fontSize={8} fill={C.gray} textAnchor="middle">{note}</SvgText>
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
