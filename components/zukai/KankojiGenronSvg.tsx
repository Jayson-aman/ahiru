import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 1級管工事施工管理技士「原論・電気・建築」科目(kj-genron-061〜240)専用の
 * SVG図解プリミティブ。
 * ベルヌーイの定理・NPSH／キャビテーション・Uマノメータ・エゼクタ・遠心ポンプ構造・
 * ポンプの並列直列運転・保護協調・高圧受変電設備・高調波・絶縁抵抗測定・
 * 漏電遮断器・電気計器の接続方法・力率改善の前後比較・鉄筋の付着定着・
 * 非常用発電機の負荷投入・音の合成・円管内の速度分布など、
 * 既存プリミティブ(ZukaiSvg/GasSvg/ShoboKisokSvg/ShoboKisodSvg/KozoSvg/
 * Nikkyu1KozoSvg/Ikkyu1KozoSvg/ConcreteXxxSvg/KenchikuDenkiSvg/KenchikuKuchoSvg)
 * では表現できない図解パターンのみを汎用パラメータ化コンポーネントとして追加する。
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
   1. ベルヌーイの定理（ベンチュリ管：絞りで流速↑→圧力↓）
   ══════════════════════════════════════════ */
export function BernoulliVenturi({ title = 'ベルヌーイの定理（ベンチュリ管）', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Path d="M 20 40 L 130 40 L 170 64 L 170 86 L 130 110 L 20 110 Z" fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        <Path d="M 170 64 L 280 64 L 280 86 L 170 86 Z" fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
        {/* 圧力計（広い部）: 高い液面 */}
        <Line x1={60} y1={40} x2={60} y2={10} stroke={C.gray} strokeWidth={1.4} />
        <Rect x={52} y={6} width={16} height={34} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.4} />
        <Rect x={52} y={16} width={16} height={24} fill={C.blue} opacity={0.4} />
        <SvgText x={60} y={2} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">p₁高</SvgText>
        {/* 圧力計（絞り部）: 低い液面 */}
        <Line x1={222} y1={64} x2={222} y2={20} stroke={C.gray} strokeWidth={1.4} />
        <Rect x={214} y={16} width={16} height={48} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.4} />
        <Rect x={214} y={46} width={16} height={18} fill={C.red} opacity={0.5} />
        <SvgText x={222} y={12} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">p₂低</SvgText>
        <Arrow x1={30} y1={75} x2={70} y2={75} color={C.green} w={2} />
        <SvgText x={50} y={30} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">v₁（遅い）</SvgText>
        <Arrow x1={190} y1={75} x2={240} y2={75} color={C.red} w={3} />
        <SvgText x={222} y={78} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">v₂（速い）</SvgText>
        <SvgText x={150} y={128} fontSize={10.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          z＋p／ρg＋v²／2g＝一定
        </SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          絞り部：流速↑（速度水頭↑）→ 圧力↓（圧力水頭↓）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2. 円管内の流速分布（層流＝放物線／乱流＝扁平）
   ══════════════════════════════════════════ */
export function PipeVelocityProfile({ title = '円管内の流速分布', note }: { title?: string; note?: string }) {
  const panel = (x: number, laminar: boolean) => {
    const col = laminar ? C.green : C.red;
    const cy0 = 24, cy1 = 112, cx = x + 60;
    const n = 7;
    return (
      <G key={laminar ? 'l' : 't'}>
        <Rect x={x} y={cy0} width={120} height={cy1 - cy0} fill="#FAFCFE" stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={cx} y={cy0 - 8} fontSize={10} fill={col} textAnchor="middle" fontWeight="bold">
          {laminar ? '層流（放物線分布）' : '乱流（扁平な分布）'}
        </SvgText>
        {Array.from({ length: n }).map((_, i) => {
          const y = cy0 + ((cy1 - cy0) * (i + 0.5)) / n;
          const frac = 1 - Math.abs((i + 0.5) / n - 0.5) * 2;
          const len = laminar ? 10 + frac * frac * 44 : 10 + Math.pow(frac, 0.3) * 44;
          return <Arrow key={i} x1={x + 10} y1={y} x2={x + 10 + len} y2={y} color={col} w={1.6} />;
        })}
        <SvgText x={cx} y={cy1 + 16} fontSize={9} fill={C.gray} textAnchor="middle">
          {laminar ? '中心流速＝平均流速の2倍' : '断面全体でほぼ均一'}
        </SvgText>
      </G>
    );
  };
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {panel(14, true)}
        {panel(166, false)}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   3. キャビテーション・NPSH（吸込み側の圧力低下と気泡発生）
   ══════════════════════════════════════════ */
export function CavitationNPSH({ title = 'キャビテーションとNPSH', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.7} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={20} y={40} width={90} height={50} fill="#E1F5FE" stroke={C.blue} strokeWidth={2} />
        <SvgText x={65} y={34} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">吸込み水槽</SvgText>
        <Line x1={110} y1={65} x2={170} y2={65} stroke={C.dark} strokeWidth={6} />
        <Circle cx={200} cy={65} r={26} fill="#FFF3E0" stroke={C.orange} strokeWidth={2.4} />
        <SvgText x={200} y={69} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">ポンプ</SvgText>
        {[[145, 60], [155, 70], [150, 50]].map((p, i) => (
          <Circle key={i} cx={p[0]} cy={p[1]} r={3.4} fill={C.red} opacity={0.75} />
        ))}
        <SvgText x={150} y={30} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">気泡発生（吸込み側で圧力が飽和蒸気圧以下に）</SvgText>
        <Arrow x1={230} y1={65} x2={268} y2={65} color={C.green} w={2.4} />
        <Rect x={16} y={108} width={268} height={34} fill="#F5F8FC" stroke="#E3EAF2" strokeWidth={1} rx={5} />
        <SvgText x={150} y={122} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          NPSHav（有効）＞NPSHreq（必要）を確保する
        </SvgText>
        <SvgText x={150} y={136} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          対策：吸込み揚程を小さく・吸込み管の損失を減らす・液温を下げる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   4. U字管マノメータ（圧力差と液柱高さ差）
   ══════════════════════════════════════════ */
export function UTubeManometer({ title = 'U字管マノメータ', note }: { title?: string; note?: string }) {
  const x0 = 90, x1 = 210, botY = 120, topY = 20, hDiff = 30;
  return (
    <Wrap ratio={1.76} title={title} note={note}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Path d={`M ${x0} ${topY} L ${x0} ${botY} Q ${x0} ${botY + 16} ${(x0 + x1) / 2} ${botY + 16} Q ${x1} ${botY + 16} ${x1} ${botY} L ${x1} ${topY}`}
          fill="none" stroke={C.dark} strokeWidth={2.4} />
        <Rect x={x0 - 10} y={botY - hDiff + 10} width={20} height={botY - (botY - hDiff + 10) + 16} fill={C.blue} opacity={0.45} />
        <Rect x={x1 - 10} y={botY - 10 + 10} width={20} height={16} fill={C.blue} opacity={0.45} />
        <Arrow x1={x0 - 26} y1={topY} x2={x0 - 26} y2={botY - hDiff + 10} color={C.red} w={1.8} />
        <SvgText x={x0 - 30} y={(topY + botY - hDiff + 10) / 2} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="end">p₁（高圧側）</SvgText>
        <Arrow x1={x1 + 26} y1={topY} x2={x1 + 26} y2={botY - 10 + 10} color={C.blue} w={1.8} />
        <SvgText x={x1 + 30} y={(topY + botY) / 2} fontSize={9} fill={C.blue} fontWeight="bold">p₂（低圧側）</SvgText>
        <Line x1={x0 - 10} y1={botY - hDiff + 10} x2={x1 + 10} y2={botY - hDiff + 10} stroke={C.gray} strokeWidth={1.2} strokeDasharray="4 3" />
        <Line x1={x0 - 10} y1={botY + 10} x2={x1 + 10} y2={botY + 10} stroke={C.gray} strokeWidth={1.2} strokeDasharray="4 3" />
        <Arrow x1={60} y1={botY - hDiff + 10} x2={60} y2={botY + 10} color={C.orange} w={1.6} />
        <SvgText x={56} y={botY - hDiff / 2 + 14} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="end">液柱差 h</SvgText>
        <SvgText x={150} y={150} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">p₁－p₂＝ρ・g・h（マノメータ液の密度ρ）</SvgText>
        <SvgText x={150} y={164} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 液柱差hのみで圧力差が求まる（管の太さ・形状は無関係）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   5. エゼクタ（噴射ポンプ：高速噴流が周囲の流体を吸い込む）
   ══════════════════════════════════════════ */
export function EjectorDiagram({ title = 'エゼクタ（噴射ポンプ）の原理', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Path d="M 16 54 L 90 54 L 130 70 L 280 70 L 280 96 L 130 96 L 90 112 L 16 112 Z" fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
        <Rect x={16} y={54} width={74} height={58} fill="none" stroke={C.blue} strokeWidth={2} />
        <Arrow x1={30} y1={83} x2={70} y2={83} color={C.red} w={3.2} />
        <SvgText x={50} y={46} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">駆動流体（高圧・高速）</SvgText>
        <Path d="M 90 54 L 20 30 L 90 112 Z" fill="none" />
        <Arrow x1={50} y1={28} x2={92} y2={60} color={C.green} w={2} />
        <SvgText x={40} y={20} fontSize={9} fill={C.green} fontWeight="bold">吸込み流体（周囲の圧力低下で吸引）</SvgText>
        <Circle cx={110} cy={83} r={5} fill={C.orange} />
        <SvgText x={110} y={70} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">ノズル先端で流速最大・圧力最小</SvgText>
        <Arrow x1={240} y1={83} x2={274} y2={83} color={C.purple} w={2.6} />
        <SvgText x={248} y={124} fontSize={9.5} fill={C.purple} fontWeight="bold" textAnchor="middle">混合後に減速し圧力回復</SvgText>
        <SvgText x={150} y={144} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 可動部がなく、真空ポンプの代わりにも使われる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   6. 遠心ポンプの構造（渦巻きポンプ／タービンポンプ）
   ══════════════════════════════════════════ */
export function CentrifugalPumpTypes({ title = '遠心ポンプの構造比較', note }: { title?: string; note?: string }) {
  const panel = (x: number, name: string, hasVane: boolean, col: string) => (
    <G key={name}>
      <Circle cx={x + 62} cy={70} r={56} fill="#FAFCFE" stroke={col} strokeWidth={2} />
      <Circle cx={x + 62} cy={70} r={20} fill="#FFF3E0" stroke={C.dark} strokeWidth={1.8} />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i * Math.PI) / 3;
        return <Line key={i} x1={x + 62 + 20 * Math.cos(a)} y1={70 + 20 * Math.sin(a)} x2={x + 62 + 44 * Math.cos(a)} y2={70 + 44 * Math.sin(a)} stroke={col} strokeWidth={2.2} />;
      })}
      {hasVane && (
        <Circle cx={x + 62} cy={70} r={50} fill="none" stroke={col} strokeWidth={1.4} strokeDasharray="3 3" />
      )}
      <SvgText x={x + 62} y={136} fontSize={10.5} fill={col} textAnchor="middle" fontWeight="bold">{name}</SvgText>
      <SvgText x={x + 62} y={150} fontSize={8.5} fill={C.gray} textAnchor="middle">
        {hasVane ? '案内羽根あり・高揚程向き' : '案内羽根なし・一般的'}
      </SvgText>
    </G>
  );
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        {panel(6, '渦巻きポンプ', false, C.blue)}
        {panel(166, 'タービンポンプ', true, C.orange)}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   7. ポンプの並列運転・直列運転（合成特性曲線）
   ══════════════════════════════════════════ */
export function PumpCombination({ mode = 'parallel', title, note }: { mode?: 'parallel' | 'series'; title?: string; note?: string }) {
  const single = 'M 46 112 Q 110 98 160 76 Q 210 54 268 30';
  const combined = mode === 'parallel'
    ? 'M 46 108 Q 150 92 268 42'
    : 'M 46 118 Q 90 70 134 24';
  return (
    <Wrap ratio={1.76} title={title ?? (mode === 'parallel' ? 'ポンプの並列運転（流量が加算）' : 'ポンプの直列運転（揚程が加算）')} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={40} y1={124} x2={286} y2={124} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={124} x2={40} y2={14} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={166} y={140} fontSize={9.5} fill={C.dark} textAnchor="middle">流量 Q →</SvgText>
        <SvgText x={10} y={66} fontSize={9.5} fill={C.dark}>揚程 H</SvgText>
        <Path d={single} stroke={C.gray} strokeWidth={2.2} fill="none" strokeDasharray="5 4" />
        <SvgText x={210} y={48} fontSize={9} fill={C.gray} fontWeight="bold">ポンプ1台の特性</SvgText>
        <Path d={combined} stroke={mode === 'parallel' ? C.blue : C.red} strokeWidth={2.8} fill="none" />
        <SvgText x={mode === 'parallel' ? 230 : 90} y={mode === 'parallel' ? 86 : 16} fontSize={9.5}
          fill={mode === 'parallel' ? C.blue : C.red} fontWeight="bold" textAnchor="middle">2台を{mode === 'parallel' ? '並列' : '直列'}運転</SvgText>
        <SvgText x={150} y={150 - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {mode === 'parallel' ? '同じ揚程で流量が各台の和に近づく（抵抗曲線との交点は単純2倍にならない）' : '同じ流量で揚程が各台の和になる'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   8. 保護協調（時間-電流特性カーブ、上位が遅く・下位が速く動作）
   ══════════════════════════════════════════ */
export function ProtectionCoordinationTCC({ title = '保護協調（時間-電流特性）', note }: { title?: string; note?: string }) {
  const curve = (off: number, col: string) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = i / 40;
      const y = 1 / (0.3 + x * 2.2);
      pts.push(`${50 + x * 220},${118 - y * 72 - off}`);
    }
    return pts.join(' L ');
  };
  return (
    <Wrap ratio={1.74} title={title} note={note}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={40} y1={124} x2={284} y2={124} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={124} x2={40} y2={16} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={163} y={140} fontSize={9.5} fill={C.dark} textAnchor="middle">電流（対数軸）→</SvgText>
        <SvgText x={10} y={66} fontSize={9.5} fill={C.dark}>動作時間</SvgText>
        <Path d={`M ${curve(26, C.blue)}`} stroke={C.blue} strokeWidth={2.6} fill="none" />
        <SvgText x={252} y={40} fontSize={9.5} fill={C.blue} fontWeight="bold">上位（主）遮断器：遅延時間を長く</SvgText>
        <Path d={`M ${curve(0, C.red)}`} stroke={C.red} strokeWidth={2.6} fill="none" />
        <SvgText x={252} y={104} fontSize={9.5} fill={C.red} fontWeight="bold">下位（分岐）遮断器：短時間で先に動作</SvgText>
        <SvgText x={150} y={154} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          故障点に近い下位側が先に遮断 → 停電範囲を最小化
        </SvgText>
        <SvgText x={150} y={168} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 曲線が交差すると上位側が先に動作し停電範囲が拡大する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   9. 高圧受変電設備（単線結線図の概要：受電→遮断器→変圧器→負荷）
   ══════════════════════════════════════════ */
export function HighVoltageSwitchgear({ title = '高圧受変電設備の単線結線図（概要）', note }: { title?: string; note?: string }) {
  const boxes: { x: number; label: string; sub?: string; color: string }[] = [
    { x: 6, label: 'VCB', sub: '受電用遮断器', color: C.blue },
    { x: 78, label: 'DS', sub: '断路器', color: C.gray },
    { x: 150, label: 'VT・CT', sub: '計器用変成器', color: C.purple },
    { x: 222, label: 'Tr', sub: '変圧器', color: C.orange },
  ];
  return (
    <Wrap ratio={1.76} title={title} note={note}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.gray} textAnchor="middle">電力会社側（高圧）</SvgText>
        <Line x1={150} y1={18} x2={150} y2={38} stroke={C.dark} strokeWidth={2} />
        {boxes.map((b, i) => (
          <G key={b.label}>
            <Rect x={b.x} y={38} width={66} height={34} fill="#FFFFFF" stroke={b.color} strokeWidth={2} rx={5} />
            <SvgText x={b.x + 33} y={56} fontSize={10} fill={b.color} fontWeight="bold" textAnchor="middle">{b.label}</SvgText>
            {b.sub ? <SvgText x={b.x + 33} y={68} fontSize={7.5} fill={C.gray} textAnchor="middle">{b.sub}</SvgText> : null}
          </G>
        ))}
        <Line x1={150} y1={55} x2={222} y2={55} stroke={C.dark} strokeWidth={2} />
        <Line x1={72} y1={55} x2={150} y2={55} stroke={C.dark} strokeWidth={2} />
        <Line x1={6} y1={55} x2={6} y2={55} stroke="none" />
        <Line x1={255} y1={72} x2={255} y2={100} stroke={C.dark} strokeWidth={2} />
        <Rect x={222} y={100} width={66} height={30} fill="#FFF3E0" stroke={C.red} strokeWidth={2} rx={5} />
        <SvgText x={255} y={119} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">低圧負荷</SvgText>
        <SvgText x={150} y={150} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          受電 → 保護・計測 → 変圧 → 低圧配電の順に構成される
        </SvgText>
        <SvgText x={150} y={164} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ DS（断路器）は無負荷状態でのみ開閉できる（負荷遮断不可）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   10. 高調波による波形のひずみ（基本波＋高調波）
   ══════════════════════════════════════════ */
export function HarmonicWaveform({ title = '高調波による波形のひずみ', note }: { title?: string; note?: string }) {
  const fund: string[] = [], dist: string[] = [];
  for (let i = 0; i <= 100; i++) {
    const t = (i / 100) * 2 * Math.PI;
    fund.push(`${40 + i * 2.3},${90 - Math.sin(t) * 56}`);
    const v = Math.sin(t) + 0.3 * Math.sin(3 * t);
    dist.push(`${40 + i * 2.3},${90 - v * 44}`);
  }
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Line x1={30} y1={90} x2={288} y2={90} stroke={C.dark} strokeWidth={1.4} />
        <Path d={`M ${fund.join(' L ')}`} stroke={C.light} strokeWidth={2} fill="none" strokeDasharray="4 3" />
        <SvgText x={260} y={36} fontSize={9} fill={C.gray} fontWeight="bold">基本波（正弦波）</SvgText>
        <Path d={`M ${dist.join(' L ')}`} stroke={C.red} strokeWidth={2.6} fill="none" />
        <SvgText x={254} y={118} fontSize={9} fill={C.red} fontWeight="bold">基本波＋第3高調波（ひずみ波）</SvgText>
        <SvgText x={150} y={140} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          インバータ等の非線形負荷が高調波電流を発生させる
        </SvgText>
        <SvgText x={150} y={154} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 高調波は過熱・誤動作・力率低下の原因になる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   11. 絶縁抵抗測定（メガーによる対地・線間測定）
   ══════════════════════════════════════════ */
export function InsulationResistanceTest({ title = '絶縁抵抗測定（メガー）', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Circle cx={70} cy={70} r={34} fill="#FFFFFF" stroke={C.dark} strokeWidth={2.4} />
        <SvgText x={70} y={66} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">絶縁</SvgText>
        <SvgText x={70} y={80} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">抵抗計</SvgText>
        <Line x1={104} y1={60} x2={180} y2={40} stroke={C.red} strokeWidth={2.2} />
        <SvgText x={150} y={30} fontSize={9} fill={C.red} fontWeight="bold">測定端子（L側）</SvgText>
        <Rect x={180} y={30} width={80} height={60} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={220} y={64} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">電動機・配線（被測定物）</SvgText>
        <Line x1={104} y1={82} x2={200} y2={118} stroke={C.green} strokeWidth={2.2} />
        <Line x1={200} y1={118} x2={260} y2={118} stroke={C.green} strokeWidth={2.2} />
        <Circle cx={260} cy={118} r={4} fill={C.green} />
        <Line x1={255} y1={122} x2={265} y2={122} stroke={C.green} strokeWidth={1.4} />
        <Line x1={257} y1={126} x2={263} y2={126} stroke={C.green} strokeWidth={1.2} />
        <SvgText x={220} y={134} fontSize={9} fill={C.green} fontWeight="bold">接地端子（E側／大地）</SvgText>
        <SvgText x={150} y={10} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          測定前に必ず回路を無電圧状態にする
        </SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 絶縁抵抗が低いほど漏電・感電の危険が高い
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   12. 漏電遮断器（低圧）：ZCTで零相電流を検出して遮断
   ══════════════════════════════════════════ */
export function EarthLeakageBreaker({ title = '漏電遮断器（低圧）の動作原理', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <SvgText x={16} y={30} fontSize={9} fill={C.dark} fontWeight="bold">電源</SvgText>
        <Line x1={34} y1={40} x2={100} y2={40} stroke={C.blue} strokeWidth={2.6} />
        <Line x1={34} y1={70} x2={100} y2={70} stroke={C.blue} strokeWidth={2.6} />
        <Circle cx={120} cy={55} r={30} fill="none" stroke={C.purple} strokeWidth={2.6} />
        <SvgText x={120} y={20} fontSize={9} fill={C.purple} fontWeight="bold" textAnchor="middle">ZCT（零相変流器）</SvgText>
        <Line x1={140} y1={40} x2={200} y2={40} stroke={C.blue} strokeWidth={2.6} />
        <Line x1={140} y1={70} x2={200} y2={70} stroke={C.blue} strokeWidth={2.6} />
        <Rect x={200} y={30} width={60} height={50} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={230} y={59} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">負荷</SvgText>
        <Path d="M 230 80 Q 236 96 226 100 Q 240 104 222 118" stroke={C.red} strokeWidth={1.8} fill="none" />
        <SvgText x={246} y={110} fontSize={8} fill={C.red} fontWeight="bold">地絡電流</SvgText>
        <Arrow x1={120} y1={85} x2={120} y2={110} color={C.red} w={1.8} />
        <Rect x={92} y={110} width={56} height={24} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={120} y={127} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">検出→遮断</SvgText>
        <SvgText x={150} y={150} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 往復電流の差（零相電流）がゼロでなくなると動作する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   13. 電気計器の接続方法（電流計＝直列・電圧計＝並列）
   ══════════════════════════════════════════ */
export function MeterConnectionBasic({ title = '電流計・電圧計の接続方法', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Circle cx={30} cy={70} r={16} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
        <SvgText x={30} y={74} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">V</SvgText>
        <Line x1={30} y1={54} x2={30} y2={30} stroke={C.dark} strokeWidth={2} />
        <Line x1={30} y1={30} x2={270} y2={30} stroke={C.dark} strokeWidth={2} />
        <Line x1={30} y1={86} x2={30} y2={110} stroke={C.dark} strokeWidth={2} />
        <Line x1={30} y1={110} x2={270} y2={110} stroke={C.dark} strokeWidth={2} />
        <Line x1={270} y1={30} x2={270} y2={110} stroke={C.dark} strokeWidth={2} />
        <Circle cx={140} cy={30} r={15} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={140} y={34} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">A</SvgText>
        <Rect x={190} y={50} width={40} height={60} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={210} y={84} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">負荷</SvgText>
        <SvgText x={64} y={46} fontSize={9} fill={C.blue} fontWeight="bold">電流計Aは回路に「直列」に挿入</SvgText>
        <SvgText x={64} y={100} fontSize={9} fill={C.green} fontWeight="bold">電圧計Vは測定区間に「並列」に接続</SvgText>
        <SvgText x={150} y={138} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          電流計は内部抵抗が小さく、電圧計は内部抵抗が大きい
        </SvgText>
        <SvgText x={150} y={152} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 電流計を並列に繋ぐと大電流で焼損するおそれがある
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   14. 力率改善の前後比較（電力三角形：無効電力の減少）
   ══════════════════════════════════════════ */
export function PowerTriangleBeforeAfter({
  before, after, qc, title = '力率改善の電力三角形（コンデンサ容量）', note,
}: { before: { p: string; q: string; s: string }; after?: { q: string; s: string }; qc: string; title?: string; note?: string }) {
  const ox = 44, oy = 120;
  const qH = 86, pW = 190;
  const afterQH = after ? qH * 0.42 : qH;
  return (
    <Wrap ratio={1.76} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={ox} y1={oy} x2={ox + pW} y2={oy} stroke={C.green} strokeWidth={3} />
        <SvgText x={ox + pW / 2} y={oy + 16} fontSize={10.5} fill={C.green} fontWeight="bold" textAnchor="middle">有効電力 P＝{before.p}</SvgText>
        <Line x1={ox + pW} y1={oy} x2={ox + pW} y2={oy - qH} stroke={C.light} strokeWidth={2.2} strokeDasharray="5 4" />
        <SvgText x={ox + pW + 6} y={oy - qH / 2} fontSize={9.5} fill={C.light} fontWeight="bold">改善前Q＝{before.q}</SvgText>
        <Line x1={ox} y1={oy} x2={ox + pW} y2={oy - qH} stroke={C.light} strokeWidth={2} strokeDasharray="5 4" />
        <Line x1={ox + pW} y1={oy} x2={ox + pW} y2={oy - afterQH} stroke={C.red} strokeWidth={3} />
        <SvgText x={ox + pW + 6} y={oy - afterQH - 4} fontSize={10} fill={C.red} fontWeight="bold">改善後Q＝{after ? after.q : '0'}</SvgText>
        <Line x1={ox} y1={oy} x2={ox + pW} y2={oy - afterQH} stroke={C.blue} strokeWidth={3} />
        <SvgText x={ox + pW / 2 - 10} y={oy - afterQH / 2 - 8} fontSize={10} fill={C.blue} fontWeight="bold">S＝{after ? after.s : before.s}</SvgText>
        <Arrow x1={ox + pW} y1={oy - qH} x2={ox + pW} y2={oy - afterQH + 4} color={C.orange} w={2.4} />
        <SvgText x={ox + pW + 44} y={oy - (qH + afterQH) / 2} fontSize={10.5} fill={C.orange} fontWeight="bold">Qc＝{qc}</SvgText>
        <SvgText x={150} y={146} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          Qc＝Q改善前－Q改善後（進相コンデンサが打ち消す無効電力）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   15. 鉄筋の付着・定着（引き抜きに抵抗する付着応力と定着長さ）
   ══════════════════════════════════════════ */
export function RebarAnchorage({ title = '鉄筋の付着・定着', note }: { title?: string; note?: string }) {
  const x0 = 60, x1 = 240, y = 76;
  return (
    <Wrap ratio={1.9} title={title} note={note}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Rect x={20} y={40} width={260} height={72} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.8} />
        <SvgText x={150} y={32} fontSize={9} fill={C.gray} textAnchor="middle">コンクリート</SvgText>
        <Line x1={x0} y1={y} x2={x1} y2={y} stroke={C.dark} strokeWidth={6} />
        {Array.from({ length: 8 }).map((_, i) => {
          const x = x0 + ((x1 - x0) * (i + 0.5)) / 8;
          const up = i % 2 === 0;
          return <Arrow key={i} x1={x} y1={up ? y - 20 : y + 20} x2={x} y2={up ? y - 4 : y + 4} color={C.orange} w={1.6} />;
        })}
        <SvgText x={150} y={y - 28} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">付着応力τ（周面に分散して抵抗）</SvgText>
        <Arrow x1={x1 + 20} y1={y} x2={x1 - 10} y2={y} color={C.red} w={2.6} />
        <SvgText x={x1 + 24} y={y + 4} fontSize={9.5} fill={C.red} fontWeight="bold">引張力（抜け出そうとする）</SvgText>
        <Line x1={x0} y1={y + 36} x2={x1} y2={y + 36} stroke={C.gray} strokeWidth={1.2} />
        <SvgText x={150} y={y + 50} fontSize={10} fill={C.gray} fontWeight="bold" textAnchor="middle">定着長さ（付着力の総和＝引張力に必要な長さ）</SvgText>
        <SvgText x={150} y={146} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 定着長さが不足すると鉄筋が抜け出し、強度が発揮できない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   16. 非常用発電機の負荷投入（始動時の突入電流と許容容量）
   ══════════════════════════════════════════ */
export function GeneratorStartingLoad({ title = '非常用発電機の負荷投入と突入電流', note }: { title?: string; note?: string }) {
  const bars = [
    { label: '定常負荷', v: 40, color: C.blue },
    { label: '電動機始動時\n（突入電流）', v: 100, color: C.red },
    { label: '発電機の\n許容容量', v: 110, color: C.green },
  ];
  const baseY = 128, maxH = 96;
  return (
    <Wrap ratio={1.76} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={30} y1={baseY} x2={286} y2={baseY} stroke={C.dark} strokeWidth={1.6} />
        {bars.map((b, i) => {
          const x = 46 + i * 84;
          const h = (b.v / 110) * maxH;
          return (
            <G key={b.label}>
              <Rect x={x} y={baseY - h} width={56} height={h} fill={b.color} opacity={0.82} rx={3} />
              <SvgText x={x + 28} y={baseY - h - 6} fontSize={9.5} fill={b.color} fontWeight="bold" textAnchor="middle">{b.v}</SvgText>
              {b.label.split('\n').map((ln, j) => (
                <SvgText key={j} x={x + 28} y={baseY + 14 + j * 11} fontSize={8.5} fill={C.dark} textAnchor="middle">{ln}</SvgText>
              ))}
            </G>
          );
        })}
        <SvgText x={150} y={10} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          電動機の始動電流は定格電流の数倍に達する
        </SvgText>
        <SvgText x={150} y={24} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 発電機容量は定常負荷でなく「始動時の突入電流」で決める
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   17. 騒音の合成（同一レベルの音源が重なる・対数加算）
   ══════════════════════════════════════════ */
export function SoundLevelAdd({ sources, totalLabel, title = '騒音の合成（対数加算）', note }:
  { sources: { label: string; db: number }[]; totalLabel: string; title?: string; note?: string }) {
  const x0 = 26, x1 = 282, base = 118, maxDb = 100;
  const px = (db: number) => ((db - 40) / (maxDb - 40)) * (x1 - x0) + x0;
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={x0} y1={base} x2={x1} y2={base} stroke={C.dark} strokeWidth={1.6} />
        {[40, 60, 80, 100].map(t => (
          <G key={t}>
            <Line x1={px(t)} y1={base} x2={px(t)} y2={base + 6} stroke={C.gray} strokeWidth={1.2} />
            <SvgText x={px(t)} y={base + 18} fontSize={8.5} fill={C.gray} textAnchor="middle">{t}dB</SvgText>
          </G>
        ))}
        {sources.map((sr, i) => {
          const y = 26 + i * 24;
          return (
            <G key={sr.label}>
              <Rect x={x0} y={y} width={px(sr.db) - x0} height={16} fill={C.blue} opacity={0.6} rx={3} />
              <SvgText x={px(sr.db) + 6} y={y + 12} fontSize={9} fill={C.blue} fontWeight="bold">{sr.label}：{sr.db}dB</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={base + 34} fontSize={10.5} fill={C.red} textAnchor="middle" fontWeight="bold">{totalLabel}</SvgText>
        <SvgText x={150} y={base + 48} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ dBは対数尺度。レベルを単純に足し算しない（L＋10log₁₀n）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8, borderWidth: 1, borderColor: '#E3EAF2' },
  title: { fontSize: 12.5, fontWeight: '800', color: C.dark, marginBottom: 4 },
  note: { fontSize: 11, color: C.gray, textAlign: 'center', marginTop: 4 },
});
