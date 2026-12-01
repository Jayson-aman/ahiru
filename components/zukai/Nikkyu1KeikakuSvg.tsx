import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 二級建築士「建築計画」専用のSVG図解部品。
 * 既存の汎用プリミティブ（GasSvg / ZukaiSvg）では表現しづらい、
 * 日照角度・日影・採光断面・階段寸法・バリアフリー寸法などの
 * 建築計画特有の「形」をパラメータ化して描く。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

const box = { width: '100%' as const, height: '100%' as const };

function Wrap({ children, ratio = 1.8, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 寸法線（両端に目印＋ラベル） */
function Dim({ x1, y1, x2, y2, label, color = C.gray }:
  { x1: number; y1: number; x2: number; y2: number; label: string; color?: string }) {
  const horiz = Math.abs(y1 - y2) < 0.01;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.2} />
      {horiz ? (
        <G>
          <Line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} stroke={color} strokeWidth={1.2} />
          <Line x1={x2} y1={y2 - 4} x2={x2} y2={y2 + 4} stroke={color} strokeWidth={1.2} />
          <SvgText x={mx} y={my - 6} fontSize={9.5} fill={color} fontWeight="bold" textAnchor="middle">{label}</SvgText>
        </G>
      ) : (
        <G>
          <Line x1={x1 - 4} y1={y1} x2={x1 + 4} y2={y1} stroke={color} strokeWidth={1.2} />
          <Line x1={x2 - 4} y1={y2} x2={x2 + 4} y2={y2} stroke={color} strokeWidth={1.2} />
          <SvgText x={mx + 6} y={my + 3} fontSize={9.5} fill={color} fontWeight="bold">{label}</SvgText>
        </G>
      )}
    </G>
  );
}

/* ══════════════════════════════════════════
   1. 太陽高度の比較（季節別の南中高度など）
   ══════════════════════════════════════════ */
export function SunAltitudeDiagram({
  rays,
  title,
}: { rays: { label: string; angle: number; color?: string }[]; title?: string }) {
  const ox = 44, oy = 150, R = 190;
  const pal = [C.orange, C.blue, C.purple, C.green];
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 172" {...box}>
        {/* 地面 */}
        <Line x1={10} y1={oy} x2={290} y2={oy} stroke={C.dark} strokeWidth={2} />
        <SvgText x={14} y={oy + 14} fontSize={9} fill={C.gray}>地盤面</SvgText>
        {/* 観測点 */}
        <Circle cx={ox} cy={oy} r={3.5} fill={C.dark} />
        {rays.map((r, i) => {
          const rad = (r.angle * Math.PI) / 180;
          const col = r.color ?? pal[i % pal.length];
          const ex = ox + R * Math.cos(rad);
          const ey = oy - R * Math.sin(rad);
          const arcR = 26 + i * 13;
          const ax = ox + arcR * Math.cos(rad);
          const ay = oy - arcR * Math.sin(rad);
          return (
            <G key={r.label}>
              <Arrow x1={ex} y1={ey} x2={ox} y2={oy} color={col} w={2.2} />
              <Path
                d={`M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 0 0 ${ax} ${ay}`}
                stroke={col} strokeWidth={1.3} fill="none" strokeDasharray="3 2"
              />
              <SvgText
                x={ox + (arcR + 10)} y={oy - 6}
                fontSize={8.5} fill={col} fontWeight="bold"
              >
                {r.angle}°
              </SvgText>
              <SvgText
                x={Math.min(ex + 2, 286)} y={Math.max(ey - 4, 12)}
                fontSize={9.5} fill={col} fontWeight="bold"
                textAnchor={ex > 250 ? 'end' : 'start'}
              >
                {r.label}
              </SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={168} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          太陽高度が高いほど影は短く、低いほど影は長くなる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2. 日影の計算断面（建物高さ・太陽高度・影の長さ）
   ══════════════════════════════════════════ */
export function ShadowCalcDiagram({
  height,
  angle,
  length,
  heightLabel = 'H',
  lengthLabel = 'L',
  title,
}: { height: number; angle: number; length: number; heightLabel?: string; lengthLabel?: string; title?: string }) {
  const baseY = 150, groundX0 = 16, bx = 70, bw = 36;
  const bh = 92;
  const topX = bx, topY = baseY - bh;
  // 影の先端（後方建物の窓位置）
  const tipX = topX + (length / height) * bh * 0.72; // 視覚上のスケール調整
  const shadowEnd = Math.min(Math.max(tipX, topX + 60), 268);
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 165" {...box}>
        <Line x1={groundX0} y1={baseY} x2={288} y2={baseY} stroke={C.dark} strokeWidth={2} />
        {/* 前面建物 */}
        <Rect x={bx} y={topY} width={bw} height={bh} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
        <SvgText x={bx + bw / 2} y={topY - 8} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">前面建物</SvgText>
        <Dim x1={bx - 14} y1={topY} x2={bx - 14} y2={baseY} label={`${heightLabel}=${height}m`} color={C.blue} />
        {/* 太陽光線（南中時） */}
        <Arrow x1={238} y1={38} x2={topX + bw} y2={topY} color={C.orange} w={2} />
        <SvgText x={246} y={32} fontSize={9} fill={C.orange} fontWeight="bold">太陽（南中時）</SvgText>
        <Line x1={topX + bw} y1={topY} x2={shadowEnd} y2={baseY} stroke={C.orange} strokeWidth={2} strokeDasharray="4 3" />
        <Path d={`M ${topX + bw + 22} ${topY} A 22 22 0 0 1 ${topX + bw + 6} ${topY + 14}`} stroke={C.red} strokeWidth={1.4} fill="none" />
        <SvgText x={topX + bw + 26} y={topY + 16} fontSize={9} fill={C.red} fontWeight="bold">h={angle}°</SvgText>
        {/* 後方建物（窓位置） */}
        <Rect x={shadowEnd - 6} y={baseY - 26} width={14} height={26} fill="#FFF3E0" stroke={C.green} strokeWidth={2} />
        <SvgText x={shadowEnd} y={baseY - 32} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">後方建物の窓</SvgText>
        <Dim x1={topX + bw} y1={baseY + 16} x2={shadowEnd} y2={baseY + 16} label={`${lengthLabel}=${length}m`} color={C.red} />
        <SvgText x={150} y={162} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          L＝H÷tan h（太陽高度hでの影の長さ＝必要な隣棟間隔）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   3. 採光方式の断面比較（側窓・頂側窓・天窓）
   ══════════════════════════════════════════ */
export function DaylightOpeningCompare({
  types,
  title,
}: { types: { label: string; sky: string; note?: string }[]; title?: string }) {
  const n = types.length;
  const w = 300 / n;
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 160" {...box}>
        {types.map((t, i) => {
          const x0 = i * w + 6;
          const roomW = w - 14;
          const floorY = 142, ceilY = 30;
          const isTop = t.label.includes('天窓') || t.label.includes('頂');
          const isSky = t.label.includes('天窓');
          return (
            <G key={t.label}>
              <Rect x={x0} y={ceilY} width={roomW} height={floorY - ceilY} fill="#F7FAFF" stroke={C.dark} strokeWidth={1.6} />
              {/* 窓の位置 */}
              {isSky ? (
                <Rect x={x0 + roomW * 0.2} y={ceilY - 6} width={roomW * 0.6} height={8} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
              ) : isTop ? (
                <Rect x={x0 + roomW * 0.55} y={ceilY} width={roomW * 0.35} height={16} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
              ) : (
                <Rect x={x0 + roomW * 0.15} y={floorY - 56} width={roomW * 0.3} height={44} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
              )}
              {/* 室奥の測定点から窓を見込む角度（概念的な扇形） */}
              <Circle cx={x0 + roomW * 0.9} cy={floorY - 8} r={2.4} fill={C.red} />
              <Path
                d={`M ${x0 + roomW * 0.9} ${floorY - 8} L ${isSky ? x0 + roomW * 0.2 : isTop ? x0 + roomW * 0.55 : x0 + roomW * 0.15} ${isSky ? ceilY : isTop ? ceilY + 4 : floorY - 56} L ${isSky ? x0 + roomW * 0.8 : isTop ? x0 + roomW * 0.9 : x0 + roomW * 0.45} ${isSky ? ceilY : isTop ? ceilY + 4 : floorY - 12} Z`}
                fill={C.orange} opacity={0.18}
              />
              <SvgText x={x0 + roomW / 2} y={floorY + 16} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{t.label}</SvgText>
              <SvgText x={x0 + roomW / 2} y={floorY + 28} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">{t.sky}</SvgText>
              {t.note ? (
                <SvgText x={x0 + roomW / 2} y={ceilY - 10} fontSize={8} fill={C.gray} textAnchor="middle">{t.note}</SvgText>
              ) : null}
            </G>
          );
        })}
        <SvgText x={150} y={156} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          赤い扇形＝室奥の点から見込む天空の範囲（広いほど採光効果が大きい）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   4. 均斉度を高める断面（窓上端の高さ・ライトシェルフ）
   ══════════════════════════════════════════ */
export function DaylightUniformityDiagram({ title }: { title?: string }) {
  const floorY = 150, ceilY = 24, ptX = 250;
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 165" {...box}>
        <Rect x={16} y={ceilY} width={268} height={floorY - ceilY} fill="#F7FAFF" stroke={C.dark} strokeWidth={1.6} />
        {/* 窓（低い窓上端） */}
        <Rect x={16} y={floorY - 70} width={16} height={56} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
        {/* 窓（高い窓上端） */}
        <Line x1={32} y1={ceilY + 10} x2={16} y2={ceilY + 10} stroke={C.green} strokeWidth={2.4} />
        <SvgText x={38} y={ceilY + 8} fontSize={8} fill={C.green} fontWeight="bold">窓上端を高くする</SvgText>
        {/* ライトシェルフ */}
        <Rect x={16} y={floorY - 72} width={30} height={4} fill={C.orange} />
        <SvgText x={50} y={floorY - 74} fontSize={8} fill={C.orange} fontWeight="bold">ライトシェルフ</SvgText>
        {/* 測定点 */}
        <Circle cx={ptX} cy={floorY - 8} r={3} fill={C.red} />
        <SvgText x={ptX} y={floorY + 14} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">室奥の測定点</SvgText>
        {/* 低い窓上端への視線（狭い） */}
        <Line x1={ptX} y1={floorY - 8} x2={32} y2={floorY - 70} stroke={C.blue} strokeWidth={1.3} strokeDasharray="4 3" />
        {/* 高い窓上端への視線（広い） */}
        <Line x1={ptX} y1={floorY - 8} x2={16} y2={ceilY + 10} stroke={C.green} strokeWidth={1.3} strokeDasharray="4 3" />
        <Path d={`M ${ptX - 24} ${floorY - 8} A 26 26 0 0 0 ${ptX - 10} ${floorY - 30}`} stroke={C.green} strokeWidth={1.2} fill="none" />
        <SvgText x={ptX - 40} y={floorY - 18} fontSize={8} fill={C.green} fontWeight="bold">見込み角↑</SvgText>
        <SvgText x={150} y={163} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          窓上端が高いほど室奥から見込む天空が広がり、照度と均斉度が上がる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   5. 客席の見上げ断面（可視線・段床）
   ══════════════════════════════════════════ */
export function SightlineDiagram({
  rows = 4,
  title,
}: { rows?: number; title?: string }) {
  const baseX = 260, baseY = 140, stepX = -46, stepYUp = -18;
  const stageX = 36, stageY = 118;
  const seats = Array.from({ length: rows }, (_, i) => ({
    x: baseX + i * stepX,
    y: baseY + i * stepYUp,
  }));
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 160" {...box}>
        <Line x1={16} y1={148} x2={286} y2={148} stroke={C.dark} strokeWidth={1.6} />
        {/* 舞台 */}
        <Rect x={16} y={stageY} width={34} height={30} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
        <SvgText x={33} y={stageY - 8} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">舞台</SvgText>
        {/* 段床と客席 */}
        {seats.map((p, i) => (
          <G key={i}>
            <Rect x={p.x - 20} y={p.y} width={40} height={baseY - p.y + 8} fill="#ECEFF1" stroke={C.gray} strokeWidth={1} opacity={0.5} />
            <Circle cx={p.x} cy={p.y - 10} r={5} fill={C.blue} />
            <Line x1={p.x} y1={p.y - 10} x2={50} y2={stageY + 6} stroke={C.red} strokeWidth={1.4} strokeDasharray="4 3" />
          </G>
        ))}
        <SvgText x={seats[0].x + 8} y={seats[0].y + 18} fontSize={8.5} fill={C.blue} fontWeight="bold">前列</SvgText>
        <SvgText x={seats[rows - 1].x + 8} y={seats[rows - 1].y - 14} fontSize={8.5} fill={C.blue} fontWeight="bold">後列（段床で高く）</SvgText>
        <SvgText x={150} y={14} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          赤線＝各席から舞台先端への可視線（前の人の頭で遮られない高さ）
        </SvgText>
        <SvgText x={150} y={158} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          段床の立上りが大きいほど後列の見通しがよくなる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   6. 階段・傾斜路の断面プロファイル
   ══════════════════════════════════════════ */
export function StairRampProfile({
  mode,
  riser = 180,
  tread = 270,
  slope = '1/12',
  title,
}: { mode: 'stair' | 'ramp'; riser?: number; tread?: number; slope?: string; title?: string }) {
  const baseY = 136, x0 = 24;
  if (mode === 'stair') {
    const n = 4, stepW = 54, stepH = 24;
    let path = `M ${x0} ${baseY}`;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * stepW;
      path += ` L ${x} ${baseY - i * stepH} L ${x + stepW} ${baseY - i * stepH} L ${x + stepW} ${baseY - (i + 1) * stepH}`;
    }
    return (
      <Wrap ratio={1.9} title={title}>
        <Svg viewBox="0 0 300 158" {...box}>
          <Path d={path} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} />
          <Dim x1={x0} y1={baseY + 14} x2={x0 + stepW} y2={baseY + 14} label={`踏面 ${tread}mm`} color={C.green} />
          <Dim x1={x0 + stepW * 1.15} y1={baseY} x2={x0 + stepW * 1.15} y2={baseY - stepH} label={`蹴上げ ${riser}mm`} color={C.red} />
          <Line x1={16} y1={baseY} x2={286} y2={baseY} stroke={C.dark} strokeWidth={1.6} />
          <SvgText x={150} y={152} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
            蹴上げ×2＋踏面＝600〜650mm程度が歩きやすい目安
          </SvgText>
        </Svg>
      </Wrap>
    );
  }
  const runX = 230, riseY = 90;
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" {...box}>
        <Line x1={16} y1={132} x2={286} y2={132} stroke={C.dark} strokeWidth={1.6} />
        <Path d={`M 30 132 L ${runX} ${riseY} L ${runX} 132 Z`} fill="#E8F5E9" stroke={C.green} strokeWidth={2.2} />
        <SvgText x={(30 + runX) / 2} y={122} fontSize={10.5} fill={C.green} fontWeight="bold" textAnchor="middle">勾配 {slope} 以下</SvgText>
        <Path d="M 54 132 A 24 24 0 0 0 46 115" stroke={C.red} strokeWidth={1.4} fill="none" />
        <Rect x={runX - 30} y={riseY} width={30} height={10} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} />
        <SvgText x={runX - 15} y={riseY - 6} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">踊場</SvgText>
        <SvgText x={150} y={152} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          傾斜路は勾配が緩いほど車椅子使用者に使いやすい
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   7. 車椅子の回転・通行寸法（平面）
   ══════════════════════════════════════════ */
export function WheelchairClearanceDiagram({
  diameterLabel = '1500mm以上',
  caption = '車椅子の転回スペース',
  title,
}: { diameterLabel?: string; caption?: string; title?: string }) {
  const cx = 150, cy = 86, r = 58;
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 150" {...box}>
        <Circle cx={cx} cy={cy} r={r} fill="#F1F8F2" stroke={C.green} strokeWidth={2} strokeDasharray="6 4" />
        {/* 簡易車椅子アイコン */}
        <Rect x={cx - 16} y={cy - 22} width={32} height={30} rx={6} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} />
        <Circle cx={cx - 12} cy={cy + 14} r={9} fill="none" stroke={C.dark} strokeWidth={2.4} />
        <Circle cx={cx + 12} cy={cy + 14} r={9} fill="none" stroke={C.dark} strokeWidth={2.4} />
        <Dim x1={cx - r} y1={cy + r + 14} x2={cx + r} y2={cy + r + 14} label={`直径 ${diameterLabel}`} color={C.green} />
        <SvgText x={cx} y={cy - r - 10} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">{caption}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   8. 通路・出入口などの幅の比較（横棒）
   ══════════════════════════════════════════ */
export function WidthCompareDiagram({
  items,
  title,
}: { items: { label: string; mm: number; note?: string }[]; title?: string }) {
  const maxMm = Math.max(...items.map(i => i.mm));
  const x0 = 110, x1 = 278;
  const rowH = 30;
  const H = 16 + items.length * rowH + 10;
  const pal = [C.blue, C.green, C.orange, C.purple, C.red];
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} {...box}>
        {items.map((it, i) => {
          const y = 14 + i * rowH;
          const w = ((x1 - x0) * it.mm) / maxMm;
          const col = pal[i % pal.length];
          return (
            <G key={it.label}>
              <SvgText x={x0 - 8} y={y + 14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="end">{it.label}</SvgText>
              <Rect x={x0} y={y} width={x1 - x0} height={18} fill="#F5F8FC" rx={3} />
              <Rect x={x0} y={y} width={w} height={18} fill={col} opacity={0.82} rx={3} />
              <SvgText x={x0 + w + 6} y={y + 13} fontSize={9} fill={col} fontWeight="bold">
                {it.mm >= 1000 ? `${(it.mm / 1000).toFixed(it.mm % 1000 === 0 ? 1 : 2)}m` : `${it.mm}mm`}
              </SvgText>
              {it.note ? <SvgText x={x0} y={y + 29} fontSize={7.5} fill={C.gray}>{it.note}</SvgText> : null}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 8,
    marginVertical: 8, borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 6, marginLeft: 4 },
  note: { fontSize: 11, color: '#555', marginTop: 8, marginHorizontal: 4, lineHeight: 17, fontWeight: '500' },
});
