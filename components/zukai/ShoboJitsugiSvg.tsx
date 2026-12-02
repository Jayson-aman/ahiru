import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 消防設備士 甲種「実技（鑑別等・製図）」(id prefix: sb-jitsugi)専用の汎用SVG図解プリミティブ。
 * この科目は測定器・試験器具・感知器内部構造・消火器・バルブ類などを
 * 「写真や図から見て判断する」鑑別問題と、警戒区域・配線本数・ヘッド配置などを
 * 「計算して描く」製図問題で構成される。既存のShoboKozokSvg/ShoboKozodSvg/
 * ShoboKikakuSvg/KenchikuBousaiSvg/GasSvg/ZukaiSvgの汎用コンポーネントで
 * 表現しづらい、実技特有の器具の外観・内部構造・系統の読み取りをここに追加する。
 * diagramRegistry.tsx の直接編集は行わない（shoboJitsugiDiagrams.tsx から読み込む）。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

function NoteText({ note, H, y }: { note?: string; H: number; y?: number }) {
  if (!note) return null;
  return (
    <SvgText x={150} y={y ?? H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
      {note}
    </SvgText>
  );
}

/* ----------------------------------------------------------------------
 * 1. InstrumentPanel — 測定器の外観（絶縁抵抗計／接地抵抗計／回路計）
 * -------------------------------------------------------------------- */
export type InstrumentKind = 'insulation' | 'earth' | 'multimeter';
export function InstrumentPanel({ kind, title, note }: { kind: InstrumentKind; title?: string; note?: string }) {
  const H = 186;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        <Rect x={90} y={16} width={100} height={78} fill="#FAFCFE" stroke={C.dark} strokeWidth={2.2} rx={8} />
        {kind === 'insulation' && (
          <G>
            <Circle cx={140} cy={46} r={24} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} />
            <Path d="M 122 54 A 20 20 0 0 1 158 54" stroke={C.red} strokeWidth={2} fill="none" />
            <Line x1={140} y1={46} x2={128} y2={34} stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={140} y={76} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">MΩ</SvgText>
            <SvgText x={140} y={10} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">絶縁抵抗計</SvgText>
            <Line x1={110} y1={94} x2={70} y2={150} stroke={C.red} strokeWidth={2} />
            <Line x1={170} y1={94} x2={210} y2={150} stroke={C.dark} strokeWidth={2} />
            <Circle cx={70} cy={154} r={5} fill={C.red} />
            <Circle cx={210} cy={154} r={5} fill={C.dark} />
            <SvgText x={70} y={172} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">L（ライン）</SvgText>
            <SvgText x={210} y={172} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">E（アース）</SvgText>
            <SvgText x={140} y={60} fontSize={6.5} fill={C.gray} textAnchor="middle">直流高電圧発生</SvgText>
          </G>
        )}
        {kind === 'earth' && (
          <G>
            <Circle cx={140} cy={48} r={22} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
            <SvgText x={140} y={52} fontSize={10} fill={C.green} textAnchor="middle" fontWeight="bold">Ω</SvgText>
            <SvgText x={140} y={10} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">接地抵抗計</SvgText>
            <Line x1={100} y1={94} x2={56} y2={150} stroke={C.dark} strokeWidth={2} />
            <Line x1={140} y1={94} x2={140} y2={150} stroke={C.orange} strokeWidth={2} />
            <Line x1={180} y1={94} x2={224} y2={150} stroke={C.blue} strokeWidth={2} />
            {[56, 140, 224].map((x, i) => (
              <G key={i}>
                <Line x1={x} y1={150} x2={x} y2={172} stroke={C.gray} strokeWidth={3} />
                <Polygon points={`${x - 5},170 ${x + 5},170 ${x},180`} fill={C.gray} />
              </G>
            ))}
            <SvgText x={56} y={100 + 36} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">E</SvgText>
            <SvgText x={140} y={136} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">P（補助棒）</SvgText>
            <SvgText x={224} y={136} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">C（補助棒）</SvgText>
            <SvgText x={140} y={184} fontSize={7} fill={C.gray} textAnchor="middle">E－P－Cを一直線に約10m間隔で配置（3極法）</SvgText>
          </G>
        )}
        {kind === 'multimeter' && (
          <G>
            <Circle cx={140} cy={48} r={22} fill="#FFFFFF" stroke={C.purple} strokeWidth={2} />
            {[-40, -15, 10, 35].map((a, i) => (
              <Line key={i} x1={140 + 16 * Math.cos((a - 90) * Math.PI / 180)} y1={48 + 16 * Math.sin((a - 90) * Math.PI / 180)}
                x2={140 + 20 * Math.cos((a - 90) * Math.PI / 180)} y2={48 + 20 * Math.sin((a - 90) * Math.PI / 180)}
                stroke={C.purple} strokeWidth={1.4} />
            ))}
            <Line x1={140} y1={48} x2={128} y2={36} stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={140} y={10} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">回路計（テスタ）</SvgText>
            <SvgText x={140} y={68} fontSize={6.5} fill={C.gray} textAnchor="middle">V・Ω・導通 切替式</SvgText>
            <Line x1={110} y1={94} x2={76} y2={150} stroke={C.red} strokeWidth={2} />
            <Line x1={170} y1={94} x2={204} y2={150} stroke={C.dark} strokeWidth={2} />
            <Circle cx={76} cy={154} r={5} fill={C.red} />
            <Circle cx={204} cy={154} r={5} fill={C.dark} />
            <SvgText x={76} y={172} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">＋（赤）</SvgText>
            <SvgText x={204} y={172} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">－（黒）</SvgText>
          </G>
        )}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 2. TestToolDiagram — 感知器の作動試験器具（加熱／加煙／減光フィルタ／
 *    空気管式テストポンプ・マノメーター／メーターリレー試験器）
 * -------------------------------------------------------------------- */
export type TestToolKind = 'heat' | 'smoke' | 'dimfilter' | 'airtube' | 'meterrelay';
export function TestToolDiagram({ kind, title, note }: { kind: TestToolKind; title?: string; note?: string }) {
  const H = 176;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={0} y={0} width={300} height={10} fill="#ECEFF1" />
        <SvgText x={6} y={8} fontSize={7} fill={C.gray}>天井</SvgText>
        {(kind === 'heat' || kind === 'smoke') && (
          <G>
            <Circle cx={150} cy={24} r={16} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
            <SvgText x={150} y={28} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">感知器</SvgText>
          </G>
        )}
        {kind === 'heat' && (
          <G>
            <Rect x={138} y={36} width={24} height={14} fill="#FDECEA" stroke={C.red} strokeWidth={1.8} rx={3} />
            <SvgText x={150} y={46} fontSize={6} fill={C.red} textAnchor="middle" fontWeight="bold">加熱部</SvgText>
            <Line x1={150} y1={50} x2={150} y2={140} stroke={C.gray} strokeWidth={5} />
            <SvgText x={150} y={158} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">加熱試験器（支持棒＋加熱部）</SvgText>
            <SvgText x={150} y={170} fontSize={7.5} fill={C.gray} textAnchor="middle">差動式・定温式・補償式スポット型に用いる</SvgText>
          </G>
        )}
        {kind === 'smoke' && (
          <G>
            <Path d="M 118 36 Q 118 60 130 70 L 170 70 Q 182 60 182 36 Z" fill="#F3E9FA" stroke={C.purple} strokeWidth={1.8} />
            <SvgText x={150} y={56} fontSize={6.5} fill={C.purple} textAnchor="middle" fontWeight="bold">加煙カバー</SvgText>
            <Line x1={150} y1={70} x2={150} y2={110} stroke={C.gray} strokeWidth={4} />
            <Circle cx={150} cy={126} r={14} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} />
            <SvgText x={150} y={129} fontSize={6} fill={C.orange} textAnchor="middle" fontWeight="bold">発煙剤</SvgText>
            <SvgText x={150} y={152} fontSize={9} fill={C.purple} textAnchor="middle" fontWeight="bold">加煙試験器（カバー＋発煙剤）</SvgText>
            <SvgText x={150} y={166} fontSize={7.5} fill={C.gray} textAnchor="middle">イオン化式・光電式スポット型に用いる</SvgText>
          </G>
        )}
        {kind === 'dimfilter' && (
          <G>
            <Rect x={20} y={40} width={34} height={34} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
            <SvgText x={37} y={60} fontSize={6.5} fill={C.blue} textAnchor="middle" fontWeight="bold">送光部</SvgText>
            <Rect x={246} y={40} width={34} height={34} fill="#F1F8F2" stroke={C.green} strokeWidth={2} rx={4} />
            <SvgText x={263} y={60} fontSize={6.5} fill={C.green} textAnchor="middle" fontWeight="bold">受光部</SvgText>
            <Line x1={54} y1={57} x2={246} y2={57} stroke={C.orange} strokeWidth={2.4} strokeDasharray="5 3" />
            <SvgText x={150} y={44} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">光軸</SvgText>
            <Rect x={126} y={48} width={16} height={46} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
            <SvgText x={134} y={100} fontSize={6.3} fill={C.red} textAnchor="middle" fontWeight="bold">作動用</SvgText>
            <SvgText x={134} y={110} fontSize={6.3} fill={C.red} textAnchor="middle">フィルタ</SvgText>
            <Rect x={158} y={48} width={16} height={46} fill="#FFFFFF" stroke={C.gray} strokeWidth={2} />
            <SvgText x={166} y={100} fontSize={6.3} fill={C.gray} textAnchor="middle" fontWeight="bold">不作動用</SvgText>
            <SvgText x={166} y={110} fontSize={6.3} fill={C.gray} textAnchor="middle">フィルタ</SvgText>
            <SvgText x={150} y={140} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">減光フィルタを光軸に挿入して試験</SvgText>
            <SvgText x={150} y={156} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">作動用→作動する／不作動用→作動しない　の両方を確認</SvgText>
          </G>
        )}
        {kind === 'airtube' && (
          <G>
            <Rect x={118} y={30} width={64} height={30} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
            <SvgText x={150} y={48} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">検出部（コック</SvgText>
            <SvgText x={150} y={58} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">スタンド）</SvgText>
            <Line x1={118} y1={50} x2={60} y2={80} stroke={C.red} strokeWidth={2} />
            <Circle cx={44} cy={92} r={16} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
            <SvgText x={44} y={95} fontSize={6} fill={C.red} textAnchor="middle" fontWeight="bold">空気注入</SvgText>
            <SvgText x={44} y={115} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">テストポンプ</SvgText>
            <Line x1={182} y1={50} x2={236} y2={78} stroke={C.blue} strokeWidth={2} />
            <Path d="M 220 86 L 220 130 Q 220 140 230 140 L 252 140 Q 262 140 262 130 L 262 86" fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
            <Line x1={241} y1={100} x2={241} y2={130} stroke={C.blue} strokeWidth={3} />
            <SvgText x={241} y={152} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">マノメーター</SvgText>
            <SvgText x={241} y={163} fontSize={7} fill={C.gray} textAnchor="middle">（水高計）</SvgText>
            <SvgText x={150} y={168} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">空気管式：注入から作動・復旧までの時間を測定</SvgText>
          </G>
        )}
        {kind === 'meterrelay' && (
          <G>
            <Rect x={118} y={30} width={64} height={30} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
            <SvgText x={150} y={48} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">検出部（熱電対式／</SvgText>
            <SvgText x={150} y={58} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">熱半導体式）</SvgText>
            <Line x1={150} y1={60} x2={150} y2={90} stroke={C.purple} strokeWidth={2} />
            <Rect x={110} y={90} width={80} height={48} fill="#F3E9FA" stroke={C.purple} strokeWidth={2} rx={4} />
            <Circle cx={150} cy={110} r={14} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.8} />
            <Line x1={150} y1={110} x2={158} y2={99} stroke={C.purple} strokeWidth={1.4} />
            <SvgText x={150} y={134} fontSize={7} fill={C.purple} textAnchor="middle" fontWeight="bold">メーターリレー試験器</SvgText>
            <SvgText x={150} y={156} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">電圧を徐々に加え、作動電圧が規定範囲内か確認</SvgText>
            <SvgText x={150} y={170} fontSize={7.5} fill={C.gray} textAnchor="middle">空気管式ではなく熱起電力・抵抗変化を利用する方式に用いる</SvgText>
          </G>
        )}
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 3. DetectorCutaway — 感知器内部構造（ダイヤフラム／バイメタル／散乱光式）
 * -------------------------------------------------------------------- */
export type DetectorCutawayKind = 'diaphragm' | 'bimetal' | 'photoelectric';
export function DetectorCutaway({ kind, title, note }: { kind: DetectorCutawayKind; title?: string; note?: string }) {
  const H = 178;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        <Path d="M 40 100 Q 40 24 140 24 Q 240 24 240 100 Z" fill="#FAFCFE" stroke={C.dark} strokeWidth={2.2} />
        {kind === 'diaphragm' && (
          <G>
            <SvgText x={140} y={14} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">差動式スポット型（感熱室内部）</SvgText>
            <Rect x={70} y={54} width={140} height={34} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={4} />
            <SvgText x={140} y={74} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">感熱室（空気室）</SvgText>
            <Path d="M 92 88 Q 140 100 188 88" stroke={C.red} strokeWidth={3} fill="none" />
            <SvgText x={140} y={108} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">ダイヤフラム（膨張圧で変位）</SvgText>
            <Circle cx={200} cy={62} r={3.2} fill={C.orange} />
            <SvgText x={214} y={60} fontSize={6.3} fill={C.orange} fontWeight="bold">リーク孔</SvgText>
            <Line x1={120} y1={100} x2={120} y2={118} stroke={C.dark} strokeWidth={2} />
            <Line x1={160} y1={100} x2={160} y2={118} stroke={C.dark} strokeWidth={2} />
            <SvgText x={140} y={132} fontSize={8} fill={C.dark} textAnchor="middle">接点（急激な温度上昇時に閉じる）</SvgText>
          </G>
        )}
        {kind === 'bimetal' && (
          <G>
            <SvgText x={140} y={14} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">定温式スポット型（感熱部内部）</SvgText>
            <Rect x={100} y={48} width={80} height={10} fill={C.red} opacity={0.85} />
            <Rect x={100} y={58} width={80} height={10} fill={C.gray} opacity={0.85} />
            <SvgText x={140} y={40} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">バイメタル（2種金属の貼合せ）</SvgText>
            <Path d="M 100 78 Q 140 92 180 78" stroke={C.red} strokeWidth={3.5} fill="none" strokeDasharray="0" />
            <SvgText x={140} y={100} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">温度上昇→湾曲して接点を閉じる</SvgText>
            <Line x1={110} y1={100} x2={110} y2={120} stroke={C.dark} strokeWidth={2} />
            <Line x1={170} y1={100} x2={170} y2={120} stroke={C.dark} strokeWidth={2} />
            <SvgText x={140} y={134} fontSize={8} fill={C.dark} textAnchor="middle">公称作動温度で接点が閉じる</SvgText>
          </G>
        )}
        {kind === 'photoelectric' && (
          <G>
            <SvgText x={140} y={14} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">光電式スポット型（散乱光式）暗箱内部</SvgText>
            <Rect x={64} y={68} width={18} height={14} fill="#FFFFFF" stroke={C.orange} strokeWidth={1.8} />
            <SvgText x={73} y={92} fontSize={6} fill={C.orange} textAnchor="middle" fontWeight="bold">発光素子</SvgText>
            <Rect x={198} y={68} width={18} height={14} fill="#FFFFFF" stroke={C.green} strokeWidth={1.8} />
            <SvgText x={207} y={92} fontSize={6} fill={C.green} textAnchor="middle" fontWeight="bold">受光素子</SvgText>
            <Rect x={126} y={60} width={28} height={30} fill={C.dark} opacity={0.8} />
            <SvgText x={140} y={48} fontSize={6.3} fill={C.dark} textAnchor="middle" fontWeight="bold">遮光板（直接光を遮る）</SvgText>
            <Path d="M 82 75 Q 110 60 126 70" stroke={C.orange} strokeWidth={1.4} fill="none" strokeDasharray="2 2" />
            <Path d="M 154 70 Q 180 60 198 75" stroke={C.green} strokeWidth={1.4} fill="none" strokeDasharray="2 2" />
            <Circle cx={140} cy={66} r={2} fill={C.purple} />
            <Circle cx={146} cy={72} r={2} fill={C.purple} />
            <Circle cx={134} cy={72} r={2} fill={C.purple} />
            <SvgText x={140} y={100} fontSize={7} fill={C.purple} textAnchor="middle" fontWeight="bold">煙粒子の散乱光が受光素子に入ると作動</SvgText>
            <Path d="M 46 60 Q 32 60 32 76 Q 32 92 46 92" stroke={C.gray} strokeWidth={1.4} fill="none" />
            <SvgText x={46} y={116} fontSize={6.3} fill={C.gray} textAnchor="middle">ラビリンス（外光侵入を防止）</SvgText>
          </G>
        )}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 4. WiringPatternDiagram — 感知器回路の配線方式
 *    （送り配線＋終端抵抗／送り配線＋発信機内蔵終端器／分岐配線の欠陥）
 * -------------------------------------------------------------------- */
export type WiringMode = 'send_resistor' | 'send_sender' | 'branch';
export function WiringPatternDiagram({ mode, title, note }: { mode: WiringMode; title?: string; note?: string }) {
  const H = mode === 'branch' ? 150 : 128;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={6} y={30} width={40} height={26} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={26} y={46} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">受信機</SvgText>
        {(mode === 'send_resistor' || mode === 'send_sender') && (
          <G>
            <Line x1={46} y1={43} x2={246} y2={43} stroke={C.blue} strokeWidth={2.4} />
            {[90, 150, 210].map((x, i) => (
              <G key={i}>
                <Circle cx={x} cy={43} r={9} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
                <SvgText x={x} y={64} fontSize={6.5} fill={C.blue} textAnchor="middle">感知器</SvgText>
              </G>
            ))}
            {mode === 'send_resistor' ? (
              <G>
                <Rect x={252} y={34} width={18} height={18} fill="#FDECEA" stroke={C.red} strokeWidth={2} />
                <SvgText x={261} y={66} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">終端抵抗</SvgText>
              </G>
            ) : (
              <G>
                <Rect x={248} y={32} width={30} height={22} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={3} />
                <SvgText x={263} y={46} fontSize={6} fill={C.red} textAnchor="middle" fontWeight="bold">発信機</SvgText>
                <SvgText x={263} y={70} fontSize={6.3} fill={C.red} textAnchor="middle">（終端器内蔵）</SvgText>
              </G>
            )}
            <Arrow x1={26} y1={56} x2={26} y2={92} color={C.green} w={1.6} />
            <SvgText x={150} y={100} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">常時監視電流が流れ、導通試験で断線を検出できる</SvgText>
          </G>
        )}
        {mode === 'branch' && (
          <G>
            <Line x1={46} y1={43} x2={150} y2={43} stroke={C.blue} strokeWidth={2.4} />
            <Circle cx={90} cy={43} r={9} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
            <Line x1={150} y1={43} x2={150} y2={86} stroke={C.blue} strokeWidth={2.4} />
            <Line x1={150} y1={43} x2={230} y2={43} stroke={C.blue} strokeWidth={2.4} />
            <Circle cx={150} cy={86} r={9} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
            <Circle cx={230} cy={43} r={9} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
            <Line x1={150} y1={110} x2={150} y2={62} stroke={C.red} strokeWidth={3} />
            <SvgText x={178} y={100} fontSize={7.5} fill={C.red} fontWeight="bold">✕ ここで断線すると</SvgText>
            <SvgText x={178} y={112} fontSize={7.5} fill={C.red} fontWeight="bold">導通試験で検出できない</SvgText>
            <SvgText x={150} y={134} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">分岐配線は末端が複数生じ、断線の検出に空白ができる</SvgText>
          </G>
        )}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 5. ReceiverPanelDiagram — P型受信機の試験スイッチ（火災表示／導通／予備電源）
 * -------------------------------------------------------------------- */
export type ReceiverTestKind = 'fire' | 'continuity' | 'standby';
export function ReceiverPanelDiagram({ highlight, title, note }: { highlight: ReceiverTestKind; title?: string; note?: string }) {
  const H = 172;
  const items: { key: ReceiverTestKind; label: string; desc: string }[] = [
    { key: 'fire', label: '火災表示試験', desc: '火災灯・地区表示・音響の作動と保持' },
    { key: 'continuity', label: '導通試験', desc: '回線選択→終端抵抗までの断線有無' },
    { key: 'standby', label: '予備電源試験', desc: '予備電源への切替・電圧の確認' },
  ];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={16} y={10} width={268} height={70} fill="#FAFCFE" stroke={C.dark} strokeWidth={2} rx={6} />
        <Circle cx={40} cy={28} r={8} fill="#FDECEA" stroke={C.red} strokeWidth={1.6} />
        <SvgText x={40} y={44} fontSize={6} fill={C.red} textAnchor="middle">火災灯</SvgText>
        <Rect x={60} y={20} width={60} height={20} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.4} rx={2} />
        <SvgText x={90} y={33} fontSize={6} fill={C.gray} textAnchor="middle">地区表示窓</SvgText>
        <Circle cx={150} cy={28} r={8} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.6} />
        <SvgText x={150} y={44} fontSize={6} fill={C.gray} textAnchor="middle">試験用計器</SvgText>
        <Rect x={180} y={18} width={24} height={24} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.6} rx={3} />
        <SvgText x={192} y={48} fontSize={6} fill={C.purple} textAnchor="middle">回線選択</SvgText>
        {items.map((it, i) => {
          const x = 30 + i * 86;
          const on = it.key === highlight;
          return (
            <G key={it.key}>
              <Rect x={x} y={58} width={70} height={16} fill={on ? '#FDECEA' : '#FFFFFF'} stroke={on ? C.red : C.gray} strokeWidth={on ? 2.2 : 1.4} rx={3} />
              <SvgText x={x + 35} y={69} fontSize={6.3} fill={on ? C.red : C.gray} textAnchor="middle" fontWeight={on ? 'bold' : 'normal'}>{it.label}</SvgText>
            </G>
          );
        })}
        <Rect x={16} y={92} width={268} height={56} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={6} />
        {items.map((it, i) => (
          <SvgText key={it.key} x={26} y={110 + i * 15} fontSize={7.6} fill={it.key === highlight ? C.red : C.dark} fontWeight={it.key === highlight ? 'bold' : 'normal'}>
            ★ {it.label}＝{it.desc}
          </SvgText>
        ))}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 6. SenderBoxCompare — P型発信機（1級・2級）の外観比較
 * -------------------------------------------------------------------- */
export function SenderBoxCompare({ emphasize, title, note }: { emphasize?: '1級' | '2級'; title?: string; note?: string }) {
  const H = 176;
  const box = (x: number, grade: '1級' | '2級') => {
    const on = emphasize === grade;
    const col = grade === '1級' ? C.red : C.gray;
    return (
      <G>
        <Rect x={x} y={14} width={110} height={128} fill={on ? '#FDECEA' : '#FAFCFE'} stroke={col} strokeWidth={on ? 2.4 : 1.8} rx={8} />
        <SvgText x={x + 55} y={30} fontSize={9.5} fill={col} textAnchor="middle" fontWeight="bold">P型{grade}発信機</SvgText>
        <Circle cx={x + 55} cy={62} r={20} fill="#FFFFFF" stroke={col} strokeWidth={2} />
        <Circle cx={x + 55} cy={62} r={12} fill={col} opacity={0.75} />
        <SvgText x={x + 55} y={92} fontSize={6.5} fill={col} textAnchor="middle">押しボタン＋保護板</SvgText>
        {grade === '1級' ? (
          <G>
            <Circle cx={x + 28} cy={110} r={6} fill="#FFFFFF" stroke={C.orange} strokeWidth={1.8} />
            <SvgText x={x + 28} y={126} fontSize={6} fill={C.orange} textAnchor="middle">確認灯</SvgText>
            <Rect x={x + 70} y={104} width={14} height={14} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.8} rx={2} />
            <SvgText x={x + 77} y={126} fontSize={6} fill={C.blue} textAnchor="middle">電話ジャック</SvgText>
          </G>
        ) : (
          <SvgText x={x + 55} y={116} fontSize={6.5} fill={C.gray} textAnchor="middle">確認灯・電話ジャックなし</SvgText>
        )}
      </G>
    );
  };
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        {box(4, '1級')}
        {box(166, '2級')}
        <NoteText note={note ?? '⚠ 確認灯と電話ジャックの有無が1級・2級の見分け方'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 7. DistributedTypeCompare — 差動式分布型3方式（空気管式／熱電対式／熱半導体式）
 * -------------------------------------------------------------------- */
export function DistributedTypeCompare({ emphasize, title, note }: { emphasize?: 'air' | 'thermo' | 'thermistor'; title?: string; note?: string }) {
  const H = 172;
  const panel = (x: number, key: 'air' | 'thermo' | 'thermistor', label: string, desc: string[]) => {
    const on = emphasize === key;
    const col = key === 'air' ? C.blue : key === 'thermo' ? C.orange : C.purple;
    return (
      <G>
        <Rect x={x} y={14} width={94} height={132} fill={on ? '#FFF3E0' : '#FAFCFE'} stroke={col} strokeWidth={on ? 2.4 : 1.6} rx={6} />
        <SvgText x={x + 47} y={30} fontSize={8.6} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
        <Line x1={x + 14} y1={44} x2={x + 80} y2={44} stroke={col} strokeWidth={6} opacity={0.6} />
        {desc.map((d, i) => (
          <SvgText key={i} x={x + 47} y={60 + i * 13} fontSize={6.5} fill={C.dark} textAnchor="middle">{d}</SvgText>
        ))}
      </G>
    );
  };
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(2, 'air', '空気管式', ['細い銅製の空気管', 'ダイヤフラムの', '膨張圧で検出'])}
        {panel(103, 'thermo', '熱電対式', ['熱電対部の', '熱起電力を', 'メーターリレーで検出'])}
        {panel(204, 'thermistor', '熱半導体式', ['サーミスタ等の', '半導体素子の', '抵抗変化で検出'])}
        <NoteText note={note ?? '⚠ いずれも広範囲の熱効果の累積により作動する'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 8. ValveCutaway — 末端試験弁（開閉弁＋圧力計＋試験用オリフィス）
 * -------------------------------------------------------------------- */
export function ValveCutaway({ kind = 'endtest', title, note }: { kind?: 'endtest'; title?: string; note?: string }) {
  const H = 156;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 156" width="100%" height="100%">
        <Line x1={10} y1={60} x2={160} y2={60} stroke={C.gray} strokeWidth={6} />
        <SvgText x={40} y={48} fontSize={7.5} fill={C.gray}>スプリンクラー配管（末端）</SvgText>
        <Rect x={150} y={48} width={26} height={24} fill="#FFFFFF" stroke={C.red} strokeWidth={2} rx={3} />
        <Line x1={163} y1={48} x2={163} y2={36} stroke={C.red} strokeWidth={2} />
        <SvgText x={163} y={32} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">開閉弁</SvgText>
        <Circle cx={210} cy={60} r={16} fill="#FFFFFF" stroke={C.purple} strokeWidth={2} />
        <SvgText x={210} y={63} fontSize={6} fill={C.purple} textAnchor="middle" fontWeight="bold">圧力計</SvgText>
        <Circle cx={254} cy={60} r={8} fill={C.orange} opacity={0.7} />
        <SvgText x={254} y={80} fontSize={6.5} fill={C.orange} textAnchor="middle" fontWeight="bold">試験用オリフィス</SvgText>
        <Line x1={262} y1={60} x2={288} y2={60} stroke={C.gray} strokeWidth={4} />
        <Polygon points="288,52 288,68 300,60" fill={C.blue} opacity={0.75} />
        <SvgText x={150} y={108} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">末端試験弁＝開閉弁＋圧力計＋試験用オリフィス</SvgText>
        <SvgText x={150} y={124} fontSize={7.6} fill={C.gray} textAnchor="middle">開くとヘッド1個分の放水を模擬し、流水検知装置の作動を確認</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 9. FoamMixingDiagram — 泡消火薬剤混合装置（プレッシャープロポーショナー方式）
 * -------------------------------------------------------------------- */
export function FoamMixingDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 154;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Circle cx={30} cy={70} r={18} fill="#FFFFFF" stroke={C.dark} strokeWidth={2.2} />
        <SvgText x={30} y={74} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">P</SvgText>
        <Line x1={48} y1={70} x2={110} y2={70} stroke={C.blue} strokeWidth={4} />
        <SvgText x={78} y={62} fontSize={6.5} fill={C.blue} textAnchor="middle">加圧水</SvgText>
        <Rect x={110} y={44} width={70} height={52} fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} rx={6} />
        <SvgText x={145} y={62} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">泡消火薬剤</SvgText>
        <SvgText x={145} y={74} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">混合装置</SvgText>
        <SvgText x={145} y={86} fontSize={6} fill={C.gray} textAnchor="middle">(3%型・6%型)</SvgText>
        <Rect x={118} y={10} width={54} height={28} fill="#F3E9FA" stroke={C.purple} strokeWidth={1.8} rx={4} />
        <SvgText x={145} y={27} fontSize={6.5} fill={C.purple} textAnchor="middle" fontWeight="bold">薬剤タンク</SvgText>
        <Line x1={145} y1={38} x2={145} y2={44} stroke={C.purple} strokeWidth={2} />
        <Line x1={180} y1={70} x2={240} y2={70} stroke={C.green} strokeWidth={4} />
        <SvgText x={210} y={62} fontSize={6.5} fill={C.green} textAnchor="middle">混合水溶液</SvgText>
        <Rect x={240} y={54} width={44} height={32} fill="#F1F8F2" stroke={C.green} strokeWidth={1.8} rx={4} />
        <SvgText x={262} y={74} fontSize={6.5} fill={C.green} textAnchor="middle" fontWeight="bold">泡ヘッド等</SvgText>
        <SvgText x={150} y={120} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">水と薬剤を所定の希釈容量濃度で混合する装置</SvgText>
        <SvgText x={150} y={136} fontSize={7.5} fill={C.gray} textAnchor="middle">泡ヘッド・泡放出口は「混ぜたあとの泡を出す」機器</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 10. WarningZoneDiagram — 警戒区域の設定ルール（原則／特例／階／たて穴）
 * -------------------------------------------------------------------- */
export type WarningZoneVariant = 'principle' | 'seethrough' | 'twofloor' | 'verticalshaft';
export function WarningZoneDiagram({ variant, title, note }: { variant: WarningZoneVariant; title?: string; note?: string }) {
  const H = 178;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        {variant === 'principle' && (
          <G>
            <Rect x={60} y={20} width={160} height={100} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
            <SvgText x={140} y={76} fontSize={10} fill={C.blue} textAnchor="middle" fontWeight="bold">600m²以下</SvgText>
            <Arrow x1={60} y1={132} x2={220} y2={132} color={C.orange} w={1.6} />
            <SvgText x={140} y={146} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">一辺 50m以下</SvgText>
            <SvgText x={140} y={14} fontSize={8} fill={C.dark} textAnchor="middle">警戒区域（原則）＝1区域の最大範囲</SvgText>
          </G>
        )}
        {variant === 'seethrough' && (
          <G>
            <Rect x={40} y={20} width={200} height={100} fill="#F1F8F2" stroke={C.green} strokeWidth={2.2} />
            <SvgText x={140} y={60} fontSize={10} fill={C.green} textAnchor="middle" fontWeight="bold">1000m²以下</SvgText>
            <SvgText x={140} y={78} fontSize={7} fill={C.dark} textAnchor="middle">（体育館・工場等）</SvgText>
            <Polygon points="40,96 24,96 24,108 40,108" fill={C.dark} />
            <Arrow x1={44} y1={102} x2={200} y2={56} color={C.red} w={1.6} />
            <SvgText x={150} y={130} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">主要な出入口から内部を見通せる場合の特例</SvgText>
            <SvgText x={150} y={146} fontSize={7.5} fill={C.gray} textAnchor="middle">一辺50m以下の制限はそのまま残る</SvgText>
          </G>
        )}
        {variant === 'twofloor' && (
          <G>
            <Rect x={70} y={16} width={140} height={46} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
            <SvgText x={140} y={42} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">3階（250m²）</SvgText>
            <Rect x={70} y={62} width={140} height={46} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
            <SvgText x={140} y={88} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">2階（250m²）</SvgText>
            <Path d="M 220 18 L 232 18 L 232 106 L 220 106" stroke={C.red} strokeWidth={2} fill="none" />
            <SvgText x={252} y={64} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">合計500m²以下</SvgText>
            <SvgText x={252} y={78} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">→1警戒区域可</SvgText>
            <SvgText x={140} y={128} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">2の階の床面積合計≦500m²なら一の警戒区域にできる</SvgText>
            <SvgText x={140} y={144} fontSize={7.5} fill={C.gray} textAnchor="middle">原則は2以上の階にわたらない</SvgText>
          </G>
        )}
        {variant === 'verticalshaft' && (
          <G>
            {[16, 52, 88].map((y, i) => (
              <Rect key={i} x={30} y={y} width={120} height={30} fill="#F5F8FC" stroke={C.light} strokeWidth={1.4} />
            ))}
            <SvgText x={90} y={10} fontSize={7} fill={C.gray} textAnchor="middle">各階（水平方向の警戒区域）</SvgText>
            <Rect x={166} y={16} width={30} height={102} fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} />
            <SvgText x={181} y={70} fontSize={6.8} fill={C.orange} textAnchor="middle" fontWeight="bold">階段等</SvgText>
            <SvgText x={181} y={82} fontSize={6.8} fill={C.orange} textAnchor="middle" fontWeight="bold">（たて穴）</SvgText>
            <Arrow x1={200} y1={67} x2={240} y2={67} color={C.red} w={1.6} />
            <SvgText x={252} y={62} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">水平方向</SvgText>
            <SvgText x={252} y={74} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">とは別区域</SvgText>
            <SvgText x={140} y={140} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">相互の水平距離50m以内のたて穴は同一警戒区域にできる</SvgText>
          </G>
        )}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 11. FloorZoneCalcDiagram — 階数×面積から警戒区域数を算定する図
 * -------------------------------------------------------------------- */
export function FloorZoneCalcDiagram({
  floors, areaPerFloor, divisor, extraShaft = false, title, note,
}: { floors: number; areaPerFloor: number; divisor: number; extraShaft?: boolean; title?: string; note?: string }) {
  const perFloor = Math.ceil(areaPerFloor / divisor);
  const total = perFloor * floors + (extraShaft ? 1 : 0);
  const rowH = 20;
  const H = 30 + floors * rowH + 46;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {Array.from({ length: floors }, (_, i) => {
          const y = 20 + i * rowH;
          return (
            <G key={i}>
              <Rect x={30} y={y} width={180} height={rowH - 4} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.4} />
              <SvgText x={120} y={y + 12} fontSize={7.6} fill={C.blue} textAnchor="middle" fontWeight="bold">
                {floors - i}F　{areaPerFloor}m² → {perFloor}区域
              </SvgText>
            </G>
          );
        })}
        {extraShaft && (
          <Rect x={214} y={20} width={30} height={floors * rowH - 4} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} />
        )}
        {extraShaft && <SvgText x={229} y={20 + (floors * rowH - 4) / 2} fontSize={6.5} fill={C.orange} textAnchor="middle" fontWeight="bold">階段{'\n'}+1</SvgText>}
        <Rect x={16} y={24 + floors * rowH} width={268} height={34} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={150} y={38 + floors * rowH} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {areaPerFloor}m²÷{divisor}m²＝{(areaPerFloor / divisor).toFixed(2)}→切上げ{perFloor}区域／階
        </SvgText>
        <SvgText x={150} y={52 + floors * rowH} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          {perFloor}区域×{floors}階{extraShaft ? '＋階段1区域' : ''}＝合計{total}区域
        </SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 12. EnvSelectTable — 設置環境に応じた感知器の選定表
 * -------------------------------------------------------------------- */
export function EnvSelectTable({ highlight, title, note }: { highlight?: 'kitchen' | 'parking' | 'corridor'; title?: string; note?: string }) {
  const rows: { key: 'kitchen' | 'parking' | 'corridor'; env: string; sel: string }[] = [
    { key: 'kitchen', env: '多量の水蒸気・著しく高温（厨房・乾燥室）', sel: '定温式スポット型（厨房は防水型）' },
    { key: 'parking', env: '排気ガスが多量に滞留（駐車場・車庫）', sel: '差動式スポット型・分布型' },
    { key: 'corridor', env: '避難経路・たて穴（階段・廊下・EV昇降路）', sel: '煙感知器' },
  ];
  const rowH = 36;
  const H = 16 + rows.length * rowH + 22;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {rows.map((r, i) => {
          const on = r.key === highlight;
          const y = 10 + i * rowH;
          return (
            <G key={r.key}>
              <Rect x={12} y={y} width={276} height={rowH - 6} fill={on ? '#FDECEA' : '#FFFFFF'} stroke={on ? C.red : C.light} strokeWidth={on ? 2.2 : 1} rx={5} />
              <SvgText x={20} y={y + 13} fontSize={7.3} fill={on ? C.red : C.dark} fontWeight="bold">{r.env}</SvgText>
              <SvgText x={20} y={y + 25} fontSize={7.6} fill={on ? C.red : C.blue} fontWeight="bold">→ {r.sel}</SvgText>
            </G>
          );
        })}
        <NoteText note={note ?? '⚠ 煙もどきが漂う場所（排ガス・水蒸気）には煙感知器を置かない'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 13. DetectionAreaCalcDiagram — 床面積÷感知面積＝個数（平面図付き）
 * -------------------------------------------------------------------- */
export function DetectionAreaCalcDiagram({
  area, perUnit, count, label, title, note,
}: { area: number; perUnit: number; count: number; label: string; title?: string; note?: string }) {
  const cols = Math.ceil(Math.sqrt(count));
  const rows = Math.ceil(count / cols);
  const H = 148;
  const gx = 30, gy = 20, gw = 240, gh = 70;
  const cw = gw / cols, ch = gh / rows;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={gx} y={gy} width={gw} height={gh} fill="#FAFCFE" stroke={C.dark} strokeWidth={2} />
        {Array.from({ length: count }, (_, i) => {
          const r = Math.floor(i / cols), c = i % cols;
          return <Circle key={i} cx={gx + c * cw + cw / 2} cy={gy + r * ch + ch / 2} r={5} fill={C.blue} />;
        })}
        <SvgText x={150} y={14} fontSize={8} fill={C.dark} textAnchor="middle">{label}（床面積 {area}m²）</SvgText>
        <Rect x={16} y={98} width={268} height={36} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={150} y={116} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {area}m² ÷ {perUnit}m²（感知面積）＝ {(area / perUnit).toFixed(2)}
        </SvgText>
        <SvgText x={150} y={130} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">端数切上げ → 必要個数 {count}個</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 14. CommonWireCountDiagram — 共通線1本につき7警戒区域以下のルール
 * -------------------------------------------------------------------- */
export function CommonWireCountDiagram({
  zones, perWire = 7, wires, title, note,
}: { zones: number; perWire?: number; wires: number; title?: string; note?: string }) {
  const H = 60 + wires * 22 + 30;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={10} y={10} width={40} height={34} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={30} y={31} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">受信機</SvgText>
        {Array.from({ length: wires }, (_, i) => {
          const y = 14 + i * 22;
          const remain = zones - i * perWire;
          const n = Math.min(perWire, remain);
          return (
            <G key={i}>
              <Line x1={50} y1={y + 10} x2={280} y2={y + 10} stroke={C.blue} strokeWidth={2} />
              <SvgText x={56} y={y + 7} fontSize={6.5} fill={C.blue} fontWeight="bold">共通線{i + 1}（{n}区域分）</SvgText>
            </G>
          );
        })}
        <Rect x={16} y={14 + wires * 22 + 10} width={268} height={36} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={150} y={14 + wires * 22 + 28} fontSize={8.6} fill={C.dark} textAnchor="middle" fontWeight="bold">
          警戒区域{zones}÷{perWire}（上限）＝{(zones / perWire).toFixed(2)}
        </SvgText>
        <SvgText x={150} y={14 + wires * 22 + 42} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">端数切上げ → 共通線 {wires}本</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 15. WiringBundleDiagram — 発信機まわりの配線本数（P型1級／2級）
 * -------------------------------------------------------------------- */
export function WiringBundleDiagram({ grade, title, note }: { grade: '1級' | '2級'; title?: string; note?: string }) {
  const lines1 = [
    { label: '表示線＋共通線', color: C.blue },
    { label: '表示灯線×2', color: C.green },
    { label: '地区音響線×2', color: C.orange },
    { label: '応答線×1', color: C.red },
    { label: '電話線×1', color: C.purple },
  ];
  const lines2 = lines1.slice(0, 3);
  const lines = grade === '1級' ? lines1 : lines2;
  const H = 40 + lines.length * 22 + 26;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={10} y={10} width={44} height={30} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={32} y={29} fontSize={6.5} fill={C.dark} textAnchor="middle" fontWeight="bold">受信機</SvgText>
        {lines.map((l, i) => {
          const y = 16 + i * 22;
          return (
            <G key={i}>
              <Line x1={54} y1={y} x2={260} y2={y} stroke={l.color} strokeWidth={3} />
              <SvgText x={64} y={y - 4} fontSize={7} fill={l.color} fontWeight="bold">{l.label}</SvgText>
            </G>
          );
        })}
        <Rect x={260} y={10} width={30} height={lines.length * 22 - 4} fill="#FDECEA" stroke={C.red} strokeWidth={1.8} rx={4} />
        <SvgText x={275} y={10 + (lines.length * 22 - 4) / 2} fontSize={6} fill={C.red} textAnchor="middle" fontWeight="bold">発信機盤</SvgText>
        <Rect x={16} y={20 + lines.length * 22} width={268} height={30} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={150} y={38 + lines.length * 22} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">
          P型{grade}＝合計{grade === '1級' ? '6本（2＋2＋1＋1）' : '4本（応答線・電話線なし）'}
        </SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 16. CableHatchDiagram — 配線本数の図面表記（斜線ハッチ）
 * -------------------------------------------------------------------- */
export function CableHatchDiagram({ count, title, note }: { count: number; title?: string; note?: string }) {
  const H = 110;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 110" width="100%" height="100%">
        <Line x1={30} y1={50} x2={270} y2={50} stroke={C.dark} strokeWidth={2.4} />
        {Array.from({ length: count }, (_, i) => {
          const x = 140 + i * 10 - (count - 1) * 5;
          return <Line key={i} x1={x - 6} y1={60} x2={x + 6} y2={40} stroke={C.red} strokeWidth={2} />;
        })}
        <SvgText x={150} y={30} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">斜線{count}本＝電線{count}本</SvgText>
        <SvgText x={150} y={78} fontSize={8} fill={C.dark} textAnchor="middle">配線を表す線に付した斜線の本数＝電線の条数</SvgText>
        <SvgText x={150} y={94} fontSize={7.5} fill={C.gray} textAnchor="middle">送り配線の往復・共通線・ベル線等を数え上げて記入する</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 17. BeamPathDiagram — 光電式分離型の光軸と障害物
 * -------------------------------------------------------------------- */
export function BeamPathDiagram({ blocked = false, title, note }: { blocked?: boolean; title?: string; note?: string }) {
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={16} y={16} width={268} height={10} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.2} />
        <SvgText x={20} y={12} fontSize={7} fill={C.gray}>天井（高さの80%以上に光軸）</SvgText>
        <Rect x={16} y={48} width={36} height={28} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
        <SvgText x={34} y={66} fontSize={6.5} fill={C.blue} textAnchor="middle" fontWeight="bold">送光部</SvgText>
        <Rect x={248} y={48} width={36} height={28} fill="#F1F8F2" stroke={C.green} strokeWidth={2} rx={4} />
        <SvgText x={266} y={66} fontSize={6.5} fill={C.green} textAnchor="middle" fontWeight="bold">受光部</SvgText>
        <Line x1={52} y1={62} x2={248} y2={62} stroke={blocked ? C.light : C.orange} strokeWidth={2.4} strokeDasharray="5 3" />
        {blocked && (
          <G>
            <Rect x={132} y={40} width={36} height={56} fill="#CFD8DC" stroke={C.gray} strokeWidth={1.8} />
            <SvgText x={150} y={104} fontSize={7} fill={C.gray} textAnchor="middle" fontWeight="bold">構造物（光軸を遮る）</SvgText>
          </G>
        )}
        <SvgText x={150} y={130} fontSize={9} fill={blocked ? C.red : C.green} textAnchor="middle" fontWeight="bold">
          {blocked ? '光軸が常時遮られる→誤作動・機能障害のおそれ、設置位置を選定し直す' : '光軸上に障害物がなく正常に監視できる'}
        </SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 18. ExtinguisherCutaway — 消火器の内部構造（蓄圧式／加圧式／二酸化炭素）
 * -------------------------------------------------------------------- */
export type ExtinguisherKind = 'stored' | 'gas' | 'co2';
export function ExtinguisherCutaway({ kind, title, note }: { kind: ExtinguisherKind; title?: string; note?: string }) {
  const H = 182;
  return (
    <Wrap ratio={240 / H} title={title}>
      <Svg viewBox={`0 0 240 ${H}`} width="100%" height="100%">
        <Path d="M 86 50 Q 86 24 120 24 Q 154 24 154 50 L 154 148 Q 154 160 120 160 Q 86 160 86 148 Z"
          fill={kind === 'co2' ? '#F1F8F2' : '#FDECEA'} stroke={kind === 'co2' ? C.green : C.red} strokeWidth={2.2} />
        {kind === 'co2' && (
          <Rect x={86} y={86} width={68} height={40} fill={C.green} opacity={0.7} />
        )}
        <Rect x={108} y={10} width={24} height={16} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
        {kind === 'stored' && (
          <G>
            <Circle cx={120} cy={44} r={12} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.8} />
            <Path d="M 112 48 A 9 9 0 0 1 128 48" stroke={C.green} strokeWidth={2} fill="none" />
            <SvgText x={120} y={47} fontSize={5.6} fill={C.purple} textAnchor="middle">圧力計</SvgText>
            <SvgText x={120} y={100} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">蓄圧式</SvgText>
            <SvgText x={120} y={116} fontSize={6.5} fill={C.dark} textAnchor="middle">容器内は常時</SvgText>
            <SvgText x={120} y={128} fontSize={6.5} fill={C.dark} textAnchor="middle">圧縮ガスで加圧</SvgText>
            <SvgText x={120} y={144} fontSize={6.3} fill={C.gray} textAnchor="middle">指示圧力計で点検</SvgText>
          </G>
        )}
        {kind === 'gas' && (
          <G>
            <Rect x={108} y={54} width={24} height={40} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={3} />
            <SvgText x={120} y={70} fontSize={5.6} fill={C.blue} textAnchor="middle">加圧用</SvgText>
            <SvgText x={120} y={80} fontSize={5.6} fill={C.blue} textAnchor="middle">ガス容器</SvgText>
            <Line x1={120} y1={54} x2={120} y2={44} stroke={C.orange} strokeWidth={3} />
            <SvgText x={148} y={44} fontSize={5.6} fill={C.orange}>カッター</SvgText>
            <SvgText x={120} y={116} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">加圧式（ガス加圧式）</SvgText>
            <SvgText x={120} y={132} fontSize={6.5} fill={C.dark} textAnchor="middle">レバーでガス容器を開封</SvgText>
            <SvgText x={120} y={144} fontSize={6.3} fill={C.gray} textAnchor="middle">常時は無加圧・圧力計なし</SvgText>
          </G>
        )}
        {kind === 'co2' && (
          <G>
            <Path d="M 100 36 L 140 36 L 150 60 L 90 60 Z" fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
            <SvgText x={120} y={74} fontSize={6} fill={C.dark} textAnchor="middle" fontWeight="bold">ホーン（放出口）</SvgText>
            <SvgText x={120} y={118} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">二酸化炭素消火器</SvgText>
            <SvgText x={120} y={134} fontSize={6.5} fill={C.dark} textAnchor="middle">表面積の1/2以上を緑色塗装</SvgText>
            <SvgText x={120} y={146} fontSize={6.3} fill={C.gray} textAnchor="middle">高圧ガス容器のため指示圧力計なし</SvgText>
          </G>
        )}
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 19. FireClassLabels — 消火器の適応火災絵表示（A白・B黄・C青）
 * -------------------------------------------------------------------- */
export function FireClassLabels({ title, note }: { title?: string; note?: string }) {
  const H = 140;
  const circ = (x: number, bg: string, fg: string, label: string, sub: string) => (
    <G>
      <Circle cx={x} cy={46} r={32} fill={bg} stroke={C.dark} strokeWidth={1.8} />
      <Path d="M 0 0" />
      {sub === 'A' && (
        <Path d={`M ${x - 10} ${62} Q ${x - 14} ${40} ${x} ${26} Q ${x + 14} ${40} ${x + 10} ${62} Q ${x} ${70} ${x - 10} ${62}`} fill={fg} />
      )}
      {sub === 'B' && (
        <Path d={`M ${x - 16} ${50} Q ${x} ${30} ${x + 16} ${50} Q ${x} ${70} ${x - 16} ${50}`} fill={fg} />
      )}
      {sub === 'C' && (
        <Polygon points={`${x - 4},${22} ${x + 8},${22} ${x - 2},${46} ${x + 10},${46} ${x - 10},${72} ${x - 4},${48} ${x - 14},${48}`} fill={fg} />
      )}
      <SvgText x={x} y={96} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">{label}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {circ(60, '#FFFFFF', '#424242', '普通火災(A)・白地', 'A')}
        {circ(150, '#FFF59D', '#E65100', '油火災(B)・黄地', 'B')}
        {circ(240, '#90CAF9', '#1A237E', '電気火災(C)・青地', 'C')}
        <SvgText x={150} y={118} fontSize={7.5} fill={C.gray} textAnchor="middle">白＝炎と燃えさし／黄＝油皿の炎／青＝稲妻</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 20. CurrentTransformerDiagram — 漏電火災警報器の変流器
 * -------------------------------------------------------------------- */
export function CurrentTransformerDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={20} y1={50} x2={280} y2={50} stroke={C.gray} strokeWidth={5} />
        <SvgText x={30} y={38} fontSize={7} fill={C.gray}>電路（引込線付近）</SvgText>
        <Circle cx={150} cy={50} r={34} fill="none" stroke={C.blue} strokeWidth={8} />
        <SvgText x={150} y={14} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">変流器（環状鉄心にコイル）</SvgText>
        <Line x1={150} y1={84} x2={150} y2={116} stroke={C.red} strokeWidth={2} />
        <Rect x={118} y={116} width={64} height={24} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={150} y={132} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">受信機</SvgText>
        <SvgText x={44} y={108} fontSize={7.5} fill={C.dark} textAnchor="middle">往き電流</SvgText>
        <SvgText x={256} y={108} fontSize={7.5} fill={C.dark} textAnchor="middle">戻り電流</SvgText>
        <SvgText x={150} y={146} fontSize={7} fill={C.gray} textAnchor="middle">正常時は差ゼロ、漏電時は差（漏えい電流）を検出し受信機へ送る</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 21. EmergencyOutletDiagram — 非常コンセント設備
 * -------------------------------------------------------------------- */
export function EmergencyOutletDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 150;
  return (
    <Wrap ratio={240 / H} title={title}>
      <Svg viewBox="0 0 240 150" width="100%" height="100%">
        <Rect x={0} y={0} width={240} height={14} fill="#ECEFF1" />
        <SvgText x={6} y={11} fontSize={7} fill={C.gray}>廊下の壁面</SvgText>
        <Rect x={84} y={24} width={72} height={82} fill="#FDECEA" stroke={C.red} strokeWidth={2.4} rx={6} />
        <SvgText x={120} y={40} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">非常コンセント</SvgText>
        <Circle cx={108} cy={66} r={6} fill="none" stroke={C.dark} strokeWidth={2} />
        <Circle cx={132} cy={66} r={6} fill="none" stroke={C.dark} strokeWidth={2} />
        <SvgText x={120} y={94} fontSize={6.5} fill={C.dark} textAnchor="middle">単相100V・15A以上</SvgText>
        <SvgText x={120} y={126} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">11階以上の階・地下街1000m²以上に設置</SvgText>
        <SvgText x={120} y={140} fontSize={7} fill={C.gray} textAnchor="middle">消防隊の照明・排煙機等の電源。水平距離50m以下</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 22. OutdoorHydrantBoxDiagram — 屋外消火栓とホース格納箱
 * -------------------------------------------------------------------- */
export function OutdoorHydrantBoxDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 140;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 140" width="100%" height="100%">
        <Line x1={10} y1={110} x2={290} y2={110} stroke={C.dark} strokeWidth={2} />
        <Rect x={44} y={56} width={22} height={54} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={55} y={50} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">屋外消火栓</SvgText>
        <Arrow x1={66} y1={92} x2={176} y2={92} color={C.orange} w={1.6} />
        <SvgText x={120} y={84} fontSize={7.5} fill={C.orange} fontWeight="bold">歩行距離5m以内</SvgText>
        <Rect x={176} y={62} width={56} height={48} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={204} y={82} fontSize={6.5} fill={C.orange} textAnchor="middle" fontWeight="bold">ホース</SvgText>
        <SvgText x={204} y={94} fontSize={6.5} fill={C.orange} textAnchor="middle" fontWeight="bold">格納箱</SvgText>
        <SvgText x={150} y={128} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">消火栓本体から歩行距離5m以内にホース・筒先を格納</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 23. PackagedExtinguishingDiagram — パッケージ型消火設備
 * -------------------------------------------------------------------- */
export function PackagedExtinguishingDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 156;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox="0 0 280 156" width="100%" height="100%">
        <Rect x={60} y={14} width={160} height={110} fill="#FAFCFE" stroke={C.dark} strokeWidth={2.2} rx={8} />
        <SvgText x={140} y={30} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">格納箱（1ユニット）</SvgText>
        <Rect x={76} y={40} width={34} height={70} fill="#F3E9FA" stroke={C.purple} strokeWidth={1.8} rx={4} />
        <SvgText x={93} y={78} fontSize={6.3} fill={C.purple} textAnchor="middle" fontWeight="bold">薬剤{'\n'}貯蔵{'\n'}容器</SvgText>
        <Path d="M 120 60 Q 150 40 180 60 Q 160 90 180 110" stroke={C.orange} strokeWidth={6} fill="none" />
        <SvgText x={150} y={120} fontSize={6.3} fill={C.orange} textAnchor="middle" fontWeight="bold">ホース＋ノズル</SvgText>
        <SvgText x={140} y={142} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">配管・水源不要で屋内消火栓設備に代わる（規模に上限）</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 24. SystemSymbolsDiagram — 系統図の主な図記号（受信機・発信機・感知器・ベル）
 * -------------------------------------------------------------------- */
export function SystemSymbolsDiagram({ highlight, title, note }: { highlight?: ('smoke' | 'heat' | 'receiver' | 'sender' | 'bell')[]; title?: string; note?: string }) {
  const H = 150;
  const hi = (k: string) => !highlight || highlight.includes(k as any);
  const items: { key: string; x: number; render: () => React.ReactNode; label: string }[] = [
    { key: 'heat', x: 20, label: '差動式スポット型', render: () => <Circle cx={0} cy={0} r={14} fill="#FFFFFF" stroke={hi('heat') ? C.blue : C.light} strokeWidth={2} /> },
    { key: 'smoke', x: 76, label: '煙感知器', render: () => (
      <G>
        <Circle cx={0} cy={0} r={14} fill="#FFFFFF" stroke={hi('smoke') ? C.purple : C.light} strokeWidth={2} />
        <SvgText x={0} y={4} fontSize={10} fill={hi('smoke') ? C.purple : C.light} textAnchor="middle" fontWeight="bold">S</SvgText>
      </G>
    ) },
    { key: 'receiver', x: 132, label: '受信機', render: () => (
      <G>
        <Circle cx={0} cy={0} r={14} fill="none" stroke={hi('receiver') ? C.red : C.light} strokeWidth={2} />
        <Circle cx={0} cy={0} r={9} fill="none" stroke={hi('receiver') ? C.red : C.light} strokeWidth={2} />
      </G>
    ) },
    { key: 'sender', x: 188, label: '発信機', render: () => (
      <G>
        <Circle cx={0} cy={0} r={14} fill="#FFFFFF" stroke={hi('sender') ? C.green : C.light} strokeWidth={2} />
        <SvgText x={0} y={4} fontSize={10} fill={hi('sender') ? C.green : C.light} textAnchor="middle" fontWeight="bold">P</SvgText>
      </G>
    ) },
    { key: 'bell', x: 244, label: '地区音響装置', render: () => (
      <G>
        <Circle cx={0} cy={0} r={14} fill="#FFFFFF" stroke={hi('bell') ? C.orange : C.light} strokeWidth={2} />
        <SvgText x={0} y={4} fontSize={10} fill={hi('bell') ? C.orange : C.light} textAnchor="middle" fontWeight="bold">B</SvgText>
      </G>
    ) },
  ];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {items.map(it => (
          <G key={it.key} transform={`translate(${it.x + 10}, 34)`}>
            {it.render()}
            <SvgText x={0} y={34} fontSize={6.6} fill={C.dark} textAnchor="middle">{it.label}</SvgText>
          </G>
        ))}
        <Rect x={16} y={88} width={268} height={52} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={26} y={104} fontSize={7.4} fill={C.dark}>★ 文字なしの円＝差動式スポット型　／　円の中にS＝煙感知器</SvgText>
        <SvgText x={26} y={118} fontSize={7.4} fill={C.dark}>★ 二重丸＝受信機　／　円の中にP＝発信機　／　円の中にB＝地区音響装置(ベル)</SvgText>
        <SvgText x={26} y={132} fontSize={7} fill={C.gray}>斜線の本数で配線の条数、記号脇の数字等で警戒区域番号を表す</SvgText>
        <NoteText note={note} H={H} y={H - 4} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 25. LinearCoverageCalcDiagram — 距離÷公称監視距離＝必要台数
 * -------------------------------------------------------------------- */
export function LinearCoverageCalcDiagram({
  total, perUnit, count, unitLabel = '公称監視距離', title, note,
}: { total: number; perUnit: number; count: number; unitLabel?: string; title?: string; note?: string }) {
  const H = 130;
  const segW = 260 / count;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={20} y1={40} x2={280} y2={40} stroke={C.dark} strokeWidth={4} />
        {Array.from({ length: count }, (_, i) => (
          <G key={i}>
            <Rect x={20 + i * segW} y={30} width={14} height={20} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} rx={3} />
            <Rect x={20 + (i + 1) * segW - 14} y={30} width={14} height={20} fill="#F1F8F2" stroke={C.green} strokeWidth={1.6} rx={3} />
            <SvgText x={20 + i * segW + segW / 2} y={24} fontSize={7} fill={C.dark} textAnchor="middle">{perUnit}m</SvgText>
          </G>
        ))}
        <SvgText x={150} y={62} fontSize={8} fill={C.dark} textAnchor="middle">監視すべき距離 {total}m（通路・倉庫等）</SvgText>
        <Rect x={16} y={76} width={268} height={42} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={150} y={94} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {total}m ÷ {perUnit}m（{unitLabel}）＝ {count}
        </SvgText>
        <SvgText x={150} y={110} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">必要台数 {count}台</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 26. EvacSignCompare — 避難口誘導灯／通路誘導灯の比較
 * -------------------------------------------------------------------- */
export function EvacSignCompare({ title, note }: { title?: string; note?: string }) {
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={10} y={16} width={130} height={82} fill="#2E7D32" stroke={C.dark} strokeWidth={1.8} rx={6} />
        <Circle cx={75} cy={46} r={10} fill="#FFFFFF" />
        <Polygon points="60,70 90,70 75,88" fill="#FFFFFF" />
        <SvgText x={75} y={112} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">避難口誘導灯</SvgText>
        <SvgText x={75} y={126} fontSize={6.8} fill={C.dark} textAnchor="middle">緑地に白の図記号・出入口上部</SvgText>

        <Rect x={160} y={16} width={130} height={82} fill="#FFFFFF" stroke={C.green} strokeWidth={1.8} rx={6} />
        <Polygon points="195,56 225,56 210,36" fill="#2E7D32" />
        <Rect x={206} y={56} width={8} height={30} fill="#2E7D32" />
        <SvgText x={225} y={112} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">通路誘導灯</SvgText>
        <SvgText x={225} y={126} fontSize={6.8} fill={C.dark} textAnchor="middle">白地に緑の矢印・廊下の壁面や天井</SvgText>
        <NoteText note={note ?? '⚠ 地色が緑か白かで避難口用と通路用を見分ける'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 27. SprinklerCoverageCompare — 標準型・小区画型ヘッドの散水範囲比較
 * -------------------------------------------------------------------- */
export function SprinklerCoverageCompare({ title, note }: { title?: string; note?: string }) {
  const H = 160;
  const panel = (x: number, label: string, col: string, r: number, spec: string[]) => (
    <G>
      <Rect x={x} y={14} width={130} height={132} fill="#FAFCFE" stroke={col} strokeWidth={1.8} rx={6} />
      <SvgText x={x + 65} y={30} fontSize={8.6} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      <Circle cx={x + 65} cy={60} r={2.6} fill={col} />
      <Circle cx={x + 65} cy={60} r={r} fill={col} opacity={0.14} stroke={col} strokeWidth={1.2} strokeDasharray="3 2" />
      {spec.map((sp, i) => (
        <SvgText key={i} x={x + 65} y={110 + i * 13} fontSize={6.8} fill={C.dark} textAnchor="middle">{sp}</SvgText>
      ))}
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(6, '標準型ヘッド', C.blue, 30, ['水平距離2.1〜2.3m以下', '放水量80L/min以上'])}
        {panel(164, '小区画型ヘッド', C.orange, 22, ['水平距離2.6m以下・防護13m²以下', '放水量50L/min以上', 'ホテル客室・病室等に適する'])}
        <NoteText note={note ?? '⚠ 小区画型は少ない水量で小さく区画された居室を有効に消火する'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 28. FoamHeadDiagram — フォームヘッド（泡消火設備）
 * -------------------------------------------------------------------- */
export function FoamHeadDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 150;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox="0 0 280 150" width="100%" height="100%">
        <Rect x={0} y={0} width={280} height={12} fill="#ECEFF1" />
        <SvgText x={6} y={9} fontSize={7} fill={C.gray}>格納庫・駐車場の天井</SvgText>
        <Circle cx={140} cy={28} r={10} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
        <SvgText x={140} y={48} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">フォームヘッド</SvgText>
        <Path d="M 110 38 L 170 38 L 190 110 L 90 110 Z" fill="#B3E5FC" opacity={0.55} stroke={C.blue} strokeWidth={1.4} />
        <SvgText x={140} y={128} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">泡を放出（表面積9m²に1個以上）</SvgText>
        <SvgText x={140} y={142} fontSize={7} fill={C.gray} textAnchor="middle">一斉開放弁の作動と連動して一斉に放出</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 29. FlowSwitchCutaway — 流水検知装置（湿式）の内部構成
 * -------------------------------------------------------------------- */
export function FlowSwitchCutaway({ title, note }: { title?: string; note?: string }) {
  const H = 160;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Line x1={10} y1={50} x2={110} y2={50} stroke={C.gray} strokeWidth={5} />
        <SvgText x={14} y={40} fontSize={6.8} fill={C.gray}>一次側（常時充水）</SvgText>
        <Circle cx={140} cy={50} r={30} fill="#FAFCFE" stroke={C.blue} strokeWidth={2.4} />
        <Line x1={118} y1={50} x2={162} y2={50} stroke={C.dark} strokeWidth={2} />
        <Polygon points="126,42 126,58 138,50" fill={C.blue} />
        <SvgText x={140} y={10} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">流水検知装置（弁体）</SvgText>
        <Line x1={170} y1={50} x2={270} y2={50} stroke={C.green} strokeWidth={5} />
        <SvgText x={236} y={40} fontSize={6.8} fill={C.green}>二次側（ヘッド側）</SvgText>
        <Line x1={140} y1={78} x2={140} y2={102} stroke={C.red} strokeWidth={2} />
        <Rect x={108} y={102} width={64} height={22} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={140} y={116} fontSize={6.8} fill={C.red} textAnchor="middle" fontWeight="bold">圧力スイッチ</SvgText>
        <Circle cx={200} cy={90} r={14} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
        <SvgText x={200} y={93} fontSize={5.6} fill={C.orange} textAnchor="middle" fontWeight="bold">遅延装置</SvgText>
        <SvgText x={150} y={142} fontSize={7.6} fill={C.dark} textAnchor="middle" fontWeight="bold">リターディングチャンバ＝水撃等による誤作動を防止</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 30. LeakyCoaxCableDiagram — 無線通信補助設備の漏えい同軸ケーブル
 * -------------------------------------------------------------------- */
export function LeakyCoaxCableDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 140;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 140" width="100%" height="100%">
        <Rect x={0} y={0} width={300} height={12} fill="#ECEFF1" />
        <SvgText x={6} y={9} fontSize={7} fill={C.gray}>地下街の天井裏</SvgText>
        <Line x1={20} y1={50} x2={260} y2={50} stroke={C.gray} strokeWidth={8} />
        {Array.from({ length: 16 }, (_, i) => (
          <Line key={i} x1={28 + i * 14} y1={46} x2={28 + i * 14} y2={54} stroke="#FFFFFF" strokeWidth={2} />
        ))}
        <SvgText x={140} y={32} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">漏えい同軸ケーブル（外周に多数のスリット）</SvgText>
        {[70, 110, 150, 190].map(x => (
          <Path key={x} d={`M ${x} 50 Q ${x + 10} 64 ${x} 78`} stroke={C.orange} strokeWidth={1.2} fill="none" />
        ))}
        <Rect x={262} y={40} width={26} height={20} fill="#FFFFFF" stroke={C.red} strokeWidth={2} rx={3} />
        <SvgText x={275} y={76} fontSize={6.3} fill={C.red} textAnchor="middle" fontWeight="bold">接続端子</SvgText>
        <SvgText x={150} y={108} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">スリットから電波を漏らし、消防隊が無線機を接続して交信する</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 31. SmokeExhaustDiagram — 排煙設備の排煙口と手動開放装置
 * -------------------------------------------------------------------- */
export function SmokeExhaustDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 170;
  return (
    <Wrap ratio={240 / H} title={title}>
      <Svg viewBox={`0 0 240 ${H}`} width="100%" height="100%">
        <Rect x={0} y={0} width={240} height={16} fill="#ECEFF1" stroke={C.dark} strokeWidth={1} />
        <SvgText x={6} y={12} fontSize={7} fill={C.gray}>天井</SvgText>
        <Rect x={90} y={16} width={60} height={16} fill="#FDECEA" stroke={C.red} strokeWidth={2} />
        <SvgText x={120} y={28} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">排煙口</SvgText>
        <Path d="M 120 32 L 100 60 L 140 60 Z" fill={C.gray} opacity={0.5} />
        <SvgText x={120} y={78} fontSize={6.3} fill={C.gray} textAnchor="middle">煙を屋外へ排出</SvgText>
        <Rect x={0} y={16} width={16} height={140} fill="#F5F5F5" stroke={C.dark} strokeWidth={1} />
        <Rect x={4} y={92} width={8} height={30} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} />
        <SvgText x={24} y={100} fontSize={6.3} fill={C.orange} fontWeight="bold">手動開放装置</SvgText>
        <SvgText x={24} y={112} fontSize={6} fill={C.orange}>床上0.8〜1.5m</SvgText>
        <Line x1={0} y1={156} x2={240} y2={156} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={6} y={168} fontSize={7} fill={C.gray}>床面</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 32. TotalHeadCalcDiagram — 加圧送水装置の全揚程の内訳
 * -------------------------------------------------------------------- */
export function TotalHeadCalcDiagram({ type = '1号', title, note }: { type?: '1号' | '2号'; title?: string; note?: string }) {
  const add = type === '1号' ? 17 : 25;
  const H = 158;
  const segs = [
    { label: 'h1 落差', v: 20, color: C.blue },
    { label: 'h2 配管摩擦損失', v: 16, color: C.green },
    { label: 'h3 ホース摩擦損失', v: 12, color: C.purple },
    { label: `放水圧力換算（${add}m）`, v: add, color: C.red },
  ];
  const total = segs.reduce((a, s) => a + s.v, 0);
  const x0 = 16, x1 = 284;
  const scale = (x1 - x0) / total;
  let acc = 0;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {segs.map((sg, i) => {
          const x = x0 + acc * scale;
          const w = sg.v * scale;
          acc += sg.v;
          return (
            <G key={i}>
              <Rect x={x} y={30} width={w} height={26} fill={sg.color} opacity={0.82} />
              <SvgText x={x + w / 2} y={70 + (i % 2) * 14} fontSize={6.3} fill={sg.color} textAnchor="middle" fontWeight="bold">{sg.label}</SvgText>
            </G>
          );
        })}
        <Rect x={x0} y={30} width={x1 - x0} height={26} fill="none" stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={150} y={16} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">全揚程 H ＝ h1＋h2＋h3＋{add}m（{type}消火栓）</SvgText>
        <Rect x={16} y={108} width={268} height={36} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={150} y={124} fontSize={8} fill={C.dark} textAnchor="middle">1号消火栓は0.17MPa相当の17m、2号消火栓は0.25MPa相当の25mを加える</SvgText>
        <SvgText x={150} y={138} fontSize={7.6} fill={C.red} textAnchor="middle" fontWeight="bold">落差・配管摩擦損失・ホース摩擦損失をすべて合計する</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 33. SquareSpacingDiagram — ヘッドの正方形配置と水平距離・一辺の関係
 * -------------------------------------------------------------------- */
export function SquareSpacingDiagram({ R = 2.3, title, note }: { R?: number; title?: string; note?: string }) {
  const side = (R * Math.SQRT2).toFixed(2);
  const H = 180;
  const x0 = 70, y0 = 20, L = 140;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        <Rect x={x0} y={y0} width={L} height={L} fill="#F7FAFD" stroke={C.blue} strokeWidth={2} />
        {[[x0, y0], [x0 + L, y0], [x0, y0 + L], [x0 + L, y0 + L]].map((p, i) => (
          <Circle key={i} cx={p[0]} cy={p[1]} r={4} fill={C.blue} />
        ))}
        <Circle cx={x0 + L / 2} cy={y0 + L / 2} r={4} fill={C.red} />
        <Line x1={x0} y1={y0} x2={x0 + L / 2} y2={y0 + L / 2} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={x0 + L / 4 + 6} y={y0 + L / 4 - 2} fontSize={7.5} fill={C.red} fontWeight="bold">水平距離R＝{R}m</SvgText>
        <SvgText x={x0 + L / 2} y={y0 - 8} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">一辺 L＝{side}m</SvgText>
        <Rect x={16} y={y0 + L + 14} width={248} height={36} fill="#F7FAFD" stroke={C.light} strokeWidth={1} rx={5} />
        <SvgText x={140} y={y0 + L + 30} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">L ＝ R × √2 ＝ {R} × 1.41 ≒ {side}m</SvgText>
        <SvgText x={140} y={y0 + L + 44} fontSize={7.5} fill={C.gray} textAnchor="middle">最遠点（正方形の中心）までの距離が水平距離Rになる</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 34. PortablePumpDiagram — 動力消防ポンプ（可搬式）の構成
 * -------------------------------------------------------------------- */
export function PortablePumpDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 160;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Line x1={10} y1={90} x2={60} y2={90} stroke={C.gray} strokeWidth={5} />
        <Polygon points="10,84 10,96 2,90" fill={C.gray} />
        <SvgText x={34} y={80} fontSize={6.5} fill={C.gray} textAnchor="middle">吸水管</SvgText>
        <Rect x={16} y={100} width={30} height={12} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.6} rx={2} />
        <SvgText x={31} y={122} fontSize={6} fill={C.purple} textAnchor="middle">ストレーナ</SvgText>
        <Circle cx={100} cy={90} r={30} fill="#FAFCFE" stroke={C.dark} strokeWidth={2.4} />
        <SvgText x={100} y={86} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">P</SvgText>
        <SvgText x={100} y={98} fontSize={6} fill={C.dark} textAnchor="middle">動力ポンプ</SvgText>
        <Circle cx={88} cy={56} r={9} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={88} y={59} fontSize={5} fill={C.blue} textAnchor="middle">連成計</SvgText>
        <Circle cx={112} cy={56} r={9} fill="#FFFFFF" stroke={C.red} strokeWidth={1.6} />
        <SvgText x={112} y={59} fontSize={5} fill={C.red} textAnchor="middle">圧力計</SvgText>
        <Rect x={64} y={118} width={34} height={14} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={3} />
        <SvgText x={81} y={128} fontSize={5.6} fill={C.orange} textAnchor="middle">真空ポンプ</SvgText>
        <SvgText x={81} y={140} fontSize={5.6} fill={C.orange} textAnchor="middle">(呼水装置)</SvgText>
        <Line x1={130} y1={90} x2={260} y2={90} stroke={C.green} strokeWidth={5} />
        <Polygon points="260,82 260,98 272,90" fill={C.green} />
        <SvgText x={196} y={80} fontSize={6.5} fill={C.green} textAnchor="middle">放水口（ホースへ）</SvgText>
        <SvgText x={150} y={152} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">可搬式・車載式があり、自主表示対象機械器具等</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12, fontWeight: '700', color: '#1A2A44', marginBottom: 6 },
});
