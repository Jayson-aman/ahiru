import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Rect, Text as SvgText, G } from 'react-native-svg';

/**
 * コンクリート技士・診断士「配合設計と性質」専用のSVG図解部品。
 * 既存のZukaiSvg（Steps）/GasSvg（SpecTable, ComparePanel, FlowSteps, TrendCurve）/
 * ShoboKisokSvg（StressStrainCurve, CreepCurve）では表現できない、
 * 配合設計に特有の図解パターンをここに集約する。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>🧱 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/* ══════════════════════════════════════════
   絶対容積法の内訳（水・セメント（・混和材）・空気・骨材で1000リットル）
   ══════════════════════════════════════════ */
export function VolumeStack({
  items, title = '絶対容積法の内訳（1立方メートル＝1000リットル）', note,
}: {
  items: { label: string; value: number; unit?: string; color?: string }[];
  title?: string;
  note?: string;
}) {
  const pal = [C.blue, C.orange, C.purple, C.green, C.gray];
  const x0 = 16, barW = 268, barY = 34, barH = 34;
  const scale = barW / 1000;
  const rowH = 17;
  const H = 70 + items.length * rowH + (note ? 22 : 8);
  let acc = 0;
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={x0} y={barY} width={barW} height={barH} fill="none" stroke={C.dark} strokeWidth={1.6} rx={3} />
        {items.map((it, i) => {
          const w = Math.max(0, it.value) * scale;
          const col = it.color ?? pal[i % pal.length];
          const x = x0 + acc * scale;
          acc += it.value;
          return (
            <G key={i}>
              <Rect x={x} y={barY} width={w} height={barH} fill={col} opacity={0.82} />
              {w > 20 ? (
                <SvgText x={x + w / 2} y={barY + barH / 2 + 4} fontSize={8.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                  {it.label}
                </SvgText>
              ) : null}
            </G>
          );
        })}
        <SvgText x={x0} y={barY - 6} fontSize={8.5} fill={C.gray}>0 L</SvgText>
        <SvgText x={x0 + barW} y={barY - 6} fontSize={8.5} fill={C.gray} textAnchor="end">1000 L</SvgText>
        {items.map((it, i) => {
          const col = it.color ?? pal[i % pal.length];
          const y = barY + barH + 20 + i * rowH;
          return (
            <G key={`leg${i}`}>
              <Rect x={x0} y={y - 9} width={11} height={11} fill={col} opacity={0.82} rx={2} />
              <SvgText x={x0 + 17} y={y} fontSize={9.5} fill={C.dark} fontWeight="bold">{it.label}</SvgText>
              <SvgText x={x0 + barW} y={y} fontSize={9.5} fill={C.dark} textAnchor="end">
                {it.value.toFixed(1)} {it.unit ?? 'L'}
              </SvgText>
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   水セメント比（セメント水比）と圧縮強度の関係
   ══════════════════════════════════════════ */
export function WCStrengthCurve({
  title = '水セメント比と圧縮強度の関係', note = 'σ＝A×(C/W)－B（セメント水比説）',
}: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Line x1={40} y1={130} x2={286} y2={130} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={40} y1={130} x2={40} y2={16} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={163} y={148} fontSize={10} fill={C.dark} textAnchor="middle">水セメント比（W/C） →（大きい）</SvgText>
        <SvgText x={38} y={148} fontSize={8.5} fill={C.gray} textAnchor="middle">（小さい）</SvgText>
        <SvgText x={8} y={70} fontSize={10} fill={C.dark}>圧縮強度σ</SvgText>
        <Path d="M 50 30 Q 110 54 170 82 Q 220 104 276 122" stroke={C.red} strokeWidth={2.8} fill="none" />
        <SvgText x={90} y={44} fontSize={9.5} fill={C.red} fontWeight="bold">σはC/W（逆数）に直線比例</SvgText>
        <Line x1={40} y1={130} x2={286} y2={16} stroke={C.light} strokeWidth={1.2} strokeDasharray="2 3" />
        <SvgText x={220} y={40} fontSize={8.5} fill={C.gray}>（セメント水比 C/W の軸では直線）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   養生温度と強度発現（マチュリティー）の関係
   ══════════════════════════════════════════ */
export function MaturityCurve({
  title = '養生温度と強度発現', note = '高温ほど初期は速いが、長期強度はかえって低温に劣る',
}: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Line x1={40} y1={130} x2={286} y2={130} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={40} y1={130} x2={40} y2={16} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={163} y={148} fontSize={10} fill={C.dark} textAnchor="middle">材齢（時間・養生日数） →</SvgText>
        <SvgText x={8} y={70} fontSize={10} fill={C.dark}>強度</SvgText>
        <Path d="M 46 118 Q 80 54 130 42 Q 190 32 278 26" stroke={C.red} strokeWidth={2.6} fill="none" />
        <SvgText x={190} y={20} fontSize={9} fill={C.red} fontWeight="bold">高温養生（初期は速いが伸びが鈍る）</SvgText>
        <Path d="M 46 124 Q 110 90 170 58 Q 220 38 278 32" stroke={C.blue} strokeWidth={2.6} fill="none" />
        <SvgText x={120} y={70} fontSize={9} fill={C.blue} fontWeight="bold">標準養生（20度）</SvgText>
        <Path d="M 46 128 Q 140 116 200 76 Q 240 54 278 20" stroke={C.green} strokeWidth={2.6} fill="none" />
        <SvgText x={150} y={118} fontSize={9} fill={C.green} fontWeight="bold">低温養生（初期は遅いが最終的に上回る）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   中性化深さと経過時間の関係（平方根則）
   ══════════════════════════════════════════ */
export function CarbonationCurve({
  title = '中性化深さの進行（平方根則）', note = '深さ＝速度係数×√(経過時間)。進行は時間とともに緩やかになる',
}: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Line x1={40} y1={130} x2={286} y2={130} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={40} y1={130} x2={40} y2={16} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={163} y={148} fontSize={10} fill={C.dark} textAnchor="middle">経過時間 t →</SvgText>
        <SvgText x={4} y={70} fontSize={10} fill={C.dark}>中性化深さ</SvgText>
        <Path d="M 46 124 Q 90 70 150 50 Q 210 34 278 22" stroke={C.orange} strokeWidth={2.8} fill="none" />
        <Line x1={150} y1={130} x2={150} y2={50} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
        <Line x1={40} y1={50} x2={150} y2={50} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={150} y={60} fontSize={8.5} fill={C.gray} textAnchor="middle">√t に比例</SvgText>
        <SvgText x={210} y={44} fontSize={9} fill={C.orange} fontWeight="bold">年数が経つほど進行は遅くなる</SvgText>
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
  note: { fontSize: 10.5, color: '#E65100', fontWeight: '700', marginTop: 6, textAlign: 'center' },
});
