import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G, Circle } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * マンション管理士「標準管理規約」(subject: 'kiyaku', 280問) 専用のSVG図解部品。
 * 標準カラーパレット: C.blue/C.red/C.green/C.orange/C.gray/C.dark + PURPLE（本ファイル）。
 * 既存の汎用プリミティブ（ComparePanel/SpecTable/FlowSteps/LegalHierarchy/ThreeWayCompare 等 = GasSvg、
 * Steps = ZukaiSvg）で表現しにくい論点（3列の対応表、決議要件の多数決スケール、組織の階層・分岐、
 * 箇条書きの要点カード）のみをここで描く。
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
function wrapText(text: string, maxChars: number, maxLines = 3): string[] {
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
 * 汎用：3列の対応表(項目／内容／根拠など)。
 * 標準管理規約の問題の多くは「事項｜要件・内容｜根拠・備考」の3列構成で整理できるため、
 * このコンポーネントで大半をカバーする。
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

const MARKER_COLOR: Record<string, string> = {
  '★': C.red, '⚠': C.red, '×': C.red,
  '・': C.blue, '○': C.green, '⇒': C.green, '→': C.green,
};
function markerColor(marker: string): string {
  return MARKER_COLOR[marker] ?? C.gray;
}

/**
 * 汎用：箇条書きの要点カード。
 * explanationの【図解】に表形式ではなく「★／・／→／①②③」等の記号付き箇条書きのみが
 * 埋め込まれている問題向け。記号ごとに色分けして重要度を視覚化する。
 */
export function NoteList({
  lines,
  title,
  note,
}: {
  lines: { marker: string; text: string }[];
  title?: string;
  note?: string;
}) {
  const charsPerLine = 21;
  const lineH = 10.5;
  const wrapped = lines.map(l => wrapText(l.text, charsPerLine, 3));
  const rowHeights = wrapped.map(w => w.length * lineH + 10);
  let y = 10;
  const rowYs: number[] = [];
  for (const h of rowHeights) { rowYs.push(y); y += h; }
  const H = y + (note ? 20 : 4);
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {lines.map((l, i) => {
          const ry = rowYs[i];
          const rh = rowHeights[i];
          const col = markerColor(l.marker);
          return (
            <G key={i}>
              <Rect x={10} y={ry} width={280} height={rh - 3} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={4} stroke={col} strokeWidth={0.8} strokeOpacity={0.4} />
              <Circle cx={21} cy={ry + 12} r={9} fill={col} opacity={0.92} />
              <SvgText x={21} y={ry + 15} fontSize={8.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{l.marker}</SvgText>
              {wrapped[i].map((ln, li) => (
                <SvgText key={li} x={36} y={ry + 12 + li * lineH} fontSize={8.6} fill={C.dark}>{ln}</SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/**
 * 専用：総会決議の多数決スケール。
 * 過半数（普通決議）／4分の3以上（特別多数決議）／5分の4以上（建替え決議等）を
 * 0〜100%の目盛り上にマッピングし、どの決議が重いかを直感的に示す。
 */
export function DecisionScale({
  tiers,
  title,
  note,
}: {
  tiers: { pct: number; label: string; items: string[]; color?: string }[];
  title?: string;
  note?: string;
}) {
  const pal = [C.green, C.orange, C.red, PURPLE];
  const x0 = 24, x1 = 284;
  const scaleY = 24;
  const rowGap = 9;
  const rowsPerTier = tiers.map(t => Math.max(1, t.items.length));
  const tierH = rowsPerTier.map(n => n * 12 + 22);
  let y = scaleY + 20;
  const tierYs: number[] = [];
  for (const h of tierH) { tierYs.push(y); y += h + rowGap; }
  const H = y + (note ? 18 : 6);
  const px = (pct: number) => x0 + (x1 - x0) * (pct / 100);
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={x0} y1={scaleY} x2={x1} y2={scaleY} stroke={C.gray} strokeWidth={2} />
        {[50, 75, 80, 100].map(p => (
          <G key={p}>
            <Line x1={px(p)} y1={scaleY - 5} x2={px(p)} y2={scaleY + 5} stroke={C.dark} strokeWidth={1.2} />
            <SvgText x={px(p)} y={scaleY - 8} fontSize={7.5} fill={C.dark} textAnchor="middle">{p}%</SvgText>
          </G>
        ))}
        {tiers.map((t, i) => {
          const col = t.color ?? pal[i % pal.length];
          const cx = px(Math.min(100, t.pct));
          const ty = tierYs[i];
          return (
            <G key={i}>
              <Line x1={cx} y1={scaleY} x2={cx} y2={ty} stroke={col} strokeWidth={1.4} strokeDasharray="2,2" />
              <Circle cx={cx} cy={scaleY} r={4} fill={col} />
              <Rect x={14} y={ty} width={272} height={tierH[i] - rowGap + 1} fill="#FFFFFF" stroke={col} strokeWidth={1.6} rx={5} />
              <Rect x={14} y={ty} width={272} height={16} fill={col} rx={5} />
              <Rect x={14} y={ty + 10} width={272} height={6} fill={col} />
              <SvgText x={150} y={ty + 11.5} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {t.label}（{t.pct}%以上）
              </SvgText>
              {t.items.map((it, j) => (
                <SvgText key={j} x={22} y={ty + 28 + j * 12} fontSize={8} fill={C.dark}>• {it}</SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

export type OrgNode = { label: string; sub?: string; color?: string };

/**
 * 専用：管理組合の組織構成図。
 * levelsは上から下への階層配列。ある階層が1件のみの場合は次階層の全ノードへ
 * 枝分かれ（1対多）して描画し、件数が一致する場合は1対1の縦の連鎖として描画する。
 * 例：総会→理事会→理事長 の連鎖、全体管理組合→住宅部会・店舗部会 の分岐など。
 */
export function OrgChart({
  levels,
  title,
  note,
}: {
  levels: OrgNode[][];
  title?: string;
  note?: string;
}) {
  const pal = [C.blue, C.green, C.orange, PURPLE, C.red];
  const rowH = 38;
  const gap = 18;
  const H = levels.length * rowH + (levels.length - 1) * gap + 16 + (note ? 18 : 6);
  const boxTop = (li: number) => 10 + li * (rowH + gap);
  const positions: { x: number; w: number }[][] = levels.map(nodes => {
    const n = nodes.length;
    const w = Math.min(130, (280 - (n - 1) * 10) / n);
    const totalW = n * w + (n - 1) * 10;
    const x0 = 150 - totalW / 2;
    return nodes.map((_, i) => ({ x: x0 + i * (w + 10), w }));
  });
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {levels.slice(0, -1).map((nodes, li) => {
          const nextNodes = levels[li + 1];
          const fromY = boxTop(li) + rowH;
          const toY = boxTop(li + 1);
          const lines: React.ReactNode[] = [];
          if (nodes.length === 1) {
            const fromX = positions[li][0].x + positions[li][0].w / 2;
            nextNodes.forEach((_, j) => {
              const toX = positions[li + 1][j].x + positions[li + 1][j].w / 2;
              lines.push(<Arrow key={`l${li}-${j}`} x1={fromX} y1={fromY} x2={toX} y2={toY} color={C.gray} w={1.4} />);
            });
          } else if (nodes.length === nextNodes.length) {
            nodes.forEach((_, j) => {
              const fromX = positions[li][j].x + positions[li][j].w / 2;
              const toX = positions[li + 1][j].x + positions[li + 1][j].w / 2;
              lines.push(<Arrow key={`l${li}-${j}`} x1={fromX} y1={fromY} x2={toX} y2={toY} color={C.gray} w={1.4} />);
            });
          } else {
            const fromX = 150, toXc = 150;
            lines.push(<Line key={`l${li}`} x1={fromX} y1={fromY} x2={toXc} y2={toY} stroke={C.gray} strokeWidth={1.4} />);
          }
          return <G key={li}>{lines}</G>;
        })}
        {levels.map((nodes, li) => (
          <G key={li}>
            {nodes.map((nd, i) => {
              const col = nd.color ?? pal[li % pal.length];
              const { x, w } = positions[li][i];
              const y = boxTop(li);
              return (
                <G key={i}>
                  <Rect x={x} y={y} width={w} height={rowH} fill={col} opacity={0.9} rx={5} />
                  <SvgText x={x + w / 2} y={y + (nd.sub ? 16 : 22)} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{nd.label}</SvgText>
                  {nd.sub ? (
                    <SvgText x={x + w / 2} y={y + 29} fontSize={7.5} fill="#FFFFFF" textAnchor="middle">{nd.sub}</SvgText>
                  ) : null}
                </G>
              );
            })}
          </G>
        ))}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { alignItems: 'center', marginVertical: 8, width: '100%' },
  title: { fontSize: 13, fontWeight: '700', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#E65100', marginTop: 6, textAlign: 'center', fontWeight: '600', paddingHorizontal: 8 },
});
