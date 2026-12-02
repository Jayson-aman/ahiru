import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Path, Polygon, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級土木施工管理技士「専門土木」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（KikaisekouDobokuSvg / GasSvg / ZukaiSvg）で表現しづらい、
 * 港湾・橋梁架設・シールド工法・鉄道軌道など専門土木特有の図解パターンを追加する。
 */

const PAL = [C.blue, C.green, C.orange, C.red, '#6A1B9A', C.gray];

function Wrap({ children, ratio = 300 / 198, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/* ══════════════════════════════════════════
   港湾・海岸構造物の断面（ケーソン・防波堤・消波ブロック等を部品化）
   RiverStructureSectionの海洋版（水面／海底のラベルを可変に）
   ══════════════════════════════════════════ */
export function PortStructureSection({
  parts,
  waterLabel = '海面',
  bedLabel,
  title,
  note,
}: {
  parts: { label: string; x: number; y: number; w: number; h: number; color?: string; role?: string }[];
  waterLabel?: string;
  bedLabel?: string;
  title?: string;
  note?: string;
}) {
  return (
    <Wrap title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* 海面（波模様） */}
        <Rect x={0} y={54} width={300} height={96} fill="#D6ECF5" />
        <Path d="M 0 54 Q 15 50 30 54 T 60 54 T 90 54 T 120 54 T 150 54 T 180 54 T 210 54 T 240 54 T 270 54 T 300 54" fill="none" stroke={C.blue} strokeWidth={1.4} />
        <SvgText x={8} y={48} fontSize={8} fill={C.blue}>{waterLabel}</SvgText>
        {/* 海底 */}
        <Rect x={0} y={150} width={300} height={20} fill="#D7CCC8" />
        {bedLabel ? <SvgText x={150} y={164} fontSize={7.5} fill="#8D6E63" textAnchor="middle">{bedLabel}</SvgText> : null}
        {parts.map((p, i) => {
          const col = p.color ?? PAL[i % PAL.length];
          return (
            <G key={i}>
              <Rect x={p.x} y={p.y} width={p.w} height={p.h} fill={col} opacity={0.75} stroke={C.dark} strokeWidth={1.4} />
              <SvgText x={p.x + p.w / 2} y={p.y - 6} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">{p.label}</SvgText>
              {p.role ? (
                <SvgText x={p.x + p.w / 2} y={p.y + p.h + 12} fontSize={7} fill={C.gray} textAnchor="middle">{p.role}</SvgText>
              ) : null}
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={192} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   鋼橋・コンクリート橋の架設工法（ベント式／片持ち／送出し／張出し）
   ══════════════════════════════════════════ */
export function BridgeErectionDiagram({
  mode,
  title,
  note,
}: {
  mode: 'bent' | 'cantilever' | 'launching' | 'balanced-cantilever';
  title?: string;
  note?: string;
}) {
  const pierX1 = 70, pierX2 = 230, pierTop = 120, groundY = 170, girderY = 110;
  return (
    <Wrap title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={28} fill="#EFEBE3" />
        {/* 橋脚（左右） */}
        <Rect x={pierX1 - 8} y={pierTop} width={16} height={groundY - pierTop} fill="#B0BEC5" stroke={C.dark} strokeWidth={1.4} />
        <Rect x={pierX2 - 8} y={pierTop} width={16} height={groundY - pierTop} fill="#B0BEC5" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={pierX1} y={groundY + 18} fontSize={7.5} fill={C.gray} textAnchor="middle">橋脚</SvgText>
        <SvgText x={pierX2} y={groundY + 18} fontSize={7.5} fill={C.gray} textAnchor="middle">橋脚</SvgText>

        {mode === 'bent' ? (
          <>
            {/* 桁 */}
            <Rect x={pierX1 - 14} y={girderY} width={pierX2 - pierX1 + 28} height={12} fill={C.blue} opacity={0.85} />
            {/* 仮設ベント（複数本） */}
            {[0, 1, 2].map(i => {
              const bx = pierX1 + 30 + i * 50;
              return (
                <G key={i}>
                  <Line x1={bx - 8} y1={girderY + 12} x2={bx - 8} y2={groundY} stroke={C.red} strokeWidth={2.4} />
                  <Line x1={bx + 8} y1={girderY + 12} x2={bx + 8} y2={groundY} stroke={C.red} strokeWidth={2.4} />
                  <Line x1={bx - 8} y1={girderY + 12} x2={bx + 8} y2={groundY} stroke={C.red} strokeWidth={1.2} />
                </G>
              );
            })}
            <SvgText x={150} y={groundY + 2} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">仮設ベント（支柱）で桁を支持</SvgText>
            <SvgText x={150} y={girderY - 8} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">桁</SvgText>
          </>
        ) : null}

        {mode === 'cantilever' ? (
          <>
            <Rect x={pierX1 - 14} y={girderY} width={120} height={12} fill={C.blue} opacity={0.85} />
            {/* 片持ちで延びる先端部（支持なし） */}
            <Polygon points={`${pierX1 + 106},${girderY} 230,${girderY - 10} 230,${girderY + 2} ${pierX1 + 106},${girderY + 12}`} fill={C.orange} opacity={0.85} />
            <Line x1={210} y1={girderY - 10} x2={210} y2={girderY - 30} stroke={C.gray} strokeWidth={1.4} strokeDasharray="2 2" />
            <SvgText x={210} y={girderY - 34} fontSize={7.5} fill={C.gray} textAnchor="middle">架設済み桁を支点に</SvgText>
            <SvgText x={150} y={girderY - 46} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">片持ちで順次継ぎ足し（応力照査が必要）</SvgText>
            <Arrow x1={225} y1={groundY - 4} x2={225} y2={girderY + 4} color={C.red} w={1.6} />
            <SvgText x={236} y={groundY - 10} fontSize={7} fill={C.red}>たわみ</SvgText>
          </>
        ) : null}

        {mode === 'launching' ? (
          <>
            {/* 送出し桁（手延べ機付き） */}
            <Rect x={pierX1 - 60} y={girderY} width={pierX2 - pierX1 + 20} height={12} fill={C.blue} opacity={0.85} />
            <Polygon points={`${pierX2 - 40},${girderY} 250,${girderY + 1} 250,${girderY + 7} ${pierX2 - 40},${girderY + 12}`} fill={C.gray} />
            <SvgText x={246} y={girderY - 6} fontSize={7} fill={C.gray} textAnchor="middle">手延機</SvgText>
            <Arrow x1={pierX1 - 70} y1={girderY + 30} x2={pierX1 - 30} y2={girderY + 30} color={C.red} w={2} />
            <SvgText x={pierX1 - 50} y={girderY + 44} fontSize={7.5} fill={C.red} textAnchor="middle">送出し方向</SvgText>
            {/* すべり支承 */}
            {[pierX1, pierX2].map((px, i) => (
              <Rect key={i} x={px - 10} y={groundY - 2} width={20} height={5} fill={C.green} />
            ))}
            <SvgText x={150} y={groundY + 18} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">すべり装置で摩擦抵抗を低減しながら押出し</SvgText>
          </>
        ) : null}

        {mode === 'balanced-cantilever' ? (
          <>
            {/* 橋脚上から左右対称に張出し */}
            <Polygon points="150,118 90,128 90,136 150,130" fill={C.blue} opacity={0.85} />
            <Polygon points="150,118 210,128 210,136 150,130" fill={C.blue} opacity={0.85} />
            <Rect x={142} y={110} width={16} height={8} fill={C.dark} />
            {/* 移動作業車（ワーゲン） */}
            <Rect x={82} y={118} width={14} height={14} fill={C.orange} />
            <Rect x={204} y={118} width={14} height={14} fill={C.orange} />
            <SvgText x={89} y={112} fontSize={6.5} fill={C.orange} textAnchor="middle">ワーゲン</SvgText>
            <SvgText x={211} y={112} fontSize={6.5} fill={C.orange} textAnchor="middle">ワーゲン</SvgText>
            <SvgText x={150} y={100} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">左右対称に張出し施工（キャンバー管理が重要）</SvgText>
          </>
        ) : null}

        {note ? (
          <SvgText x={150} y={192} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   シールド工法の断面（泥水式／土圧式）
   ══════════════════════════════════════════ */
export function ShieldTunnelSection({
  mode,
  title,
  note,
}: {
  mode: 'slurry' | 'earth-pressure';
  title?: string;
  note?: string;
}) {
  const cx = 150, cy = 100, r = 60;
  return (
    <Wrap title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={0} width={300} height={198} fill="#F3EFE7" />
        {/* 地山（外周） */}
        <Circle cx={cx} cy={cy} r={r + 12} fill="#D7CCC8" stroke={C.dark} strokeWidth={1} />
        {/* セグメント（覆工リング・後方） */}
        <Circle cx={cx} cy={cy} r={r} fill="none" stroke={C.gray} strokeWidth={6} />
        <SvgText x={cx} y={cy - r - 18} fontSize={8} fill={C.gray} textAnchor="middle">セグメント（覆工）</SvgText>
        {/* カッターフェース（前面） */}
        <Rect x={cx - r + 6} y={cy - r + 6} width={16} height={(r - 6) * 2} fill={C.dark} opacity={0.85} />
        <SvgText x={cx - r - 4} y={cy} fontSize={7} fill={C.dark} textAnchor="end">カッター</SvgText>
        {/* チャンバー（切羽安定） */}
        <Rect x={cx - r + 22} y={cy - r + 10} width={28} height={(r - 10) * 2} fill={mode === 'slurry' ? C.blue : '#8D6E63'} opacity={0.55} />
        <SvgText x={cx - r + 36} y={cy + r + 14} fontSize={7.5} fill={mode === 'slurry' ? C.blue : '#8D6E63'} textAnchor="middle" fontWeight="bold">
          {mode === 'slurry' ? '泥水チャンバー' : '土砂チャンバー'}
        </SvgText>
        {mode === 'slurry' ? (
          <>
            <Arrow x1={cx - r - 30} y1={cy} x2={cx - r + 10} y2={cy} color={C.blue} w={2} />
            <SvgText x={cx - r - 32} y={cy - 6} fontSize={7} fill={C.blue} textAnchor="end">送泥（泥水圧で加圧）</SvgText>
            <Arrow x1={cx - r + 10} y1={cy + 20} x2={cx - r - 30} y2={cy + 24} color={C.green} w={1.8} />
            <SvgText x={cx - r - 32} y={cy + 34} fontSize={7} fill={C.green} textAnchor="end">排泥（泥水で地上輸送）</SvgText>
          </>
        ) : (
          <>
            <Rect x={cx - r + 50} y={cy - 5} width={60} height={10} fill={C.orange} opacity={0.8} />
            <SvgText x={cx - r + 80} y={cy - 10} fontSize={7} fill={C.orange} textAnchor="middle">スクリューコンベヤ</SvgText>
            <SvgText x={cx} y={cy + r + 28} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">掘削土砂の充満・加圧で切羽を安定</SvgText>
          </>
        )}
        {note ? (
          <SvgText x={150} y={192} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   鉄道の軌道構造（バラスト軌道／スラブ軌道）
   ══════════════════════════════════════════ */
export function RailwayTrackSection({
  mode,
  title,
  note,
}: {
  mode: 'ballast' | 'slab';
  title?: string;
  note?: string;
}) {
  const x0 = 60, w = 180, railY = 40;
  return (
    <Wrap title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* レール */}
        <Rect x={x0} y={railY} width={w} height={8} fill={C.gray} />
        <SvgText x={x0 - 8} y={railY + 6} fontSize={8} fill={C.gray} textAnchor="end">レール</SvgText>
        {mode === 'ballast' ? (
          <>
            {/* まくらぎ */}
            {[0, 1, 2, 3, 4].map(i => (
              <Rect key={i} x={x0 + 10 + i * 36} y={railY + 8} width={26} height={10} fill="#5D4037" />
            ))}
            <SvgText x={x0 - 8} y={railY + 16} fontSize={7.5} fill="#5D4037" textAnchor="end">まくらぎ</SvgText>
            {/* 道床（バラスト） */}
            <Polygon points={`${x0 - 20},${railY + 70} ${x0 + w + 20},${railY + 70} ${x0 + w - 10},${railY + 18} ${x0 + 10},${railY + 18}`} fill="#8D6E63" opacity={0.7} stroke={C.dark} strokeWidth={1} />
            <SvgText x={150} y={railY + 46} fontSize={8} fill="#5D4037" fontWeight="bold" textAnchor="middle">道床（バラスト）</SvgText>
            <SvgText x={150} y={railY + 88} fontSize={8} fill={C.dark} textAnchor="middle">路盤</SvgText>
            <Rect x={0} y={railY + 70} width={300} height={20} fill="#EFEBE3" />
            <SvgText x={150} y={railY + 108} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">変形しやすく、突き固め（タイタンピング）が必要</SvgText>
          </>
        ) : (
          <>
            {/* 締結装置 */}
            {[0, 1, 2, 3, 4].map(i => (
              <Rect key={i} x={x0 + 10 + i * 36} y={railY + 8} width={14} height={6} fill={C.red} />
            ))}
            <SvgText x={x0 - 8} y={railY + 14} fontSize={7} fill={C.red} textAnchor="end">締結装置</SvgText>
            {/* コンクリート軌道スラブ */}
            <Rect x={x0 - 20} y={railY + 18} width={w + 40} height={26} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
            <SvgText x={150} y={railY + 34} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">コンクリート軌道スラブ</SvgText>
            <Rect x={0} y={railY + 44} width={300} height={46} fill="#EFEBE3" />
            <SvgText x={150} y={railY + 70} fontSize={8} fill={C.dark} textAnchor="middle">路盤（CA モルタル等で支持）</SvgText>
            <SvgText x={150} y={railY + 108} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">変形が少なく、保守の頻度を低減できる</SvgText>
          </>
        )}
        {note ? (
          <SvgText x={150} y={192} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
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
