import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Text as SvgText, G, Polygon } from 'react-native-svg';
import { C } from './ZukaiSvg';

/**
 * 1級建設機械施工管理技士「法規」(subject: 'hoki') 専用のSVG図解部品。
 * 既存の汎用プリミティブ(GasSvg の SpecTable/ComparePanel/ThreeWayCompare/FlowSteps/
 * LegalHierarchy/ResponsibilityChart、SekokanHokiSvg の OrgChart/ThresholdSplit/
 * SubcontractChain/ViolationLadder、KenchikuHokiSvg の MultiColTable、
 * DenkisekouHokiSvg の GradedScale/RoleCards)で表現しにくい論点のみをここで描く。
 *
 * 本資格の設問の【図解】は「★重要なルール／○補足事実／⚠誤りがちな注意点／
 * ×誤っている記述そのもの／→結論」という記号付きの箇条書きで要点整理されていることが多い。
 * PointList はこの記号をそのままアイコン化し、法令の要点を箇条書きで示す汎用部品として
 * 大量の設問(労働安全衛生規則・環境関係法令等)に適用する。
 */

const PURPLE = '#6A1B9A';

function Wrap({ children, ratio = 1.5, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 全角文字を想定した粗いワードラップ */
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

type Mark = '★' | '○' | '⚠' | '×' | '→' | '⇒';

const MARK_COLOR: Record<Mark, string> = {
  '★': C.blue,
  '○': C.green,
  '⚠': C.orange,
  '×': C.red,
  '→': C.gray,
  '⇒': C.gray,
};

/**
 * 法令の要点を記号付き箇条書きで示す汎用リスト。
 * ★重要なルール(事業者の義務等)／○補足事実／⚠誤りがちな注意点／
 * ×誤っている記述そのもの／→結論、のいずれかをmarkで指定する。
 */
export function PointList({
  title,
  points,
  note,
}: {
  title?: string;
  points: { mark: Mark; text: string }[];
  note?: string;
}) {
  const W = 300;
  const maxChars = 20;
  const wrapped = points.map(p => wrapText(p.text, maxChars, 3));
  const lineH = 12;
  const rowPad = 10;
  const rowHeights = wrapped.map(lines => Math.max(1, lines.length) * lineH + rowPad);
  const top = 10;
  let y = top;
  const rowYs: number[] = [];
  for (const h of rowHeights) { rowYs.push(y); y += h; }
  const H = y + (note ? 24 : 6);
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {points.map((p, i) => {
          const ry = rowYs[i];
          const rh = rowHeights[i];
          const cy = ry + rh / 2 - 2;
          const col = MARK_COLOR[p.mark];
          const lines = wrapped[i];
          const textTop = ry + rh / 2 - ((lines.length - 1) * lineH) / 2 - 2;
          return (
            <G key={i}>
              <Rect x={8} y={ry + 1} width={W - 16} height={rh - 4} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={4} />
              <Circle cx={24} cy={cy} r={10} fill={col} />
              <SvgText x={24} y={cy + 3.6} fontSize={10.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {p.mark === '⇒' ? '→' : p.mark}
              </SvgText>
              {lines.map((ln, li) => (
                <SvgText
                  key={li}
                  x={42}
                  y={textTop + li * lineH}
                  fontSize={9}
                  fill={p.mark === '×' ? C.red : C.dark}
                  fontWeight={p.mark === '★' || p.mark === '×' ? 'bold' : 'normal'}
                >
                  {ln}
                </SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/**
 * 段階的な「立場」の積み重ねを示す簡易ピラミッド(重層下請・保安体制など、
 * SubcontractChainより軽量に2〜3段を示したいとき用)。
 */
export function TierStack({
  title,
  tiers,
  note,
}: {
  title?: string;
  tiers: { label: string; sub?: string; color?: string }[];
  note?: string;
}) {
  const W = 300, rowH = 34, gap = 10;
  const H = 12 + tiers.length * (rowH + gap) - gap + (note ? 20 : 8);
  const cols = [C.dark, C.blue, C.green, C.orange];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {tiers.map((t, i) => {
          const y = 8 + i * (rowH + gap);
          const w = 268 - i * 26;
          const x = (W - w) / 2;
          const col = t.color ?? cols[Math.min(i, cols.length - 1)];
          return (
            <G key={i}>
              <Rect x={x} y={y} width={w} height={rowH} fill={col} opacity={0.88} rx={5} />
              <SvgText x={W / 2} y={y + 15} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{t.label}</SvgText>
              {t.sub ? <SvgText x={W / 2} y={y + 28} fontSize={7.8} fill="#FFFFFF" textAnchor="middle">{t.sub}</SvgText> : null}
              {i < tiers.length - 1 && (
                <Polygon points={`${W / 2 - 5},${y + rowH + 1} ${W / 2 + 5},${y + rowH + 1} ${W / 2},${y + rowH + gap - 1}`} fill={C.gray} />
              )}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 10, alignItems: 'center' },
  title: { fontSize: 13, fontWeight: '800', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#607D8B', marginTop: 6, textAlign: 'center', paddingHorizontal: 8 },
});
