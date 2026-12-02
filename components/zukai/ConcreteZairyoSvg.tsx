import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * 骨材の含水状態（絶対乾燥・空気中乾燥・表面乾燥飽水・湿潤）の4区分図。
 * 吸水率は絶乾基準、表面水率は表乾基準であることを視覚化する。
 */
export function MoistureStates({ title, note }: { title?: string; note?: string }) {
  const states = [
    { key: '絶乾', sub: '絶対乾燥状態', pore: 0, surf: 0 },
    { key: '気乾', sub: '空気中乾燥状態', pore: 0.5, surf: 0 },
    { key: '表乾', sub: '表面乾燥飽水状態', pore: 1, surf: 0 },
    { key: '湿潤', sub: '湿潤状態', pore: 1, surf: 1 },
  ];
  const W = 320, boxW = 62, gap = 14, top = 30, bodyH = 90;
  const x0 = 14;
  return (
    <Wrap ratio={W / 190} title={title}>
      <Svg viewBox={`0 0 ${W} 190`} width="100%" height="100%">
        {states.map((st, i) => {
          const x = x0 + i * (boxW + gap);
          const poreH = bodyH * 0.55 * st.pore;
          const surfH = st.surf ? 7 : 0;
          return (
            <G key={st.key}>
              <Rect x={x} y={top} width={boxW} height={bodyH} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.6} rx={5} />
              {/* 内部空隙の水（下から積む） */}
              <Rect x={x + 4} y={top + bodyH - 6 - poreH} width={boxW - 8} height={poreH} fill={C.blue} opacity={0.5} />
              {/* 表面水（粒の外側に付着＝枠の外側に薄い帯） */}
              {surfH ? (
                <Rect x={x - 3} y={top + bodyH - 6 - poreH - surfH} width={boxW + 6} height={surfH} fill={C.blue} opacity={0.85} rx={2} />
              ) : null}
              <Circle cx={x + boxW / 2} cy={top + 24} r={13} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.2} />
              <SvgText x={x + boxW / 2} y={top + 28} fontSize={9} fill={C.dark} textAnchor="middle">粒</SvgText>
              <SvgText x={x + boxW / 2} y={top + bodyH + 16} fontSize={11.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{st.key}</SvgText>
              <SvgText x={x + boxW / 2} y={top + bodyH + 28} fontSize={8} fill={C.gray} textAnchor="middle">{st.sub}</SvgText>
            </G>
          );
        })}
        {/* 吸水率の矢印：絶乾→表乾 */}
        <Arrow x1={x0 + boxW + 4} y1={top - 10} x2={x0 + 2 * (boxW + gap) + boxW - 4} y2={top - 10} color={C.orange} w={1.6} />
        <SvgText x={x0 + (boxW + gap) * 1.2} y={top - 16} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">吸水率（絶乾質量が基準）</SvgText>
        {/* 表面水率の矢印：表乾→湿潤 */}
        <Arrow x1={x0 + 2 * (boxW + gap) + 4} y1={top - 10} x2={x0 + 3 * (boxW + gap) + boxW - 4} y2={top - 10} color={C.red} w={1.6} />
        <SvgText x={x0 + (boxW + gap) * 2.9} y={top - 30} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">表面水率（表乾質量が基準）</SvgText>
        {note ? (
          <SvgText x={W / 2} y={184} fontSize={9.5} fill={C.gray} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 分散剤（減水剤・AE減水剤・高性能AE減水剤）によるセメント粒子の分散メカニズム。
 * 「凝集して水を抱え込む」→「分散して水が自由に動ける」という変化を示す。
 */
export function DispersionMechanism({ title, note }: { title?: string; note?: string }) {
  const panel = (x: number, flocculated: boolean) => {
    const centers = flocculated
      ? [[0, 0], [16, 6], [-10, 14], [8, -14], [-14, -8], [14, 16]]
      : [[-38, -24], [36, -20], [-30, 22], [34, 24], [0, -4], [-2, 32]];
    return (
      <G>
        <Rect x={x} y={14} width={144} height={128} fill="#F5F8FC" stroke={C.gray} strokeWidth={1.4} rx={8} />
        {centers.map(([dx, dy], i) => (
          <Circle key={i} cx={x + 72 + dx} cy={78 + dy} r={11} fill={C.dark} opacity={0.82} />
        ))}
        {!flocculated && centers.map(([dx, dy], i) => (
          <G key={`w${i}`}>
            <Circle cx={x + 72 + dx} cy={78 + dy} r={16} fill={C.blue} opacity={0.14} />
          </G>
        ))}
        <SvgText x={x + 72} y={158} fontSize={10.5} fill={flocculated ? C.red : C.green} fontWeight="bold" textAnchor="middle">
          {flocculated ? '減水剤なし：凝集' : '減水剤あり：分散'}
        </SvgText>
        <SvgText x={x + 72} y={172} fontSize={8.5} fill={C.gray} textAnchor="middle">
          {flocculated ? '水を内部に抱え込む' : '水が自由に使える'}
        </SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        {panel(6, true)}
        {panel(154, false)}
        <Arrow x1={152} y1={78} x2={154 - 2} y2={78} color={C.orange} w={2} />
        {note ? (
          <SvgText x={150} y={186} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 粗粒率（FM）計算用：各ふるいの残留率（バー）と累積残留率（折れ線）を示し、
 * 「10種のふるいの累積残留率の合計÷100」という定義を可視化する。
 */
export function GradingFM({
  rows,
  fm,
  title,
  note,
}: {
  rows: { size: string; residual: number; cumulative: number }[];
  fm: number;
  title?: string;
  note?: string;
}) {
  const n = rows.length;
  const W = 320, left = 34, right = 10, top = 28, barAreaH = 100;
  const colW = (W - left - right) / n;
  const maxCum = 100;
  const px = (i: number) => left + i * colW + colW / 2;
  const barY = (v: number) => top + barAreaH - (v / maxCum) * barAreaH;
  const pts = rows.map((r, i) => `${px(i)},${barY(r.cumulative)}`).join(' L ');
  return (
    <Wrap ratio={W / 172} title={title}>
      <Svg viewBox={`0 0 ${W} 172`} width="100%" height="100%">
        <Line x1={left} y1={top} x2={left} y2={top + barAreaH} stroke={C.gray} strokeWidth={1} />
        <Line x1={left} y1={top + barAreaH} x2={W - right} y2={top + barAreaH} stroke={C.dark} strokeWidth={1.4} />
        {rows.map((r, i) => {
          const x = left + i * colW + colW * 0.2;
          const bw = colW * 0.6;
          const h = (r.residual / maxCum) * barAreaH;
          return (
            <G key={r.size}>
              <Rect x={x} y={top + barAreaH - h} width={bw} height={h} fill={C.light} opacity={0.8} />
              <SvgText x={px(i)} y={top + barAreaH + 12} fontSize={7.6} fill={C.dark} textAnchor="middle">{r.size}</SvgText>
            </G>
          );
        })}
        <Path d={`M ${pts}`} stroke={C.red} strokeWidth={2.2} fill="none" />
        {rows.map((r, i) => (
          <Circle key={`c${r.size}`} cx={px(i)} cy={barY(r.cumulative)} r={2.6} fill={C.red} />
        ))}
        <SvgText x={left - 4} y={top - 6} fontSize={8} fill={C.gray} textAnchor="start">累積残留率(%)</SvgText>
        <SvgText x={W - right} y={top - 6} fontSize={8} fill={C.light} textAnchor="end">■残留率(%)</SvgText>
        <SvgText x={W / 2} y={158} fontSize={11} fill={C.blue} fontWeight="bold" textAnchor="middle">
          粗粒率 FM＝累積残留率の合計÷100＝{fm.toFixed(2)}
        </SvgText>
        {note ? (
          <SvgText x={W / 2} y={170} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
