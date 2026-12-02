import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級建設機械施工管理技士「施工管理法」(subject: 'sekou', id prefix: ks-sekou) 専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / SekokanKanriSvg / DenkisekouSekouSvg / KankojiSekouSvg /
 * Nikkyu1SekouSvg）で表現しづらい、災害比率のピラミッド、4M分析、OC曲線、工程能力指数（Cp/Cpk）、
 * 資格区分のスケール、クレーンの定格荷重と作業半径の関係、斜線式工程表などをここに追加する。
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

/** 汎用の段階ピラミッド（ハインリッヒの法則やバードの法則など、件数比率で段を重ねる図に用いる） */
export function PyramidLevels({
  rows,
  note,
  title,
}: { rows: { label: string; n: string; color: string; w: number }[]; note?: string; title?: string }) {
  const rowH = 36;
  const H = 12 + rows.length * rowH + (note ? 34 : 14);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {rows.map((r, i) => {
          const y = 8 + i * rowH;
          const x = 150 - r.w / 2;
          return (
            <G key={r.label}>
              <Rect x={x} y={y} width={r.w} height={rowH - 6} fill={r.color} opacity={0.86} rx={4} />
              <SvgText x={150} y={y + (rowH - 6) / 2 - 1} fontSize={10} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {r.label}
              </SvgText>
              <SvgText x={150} y={y + (rowH - 6) / 2 + 12} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
                {r.n}
              </SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 10} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 4M等の要因分析（Man/Machine/Material/Method、Man/Machine/Media/Management など）を4つの箱で示す */
export function FourMDiagram({
  items,
  note,
  title,
}: { items: { key: string; label: string; desc: string }[]; note?: string; title?: string }) {
  const cols = 2;
  const cellW = 142, cellH = 58, gap = 8;
  const rows = Math.ceil(items.length / cols);
  const H = 8 + rows * (cellH + gap) + (note ? 26 : 6);
  const pal = [C.blue, C.green, C.orange, C.red, PURPLE];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {items.map((it, i) => {
          const col = i % cols, row = Math.floor(i / cols);
          const x = 8 + col * (cellW + gap);
          const y = 8 + row * (cellH + gap);
          const c = pal[i % pal.length];
          return (
            <G key={it.key}>
              <Rect x={x} y={y} width={cellW} height={cellH} fill="#FFFFFF" stroke={c} strokeWidth={1.8} rx={6} />
              <Rect x={x} y={y} width={cellW} height={19} fill={c} rx={6} />
              <Rect x={x} y={y + 11} width={cellW} height={8} fill={c} />
              <SvgText x={x + cellW / 2} y={y + 13} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{it.key}</SvgText>
              <SvgText x={x + 8} y={y + 34} fontSize={8.5} fill={c} fontWeight="bold">{it.label}</SvgText>
              <SvgText x={x + 8} y={y + 48} fontSize={7.5} fill={C.dark}>{it.desc}</SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 抜取検査のOC曲線：不良率に対する合格確率の減少カーブと、生産者危険・消費者危険の位置を示す */
export function OCCurveDiagram({ note, title }: { note?: string; title?: string }) {
  const x0 = 40, x1 = 280, y0 = 150, y1 = 20;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={x0} y1={y0} x2={x0} y2={y1} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={168} fontSize={9.5} fill={C.dark} textAnchor="middle">ロット不良率 p →</SvgText>
        <SvgText x={14} y={80} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 14 80)">合格確率 L(p)</SvgText>
        <Path d="M 40 26 C 90 28 120 50 150 90 C 180 128 220 142 280 148" stroke={C.blue} strokeWidth={2.6} fill="none" />
        <Line x1={90} y1={y0} x2={90} y2={34} stroke={C.green} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={90} y={18} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">良品ロット</SvgText>
        <SvgText x={90} y={y0 + 14} fontSize={7.5} fill={C.green} textAnchor="middle">生産者危険α</SvgText>
        <Line x1={220} y1={y0} x2={220} y2={140} stroke={C.red} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={220} y={128} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">不良ロット</SvgText>
        <SvgText x={220} y={y0 + 14} fontSize={7.5} fill={C.red} textAnchor="middle">消費者危険β</SvgText>
        <SvgText x={150} y={178} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ サンプルサイズ・合格判定個数が変われば曲線の形も変わる'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 工程能力指数Cp・Cpk：規格限界SL・SUの間に分布を置き、かたより（シフト）の有無でCpkがCpより小さくなることを示す */
export function CpCpkDiagram({
  biased = false,
  note,
  title,
}: { biased?: boolean; note?: string; title?: string }) {
  const y0 = 140, top = 22;
  const slX = 70, suX = 240;
  const centerX = biased ? 190 : (slX + suX) / 2;
  const bell = (cx: number) => `M ${cx - 55} ${y0} Q ${cx - 20} ${top} ${cx} ${top} Q ${cx + 20} ${top} ${cx + 55} ${y0}`;
  return (
    <Wrap ratio={300 / 190} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <Line x1={30} y1={y0} x2={280} y2={y0} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={slX} y1={y0 + 6} x2={slX} y2={18} stroke={C.red} strokeWidth={1.8} strokeDasharray="4 3" />
        <SvgText x={slX} y={14} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">SL</SvgText>
        <Line x1={suX} y1={y0 + 6} x2={suX} y2={18} stroke={C.red} strokeWidth={1.8} strokeDasharray="4 3" />
        <SvgText x={suX} y={14} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">SU</SvgText>
        <Path d={bell(centerX)} stroke={C.blue} strokeWidth={2.4} fill="#1E5FBE" fillOpacity={0.14} />
        <Line x1={centerX} y1={y0} x2={centerX} y2={top} stroke={C.blue} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={(slX + suX) / 2} y1={y0} x2={(slX + suX) / 2} y2={top} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={150} y={y0 + 24} fontSize={9.5} fill={C.dark} textAnchor="middle">Cp＝(SU－SL)／6σ</SvgText>
        <SvgText x={150} y={y0 + 42} fontSize={9.5} fill={biased ? C.red : C.green} textAnchor="middle" fontWeight="bold">
          {biased ? 'かたより（シフト）あり → Cpk ＜ Cp' : 'かたよりなし → Cpk ＝ Cp'}
        </SvgText>
        {note ? (
          <SvgText x={150} y={y0 + 60} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 荷重・重量等の規模に応じた資格区分（特別教育／技能講習／免許）を帯で示す */
export function QualificationScaleDiagram({
  unit,
  segments,
  note,
  title,
}: { unit: string; segments: { label: string; range: string; color: string }[]; note?: string; title?: string }) {
  const n = segments.length;
  const segW = 258 / n;
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">{unit}に応じた資格区分</SvgText>
        <Line x1={20} y1={60} x2={278} y2={60} stroke={C.dark} strokeWidth={1.6} />
        {segments.map((sg, i) => {
          const x = 20 + i * segW;
          return (
            <G key={i}>
              <Rect x={x + 2} y={34} width={segW - 4} height={52} fill={sg.color} opacity={0.86} rx={4} />
              <SvgText x={x + segW / 2} y={55} fontSize={9} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{sg.label}</SvgText>
              <SvgText x={x + segW / 2} y={76} fontSize={7.8} fill="#FFFFFF" textAnchor="middle">{sg.range}</SvgText>
              {i > 0 && <Line x1={x} y1={28} x2={x} y2={92} stroke={C.dark} strokeWidth={1} strokeDasharray="2 2" />}
            </G>
          );
        })}
        <Arrow x1={20} y1={102} x2={278} y2={102} color={C.gray} w={1.4} />
        <SvgText x={150} y={118} fontSize={8.5} fill={C.gray} textAnchor="middle">規模が大きいほど必要な資格のレベルも上がる</SvgText>
        {note ? (
          <SvgText x={150} y={H - 10} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 移動式クレーンの定格荷重と作業半径の関係：半径が大きくなるほど転倒モーメントが増し定格荷重は小さくなる */
export function CraneLoadRadiusCurve({ note, title }: { note?: string; title?: string }) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={40} y1={140} x2={280} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={140} x2={40} y2={20} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={156} fontSize={9.5} fill={C.dark} textAnchor="middle">作業半径 →</SvgText>
        <SvgText x={14} y={80} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 14 80)">定格荷重</SvgText>
        <Path d="M 48 28 C 90 40 120 70 160 100 C 200 124 240 134 272 138" stroke={C.red} strokeWidth={2.8} fill="none" />
        <Circle cx={66} cy={34} r={4} fill={C.blue} />
        <SvgText x={100} y={30} fontSize={8} fill={C.blue} textAnchor="middle">半径小→荷重大</SvgText>
        <Circle cx={258} cy={136} r={4} fill={C.green} />
        <SvgText x={222} y={126} fontSize={8} fill={C.green} textAnchor="middle">半径大→荷重小</SvgText>
        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">転倒モーメントが一定になる関係</SvgText>
        <SvgText x={150} y={164} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ 作業半径にかかわらず定格荷重が一定という記述は誤り'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 斜線式（座標式）工程表：横軸に工期、縦軸に工事区間（距離）をとり、斜線の勾配で施工速度を示す */
export function DistanceTimeChart({ note, title }: { note?: string; title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 177" width="100%" height="100%">
        <Line x1={40} y1={140} x2={280} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={140} x2={40} y2={20} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={156} fontSize={9.5} fill={C.dark} textAnchor="middle">工期（横軸）→</SvgText>
        <SvgText x={14} y={80} fontSize={9} fill={C.dark} textAnchor="middle" transform="rotate(-90 14 80)">工事区間・距離（縦軸）</SvgText>
        <Path d="M 48 128 L 150 70 L 180 70 L 272 30" stroke={C.blue} strokeWidth={2.8} fill="none" />
        <SvgText x={90} y={92} fontSize={8} fill={C.blue} fontWeight="bold" transform="rotate(-24 90 92)">勾配＝施工速度</SvgText>
        <Rect x={150} y={62} width={30} height={16} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.2} rx={3} />
        <SvgText x={165} y={73} fontSize={7} fill={C.orange} textAnchor="middle" fontWeight="bold">停止</SvgText>
        <SvgText x={210} y={48} fontSize={8} fill={C.green} fontWeight="bold" transform="rotate(-27 210 48)">傾き急＝速い</SvgText>
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">トンネル・道路等の線状工事に適する</SvgText>
        <SvgText x={150} y={170} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ 線状工事には使えないという記述は正反対の誤り'}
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
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 4 },
});
