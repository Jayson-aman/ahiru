import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級電気通信工事施工管理技士「施工管理法」(subject: 'kanri', id prefix: ts-q-ka) 専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / SekokanKanriSvg / Nikkyu1SekouSvg /
 * KankojiSekouSvg / DenkisekouSekouSvg / KikaisekouSekouSvg / DobokusekouKanriSvg）で
 * 表現しづらい、数値計算（費用勾配・EVM派生指標・労働災害統計・WBGT・VSWR等）の
 * 計算過程カードと、OTDR（光パルス試験器）の波形図をここに追加する。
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
 * 汎用の数値計算カード：式→代入（複数行）→答え、の順に示す。
 * 費用勾配、EVM派生指標（SV・CV・SPI・CPI・EAC・ETC）、労働災害統計
 * （度数率・強度率・年千人率）、WBGT、VSWRなど、単発の計算問題に広く使える。
 */
export function FormulaCalcDiagram({
  formula,
  steps = [],
  result,
  note,
  title,
}: {
  /** 計算式（例："費用勾配＝(特急費用－標準費用)÷(標準工期－特急工期)"） */
  formula: string;
  /** 代入・計算の各行（例：["(130－100)÷(10－8)", "＝30÷2"]） */
  steps?: string[];
  /** 最終結果（例："15万円／日"） */
  result: string;
  note?: string;
  title?: string;
}) {
  const stepsH = steps.length * 20;
  const H = 96 + stepsH + (note ? 24 : 4);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={10} y={8} width={280} height={30} fill="#F2F7FD" stroke={C.blue} strokeWidth={1.4} rx={6} />
        <SvgText x={150} y={27} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">
          {formula}
        </SvgText>
        {steps.map((st, i) => (
          <SvgText key={i} x={150} y={56 + i * 20} fontSize={10} fill={C.dark} textAnchor="middle">
            {st}
          </SvgText>
        ))}
        <Line x1={60} y1={46 + stepsH + 20} x2={240} y2={46 + stepsH + 20} stroke={C.light} strokeWidth={1} />
        <SvgText x={150} y={46 + stepsH + 40} fontSize={9.5} fill={C.gray} textAnchor="middle">答え</SvgText>
        <SvgText x={150} y={46 + stepsH + 62} fontSize={16} fill={C.orange} fontWeight="bold" textAnchor="middle">
          {result}
        </SvgText>
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * OTDR（光パルス試験器）の波形（距離 vs 戻り光レベル）を示す。
 * 後方散乱光による傾斜、融着接続点の段差、コネクタ等のフレネル反射、
 * 入射端近傍のデッドゾーン、ファイバ端の大反射を一枚で示し、
 * highlight で注目させたい特徴を強調する。
 */
export function OTDRTraceDiagram({
  highlight = 'backscatter',
  note,
  title,
}: {
  highlight?: 'backscatter' | 'splice' | 'reflection' | 'deadzone';
  note?: string;
  title?: string;
}) {
  const x0 = 28, x1 = 282, y0 = 150, yTop = 20;
  // 後方散乱光の直線部分（右肩下がり）＋融着接続点の段差＋コネクタ反射＋端面大反射
  const seg1 = `M ${x0} 46 L 120 86`;
  const splice = `M 120 86 L 120 94`;
  const seg2 = `M 120 94 L 190 118`;
  const reflSpike = `M 190 118 L 196 40 L 202 118`;
  const seg3 = `M 202 118 L 246 136`;
  const endSpike = `M 246 136 L 252 24 L 258 150`;
  const deadZoneX0 = x0, deadZoneX1 = 60;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.dark} strokeWidth={1.4} />
        <Line x1={x0} y1={y0} x2={x0} y2={yTop} stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={160} y={168} fontSize={9} fill={C.dark} textAnchor="middle">距離 →</SvgText>
        <SvgText x={12} y={86} fontSize={8.5} fill={C.dark} textAnchor="middle" transform="rotate(-90 12 86)">戻り光レベル</SvgText>

        {highlight === 'deadzone' ? (
          <Rect x={deadZoneX0} y={yTop} width={deadZoneX1 - deadZoneX0} height={y0 - yTop} fill={C.orange} opacity={0.14} />
        ) : null}

        <Path d={seg1} stroke={highlight === 'backscatter' ? C.blue : C.gray} strokeWidth={highlight === 'backscatter' ? 2.6 : 1.8} fill="none" />
        <Path d={splice} stroke={highlight === 'splice' ? C.red : C.dark} strokeWidth={highlight === 'splice' ? 2.4 : 1.6} fill="none" />
        <Path d={seg2} stroke={highlight === 'backscatter' ? C.blue : C.gray} strokeWidth={1.8} fill="none" />
        <Path d={reflSpike} stroke={highlight === 'reflection' ? C.red : C.dark} strokeWidth={highlight === 'reflection' ? 2.4 : 1.6} fill="none" />
        <Path d={seg3} stroke={highlight === 'backscatter' ? C.blue : C.gray} strokeWidth={1.8} fill="none" />
        <Path d={endSpike} stroke={C.dark} strokeWidth={1.6} fill="none" />

        <SvgText x={70} y={38} fontSize={7.5} fill={C.gray} textAnchor="middle">入射端</SvgText>
        <SvgText x={120} y={82} fontSize={7.5} fill={highlight === 'splice' ? C.red : C.gray} textAnchor="middle" fontWeight={highlight === 'splice' ? 'bold' : 'normal'}>融着接続点</SvgText>
        <SvgText x={196} y={36} fontSize={7.5} fill={highlight === 'reflection' ? C.red : C.gray} textAnchor="middle" fontWeight={highlight === 'reflection' ? 'bold' : 'normal'}>コネクタ反射</SvgText>
        <SvgText x={252} y={20} fontSize={7.5} fill={C.gray} textAnchor="middle">ファイバ端</SvgText>
        {highlight === 'deadzone' ? (
          <SvgText x={44} y={166} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">デッドゾーン</SvgText>
        ) : null}
        {highlight === 'backscatter' ? (
          <SvgText x={90} y={62} fontSize={7.5} fill={C.blue} fontWeight="bold" transform="rotate(-18 90 62)">傾き＝損失(dB/km)</SvgText>
        ) : null}

        {note ? (
          <SvgText x={150} y={186} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
