import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';
import { C, PanelsRow } from './KenchikuKuchoSvg';

/**
 * 1級管工事施工管理技士「空調設備」科目専用の追加SVG図解部品。
 * KenchikuKuchoSvg.tsx / GasSvg.tsx の汎用プリミティブで表現しきれない
 * 特有の図解パターン（PMV-PPD曲線、相似法則、逆還水配管、
 * コールド/ホットアイル、2方弁/3方弁、2〜4管式、乱流/層流、
 * 誘引ユニット、ポンプ並列/直列運転）をここに追加する。
 */

function Wrap({ children, ratio = 1.8, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 440, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/* ══════════════════════════════════════════════════════════
   1. PMV（予測平均温冷感）とPPD（予測不満足者率）のU字曲線
   ══════════════════════════════════════════════════════════ */

export function PMVCurve({ title = 'PMVとPPDの関係', note }: { title?: string; note?: string }) {
  const PX0 = 34, PX1 = 288, PY0 = 18, PY1 = 140;
  const px = (pmv: number) => PX0 + ((pmv + 3) / 6) * (PX1 - PX0);
  const ppd = (pmv: number) => 100 - 95 * Math.exp(-(0.03353 * pmv ** 4 + 0.2179 * pmv ** 2));
  const py = (p: number) => PY1 - (p / 100) * (PY1 - PY0);
  const pts: string[] = [];
  for (let pmv = -3; pmv <= 3.001; pmv += 0.2) pts.push(`${px(pmv)},${py(ppd(pmv))}`);
  return (
    <Wrap ratio={300 / 170} title={title} note={note}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Arrow x1={PX0} y1={PY1} x2={PX1 + 6} y2={PY1} color={C.dark} w={1.4} />
        <Arrow x1={PX0} y1={PY1} x2={PX0} y2={PY0 - 4} color={C.dark} w={1.4} />
        <SvgText x={PX1 + 2} y={PY1 + 15} fontSize={9} fill={C.dark} textAnchor="end">PMV（温冷感）</SvgText>
        <SvgText x={PX0 - 2} y={PY0 - 6} fontSize={9} fill={C.dark}>PPD[%]</SvgText>
        {[-3, -2, -1, 0, 1, 2, 3].map(v => (
          <SvgText key={v} x={px(v)} y={PY1 + 14} fontSize={8} fill={C.gray} textAnchor="middle">{v}</SvgText>
        ))}
        <Path d={`M ${pts.join(' L ')}`} stroke={C.blue} strokeWidth={2.4} fill="none" />
        <Line x1={px(0)} y1={PY1} x2={px(0)} y2={py(ppd(0))} stroke={C.orange} strokeWidth={1.4} strokeDasharray="4 3" />
        <Circle cx={px(0)} cy={py(ppd(0))} r={3.6} fill={C.red} stroke="#FFFFFF" strokeWidth={1} />
        <SvgText x={px(0) + 6} y={py(ppd(0)) - 6} fontSize={9} fill={C.red} fontWeight="bold">PMV=0 → PPD≒5%</SvgText>
        <SvgText x={px(-2.6)} y={py(70)} fontSize={8.5} fill={C.blue}>寒い側</SvgText>
        <SvgText x={px(2.0)} y={py(70)} fontSize={8.5} fill={C.blue}>暑い側</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   2. 送風機・ポンプの相似法則（回転数と風量・圧力・軸動力の関係）
   ══════════════════════════════════════════════════════════ */

export function AffinityLawChart({
  title = '送風機・ポンプの相似法則',
  note = '⚠ 軸動力は回転数の3乗に比例するため、回転数を少し落とすだけで動力は大きく下がる',
  speedRatio = 0.8,
}: { title?: string; note?: string; speedRatio?: number }) {
  const rows = [
    { label: '風量 Q', exp: 1, color: C.blue },
    { label: '圧力(揚程) P,H', exp: 2, color: C.orange },
    { label: '軸動力 L', exp: 3, color: C.red },
  ];
  const H = 190, barY1 = 150, top = 30;
  const barMaxW = 230;
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          回転数比 n = {speedRatio}（基準=1.0との比較）
        </SvgText>
        {rows.map((r, i) => {
          const y = top + i * 38;
          const ratio = speedRatio ** r.exp;
          return (
            <G key={r.label}>
              <SvgText x={12} y={y + 14} fontSize={9} fill={r.color} fontWeight="bold">{r.label}</SvgText>
              <Rect x={90} y={y} width={barMaxW} height={14} fill="#F5F8FC" rx={3} />
              <Rect x={90} y={y} width={barMaxW} height={14} fill={r.color} opacity={0.25} rx={3} />
              <Rect x={90} y={y} width={barMaxW * ratio} height={14} fill={r.color} opacity={0.88} rx={3} />
              <SvgText x={90 + barMaxW + 6} y={y + 12} fontSize={9} fill={r.color} fontWeight="bold">
                n^{r.exp}＝{ratio.toFixed(2)}
              </SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={barY1 + 10} fontSize={8.5} fill={C.gray} textAnchor="middle">
          （薄色＝n=1.0の基準値、濃色＝回転数をn倍にしたときの値）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   3. 直接還水方式と逆還水方式（リバースリターン）
   ══════════════════════════════════════════════════════════ */

export function ReverseReturnSection({ title = '直接還水方式と逆還水方式（リバースリターン）', note }:
  { title?: string; note?: string }) {
  const branch = (x: number, label: string) => (
    <G key={x}>
      <Rect x={x - 12} y={30} width={24} height={16} fill="#FFFFFF" stroke={C.green} strokeWidth={1.6} rx={3} />
      <SvgText x={x} y={24} fontSize={7} fill={C.green} textAnchor="middle">{label}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={300 / 190} title={title} note={note}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        {/* 直接還水方式（悪例）：近い枝ほど還りが短く偏流しやすい */}
        <SvgText x={10} y={16} fontSize={9.5} fill={C.red} fontWeight="bold">直接還水方式（偏流が生じやすい）</SvgText>
        <Rect x={10} y={30} width={26} height={18} fill="#FFEBEE" stroke={C.red} strokeWidth={1.8} rx={3} />
        <SvgText x={23} y={42} fontSize={6.5} fill={C.red} textAnchor="middle">熱源</SvgText>
        <Line x1={36} y1={38} x2={260} y2={38} stroke={C.red} strokeWidth={2.2} />
        {[90, 160, 230].map(x => branch(x, '負荷'))}
        <Line x1={102} y1={46} x2={102} y2={60} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={172} y1={46} x2={172} y2={60} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={242} y1={46} x2={242} y2={60} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={102} y1={60} x2={36} y2={60} stroke={C.red} strokeWidth={2.2} />
        <Line x1={172} y1={60} x2={36} y2={60} stroke={C.red} strokeWidth={2.2} />
        <Line x1={242} y1={60} x2={36} y2={60} stroke={C.red} strokeWidth={2.2} />
        <Arrow x1={36} y1={60} x2={20} y2={60} color={C.red} w={1.8} />
        <SvgText x={102} y={76} fontSize={7} fill={C.gray} textAnchor="middle">還水：短い</SvgText>
        <SvgText x={242} y={76} fontSize={7} fill={C.gray} textAnchor="middle">還水：長い→抵抗大</SvgText>
        <SvgText x={150} y={92} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">
          近い枝ほど総延長が短く流量が偏る（遠い枝は水量不足）
        </SvgText>

        {/* 逆還水方式（良例）：各枝の往き+還りの総延長をほぼ均等化 */}
        <SvgText x={10} y={116} fontSize={9.5} fill={C.green} fontWeight="bold">逆還水方式（リバースリターン）</SvgText>
        <Rect x={10} y={130} width={26} height={18} fill="#E8F5E9" stroke={C.green} strokeWidth={1.8} rx={3} />
        <SvgText x={23} y={142} fontSize={6.5} fill={C.green} textAnchor="middle">熱源</SvgText>
        <Line x1={36} y1={138} x2={260} y2={138} stroke={C.green} strokeWidth={2.2} />
        {[90, 160, 230].map(x => branch(x + 0, '負荷'))}
        <Line x1={102} y1={146} x2={102} y2={178} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={172} y1={146} x2={172} y2={168} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={242} y1={146} x2={242} y2={158} stroke={C.gray} strokeWidth={1.6} />
        <Line x1={102} y1={178} x2={272} y2={178} stroke={C.green} strokeWidth={2.2} />
        <Line x1={172} y1={168} x2={272} y2={168} stroke={C.green} strokeWidth={2.2} />
        <Line x1={242} y1={158} x2={272} y2={158} stroke={C.green} strokeWidth={2.2} />
        <Line x1={272} y1={178} x2={272} y2={158} stroke={C.green} strokeWidth={2.2} />
        <SvgText x={102} y={190} fontSize={7} fill={C.gray} textAnchor="middle">還水：長く回す</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   4. データセンターのコールドアイル／ホットアイル分離
   ══════════════════════════════════════════════════════════ */

export function ColdHotAisleSection({ title = 'コールドアイル・ホットアイル分離', note }:
  { title?: string; note?: string }) {
  return (
    <Wrap ratio={300 / 170} title={title} note={note}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={20} y={20} width={100} height={70} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.6} />
        <SvgText x={70} y={14} fontSize={8} fill={C.gray} textAnchor="middle">ラック列A（背面）</SvgText>
        <Rect x={180} y={20} width={100} height={70} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.6} />
        <SvgText x={230} y={14} fontSize={8} fill={C.gray} textAnchor="middle">ラック列B（背面）</SvgText>
        <Rect x={120} y={20} width={60} height={70} fill="#FFEBEE" opacity={0.7} />
        <SvgText x={150} y={58} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">ホット</SvgText>
        <SvgText x={150} y={70} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">アイル</SvgText>
        <Arrow x1={150} y1={20} x2={150} y2={4} color={C.red} w={1.8} />
        <SvgText x={150} y={0} fontSize={7.5} fill={C.red} textAnchor="middle">CRAC還気へ</SvgText>

        <Rect x={0} y={95} width={20} height={0} fill="none" />
        <Rect x={20} y={95} width={100} height={60} fill="#E3F2FD" opacity={0.0} />
        <Rect x={0} y={95} width={40} height={60} fill="#E3F2FD" opacity={0.7} />
        <Rect x={260} y={95} width={40} height={60} fill="#E3F2FD" opacity={0.7} />
        <Rect x={40} y={95} width={220} height={16} fill="#E3F2FD" />
        <SvgText x={150} y={107} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">コールドアイル（OAフロア・パンチングタイル）</SvgText>
        <Arrow x1={70} y1={130} x2={70} y2={95} color={C.blue} w={1.6} />
        <Arrow x1={230} y1={130} x2={230} y2={95} color={C.blue} w={1.6} />
        <Rect x={0} y={130} width={300} height={30} fill="#CFD8DC" />
        <SvgText x={150} y={149} fontSize={8} fill={C.dark} textAnchor="middle">CRAC（冷却機）：給気チャンバ（OAフロア下）</SvgText>
        <SvgText x={150} y={166} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">
          給気と排気の気流混合を防ぎ、過剰な送風量を抑制する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   5. 二方弁・三方弁の流量制御方式比較
   ══════════════════════════════════════════════════════════ */

export function ValveTypeCompare({ title = '二方弁方式と三方弁方式', note }: { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={138} H={128}
      panels={[
        {
          label: '二方弁方式', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 16} y={44} width={w - 56} height={16} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.8} />
              <SvgText x={x + (w - 40) / 2 + 16} y={56} fontSize={7} fill={C.blue} textAnchor="middle">コイル</SvgText>
              <Rect x={x + w - 36} y={42} width={16} height={20} fill={C.blue} opacity={0.3} stroke={C.blue} strokeWidth={1.6} />
              <SvgText x={x + w - 28} y={56} fontSize={6.5} fill={C.blue} textAnchor="middle">弁</SvgText>
              <Arrow x1={x + 6} y1={52} x2={x + 14} y2={52} color={C.blue} w={1.6} />
              <SvgText x={x + w / 2} y={92} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">コイル流量を直接増減</SvgText>
              <SvgText x={x + w / 2} y={105} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">変流量方式→搬送動力を削減</SvgText>
            </G>
          ),
        },
        {
          label: '三方弁方式', color: C.orange,
          render: (x, w) => (
            <G>
              <Rect x={x + 16} y={30} width={w - 56} height={16} fill="#FFFFFF" stroke={C.orange} strokeWidth={1.8} />
              <SvgText x={x + (w - 40) / 2 + 16} y={42} fontSize={7} fill={C.orange} textAnchor="middle">コイル</SvgText>
              <Path d={`M ${x + 20},62 L ${x + w - 24},62`} stroke={C.gray} strokeWidth={1.6} strokeDasharray="3 2" fill="none" />
              <SvgText x={x + w / 2} y={74} fontSize={7} fill={C.gray} textAnchor="middle">バイパス管</SvgText>
              <Rect x={x + w - 36} y={38} width={16} height={16} fill={C.orange} opacity={0.3} stroke={C.orange} strokeWidth={1.6} />
              <SvgText x={x + w / 2} y={96} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">コイル/バイパスへ配分</SvgText>
              <SvgText x={x + w / 2} y={109} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">ポンプ流量はほぼ一定（定流量）</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   6. 冷温水配管：2管式・3管式・4管式の比較
   ══════════════════════════════════════════════════════════ */

export function PipeSystemThreeWay({ title = '冷温水配管方式：2管式・3管式・4管式', note }:
  { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={96} H={132}
      panels={[
        {
          label: '2管式', color: C.purple,
          render: (x, w) => (
            <G>
              <Line x1={x + 10} y1={48} x2={x + w - 10} y2={48} stroke={C.purple} strokeWidth={3} />
              <SvgText x={x + w / 2} y={40} fontSize={6.5} fill={C.purple} textAnchor="middle">共用（往還各1本）</SvgText>
              <SvgText x={x + w / 2} y={100} fontSize={7} fill={C.gray} textAnchor="middle">同時冷暖房：不可</SvgText>
            </G>
          ),
        },
        {
          label: '3管式', color: C.orange,
          render: (x, w) => (
            <G>
              <Line x1={x + 10} y1={38} x2={x + w - 10} y2={38} stroke={C.blue} strokeWidth={2.4} />
              <Line x1={x + 10} y1={48} x2={x + w - 10} y2={48} stroke={C.red} strokeWidth={2.4} />
              <Line x1={x + 10} y1={60} x2={x + w - 10} y2={60} stroke={C.purple} strokeWidth={2.4} />
              <SvgText x={x + w / 2} y={30} fontSize={6.5} fill={C.gray} textAnchor="middle">往き2本＋還り共用1本</SvgText>
              <SvgText x={x + w / 2} y={100} fontSize={7} fill={C.gray} textAnchor="middle">同時可だが混合損失あり</SvgText>
            </G>
          ),
        },
        {
          label: '4管式', color: C.blue,
          render: (x, w) => (
            <G>
              <Line x1={x + 10} y1={32} x2={x + w - 10} y2={32} stroke={C.blue} strokeWidth={2.4} />
              <Line x1={x + 10} y1={42} x2={x + w - 10} y2={42} stroke={C.blue} strokeWidth={1.8} strokeDasharray="3 2" />
              <Line x1={x + 10} y1={56} x2={x + w - 10} y2={56} stroke={C.red} strokeWidth={2.4} />
              <Line x1={x + 10} y1={66} x2={x + w - 10} y2={66} stroke={C.red} strokeWidth={1.8} strokeDasharray="3 2" />
              <SvgText x={x + w / 2} y={100} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">同時冷暖房・混合損失なし</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   7. クリーンルームの気流方式：乱流方式と層流方式
   ══════════════════════════════════════════════════════════ */

export function CleanroomFlowCompare({ title = 'クリーンルームの気流方式：乱流と層流', note }:
  { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={132} H={132}
      panels={[
        {
          label: '乱流方式（非一方向流）', color: C.orange,
          render: (x, w) => (
            <G>
              <Rect x={x + 14} y={28} width={w - 28} height={60} fill="#FFFFFF" stroke={C.orange} strokeWidth={1.6} />
              {[0, 1, 2].map(i => (
                <Path key={i} d={`M ${x + 24 + i * 30},34 q 10,20 -6,34 q -10,10 6,20`} stroke={C.orange} strokeWidth={1.6} fill="none" />
              ))}
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">混合・希釈で清浄度維持</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7} fill={C.gray} textAnchor="middle">清浄度要求が緩い室向け</SvgText>
            </G>
          ),
        },
        {
          label: '層流方式（一方向流）', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 14} y={28} width={w - 28} height={60} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} />
              {[0, 1, 2, 3].map(i => (
                <Arrow key={i} x1={x + 26 + i * 24} y1={34} x2={x + 26 + i * 24} y2={82} color={C.blue} w={1.6} />
              ))}
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">一方向のピストン流</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">高清浄度だが風量・動力大</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

/* ══════════════════════════════════════════════════════════
   8. 誘引ユニット方式の仕組み
   ══════════════════════════════════════════════════════════ */

export function InductionUnitSection({ title = '誘引ユニット方式の仕組み', note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={280 / 160} title={title} note={note}>
      <Svg viewBox="0 0 280 160" width="100%" height="100%">
        <Rect x={16} y={60} width={248} height={60} fill="#FAFCFE" stroke={C.dark} strokeWidth={1.6} />
        <Rect x={20} y={70} width={28} height={28} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} />
        <SvgText x={34} y={66} fontSize={7} fill={C.blue} textAnchor="middle">一次空気</SvgText>
        <Path d="M 48 80 L 68 80 L 68 86 L 76 84 L 68 82 L 68 88" fill={C.blue} stroke={C.blue} strokeWidth={1.2} />
        <SvgText x={62} y={76} fontSize={6.5} fill={C.blue} textAnchor="middle">ノズル</SvgText>
        <Path d="M 76 68 Q 110 60 150 84 Q 110 108 76 100" stroke={C.purple} strokeWidth={1.6} fill="none" strokeDasharray="3 2" />
        <Arrow x1={78} y1={100} x2={90} y2={92} color={C.purple} w={1.4} />
        <SvgText x={110} y={56} fontSize={7} fill={C.purple} textAnchor="middle">誘引作用（二次空気を引き込む）</SvgText>
        <Rect x={150} y={70} width={30} height={28} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} />
        <SvgText x={165} y={66} fontSize={7} fill={C.orange} textAnchor="middle">冷温水コイル</SvgText>
        <Arrow x1={180} y1={84} x2={240} y2={84} color={C.dark} w={1.8} />
        <SvgText x={210} y={78} fontSize={7} fill={C.dark}>室内へ給気</SvgText>
        <Rect x={190} y={122} width={40} height={14} fill="#FFFFFF" stroke={C.green} strokeWidth={1.6} />
        <SvgText x={210} y={132} fontSize={6.5} fill={C.green} textAnchor="middle">ドレン配管</SvgText>
        <Arrow x1={210} y1={120} x2={210} y2={136} color={C.green} w={1.4} />
        <SvgText x={140} y={150} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 冷却時はコイルで結露するためドレン配管が必要
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════════════════════
   9. ポンプの並列運転と直列運転
   ══════════════════════════════════════════════════════════ */

export function PumpSeriesParallelCompare({ title = 'ポンプの並列運転と直列運転', note }:
  { title?: string; note?: string }) {
  return (
    <PanelsRow title={title} note={note} panelW={132} H={130}
      panels={[
        {
          label: '並列運転', color: C.blue,
          render: (x, w) => (
            <G>
              <Rect x={x + 20} y={34} width={30} height={20} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={4} />
              <Rect x={x + 20} y={62} width={30} height={20} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={4} />
              <SvgText x={x + 35} y={48} fontSize={7} fill={C.blue} textAnchor="middle">P1</SvgText>
              <SvgText x={x + 35} y={76} fontSize={7} fill={C.blue} textAnchor="middle">P2</SvgText>
              <Arrow x1={x + 50} y1={44} x2={x + 86} y2={44} color={C.blue} w={1.6} />
              <Arrow x1={x + 50} y1={72} x2={x + 86} y2={72} color={C.blue} w={1.6} />
              <Line x1={x + 86} y1={44} x2={x + 86} y2={72} stroke={C.blue} strokeWidth={1.8} />
              <Arrow x1={x + 86} y1={58} x2={x + 104} y2={58} color={C.blue} w={1.8} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">同一揚程で流量が合成</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7} fill={C.gray} textAnchor="middle">流量を増やす目的</SvgText>
            </G>
          ),
        },
        {
          label: '直列運転', color: C.orange,
          render: (x, w) => (
            <G>
              <Rect x={x + 16} y={48} width={30} height={20} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} rx={4} />
              <Rect x={x + 60} y={48} width={30} height={20} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} rx={4} />
              <SvgText x={x + 31} y={62} fontSize={7} fill={C.orange} textAnchor="middle">P1</SvgText>
              <SvgText x={x + 75} y={62} fontSize={7} fill={C.orange} textAnchor="middle">P2</SvgText>
              <Arrow x1={x + 46} y1={58} x2={x + 58} y2={58} color={C.orange} w={1.6} />
              <Arrow x1={x + 90} y1={58} x2={x + 108} y2={58} color={C.orange} w={1.8} />
              <SvgText x={x + w / 2} y={100} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">同一流量で揚程が合成</SvgText>
              <SvgText x={x + w / 2} y={112} fontSize={7} fill={C.gray} textAnchor="middle">揚程を増やす目的</SvgText>
            </G>
          ),
        },
      ]}
    />
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, padding: 10, marginTop: 8,
    borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 4 },
  note: { fontSize: 11, color: '#E65100', fontWeight: '700', marginTop: 6, textAlign: 'center' },
});
