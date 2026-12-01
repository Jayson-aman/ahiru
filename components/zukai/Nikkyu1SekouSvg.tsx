import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 二級建築士「建築施工」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg）で表現しづらい、
 * 施工に特有の断面図・数量計算図をここに追加する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/** ネットワーク工程表：並行する複数経路の所要日数を比較し、最長経路（クリティカルパス）を強調する */
export function ParallelPaths({
  paths,
  note,
  title,
}: {
  paths: { label: string; days: number; critical?: boolean }[];
  note?: string;
  title?: string;
}) {
  const maxDays = Math.max(...paths.map(p => p.days));
  const rowH = 32;
  const H = 20 + paths.length * rowH + (note ? 26 : 10);
  const x0 = 10;
  const barMax = 190;
  const px = (d: number) => Math.max((d / maxDays) * barMax, 8);
  const explicitCritical = paths.some(p => p.critical);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {paths.map((p, i) => {
          const y = 14 + i * rowH;
          const isCritical = explicitCritical ? !!p.critical : p.days === maxDays;
          const col = isCritical ? C.red : C.blue;
          const w = px(p.days);
          return (
            <G key={i}>
              <SvgText x={x0} y={y - 3} fontSize={9.5} fill={C.dark} fontWeight="bold">{p.label}</SvgText>
              <Rect x={x0} y={y} width={w} height={17} fill={col} opacity={isCritical ? 0.9 : 0.5} rx={3} />
              <SvgText x={x0 + w + 6} y={y + 13} fontSize={10} fill={col} fontWeight="bold">
                {p.days}日{isCritical ? '（CP）' : ''}
              </SvgText>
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

/** 鉄筋のかぶり厚さ：柱断面でコンクリート表面から帯筋外面までの最短距離を示す */
export function RebarCoverDiagram({
  coverLabel = '最小かぶり厚さ',
  note,
  title,
}: { coverLabel?: string; note?: string; title?: string }) {
  const ox = 56, oy = 30, ow = 160, oh = 108;
  const inset = 20;
  const corners: [number, number][] = [
    [ox + inset + 12, oy + inset + 12],
    [ox + ow - inset - 12, oy + inset + 12],
    [ox + inset + 12, oy + oh - inset - 12],
    [ox + ow - inset - 12, oy + oh - inset - 12],
  ];
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={ox} y={oy} width={ow} height={oh} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={3} />
        <Rect x={ox + inset} y={oy + inset} width={ow - inset * 2} height={oh - inset * 2} fill="none" stroke={C.orange} strokeWidth={2.2} rx={2} />
        <SvgText x={ox + ow / 2} y={oy + oh / 2 + 3} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">帯筋(フープ)</SvgText>
        {corners.map(([cx, cy], i) => (
          <Circle key={i} cx={cx} cy={cy} r={6} fill={C.blue} stroke={C.dark} strokeWidth={1} />
        ))}
        <Line x1={ox} y1={oy} x2={ox} y2={oy - 16} stroke={C.red} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={ox + inset} y1={oy + inset} x2={ox + inset} y2={oy - 16} stroke={C.red} strokeWidth={1} strokeDasharray="2 2" />
        <Arrow x1={ox} y1={oy - 16} x2={ox + inset} y2={oy - 16} color={C.red} w={1.8} />
        <SvgText x={ox + inset / 2} y={oy - 21} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">かぶり厚さ</SvgText>
        <SvgText x={150} y={oy + oh + 22} fontSize={9.5} fill={C.dark} textAnchor="middle">{coverLabel}</SvgText>
        <SvgText x={150} y={oy + oh + 38} fontSize={8.5} fill={C.gray} textAnchor="middle">コンクリート表面から鉄筋表面までの最短距離</SvgText>
        {note ? (
          <SvgText x={150} y={190} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 鉄筋の「あき」と「間隔」の違い：表面間の最短距離と中心間距離を並べて示す */
export function RebarSpacingDiagram({
  gapLabel = 'あき',
  gapValue,
  note,
  title,
}: { gapLabel?: string; gapValue?: string; note?: string; title?: string }) {
  const y = 76, r = 15;
  const x1 = 95, x2 = 205;
  return (
    <Wrap ratio={300 / 178} title={title}>
      <Svg viewBox="0 0 300 178" width="100%" height="100%">
        <Circle cx={x1} cy={y} r={r} fill={C.blue} stroke={C.dark} strokeWidth={1.4} />
        <Circle cx={x2} cy={y} r={r} fill={C.blue} stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={x1} y={y + 4} fontSize={9} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">鉄筋</SvgText>
        <SvgText x={x2} y={y + 4} fontSize={9} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">鉄筋</SvgText>

        <Line x1={x1 + r} y1={y - r} x2={x1 + r} y2={y - 34} stroke={C.red} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={x2 - r} y1={y - r} x2={x2 - r} y2={y - 34} stroke={C.red} strokeWidth={1} strokeDasharray="2 2" />
        <Arrow x1={x1 + r} y1={y - 34} x2={x2 - r} y2={y - 34} color={C.red} w={1.8} />
        <SvgText x={(x1 + x2) / 2} y={y - 40} fontSize={10} fill={C.red} textAnchor="middle" fontWeight="bold">
          {gapLabel}{gapValue ? `（${gapValue}）` : ''}
        </SvgText>
        <SvgText x={(x1 + x2) / 2} y={y - 20} fontSize={8} fill={C.gray} textAnchor="middle">表面間の最短距離</SvgText>

        <Line x1={x1} y1={y + r} x2={x1} y2={y + 34} stroke={C.green} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={x2} y1={y + r} x2={x2} y2={y + 34} stroke={C.green} strokeWidth={1} strokeDasharray="2 2" />
        <Arrow x1={x1} y1={y + 34} x2={x2} y2={y + 34} color={C.green} w={1.8} />
        <SvgText x={(x1 + x2) / 2} y={y + 48} fontSize={10} fill={C.green} textAnchor="middle" fontWeight="bold">間隔（中心間距離）</SvgText>

        {note ? (
          <SvgText x={150} y={172} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 型枠の側圧：コンクリートヘッドが大きいほど側圧（液圧）が増す断面図。計算式や側圧増大要因を併記できる */
export function FormworkPressureSection({
  headLabel = 'コンクリートヘッド',
  conditions,
  calc,
  note,
  title,
}: {
  headLabel?: string;
  conditions?: string[];
  calc?: { formula: string; result: string };
  note?: string;
  title?: string;
}) {
  const top = 24, bottom = 118, xL = 104, xR = 146;
  const H = 198;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={xL - 8} y={top} width={8} height={bottom - top} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.3} />
        <Rect x={xR} y={top} width={8} height={bottom - top} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.3} />
        <SvgText x={xL - 4} y={top - 6} fontSize={8} fill={C.gray} textAnchor="middle">せき板</SvgText>
        <Line x1={xL} y1={top + 18} x2={xR} y2={top + 18} stroke={C.gray} strokeWidth={1.3} strokeDasharray="3 2" />
        <SvgText x={(xL + xR) / 2} y={top + 13} fontSize={7} fill={C.gray} textAnchor="middle">セパレータ</SvgText>
        {[0, 0.34, 0.68, 1].map((f, i) => {
          const y = top + 18 + f * (bottom - top - 18);
          const len = 8 + f * 26;
          return (
            <G key={i}>
              <Arrow x1={xL} y1={y} x2={xL - len} y2={y} color={C.red} w={1.8} />
              <Arrow x1={xR + 8} y1={y} x2={xR + 8 + len} y2={y} color={C.red} w={1.8} />
            </G>
          );
        })}
        <SvgText x={xL - 40} y={bottom + 14} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">側圧</SvgText>
        <Line x1={64} y1={top + 18} x2={64} y2={bottom} stroke={C.blue} strokeWidth={1.1} strokeDasharray="2 2" />
        <Arrow x1={64} y1={top + 18} x2={64} y2={bottom} color={C.blue} w={1.4} />
        <SvgText x={40} y={(top + 18 + bottom) / 2} fontSize={8} fill={C.blue} textAnchor="middle">{headLabel}</SvgText>
        {conditions ? conditions.map((c, i) => (
          <SvgText key={i} x={198} y={30 + i * 13} fontSize={8} fill={C.dark}>・{c}</SvgText>
        )) : null}
        {calc ? (
          <G>
            <SvgText x={150} y={bottom + 32} fontSize={9.5} fill={C.dark} textAnchor="middle">{calc.formula}</SvgText>
            <SvgText x={150} y={bottom + 48} fontSize={11.5} fill={C.red} textAnchor="middle" fontWeight="bold">{calc.result}</SvgText>
          </G>
        ) : null}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 床版（スラブ）型枠支保工の断面：パイプサポートと水平つなぎの構成を示す */
export function FormworkSupportSection({
  note,
  title,
}: { note?: string; title?: string }) {
  const topY = 34, baseY = 150;
  const xs = [70, 150, 230];
  return (
    <Wrap ratio={300 / 176} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          支柱高さ3.5m超は高さ2m以内ごとに水平つなぎを二方向に設置
        </SvgText>
        <Rect x={30} y={topY - 8} width={240} height={8} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.2} />
        <SvgText x={272} y={topY - 2} fontSize={7.5} fill={C.gray}>せき板</SvgText>
        <Rect x={30} y={topY} width={240} height={7} fill="#B0BEC5" stroke={C.dark} strokeWidth={1} />
        <SvgText x={272} y={topY + 13} fontSize={7.5} fill={C.gray}>端太角</SvgText>
        {xs.map((x, i) => (
          <G key={i}>
            <Line x1={x} y1={topY + 7} x2={x} y2={baseY} stroke={C.dark} strokeWidth={4} />
            <Rect x={x - 9} y={baseY} width={18} height={10} fill={C.dark} rx={2} />
          </G>
        ))}
        <SvgText x={150} y={baseY + 22} fontSize={8.5} fill={C.gray} textAnchor="middle">パイプサポート（3本以上継いではならない）</SvgText>
        <Line x1={xs[0]} y1={(topY + baseY) / 2} x2={xs[2]} y2={(topY + baseY) / 2} stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={150} y={(topY + baseY) / 2 - 6} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">水平つなぎ</SvgText>
        {note ? (
          <SvgText x={150} y={168} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 柱の数量計算図：断面寸法と高さから、コンクリート量または型枠面積を求める過程を示す */
export function ColumnQuantityDiagram({
  side,
  height,
  count,
  mode,
  result,
  note,
  title,
}: {
  side: string;
  height: string;
  count?: number;
  mode: 'volume' | 'formwork';
  result?: string;
  note?: string;
  title?: string;
}) {
  const x = 118, y = 24, w = 70, h = 102;
  const formulaLabel = mode === 'volume' ? '断面積 × 高さ × 本数' : '周長（辺×4） × 高さ';
  return (
    <Wrap ratio={300 / 208} title={title}>
      <Svg viewBox="0 0 300 208" width="100%" height="100%">
        <Rect x={x} y={y} width={w} height={h} fill={mode === 'volume' ? '#E3F2FD' : '#FFFFFF'} stroke={C.dark} strokeWidth={2} />
        {mode === 'formwork' ? (
          <>
            <Line x1={x} y1={y} x2={x} y2={y + h} stroke={C.orange} strokeWidth={5} />
            <Line x1={x + w} y1={y} x2={x + w} y2={y + h} stroke={C.orange} strokeWidth={5} />
            <SvgText x={x - 10} y={y + h / 2} fontSize={8} fill={C.orange} textAnchor="end">型枠</SvgText>
          </>
        ) : null}
        <Arrow x1={x} y1={y - 12} x2={x + w} y2={y - 12} color={C.blue} w={1.4} />
        <SvgText x={x + w / 2} y={y - 16} fontSize={9} fill={C.blue} textAnchor="middle">{side}</SvgText>
        <Arrow x1={x + w + 16} y1={y} x2={x + w + 16} y2={y + h} color={C.green} w={1.4} />
        <SvgText x={x + w + 22} y={y + h / 2} fontSize={9} fill={C.green}>{height}</SvgText>
        {count ? (
          <SvgText x={150} y={y + h + 22} fontSize={9.5} fill={C.dark} textAnchor="middle">柱 {count}本</SvgText>
        ) : null}
        <SvgText x={150} y={y + h + 40} fontSize={9.5} fill={C.dark} textAnchor="middle">{formulaLabel}</SvgText>
        {result ? (
          <SvgText x={150} y={y + h + 58} fontSize={12} fill={C.red} textAnchor="middle" fontWeight="bold">{result}</SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={200} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 壁の型枠面積計算図：壁の見付面積から開口部の内法面積を控除する過程を示す */
export function WallFormworkDiagram({
  wallW,
  wallH,
  opening,
  result,
  note,
  title,
}: {
  wallW: string;
  wallH: string;
  opening?: { w: string; h: string };
  result?: string;
  note?: string;
  title?: string;
}) {
  const x = 40, y = 26, w = 220, h = 96;
  const ow = 72, oh = 48;
  const ox = x + (w - ow) / 2, oy = y + (h - oh) / 2;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Rect x={x} y={y} width={w} height={h} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        {opening ? (
          <>
            <Rect x={ox} y={oy} width={ow} height={oh} fill="#FFFFFF" stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
            <SvgText x={ox + ow / 2} y={oy + oh / 2 + 4} fontSize={8} fill={C.red} textAnchor="middle">
              開口 {opening.w}×{opening.h}
            </SvgText>
          </>
        ) : null}
        <Arrow x1={x} y1={y - 12} x2={x + w} y2={y - 12} color={C.blue} w={1.4} />
        <SvgText x={x + w / 2} y={y - 16} fontSize={9} fill={C.blue} textAnchor="middle">{wallW}</SvgText>
        <Arrow x1={x - 16} y1={y} x2={x - 16} y2={y + h} color={C.green} w={1.4} />
        <SvgText x={x - 22} y={y + h / 2} fontSize={9} fill={C.green} textAnchor="end">{wallH}</SvgText>
        {result ? (
          <SvgText x={150} y={y + h + 28} fontSize={11.5} fill={C.red} textAnchor="middle" fontWeight="bold">{result}</SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={y + h + 48} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
