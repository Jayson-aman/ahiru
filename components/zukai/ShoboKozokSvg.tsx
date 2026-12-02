import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 消防設備士 甲種「構造・機能（機械）」専用の汎用SVG図解プリミティブ。
 * 既存の GasSvg.tsx / ZukaiSvg.tsx / KenchikuBousaiSvg.tsx / KenchikuKyuhaisuiSvg.tsx の
 * 汎用コンポーネント（SpecTable, ComparePanel, ThreeWayCompare, FlowSteps,
 * SpecBarChart, QuadCompareGrid, SprinklerWetDryDiagram, DelugeSystemDiagram,
 * RackWarehouseSP, WaterHammerMechanism, PipeSupportSpan 等）では表現しづらい、
 * 屋内外消火栓・ポンプ室・スプリンクラーヘッド・ガス系/粉末系消火設備・避難器具に
 * 特有の構造図・機構図をここに追加する。
 * diagramRegistry.tsx の直接編集は行わない（shoboKozokDiagrams.tsx から読み込む）。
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

function NoteText({ note, H }: { note?: string; H: number }) {
  if (!note) return null;
  return (
    <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
      {note}
    </SvgText>
  );
}

/* ----------------------------------------------------------------------
 * 1. PumpSystemSchematic — 加圧送水装置（ポンプ室）の全体構成図
 *    水源〜フート弁〜呼水装置〜ポンプ〜逆止弁〜性能試験配管／逃し配管〜
 *    起動用圧力タンクまでを一枚に収め、highlight で注目部位を強調する。
 * -------------------------------------------------------------------- */
export type PumpPart =
  | 'water_source' | 'foot_valve' | 'suction' | 'compound_gauge' | 'priming_tank'
  | 'pump' | 'discharge' | 'pressure_gauge' | 'check_valve' | 'test_pipe'
  | 'relief_pipe' | 'pressure_tank' | 'to_hydrant';

export function PumpSystemSchematic({
  highlight = [],
  title,
  note,
}: { highlight?: PumpPart[]; title?: string; note?: string }) {
  const H = 236;
  const hi = (key: PumpPart, activeColor = C.red) => (highlight.includes(key) ? activeColor : C.light);
  const dim = (key: PumpPart) => (highlight.length === 0 || highlight.includes(key) ? 1 : 0.4);
  return (
    <Wrap ratio={320 / H} title={title}>
      <Svg viewBox={`0 0 320 ${H}`} width="100%" height="100%">
        {/* 水源（受水槽） */}
        <G opacity={dim('water_source')}>
          <Rect x={8} y={140} width={64} height={52} fill="#E3F2FD" stroke={hi('water_source', C.blue)} strokeWidth={2} rx={4} />
          <SvgText x={40} y={170} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">水源</SvgText>
          <SvgText x={40} y={182} fontSize={7.5} fill={C.gray} textAnchor="middle">（受水槽）</SvgText>
        </G>
        {/* 吸水管・フート弁 */}
        <Line x1={46} y1={140} x2={46} y2={100} stroke={C.gray} strokeWidth={3} />
        <Polygon points="40,138 52,138 46,124" fill={hi('foot_valve')} opacity={dim('foot_valve')} />
        <SvgText x={56} y={140} fontSize={7} fill={hi('foot_valve', C.red)} opacity={dim('foot_valve')}>フート弁(逆止+ろ過)</SvgText>
        <Line x1={46} y1={100} x2={100} y2={100} stroke={hi('suction', C.gray)} strokeWidth={3} opacity={dim('suction')} />
        <SvgText x={50} y={92} fontSize={7} fill={hi('suction', C.gray)} opacity={dim('suction')}>吸込管</SvgText>
        <G opacity={dim('compound_gauge')}>
          <Circle cx={82} cy={88} r={8} fill="#FFFFFF" stroke={hi('compound_gauge', C.purple)} strokeWidth={1.8} />
          <SvgText x={82} y={91} fontSize={6} fill={hi('compound_gauge', C.purple)} textAnchor="middle">連成計</SvgText>
        </G>
        {/* 呼水装置（呼水槽） */}
        <G opacity={dim('priming_tank')}>
          <Rect x={96} y={34} width={44} height={30} fill="#FFF8E1" stroke={hi('priming_tank', C.orange)} strokeWidth={2} rx={3} />
          <SvgText x={118} y={48} fontSize={7} fill={hi('priming_tank', C.orange)} textAnchor="middle" fontWeight="bold">呼水槽</SvgText>
          <SvgText x={118} y={58} fontSize={6} fill={C.gray} textAnchor="middle">100L以上</SvgText>
          <Line x1={118} y1={64} x2={118} y2={82} stroke={hi('priming_tank', C.orange)} strokeWidth={2} />
        </G>
        {/* ポンプ */}
        <Circle cx={118} cy={100} r={20} fill="#FFFFFF" stroke={hi('pump', C.dark)} strokeWidth={2.6} opacity={dim('pump')} />
        <SvgText x={118} y={105} fontSize={13} fill={hi('pump', C.dark)} textAnchor="middle" fontWeight="bold" opacity={dim('pump')}>P</SvgText>
        {/* 吐出配管 */}
        <Line x1={138} y1={100} x2={300} y2={100} stroke={hi('discharge', C.gray)} strokeWidth={3} opacity={dim('discharge')} />
        <G opacity={dim('pressure_gauge')}>
          <Circle cx={150} cy={82} r={8} fill="#FFFFFF" stroke={hi('pressure_gauge', C.purple)} strokeWidth={1.8} />
          <SvgText x={150} y={85} fontSize={6} fill={hi('pressure_gauge', C.purple)} textAnchor="middle">圧力計</SvgText>
        </G>
        {/* 逆止弁 */}
        <G opacity={dim('check_valve')}>
          <Polygon points="190,92 206,100 190,108" fill="none" stroke={hi('check_valve', C.red)} strokeWidth={2} />
          <Line x1={206} y1={92} x2={206} y2={108} stroke={hi('check_valve', C.red)} strokeWidth={2} />
          <SvgText x={198} y={120} fontSize={6.5} fill={hi('check_valve', C.red)} textAnchor="middle">逆止弁</SvgText>
        </G>
        {/* 性能試験配管（逆止弁一次側から分岐→水源へ還流） */}
        <G opacity={dim('test_pipe')}>
          <Line x1={170} y1={100} x2={170} y2={200} stroke={hi('test_pipe', C.green)} strokeWidth={2} strokeDasharray="5 3" />
          <Line x1={170} y1={200} x2={72} y2={200} stroke={hi('test_pipe', C.green)} strokeWidth={2} strokeDasharray="5 3" />
          <Rect x={158} y={150} width={28} height={14} fill="#F1F8F2" stroke={hi('test_pipe', C.green)} strokeWidth={1.4} rx={2} />
          <SvgText x={172} y={160} fontSize={6} fill={hi('test_pipe', C.green)} textAnchor="middle">流量計</SvgText>
          <SvgText x={224} y={198} fontSize={7} fill={hi('test_pipe', C.green)} textAnchor="middle">性能試験配管（水源へ還流）</SvgText>
        </G>
        {/* 逃し配管（一次側から分岐→オリフィス→水源） */}
        <G opacity={dim('relief_pipe')}>
          <Line x1={150} y1={100} x2={150} y2={214} stroke={hi('relief_pipe', C.orange)} strokeWidth={2} strokeDasharray="2 2" />
          <Line x1={150} y1={214} x2={74} y2={214} stroke={hi('relief_pipe', C.orange)} strokeWidth={2} strokeDasharray="2 2" />
          <Circle cx={150} cy={160} r={4} fill={hi('relief_pipe', C.orange)} />
          <SvgText x={224} y={224} fontSize={7} fill={hi('relief_pipe', C.orange)} textAnchor="middle">逃し配管（オリフィスで絞り締切運転の過熱防止）</SvgText>
        </G>
        {/* 起動用圧力タンク */}
        <G opacity={dim('pressure_tank')}>
          <Line x1={230} y1={100} x2={230} y2={60} stroke={hi('pressure_tank', C.red)} strokeWidth={2} />
          <Rect x={210} y={30} width={40} height={30} fill="#FDECEA" stroke={hi('pressure_tank', C.red)} strokeWidth={2} rx={3} />
          <SvgText x={230} y={44} fontSize={6.5} fill={hi('pressure_tank', C.red)} textAnchor="middle" fontWeight="bold">起動用圧力</SvgText>
          <SvgText x={230} y={53} fontSize={6.5} fill={hi('pressure_tank', C.red)} textAnchor="middle" fontWeight="bold">タンク(100L↑)</SvgText>
        </G>
        {/* 送水先 */}
        <G opacity={dim('to_hydrant')}>
          <Rect x={262} y={84} width={42} height={30} fill="#E3F2FD" stroke={hi('to_hydrant', C.blue)} strokeWidth={1.8} rx={3} />
          <SvgText x={283} y={98} fontSize={6.5} fill={hi('to_hydrant', C.blue)} textAnchor="middle" fontWeight="bold">消火栓・</SvgText>
          <SvgText x={283} y={107} fontSize={6.5} fill={hi('to_hydrant', C.blue)} textAnchor="middle" fontWeight="bold">ヘッド等</SvgText>
        </G>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 2. SprinklerHeadMechanism — 閉鎖型（ヒュージブルリンク／グラスバルブ）と
 *    開放型ヘッドの感熱・放水機構の比較
 * -------------------------------------------------------------------- */
export function SprinklerHeadMechanism({ title, note }: { title?: string; note?: string }) {
  const H = 172;
  const panel = (x: number, label: string, desc: string, col: string, kind: 'link' | 'bulb' | 'open') => (
    <G>
      <Rect x={x} y={16} width={92} height={118} fill="#FAFCFE" stroke={col} strokeWidth={1.6} rx={6} />
      <SvgText x={x + 46} y={30} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      <Line x1={x + 46} y1={36} x2={x + 46} y2={56} stroke={C.gray} strokeWidth={4} />
      {kind === 'link' && (
        <G>
          <Rect x={x + 38} y={56} width={16} height={10} fill={col} opacity={0.8} />
          <SvgText x={x + 46} y={74} fontSize={6.5} fill={col} textAnchor="middle">易融合金</SvgText>
        </G>
      )}
      {kind === 'bulb' && (
        <G>
          <Circle cx={x + 46} cy={62} r={8} fill={col} opacity={0.3} stroke={col} strokeWidth={1.4} />
          <SvgText x={x + 46} y={78} fontSize={6.5} fill={col} textAnchor="middle">ガラス球</SvgText>
        </G>
      )}
      {kind === 'open' && (
        <G>
          <Line x1={x + 30} y1={60} x2={x + 62} y2={60} stroke={col} strokeWidth={2} strokeDasharray="2 2" />
          <SvgText x={x + 46} y={76} fontSize={6.5} fill={col} textAnchor="middle">感熱体なし</SvgText>
        </G>
      )}
      <Polygon points={`${x + 30},92 ${x + 62},92 ${x + 46},106`} fill={col} opacity={0.7} />
      <SvgText x={x + 46} y={118} fontSize={6.8} fill={C.dark} textAnchor="middle">{desc}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(4, 'ヒュージブルリンク型', '易融合金が熱で溶けて外れる', C.red, 'link')}
        {panel(104, 'グラスバルブ型', '封入液の膨張でガラス球が破壊', C.blue, 'bulb')}
        {panel(204, '開放型ヘッド', '感熱体なし。常時開口', C.orange, 'open')}
        <NoteText note={note ?? '⚠ 閉鎖型は1個ずつ熱で開く／開放型は一斉開放弁の作動で全数が同時に放水する'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 3. SprinklerMountTypes — ヘッドの取付け方向（アップライト／ペンデント／側壁型）
 * -------------------------------------------------------------------- */
export function SprinklerMountTypes({ title, note }: { title?: string; note?: string }) {
  const H = 168;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {/* アップライト型：配管の上側、上向きに放水 */}
        <G>
          <Line x1={30} y1={40} x2={70} y2={40} stroke={C.gray} strokeWidth={5} />
          <Line x1={50} y1={40} x2={50} y2={56} stroke={C.dark} strokeWidth={2.5} />
          <Polygon points="38,56 62,56 50,68" fill={C.blue} opacity={0.75} />
          <Path d="M 36 54 L 30 36 M 50 54 L 50 30 M 64 54 L 70 36" stroke={C.blue} strokeWidth={1.4} opacity={0.6} />
          <SvgText x={50} y={86} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">アップライト型</SvgText>
          <SvgText x={50} y={98} fontSize={6.8} fill={C.dark} textAnchor="middle">配管の上側に取付け</SvgText>
          <SvgText x={50} y={108} fontSize={6.8} fill={C.dark} textAnchor="middle">上向きに放水し天井に当てる</SvgText>
        </G>
        {/* ペンデント型：天井から下向き */}
        <G>
          <Rect x={100} y={16} width={100} height={8} fill="#ECEFF1" stroke={C.dark} strokeWidth={1} />
          <Line x1={150} y1={24} x2={150} y2={40} stroke={C.dark} strokeWidth={2.5} />
          <Polygon points="138,40 162,40 150,52" fill={C.green} opacity={0.75} />
          <Path d="M 138 42 L 128 62 M 150 42 L 150 68 M 162 42 L 172 62" stroke={C.green} strokeWidth={1.4} opacity={0.6} />
          <SvgText x={150} y={86} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">ペンデント型</SvgText>
          <SvgText x={150} y={98} fontSize={6.8} fill={C.dark} textAnchor="middle">天井から下向きに取付け</SvgText>
          <SvgText x={150} y={108} fontSize={6.8} fill={C.dark} textAnchor="middle">最も一般的な形態</SvgText>
        </G>
        {/* 側壁型：壁面、半円状 */}
        <G>
          <Rect x={230} y={16} width={10} height={70} fill="#ECEFF1" stroke={C.dark} strokeWidth={1} />
          <Line x1={240} y1={40} x2={256} y2={40} stroke={C.dark} strokeWidth={2.5} />
          <Polygon points="256,32 256,48 270,40" fill={C.orange} opacity={0.75} />
          <Path d="M 258 34 Q 280 20 290 36 M 258 46 Q 280 60 290 44" stroke={C.orange} strokeWidth={1.4} opacity={0.6} fill="none" />
          <SvgText x={260} y={86} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">側壁型</SvgText>
          <SvgText x={260} y={98} fontSize={6.8} fill={C.dark} textAnchor="middle">壁面取付け・半円状に散水</SvgText>
          <SvgText x={260} y={108} fontSize={6.8} fill={C.dark} textAnchor="middle">廊下・通路に適する</SvgText>
        </G>
        <NoteText note={note ?? '⚠ 上向きか下向きか壁付けかで名称が決まり、散水パターンも異なる'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 4. SprinklerHeadClearance — デフレクタ周囲の散水障害離隔距離
 * -------------------------------------------------------------------- */
export function SprinklerHeadClearance({ title, note }: { title?: string; note?: string }) {
  const H = 178;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 178" width="100%" height="100%">
        <Rect x={20} y={14} width={260} height={8} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={24} y={10} fontSize={8} fill={C.gray}>取付け面（天井等）</SvgText>
        <Line x1={150} y1={22} x2={150} y2={44} stroke={C.dark} strokeWidth={2} />
        <Polygon points="130,44 170,44 150,58" fill={C.blue} opacity={0.8} />
        <Line x1={150} y1={22} x2={150} y2={36} stroke={C.red} strokeWidth={1.2} strokeDasharray="2 2" />
        <SvgText x={178} y={32} fontSize={8} fill={C.red} fontWeight="bold">取付け面から0.3m以内</SvgText>

        <Line x1={130} y1={58} x2={130} y2={92} stroke={C.orange} strokeWidth={1.4} strokeDasharray="3 2" />
        <Line x1={170} y1={58} x2={170} y2={92} stroke={C.orange} strokeWidth={1.4} strokeDasharray="3 2" />
        <Rect x={130} y={58} width={40} height={34} fill="none" stroke={C.orange} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={150} y={104} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">下方0.45m以内に障害物なし</SvgText>

        <Line x1={60} y1={70} x2={130} y2={70} stroke={C.green} strokeWidth={1.4} strokeDasharray="3 2" />
        <Rect x={40} y={60} width={20} height={20} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.2} />
        <SvgText x={50} y={92} fontSize={7} fill={C.gray} textAnchor="middle">棚・間仕切り等</SvgText>
        <SvgText x={95} y={62} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">水平0.3m以内も不可</SvgText>

        <Line x1={20} y1={140} x2={280} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={24} y={154} fontSize={8} fill={C.gray}>床面</SvgText>
        <NoteText note={note ?? '⚠ 傘状の散水パターンを遮る障害物を置かない空間を必ず確保する'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 5. SprinklerSystemTypeCompare — 湿式・乾式・予作動式の3方式比較
 * -------------------------------------------------------------------- */
export function SprinklerSystemTypeCompare({ title, note }: { title?: string; note?: string }) {
  const H = 172;
  const panel = (x: number, label: string, fill: string, col: string, desc: string[]) => (
    <G>
      <Rect x={x} y={14} width={94} height={132} fill={fill} stroke={col} strokeWidth={1.8} rx={6} />
      <SvgText x={x + 47} y={30} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      <Line x1={x + 14} y1={44} x2={x + 80} y2={44} stroke={col} strokeWidth={8} opacity={0.55} />
      {desc.map((d, i) => (
        <SvgText key={i} x={x + 47} y={62 + i * 13} fontSize={6.6} fill={C.dark} textAnchor="middle">{d}</SvgText>
      ))}
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(2, '湿式', '#E3F2FD', C.blue, ['一次・二次側とも', '常時加圧充水', 'ヘッド開放で即放水'])}
        {panel(103, '乾式', '#F5F5F5', C.gray, ['二次側は圧縮空気', '凍結のおそれのある', '場所向き（時間差あり）'])}
        {panel(204, '予作動式', '#FFF3E0', C.orange, ['感知器作動AND', 'ヘッド開放の両方で', '放水（誤放水防止）'])}
        <NoteText note={note ?? '⚠ 二次側が水か空気か、感知器と連動するかで3方式を見分ける'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 6. PreActionLogicDiagram — 予作動式のAND条件（感知器×ヘッド開放）
 * -------------------------------------------------------------------- */
export function PreActionLogicDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={10} y={20} width={110} height={34} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} rx={5} />
        <SvgText x={65} y={34} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">条件1：火災感知器作動</SvgText>
        <SvgText x={65} y={47} fontSize={7} fill={C.dark} textAnchor="middle">→予作動弁が開放（充水）</SvgText>

        <Rect x={10} y={66} width={110} height={34} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={5} />
        <SvgText x={65} y={80} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">条件2：ヘッド開放</SvgText>
        <SvgText x={65} y={93} fontSize={7} fill={C.dark} textAnchor="middle">→熱でヘッドが開く</SvgText>

        <Circle cx={160} cy={60} r={22} fill="#FFFFFF" stroke={C.red} strokeWidth={2.4} />
        <SvgText x={160} y={57} fontSize={11} fill={C.red} textAnchor="middle" fontWeight="bold">AND</SvgText>
        <SvgText x={160} y={70} fontSize={7} fill={C.red} textAnchor="middle">両方成立</SvgText>
        <Arrow x1={120} y1={37} x2={142} y2={54} color={C.orange} w={1.8} />
        <Arrow x1={120} y1={83} x2={142} y2={66} color={C.blue} w={1.8} />

        <Arrow x1={182} y1={60} x2={222} y2={60} color={C.red} w={2.2} />
        <Rect x={224} y={40} width={66} height={40} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={5} />
        <SvgText x={257} y={58} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">放水</SvgText>
        <SvgText x={257} y={70} fontSize={6.5} fill={C.red} textAnchor="middle">開始</SvgText>

        <NoteText note={note ?? '⚠ 条件1だけ・条件2だけでは放水しない。二重ロックで誤放水を防ぐ'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 7. PumpPerformanceCurveLimits — ポンプ性能曲線の140%・65%基準
 * -------------------------------------------------------------------- */
export function PumpPerformanceCurveLimits({ title, note }: { title?: string; note?: string }) {
  const H = 172;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={40} y1={126} x2={286} y2={126} stroke={C.dark} strokeWidth={1.7} />
        <Line x1={40} y1={126} x2={40} y2={14} stroke={C.dark} strokeWidth={1.7} />
        <SvgText x={166} y={142} fontSize={9.5} fill={C.dark} textAnchor="middle">吐出量 Q →</SvgText>
        <SvgText x={10} y={66} fontSize={9.5} fill={C.dark}>全揚程 H</SvgText>
        <Line x1={40} y1={70} x2={286} y2={70} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={44} y={66} fontSize={7.5} fill={C.gray}>定格全揚程100%</SvgText>
        <Path d="M 48 30 Q 150 48 220 92 Q 250 108 276 120" stroke={C.blue} strokeWidth={2.6} fill="none" />
        <Circle cx={48} cy={30} r={5} fill={C.red} />
        <SvgText x={54} y={22} fontSize={7.5} fill={C.red} fontWeight="bold">締切点(Q=0)：100%の140%以下</SvgText>
        <Line x1={48} y1={30} x2={48} y2={126} stroke={C.red} strokeWidth={1} strokeDasharray="2 2" />
        <Circle cx={120} cy={70} r={4} fill={C.dark} />
        <SvgText x={126} y={74} fontSize={7} fill={C.gray}>定格吐出量100%</SvgText>
        <Line x1={120} y1={70} x2={120} y2={126} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
        <Circle cx={192} cy={100} r={5} fill={C.green} />
        <SvgText x={198} y={104} fontSize={7.5} fill={C.green} fontWeight="bold">150%点：65%以上を保つ</SvgText>
        <Line x1={192} y1={100} x2={192} y2={126} stroke={C.green} strokeWidth={1} strokeDasharray="2 2" />
        <NoteText note={note ?? '⚠ 上限140%・下限65%で性能曲線の形そのものを規制している'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 8. NPSHMarginDiagram — キャビテーションとNPSHの余裕
 * -------------------------------------------------------------------- */
export function NPSHMarginDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 160;
  const x0 = 110, x1 = 282;
  const avW = x1 - x0, reW = (x1 - x0) * 0.6;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <SvgText x={x0 - 6} y={34} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="end">NPSHav</SvgText>
        <SvgText x={x0 - 6} y={44} fontSize={7} fill={C.gray} textAnchor="end">(有効吸込みヘッド)</SvgText>
        <Rect x={x0} y={24} width={avW} height={20} fill={C.blue} opacity={0.82} rx={3} />
        <SvgText x={x0 - 6} y={64} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="end">NPSHre</SvgText>
        <SvgText x={x0 - 6} y={74} fontSize={7} fill={C.gray} textAnchor="end">(必要吸込みヘッド)</SvgText>
        <Rect x={x0} y={54} width={reW} height={20} fill={C.red} opacity={0.82} rx={3} />
        <Arrow x1={x0 + reW + 4} y1={64} x2={x1 - 2} y2={34} color={C.green} w={1.6} />
        <SvgText x={(x0 + reW + x1) / 2 + 10} y={46} fontSize={7.5} fill={C.green} fontWeight="bold">余裕があれば正常</SvgText>
        <Rect x={10} y={90} width={280} height={44} fill="#F5F8FC" stroke="#E3EAF2" strokeWidth={1} rx={5} />
        <SvgText x={150} y={104} fontSize={8} fill={C.dark} textAnchor="middle">NPSHav ＜ NPSHre になると、吸込み側で気泡が発生・崩壊</SvgText>
        <SvgText x={150} y={118} fontSize={8} fill={C.dark} textAnchor="middle">→ 騒音・振動・羽根車の侵食（エロージョン）＝キャビテーション</SvgText>
        <SvgText x={150} y={130} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">対策：吸込み実揚程を小さく、吸込み管を太く短く、水温上昇を避ける</SvgText>
        <NoteText note={note} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 9. EvacLadderDiagram — 金属製避難はしごの寸法（横桟・縦棒・突子）
 * -------------------------------------------------------------------- */
export function EvacLadderDiagram({ title, note }: { title?: string; note?: string }) {
  const H = 188;
  const railL = 110, railR = 170, top = 16, bot = 164;
  const rungYs = [34, 58, 82, 106, 130, 150];
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        <Rect x={0} y={0} width={60} height={H} fill="#ECEFF1" />
        <SvgText x={30} y={12} fontSize={7} fill={C.gray} textAnchor="middle">壁面</SvgText>
        <Line x1={railL} y1={top} x2={railL} y2={bot} stroke={C.dark} strokeWidth={4} />
        <Line x1={railR} y1={top} x2={railR} y2={bot} stroke={C.dark} strokeWidth={4} />
        {rungYs.map((y, i) => (
          <Line key={i} x1={railL} y1={y} x2={railR} y2={y} stroke={C.blue} strokeWidth={4} />
        ))}
        <Line x1={railL - 14} y1={rungYs[1]} x2={railL} y2={rungYs[1]} stroke={C.orange} strokeWidth={3} />
        <Line x1={railL - 14} y1={rungYs[3]} x2={railL} y2={rungYs[3]} stroke={C.orange} strokeWidth={3} />
        <SvgText x={railL - 18} y={rungYs[1] - 4} fontSize={6.5} fill={C.orange} textAnchor="end" fontWeight="bold">突子</SvgText>

        <Line x1={190} y1={rungYs[2]} x2={190} y2={rungYs[3]} stroke={C.red} strokeWidth={1.4} />
        <Line x1={184} y1={rungYs[2]} x2={196} y2={rungYs[2]} stroke={C.red} strokeWidth={1.4} />
        <Line x1={184} y1={rungYs[3]} x2={196} y2={rungYs[3]} stroke={C.red} strokeWidth={1.4} />
        <SvgText x={200} y={(rungYs[2] + rungYs[3]) / 2 + 3} fontSize={7} fill={C.red} fontWeight="bold">横桟間隔{'\n'}25〜35cm</SvgText>

        <Line x1={railL} y1={14} x2={railR} y2={14} stroke={C.green} strokeWidth={1.4} />
        <Line x1={railL} y1={10} x2={railL} y2={18} stroke={C.green} strokeWidth={1.4} />
        <Line x1={railR} y1={10} x2={railR} y2={18} stroke={C.green} strokeWidth={1.4} />
        <SvgText x={(railL + railR) / 2} y={10} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">内法30〜50cm</SvgText>

        <SvgText x={200} y={rungYs[1] - 4} fontSize={6.8} fill={C.orange}>壁と横桟の間に足場の間隔を確保</SvgText>
        <NoteText note={note ?? '⚠ 横桟は回転しない構造とし、突子で壁面から離隔を保つ'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 10. DescenderMechanism — 緩降機の構成（調速器・ロープ・着用具・緊結金具）
 * -------------------------------------------------------------------- */
export function DescenderMechanism({ title, note }: { title?: string; note?: string }) {
  const H = 198;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        <Rect x={0} y={0} width={280} height={14} fill="#ECEFF1" />
        <SvgText x={8} y={10} fontSize={7} fill={C.gray}>建物（開口部）</SvgText>
        <Rect x={100} y={16} width={30} height={16} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.6} rx={2} />
        <SvgText x={115} y={13} fontSize={6.5} fill={C.gray} textAnchor="middle">緊結金具</SvgText>
        <Rect x={92} y={34} width={46} height={28} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={115} y={46} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">調速器</SvgText>
        <SvgText x={115} y={57} fontSize={6} fill={C.red} textAnchor="middle">(摩擦で速度を一定に)</SvgText>

        <Line x1={105} y1={62} x2={60} y2={150} stroke={C.blue} strokeWidth={2.2} />
        <Line x1={125} y1={62} x2={180} y2={150} stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={150} y={58} fontSize={6.5} fill={C.blue} fontWeight="bold">ロープ(両端に着用具)</SvgText>

        <Rect x={38} y={150} width={44} height={22} fill="#FFFFFF" stroke={C.green} strokeWidth={2} rx={10} />
        <SvgText x={60} y={164} fontSize={6.8} fill={C.green} textAnchor="middle" fontWeight="bold">着用具(降下中)</SvgText>
        <Rect x={158} y={66} width={44} height={22} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={10} />
        <SvgText x={180} y={80} fontSize={6.8} fill={C.orange} textAnchor="middle" fontWeight="bold">着用具(上昇中)</SvgText>
        <Arrow x1={60} y1={148} x2={60} y2={176} color={C.green} w={1.6} />
        <Arrow x1={180} y1={64} x2={180} y2={40} color={C.orange} w={1.6} />

        <Line x1={0} y1={176} x2={280} y2={176} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={8} y={190} fontSize={7} fill={C.gray}>地上</SvgText>
        <NoteText note={note ?? '⚠ 1人が降りると反対側の着用具が上がる＝交互に降下できる'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 11. RescueChuteTypes — 救助袋（垂直式・斜降式）の比較
 * -------------------------------------------------------------------- */
export function RescueChuteTypes({ title, note }: { title?: string; note?: string }) {
  const H = 176;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        {/* 垂直式 */}
        <G>
          <Rect x={10} y={10} width={120} height={10} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.2} />
          <SvgText x={70} y={8} fontSize={7} fill={C.gray} textAnchor="middle">垂直式</SvgText>
          <Path d="M 55 20 Q 40 70 55 120 Q 70 100 85 120 Q 100 70 85 20 Z" fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
          <SvgText x={70} y={70} fontSize={6.5} fill={C.blue} textAnchor="middle" fontWeight="bold">蛇行構造</SvgText>
          <SvgText x={70} y={82} fontSize={6} fill={C.blue} textAnchor="middle">(内部で速度を抑制)</SvgText>
          <Line x1={70} y1={120} x2={70} y2={140} stroke={C.gray} strokeWidth={2} />
          <SvgText x={70} y={154} fontSize={7} fill={C.dark} textAnchor="middle">直下に展張・狭い敷地可</SvgText>
        </G>
        {/* 斜降式 */}
        <G>
          <Rect x={160} y={10} width={120} height={10} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.2} />
          <SvgText x={220} y={8} fontSize={7} fill={C.gray} textAnchor="middle">斜降式</SvgText>
          <Path d="M 185 20 L 270 120 L 258 128 L 180 28 Z" fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} />
          <SvgText x={230} y={66} fontSize={6.5} fill={C.orange} textAnchor="middle" fontWeight="bold">斜めに展張</SvgText>
          <Circle cx={264} cy={132} r={7} fill="none" stroke={C.red} strokeWidth={2} />
          <SvgText x={264} y={148} fontSize={6} fill={C.red} textAnchor="middle" fontWeight="bold">固定環</SvgText>
          <SvgText x={264} y={158} fontSize={6} fill={C.red} textAnchor="middle">(下部支持装置で固定)</SvgText>
        </G>
        <Line x1={0} y1={140} x2={300} y2={140} stroke={C.dark} strokeWidth={1.4} />
        <NoteText note={note ?? '⚠ 斜降式は下端を地上の固定環へ確実に固定して初めて使用できる'} H={H} />
      </Svg>
    </Wrap>
  );
}

/* ----------------------------------------------------------------------
 * 12. EvacuationSpaces — 操作面積・降下空間・避難空地
 * -------------------------------------------------------------------- */
export function EvacuationSpaces({ title, note }: { title?: string; note?: string }) {
  const H = 196;
  return (
    <Wrap ratio={280 / H} title={title}>
      <Svg viewBox={`0 0 280 ${H}`} width="100%" height="100%">
        <Rect x={0} y={0} width={280} height={14} fill="#ECEFF1" />
        <Rect x={100} y={6} width={40} height={22} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={120} y={22} fontSize={6.5} fill={C.dark} textAnchor="middle">開口部</SvgText>

        <Rect x={70} y={28} width={100} height={26} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={120} y={44} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">操作面積</SvgText>
        <SvgText x={120} y={64} fontSize={6.5} fill={C.orange} textAnchor="middle">0.5m²以上・一辺0.6m以上</SvgText>

        <Rect x={90} y={70} width={60} height={88} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={120} y={100} fontSize={7} fill={C.blue} textAnchor="middle" fontWeight="bold">降下空間</SvgText>
        <SvgText x={120} y={114} fontSize={6.3} fill={C.blue} textAnchor="middle">庇・電線・樹木等の</SvgText>
        <SvgText x={120} y={126} fontSize={6.3} fill={C.blue} textAnchor="middle">障害物を置かない空間</SvgText>

        <Line x1={0} y1={166} x2={280} y2={166} stroke={C.dark} strokeWidth={1.8} />
        <Rect x={60} y={166} width={120} height={20} fill="#F1F8F2" stroke={C.green} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={120} y={180} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">避難空地（着地後の退避用）</SvgText>
        <NoteText note={note ?? '⚠ 操作＝床の面積、降下＝空中の空間、着地＝地上の空地と整理する'} H={H} />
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
