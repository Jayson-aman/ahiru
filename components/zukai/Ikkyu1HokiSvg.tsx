import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { C } from './ZukaiSvg';

/**
 * 一級建築士「建築法規」専用のSVG図解部品。
 * 既存の汎用コンポーネント(ComparePanel/SpecTable/FlowSteps等)では表現しにくい、
 * 斜線制限・日影規制のような断面的・幾何的な論点をここで描く。
 */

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

/** 隣地斜線制限・北側斜線制限の断面図 */
export function SlantLineSection({
  type,
  title,
}: { type: 'adjacent' | 'north'; title?: string }) {
  const W = 320, H = 210;
  const groundY = 176;
  const boundaryX = 90;
  const isAdjacent = type === 'adjacent';
  // 隣地斜線：立上り20m(住居系)/31m(商業系等)＋勾配1.25(又は2.5)
  // 北側斜線：立上り5m(第一種・二種低層等)/10m(中高層住居専用地域)＋勾配1.25
  const riseLabel = isAdjacent ? '立上り 20m(又は31m)' : '立上り 5m(又は10m)';
  const slopeLabel = isAdjacent ? '勾配 1.25(又は2.5)' : '勾配 1.25';
  const riseY = groundY - 60; // 立上り位置(模式)
  const slopeTopX = 260, slopeTopY = 30;
  const buildingColor = '#90A4AE';
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 地盤線 */}
        <Line x1={10} y1={groundY} x2={W - 10} y2={groundY} stroke={C.dark} strokeWidth={2} />
        <SvgText x={14} y={groundY + 14} fontSize={9} fill={C.dark}>
          {isAdjacent ? '隣地境界線' : '北側の隣地境界線'}
        </SvgText>
        {/* 境界線(立上りの基準線) */}
        <Line x1={boundaryX} y1={groundY} x2={boundaryX} y2={10} stroke={C.gray} strokeDasharray="3,3" strokeWidth={1.2} />
        {/* 建築可能範囲(建物の輪郭、参考) */}
        <Rect x={boundaryX + 6} y={riseY} width={60} height={groundY - riseY} fill={buildingColor} opacity={0.35} />
        <Rect x={boundaryX + 66} y={slopeTopY + 8} width={70} height={groundY - slopeTopY - 8} fill={buildingColor} opacity={0.2} />
        {/* 立上り線 */}
        <Line x1={boundaryX} y1={riseY} x2={boundaryX + 24} y2={riseY} stroke={C.blue} strokeWidth={2} />
        <SvgText x={boundaryX + 28} y={riseY + 4} fontSize={9} fill={C.blue} fontWeight="bold">{riseLabel}</SvgText>
        {/* 斜線(勾配) */}
        <Line x1={boundaryX} y1={riseY} x2={slopeTopX} y2={slopeTopY} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={slopeTopX - 70} y={slopeTopY + 22} fontSize={9} fill={C.red} fontWeight="bold">{slopeLabel}</SvgText>
        {/* 立上り部の寸法線 */}
        <Line x1={boundaryX - 14} y1={groundY} x2={boundaryX - 14} y2={riseY} stroke={C.gray} strokeWidth={1} />
        <Polygon points={`${boundaryX - 14},${groundY} ${boundaryX - 17},${groundY - 7} ${boundaryX - 11},${groundY - 7}`} fill={C.gray} />
        <Polygon points={`${boundaryX - 14},${riseY} ${boundaryX - 17},${riseY + 7} ${boundaryX - 11},${riseY + 7}`} fill={C.gray} />
        <SvgText x={W - 120} y={H - 8} fontSize={9.5} fill={C.dark} fontWeight="bold">
          {isAdjacent
            ? '⚠ 住居系は20m・1.25、商業系等は31m・2.5が基本(用途地域により異なる)'
            : '⚠ 北側斜線は第一種・第二種低層/中高層住居専用地域にのみ適用'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 日影規制(日影による中高層建築物の高さの制限)の模式図 */
export function ShadowTimeDiagram({ title }: { title?: string }) {
  const W = 320, H = 200;
  const cx = 160, cy = 150;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 建築物(敷地内) */}
        <Rect x={cx - 24} y={cy - 70} width={48} height={70} fill="#90A4AE" opacity={0.6} rx={3} />
        <SvgText x={cx} y={cy - 76} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">対象建築物</SvgText>
        {/* 測定線(4m・6.5m・10m) */}
        {[
          { r: 40, label: '4m又は6.5m測定線', color: C.blue },
          { r: 86, label: '10m測定線', color: C.red },
        ].map((ring) => (
          <G key={ring.label}>
            <Path
              d={`M ${cx - ring.r} ${cy} A ${ring.r} ${ring.r} 0 0 1 ${cx + ring.r} ${cy}`}
              stroke={ring.color}
              strokeWidth={1.6}
              strokeDasharray="5,3"
              fill="none"
            />
          </G>
        ))}
        <SvgText x={cx - 95} y={cy + 14} fontSize={8.5} fill={C.blue} fontWeight="bold">4m/6.5m測定線</SvgText>
        <SvgText x={cx + 55} y={cy + 30} fontSize={8.5} fill={C.red} fontWeight="bold">10m測定線</SvgText>
        {/* 地盤線 */}
        <Line x1={10} y1={cy} x2={W - 10} y2={cy} stroke={C.dark} strokeWidth={2} />
        <SvgText x={14} y={cy + 44} fontSize={9} fill={C.dark}>敷地境界線からの水平距離で測定線を設定</SvgText>
        <SvgText x={14} y={H - 10} fontSize={9.5} fill={C.dark} fontWeight="bold">
          ⚠ 測定時刻は冬至日の真太陽時8時〜16時(北海道は9時〜15時)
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
