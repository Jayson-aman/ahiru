import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級電気通信工事施工管理技士「法規」(subject: 'hoki') 専用のSVG図解部品。
 * 建設業法の技術者制度・下請関係等は SekokanHokiSvg(OrgChart/ThresholdSplit/SubcontractChain/
 * ViolationLadder)、GasSvg(SpecTable/ComparePanel/ThreeWayCompare/FlowSteps/ResponsibilityChart等)、
 * KenchikuHokiSvg(MultiColTable)、DenkisekouHokiSvg(GradedScale)で大半を再利用できるため、
 * ここでは電波法の「電波の型式表示」のように電気通信法規に固有で、既存プリミティブでは
 * うまく表現できない論点のみを新規に描く。
 */

function Wrap({ children, ratio = 1.7, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/**
 * 電波の型式表示(第1記号・第2記号・第3記号の3要素)の分解図。
 * 電波法における「F3E」「G7W」等のコード表記を、変調方式・信号の性質・伝送情報の型式の
 * 3つの観点に分解して示す。電波法施行規則別表に基づく頻出論点。
 */
export function EmissionCodeBreakdown({
  code,
  parts,
  title,
  note,
}: {
  code: string;
  parts: { symbol: string; label: string; desc: string }[];
  title?: string;
  note?: string;
}) {
  const W = 300;
  const n = parts.length;
  const boxW = Math.min(92, (W - 20 - (n - 1) * 8) / n);
  const gap = n > 1 ? (W - 20 - n * boxW) / (n - 1) : 0;
  const cols = [C.blue, C.orange, C.green];
  const H = 190;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={W / 2} y={16} fontSize={11} fill={C.dark} textAnchor="middle" fontWeight="bold">
          電波の型式「{code}」の分解
        </SvgText>
        {parts.map((p, i) => {
          const x = 10 + i * (boxW + gap);
          const col = cols[i % cols.length];
          return (
            <G key={i}>
              <Rect x={x} y={28} width={boxW} height={48} fill={col} opacity={0.9} rx={6} />
              <SvgText x={x + boxW / 2} y={60} fontSize={20} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {p.symbol}
              </SvgText>
              <Line x1={x + boxW / 2} y1={76} x2={x + boxW / 2} y2={92} stroke={col} strokeWidth={1.8} />
              <SvgText x={x + boxW / 2} y={104} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">
                第{i + 1}記号
              </SvgText>
              <SvgText x={x + boxW / 2} y={120} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
                {p.label}
              </SvgText>
              {wrapTwo(p.desc).map((ln, li) => (
                <SvgText key={li} x={x + boxW / 2} y={134 + li * 11} fontSize={7.6} fill={C.gray} textAnchor="middle">
                  {ln}
                </SvgText>
              ))}
              {i < n - 1 ? (
                <Arrow x1={x + boxW + 1} y1={52} x2={x + boxW + gap - 1} y2={52} color={C.gray} w={1.4} />
              ) : null}
            </G>
          );
        })}
        <SvgText x={W / 2} y={H - 10} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          変調方式 × 信号の性質 × 伝送情報の型式 の組合せで表示する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 8文字程度で2行に折り返す簡易ヘルパー(日本語の説明短文向け)。 */
function wrapTwo(text: string): string[] {
  const max = 9;
  if (text.length <= max) return [text];
  return [text.slice(0, max), text.slice(max, max * 2)];
}

const s = StyleSheet.create({
  wrap: { marginVertical: 10, alignItems: 'center' },
  title: { fontSize: 13, fontWeight: '800', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#607D8B', marginTop: 6, textAlign: 'center', paddingHorizontal: 8 },
});
