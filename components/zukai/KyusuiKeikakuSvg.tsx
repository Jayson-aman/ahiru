import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/** 給水装置工事主任技術者「給水装置計画論」専用のカラーパレット */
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

/* ============================================================
 * 1. 受水槽・高置水槽の容量比率図
 *    計画1日使用水量(100%)に対する各水槽の容量割合を帯グラフで示す
 * ========================================================== */
export function TankRatioDiagram({
  title,
  dailyValue,
  dailyLabel = '計画1日使用水量',
  unit = 'm³/日',
  tanks,
}: {
  title?: string;
  dailyValue: number;
  dailyLabel?: string;
  unit?: string;
  tanks: { label: string; ratioText: string; value: number; color?: string }[];
}) {
  const pal = [C.blue, C.orange, C.purple, C.green];
  const barX = 18, barW = 230;
  const rowH = 28;
  const topH = 42;
  const H = topH + tanks.length * rowH + 16;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {dailyLabel}＝{dailyValue}{unit}（100%）
        </SvgText>
        <Rect x={barX} y={20} width={barW} height={16} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} rx={3} />
        {tanks.map((t, i) => {
          const w = Math.max(8, Math.min(barW, (t.value / dailyValue) * barW));
          const y = topH + i * rowH;
          const col = t.color ?? pal[i % pal.length];
          return (
            <G key={t.label + i}>
              <Rect x={barX} y={y} width={barW} height={18} fill="#F5F5F5" stroke={C.light} strokeWidth={1} rx={3} />
              <Rect x={barX} y={y} width={w} height={18} fill={col} opacity={0.85} rx={3} />
              <SvgText x={barX + 5} y={y + 13} fontSize={7.5} fill={w > 70 ? '#FFFFFF' : C.dark} fontWeight="bold">
                {t.label}（{t.ratioText}）
              </SvgText>
              <SvgText x={barX + barW + 8} y={y + 13} fontSize={8.5} fill={col} fontWeight="bold">
                {t.value}{unit}
              </SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={H - 5} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 受水槽は日量の4〜6割、高置水槽は1割程度が目安
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. 所要水頭の内訳と配水管水頭の比較図
 *    積み上げ棒(所要水頭)と配水管水頭を並べ、余裕・不足を示す
 * ========================================================== */
export function HeadCompareDiagram({
  title,
  segments,
  available,
  availableLabel = '配水管の水頭',
  totalLabel = '所要水頭',
  unit = 'm',
}: {
  title?: string;
  segments: { label: string; value: number; color?: string }[];
  available?: number;
  availableLabel?: string;
  totalLabel?: string;
  unit?: string;
}) {
  const total = segments.reduce((sum, x) => sum + x.value, 0);
  const maxV = Math.max(total, available ?? 0, 0.001) * 1.15;
  const baseY = 156, topY = 26;
  const scale = (baseY - topY) / maxV;
  const barW = 64;
  const xL = available !== undefined ? 46 : 118;
  const xR = 192;
  const pal = [C.blue, C.orange, C.green, C.purple, C.gray];
  let acc = 0;
  const segRects = segments.map((seg, i) => {
    const h = Math.max(1, seg.value * scale);
    const y = baseY - (acc + seg.value) * scale;
    acc += seg.value;
    const col = seg.color ?? pal[i % pal.length];
    return <Rect key={i} x={xL} y={y} width={barW} height={h} fill={col} opacity={0.85} stroke="#FFFFFF" strokeWidth={1} />;
  });
  const availH = available !== undefined ? Math.max(1, available * scale) : 0;
  const margin = available !== undefined ? available - total : undefined;
  const ok = margin !== undefined ? margin >= 0 : true;
  const H = 182;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={24} y1={baseY} x2={276} y2={baseY} stroke={C.dark} strokeWidth={1.4} />
        {segRects}
        <Rect x={xL} y={topY} width={barW} height={baseY - topY} fill="none" stroke={C.dark} strokeWidth={1} opacity={0.2} />
        <SvgText x={xL + barW / 2} y={baseY + 14} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{totalLabel}</SvgText>
        <SvgText
          x={xL + barW / 2}
          y={Math.max(topY + 10, baseY - total * scale - 6)}
          fontSize={9}
          fill={C.dark}
          fontWeight="bold"
          textAnchor="middle"
        >
          {Math.round(total * 100) / 100}{unit}
        </SvgText>
        {available !== undefined ? (
          <G>
            <Rect x={xR} y={baseY - availH} width={barW} height={availH} fill="#CFE3FB" stroke={C.blue} strokeWidth={1.6} />
            <SvgText x={xR + barW / 2} y={baseY + 14} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">{availableLabel}</SvgText>
            <SvgText x={xR + barW / 2} y={Math.max(topY + 10, baseY - availH - 6)} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">
              {available}{unit}
            </SvgText>
            <Line x1={xL} y1={baseY - availH} x2={xR + barW} y2={baseY - availH} stroke={C.red} strokeWidth={1.3} strokeDasharray="4 3" />
          </G>
        ) : null}
        <SvgText x={150} y={H - 6} fontSize={9.5} fill={margin === undefined ? C.gray : ok ? C.green : C.red} textAnchor="middle" fontWeight="bold">
          {margin === undefined
            ? `⚠ ${totalLabel}の各要素を積み上げて合計する`
            : ok
              ? `⚠ 余裕水頭 約${Math.abs(margin).toFixed(1)}${unit} → 給水可能`
              : `⚠ 約${Math.abs(margin).toFixed(1)}${unit}不足 → 給水不可（口径見直し）`}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. 増圧ポンプ揚程の算定図（積み上げ－吸込側水頭＝揚程）
 * ========================================================== */
export function PumpLiftDiagram({
  title,
  segments,
  suction,
  suctionLabel = '吸込側水頭(配水管)',
  resultLabel = '増圧ポンプの揚程',
  unit = 'm',
}: {
  title?: string;
  segments: { label: string; value: number; color?: string }[];
  suction: number;
  suctionLabel?: string;
  resultLabel?: string;
  unit?: string;
}) {
  const total = segments.reduce((sum, x) => sum + x.value, 0);
  const result = total - suction;
  const maxV = Math.max(total, suction, Math.abs(result), 0.001) * 1.15;
  const baseY = 144, topY = 32;
  const scale = (baseY - topY) / maxV;
  const colW = 58;
  const xs = [24, 128, 214];
  const pal = [C.blue, C.orange, C.green, C.purple, C.gray];
  let acc = 0;
  const stackRects = segments.map((seg, i) => {
    const h = Math.max(1, seg.value * scale);
    const y = baseY - (acc + seg.value) * scale;
    acc += seg.value;
    const col = seg.color ?? pal[i % pal.length];
    return <Rect key={i} x={xs[0]} y={y} width={colW} height={h} fill={col} opacity={0.85} stroke="#FFFFFF" strokeWidth={1} />;
  });
  const suctH = Math.max(1, suction * scale);
  const resH = Math.max(1, Math.abs(result) * scale);
  const H = 176;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Line x1={12} y1={baseY} x2={288} y2={baseY} stroke={C.dark} strokeWidth={1.4} />
        {stackRects}
        <SvgText x={xs[0] + colW / 2} y={baseY + 14} fontSize={7.5} fill={C.dark} fontWeight="bold" textAnchor="middle">必要高さの合計</SvgText>
        <SvgText x={xs[0] + colW / 2} y={Math.max(topY + 9, baseY - total * scale - 6)} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{total}{unit}</SvgText>

        <SvgText x={(xs[0] + colW + xs[1]) / 2} y={baseY - 28} fontSize={16} fill={C.gray} textAnchor="middle" fontWeight="bold">－</SvgText>

        <Rect x={xs[1]} y={baseY - suctH} width={colW} height={suctH} fill="#CFE3FB" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={xs[1] + colW / 2} y={baseY + 14} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{suctionLabel}</SvgText>
        <SvgText x={xs[1] + colW / 2} y={Math.max(topY + 9, baseY - suctH - 6)} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{suction}{unit}</SvgText>

        <SvgText x={(xs[1] + colW + xs[2]) / 2} y={baseY - 28} fontSize={16} fill={C.gray} textAnchor="middle" fontWeight="bold">＝</SvgText>

        <Rect x={xs[2]} y={baseY - resH} width={colW} height={resH} fill="#FCE4D6" stroke={C.red} strokeWidth={1.6} />
        <SvgText x={xs[2] + colW / 2} y={baseY + 14} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">{resultLabel}</SvgText>
        <SvgText x={xs[2] + colW / 2} y={Math.max(topY + 9, baseY - resH - 6)} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">{result}{unit}</SvgText>

        <SvgText x={150} y={H - 6} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 吸込側で得られる水頭の分だけポンプの仕事は小さくなる</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. 動水勾配・管長・摩擦損失水頭の関係図（1〜2区間対応）
 * ========================================================== */
export function PipeFrictionDiagram({
  title,
  segments,
  totalLabel = '摩擦損失水頭の合計',
  unit = 'm',
}: {
  title?: string;
  segments: { label: string; length: number; gradient: number; loss: number }[];
  totalLabel?: string;
  unit?: string;
}) {
  const n = segments.length;
  const W = 300;
  const segW = (W - 40) / n;
  const baseY = 86;
  const H = 176;
  const totalLoss = segments.reduce((sum, x) => sum + x.loss, 0);
  const cols = [C.blue, C.green, C.purple];
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={W / 2} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">
          損失水頭 h ＝ 動水勾配 I × 管長 L ÷ 1000
        </SvgText>
        {segments.map((seg, i) => {
          const x0 = 20 + i * segW;
          const x1 = x0 + segW - 8;
          const drop = Math.min(26, 8 + seg.loss * 2.4);
          const y0 = baseY - (n - 1 - i) * 4;
          const y1 = y0 + drop;
          const col = cols[i % cols.length];
          return (
            <G key={i}>
              <Line x1={x0} y1={y0} x2={x1} y2={y1} stroke={col} strokeWidth={5} strokeLinecap="round" />
              <SvgText x={(x0 + x1) / 2} y={y0 - 6} fontSize={7.2} fill={col} fontWeight="bold" textAnchor="middle">{seg.label}</SvgText>
              <SvgText x={(x0 + x1) / 2} y={y1 + 13} fontSize={7} fill={C.dark} textAnchor="middle">L＝{seg.length}m</SvgText>
              <SvgText x={(x0 + x1) / 2} y={y1 + 24} fontSize={7} fill={C.dark} textAnchor="middle">I＝{seg.gradient}‰</SvgText>
              <SvgText x={(x0 + x1) / 2} y={y1 + 36} fontSize={7.5} fill={col} fontWeight="bold" textAnchor="middle">h＝{seg.loss}m</SvgText>
            </G>
          );
        })}
        <SvgText x={W / 2} y={H - 8} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {totalLabel}＝{Math.round(totalLoss * 100) / 100}{unit}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 水道メーター等の直管換算長の図解
 * ========================================================== */
export function EquivalentLengthDiagram({
  title,
  itemLabel = '水道メーター等',
  loss,
  gradient,
  length,
  unit = 'm',
}: {
  title?: string;
  itemLabel?: string;
  loss: number;
  gradient: number;
  length: number;
  unit?: string;
}) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={14} y={38} width={92} height={42} fill="#FDECEA" stroke={C.red} strokeWidth={1.8} rx={6} />
        <SvgText x={60} y={56} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">{itemLabel}</SvgText>
        <SvgText x={60} y={70} fontSize={7.5} fill={C.red} textAnchor="middle">損失水頭 h＝{loss}{unit}</SvgText>
        <SvgText x={132} y={64} fontSize={16} fill={C.gray} textAnchor="middle">⇔</SvgText>
        <Rect x={154} y={52} width={132} height={16} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={3} />
        <SvgText x={220} y={44} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">同じ損失を生む直管の長さ</SvgText>
        <SvgText x={220} y={84} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">直管換算長 L＝{length}{unit}</SvgText>
        <SvgText x={150} y={110} fontSize={8.5} fill={C.dark} textAnchor="middle">式：L＝h×1000÷I（動水勾配 I＝{gradient}‰）</SvgText>
        <SvgText x={150} y={134} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 実長に加えれば1本の直管として扱える</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. 管内流速・断面積・流量（Q＝A×v）の図解
 * ========================================================== */
export function VelocityAreaDiagram({
  title,
  diameterLabel,
  areaLabel,
  velocityLabel,
  flowLabel,
  note,
}: {
  title?: string;
  diameterLabel?: string;
  areaLabel?: string;
  velocityLabel?: string;
  flowLabel?: string;
  note?: string;
}) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 280 160" width="100%" height="100%">
        <SvgText x={140} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">Q（流量）＝A（断面積）× v（流速）</SvgText>
        <Circle cx={66} cy={82} r={42} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.4} />
        <Line x1={66} y1={40} x2={66} y2={124} stroke={C.blue} strokeWidth={1.2} strokeDasharray="3 2" />
        {diameterLabel ? <SvgText x={66} y={34} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">{diameterLabel}</SvgText> : null}
        {areaLabel ? <SvgText x={66} y={86} fontSize={7.8} fill={C.blue} fontWeight="bold" textAnchor="middle">{areaLabel}</SvgText> : null}
        <Line x1={124} y1={82} x2={172} y2={82} stroke={C.red} strokeWidth={3} />
        <Polygon points="172,82 162,77 162,87" fill={C.red} />
        {velocityLabel ? <SvgText x={148} y={70} fontSize={7.8} fill={C.red} fontWeight="bold" textAnchor="middle">{velocityLabel}</SvgText> : null}
        <Rect x={186} y={60} width={82} height={44} fill="#FFF8F0" stroke={C.orange} strokeWidth={1.8} rx={6} />
        {flowLabel
          ? <SvgText x={227} y={86} fontSize={7.8} fill={C.orange} fontWeight="bold" textAnchor="middle">{flowLabel}</SvgText>
          : <SvgText x={227} y={86} fontSize={9} fill={C.orange} textAnchor="middle">？</SvgText>}
        <SvgText x={140} y={148} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note ?? '⚠ 単位をm・sに揃えてから計算する'}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 給水用具の総数から同時使用栓数を選び出すイメージ図
 * ========================================================== */
export function SimultaneousFixtureGrid({
  title,
  total,
  selected,
  totalLabel = '総栓数',
  selectedLabel = '同時使用栓数',
  flowLabel,
}: {
  title?: string;
  total: number;
  selected: number;
  totalLabel?: string;
  selectedLabel?: string;
  flowLabel?: string;
}) {
  const showGrid = total <= 30;
  const cols = 6;
  const cell = 20, gap = 4;
  const rows = Math.ceil(total / cols);
  const gridW = cols * (cell + gap) - gap;
  const gridH = rows * (cell + gap) - gap;
  const offsetX = (300 - gridW) / 2;
  const offsetY = 36;
  const H = showGrid ? offsetY + gridH + 28 : 140;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={9.3} fill={C.dark} fontWeight="bold" textAnchor="middle">
          {totalLabel} {total} → {selectedLabel} {selected}
        </SvgText>
        {showGrid ? (
          Array.from({ length: total }, (_, i) => {
            const r = Math.floor(i / cols), c = i % cols;
            const on = i < selected;
            return (
              <Rect
                key={i}
                x={offsetX + c * (cell + gap)}
                y={offsetY + r * (cell + gap)}
                width={cell}
                height={cell}
                rx={3}
                fill={on ? C.blue : '#ECEFF1'}
                stroke={on ? C.blue : C.light}
                strokeWidth={1.2}
              />
            );
          })
        ) : (
          <G>
            <Rect x={40} y={40} width={100} height={50} fill="#ECEFF1" stroke={C.light} strokeWidth={1.4} rx={6} />
            <SvgText x={90} y={70} fontSize={14} fill={C.dark} fontWeight="bold" textAnchor="middle">{total}栓</SvgText>
            <Polygon points="150,65 170,58 170,72" fill={C.gray} />
            <Rect x={180} y={40} width={80} height={50} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={6} />
            <SvgText x={220} y={70} fontSize={14} fill={C.blue} fontWeight="bold" textAnchor="middle">{selected}栓</SvgText>
          </G>
        )}
        {flowLabel ? (
          <SvgText x={150} y={H - 10} fontSize={9.3} fill={C.orange} textAnchor="middle" fontWeight="bold">{flowLabel}</SvgText>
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
  title: { fontSize: 12, fontWeight: '700', color: '#1A2A44', marginBottom: 6 },
});
