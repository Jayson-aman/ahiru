import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * コンクリート技士・診断士「各種コンクリート」(subject: 'kakushu', id prefix: cc-q-ka)
 * 専用の汎用パラメータ化SVGコンポーネント群。
 *
 * 既存の GasSvg.tsx / ZukaiSvg.tsx の汎用プリミティブ（ComparePanel, ThreeWayCompare,
 * SpecTable, FlowSteps, Steps など）で表現できない、各種コンクリート特有の図解
 * （マスコンクリートの温度ひび割れ機構、PC鋼材のプレストレス導入図、水中コンクリートの
 * トレミー施工、遠心力締固め、CFT、爆裂機構、蒸気養生サイクル、高流動の自己充てん性）
 * のみをここに追加する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/** マスコンクリートの温度ひび割れ機構（内部拘束／外部拘束の比較） */
export function RestraintCrackDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.64} title={title}>
      <Svg viewBox="0 0 300 182" width="100%" height="100%">
        <SvgText x={76} y={14} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">内部拘束（温度上昇期）</SvgText>
        <Rect x={18} y={22} width={116} height={92} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.8} rx={4} />
        <Circle cx={76} cy={66} r={28} fill="#FFCC80" opacity={0.85} />
        <SvgText x={76} y={62} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">内部高温</SvgText>
        <SvgText x={76} y={73} fontSize={7.5} fill={C.red} textAnchor="middle">（水和熱）</SvgText>
        <Path d="M 26 28 l 6 7 l -4 6 l 6 6 l -4 6 l 6 6" stroke={C.red} strokeWidth={1.6} fill="none" />
        <Path d="M 126 28 l -6 7 l 4 6 l -6 6 l 4 6 l -6 6" stroke={C.red} strokeWidth={1.6} fill="none" />
        <SvgText x={76} y={102} fontSize={7.5} fill={C.dark} textAnchor="middle">表面に浅い亀甲状ひび割れ</SvgText>
        <Arrow x1={76} y1={66} x2={52} y2={42} color={C.red} w={1.3} />
        <Arrow x1={76} y1={66} x2={100} y2={42} color={C.red} w={1.3} />
        <SvgText x={76} y={125} fontSize={8.5} fill={C.dark} textAnchor="middle">内外の温度差で表面が引張られる</SvgText>

        <SvgText x={224} y={14} fontSize={10} fill={C.red} textAnchor="middle" fontWeight="bold">外部拘束（温度降下期）</SvgText>
        <Rect x={166} y={22} width={116} height={70} fill="#FDECEA" stroke={C.red} strokeWidth={1.8} rx={4} />
        <Line x1={224} y1={22} x2={224} y2={92} stroke={C.red} strokeWidth={2.6} strokeDasharray="5 3" />
        <SvgText x={224} y={110} fontSize={8} fill={C.dark} textAnchor="middle">貫通ひび割れ</SvgText>
        <Rect x={158} y={94} width={132} height={16} fill={C.gray} />
        <SvgText x={224} y={105} fontSize={7.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">既設コンクリート・岩盤</SvgText>
        <Arrow x1={188} y1={56} x2={212} y2={56} color={C.blue} w={1.5} />
        <Arrow x1={260} y1={56} x2={236} y2={56} color={C.blue} w={1.5} />
        <SvgText x={224} y={125} fontSize={8.5} fill={C.dark} textAnchor="middle">収縮が拘束され引張応力が蓄積</SvgText>

        <SvgText x={150} y={168} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 発生時期とひび割れ性状の対応を入れ替えない</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 高強度コンクリートの火災時の爆裂機構とポリプロピレン繊維の効果 */
export function SpallingMechanism({ title }: { title?: string }) {
  const dots = Array.from({ length: 6 }, (_, i) => ({
    cx: 46 + (i % 3) * 32,
    cy: 46 + Math.floor(i / 3) * 30,
  }));
  return (
    <Wrap ratio={1.72} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">火災時の爆裂機構</SvgText>

        <Rect x={28} y={24} width={112} height={90} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.8} rx={4} />
        <SvgText x={84} y={18} fontSize={8.5} fill={C.gray} textAnchor="middle">対策なし（緻密な組織）</SvgText>
        {dots.map((d, i) => (
          <Circle key={i} cx={d.cx} cy={d.cy} r={4} fill={C.blue} opacity={0.75} />
        ))}
        <Path d="M 140 70 l 15 -7 l -4 15 z" fill={C.red} />
        <SvgText x={84} y={124} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">水蒸気の逃げ場がなく表層が飛散</SvgText>

        <Rect x={160} y={24} width={112} height={90} fill="#E8F5E9" stroke={C.green} strokeWidth={1.8} rx={4} />
        <SvgText x={216} y={18} fontSize={8.5} fill={C.green} textAnchor="middle">PP繊維混入後</SvgText>
        {[0, 1, 2].map(i => (
          <Line key={i} x1={186 + i * 32} y1={30} x2={186 + i * 32} y2={108} stroke={C.orange} strokeWidth={2} strokeDasharray="3 3" />
        ))}
        {[0, 1, 2].map(i => (
          <Arrow key={i} x1={186 + i * 32} y1={70} x2={186 + i * 32} y2={40} color={C.blue} w={1.3} />
        ))}
        <SvgText x={216} y={124} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">溶融後の空隙が水蒸気の逃げ道に</SvgText>

        <SvgText x={150} y={146} fontSize={9} fill={C.dark} textAnchor="middle">組織が緻密なほど水蒸気圧が高まり爆裂しやすい</SvgText>
        <SvgText x={150} y={162} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠「緻密だから安全」ではなく、緻密だから危険</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 高流動コンクリートの自己充てん性（締固めなしで鉄筋間を自重で充てん） */
export function SelfCompactingFlow({ title }: { title?: string }) {
  const rebars = [60, 90, 120, 150, 180, 210, 240];
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">高流動コンクリートの自己充てん性</SvgText>
        <Rect x={20} y={24} width={260} height={110} fill="#FAFCFE" stroke={C.dark} strokeWidth={2} />
        {rebars.map((x, i) => (
          <Line key={i} x1={x} y1={24} x2={x} y2={134} stroke={C.gray} strokeWidth={4} />
        ))}
        <Path d="M 20 100 Q 80 92 150 98 Q 220 104 280 96 L 280 134 L 20 134 Z" fill="#90CAF9" opacity={0.78} stroke={C.blue} strokeWidth={1.6} />
        <Arrow x1={150} y1={40} x2={150} y2={68} color={C.blue} w={2} />
        <SvgText x={150} y={36} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">自重のみで充てん（締固め不要）</SvgText>
        <SvgText x={150} y={150} fontSize={8.5} fill={C.dark} textAnchor="middle">鉄筋の最小あき35〜200mm以上（ランクにより規定）</SvgText>
        <SvgText x={150} y={166} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 単位水量を増やすのではなく分離抵抗性で実現する</SvgText>
      </Svg>
    </Wrap>
  );
}

/** トレミーによる水中コンクリートの打込み */
export function TremiePlacement({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.56} title={title}>
      <Svg viewBox="0 0 300 192" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">トレミーによる水中コンクリート打込み</SvgText>
        <Rect x={40} y={24} width={220} height={148} fill="#D6ECFA" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={252} y={38} fontSize={8} fill={C.blue} textAnchor="end">水（静水）</SvgText>
        <Rect x={40} y={118} width={220} height={54} fill="#C9B38A" stroke={C.gray} strokeWidth={1.6} />
        <SvgText x={252} y={132} fontSize={8} fill={C.dark} textAnchor="end">打込み済みコンクリート</SvgText>
        <Rect x={138} y={16} width={16} height={100} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={146} y={10} fontSize={8.5} fill={C.dark} textAnchor="middle">トレミー管</SvgText>
        <Line x1={138} y1={118} x2={118} y2={118} stroke={C.red} strokeWidth={1.3} strokeDasharray="3 2" />
        <Line x1={118} y1={118} x2={118} y2={154} stroke={C.red} strokeWidth={1.3} strokeDasharray="3 2" />
        <Line x1={118} y1={154} x2={138} y2={154} stroke={C.red} strokeWidth={1.3} strokeDasharray="3 2" />
        <SvgText x={70} y={136} fontSize={8} fill={C.red} textAnchor="middle">先端を常に</SvgText>
        <SvgText x={70} y={147} fontSize={8} fill={C.red} textAnchor="middle">2m程度挿入</SvgText>
        <Arrow x1={146} y1={100} x2={146} y2={156} color={C.red} w={1.6} />
        <SvgText x={150} y={185} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 先端が露出すると水が流入し分離する</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 蒸気養生の温度サイクル（前養生→昇温→保持→降温） */
export function SteamCuringCycleChart({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">蒸気養生の温度サイクル</SvgText>
        <Line x1={28} y1={132} x2={286} y2={132} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={28} y1={132} x2={28} y2={24} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={14} y={60} fontSize={9} fill={C.dark}>温度</SvgText>
        <SvgText x={160} y={148} fontSize={9.5} fill={C.dark} textAnchor="middle">時間 →</SvgText>
        <Path d="M 30 130 L 90 130 L 150 58 L 210 58 L 270 110" stroke={C.red} strokeWidth={2.6} fill="none" />
        <SvgText x={60} y={144} fontSize={8} fill={C.gray} textAnchor="middle">前養生</SvgText>
        <SvgText x={120} y={144} fontSize={8} fill={C.gray} textAnchor="middle">昇温</SvgText>
        <SvgText x={180} y={144} fontSize={8} fill={C.gray} textAnchor="middle">保持</SvgText>
        <SvgText x={248} y={144} fontSize={8} fill={C.gray} textAnchor="middle">降温</SvgText>
        <Line x1={28} y1={58} x2={286} y2={58} stroke={C.light} strokeWidth={1} strokeDasharray="4 3" />
        <SvgText x={150} y={46} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">最高温度65℃程度以下</SvgText>
        <SvgText x={150} y={160} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 前養生2〜3時間、昇温20℃毎時以下が標準</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 遠心力締固めによる断面内の品質変化（外周部密実・内面にノロ） */
export function CentrifugalCrossSection({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">遠心力締固めの断面内の変化</SvgText>
        <Circle cx={100} cy={92} r={58} fill="#CFD8DC" stroke={C.dark} strokeWidth={2} />
        <Circle cx={100} cy={92} r={36} fill="#90A4AE" stroke={C.dark} strokeWidth={1.4} />
        <Circle cx={100} cy={92} r={18} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.2} />
        <Path d="M 140 56 A 58 58 0 0 1 148 92" stroke={C.red} strokeWidth={2} fill="none" />
        <Polygon points="148,92 141,84 153,86" fill={C.red} />
        <SvgText x={158} y={64} fontSize={8} fill={C.red} fontWeight="bold">回転</SvgText>
        <SvgText x={70} y={46} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">外周部</SvgText>
        <SvgText x={70} y={57} fontSize={7} fill={C.dark} textAnchor="middle">粗骨材が密実</SvgText>
        <SvgText x={100} y={90} fontSize={7} fill={C.gray} textAnchor="middle">ノロ</SvgText>
        <SvgText x={100} y={100} fontSize={6.5} fill={C.gray} textAnchor="middle">(余剰水+微粒分)</SvgText>
        <Arrow x1={100} y1={92} x2={128} y2={66} color={C.blue} w={1.4} />
        <SvgText x={225} y={56} fontSize={8} fill={C.blue} textAnchor="middle">遠心力で粗骨材が</SvgText>
        <SvgText x={225} y={68} fontSize={8} fill={C.blue} textAnchor="middle">外周部へ移動する</SvgText>
        <SvgText x={225} y={102} fontSize={8} fill={C.gray} textAnchor="middle">余剰水は内面に</SvgText>
        <SvgText x={225} y={114} fontSize={8} fill={C.gray} textAnchor="middle">集まり除去する</SvgText>
        <SvgText x={150} y={164} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 断面内の品質は一様ではない</SvgText>
      </Svg>
    </Wrap>
  );
}

/** プレストレストコンクリートの原理（圧縮応力の導入で引張応力を相殺） */
export function PrestressIntroDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">プレストレスの原理</SvgText>
        <Path d="M 30 62 Q 150 86 270 62" stroke={C.dark} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.16} />
        <Arrow x1={150} y1={32} x2={150} y2={56} color={C.gray} w={2} />
        <SvgText x={150} y={26} fontSize={8} fill={C.gray} textAnchor="middle">荷重</SvgText>
        <SvgText x={270} y={66} fontSize={7.5} fill={C.red} textAnchor="end">下側に引張応力</SvgText>
        {[60, 110, 160, 210].map((x, i) => (
          <Arrow key={`l${i}`} x1={x} y1={74} x2={x - 13} y2={74} color={C.red} w={1.5} />
        ))}
        {[80, 130, 180, 230].map((x, i) => (
          <Arrow key={`r${i}`} x1={x} y1={74} x2={x + 13} y2={74} color={C.red} w={1.5} />
        ))}
        <Line x1={34} y1={102} x2={266} y2={102} stroke={C.orange} strokeWidth={3} />
        <SvgText x={150} y={118} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">PC鋼材の緊張力</SvgText>
        {[60, 110, 160, 210].map((x, i) => (
          <Arrow key={`li${i}`} x1={x - 13} y1={102} x2={x} y2={102} color={C.blue} w={1.7} />
        ))}
        {[80, 130, 180, 230].map((x, i) => (
          <Arrow key={`ri${i}`} x1={x + 13} y1={102} x2={x} y2={102} color={C.blue} w={1.7} />
        ))}
        <SvgText x={150} y={142} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">あらかじめ圧縮応力を導入</SvgText>
        <SvgText x={150} y={162} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 導入するのは引張ではなく圧縮応力</SvgText>
      </Svg>
    </Wrap>
  );
}

/** CFT（コンクリート充てん鋼管構造）における鋼管とコンクリートの相互作用 */
export function CFTCrossSection({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">CFTにおける鋼管とコンクリートの相互作用</SvgText>
        <Circle cx={100} cy={94} r={60} fill="none" stroke={C.gray} strokeWidth={10} />
        <Circle cx={100} cy={94} r={52} fill="#D7A86E" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={100} y={98} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">コンクリート</SvgText>
        <SvgText x={100} y={38} fontSize={8} fill={C.gray} textAnchor="middle" fontWeight="bold">鋼管</SvgText>
        <Arrow x1={100} y1={94} x2={148} y2={94} color={C.red} w={1.8} />
        <SvgText x={214} y={72} fontSize={7.5} fill={C.red}>コンクリートが膨らもうとする力</SvgText>
        <SvgText x={214} y={84} fontSize={7.5} fill={C.red}>→鋼管が拘束し強度・じん性が向上</SvgText>
        <Arrow x1={160} y1={132} x2={128} y2={114} color={C.blue} w={1.8} />
        <SvgText x={214} y={122} fontSize={7.5} fill={C.blue}>鋼管が座屈しようとする力</SvgText>
        <SvgText x={214} y={134} fontSize={7.5} fill={C.blue}>→コンクリートが内面を支える</SvgText>
        <SvgText x={150} y={164} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 互いの弱点を補い合う合理的な構造</SvgText>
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
