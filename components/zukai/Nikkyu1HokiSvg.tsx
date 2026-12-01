import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 二級建築士「建築法規」専用のSVG図解部品。
 * 既存の汎用コンポーネント(ComparePanel/SpecTable/FlowSteps等)では表現しにくい、
 * 道路斜線制限の断面図・セットバック・建蔽率/容積率の面積イメージ・
 * 壁量計算の必要/存在比較などをここで描く。すべてパラメータを取る再利用部品とする。
 */

const PURPLE = '#6A1B9A';

function Wrap({ children, ratio = 1.6, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 道路斜線制限の断面図(住居系1.25・その他1.5、後退緩和の有無を切替可能) */
export function RoadSlantSection({
  withSetback = false,
  category = 'residential',
  title,
  note,
}: { withSetback?: boolean; category?: 'residential' | 'other'; title?: string; note?: string }) {
  const W = 320, H = 210;
  const groundY = 180;
  const roadW = 70; // 前面道路の幅(模式)
  const roadX0 = 60; // 道路境界線(敷地側)
  const roadX1 = roadX0 + roadW; // 道路反対側境界線
  const setback = withSetback ? 26 : 0;
  const buildingX = roadX0 + setback;
  const originX = withSetback ? roadX1 + setback : roadX1; // 斜線の起点(みなし境界線)
  const slope = category === 'residential' ? 1.25 : 1.5;
  const slopeTopX = W - 16;
  const slopeTopY = groundY - (slopeTopX - originX) * slope * 0.55; // 縮小して画面に収める
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 地盤線 */}
        <Line x1={8} y1={groundY} x2={W - 8} y2={groundY} stroke={C.dark} strokeWidth={2} />
        {/* 前面道路 */}
        <Rect x={roadX0} y={groundY - 2} width={roadW} height={6} fill="#CFD8DC" />
        <SvgText x={roadX0 + roadW / 2} y={groundY + 16} fontSize={9} fill={C.dark} textAnchor="middle">前面道路</SvgText>
        <Line x1={roadX0} y1={groundY} x2={roadX0} y2={groundY - 8} stroke={C.gray} strokeWidth={1} />
        <Line x1={roadX1} y1={groundY} x2={roadX1} y2={10} stroke={C.gray} strokeDasharray="3,3" strokeWidth={1.2} />
        <SvgText x={roadX0 - 4} y={groundY + 30} fontSize={8} fill={C.gray} textAnchor="middle">道路境界線</SvgText>
        <SvgText x={roadX1} y={groundY + 30} fontSize={8} fill={C.gray} textAnchor="middle">反対側境界線</SvgText>
        {/* 後退緩和がある場合、みなし境界線を表示 */}
        {withSetback ? (
          <G>
            <Line x1={buildingX} y1={groundY} x2={buildingX} y2={groundY - 60} stroke={C.green} strokeWidth={1.4} />
            <SvgText x={buildingX} y={groundY + 44} fontSize={8} fill={C.green} textAnchor="middle">後退距離</SvgText>
            <Line x1={originX} y1={groundY} x2={originX} y2={14} stroke={C.green} strokeDasharray="3,3" strokeWidth={1.4} />
            <SvgText x={originX} y={58} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">みなし境界線</SvgText>
          </G>
        ) : null}
        {/* 建築可能範囲(参考) */}
        <Rect x={buildingX + 4} y={slopeTopY + 6} width={46} height={groundY - slopeTopY - 6} fill="#90A4AE" opacity={0.28} />
        {/* 斜線 */}
        <Line x1={originX} y1={groundY} x2={slopeTopX} y2={slopeTopY} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={(originX + slopeTopX) / 2 - 10} y={(groundY + slopeTopY) / 2 - 8} fontSize={9.5} fill={C.red} fontWeight="bold">
          勾配 {category === 'residential' ? '1.25' : '1.5'}
        </SvgText>
        <SvgText x={14} y={18} fontSize={9.5} fill={C.dark} fontWeight="bold">
          {category === 'residential' ? '住居系用途地域' : '近隣商業・商業・工業系等'}
        </SvgText>
        <SvgText x={14} y={H - 8} fontSize={9} fill={C.dark}>
          ⚠ 高さの限度＝起点からの水平距離×勾配(起点＝前面道路の反対側境界線)
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 法42条2項道路(みなし道路)のセットバックの断面図 */
export function SetbackDiagram({ title, note }: { title?: string; note?: string }) {
  const W = 300, H = 170;
  const groundY = 130;
  const centerX = 150; // 道路中心線
  const setback = 36; // 2mに相当する模式距離
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={10} y1={groundY} x2={W - 10} y2={groundY} stroke={C.dark} strokeWidth={2} />
        <Rect x={centerX - setback} y={groundY - 2} width={setback * 2} height={6} fill="#CFD8DC" />
        <Line x1={centerX} y1={groundY + 14} x2={centerX} y2={groundY - 34} stroke={C.gray} strokeDasharray="2,2" strokeWidth={1.2} />
        <SvgText x={centerX} y={groundY + 26} fontSize={8.5} fill={C.gray} textAnchor="middle">道路中心線</SvgText>
        {/* 後退線(道路境界線とみなす線) */}
        <Line x1={centerX - setback} y1={groundY - 46} x2={centerX - setback} y2={groundY + 6} stroke={C.red} strokeWidth={2} />
        <SvgText x={centerX - setback} y={groundY - 52} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">みなし境界線</SvgText>
        <Arrow x1={centerX} y1={groundY - 60} x2={centerX - setback} y2={groundY - 60} color={C.red} w={1.6} />
        <SvgText x={centerX - setback / 2} y={groundY - 66} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">2m後退</SvgText>
        {/* 敷地側の建築可能範囲 */}
        <Rect x={centerX - setback - 70} y={groundY - 46} width={70} height={46 + 6} fill="#E8F5E9" stroke={C.green} strokeWidth={1.4} opacity={0.5} />
        <SvgText x={centerX - setback - 35} y={groundY - 54} fontSize={8.5} fill={C.green} textAnchor="middle" fontWeight="bold">敷地(建築可能)</SvgText>
        {/* セットバック部分(敷地面積に不算入) */}
        <Rect x={centerX - setback} y={groundY - 2} width={setback} height={8} fill={C.orange} opacity={0.5} />
        <SvgText x={centerX - setback / 2} y={groundY + 42} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">後退部分(敷地面積に不算入)</SvgText>
        <SvgText x={14} y={18} fontSize={9} fill={C.dark} fontWeight="bold">幅員4m未満の法42条2項道路(みなし道路)</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 軒・ひさし等の建築面積算入(1m控除)の断面図 */
export function EavesOverhangDiagram({ overhangLabel, title, note }: { overhangLabel?: string; title?: string; note?: string }) {
  const W = 300, H = 170;
  const groundY = 140;
  const wallX = 170;
  const eaveTipX = 250;
  const deductX = eaveTipX - 28; // 1m後退した線(模式)
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={10} y1={groundY} x2={W - 10} y2={groundY} stroke={C.dark} strokeWidth={2} />
        {/* 建築物本体 */}
        <Rect x={50} y={60} width={120} height={80} fill="#90A4AE" opacity={0.45} />
        <SvgText x={110} y={104} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">建築物本体</SvgText>
        {/* 軒・ひさし */}
        <Rect x={wallX} y={56} width={eaveTipX - wallX} height={6} fill={C.blue} opacity={0.8} />
        <SvgText x={(wallX + eaveTipX) / 2} y={48} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">軒・ひさし</SvgText>
        {/* 1m控除線 */}
        <Line x1={deductX} y1={40} x2={deductX} y2={groundY} stroke={C.red} strokeDasharray="3,3" strokeWidth={1.6} />
        <SvgText x={deductX} y={36} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">先端から1m後退</SvgText>
        {/* 算入部分(ハッチング) */}
        <Rect x={deductX} y={56} width={eaveTipX - deductX} height={6} fill={C.red} opacity={0.9} />
        <Arrow x1={wallX} y1={30} x2={deductX} y2={30} color={C.gray} w={1.4} />
        <SvgText x={(wallX + deductX) / 2} y={24} fontSize={8} fill={C.gray} textAnchor="middle">1m以内＝算入しない</SvgText>
        <Arrow x1={deductX} y1={18} x2={eaveTipX} y2={18} color={C.red} w={1.4} />
        <SvgText x={(deductX + eaveTipX) / 2} y={12} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">超えた分＝算入する</SvgText>
        <SvgText x={14} y={H - 10} fontSize={9} fill={C.dark} fontWeight="bold">
          {overhangLabel ?? '突出し1mまでは不算入、1mを超えた分は先端から1m後退した線まで算入(令2条1項2号)'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 建蔽率―敷地の中に建築面積がどれだけ収まるかの模式図 */
export function CoverageRatioDiagram({
  siteArea, buildingArea, title, note,
}: { siteArea: number; buildingArea: number; title?: string; note?: string }) {
  const ratio = Math.max(0, Math.min(1, buildingArea / siteArea));
  const W = 280, H = 190;
  const siteSize = 150;
  const siteX = 20, siteY = 20;
  const bSide = siteSize * Math.sqrt(ratio);
  const bX = siteX + (siteSize - bSide) / 2;
  const bY = siteY + (siteSize - bSide) / 2;
  const pct = Math.round(ratio * 1000) / 10;
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Rect x={siteX} y={siteY} width={siteSize} height={siteSize} fill="#F1F8E9" stroke={C.green} strokeWidth={2} />
        <SvgText x={siteX + siteSize / 2} y={siteY - 7} fontSize={9.5} fill={C.green} textAnchor="middle" fontWeight="bold">
          敷地面積 {siteArea}㎡
        </SvgText>
        <Rect x={bX} y={bY} width={bSide} height={bSide} fill={C.blue} opacity={0.72} />
        <SvgText x={bX + bSide / 2} y={bY + bSide / 2 + 4} fontSize={9.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">
          建築面積{'\n'}{buildingArea}㎡
        </SvgText>
        <G>
          <Rect x={196} y={46} width={66} height={64} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.2} rx={5} />
          <SvgText x={229} y={64} fontSize={9} fill={C.dark} textAnchor="middle">建蔽率</SvgText>
          <SvgText x={229} y={78} fontSize={8.5} fill={C.gray} textAnchor="middle">建築面積</SvgText>
          <Line x1={203} y1={84} x2={255} y2={84} stroke={C.dark} strokeWidth={1} />
          <SvgText x={229} y={96} fontSize={8.5} fill={C.gray} textAnchor="middle">敷地面積</SvgText>
          <SvgText x={229} y={118} fontSize={12} fill={C.red} textAnchor="middle" fontWeight="bold">＝{pct}%</SvgText>
        </G>
        <SvgText x={20} y={178} fontSize={8.5} fill={C.dark}>建蔽率＝建築面積÷敷地面積×100(法53条)</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 容積率―敷地に対して各階の床面積がどれだけ積み上がるかの模式図 */
export function FloorAreaRatioDiagram({
  siteArea, totalFloorArea, title, note,
}: { siteArea: number; totalFloorArea: number; title?: string; note?: string }) {
  const ratio = totalFloorArea / siteArea;
  const floors = Math.max(1, Math.min(5, Math.round(ratio) || 1));
  const W = 280, H = 190;
  const baseX = 40, baseW = 70, baseY = 150;
  const floorH = 22;
  const pct = Math.round(ratio * 1000) / 10;
  const cols = [C.blue, C.green, C.orange, C.red, PURPLE];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={10} y1={baseY} x2={W - 10} y2={baseY} stroke={C.dark} strokeWidth={2} />
        <Rect x={baseX} y={baseY - 4} width={baseW} height={4} fill={C.green} />
        <SvgText x={baseX + baseW / 2} y={baseY + 16} fontSize={8.5} fill={C.green} textAnchor="middle" fontWeight="bold">
          敷地 {siteArea}㎡
        </SvgText>
        {Array.from({ length: floors }).map((_, i) => (
          <G key={i}>
            <Rect
              x={baseX}
              y={baseY - 4 - (i + 1) * floorH}
              width={baseW}
              height={floorH - 2}
              fill={cols[i % cols.length]}
              opacity={0.82}
            />
            <SvgText
              x={baseX + baseW / 2}
              y={baseY - 4 - (i + 1) * floorH + floorH / 2 + 2}
              fontSize={8.5}
              fill="#FFFFFF"
              textAnchor="middle"
              fontWeight="bold"
            >
              {i + 1}F
            </SvgText>
          </G>
        ))}
        <Arrow x1={130} y1={baseY} x2={130} y2={baseY - floors * floorH} color={C.gray} w={1.2} />
        <SvgText x={138} y={baseY - (floors * floorH) / 2} fontSize={8.5} fill={C.gray}>延べ面積</SvgText>
        <G>
          <Rect x={168} y={30} width={96} height={70} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.2} rx={5} />
          <SvgText x={216} y={46} fontSize={9} fill={C.dark} textAnchor="middle">容積率</SvgText>
          <SvgText x={216} y={60} fontSize={8.5} fill={C.gray} textAnchor="middle">延べ面積{totalFloorArea}㎡</SvgText>
          <Line x1={176} y1={66} x2={256} y2={66} stroke={C.dark} strokeWidth={1} />
          <SvgText x={216} y={78} fontSize={8.5} fill={C.gray} textAnchor="middle">敷地面積{siteArea}㎡</SvgText>
          <SvgText x={216} y={96} fontSize={12} fill={C.red} textAnchor="middle" fontWeight="bold">＝{pct}%</SvgText>
        </G>
        <SvgText x={14} y={178} fontSize={8.5} fill={C.dark}>容積率＝延べ面積÷敷地面積×100(法52条)</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 複数の限度値を比較し、採用される値(最小または最大)を強調するバー図 */
export function LimitCompareBar({
  title, bars, pick = 'min', resultNote, note,
}: {
  title?: string;
  bars: { label: string; value: number; unit?: string; color?: string }[];
  pick?: 'min' | 'max';
  resultNote?: string;
  note?: string;
}) {
  const vals = bars.map(b => b.value);
  const target = pick === 'min' ? Math.min(...vals) : Math.max(...vals);
  const maxVal = Math.max(...vals);
  const W = 300;
  const barAreaW = 190;
  const rowH = 34;
  const H = 36 + bars.length * rowH + (resultNote ? 22 : 4);
  const cols = [C.blue, C.orange, C.green, C.gray];
  return (
    <Wrap ratio={W / H} title={title} note={note}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={W / 2} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {pick === 'min' ? '小さいほうが限度になる' : '大きいほうを採用する'}
        </SvgText>
        {bars.map((b, i) => {
          const y = 24 + i * rowH;
          const w = maxVal > 0 ? (b.value / maxVal) * barAreaW : 0;
          const isTarget = b.value === target;
          const col = isTarget ? C.red : (b.color ?? cols[i % cols.length]);
          return (
            <G key={i}>
              <SvgText x={4} y={y + 14} fontSize={8.5} fill={C.dark}>{b.label}</SvgText>
              <Rect x={4} y={y + 18} width={barAreaW + 14} height={12} fill="#ECEFF1" rx={3} />
              <Rect x={4} y={y + 18} width={w} height={12} fill={col} opacity={0.85} rx={3} />
              <SvgText x={w + 10} y={y + 27} fontSize={8.5} fill={C.dark} fontWeight={isTarget ? 'bold' : 'normal'}>
                {b.value}{b.unit ?? ''}{isTarget ? ' ◀採用' : ''}
              </SvgText>
            </G>
          );
        })}
        {resultNote ? (
          <SvgText x={W / 2} y={H - 8} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">{resultNote}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 10, alignItems: 'center' },
  title: { fontSize: 13, fontWeight: '800', color: '#1A2A44', marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: '#607D8B', marginTop: 6, textAlign: 'center', paddingHorizontal: 8 },
});
