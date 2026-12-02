import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Text as SvgText, G, Path } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * コンクリート技士・診断士「施工」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / Nikkyu1SekouSvg）で表現しづらい、
 * 施工に特有の図解パターンをここに追加する。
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
 * 気温区分×セメント種類などの二次元ルックアップ表。正解に該当するセルを強調する。
 * JASS5や土木学会示方書の養生期間表、かぶり厚さ表などに用いる。
 */
export function GridTable({
  columns,
  rows,
  cornerLabel,
  highlight,
  note,
  title,
}: {
  columns: string[];
  rows: { label: string; values: string[] }[];
  cornerLabel?: string;
  highlight?: { row: number; col: number }[];
  note?: string;
  title?: string;
}) {
  const labelW = 86;
  const colW = (280 - labelW) / columns.length;
  const rowH = 24;
  const headH = 22;
  const x0 = 10;
  const y0 = 14;
  const H = y0 + headH + rows.length * rowH + (note ? 28 : 10);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {/* コーナーセル */}
        <Rect x={x0} y={y0} width={labelW} height={headH} fill="#ECEFF1" stroke={C.dark} strokeWidth={1} />
        {cornerLabel ? (
          <SvgText x={x0 + labelW / 2} y={y0 + headH / 2 + 3} fontSize={7.5} fill={C.gray} textAnchor="middle">{cornerLabel}</SvgText>
        ) : null}
        {/* 列ヘッダ */}
        {columns.map((c, ci) => (
          <G key={ci}>
            <Rect x={x0 + labelW + ci * colW} y={y0} width={colW} height={headH} fill={C.blue} opacity={0.12} stroke={C.dark} strokeWidth={1} />
            <SvgText x={x0 + labelW + ci * colW + colW / 2} y={y0 + headH / 2 + 3} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">{c}</SvgText>
          </G>
        ))}
        {/* データ行 */}
        {rows.map((r, ri) => {
          const y = y0 + headH + ri * rowH;
          return (
            <G key={ri}>
              <Rect x={x0} y={y} width={labelW} height={rowH} fill="#F7FAFD" stroke={C.dark} strokeWidth={1} />
              <SvgText x={x0 + 6} y={y + rowH / 2 + 3} fontSize={7.8} fill={C.dark} fontWeight="bold">{r.label}</SvgText>
              {r.values.map((v, ci) => {
                const isHit = !!highlight && highlight.some(h => h.row === ri && h.col === ci);
                return (
                  <G key={ci}>
                    <Rect
                      x={x0 + labelW + ci * colW}
                      y={y}
                      width={colW}
                      height={rowH}
                      fill={isHit ? '#FFF3E0' : '#FFFFFF'}
                      stroke={isHit ? C.red : '#CFD8DC'}
                      strokeWidth={isHit ? 2.4 : 1}
                    />
                    <SvgText
                      x={x0 + labelW + ci * colW + colW / 2}
                      y={y + rowH / 2 + 3}
                      fontSize={8.3}
                      fill={isHit ? C.red : C.dark}
                      textAnchor="middle"
                      fontWeight={isHit ? 'bold' : 'normal'}
                    >
                      {v}
                    </SvgText>
                  </G>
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

/** 打込み時の自由落下高さ：落下が大きいと粗骨材が先行して分離する様子を示す */
export function DropHeightDiagram({
  maxHeight = '1.5m以下',
  note,
  title,
}: { maxHeight?: string; note?: string; title?: string }) {
  const xL = 70, xR = 140, top = 24, surfaceY = 130, bottom = 150;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        {/* 型枠 */}
        <Line x1={xL} y1={top} x2={xL} y2={bottom} stroke={C.dark} strokeWidth={2.2} />
        <Line x1={xR} y1={top} x2={xR} y2={bottom} stroke={C.dark} strokeWidth={2.2} />
        <Line x1={xL} y1={bottom} x2={xR} y2={bottom} stroke={C.dark} strokeWidth={2.2} />
        {/* 既に打込んだコンクリート面 */}
        <Rect x={xL} y={surfaceY} width={xR - xL} height={bottom - surfaceY} fill="#CFD8DC" />
        {/* 落下する骨材（分離イメージ） */}
        <Circle cx={xL + 20} cy={top + 20} r={5} fill={C.gray} />
        <Circle cx={xL + 36} cy={top + 42} r={4.3} fill={C.gray} />
        <Circle cx={xL + 14} cy={top + 58} r={3.6} fill={C.gray} />
        <Circle cx={xL + 44} cy={top + 76} r={5} fill={C.gray} />
        <Circle cx={xL + 24} cy={surfaceY - 10} r={4.5} fill={C.red} />
        <SvgText x={xR + 8} y={top + 50} fontSize={7.5} fill={C.gray}>粗骨材が先行</SvgText>
        <SvgText x={xR + 8} y={top + 62} fontSize={7.5} fill={C.gray}>して落下し分離</SvgText>
        {/* 高さ表示 */}
        <Line x1={xL - 16} y1={top} x2={xL - 16} y2={surfaceY} stroke={C.red} strokeWidth={1.2} strokeDasharray="2 2" />
        <Arrow x1={xL - 16} y1={top} x2={xL - 16} y2={surfaceY} color={C.red} w={1.8} />
        <SvgText x={xL - 22} y={(top + surfaceY) / 2} fontSize={8.5} fill={C.red} textAnchor="end" fontWeight="bold">自由落下高さ</SvgText>
        <SvgText x={150} y={168} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">材料分離を生じない範囲でできるだけ小さく、一般に{maxHeight}</SvgText>
        {note ? (
          <SvgText x={150} y={184} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 1層の打込み厚さと内部振動機の挿入：下層に10cm程度挿入し一体化させる断面 */
export function LayerVibratorDiagram({
  layerThickness = '40〜50cm以下',
  insertionDepth = '10cm程度',
  spacing = '50cm以下',
  note,
  title,
}: { layerThickness?: string; insertionDepth?: string; spacing?: string; note?: string; title?: string }) {
  const xL = 46, xR = 254;
  const upperTop = 26, midY = 84, lowerBottom = 140;
  const vx1 = 120, vx2 = 180;
  const vTipY = midY + 20;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* 下層（既設） */}
        <Rect x={xL} y={midY} width={xR - xL} height={lowerBottom - midY} fill="#D7CCC8" stroke={C.dark} strokeWidth={1.5} />
        <SvgText x={xR + 4} y={(midY + lowerBottom) / 2} fontSize={7.5} fill={C.gray}>下層</SvgText>
        {/* 上層（今回打込み） */}
        <Rect x={xL} y={upperTop} width={xR - xL} height={midY - upperTop} fill="#E3F2FD" stroke={C.dark} strokeWidth={1.5} />
        <SvgText x={xR + 4} y={(upperTop + midY) / 2} fontSize={7.5} fill={C.gray}>上層</SvgText>
        <Line x1={xL} y1={midY} x2={xR} y2={midY} stroke={C.orange} strokeWidth={1.6} strokeDasharray="4 3" />
        {/* 振動機2本（挿入間隔） */}
        {[vx1, vx2].map((vx, i) => (
          <G key={i}>
            <Line x1={vx} y1={10} x2={vx} y2={vTipY} stroke={C.red} strokeWidth={4} strokeLinecap="round" />
            <Circle cx={vx} cy={vTipY} r={3.2} fill={C.red} />
          </G>
        ))}
        <SvgText x={(vx1 + vx2) / 2} y={6} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">内部振動機</SvgText>
        <Arrow x1={vx1} y1={20} x2={vx2} y2={20} color={C.green} w={1.4} />
        <SvgText x={(vx1 + vx2) / 2} y={32} fontSize={7} fill={C.green} textAnchor="middle">挿入間隔{spacing}</SvgText>
        {/* 挿入深さ */}
        <Line x1={vx1 - 14} y1={midY} x2={vx1 - 14} y2={vTipY} stroke={C.blue} strokeWidth={1.2} strokeDasharray="2 2" />
        <Arrow x1={vx1 - 14} y1={midY} x2={vx1 - 14} y2={vTipY} color={C.blue} w={1.6} />
        <SvgText x={vx1 - 18} y={(midY + vTipY) / 2} fontSize={7} fill={C.blue} textAnchor="end">下層に{insertionDepth}</SvgText>
        {/* 1層厚さ */}
        <Line x1={xL - 14} y1={upperTop} x2={xL - 14} y2={midY} stroke={C.dark} strokeWidth={1.2} strokeDasharray="2 2" />
        <Arrow x1={xL - 14} y1={upperTop} x2={xL - 14} y2={midY} color={C.dark} w={1.6} />
        <SvgText x={xL - 18} y={(upperTop + midY) / 2} fontSize={7} fill={C.dark} textAnchor="end">1層{layerThickness}</SvgText>
        {note ? (
          <SvgText x={150} y={188} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 配管の各要素を水平管に換算して積み上げる鎖状の図 */
export function PipeConversionChain({
  items,
  total,
  note,
  title,
}: { items: { label: string; raw: string; converted: string }[]; total: string; note?: string; title?: string }) {
  const n = items.length;
  const boxW = Math.min(64, (280 - (n - 1) * 8) / n);
  const gap = (280 - n * boxW) / Math.max(1, n - 1);
  const H = 128;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {items.map((it, i) => {
          const x = 10 + i * (boxW + gap);
          return (
            <G key={i}>
              <Rect x={x} y={14} width={boxW} height={40} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.8} rx={5} />
              <SvgText x={x + boxW / 2} y={30} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">{it.label}</SvgText>
              <SvgText x={x + boxW / 2} y={44} fontSize={7.5} fill={C.gray} textAnchor="middle">{it.raw}</SvgText>
              <Arrow x1={x + boxW / 2} y1={56} x2={x + boxW / 2} y2={74} color={C.orange} w={1.6} />
              <SvgText x={x + boxW / 2} y={88} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">{it.converted}</SvgText>
              {i < n - 1 && (
                <SvgText x={x + boxW + gap / 2} y={34} fontSize={11} fill={C.gray} textAnchor="middle">＋</SvgText>
              )}
            </G>
          );
        })}
        <Line x1={10} y1={98} x2={290} y2={98} stroke={C.dark} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={150} y={113} fontSize={11.5} fill={C.red} textAnchor="middle" fontWeight="bold">水平換算長さの合計　{total}</SvgText>
        {note ? (
          <SvgText x={150} y={H - 6} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** マスコンクリートの温度ひび割れ：内部拘束（表面ひび割れ）と外部拘束（貫通ひび割れ）を切り替えて表示 */
export function MassConcreteCrackDiagram({
  mode,
  note,
  title,
}: { mode: 'internal' | 'external'; note?: string; title?: string }) {
  const x = 70, y = 30, w = 160, h = 100;
  return (
    <Wrap ratio={300 / 188} title={title}>
      <Svg viewBox="0 0 300 188" width="100%" height="100%">
        <Rect x={x} y={y} width={w} height={h} fill="#F5F5F5" stroke={C.dark} strokeWidth={2} />
        {mode === 'internal' ? (
          <>
            <Circle cx={x + w / 2} cy={y + h / 2} r={28} fill={C.red} opacity={0.25} />
            <SvgText x={x + w / 2} y={y + h / 2 + 4} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">内部高温</SvgText>
            <SvgText x={x + w / 2} y={y - 6} fontSize={8} fill={C.blue} textAnchor="middle">表面（低温・拘束する側）</SvgText>
            {[0.12, 0.3, 0.5, 0.7, 0.88].map((f, i) => (
              <Line key={i} x1={x + f * w} y1={y} x2={x + f * w} y2={y + 14} stroke={C.orange} strokeWidth={2} />
            ))}
            <SvgText x={x + w / 2} y={y + h + 22} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">表面に生じる引張ひび割れ（内部拘束）</SvgText>
            <SvgText x={x + w / 2} y={y + h + 38} fontSize={8} fill={C.gray} textAnchor="middle">温度上昇期：内部の膨張を低温の表面が拘束</SvgText>
          </>
        ) : (
          <>
            <Path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h}`} stroke={C.red} strokeWidth={2.4} strokeDasharray="5 3" />
            <SvgText x={x + w / 2} y={y - 6} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">断面を貫通するひび割れ</SvgText>
            <Rect x={x - 14} y={y + h} width={w + 28} height={10} fill={C.gray} opacity={0.5} />
            <SvgText x={x + w / 2} y={y + h + 24} fontSize={8} fill={C.gray} textAnchor="middle">地盤または既設コンクリート（拘束する側）</SvgText>
            <Arrow x1={x + 18} y1={y + h / 2} x2={x + 4} y2={y + h / 2} color={C.blue} w={1.6} />
            <Arrow x1={x + w - 18} y1={y + h / 2} x2={x + w - 4} y2={y + h / 2} color={C.blue} w={1.6} />
            <SvgText x={x + w / 2} y={y + h + 40} fontSize={8} fill={C.gray} textAnchor="middle">温度降下期：全体の収縮が外部から拘束される</SvgText>
          </>
        )}
        {note ? (
          <SvgText x={150} y={180} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** ひび割れ誘発目地の断面：壁の両面にV形の欠損を設け断面欠損率を示す */
export function InduceJointSection({
  wallThickness,
  notchDepthEach,
  lossPercent,
  note,
  title,
}: { wallThickness: string; notchDepthEach: string; lossPercent?: string; note?: string; title?: string }) {
  const top = 26, bottom = 136, xL = 110, xR = 190, notch = 20;
  const midY = (top + bottom) / 2;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={xL} y={top} width={xR - xL} height={bottom - top} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        {/* 左右のV形欠損 */}
        <Path d={`M ${xL} ${midY - 16} L ${xL + notch} ${midY} L ${xL} ${midY + 16}`} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
        <Path d={`M ${xR} ${midY - 16} L ${xR - notch} ${midY} L ${xR} ${midY + 16}`} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
        {/* 残る有効断面（点線） */}
        <Line x1={xL + notch} y1={top} x2={xL + notch} y2={bottom} stroke={C.green} strokeWidth={1.2} strokeDasharray="3 2" />
        <Line x1={xR - notch} y1={top} x2={xR - notch} y2={bottom} stroke={C.green} strokeWidth={1.2} strokeDasharray="3 2" />
        <Arrow x1={xL} y1={16} x2={xR} y2={16} color={C.blue} w={1.4} />
        <SvgText x={(xL + xR) / 2} y={12} fontSize={8} fill={C.blue} textAnchor="middle">壁厚 {wallThickness}</SvgText>
        <Arrow x1={xL + notch + 14} y1={midY - 22} x2={xR - notch - 14} y2={midY - 22} color={C.green} w={1.2} />
        <SvgText x={(xL + xR) / 2} y={midY - 28} fontSize={7.5} fill={C.green} textAnchor="middle">有効厚さ</SvgText>
        <SvgText x={xL - 8} y={midY + 4} fontSize={7.5} fill={C.red} textAnchor="end">目地{notchDepthEach}</SvgText>
        <SvgText x={xR + 8} y={midY + 4} fontSize={7.5} fill={C.red} textAnchor="start">目地{notchDepthEach}</SvgText>
        {lossPercent ? (
          <SvgText x={150} y={bottom + 24} fontSize={11.5} fill={C.red} textAnchor="middle" fontWeight="bold">断面欠損率　{lossPercent}</SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={bottom + 42} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
