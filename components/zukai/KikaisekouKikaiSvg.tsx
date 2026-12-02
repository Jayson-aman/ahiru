import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G, Ellipse } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 1級建設機械施工管理技士「建設機械」専用のSVG図解部品。
 * 既存のGasSvg/ZukaiSvg/KozoSvg/ShoboKisokSvgでは表現できない
 * 建設機械特有の構造・作業方式・油圧システム等をここに集約する。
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
   油圧ショベルの作業装置（フロント）比較
   バックホウ／ローディングショベル／ドラグライン／クラムシェル
   ══════════════════════════════════════════ */
export function ExcavatorFrontCompare({ title = '油圧ショベルの作業装置（フロント）比較' }: { title?: string }) {
  const groundY = 92;
  const panel = (cx: number, kind: 'backhoe' | 'loading' | 'dragline' | 'clam', label: string, col: string) => {
    const baseX = cx - 20, baseY = 78;
    return (
      <G key={kind}>
        {/* 機体 */}
        <Rect x={baseX - 14} y={baseY - 10} width={28} height={14} fill={C.dark} rx={2} />
        <Circle cx={baseX - 8} cy={baseY + 6} r={5} fill={C.gray} />
        <Circle cx={baseX + 2} cy={baseY + 6} r={5} fill={C.gray} />
        {kind === 'backhoe' && (
          <G>
            <Line x1={baseX} y1={baseY - 6} x2={cx + 20} y2={baseY - 30} stroke={col} strokeWidth={4} />
            <Line x1={cx + 20} y1={baseY - 30} x2={cx + 6} y2={groundY - 2} stroke={col} strokeWidth={3.5} />
            <Path d={`M ${cx + 6} ${groundY - 2} L ${cx - 6} ${groundY + 2} L ${cx + 2} ${groundY - 8} Z`} fill={col} />
            <Arrow x1={cx + 10} y1={groundY + 4} x2={cx - 2} y2={baseY - 20} color={C.red} w={1.6} />
          </G>
        )}
        {kind === 'loading' && (
          <G>
            <Line x1={baseX} y1={baseY - 6} x2={cx + 14} y2={baseY - 34} stroke={col} strokeWidth={4} />
            <Line x1={cx + 14} y1={baseY - 34} x2={cx + 26} y2={baseY - 44} stroke={col} strokeWidth={3.5} />
            <Path d={`M ${cx + 26} ${baseY - 44} L ${cx + 14} ${baseY - 50} L ${cx + 30} ${baseY - 54} Z`} fill={col} />
            <Arrow x1={cx + 12} y1={baseY - 30} x2={cx + 26} y2={baseY - 50} color={C.red} w={1.6} />
          </G>
        )}
        {kind === 'dragline' && (
          <G>
            <Line x1={baseX} y1={baseY - 6} x2={cx + 32} y2={baseY - 50} stroke={col} strokeWidth={3.5} />
            <Line x1={cx + 32} y1={baseY - 50} x2={cx + 2} y2={groundY} stroke={C.gray} strokeWidth={1.2} strokeDasharray="2 2" />
            <Path d={`M ${cx + 2} ${groundY} L ${cx - 10} ${groundY} L ${cx - 4} ${groundY - 8} Z`} fill={col} />
          </G>
        )}
        {kind === 'clam' && (
          <G>
            <Line x1={baseX} y1={baseY - 6} x2={cx + 10} y2={baseY - 40} stroke={col} strokeWidth={3.5} />
            <Line x1={cx + 10} y1={baseY - 40} x2={cx + 10} y2={groundY - 4} stroke={C.gray} strokeWidth={1.2} strokeDasharray="2 2" />
            <Path d={`M ${cx + 10} ${groundY - 4} L ${cx} ${groundY + 6} L ${cx + 10} ${groundY + 2} Z`} fill={col} />
            <Path d={`M ${cx + 10} ${groundY - 4} L ${cx + 20} ${groundY + 6} L ${cx + 10} ${groundY + 2} Z`} fill={col} />
          </G>
        )}
        <Line x1={cx - 44} y1={groundY} x2={cx + 44} y2={groundY} stroke={C.gray} strokeWidth={1.5} />
        <SvgText x={cx} y={groundY + 16} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={340 / 150} title={title}>
      <Svg viewBox="0 0 340 150" width="100%" height="100%">
        {panel(50, 'backhoe', 'バックホウ\n低い位置', C.blue)}
        {panel(135, 'loading', 'ローディング\n高い位置', C.green)}
        {panel(220, 'dragline', 'ドラグライン\n遠方・広範囲', C.orange)}
        {panel(300, 'clam', 'クラムシェル\n垂直つかみ', C.purple)}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   油圧システムの基本回路（ポンプ→制御弁→アクチュエータ→タンク）
   ══════════════════════════════════════════ */
export function HydraulicCircuitBasic({ title = '油圧システムの基本回路', variant = 'cylinder' }:
  { title?: string; variant?: 'cylinder' | 'motor' | 'hst' }) {
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        {/* タンク */}
        <Rect x={12} y={90} width={46} height={34} fill="#F2F7FD" stroke={C.gray} strokeWidth={1.6} rx={3} />
        <SvgText x={35} y={110} fontSize={8.5} fill={C.gray} textAnchor="middle">タンク</SvgText>
        {/* ポンプ */}
        <Circle cx={95} cy={107} r={22} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} />
        <Polygon points="88,99 88,115 104,107" fill={C.blue} />
        <SvgText x={95} y={138} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">油圧ポンプ</SvgText>
        <SvgText x={95} y={76} fontSize={8} fill={C.gray} textAnchor="middle">機械的動力→油圧</SvgText>
        {/* 制御弁 */}
        <Rect x={150} y={92} width={44} height={30} fill="#FFFFFF" stroke={C.orange} strokeWidth={2.2} rx={3} />
        <SvgText x={172} y={110} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">制御弁</SvgText>
        <SvgText x={172} y={134} fontSize={7.6} fill={C.gray} textAnchor="middle">方向・圧力・流量</SvgText>
        {/* アクチュエータ */}
        {variant === 'cylinder' ? (
          <G>
            <Rect x={226} y={98} width={54} height={18} fill="#FFFFFF" stroke={C.green} strokeWidth={2.2} rx={2} />
            <Line x1={280} y1={107} x2={304} y2={107} stroke={C.green} strokeWidth={4} />
            <SvgText x={260} y={128} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">油圧シリンダ</SvgText>
            <SvgText x={260} y={82} fontSize={7.6} fill={C.gray} textAnchor="middle">直線往復運動</SvgText>
          </G>
        ) : (
          <G>
            <Circle cx={262} cy={107} r={20} fill="#FFFFFF" stroke={C.green} strokeWidth={2.2} />
            <Path d="M 254 107 A 8 8 0 1 1 262 99" stroke={C.green} strokeWidth={2} fill="none" />
            <Polygon points="262,99 258,102 264,104" fill={C.green} />
            <SvgText x={262} y={136} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">油圧モータ</SvgText>
            <SvgText x={262} y={82} fontSize={7.6} fill={C.gray} textAnchor="middle">回転運動</SvgText>
          </G>
        )}
        {/* 配管の流れ（矢印） */}
        <Arrow x1={58} y1={100} x2={74} y2={100} color={C.dark} w={2} />
        <Arrow x1={117} y1={105} x2={148} y2={105} color={C.dark} w={2} />
        <Arrow x1={194} y1={105} x2={224} y2={105} color={C.dark} w={2} />
        <Path d={`M 262 128 L 262 ${variant === 'cylinder' ? 126 : 128} L 60 128 L 60 92`} stroke={C.light} strokeWidth={1.4} strokeDasharray="3 2" fill="none" />
        <SvgText x={160} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          機械的動力 → 油圧（圧力・流量） → 機械的動力
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   4サイクルディーゼル機関の行程
   ══════════════════════════════════════════ */
export function FourStrokeEngineCycle({ title = '4サイクルディーゼル機関の行程' }: { title?: string }) {
  const stages = [
    { label: '① 吸気', desc: '吸気弁が開き\n空気を吸入', color: C.blue, arrow: 'down' as const },
    { label: '② 圧縮', desc: '両弁を閉じ\n空気を圧縮・高温化', color: C.orange, arrow: 'up' as const },
    { label: '③ 燃焼（膨張）', desc: '燃料を噴射し\n自己着火→膨張', color: C.red, arrow: 'down' as const },
    { label: '④ 排気', desc: '排気弁が開き\n燃焼ガスを排出', color: C.gray, arrow: 'up' as const },
  ];
  const w = 76, gap = 6, x0 = 8;
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        {stages.map((st, i) => {
          const cx = x0 + i * (w + gap) + w / 2;
          const pistonY = st.arrow === 'down' ? 40 : 78;
          return (
            <G key={i}>
              <Rect x={cx - w / 2} y={10} width={w} height={6} fill={st.color} rx={2} />
              <SvgText x={cx} y={9} fontSize={8.6} fill={st.color} fontWeight="bold" textAnchor="middle">{st.label}</SvgText>
              {/* シリンダ */}
              <Rect x={cx - 16} y={22} width={32} height={66} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.6} rx={2} />
              <Rect x={cx - 15} y={pistonY} width={30} height={14} fill={st.color} opacity={0.75} rx={1} />
              <Line x1={cx} y1={pistonY + 14} x2={cx} y2={100} stroke={C.dark} strokeWidth={2.4} />
              <Arrow x1={cx} y1={st.arrow === 'down' ? 60 : 92} x2={cx} y2={st.arrow === 'down' ? 78 : 62} color={C.dark} w={1.6} />
              <SvgText x={cx} y={116} fontSize={7.4} fill={C.gray} textAnchor="middle">{st.desc.split('\n')[0]}</SvgText>
              <SvgText x={cx} y={127} fontSize={7.4} fill={C.gray} textAnchor="middle">{st.desc.split('\n')[1]}</SvgText>
            </G>
          );
        })}
        <SvgText x={160} y={142} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          クランク軸2回転（720°）で1サイクル完了・圧縮熱で自己着火（圧縮着火）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   過給機（ターボチャージャ）の流れ
   ══════════════════════════════════════════ */
export function TurbochargerFlow({ title = '過給機（ターボチャージャ）の流れ' }: { title?: string }) {
  return (
    <Wrap ratio={320 / 140} title={title}>
      <Svg viewBox="0 0 320 140" width="100%" height="100%">
        <SvgText x={40} y={16} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">排出ガス</SvgText>
        <Arrow x1={40} y1={22} x2={40} y2={44} color={C.red} w={2.2} />
        <Circle cx={40} cy={64} r={24} fill="#FFFFFF" stroke={C.red} strokeWidth={2.2} />
        <SvgText x={40} y={62} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">タービン</SvgText>
        <SvgText x={40} y={74} fontSize={7} fill={C.gray} textAnchor="middle">排気で回転</SvgText>
        {/* シャフト連結 */}
        <Line x1={64} y1={64} x2={116} y2={64} stroke={C.dark} strokeWidth={4} />
        <SvgText x={90} y={54} fontSize={7} fill={C.gray} textAnchor="middle">同軸連結</SvgText>
        <Circle cx={140} cy={64} r={24} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={140} y={62} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">コンプレッサ</SvgText>
        <SvgText x={140} y={74} fontSize={7} fill={C.gray} textAnchor="middle">空気を圧縮</SvgText>
        <Arrow x1={140} y1={38} x2={140} y2={16} color={C.blue} w={2.2} />
        <SvgText x={140} y={10} fontSize={8} fill={C.gray} textAnchor="middle">吸気（外気）</SvgText>
        <Arrow x1={164} y1={64} x2={198} y2={64} color={C.blue} w={2.2} />
        {/* インタークーラ */}
        <Rect x={200} y={48} width={48} height={32} fill="#F2F7FD" stroke={C.green} strokeWidth={1.8} rx={3} />
        <SvgText x={224} y={60} fontSize={7.6} fill={C.green} fontWeight="bold" textAnchor="middle">インター</SvgText>
        <SvgText x={224} y={70} fontSize={7.6} fill={C.green} fontWeight="bold" textAnchor="middle">クーラ</SvgText>
        <Arrow x1={248} y1={64} x2={280} y2={64} color={C.blue} w={2.2} />
        <SvgText x={296} y={60} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">エン</SvgText>
        <SvgText x={296} y={70} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">ジン</SvgText>
        <SvgText x={160} y={112} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          排気のエネルギーでタービンを回し同軸のコンプレッサで吸気を圧縮
        </SvgText>
        <SvgText x={160} y={128} fontSize={8.5} fill={C.gray} textAnchor="middle">
          （スーパーチャージャはクランク軸から機械的に駆動する点が異なる）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   クローラ式下部走行体（アンダーキャリッジ）の構成
   ══════════════════════════════════════════ */
export function UndercarriageParts({ title = 'クローラ式下部走行体の構成部品' }: { title?: string }) {
  const y = 70;
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        {/* 履帯（トラックシュー）外形 */}
        <Rect x={32} y={y - 24} width={256} height={48} rx={24} fill="none" stroke={C.dark} strokeWidth={3} />
        {/* スプロケット（駆動輪・後方） */}
        <Circle cx={56} cy={y} r={22} fill="#FFFFFF" stroke={C.red} strokeWidth={3} />
        <Circle cx={56} cy={y} r={5} fill={C.red} />
        <SvgText x={56} y={y + 42} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">スプロケット</SvgText>
        <SvgText x={56} y={y + 54} fontSize={7.4} fill={C.gray} textAnchor="middle">（駆動輪）</SvgText>
        {/* アイドラ（遊動輪・前方） */}
        <Circle cx={264} cy={y} r={20} fill="#FFFFFF" stroke={C.blue} strokeWidth={3} />
        <SvgText x={264} y={y + 40} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">アイドラ</SvgText>
        <SvgText x={264} y={y + 52} fontSize={7.4} fill={C.gray} textAnchor="middle">（張力保持）</SvgText>
        {/* 転輪（上部・下部） */}
        {[110, 150, 190, 230].map((cx, i) => (
          <Circle key={i} cx={cx} cy={y + 24} r={10} fill="#FFFFFF" stroke={C.green} strokeWidth={2.4} />
        ))}
        <SvgText x={170} y={y + 48} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">下部転輪（荷重支持）</SvgText>
        <Circle cx={150} cy={y - 40} r={9} fill="#FFFFFF" stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={150} y={y - 54} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">上部転輪（たるみ支持）</SvgText>
        <SvgText x={160} y={18} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          走行：下部走行体／旋回：上部旋回体が担当
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   クレーン・車両系建設機械の転倒安定性
   ══════════════════════════════════════════ */
export function TippingStabilityDiagram({ title = '転倒安定性（安定モーメント vs 転倒モーメント）' }: { title?: string }) {
  const groundY = 110, pivotX = 220;
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        <Line x1={10} y1={groundY} x2={310} y2={groundY} stroke={C.dark} strokeWidth={2} />
        {/* 機体（アウトリガー含む） */}
        <Rect x={60} y={groundY - 44} width={120} height={28} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} rx={3} />
        <SvgText x={120} y={groundY - 26} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">機体＋カウンタウエイト</SvgText>
        <Circle cx={120} cy={groundY - 30} r={3.2} fill={C.dark} />
        <SvgText x={120} y={groundY - 54} fontSize={7.6} fill={C.gray} textAnchor="middle">重心G</SvgText>
        {/* 支持点（転倒支点） */}
        <Polygon points={`${pivotX},${groundY} ${pivotX - 8},${groundY + 12} ${pivotX + 8},${groundY + 12}`} fill={C.red} />
        <SvgText x={pivotX} y={groundY + 26} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">転倒支点</SvgText>
        {/* ブーム・つり荷 */}
        <Line x1={150} y1={groundY - 44} x2={280} y2={groundY - 90} stroke={C.dark} strokeWidth={4} />
        <Line x1={280} y1={groundY - 90} x2={280} y2={groundY - 20} stroke={C.gray} strokeWidth={1.4} strokeDasharray="2 2" />
        <Circle cx={280} cy={groundY - 14} r={8} fill={C.orange} />
        <SvgText x={280} y={groundY - 100} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">つり荷 W</SvgText>
        {/* モーメント矢印 */}
        <Arrow x1={120} y1={groundY - 20} x2={pivotX - 18} y2={groundY - 4} color={C.blue} w={2} />
        <SvgText x={170} y={groundY + 10} fontSize={7.6} fill={C.blue} textAnchor="middle">安定モーメント</SvgText>
        <Arrow x1={280} y1={groundY - 6} x2={pivotX + 18} y2={groundY - 4} color={C.red} w={2} />
        <SvgText x={252} y={groundY + 24} fontSize={7.6} fill={C.red} textAnchor="middle">転倒モーメント</SvgText>
        <Line x1={pivotX} y1={groundY} x2={280} y2={groundY} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={250} y={groundY + 40} fontSize={8} fill={C.gray} textAnchor="middle">作業半径（大きいほど転倒側に不利）</SvgText>
        <SvgText x={160} y={18} fontSize={9.3} fill={C.dark} textAnchor="middle" fontWeight="bold">
          安定モーメント ＞ 転倒モーメント を常に維持（定格荷重の根拠）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   接地圧の比較（装軌式 vs 装輪式）
   ══════════════════════════════════════════ */
export function GroundPressureCompare({ title = '接地圧の比較（接地圧＝自重÷接地面積）' }: { title?: string }) {
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        {/* 装軌式：広い接地面積 */}
        <Rect x={30} y={70} width={110} height={16} fill={C.blue} opacity={0.75} rx={4} />
        <SvgText x={85} y={66} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">装軌式（クローラ）</SvgText>
        <SvgText x={85} y={100} fontSize={8} fill={C.gray} textAnchor="middle">接地面積：大 → 接地圧：小</SvgText>
        <Arrow x1={85} y1={44} x2={85} y2={68} color={C.dark} w={3} />
        <SvgText x={85} y={36} fontSize={8} fill={C.dark} textAnchor="middle">自重 W</SvgText>
        {/* 装輪式：狭い接地面積 */}
        <Ellipse cx={230} cy={78} rx={20} ry={9} fill={C.red} opacity={0.75} />
        <SvgText x={230} y={66} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">装輪式（ホイール）</SvgText>
        <SvgText x={230} y={100} fontSize={8} fill={C.gray} textAnchor="middle">接地面積：小 → 接地圧：大</SvgText>
        <Arrow x1={230} y1={44} x2={230} y2={68} color={C.dark} w={3} />
        <SvgText x={230} y={36} fontSize={8} fill={C.dark} textAnchor="middle">自重 W</SvgText>
        <Line x1={10} y1={95} x2={310} y2={95} stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={160} y={124} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          同じ自重でも接地面積が広いほど接地圧は小さく、軟弱地盤に強い
        </SvgText>
        <SvgText x={160} y={140} fontSize={8} fill={C.gray} textAnchor="middle">
          装輪式は高速走行・機動性に優れる一方、軟弱地盤では不利
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   玉掛けスリングのつり角度と張力
   ══════════════════════════════════════════ */
export function SlingAngleDiagram({ title = 'つり角度とスリング張力の関係' }: { title?: string }) {
  const hookX = 160, hookY = 20, loadY = 92;
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        <Circle cx={hookX} cy={hookY} r={5} fill={C.dark} />
        <SvgText x={hookX} y={hookY - 10} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">フック</SvgText>
        {/* 左：狭い角度 */}
        <Line x1={hookX} y1={hookY} x2={110} y2={loadY} stroke={C.blue} strokeWidth={2.6} />
        <Line x1={hookX} y1={hookY} x2={210} y2={loadY} stroke={C.blue} strokeWidth={2.6} />
        <Rect x={100} y={loadY} width={120} height={16} fill={C.gray} opacity={0.3} rx={3} />
        <SvgText x={160} y={loadY + 12} fontSize={8} fill={C.dark} textAnchor="middle">つり荷</SvgText>
        <SvgText x={160} y={loadY + 36} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">垂直に近い（開き角度小）</SvgText>
        <SvgText x={160} y={loadY + 50} fontSize={8.5} fill={C.green} textAnchor="middle">張力 ≒ 荷重の半分程度</SvgText>
        {/* 右側：角度を広げたときの張力増大の注記 */}
        <Line x1={hookX} y1={hookY} x2={30} y2={loadY} stroke={C.red} strokeWidth={1.4} strokeDasharray="4 3" />
        <Line x1={hookX} y1={hookY} x2={290} y2={loadY} stroke={C.red} strokeWidth={1.4} strokeDasharray="4 3" />
        <SvgText x={160} y={loadY + 68} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">水平に近い（開き角度大）→ 張力は大幅に増大</SvgText>
        <SvgText x={160} y={14} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          開き角度が大きすぎると張力が定格使用荷重を超える危険
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   締固め機械（ローラ）の形式比較
   ══════════════════════════════════════════ */
export function RollerTypesCompare({ title = 'ローラの形式比較' }: { title?: string }) {
  const panel = (cx: number, kind: 'macadam' | 'tandem' | 'tire' | 'vibro' | 'combined', label: string, col: string) => {
    const y = 70;
    return (
      <G key={kind}>
        <Rect x={cx - 34} y={y + 10} width={68} height={6} fill={C.light} rx={2} />
        {kind === 'macadam' && (
          <G>
            <Circle cx={cx - 18} cy={y} r={11} fill="none" stroke={col} strokeWidth={2.6} />
            <Circle cx={cx + 6} cy={y} r={11} fill="none" stroke={col} strokeWidth={2.6} />
            <Circle cx={cx + 20} cy={y} r={11} fill="none" stroke={col} strokeWidth={2.6} />
          </G>
        )}
        {kind === 'tandem' && (
          <G>
            <Circle cx={cx - 14} cy={y} r={13} fill="none" stroke={col} strokeWidth={2.6} />
            <Circle cx={cx + 14} cy={y} r={13} fill="none" stroke={col} strokeWidth={2.6} />
          </G>
        )}
        {kind === 'tire' && (
          [-16, -5, 6, 17].map((dx, i) => (
            <Circle key={i} cx={cx + dx} cy={y} r={8} fill={col} opacity={0.65} />
          ))
        )}
        {kind === 'vibro' && (
          <G>
            <Circle cx={cx} cy={y} r={14} fill="none" stroke={col} strokeWidth={2.6} />
            <Path d={`M ${cx - 20} ${y - 20} q 4 6 0 12`} stroke={col} strokeWidth={1.4} fill="none" />
            <Path d={`M ${cx + 20} ${y - 20} q -4 6 0 12`} stroke={col} strokeWidth={1.4} fill="none" />
          </G>
        )}
        {kind === 'combined' && (
          <G>
            <Circle cx={cx - 16} cy={y} r={12} fill="none" stroke={col} strokeWidth={2.6} />
            <Circle cx={cx + 10} cy={y} r={7} fill={col} opacity={0.65} />
            <Circle cx={cx + 22} cy={y} r={7} fill={col} opacity={0.65} />
          </G>
        )}
        <SvgText x={cx} y={y + 34} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={340 / 140} title={title}>
      <Svg viewBox="0 0 340 140" width="100%" height="100%">
        {panel(40, 'macadam', 'マカダム\n(前1後2鉄輪)', C.blue)}
        {panel(110, 'tandem', 'タンデム\n(前後鉄輪)', C.green)}
        {panel(180, 'tire', 'タイヤローラ\n(もみ込み)', C.orange)}
        {panel(250, 'vibro', '振動ローラ\n(起振力)', C.red)}
        {panel(310, 'combined', 'コンバインド\n(鉄輪+タイヤ)', C.purple)}
        <SvgText x={170} y={128} fontSize={8.3} fill={C.gray} textAnchor="middle">
          締固めの原理（静的荷重／振動／もみ込み）と対象土質・施工段階で使い分ける
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   建設機械の経済的耐用年数（年間費用曲線）
   ══════════════════════════════════════════ */
export function EconomicLifeCurve({ title = '経済的耐用年数（年間費用曲線）' }: { title?: string }) {
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        <Line x1={40} y1={16} x2={40} y2={118} stroke={C.dark} strokeWidth={1.4} />
        <Line x1={40} y1={118} x2={300} y2={118} stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={32} y={14} fontSize={8} fill={C.gray} textAnchor="end">費用</SvgText>
        <SvgText x={300} y={132} fontSize={8} fill={C.gray} textAnchor="end">使用年数 →</SvgText>
        {/* 減価償却費：減少 */}
        <Path d="M 48 36 C 110 70 180 96 292 108" stroke={C.blue} strokeWidth={2.4} fill="none" />
        <SvgText x={290} y={102} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="end">減価償却費（↓）</SvgText>
        {/* 修理維持費：増加 */}
        <Path d="M 48 108 C 120 100 190 72 292 30" stroke={C.red} strokeWidth={2.4} fill="none" />
        <SvgText x={290} y={26} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="end">修理維持費（↑）</SvgText>
        {/* 合計：U字 */}
        <Path d="M 48 60 C 110 48 150 42 170 44 C 220 50 270 68 292 84" stroke={C.orange} strokeWidth={3} fill="none" />
        <SvgText x={160} y={30} fontSize={8.3} fill={C.orange} fontWeight="bold" textAnchor="middle">年間費用の合計（U字型）</SvgText>
        <Circle cx={170} cy={44} r={4.5} fill={C.orange} />
        <Line x1={170} y1={44} x2={170} y2={118} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={170} y={128} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">経済的耐用年数</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   ブルドーザの排土板（ブレード）形式
   ══════════════════════════════════════════ */
export function BulldozerBladeTypes({ title = 'ブルドーザ排土板の形式（上から見た図）' }: { title?: string }) {
  const panel = (cx: number, kind: 'straight' | 'angle' | 'tilt', label: string, col: string) => {
    const y = 70;
    return (
      <G key={kind}>
        <Rect x={cx - 30} y={y + 14} width={60} height={10} fill={C.light} rx={2} />
        {kind === 'straight' && (
          <Rect x={cx - 34} y={y - 6} width={68} height={10} fill={col} rx={2} />
        )}
        {kind === 'angle' && (
          <Rect x={cx - 34} y={y - 6} width={68} height={10} fill={col} rx={2}
            transform={`rotate(20 ${cx} ${y})`} />
        )}
        {kind === 'tilt' && (
          <Polygon points={`${cx - 34},${y - 10} ${cx + 34},${y - 2} ${cx + 34},${y + 6} ${cx - 34},${y + 2}`} fill={col} />
        )}
        <SvgText x={cx} y={y + 38} fontSize={8.5} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={320 / 140} title={title}>
      <Svg viewBox="0 0 320 140" width="100%" height="100%">
        {panel(60, 'straight', 'ストレート\n(直角固定)', C.blue)}
        {panel(160, 'angle', 'アングル\n(水平に振る)', C.green)}
        {panel(260, 'tilt', 'チルト\n(左右に傾斜)', C.orange)}
        <SvgText x={160} y={126} fontSize={8.3} fill={C.gray} textAnchor="middle">
          形式により押土量・側方排土・溝掘り等の作業性が変わる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   ワイヤロープの構成（素線・ストランド・芯）
   ══════════════════════════════════════════ */
export function WireRopeCrossSection({ title = 'ワイヤロープの構成' }: { title?: string }) {
  const cx = 110, cy = 70;
  const strandCenters: [number, number][] = [[0, -26], [22, -13], [22, 13], [0, 26], [-22, 13], [-22, -13]];
  return (
    <Wrap ratio={320 / 150} title={title}>
      <Svg viewBox="0 0 320 150" width="100%" height="100%">
        <Circle cx={cx} cy={cy} r={6} fill={C.gray} />
        {strandCenters.map(([dx, dy], i) => (
          <G key={i}>
            <Circle cx={cx + dx} cy={cy + dy} r={13} fill="none" stroke={C.blue} strokeWidth={1.6} />
            {[[-5, -5], [5, -5], [-5, 5], [5, 5], [0, 0]].map(([wx, wy], j) => (
              <Circle key={j} cx={cx + dx + wx} cy={cy + dy + wy} r={3.2} fill={C.blue} opacity={0.75} />
            ))}
          </G>
        ))}
        <SvgText x={cx} y={cy - 46} fontSize={8} fill={C.gray} textAnchor="middle">素線（ワイヤ）</SvgText>
        <SvgText x={cx} y={cy + 4} fontSize={7.4} fill="#FFFFFF" textAnchor="middle">芯</SvgText>
        <SvgText x={230} y={44} fontSize={9} fill={C.dark} fontWeight="bold">ストランド（子縄）</SvgText>
        <SvgText x={230} y={60} fontSize={8} fill={C.gray}>＝素線をより合わせたもの</SvgText>
        <SvgText x={230} y={84} fontSize={9} fill={C.dark} fontWeight="bold">心綱（しん）</SvgText>
        <SvgText x={230} y={100} fontSize={8} fill={C.gray}>繊維芯または鋼芯</SvgText>
        <SvgText x={160} y={138} fontSize={8.3} fill={C.orange} textAnchor="middle" fontWeight="bold">
          多層のより構造が基本（1本の金属線ではない）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12, fontWeight: '700', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#E65100', marginTop: 6, textAlign: 'center', fontWeight: '600' },
});
