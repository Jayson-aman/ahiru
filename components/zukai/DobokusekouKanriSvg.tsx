import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級土木施工管理技士「施工管理法」(subject: 'kanri', id prefix: ds-kanri) 専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / SekokanKanriSvg / DenkisekouSekouSvg /
 * KikaisekouSekouSvg / KankojiSekouSvg / Nikkyu1SekouSvg）で表現しづらい、
 * 盛土の含水比－密度曲線（最適含水比）と、ネットワーク工程表の前進計算・後進計算を
 * ノード図で示す図解をここに追加する。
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
 * 盛土の含水比－乾燥密度曲線：最適含水比付近で最大乾燥密度となる山型の曲線を示し、
 * 含水比が高すぎる・低すぎる場合の対応（曝気乾燥・散水）を併記する。
 */
export function CompactionCurveDiagram({
  note,
  title,
}: { note?: string; title?: string }) {
  const x0 = 34, x1 = 282, y0 = 150, yTop = 30;
  const peakX = 170;
  const curve = `M ${x0} 118 C 110 70 150 ${yTop} ${peakX} ${yTop} C 200 ${yTop + 4} 250 70 ${x1 - 10} 120`;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={x0} y1={y0} x2={x0} y2={yTop - 6} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={166} fontSize={9.5} fill={C.dark} textAnchor="middle">含水比 w（低い←　　→高い）</SvgText>
        <SvgText x={16} y={88} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 16 88)">乾燥密度 ρd</SvgText>
        <Path d={curve} stroke={C.blue} strokeWidth={2.6} fill="none" />
        <Line x1={peakX} y1={yTop} x2={peakX} y2={y0} stroke={C.red} strokeWidth={1.3} strokeDasharray="3 2" />
        <Circle cx={peakX} cy={yTop} r={4.5} fill={C.red} />
        <SvgText x={peakX} y={yTop - 10} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">最大乾燥密度</SvgText>
        <SvgText x={peakX} y={y0 + 16} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">最適含水比 wopt</SvgText>

        <SvgText x={x0 + 20} y={100} fontSize={8} fill={C.orange} textAnchor="middle">含水比低すぎ</SvgText>
        <SvgText x={x0 + 20} y={112} fontSize={7.5} fill={C.gray} textAnchor="middle">→散水で調整</SvgText>
        <SvgText x={x1 - 24} y={102} fontSize={8} fill={C.orange} textAnchor="middle">含水比高すぎ</SvgText>
        <SvgText x={x1 - 24} y={114} fontSize={7.5} fill={C.gray} textAnchor="middle">→曝気乾燥で調整</SvgText>

        <SvgText x={150} y={178} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ 高すぎる含水比は締固めエネルギーの増加だけでは解決しない'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/**
 * ネットワーク工程表の前進計算（EST）・後進計算（LFT）をノード図で示す。
 * 上段に最早結合点時刻（EST）、下段に最遅結合点時刻（LFT）を表示し、
 * 前進計算は左→右、後進計算は右→左の順で行うことを矢印で示す。
 */
export function ForwardBackwardPassDiagram({
  note,
  title,
}: { note?: string; title?: string }) {
  const nodes = [
    { x: 30, est: 0, lft: 0 },
    { x: 110, est: 4, lft: 4 },
    { x: 190, est: 9, lft: 10 },
    { x: 270, est: 13, lft: 13 },
  ];
  const y = 70;
  const edges: { a: number; b: number; label: string }[] = [
    { a: 0, b: 1, label: '作業A（4日）' },
    { a: 1, b: 2, label: '作業B（5日）' },
    { a: 2, b: 3, label: '作業C（4日・CP）' },
  ];
  return (
    <Wrap ratio={300 / 182} title={title}>
      <Svg viewBox="0 0 300 182" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">
          前進計算（EST）：開始→終了（左→右）
        </SvgText>
        {edges.map((e, i) => (
          <G key={`f${i}`}>
            <Arrow x1={nodes[e.a].x + 13} y1={y} x2={nodes[e.b].x - 13} y2={y} color={C.blue} w={1.8} />
            <SvgText x={(nodes[e.a].x + nodes[e.b].x) / 2} y={y - 8} fontSize={7.5} fill={C.blue} textAnchor="middle">{e.label}</SvgText>
          </G>
        ))}
        {nodes.map((n, i) => (
          <G key={`n${i}`}>
            <Circle cx={n.x} cy={y} r={13} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
            <SvgText x={n.x} y={y + 4} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">{i + 1}</SvgText>
            <SvgText x={n.x} y={y - 20} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">EST={n.est}</SvgText>
            <SvgText x={n.x} y={y + 34} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">LFT={n.lft}</SvgText>
          </G>
        ))}
        {edges.slice().reverse().map((e, i) => (
          <G key={`b${i}`}>
            <Arrow x1={nodes[e.b].x - 13} y1={y + 54} x2={nodes[e.a].x + 13} y2={y + 54} color={C.red} w={1.8} />
          </G>
        ))}
        <SvgText x={150} y={y + 68} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">
          後進計算（LFT）：終了→開始（右→左、全体工期を起点に逆算）
        </SvgText>
        <SvgText x={150} y={y + 84} fontSize={8.5} fill={C.dark} textAnchor="middle">
          結合点③：EST＝前の作業の最早完了の最大値／LFT＝後続の最遅開始の最小値
        </SvgText>
        <SvgText x={150} y={y + 98} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ 後進計算は、前進計算で求めた全体工期を起点に行う'}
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
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 4 },
});
