import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 1級電気工事施工管理技士「電気工学(riron)」科目(ds-riron-076〜310)専用の
 * SVG図解プリミティブ。
 * 既存プリミティブ(ZukaiSvg/ShoboKisokSvg/ShoboKisodSvg/KankojiGenronSvg/GasSvg)
 * では表現しにくい、対称座標法(正相・逆相・零相)、CT/VTの二次側取扱いの対比、
 * 圧電・熱電・ホール効果等の「入力→素子→出力」変換現象、進行波の反射のみを
 * 汎用コンポーネント化する。他の図解は既存プリミティブの再利用で対応する。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/* ══════════════════════════════════════════
   1. 対称座標法：正相・逆相・零相の3成分
   ══════════════════════════════════════════ */
export function SymmetricComponents({
  title = '対称座標法（正相・逆相・零相）', note,
}: { title?: string; note?: string }) {
  const triad = (cx: number, cy: number, dirSign: 1 | -1 | 0, label: string, color: string) => {
    const r = 30;
    const vecs: { ang: number; col: string }[] = dirSign === 0
      ? [{ ang: -90, col: color }, { ang: -90, col: color }, { ang: -90, col: color }]
      : [0, 1, 2].map(i => ({ ang: -90 + dirSign * i * 120, col: color }));
    return (
      <G>
        <Circle cx={cx} cy={cy} r={r + 6} fill="none" stroke={C.light} strokeWidth={1} strokeDasharray="3 3" />
        {dirSign === 0 ? (
          <Arrow x1={cx} y1={cy} x2={cx} y2={cy - r} color={color} w={2.4} />
        ) : vecs.map((v, i) => {
          const rad = (v.ang * Math.PI) / 180;
          const x2 = cx + r * Math.cos(rad), y2 = cy + r * Math.sin(rad);
          return <Arrow key={i} x1={cx} y1={cy} x2={x2} y2={y2} color={v.col} w={2.2} />;
        })}
        <SvgText x={cx} y={cy + r + 24} fontSize={10} fill={color} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {triad(60, 66, 1, '正相分（相順どおり）', C.blue)}
        {triad(150, 66, -1, '逆相分（相順が逆）', C.red)}
        {triad(240, 66, 0, '零相分（同位相）', C.orange)}
        <SvgText x={150} y={128} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          不平衡三相＝正相分＋逆相分＋零相分（重ね合わせ）
        </SvgText>
        <SvgText x={150} y={142} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 零相分は中性線や大地帰路などの経路がある場合のみ流れうる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2. CT（変流器）とVT（計器用変圧器）の二次側取扱いの対比
   ══════════════════════════════════════════ */
export function CTVTHandling({
  title = 'CTとVTの二次側取扱いの対比', note,
}: { title?: string; note?: string }) {
  const panel = (x: number, label: string, sub: string, okText: string, ngText: string, color: string) => (
    <G>
      <Rect x={x} y={14} width={126} height={112} fill="#FFFFFF" stroke={color} strokeWidth={2} rx={6} />
      <SvgText x={x + 63} y={32} fontSize={12} fill={color} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      <SvgText x={x + 63} y={46} fontSize={8} fill={C.gray} textAnchor="middle">{sub}</SvgText>
      <Rect x={x + 10} y={54} width={106} height={26} fill="#E8F5E9" stroke={C.green} strokeWidth={1.6} rx={4} />
      <SvgText x={x + 63} y={71} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">○ {okText}</SvgText>
      <Rect x={x + 10} y={86} width={106} height={26} fill="#FDECEA" stroke={C.red} strokeWidth={1.6} rx={4} />
      <SvgText x={x + 63} y={103} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">✕ {ngText}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 148" width="100%" height="100%">
        {panel(6, 'CT（変流器）', '電流を変流・直列接続', '点検時は二次側を短絡', '運転中の開放は厳禁(高電圧)', C.blue)}
        {panel(168, 'VT（計器用変圧器）', '電圧を変成・並列接続', '二次側は開放して扱う', '二次側の短絡は厳禁(焼損)', C.purple)}
        <SvgText x={150} y={140} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          CT＝二次開放厳禁、VT＝二次短絡厳禁。取扱いを逆にしない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   3. 入力→素子→出力の変換現象（圧電・熱電・ホール・光電効果等）
   ══════════════════════════════════════════ */
export function EffectArrow({
  inputLabel, deviceLabel, outputLabel, reverseInput, reverseOutput, title, note,
}: {
  inputLabel: string; deviceLabel: string; outputLabel: string;
  reverseInput?: string; reverseOutput?: string; title?: string; note?: string;
}) {
  const H = reverseInput ? 142 : 108;
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={10} y={14} width={82} height={44} fill="#F2F7FD" stroke={C.blue} strokeWidth={2} rx={6} />
        <SvgText x={51} y={40} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{inputLabel}</SvgText>
        <Arrow x1={96} y1={36} x2={122} y2={36} color={C.dark} w={2.2} />
        <Rect x={124} y={10} width={52} height={52} fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} rx={8} />
        <SvgText x={150} y={32} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">{deviceLabel.split('　')[0]}</SvgText>
        <SvgText x={150} y={46} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">{deviceLabel.split('　')[1] ?? ''}</SvgText>
        <Arrow x1={178} y1={36} x2={204} y2={36} color={C.dark} w={2.2} />
        <Rect x={206} y={14} width={84} height={44} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={6} />
        <SvgText x={248} y={40} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">{outputLabel}</SvgText>
        {reverseInput ? (
          <G>
            <Rect x={206} y={78} width={84} height={44} fill="#F2F7FD" stroke={C.blue} strokeWidth={2} rx={6} />
            <SvgText x={248} y={104} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{reverseInput}</SvgText>
            <Arrow x1={204} y1={100} x2={178} y2={100} color={C.dark} w={2.2} />
            <Rect x={124} y={74} width={52} height={52} fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} rx={8} />
            <SvgText x={150} y={96} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">（逆過程）</SvgText>
            <SvgText x={150} y={110} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">同じ素子</SvgText>
            <Arrow x1={122} y1={100} x2={96} y2={100} color={C.dark} w={2.2} />
            <Rect x={10} y={78} width={82} height={44} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={6} />
            <SvgText x={51} y={104} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">{reverseOutput}</SvgText>
          </G>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   4. 分布定数回路：進行波（サージ）の終端反射
   ══════════════════════════════════════════ */
export function TravelingWaveReflection({
  mode = 'open', title, note,
}: { mode?: 'open' | 'short' | 'matched'; title?: string; note?: string }) {
  const label = mode === 'open' ? '開放端：同極性で全反射（電圧は2倍に）'
    : mode === 'short' ? '短絡端：逆極性で反射（電圧はほぼ0に）'
    : '整合端（ZL＝Z0）：反射波は生じない';
  const col = mode === 'open' ? C.red : mode === 'short' ? C.blue : C.green;
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Line x1={20} y1={60} x2={240} y2={60} stroke={C.dark} strokeWidth={2.4} />
        <Line x1={20} y1={60} x2={20} y2={110} stroke={C.gray} strokeWidth={1.4} />
        {mode === 'open' ? (
          <Line x1={240} y1={40} x2={240} y2={80} stroke={C.dark} strokeWidth={2} />
        ) : mode === 'short' ? (
          <G>
            <Line x1={240} y1={60} x2={240} y2={110} stroke={C.dark} strokeWidth={2.4} />
            <Line x1={230} y1={30} x2={250} y2={50} stroke={C.dark} strokeWidth={2} />
            <Line x1={230} y1={42} x2={250} y2={62} stroke={C.dark} strokeWidth={2} />
          </G>
        ) : (
          <Rect x={234} y={50} width={14} height={20} fill="#FFF" stroke={C.green} strokeWidth={2} />
        )}
        <Arrow x1={40} y1={40} x2={170} y2={40} color={C.purple} w={2.4} />
        <SvgText x={105} y={30} fontSize={9.5} fill={C.purple} fontWeight="bold" textAnchor="middle">入射波（サージ電圧）</SvgText>
        {mode !== 'matched' ? (
          <G>
            <Arrow x1={170} y1={86} x2={40} y2={86} color={col} w={2.4} />
            <SvgText x={105} y={100} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">反射波</SvgText>
          </G>
        ) : (
          <SvgText x={105} y={100} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">反射波なし</SvgText>
        )}
        <SvgText x={150} y={128} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">{label}</SvgText>
        <SvgText x={150} y={144} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          反射係数Γ＝(ZL−Z0)／(ZL＋Z0)。特性インピーダンスZ0は線路長に無関係
        </SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: C.gray, textAlign: 'center', marginTop: 4 },
});
