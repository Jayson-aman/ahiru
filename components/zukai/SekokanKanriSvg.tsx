import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G, Polygon } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級建築施工管理技士「施工管理法」(subject: 'kanri') 専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（ZukaiSvg / GasSvg / Nikkyu1SekouSvg）で表現しづらい、
 * ネットワーク工程表の日程計算・EVM・PERT・バナナ曲線・コスト構造などをここに追加する。
 */

const PURPLE = '#6A1B9A';

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * ネットワーク工程表の1作業について、EST（最早開始）→EFT（最早終了）と、
 * LFT（最遅終了）または後続作業のEST（最早開始）との差からTF／FFを計算して示す。
 */
export function FloatTimelineDiagram({
  label = '作業',
  est,
  duration,
  target,
  mode,
  note,
  title,
}: {
  label?: string;
  est: number;
  duration: number;
  /** TFモード：LFT（最遅終了時刻）／FFモード：後続作業のEST（最早開始時刻） */
  target: number;
  mode: 'TF' | 'FF';
  note?: string;
  title?: string;
}) {
  const eft = est + duration;
  const float = target - eft;
  const span = Math.max(target, eft) + 2;
  const x0 = 20, x1 = 280;
  const px = (v: number) => x0 + (v / span) * (x1 - x0);
  const barY = 54, barH = 20;
  const H = 150;
  const floatLabel = mode === 'TF' ? 'トータルフロート（TF）' : 'フリーフロート（FF）';
  const targetLabel = mode === 'TF' ? 'LFT（最遅終了）' : '後続作業のEST（最早開始）';
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {label}：EST={est}日・所要={duration}日
        </SvgText>
        <Line x1={x0} y1={barY + barH + 18} x2={x1} y2={barY + barH + 18} stroke={C.light} strokeWidth={1} />
        <Rect x={px(est)} y={barY} width={px(eft) - px(est)} height={barH} fill={C.blue} opacity={0.85} rx={3} />
        <SvgText x={(px(est) + px(eft)) / 2} y={barY + barH / 2 + 4} fontSize={9} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">
          {duration}日
        </SvgText>
        <Line x1={px(est)} y1={barY - 6} x2={px(est)} y2={barY + barH + 6} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={px(est)} y={barY - 10} fontSize={8.5} fill={C.gray} textAnchor="middle">EST={est}</SvgText>
        <Line x1={px(eft)} y1={barY - 6} x2={px(eft)} y2={barY + barH + 6} stroke={C.blue} strokeWidth={1.3} strokeDasharray="2 2" />
        <SvgText x={px(eft)} y={barY - 10} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">EFT={eft}</SvgText>

        <Line x1={px(target)} y1={barY - 6} x2={px(target)} y2={barY + barH + 6} stroke={C.red} strokeWidth={1.3} strokeDasharray="2 2" />
        <SvgText x={px(target)} y={barY + barH + 32} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          {targetLabel}={target}
        </SvgText>

        {float > 0 ? (
          <G>
            <Rect x={px(eft)} y={barY} width={px(target) - px(eft)} height={barH} fill={C.orange} opacity={0.35} rx={3} />
            <Arrow x1={px(eft) + 2} y1={barY + barH + 18} x2={px(target) - 2} y2={barY + barH + 18} color={C.orange} w={1.6} />
          </G>
        ) : null}

        <SvgText x={150} y={barY + barH + 54} fontSize={10} fill={C.dark} textAnchor="middle">
          {floatLabel} ＝ {targetLabel.split('（')[0]} － EFT ＝ {target} － {eft}
        </SvgText>
        <SvgText x={150} y={H - 14} fontSize={14} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ＝ {float}日
        </SvgText>
        {note ? (
          <SvgText x={150} y={H - 1} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** バナナ曲線（出来高累計曲線のS字形を、最早／最遅の帯で挟んで進捗を判定する） */
export function BananaCurveDiagram({
  verdict = 'normal',
  note,
  title,
}: { verdict?: 'ahead' | 'behind' | 'normal'; note?: string; title?: string }) {
  const early = 'M30,140 C90,138 130,60 160,36 C190,16 230,10 280,8';
  const late = 'M30,140 C110,139 170,110 220,60 C250,30 270,16 280,8';
  const actual =
    verdict === 'ahead'
      ? 'M30,140 C80,135 110,70 150,40 C190,14 240,9 280,8'
      : verdict === 'behind'
      ? 'M30,140 C120,139 190,118 230,80 C255,52 270,24 280,8'
      : 'M30,140 C100,136 150,88 185,48 C215,22 250,14 280,8';
  const vColor = verdict === 'ahead' ? C.blue : verdict === 'behind' ? C.red : C.green;
  const vLabel = verdict === 'ahead' ? '上方限界超過＝進みすぎ' : verdict === 'behind' ? '下方限界割れ＝遅延' : '許容範囲内＝正常';
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={28} y1={140} x2={28} y2={6} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={28} y1={140} x2={286} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={14} y={76} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 14 76)">出来高（％）</SvgText>
        <SvgText x={160} y={154} fontSize={9} fill={C.dark} textAnchor="middle">工期（％）</SvgText>
        <Path d={early} stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 3" fill="none" />
        <Path d={late} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 3" fill="none" />
        <Path d={actual} stroke={vColor} strokeWidth={3} fill="none" />
        <SvgText x={236} y={30} fontSize={8} fill={C.blue}>上方限界</SvgText>
        <SvgText x={236} y={66} fontSize={8} fill={C.red}>下方限界</SvgText>
        <SvgText x={150} y={166} fontSize={10.5} fill={vColor} textAnchor="middle" fontWeight="bold">{vLabel}</SvgText>
        {note ? (
          <SvgText x={150} y={16} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** EVM（アーンド・バリュー・マネジメント）：PV・EV・ACの3本のバーとCV/SV/CPI/SPIを示す */
export function EVMDiagram({
  pv,
  ev,
  ac,
  note,
  title,
}: { pv: number; ev: number; ac: number; note?: string; title?: string }) {
  const max = Math.max(pv, ev, ac) * 1.15;
  const barMax = 150;
  const px = (v: number) => (v / max) * barMax;
  const cv = ev - ac;
  const sv = ev - pv;
  const cpi = (ev / ac).toFixed(2);
  const spi = (ev / pv).toFixed(2);
  const rows = [
    { k: 'PV（計画価値）', v: pv, col: C.gray },
    { k: 'EV（出来高価値）', v: ev, col: C.blue },
    { k: 'AC（実コスト）', v: ac, col: C.orange },
  ];
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        {rows.map((r, i) => {
          const y = 14 + i * 26;
          return (
            <G key={r.k}>
              <SvgText x={8} y={y + 14} fontSize={9} fill={r.col} fontWeight="bold">{r.k}</SvgText>
              <Rect x={118} y={y} width={px(r.v)} height={18} fill={r.col} opacity={0.85} rx={3} />
              <SvgText x={118 + px(r.v) + 6} y={y + 14} fontSize={9.5} fill={C.dark}>{r.v}万円</SvgText>
            </G>
          );
        })}
        <Line x1={10} y1={96} x2={290} y2={96} stroke={C.light} strokeWidth={1} />
        <SvgText x={150} y={112} fontSize={9.5} fill={C.dark} textAnchor="middle">
          CV＝EV－AC＝{cv}万円　　SV＝EV－PV＝{sv}万円
        </SvgText>
        <SvgText x={150} y={130} fontSize={9.5} fill={C.dark} textAnchor="middle">
          CPI＝EV／AC＝{cpi}　　SPI＝EV／PV＝{spi}
        </SvgText>
        <SvgText x={150} y={150} fontSize={10.5} fill={Number(spi) < 1 || Number(cpi) < 1 ? C.red : C.green} textAnchor="middle" fontWeight="bold">
          {Number(spi) < 1 ? '⚠ SPI＜1＝工程は遅延' : 'SPI≧1＝工程は順調'}
          {Number(cpi) < 1 ? '／CPI＜1＝コスト超過' : '／CPI≧1＝コスト良好'}
        </SvgText>
        {note ? (
          <SvgText x={150} y={180} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 工期とコストの関係（最適工期）：直接費↑・間接費↓を合計した総費用がU字型になり最小点が最適工期となる */
export function OptimalDurationCurve({
  note,
  title,
}: { note?: string; title?: string }) {
  const direct = 'M50,30 C90,34 140,60 260,132';
  const indirect = 'M50,138 C120,120 180,80 260,36';
  const total = 'M50,100 C90,76 130,62 160,62 C190,62 230,88 260,116';
  return (
    <Wrap ratio={1.78} title={title}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Line x1={40} y1={148} x2={280} y2={148} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={148} x2={40} y2={14} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={162} fontSize={9.5} fill={C.dark} textAnchor="middle">工期（短い←　　→長い）</SvgText>
        <SvgText x={16} y={80} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 16 80)">費用</SvgText>
        <Path d={direct} stroke={C.blue} strokeWidth={2} fill="none" />
        <SvgText x={262} y={128} fontSize={8.5} fill={C.blue}>直接費</SvgText>
        <Path d={indirect} stroke={C.green} strokeWidth={2} fill="none" />
        <SvgText x={262} y={32} fontSize={8.5} fill={C.green}>間接費</SvgText>
        <Path d={total} stroke={C.red} strokeWidth={3} fill="none" />
        <Circle cx={160} cy={62} r={4.5} fill={C.red} />
        <Line x1={160} y1={62} x2={160} y2={148} stroke={C.red} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={160} y={54} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">最適工期（総費用最小）</SvgText>
        {note ? (
          <SvgText x={160} y={10} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** PERT3点見積り：楽観値a・最頻値m・悲観値bから期待所要日数tE＝(a+4m+b)/6を求める */
export function ThreePointEstimateDiagram({
  a,
  m,
  b,
  note,
  title,
}: { a: number; m: number; b: number; note?: string; title?: string }) {
  const tE = (a + 4 * m + b) / 6;
  const span = b - a || 1;
  const x0 = 20, x1 = 280;
  const px = (v: number) => x0 + ((v - a) / span) * (x1 - x0);
  const baseY = 100;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={x0} y1={baseY} x2={x1} y2={baseY} stroke={C.dark} strokeWidth={1.6} />
        <Polygon points={`${px(a)},${baseY} ${px(m)},${30} ${px(b)},${baseY}`} fill={C.blue} opacity={0.18} stroke={C.blue} strokeWidth={1.6} />
        {[{ v: a, label: `楽観値 a=${a}`, col: C.green }, { v: m, label: `最頻値 m=${m}（重み4）`, col: C.blue }, { v: b, label: `悲観値 b=${b}`, col: C.red }].map((p, i) => (
          <G key={i}>
            <Line x1={px(p.v)} y1={baseY} x2={px(p.v)} y2={p.v === m ? 30 : baseY - 10} stroke={p.col} strokeWidth={1.6} />
            <SvgText x={px(p.v)} y={baseY + 16} fontSize={8.5} fill={p.col} textAnchor="middle" fontWeight="bold">{p.label}</SvgText>
          </G>
        ))}
        <Line x1={px(tE)} y1={baseY} x2={px(tE)} y2={48} stroke={C.orange} strokeWidth={2} strokeDasharray="3 2" />
        <SvgText x={px(tE)} y={40} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">tE</SvgText>
        <SvgText x={150} y={140} fontSize={10} fill={C.dark} textAnchor="middle">
          tE＝(a＋4m＋b)／6＝({a}＋4×{m}＋{b})／6
        </SvgText>
        <SvgText x={150} y={162} fontSize={15} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ＝ {tE}日
        </SvgText>
        {note ? (
          <SvgText x={150} y={182} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 工事価格の構成：直接工事費＋間接工事費＝工事原価、＋一般管理費等＝工事価格という入れ子構造を示す */
export function CostStructureDiagram({
  note,
  title,
}: { note?: string; title?: string }) {
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Rect x={16} y={10} width={268} height={168} fill="none" stroke={C.gray} strokeWidth={1.6} strokeDasharray="4 3" rx={5} />
        <SvgText x={150} y={24} fontSize={9.5} fill={C.gray} textAnchor="middle" fontWeight="bold">工事価格</SvgText>
        <Rect x={28} y={34} width={244} height={118} fill="none" stroke={C.blue} strokeWidth={1.8} rx={5} />
        <SvgText x={150} y={48} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">工事原価</SvgText>
        <Rect x={40} y={58} width={108} height={44} fill={C.green} opacity={0.85} rx={4} />
        <SvgText x={94} y={76} fontSize={9.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">直接工事費</SvgText>
        <SvgText x={94} y={90} fontSize={7.5} fill="#FFFFFF" textAnchor="middle">材料費・労務費・外注費</SvgText>
        <Rect x={156} y={58} width={108} height={44} fill={C.orange} opacity={0.85} rx={4} />
        <SvgText x={210} y={74} fontSize={9.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">間接工事費</SvgText>
        <SvgText x={210} y={88} fontSize={7.5} fill="#FFFFFF" textAnchor="middle">共通仮設費＋現場管理費</SvgText>
        <SvgText x={150} y={118} fontSize={8.5} fill={C.dark} textAnchor="middle">現場労働者の賃金は「直接工事費」側に含まれる</SvgText>
        <SvgText x={150} y={136} fontSize={8.5} fill={C.dark} textAnchor="middle">現場管理費 ≠ 一般管理費（本社経費等）</SvgText>
        <Rect x={100} y={158} width={100} height={24} fill={PURPLE} opacity={0.85} rx={4} />
        <SvgText x={150} y={173} fontSize={9} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">一般管理費等</SvgText>
        {note ? (
          <SvgText x={150} y={16} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 損益分岐点：固定費・変動費・完成工事高の関係から損益分岐点となる完成工事高を求める */
export function BreakEvenChart({
  fixedCost,
  variableRate,
  note,
  title,
}: { fixedCost: number; variableRate: number; note?: string; title?: string }) {
  const bep = fixedCost / (1 - variableRate);
  const xMax = bep * 1.6;
  const yMax = bep * 1.15;
  const x0 = 36, x1 = 282, y0 = 150, y1 = 14;
  const px = (v: number) => x0 + (v / xMax) * (x1 - x0);
  const py = (v: number) => y0 - (v / yMax) * (y0 - y1);
  const totalCostAt = (sales: number) => fixedCost + sales * variableRate;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={x0} y1={y0} x2={x0} y2={y1} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={166} fontSize={9} fill={C.dark} textAnchor="middle">完成工事高</SvgText>
        <SvgText x={16} y={82} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 16 82)">費用・売上高</SvgText>
        {/* 売上高線 y=x */}
        <Line x1={px(0)} y1={py(0)} x2={px(xMax)} y2={py(xMax)} stroke={C.blue} strokeWidth={2} />
        <SvgText x={px(xMax) - 6} y={py(xMax) - 6} fontSize={8} fill={C.blue} textAnchor="end">完成工事高</SvgText>
        {/* 総費用線 */}
        <Line x1={px(0)} y1={py(totalCostAt(0))} x2={px(xMax)} y2={py(totalCostAt(xMax))} stroke={C.red} strokeWidth={2} />
        <SvgText x={px(xMax) - 6} y={py(totalCostAt(xMax)) + 12} fontSize={8} fill={C.red} textAnchor="end">総費用（固定費＋変動費）</SvgText>
        {/* 固定費線 */}
        <Line x1={px(0)} y1={py(fixedCost)} x2={px(xMax)} y2={py(fixedCost)} stroke={C.gray} strokeWidth={1.3} strokeDasharray="3 2" />
        <SvgText x={px(0) + 2} y={py(fixedCost) - 4} fontSize={7.5} fill={C.gray}>固定費{fixedCost}万円</SvgText>
        {/* 損益分岐点 */}
        <Circle cx={px(bep)} cy={py(bep)} r={5} fill={C.orange} />
        <Line x1={px(bep)} y1={py(bep)} x2={px(bep)} y2={y0} stroke={C.orange} strokeWidth={1.3} strokeDasharray="3 2" />
        <SvgText x={px(bep)} y={y0 + 14} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">損益分岐点</SvgText>
        <SvgText x={150} y={178} fontSize={10} fill={C.dark} textAnchor="middle">
          固定費÷(1－変動費率)＝{fixedCost}÷(1－{variableRate})＝{Math.round(bep)}万円
        </SvgText>
        {note ? (
          <SvgText x={150} y={28} fontSize={8} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** X̄-R管理図の管理限界線：中心線CLにA2×R̄を加減してUCL・LCLを求める */
export function ControlLimitDiagram({
  cl,
  rBar,
  a2,
  note,
  title,
}: { cl: number; rBar: number; a2: number; note?: string; title?: string }) {
  const delta = a2 * rBar;
  const ucl = cl + delta;
  const lcl = cl - delta;
  const y0 = 150, y1 = 20;
  const span = (ucl - lcl) * 1.6;
  const py = (v: number) => y0 - ((v - (cl - span / 2)) / span) * (y0 - y1);
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={40} y1={py(ucl)} x2={270} y2={py(ucl)} stroke={C.red} strokeWidth={2} />
        <SvgText x={274} y={py(ucl) + 4} fontSize={8.5} fill={C.red}>UCL={ucl.toFixed(2)}</SvgText>
        <Line x1={40} y1={py(cl)} x2={270} y2={py(cl)} stroke={C.blue} strokeWidth={2} strokeDasharray="5 3" />
        <SvgText x={274} y={py(cl) + 4} fontSize={8.5} fill={C.blue}>CL={cl.toFixed(1)}</SvgText>
        <Line x1={40} y1={py(lcl)} x2={270} y2={py(lcl)} stroke={C.green} strokeWidth={2} />
        <SvgText x={274} y={py(lcl) + 4} fontSize={8.5} fill={C.green}>LCL={lcl.toFixed(2)}</SvgText>
        <Arrow x1={40} y1={py(cl)} x2={40} y2={py(ucl)} color={C.orange} w={1.4} />
        <SvgText x={44} y={(py(cl) + py(ucl)) / 2} fontSize={7.5} fill={C.orange}>+A2×R̄</SvgText>
        <Arrow x1={40} y1={py(cl)} x2={40} y2={py(lcl)} color={C.orange} w={1.4} />
        <SvgText x={44} y={(py(cl) + py(lcl)) / 2} fontSize={7.5} fill={C.orange}>−A2×R̄</SvgText>
        <SvgText x={150} y={175} fontSize={10} fill={C.dark} textAnchor="middle">
          A2×R̄＝{a2}×{rBar}＝{delta.toFixed(2)}
        </SvgText>
        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 現場の指揮命令・連絡の階層図（元請トップ→実務管理者→下請窓口など） */
export function OrgHierarchyDiagram({
  levels,
  note,
  title,
}: { levels: { name: string; duty: string; color?: string }[]; note?: string; title?: string }) {
  const pal = [C.blue, C.green, C.orange, C.red];
  const H = 36 + levels.length * 36 + (note ? 20 : 4);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {levels.map((lv, i) => {
          const y = 12 + i * 36;
          const col = lv.color ?? pal[i % pal.length];
          return (
            <G key={lv.name}>
              <Rect x={20} y={y} width={132} height={28} fill={col} opacity={0.9} rx={4} />
              <SvgText x={86} y={y + 18} fontSize={9.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{lv.name}</SvgText>
              <SvgText x={158} y={y + 18} fontSize={8.5} fill={C.dark}>{lv.duty}</SvgText>
              {i < levels.length - 1 && <Arrow x1={86} y1={y + 28} x2={86} y2={y + 34} color={C.gray} w={1.6} />}
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
