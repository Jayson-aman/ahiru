import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Rect, Text as SvgText, Polygon, G, Circle } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 建築設備士「建築法規」専用のSVG図解部品。
 * 標準カラーパレット: C.blue/C.red/C.green/C.orange/C.gray/C.dark + PURPLE（本ファイル）。
 * 既存の汎用プリミティブ（ComparePanel/SpecTable/FlowSteps/LegalHierarchy等 = GasSvg、
 * RoadSlantSection/SetbackDiagram/CoverageRatioDiagram等 = Nikkyu1HokiSvg、
 * SlantLineSection/ShadowTimeDiagram = Ikkyu1HokiSvg）で表現しにくい論点のみをここで描く。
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

/** 全角文字を想定した粗いワードラップ(1行あたりの概算文字数で分割、最大行数を超えたら末尾を省略) */
function wrapText(text: string, maxChars: number, maxLines = 2): string[] {
  const chars = Array.from(text ?? '');
  if (chars.length === 0) return [''];
  const lines: string[] = [];
  let i = 0;
  while (i < chars.length && lines.length < maxLines) {
    lines.push(chars.slice(i, i + maxChars).join(''));
    i += maxChars;
  }
  if (i < chars.length && lines.length > 0) {
    lines[lines.length - 1] = lines[lines.length - 1].slice(0, Math.max(0, maxChars - 1)) + '…';
  }
  return lines;
}

/**
 * 汎用：3列の対応表(項目／内容／備考など)。
 * 自動生成バッチの大半はこのコンポーネントで表現する。
 */
export function MultiColTable({
  head,
  rows,
  title,
  note,
}: {
  head: [string, string, string];
  rows: [string, string, string][];
  title?: string;
  note?: string;
}) {
  const colX = [14, 92, 176];
  const colW = [74, 80, 110];
  const fontSize = 8.2;
  const charsPerLine = [10, 11, 15];
  const lineH = 10;
  const wrapped = rows.map(r => r.map((cell, ci) => wrapText(String(cell), charsPerLine[ci], 3)));
  const rowHeights = wrapped.map(cells => Math.max(...cells.map(c => c.length)) * lineH + 8);
  const top = 24;
  let y = top;
  const rowYs: number[] = [];
  for (const h of rowHeights) { rowYs.push(y); y += h; }
  const H = y + (note ? 24 : 6);
  const pal = [C.blue, C.green, C.orange, C.red, PURPLE, C.gray];
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={colX[0] + colW[0] / 2} y={13} fontSize={8.5} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[0]}</SvgText>
        <SvgText x={colX[1] + colW[1] / 2} y={13} fontSize={8.5} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[1]}</SvgText>
        <SvgText x={colX[2] + colW[2] / 2} y={13} fontSize={8.5} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[2]}</SvgText>
        <Line x1={10} y1={18} x2={290} y2={18} stroke={C.dark} strokeWidth={1.3} />
        {wrapped.map((cells, ri) => {
          const ry = rowYs[ri];
          const rh = rowHeights[ri];
          const col = pal[ri % pal.length];
          return (
            <G key={ri}>
              <Rect x={10} y={ry} width={280} height={rh - 2} fill={ri % 2 ? '#F7FAFD' : '#FFFFFF'} rx={3} />
              <Rect x={10} y={ry} width={3} height={rh - 2} fill={col} rx={1.5} />
              {cells.map((lines, ci) => (
                <G key={ci}>
                  {lines.map((ln, li) => (
                    <SvgText
                      key={li}
                      x={colX[ci] + (ci === 0 ? 0 : 2)}
                      y={ry + 11 + li * lineH}
                      fontSize={fontSize}
                      fill={ci === 0 ? col : C.dark}
                      fontWeight={ci === 0 ? 'bold' : 'normal'}
                    >
                      {ln}
                    </SvgText>
                  ))}
                </G>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/** 面積区画：全体を一定面積ごとに防火壁・特定防火設備等で分割する模式図(防火壁区画・耐火構造区画の共通表現) */
export function AreaDivisionDiagram({
  zoneSize,
  zoneCount = 3,
  dividerLabel,
  totalLabel,
  title,
  note,
}: {
  zoneSize: number;
  zoneCount?: number;
  dividerLabel: string;
  totalLabel?: string;
  title?: string;
  note?: string;
}) {
  const W = 300, H = 150;
  const barY = 60, barH = 50, x0 = 20, x1 = 280;
  const zoneW = (x1 - x0) / zoneCount;
  const cols = [C.blue, C.green, C.orange, C.red, PURPLE];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={W / 2} y={18} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {totalLabel ?? `延べ面積を ${zoneSize}㎡以内ごとに区画`}
        </SvgText>
        {Array.from({ length: zoneCount }).map((_, i) => (
          <G key={i}>
            <Rect x={x0 + i * zoneW} y={barY} width={zoneW - 2} height={barH} fill={cols[i % cols.length]} opacity={0.4} />
            <SvgText x={x0 + i * zoneW + zoneW / 2} y={barY + barH / 2 + 4} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
              {zoneSize}㎡以内
            </SvgText>
          </G>
        ))}
        {Array.from({ length: zoneCount - 1 }).map((_, i) => {
          const dx = x0 + (i + 1) * zoneW;
          return (
            <G key={i}>
              <Rect x={dx - 2} y={barY - 6} width={4} height={barH + 12} fill={C.red} />
              <SvgText x={dx} y={barY - 10} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">{dividerLabel}</SvgText>
            </G>
          );
        })}
        <Line x1={x0} y1={barY + barH + 10} x2={x1} y2={barY + barH + 10} stroke={C.gray} strokeWidth={1} />
        <SvgText x={W / 2} y={H - 8} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 開口部には特定防火設備が必要(遮炎・遮煙性能)
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 建築物の階数レンジ(高層部・地階部等)を強調する断面模式図。設置義務が生じる階の範囲を示す */
export function FloorRangeHighlight({
  totalFloors,
  highlightFromAbove,
  basementFloors = 0,
  highlightFromBelow,
  highlightLabel,
  title,
  note,
}: {
  totalFloors: number;
  highlightFromAbove?: number;
  basementFloors?: number;
  highlightFromBelow?: number;
  highlightLabel: string;
  title?: string;
  note?: string;
}) {
  const floorH = 18;
  const W = 300;
  const H = 30 + (totalFloors + basementFloors) * floorH + 20;
  const x0 = 100, w = 100;
  const baseY = 30 + totalFloors * floorH;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {Array.from({ length: totalFloors }).map((_, i) => {
          const floorNo = totalFloors - i;
          const y = 30 + i * floorH;
          const hi = highlightFromAbove !== undefined && floorNo >= highlightFromAbove;
          return (
            <G key={`a${i}`}>
              <Rect x={x0} y={y} width={w} height={floorH - 1} fill={hi ? C.red : '#CFD8DC'} opacity={hi ? 0.75 : 0.6} />
              <SvgText x={x0 + w / 2} y={y + floorH / 2 + 3} fontSize={8} fill={hi ? '#FFFFFF' : C.dark} textAnchor="middle" fontWeight="bold">
                {floorNo}F
              </SvgText>
            </G>
          );
        })}
        <Line x1={x0 - 20} y1={baseY} x2={x0 + w + 20} y2={baseY} stroke={C.dark} strokeWidth={2} />
        <SvgText x={x0 - 24} y={baseY + 4} fontSize={7.5} fill={C.dark} textAnchor="end">GL</SvgText>
        {Array.from({ length: basementFloors }).map((_, i) => {
          const floorNo = -(i + 1);
          const y = baseY + i * floorH;
          const hi = highlightFromBelow !== undefined && floorNo <= highlightFromBelow;
          return (
            <G key={`b${i}`}>
              <Rect x={x0} y={y} width={w} height={floorH - 1} fill={hi ? C.red : '#B0BEC5'} opacity={hi ? 0.75 : 0.6} />
              <SvgText x={x0 + w / 2} y={y + floorH / 2 + 3} fontSize={8} fill={hi ? '#FFFFFF' : C.dark} textAnchor="middle" fontWeight="bold">
                B{i + 1}F
              </SvgText>
            </G>
          );
        })}
        <SvgText x={x0 + w + 30} y={30 + 10} fontSize={8.5} fill={C.red} fontWeight="bold">{highlightLabel}</SvgText>
        <Arrow x1={x0 + w + 28} y1={30 + 8} x2={x0 + w + 4} y2={30 + 8} color={C.red} w={1.4} />
      </Svg>
    </Wrap>
  );
}

/** 廊下幅(両側居室1.6m以上・片側居室1.2m以上)の断面比較 */
export function CorridorWidthDiagram({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 160;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 両側居室 */}
        <SvgText x={75} y={16} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">両側に居室がある廊下</SvgText>
        <Rect x={20} y={24} width={110} height={16} fill={C.blue} opacity={0.3} />
        <Rect x={20} y={64} width={110} height={16} fill={C.blue} opacity={0.3} />
        <Rect x={20} y={40} width={110} height={24} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={75} y={55} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">1.6m以上</SvgText>
        <SvgText x={38} y={34} fontSize={7.5} fill={C.gray}>居室</SvgText>
        <SvgText x={38} y={78} fontSize={7.5} fill={C.gray}>居室</SvgText>
        {/* 片側居室 */}
        <SvgText x={225} y={16} fontSize={9} fill={C.green} textAnchor="middle" fontWeight="bold">片側のみに居室がある廊下</SvgText>
        <Rect x={170} y={24} width={110} height={16} fill={C.green} opacity={0.3} />
        <Rect x={170} y={48} width={110} height={16} fill="#FFFFFF" stroke={C.green} strokeWidth={1.6} />
        <SvgText x={225} y={59} fontSize={9.5} fill={C.green} textAnchor="middle" fontWeight="bold">1.2m以上</SvgText>
        <SvgText x={188} y={34} fontSize={7.5} fill={C.gray}>居室</SvgText>
        <SvgText x={185} y={78} fontSize={7.5} fill={C.gray}>廊下の反対側は居室以外</SvgText>
        <SvgText x={W / 2} y={H - 10} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 小・中学校等では両側2.3m・片側1.8m以上など基準が異なる(令119条)
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 天空率：評定基準点から見た半球に対する建築物の投影(空を遮る割合)の概念図 */
export function SkyFactorDiagram({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 190;
  const cx = 150, cy = 170, r = 150;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke={C.blue} strokeWidth={1.6} fill="#E3F2FD" opacity={0.6} />
        <Circle cx={cx} cy={cy} r={3} fill={C.dark} />
        <SvgText x={cx} y={cy + 14} fontSize={8} fill={C.dark} textAnchor="middle">評定基準点</SvgText>
        {/* 適合建築物(斜線制限ぎりぎりの形状) */}
        <Path d={`M ${cx - 70} ${cy} L ${cx - 70} ${cy - 55} L ${cx + 10} ${cy - 95} L ${cx + 70} ${cy} Z`} fill={C.green} opacity={0.35} />
        <SvgText x={cx - 70} y={cy - 60} fontSize={8} fill={C.green} fontWeight="bold">適合建築物</SvgText>
        {/* 計画建築物(高層部分を後退させた形状) */}
        <Path d={`M ${cx - 40} ${cy} L ${cx - 40} ${cy - 40} L ${cx + 20} ${cy - 130} L ${cx + 50} ${cy - 10} L ${cx + 50} ${cy} Z`} fill={C.red} opacity={0.3} />
        <SvgText x={cx + 15} y={cy - 134} fontSize={8} fill={C.red} fontWeight="bold">計画建築物</SvgText>
        <SvgText x={cx} y={16} fontSize={8.5} fill={C.dark} textAnchor="middle">半球に投影して「空が見える割合」を比較する</SvgText>
        <SvgText x={cx} y={H - 6} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 計画建築物の天空率が適合建築物以上であれば斜線制限は適用除外
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 幅員の異なる2本の道路に接する敷地：広い道路の斜線が及ぶ範囲(2W以内かつ35m以内)の平面図 */
export function DualRoadSlantPlan({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 190;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 広い道路(下) */}
        <Rect x={10} y={150} width={280} height={24} fill="#CFD8DC" />
        <SvgText x={150} y={178} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">広い道路(幅員W1)</SvgText>
        {/* 狭い道路(左) */}
        <Rect x={10} y={30} width={22} height={120} fill="#CFD8DC" />
        <SvgText x={2} y={92} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold" transform="rotate(-90 2 92)">狭い道路(W2)</SvgText>
        {/* 敷地 */}
        <Rect x={32} y={30} width={258} height={120} fill="#F1F8E9" stroke={C.green} strokeWidth={1.4} />
        <SvgText x={200} y={44} fontSize={8.5} fill={C.green} fontWeight="bold">敷地</SvgText>
        {/* 広い道路の斜線が適用される範囲(2W1以内) */}
        <Rect x={32} y={30} width={150} height={120} fill={C.blue} opacity={0.22} />
        <Line x1={182} y1={30} x2={182} y2={150} stroke={C.blue} strokeDasharray="4,3" strokeWidth={1.4} />
        <SvgText x={107} y={70} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">広い道路の{'\n'}斜線を適用</SvgText>
        <SvgText x={236} y={70} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">それぞれの{'\n'}道路の斜線</SvgText>
        <SvgText x={150} y={16} fontSize={8.5} fill={C.dark} textAnchor="middle">広い道路の反対側境界線から2W1以内かつ35m以内の範囲</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 公園・広場等に接する敷地の建蔽率特例：公園幅の1/2を敷地境界線とみなして算定する概念図 */
export function ParkAdjacentSiteDiagram({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 170;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={20} y={20} width={260} height={40} fill="#C8E6C9" />
        <SvgText x={150} y={44} fontSize={9} fill={C.green} textAnchor="middle" fontWeight="bold">公園・広場・水面(幅W)</SvgText>
        <Rect x={20} y={60} width={260} height={90} fill="#F1F8E9" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={150} y={112} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">敷地</SvgText>
        <Line x1={20} y1={60} x2={280} y2={60} stroke={C.gray} strokeWidth={1} />
        <SvgText x={150} y={56} fontSize={7.5} fill={C.gray} textAnchor="middle">敷地境界線(現況)</SvgText>
        <Line x1={20} y1={40} x2={280} y2={40} stroke={C.red} strokeDasharray="4,3" strokeWidth={1.6} />
        <SvgText x={150} y={36} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">みなし境界線(公園側へW/2)</SvgText>
        <Arrow x1={295} y1={20} x2={295} y2={40} color={C.red} w={1.2} />
        <Arrow x1={295} y1={60} x2={295} y2={40} color={C.red} w={1.2} />
        <SvgText x={W / 2} y={H - 6} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 建蔽率算定上、公園幅の1/2だけ敷地が広がったものとみなす(法53条6項)
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 設置機器を中心とした有効範囲(半径)を複数重ねて示す平面図(屋内消火栓・自動火災報知設備等に共通) */
export function CoverageRadiusDiagram({
  radii,
  title,
  note,
}: { radii: { label: string; r: number; color?: string }[]; title?: string; note?: string }) {
  const W = 300, H = 210;
  const cx = 150, cy = 120;
  const maxR = Math.max(...radii.map(r => r.r));
  const scale = 95 / maxR;
  const cols = [C.blue, C.red, C.green, C.orange];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={10} y={20} width={280} height={200 - 20} fill="#ECEFF1" opacity={0.4} />
        {[...radii].sort((a, b) => b.r - a.r).map((rr, i) => (
          <Circle key={rr.label} cx={cx} cy={cy} r={rr.r * scale} fill="none" stroke={rr.color ?? cols[i % cols.length]} strokeWidth={1.8} strokeDasharray="5,3" />
        ))}
        <Circle cx={cx} cy={cy} r={5} fill={C.dark} />
        <SvgText x={cx} y={cy + 16} fontSize={8} fill={C.dark} textAnchor="middle">設置位置</SvgText>
        {radii.map((rr, i) => (
          <SvgText key={rr.label} x={16} y={30 + i * 14} fontSize={8.5} fill={rr.color ?? cols[i % cols.length]} fontWeight="bold">
            ● {rr.label}：半径{rr.r}m
          </SvgText>
        ))}
      </Svg>
    </Wrap>
  );
}

/** スプリンクラーヘッドの格子状配置と1個あたりの標準防護面積(約9㎡)の模式図 */
export function SprinklerGridDiagram({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 170;
  const x0 = 20, y0 = 20, cell = 65;
  const pts = [[0, 0], [1, 0], [0, 1], [1, 1]];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={x0} y={y0} width={cell * 2} height={cell * 2} fill="#FFF3E0" stroke={C.gray} strokeWidth={1} />
        {pts.map(([gx, gy], i) => (
          <G key={i}>
            <Rect x={x0 + gx * cell} y={y0 + gy * cell} width={cell} height={cell} fill="none" stroke={C.orange} strokeDasharray="3,3" strokeWidth={1} />
            <Circle cx={x0 + gx * cell + cell / 2} cy={y0 + gy * cell + cell / 2} r={6} fill={C.red} />
            <SvgText x={x0 + gx * cell + cell / 2} y={y0 + gy * cell + cell / 2 + 20} fontSize={7.5} fill={C.dark} textAnchor="middle">約9㎡/個</SvgText>
          </G>
        ))}
        <SvgText x={x0 + cell} y={y0 - 6} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">天井面に標準散水型ヘッドを格子状に配置</SvgText>
        <SvgText x={W / 2} y={H - 8} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 天井裏の高さ等により天井裏にもヘッドが必要な場合がある
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 車椅子使用者用便房の平面図(出入口幅・手すり・転回スペース) */
export function WheelchairToiletPlan({ title, note }: { title?: string; note?: string }) {
  const W = 260, H = 200;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={20} y={20} width={220} height={160} fill="#F5F5F5" stroke={C.dark} strokeWidth={2} />
        {/* 出入口 */}
        <Rect x={20} y={94} width={6} height={56} fill="#FFFFFF" />
        <Line x1={26} y1={94} x2={26} y2={150} stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={2} y={126} fontSize={7.5} fill={C.blue} fontWeight="bold" transform="rotate(-90 2 126)">出入口80cm以上</SvgText>
        {/* 転回スペース(円) */}
        <Circle cx={150} cy={100} r={55} fill="none" stroke={C.green} strokeDasharray="4,3" strokeWidth={1.6} />
        <SvgText x={150} y={100} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">転回スペース{'\n'}φ150cm以上</SvgText>
        {/* 便器 */}
        <Rect x={190} y={70} width={36} height={56} rx={10} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={208} y={100} fontSize={7.5} fill={C.dark} textAnchor="middle">便器</SvgText>
        {/* 手すり */}
        <Line x1={190} y1={66} x2={226} y2={66} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={208} y={60} fontSize={7} fill={C.red} fontWeight="bold">横手すり</SvgText>
        <Line x1={186} y1={60} x2={186} y2={130} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={176} y={100} fontSize={7} fill={C.red} fontWeight="bold" transform="rotate(-90 176 100)">縦手すり</SvgText>
        <SvgText x={W / 2} y={H - 6} fontSize={8.3} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 手すりは便座の両側(可動式を含む)に設ける
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** スロープ(傾斜路)の断面図(勾配1/12・手すり・踊り場) */
export function SlopeDiagram({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 170;
  const groundY = 150, topY = 40, x0 = 20, x1 = 260;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={10} y1={groundY} x2={W - 10} y2={groundY} stroke={C.dark} strokeWidth={2} />
        <Polygon points={`${x0},${groundY} ${x1},${topY} ${x1},${groundY}`} fill={C.blue} opacity={0.3} />
        <Line x1={x0} y1={groundY} x2={x1} y2={topY} stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={(x0 + x1) / 2 - 10} y={(groundY + topY) / 2 - 6} fontSize={9} fill={C.blue} fontWeight="bold">勾配 1/12以下</SvgText>
        {/* 手すり */}
        <Line x1={x0} y1={groundY - 34} x2={x1} y2={topY - 34} stroke={C.red} strokeWidth={2} />
        <SvgText x={(x0 + x1) / 2 + 30} y={(groundY + topY) / 2 - 40} fontSize={8} fill={C.red} fontWeight="bold">手すり(内法120cm以上)</SvgText>
        {/* 踊り場 */}
        <Rect x={x1 - 8} y={topY - 2} width={28} height={6} fill={C.green} />
        <SvgText x={x1 + 6} y={topY - 8} fontSize={7.5} fill={C.green} fontWeight="bold">踊り場</SvgText>
        <SvgText x={W / 2} y={H - 6} fontSize={8.3} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 高さ75cmを超える場合は75cm以内ごとに踊り場を設ける
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** バリアフリー対応エレベーターかごの平面図(内法寸法・出入口幅・手すり・鏡・操作盤) */
export function ElevatorCarPlan({ title, note }: { title?: string; note?: string }) {
  const W = 260, H = 190;
  const x0 = 50, y0 = 20, w = 140, h = 135;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={x0} y={y0} width={w} height={h} fill="#F5F5F5" stroke={C.dark} strokeWidth={2} />
        <SvgText x={x0 + w / 2} y={y0 - 6} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">幅140cm以上</SvgText>
        <SvgText x={x0 - 6} y={y0 + h / 2} fontSize={8.5} fill={C.dark} textAnchor="middle" transform={`rotate(-90 ${x0 - 6} ${y0 + h / 2})`}>奥行135cm以上</SvgText>
        {/* 出入口(下) */}
        <Rect x={x0 + w / 2 - 25} y={y0 + h - 3} width={50} height={6} fill={C.blue} />
        <SvgText x={x0 + w / 2} y={y0 + h + 14} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">出入口80cm以上</SvgText>
        {/* 手すり(3方) */}
        <Line x1={x0 + 6} y1={y0 + 10} x2={x0 + 6} y2={y0 + h - 10} stroke={C.red} strokeWidth={2.4} />
        <Line x1={x0 + 6} y1={y0 + 10} x2={x0 + w - 6} y2={y0 + 10} stroke={C.red} strokeWidth={2.4} />
        <Line x1={x0 + w - 6} y1={y0 + 10} x2={x0 + w - 6} y2={y0 + h - 10} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={x0 + w / 2} y={y0 + 22} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">手すり(3面)</SvgText>
        {/* 鏡 */}
        <Rect x={x0 + w / 2 - 20} y={y0 + 4} width={40} height={4} fill={PURPLE} />
        <SvgText x={x0 + w / 2} y={y0 + 36} fontSize={7} fill={PURPLE}>鏡</SvgText>
        {/* 操作盤 */}
        <Rect x={x0 + 10} y={y0 + h / 2 - 12} width={10} height={24} fill={C.green} />
        <SvgText x={x0 + 34} y={y0 + h / 2 + 3} fontSize={7} fill={C.green}>操作盤</SvgText>
        <SvgText x={W / 2} y={H - 6} fontSize={8.3} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 車椅子使用者が利用しやすい高さ(100cm程度)に操作盤を設ける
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
