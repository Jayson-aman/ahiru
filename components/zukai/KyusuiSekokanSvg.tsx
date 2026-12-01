import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Text as SvgText, G } from 'react-native-svg';
import { C } from './ZukaiSvg';

/**
 * 給水装置工事主任技術者「給水装置施工管理法」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / Nikkyu1SekouSvg）で表現しづらい、
 * 数値基準（トン・人数・日数・％等のしきい値）を横軸の尺度として示す図解をここに追加する。
 */

function Wrap({ children, ratio = 1.72, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * 数値基準のしきい値尺度。
 * 「○○トン以上は技能講習」「○○人以上は統括安全衛生責任者」のような
 * 一本の軸に区切り値を置いて资格・義務の切り分けを示す図解に用いる。
 */
export function ThresholdScale({
  marks,
  leftLabel,
  rightLabel,
  note,
  title,
}: {
  marks: { label: string; val: string; pos: number; color?: string }[];
  leftLabel?: string;
  rightLabel?: string;
  note?: string;
  title?: string;
}) {
  const pal = [C.blue, C.red, C.green, C.orange];
  const x0 = 26, x1 = 286, y = 58;
  return (
    <Wrap ratio={1.74} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={x0} y1={y} x2={x1} y2={y} stroke={C.dark} strokeWidth={1.8} />
        {leftLabel ? <SvgText x={x0} y={y - 8} fontSize={9} fill={C.gray}>{leftLabel}</SvgText> : null}
        {rightLabel ? <SvgText x={x1} y={y - 8} fontSize={9} fill={C.gray} textAnchor="end">{rightLabel}</SvgText> : null}
        {marks.map((m, i) => {
          const mx = x0 + (x1 - x0) * m.pos;
          const col = m.color ?? pal[i % pal.length];
          const up = i % 2 === 0;
          const ty = up ? y - 22 : y + 36;
          return (
            <G key={i}>
              <Line x1={mx} y1={y} x2={mx} y2={up ? ty + 8 : ty - 12} stroke={col} strokeWidth={1.6} />
              <Circle cx={mx} cy={y} r={4} fill={col} />
              <SvgText x={mx} y={ty} fontSize={10} fill={col} textAnchor="middle" fontWeight="bold">{m.val}</SvgText>
              <SvgText x={mx} y={up ? ty - 12 : ty + 12} fontSize={8.3} fill={C.dark} textAnchor="middle">{m.label}</SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={164} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 6, padding: 10, backgroundColor: '#FAFCFE', borderRadius: 10, borderWidth: 1, borderColor: '#E3EAF2' },
  title: { fontSize: 12, fontWeight: 'bold', color: C.dark, marginBottom: 4, textAlign: 'center' },
});
