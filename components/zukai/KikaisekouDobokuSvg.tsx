import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Path, Polygon, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級建設機械施工管理技士「土木工学」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / KozoSvg / Nikkyu1KozoSvg /
 * ConcreteSekouSvg / ConcreteZairyoSvg / Nikkyu1SekouSvg）で表現しづらい、
 * 土工・土質力学・河川海岸・トンネル・ダム・舗装・基礎などに特有の図解パターンを追加する。
 */

const PAL = [C.blue, C.green, C.orange, C.red, '#6A1B9A', C.gray];

function Wrap({ children, ratio = 1.7, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/** 日本語テキストを文字数で簡易折返しする（改行用） */
function wrapJP(text: string, maxChars: number, maxLines = 2): string[] {
  if (!text) return [''];
  const lines: string[] = [];
  let rest = text;
  while (rest.length > 0 && lines.length < maxLines) {
    if (lines.length === maxLines - 1 && rest.length > maxChars) {
      lines.push(rest.slice(0, Math.max(1, maxChars - 1)) + '…');
      rest = '';
    } else {
      lines.push(rest.slice(0, maxChars));
      rest = rest.slice(maxChars);
    }
  }
  return lines;
}

/* ══════════════════════════════════════════
   汎用：3列インフォテーブル（項目｜内容｜留意点 形式）
   ══════════════════════════════════════════ */
export function InfoTable({
  header,
  rows,
  insight,
  warn,
  title,
}: {
  header: [string, string, string];
  rows: [string, string, string][];
  insight?: string;
  warn?: string;
  title?: string;
}) {
  const W = 320;
  const x0 = 8;
  const colW = (W - x0 * 2) / 3;
  const headH = 20;
  const cellChars = 11;
  const rowLinesArr = rows.map(r => r.map(c => wrapJP(c, cellChars, 2)));
  const rowHeights = rowLinesArr.map(cellsLines => Math.max(...cellsLines.map(l => l.length)) * 11 + 14);
  const rowYs: number[] = [];
  let y = 10 + headH + 4;
  for (const h of rowHeights) { rowYs.push(y); y += h; }
  const tableBottom = y;
  const insightLines = insight ? wrapJP(insight, 27, 2) : [];
  const warnLines = warn ? wrapJP(warn, 27, 2) : [];
  const insightH = insight ? insightLines.length * 13 + 14 : 0;
  const warnH = warn ? warnLines.length * 13 + 14 : 0;
  const H = tableBottom + 6 + insightH + warnH + 6;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={x0} y={10} width={colW * 3} height={headH} fill="#ECEFF1" rx={4} />
        {header.map((h, i) => (
          <SvgText key={i} x={x0 + colW * i + colW / 2} y={10 + headH / 2 + 3} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">{h}</SvgText>
        ))}
        {rowLinesArr.map((cellsLines, ri) => {
          const ry = rowYs[ri];
          const rh = rowHeights[ri];
          const col = PAL[ri % PAL.length];
          return (
            <G key={ri}>
              <Rect x={x0} y={ry} width={colW * 3} height={rh} fill={ri % 2 ? '#F7FAFD' : '#FFFFFF'} stroke="#E0E6ED" strokeWidth={1} />
              <Rect x={x0} y={ry} width={4} height={rh} fill={col} />
              {cellsLines.map((lines, ci) => (
                <G key={ci}>
                  {lines.map((ln, li) => (
                    <SvgText
                      key={li}
                      x={x0 + colW * ci + colW / 2}
                      y={ry + rh / 2 - (lines.length - 1) * 5.5 + li * 11 + 4}
                      fontSize={7.8}
                      fill={ci === 0 ? col : C.dark}
                      fontWeight={ci === 0 ? 'bold' : 'normal'}
                      textAnchor="middle"
                    >
                      {ln}
                    </SvgText>
                  ))}
                </G>
              ))}
              <Line x1={x0 + colW} y1={ry} x2={x0 + colW} y2={ry + rh} stroke="#E0E6ED" strokeWidth={1} />
              <Line x1={x0 + colW * 2} y1={ry} x2={x0 + colW * 2} y2={ry + rh} stroke="#E0E6ED" strokeWidth={1} />
            </G>
          );
        })}
        {insight ? (
          <G>
            <Rect x={x0} y={tableBottom + 6} width={colW * 3} height={insightH} fill="#E8F5E9" rx={4} />
            {insightLines.map((ln, i) => (
              <SvgText key={i} x={x0 + 8} y={tableBottom + 6 + 15 + i * 13} fontSize={8.3} fill={C.green} fontWeight="bold">{i === 0 ? `⇒ ${ln}` : `　${ln}`}</SvgText>
            ))}
          </G>
        ) : null}
        {warn ? (
          <G>
            <Rect x={x0} y={tableBottom + 6 + insightH} width={colW * 3} height={warnH} fill="#FFF3E0" rx={4} />
            {warnLines.map((ln, i) => (
              <SvgText key={i} x={x0 + 8} y={tableBottom + 6 + insightH + 15 + i * 13} fontSize={8.3} fill={C.red} fontWeight="bold">{i === 0 ? `⚠ ${ln}` : `　${ln}`}</SvgText>
            ))}
          </G>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   汎用：アイコン付き要点リスト（○正しい／×誤り／→結論／・補足）
   ══════════════════════════════════════════ */
export function KeyPoints({
  title,
  points,
}: {
  title?: string;
  points: { icon?: 'ok' | 'ng' | 'next' | 'note' | 'formula'; text: string }[];
}) {
  const ICON: Record<string, { sym: string; color: string }> = {
    ok: { sym: '○', color: C.green },
    ng: { sym: '×', color: C.red },
    next: { sym: '→', color: C.orange },
    note: { sym: '・', color: C.blue },
    formula: { sym: '📐', color: '#6A1B9A' },
  };
  const W = 320;
  const linesArr = points.map(p => wrapJP(p.text, 30, 2));
  const rowHs = linesArr.map(l => l.length * 13 + 12);
  const ys: number[] = [];
  let y = 10;
  for (const h of rowHs) { ys.push(y); y += h; }
  const H = y + 6;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {points.map((p, i) => {
          const icon = ICON[p.icon ?? 'note'];
          const ly = ys[i];
          const lines = linesArr[i];
          return (
            <G key={i}>
              <Circle cx={16} cy={ly + 11} r={9.5} fill={icon.color} opacity={0.15} />
              <SvgText x={16} y={ly + 14} fontSize={9.5} fill={icon.color} fontWeight="bold" textAnchor="middle">{icon.sym}</SvgText>
              {lines.map((ln, li) => (
                <SvgText key={li} x={33} y={ly + 11 + li * 13 + 4} fontSize={8.8} fill={C.dark}>{ln}</SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   土の三相図（固体・水・空気の体積比）
   ══════════════════════════════════════════ */
export function SoilPhaseDiagram({
  solidRatio = 0.5,
  waterRatio = 0.3,
  airRatio = 0.2,
  labels,
  result,
  title,
  note,
}: {
  solidRatio?: number;
  waterRatio?: number;
  airRatio?: number;
  labels?: { solid?: string; water?: string; air?: string };
  result?: string;
  title?: string;
  note?: string;
}) {
  const x = 110, y = 16, w = 90, h = 150;
  const total = solidRatio + waterRatio + airRatio;
  const airH = h * (airRatio / total);
  const waterH = h * (waterRatio / total);
  const solidH = h * (solidRatio / total);
  const airY = y, waterY = airY + airH, solidY = waterY + waterH;
  const rows: { label: string; hh: number; yy: number; color: string }[] = [
    { label: labels?.air ?? '空気', hh: airH, yy: airY, color: '#CFD8DC' },
    { label: labels?.water ?? '水', hh: waterH, yy: waterY, color: C.blue },
    { label: labels?.solid ?? '土粒子', hh: solidH, yy: solidY, color: '#8D6E63' },
  ];
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {rows.map((r, i) => (
          <G key={i}>
            <Rect x={x} y={r.yy} width={w} height={Math.max(r.hh, 1)} fill={r.color} opacity={i === 0 ? 0.6 : 0.85} stroke={C.dark} strokeWidth={1.2} />
            {r.hh > 14 ? (
              <SvgText x={x + w / 2} y={r.yy + r.hh / 2 + 3} fontSize={9} fill={i === 1 ? '#FFFFFF' : C.dark} fontWeight="bold" textAnchor="middle">{r.label}</SvgText>
            ) : null}
          </G>
        ))}
        <Rect x={x} y={y} width={w} height={h} fill="none" stroke={C.dark} strokeWidth={2} />
        <SvgText x={x + w / 2} y={y - 6} fontSize={9} fill={C.gray} textAnchor="middle">全体積 V</SvgText>
        {/* 間隙（空気＋水）のブラケット */}
        <Line x1={x - 10} y1={airY} x2={x - 10} y2={waterY + waterH} stroke={C.orange} strokeWidth={1.2} strokeDasharray="2 2" />
        <Arrow x1={x - 10} y1={airY} x2={x - 10} y2={waterY + waterH} color={C.orange} w={1.6} />
        <SvgText x={x - 16} y={(airY + waterY + waterH) / 2 + 3} fontSize={8} fill={C.orange} textAnchor="end" fontWeight="bold">間隙 Vv</SvgText>
        {result ? (
          <SvgText x={150} y={178} fontSize={11.5} fill={C.red} textAnchor="middle" fontWeight="bold">{result}</SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={193} fontSize={9} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   盛土・切土の法面断面（コールアウト付き・円弧すべり対応）
   ══════════════════════════════════════════ */
export function SlopeCrossSection({
  mode = 'fill',
  callouts = [],
  slipCircle,
  title,
  note,
}: {
  mode?: 'fill' | 'cut';
  callouts?: { label: string; x: number; y: number; color?: string }[];
  slipCircle?: boolean;
  title?: string;
  note?: string;
}) {
  const groundY = 150;
  const crestX1 = 70, crestX2 = 170, toeX = 260;
  const slopeTop = mode === 'fill' ? 50 : 50;
  const body = mode === 'fill'
    ? `M ${crestX1} ${slopeTop} L ${crestX2} ${slopeTop} L ${toeX} ${groundY} L ${crestX1} ${groundY} Z`
    : `M ${crestX1} ${groundY} L ${crestX2} ${slopeTop} L ${300} ${slopeTop} L ${300} ${groundY} Z`;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={20} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />
        <Path d={body} fill="#D7CCC8" stroke={C.dark} strokeWidth={2} />
        {slipCircle ? (
          <G>
            <Path d={`M ${crestX1 - 10} ${groundY} A 90 90 0 0 1 ${toeX + 30} ${groundY - 6}`} fill="none" stroke={C.red} strokeWidth={2} strokeDasharray="5 3" />
            {[0, 1, 2, 3].map(i => {
              const ang = -Math.PI * 0.72 + (i / 3) * Math.PI * 0.5;
              const cx = crestX1 + 70, cy = groundY - 20;
              const x1 = cx + Math.cos(ang) * 10, y1 = cy + Math.sin(ang) * 10;
              return <Line key={i} x1={cx} y1={groundY - 30} x2={cx + i * 35 - 40} y2={groundY} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />;
            })}
            <SvgText x={toeX - 10} y={groundY - 70} fontSize={8.5} fill={C.red} fontWeight="bold">すべり円弧</SvgText>
          </G>
        ) : null}
        {callouts.map((c, i) => {
          const col = c.color ?? PAL[i % PAL.length];
          return (
            <G key={i}>
              <Circle cx={c.x} cy={c.y} r={3.2} fill={col} />
              <Line x1={c.x} y1={c.y} x2={c.x} y2={c.y - 18} stroke={col} strokeWidth={1.2} strokeDasharray="2 2" />
              <SvgText x={c.x} y={c.y - 22} fontSize={8} fill={col} textAnchor="middle" fontWeight="bold">{c.label}</SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={192} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   擁壁・土留め壁の安定照査（転倒・滑動・支持力）
   ══════════════════════════════════════════ */
export function RetainingWallDiagram({
  checks,
  title,
  note,
}: {
  checks: { key: 'overturn' | 'slide' | 'bearing'; label: string; status?: 'ok' | 'warn' }[];
  title?: string;
  note?: string;
}) {
  const wx = 110, wTop = 20, wBottom = 150, wTopW = 26, wBottomW = 70;
  const baseY = 150, baseH = 12, baseL = wx - 4, baseR = wx + wBottomW + 18;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={wBottom + baseH} width={300} height={30} fill="#EFEBE3" />
        <Polygon points={`${wx},${wTop} ${wx + wTopW},${wTop} ${wx + wBottomW},${wBottom} ${wx},${wBottom}`} fill="#CFD8DC" stroke={C.dark} strokeWidth={2} />
        <Rect x={baseL} y={baseY} width={baseR - baseL} height={baseH} fill="#B0BEC5" stroke={C.dark} strokeWidth={1.6} />
        {/* 背面土圧 */}
        {[0, 0.33, 0.66, 1].map((f, i) => {
          const yy = wTop + f * (wBottom - wTop);
          const len = 10 + f * 30;
          const xx = wx + f * wTopW + (1 - f) * 0;
          return <Arrow key={i} x1={wx + f * (wTopW) - len} y1={yy} x2={wx + f * wTopW} y2={yy} color={C.orange} w={1.6} />;
        })}
        <SvgText x={wx - 44} y={wTop + 40} fontSize={8.5} fill={C.orange} fontWeight="bold">背面土圧</SvgText>
        {/* 合力作用位置（概念） */}
        <Line x1={baseL + (baseR - baseL) / 3} y1={baseY - 4} x2={baseL + (baseR - baseL) / 3} y2={baseY + baseH + 4} stroke={C.red} strokeWidth={1.4} strokeDasharray="2 2" />
        <SvgText x={baseL + (baseR - baseL) / 3} y={baseY + baseH + 16} fontSize={7.5} fill={C.red} textAnchor="middle">底版中央1/3</SvgText>
        {checks.map((c, i) => {
          const y0 = 18 + i * 20;
          const ok = (c.status ?? 'ok') === 'ok';
          const col = ok ? C.green : C.red;
          return (
            <G key={c.key}>
              <Circle cx={252} cy={y0} r={8} fill={col} opacity={0.18} />
              <SvgText x={252} y={y0 + 3} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">{ok ? '✓' : '!'}</SvgText>
              <SvgText x={264} y={y0 + 3} fontSize={8.3} fill={C.dark} fontWeight="bold">{c.label}</SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={193} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   河川・海岸構造物の断面（護岸・堤防・水制・砂防えん堤等を部品化）
   ══════════════════════════════════════════ */
export function RiverStructureSection({
  parts,
  title,
  note,
}: {
  parts: { label: string; x: number; y: number; w: number; h: number; color?: string; role?: string }[];
  title?: string;
  note?: string;
}) {
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* 水面 */}
        <Rect x={0} y={60} width={300} height={90} fill="#D6ECF5" />
        <Line x1={0} y1={60} x2={300} y2={60} stroke={C.blue} strokeWidth={1.2} strokeDasharray="4 2" />
        <SvgText x={8} y={54} fontSize={8} fill={C.blue}>水面</SvgText>
        {/* 河床 */}
        <Rect x={0} y={150} width={300} height={20} fill="#D7CCC8" />
        {parts.map((p, i) => {
          const col = p.color ?? PAL[i % PAL.length];
          return (
            <G key={i}>
              <Rect x={p.x} y={p.y} width={p.w} height={p.h} fill={col} opacity={0.75} stroke={C.dark} strokeWidth={1.4} />
              <SvgText x={p.x + p.w / 2} y={p.y - 6} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">{p.label}</SvgText>
              {p.role ? (
                <SvgText x={p.x + p.w / 2} y={p.y + p.h + 12} fontSize={7} fill={C.gray} textAnchor="middle">{p.role}</SvgText>
              ) : null}
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={192} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   山岳トンネル（NATM）支保部材の断面
   ══════════════════════════════════════════ */
export function TunnelSupportSection({
  highlight,
  title,
  note,
}: {
  highlight?: ('shotcrete' | 'rockbolt' | 'steel' | 'lining')[];
  title?: string;
  note?: string;
}) {
  const hi = (k: string) => !highlight || highlight.includes(k as any);
  const cx = 150, cy = 150, rGround = 120, rShot = 96, rBolt = 70, rLining = 84;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={0} width={300} height={198} fill="#F3EFE7" />
        <Path d={`M ${cx - rGround} ${cy} A ${rGround} ${rGround} 0 0 1 ${cx + rGround} ${cy}`} fill="#D7CCC8" stroke={C.dark} strokeWidth={1.4} />
        <Path d={`M ${cx - rShot} ${cy} A ${rShot} ${rShot} 0 0 1 ${cx + rShot} ${cy}`} fill="none" stroke={hi('shotcrete') ? C.gray : '#CFD8DC'} strokeWidth={hi('shotcrete') ? 6 : 2} />
        {hi('rockbolt') ? [-0.8, -0.4, 0, 0.4, 0.8].map((t, i) => {
          const ang = Math.PI + t * (Math.PI / 2);
          const x1 = cx + Math.cos(ang) * rShot, y1 = cy + Math.sin(ang) * rShot;
          const x2 = cx + Math.cos(ang) * rGround, y2 = cy + Math.sin(ang) * rGround;
          return <Line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.red} strokeWidth={2.4} />;
        }) : null}
        <Path d={`M ${cx - rLining} ${cy} A ${rLining} ${rLining} 0 0 1 ${cx + rLining} ${cy}`} fill="none" stroke={hi('lining') ? C.blue : '#CFD8DC'} strokeWidth={hi('lining') ? 4 : 1.4} strokeDasharray={hi('lining') ? undefined : '3 3'} />
        <Line x1={0} y1={cy} x2={300} y2={cy} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={cx} y={cy - rGround - 8} fontSize={8} fill={C.gray} textAnchor="middle">地山</SvgText>
        <SvgText x={cx - 6} y={cy - rShot - 6} fontSize={8} fill={hi('shotcrete') ? C.gray : '#90A4AE'} textAnchor="end">吹付けコンクリート</SvgText>
        <SvgText x={cx + 60} y={cy - 92} fontSize={8} fill={C.red} textAnchor="start">ロックボルト</SvgText>
        <SvgText x={cx} y={cy - 30} fontSize={8} fill={hi('lining') ? C.blue : '#90A4AE'} textAnchor="middle">覆工</SvgText>
        {note ? (
          <SvgText x={150} y={192} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   杭・基礎の支持力（先端支持力＋周面摩擦力）
   ══════════════════════════════════════════ */
export function PileFoundationDiagram({
  mode = 'friction',
  values,
  title,
  note,
}: {
  mode?: 'friction' | 'negative' | 'group';
  values?: { tip?: string; skin?: string; total?: string };
  title?: string;
  note?: string;
}) {
  const groundY = 40, pileTop = 60, pileBottom = 160, px = 150, pw = 26;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={0} width={300} height={groundY} fill="#F5F8FC" />
        <Rect x={0} y={groundY} width={300} height={160} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />
        <Rect x={px - pw / 2} y={pileTop} width={pw} height={pileBottom - pileTop} fill="#B0BEC5" stroke={C.dark} strokeWidth={2} />
        {/* 荷重 */}
        <Arrow x1={px} y1={pileTop - 24} x2={px} y2={pileTop} color={C.dark} w={2.4} />
        <SvgText x={px} y={pileTop - 28} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">荷重 N</SvgText>
        {/* 周面摩擦力（上向き＝支持） */}
        {mode !== 'negative' ? [0, 1, 2, 3].map(i => {
          const yy = pileTop + 20 + i * 28;
          return (
            <G key={i}>
              <Arrow x1={px - pw / 2 - 2} y1={yy + 14} x2={px - pw / 2 - 2} y2={yy} color={C.blue} w={2} />
              <Arrow x1={px + pw / 2 + 2} y1={yy + 14} x2={px + pw / 2 + 2} y2={yy} color={C.blue} w={2} />
            </G>
          );
        }) : [0, 1, 2, 3].map(i => {
          const yy = pileTop + 20 + i * 28;
          return (
            <G key={i}>
              <Arrow x1={px - pw / 2 - 2} y1={yy} x2={px - pw / 2 - 2} y2={yy + 14} color={C.red} w={2} />
              <Arrow x1={px + pw / 2 + 2} y1={yy} x2={px + pw / 2 + 2} y2={yy + 14} color={C.red} w={2} />
            </G>
          );
        })}
        <SvgText x={px + pw / 2 + 18} y={pileTop + 40} fontSize={8} fill={mode === 'negative' ? C.red : C.blue} fontWeight="bold">
          {mode === 'negative' ? '負の周面摩擦力（下向き）' : '周面摩擦力 f'}
        </SvgText>
        {/* 先端支持力 */}
        <Arrow x1={px} y1={pileBottom + 20} x2={px} y2={pileBottom} color={C.green} w={2.6} />
        <SvgText x={px} y={pileBottom + 34} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">先端支持力 qd・Ap</SvgText>
        {mode === 'group' ? (
          <>
            <Rect x={px - pw / 2 - 48} y={pileTop} width={pw} height={pileBottom - pileTop} fill="#B0BEC5" opacity={0.6} stroke={C.dark} strokeWidth={1.4} />
            <Rect x={px - pw / 2 + 48} y={pileTop} width={pw} height={pileBottom - pileTop} fill="#B0BEC5" opacity={0.6} stroke={C.dark} strokeWidth={1.4} />
            <SvgText x={px} y={18} fontSize={8} fill={C.gray} textAnchor="middle">群杭：応力の重なりで効率が変化</SvgText>
          </>
        ) : null}
        {values ? (
          <SvgText x={150} y={14} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
            {[values.tip, values.skin, values.total].filter(Boolean).join('　')}
          </SvgText>
        ) : null}
        {note ? (
          <SvgText x={150} y={192} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   重力式コンクリートダムの帯状ゾーン／グラウチング断面
   ══════════════════════════════════════════ */
export function DamZoneSection({
  mode = 'fill-zone',
  title,
  note,
}: {
  mode?: 'fill-zone' | 'grouting';
  title?: string;
  note?: string;
}) {
  const baseY = 170, topY = 20, leftX = 60, rightX = 240;
  const body = `M ${leftX} ${baseY} L ${leftX + 30} ${topY} L ${rightX - 30} ${topY} L ${rightX} ${baseY} Z`;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={baseY} width={300} height={20} fill="#D7CCC8" />
        <Path d={body} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        {mode === 'fill-zone' ? (
          <>
            <Path d={`M ${leftX + 10} ${baseY} L ${leftX + 32} ${topY + 16} L ${rightX - 32} ${topY + 16} L ${rightX - 10} ${baseY} Z`} fill="#A1887F" opacity={0.6} />
            <Path d={`M 140 ${baseY} L 146 ${topY + 30} L 154 ${topY + 30} L 160 ${baseY} Z`} fill="#546E7A" />
            <SvgText x={150} y={topY + 10} fontSize={8} fill={C.dark} textAnchor="middle">ロックゾーン（外側）</SvgText>
            <SvgText x={150} y={baseY - 90} fontSize={8} fill="#5D4037" textAnchor="middle">フィルターゾーン</SvgText>
            <SvgText x={150} y={baseY - 50} fontSize={8} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">コア</SvgText>
          </>
        ) : (
          <>
            <Line x1={150} y1={topY + 16} x2={150} y2={baseY + 70} stroke={C.blue} strokeWidth={2.2} strokeDasharray="3 2" />
            <SvgText x={158} y={baseY + 40} fontSize={8} fill={C.blue} fontWeight="bold">カーテングラウチング（深部・遮水）</SvgText>
            <Rect x={leftX} y={baseY} width={rightX - leftX} height={14} fill="#90A4AE" opacity={0.7} />
            <SvgText x={150} y={baseY + 10} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">コンソリデーショングラウチング（表層部）</SvgText>
          </>
        )}
        {note ? (
          <SvgText x={150} y={192} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   舗装の層構成（表層・基層・路盤・路床を強調表示）
   ══════════════════════════════════════════ */
export function PavementLayerDiagram({
  layers,
  title,
  note,
}: {
  layers: { label: string; sub?: string; color?: string; emphasis?: boolean }[];
  title?: string;
  note?: string;
}) {
  const x0 = 50, w = 220, top = 20;
  const rowH = 160 / layers.length;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {layers.map((l, i) => {
          const y = top + i * rowH;
          const col = l.color ?? PAL[i % PAL.length];
          return (
            <G key={i}>
              <Rect x={x0} y={y} width={w} height={rowH - 3} fill={col} opacity={l.emphasis ? 0.85 : 0.35} stroke={C.dark} strokeWidth={l.emphasis ? 2.2 : 1} />
              <SvgText x={x0 + 8} y={y + rowH / 2 + 2} fontSize={9} fill={l.emphasis ? '#FFFFFF' : C.dark} fontWeight="bold">{l.label}</SvgText>
              {l.sub ? (
                <SvgText x={x0 + w - 8} y={y + rowH / 2 + 2} fontSize={7.5} fill={l.emphasis ? '#FFFFFF' : C.gray} textAnchor="end">{l.sub}</SvgText>
              ) : null}
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={192} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
