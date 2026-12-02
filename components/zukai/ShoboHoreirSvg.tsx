import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G, Ellipse } from 'react-native-svg';

/** 標準カラーパレット（消防設備士・類別/法令系の新規プリミティブ共通） */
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

/**
 * 取付面（感知器を設置する天井等）の高さが上がるほど、選べる感知器の種別が
 * 絞られていく様子を示す帯図。低い帯を下、高い帯を上に積み上げて表示する。
 */
export function HeightZoneBands({
  zones,
  axisLabel = '取付面の高さ',
  note,
  title,
}: {
  zones: { range: string; items: string[]; color?: string }[];
  axisLabel?: string;
  note?: string;
  title?: string;
}) {
  const pal = [C.green, C.blue, C.orange, C.red, C.purple];
  const W = 320;
  const top = 24;
  const rowH = 18;
  const gap = 4;
  const heights = zones.map(z => rowH + Math.max(0, z.items.length - 1) * 10.5 + gap);
  const totalH = heights.reduce((a, b) => a + b, 0);
  const H = top + totalH + (note ? 26 : 10);
  // 画面上では「高い帯」を上に描くため、配列を反転した順でy位置を積む
  const order = zones.map((z, i) => ({ z, h: heights[i], col: z.color ?? pal[i % pal.length] })).reverse();
  let y = top;
  const placed = order.map(o => {
    const by = y;
    y += o.h;
    return { ...o, by };
  });
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={8} y={14} fontSize={8.5} fill={C.gray}>{axisLabel}</SvgText>
        <Line x1={62} y1={top - 6} x2={62} y2={top + totalH - gap} stroke={C.dark} strokeWidth={1.3} />
        <Polygon points={`62,${top - 10} 58,${top - 2} 66,${top - 2}`} fill={C.dark} />
        <SvgText x={62} y={top + totalH + 2} fontSize={7.5} fill={C.gray} textAnchor="middle">低い</SvgText>
        <SvgText x={62} y={top - 12} fontSize={7.5} fill={C.gray} textAnchor="middle">高い</SvgText>
        {placed.map(p => (
          <G key={p.z.range}>
            <Rect x={72} y={p.by} width={W - 86} height={p.h - gap} fill="#FFFFFF" stroke={p.col} strokeWidth={1.6} rx={4} />
            <Rect x={72} y={p.by} width={6} height={p.h - gap} fill={p.col} rx={2} />
            <SvgText x={80} y={p.by + 12} fontSize={8.5} fill={p.col} fontWeight="bold">{p.z.range}</SvgText>
            {p.z.items.map((it, j) => (
              <SvgText key={j} x={80} y={p.by + 12 + (j + 1) * 10.5} fontSize={7.8} fill={C.dark}>・{it}</SvgText>
            ))}
          </G>
        ))}
        {note ? <SvgText x={W / 2} y={H - 8} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/**
 * ガス漏れ検知器の設置位置（比重が1未満の軽いガス／1を超える重いガスで
 * 検知器を天井付近に置くか床付近に置くかが変わることを示す断面図）。
 */
export function GasDetectorPlacement({
  heavy = false,
  title,
}: {
  heavy?: boolean;
  title?: string;
}) {
  const W = 300, H = 170;
  const ceilingY = 20, floorY = 140;
  const detY = heavy ? floorY - 14 : ceilingY + 14;
  const col = heavy ? C.orange : C.blue;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <Line x1={20} y1={ceilingY} x2={280} y2={ceilingY} stroke={C.dark} strokeWidth={2} />
        <SvgText x={282} y={ceilingY + 4} fontSize={8} fill={C.gray}>天井</SvgText>
        <Line x1={20} y1={floorY} x2={280} y2={floorY} stroke={C.dark} strokeWidth={2} />
        <SvgText x={282} y={floorY + 4} fontSize={8} fill={C.gray}>床</SvgText>
        {/* 燃焼器 */}
        <Rect x={40} y={floorY - 22} width={30} height={22} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.4} rx={3} />
        <SvgText x={55} y={floorY + 14} fontSize={8} fill={C.gray} textAnchor="middle">燃焼器</SvgText>
        {/* ガスの広がり（濃淡） */}
        {heavy ? (
          <Rect x={20} y={floorY - 26} width={260} height={26} fill={C.orange} opacity={0.14} />
        ) : (
          <Rect x={20} y={ceilingY} width={260} height={26} fill={C.blue} opacity={0.14} />
        )}
        {/* 検知器 */}
        <Rect x={190} y={detY - 8} width={34} height={16} fill="#FFFFFF" stroke={col} strokeWidth={2} rx={3} />
        <SvgText x={207} y={detY + 3} fontSize={7.5} fill={col} fontWeight="bold" textAnchor="middle">検知器</SvgText>
        {/* 垂直方向の離隔（面から0.3m以内） */}
        <Line x1={160} y1={heavy ? floorY : ceilingY} x2={160} y2={detY} stroke={col} strokeWidth={1.4} />
        <SvgText x={150} y={(detY + (heavy ? floorY : ceilingY)) / 2 + 3} fontSize={7.6} fill={col} fontWeight="bold" textAnchor="end">0.3m以内</SvgText>
        {/* 水平方向の離隔（燃焼器から） */}
        <Line x1={70} y1={detY + (heavy ? 14 : -14)} x2={207} y2={detY + (heavy ? 14 : -14)} stroke={col} strokeWidth={1.2} strokeDasharray="4,3" />
        <SvgText x={138} y={detY + (heavy ? 26 : -18)} fontSize={7.8} fill={col} fontWeight="bold" textAnchor="middle">
          水平距離 {heavy ? '4m' : '8m'}以内
        </SvgText>
        <SvgText x={150} y={158} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {heavy ? '空気より重いガス（比重1超）→ 床面近くに設置' : '空気より軽いガス（比重1未満）→ 天井面近くに設置'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/**
 * 屋内消火栓等の加圧送水装置（ポンプ方式・高架水槽方式・圧力水槽方式・
 * 加圧水槽方式）の送水の仕組みを簡略化した模式図で示す。
 */
export function PressureSupplySystem({
  type,
  title,
}: {
  type: 'pump' | 'elevated' | 'pressureTank' | 'gasTank';
  title?: string;
}) {
  const W = 300, H = 180;
  const groundY = 150;
  const buildingX = 190, buildingW = 70, buildingTopY = 20;
  const building = (
    <G>
      <Rect x={buildingX} y={buildingTopY} width={buildingW} height={groundY - buildingTopY} fill="#F5F8FC" stroke={C.gray} strokeWidth={1.4} />
      {[1, 2, 3, 4].map(i => (
        <Line key={i} x1={buildingX} y1={buildingTopY + ((groundY - buildingTopY) / 5) * i} x2={buildingX + buildingW} y2={buildingTopY + ((groundY - buildingTopY) / 5) * i} stroke={C.light} strokeWidth={1} />
      ))}
      <SvgText x={buildingX + buildingW / 2} y={groundY + 14} fontSize={8} fill={C.gray} textAnchor="middle">建築物（消火栓等）</SvgText>
    </G>
  );
  const ground = <Line x1={10} y1={groundY} x2={290} y2={groundY} stroke={C.dark} strokeWidth={2} />;

  let content: React.ReactNode = null;
  if (type === 'pump') {
    content = (
      <G>
        <Rect x={30} y={groundY - 40} width={40} height={40} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} rx={4} />
        <SvgText x={50} y={groundY - 16} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">水源</SvgText>
        <Circle cx={100} cy={groundY - 20} r={14} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
        <SvgText x={100} y={groundY - 17} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">P</SvgText>
        <SvgText x={100} y={groundY + 14} fontSize={8} fill={C.red} textAnchor="middle">電動ポンプ</SvgText>
        <Path d={`M 70 ${groundY - 20} H 86`} stroke={C.blue} strokeWidth={2} fill="none" />
        <Path d={`M 114 ${groundY - 20} H ${buildingX}`} stroke={C.blue} strokeWidth={2.4} fill="none" />
        <Polygon points={`${buildingX - 2},${groundY - 24} ${buildingX - 2},${groundY - 16} ${buildingX + 6},${groundY - 20}`} fill={C.blue} />
        <SvgText x={150} y={groundY - 2} fontSize={7.6} fill={C.gray} textAnchor="middle">電動機で加圧（最も一般的）</SvgText>
      </G>
    );
  } else if (type === 'elevated') {
    const tankY = buildingTopY - 20;
    content = (
      <G>
        <Rect x={buildingX - 30} y={tankY} width={50} height={26} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.8} rx={3} />
        <SvgText x={buildingX - 5} y={tankY + 17} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">高架水槽</SvgText>
        <Line x1={buildingX - 5} y1={tankY + 26} x2={buildingX - 5} y2={groundY - 20} stroke={C.blue} strokeWidth={2.2} />
        <Path d={`M ${buildingX - 5} ${groundY - 20} H ${buildingX}`} stroke={C.blue} strokeWidth={2.2} fill="none" />
        <Line x1={buildingX - 40} y1={tankY + 13} x2={buildingX - 40} y2={groundY} stroke={C.dark} strokeWidth={1} strokeDasharray="3,3" />
        <SvgText x={buildingX - 44} y={(tankY + 13 + groundY) / 2} fontSize={7.6} fill={C.dark} textAnchor="end">落差H</SvgText>
        <SvgText x={buildingX - 5} y={14} fontSize={7.6} fill={C.gray} textAnchor="middle">自然落差（自重）で送水</SvgText>
      </G>
    );
  } else if (type === 'pressureTank') {
    content = (
      <G>
        <Rect x={30} y={groundY - 40} width={70} height={32} fill="#FFFFFF" stroke={C.orange} strokeWidth={1.8} rx={14} />
        <Rect x={32} y={groundY - 38} width={66} height={12} fill={C.orange} opacity={0.3} rx={6} />
        <SvgText x={65} y={groundY - 30} fontSize={7.2} fill={C.orange} textAnchor="middle" fontWeight="bold">圧縮空気</SvgText>
        <SvgText x={65} y={groundY - 12} fontSize={7.2} fill={C.blue} textAnchor="middle" fontWeight="bold">水</SvgText>
        <SvgText x={65} y={groundY + 14} fontSize={8} fill={C.gray} textAnchor="middle">密閉水槽（圧力水槽）</SvgText>
        <Path d={`M 100 ${groundY - 24} H ${buildingX}`} stroke={C.blue} strokeWidth={2.2} fill="none" />
        <SvgText x={150} y={groundY - 2} fontSize={7.6} fill={C.gray} textAnchor="middle">圧縮空気の圧力で水を押し出す</SvgText>
      </G>
    );
  } else {
    content = (
      <G>
        <Rect x={30} y={groundY - 40} width={55} height={32} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.8} rx={14} />
        <SvgText x={57} y={groundY - 20} fontSize={7.2} fill={C.blue} textAnchor="middle" fontWeight="bold">水</SvgText>
        <Circle cx={100} cy={groundY - 30} r={10} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.8} />
        <SvgText x={100} y={groundY - 27} fontSize={6.5} fill={C.purple} textAnchor="middle" fontWeight="bold">ガス</SvgText>
        <Path d={`M 90 ${groundY - 30} H 85`} stroke={C.purple} strokeWidth={1.6} fill="none" />
        <SvgText x={57} y={groundY + 14} fontSize={8} fill={C.gray} textAnchor="middle">加圧水槽（窒素ガス等）</SvgText>
        <Path d={`M 85 ${groundY - 24} H ${buildingX}`} stroke={C.blue} strokeWidth={2.2} fill="none" />
        <SvgText x={150} y={groundY - 2} fontSize={7.6} fill={C.gray} textAnchor="middle">電動機不要・停電の影響を受けにくい</SvgText>
      </G>
    );
  }

  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {ground}
        {building}
        {content}
      </Svg>
    </Wrap>
  );
}

/**
 * 屋外タンク貯蔵所等に用いる固定泡放出口（I型・II型・III型・IV型・特型）の
 * 泡の注入経路の違いを、タンクの断面図で示す。
 */
export function FoamTankInjection({
  type,
  title,
}: {
  type: 'I' | 'II' | 'III' | 'IV' | 'special';
  title?: string;
}) {
  const W = 300, H = 180;
  const tankX = 50, tankW = 200, liquidTopY = 70, tankBottomY = 150, tankTopY = 30;
  const isFloating = type === 'special';
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* タンク躯体 */}
        <Rect x={tankX} y={tankTopY} width={tankW} height={tankBottomY - tankTopY} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
        {/* 液面（油） */}
        <Rect x={tankX} y={liquidTopY} width={tankW} height={tankBottomY - liquidTopY} fill={C.orange} opacity={0.22} />
        <Line x1={tankX} y1={liquidTopY} x2={tankX + tankW} y2={liquidTopY} stroke={C.orange} strokeWidth={1.4} strokeDasharray="4,3" />
        <SvgText x={tankX + tankW - 6} y={liquidTopY - 4} fontSize={7.5} fill={C.orange} textAnchor="end">油面</SvgText>

        {isFloating ? (
          <G>
            {/* 浮き屋根 */}
            <Rect x={tankX + 6} y={liquidTopY - 8} width={tankW - 12} height={10} fill={C.gray} opacity={0.5} />
            <Rect x={tankX + 6} y={liquidTopY - 8} width={14} height={10} fill={C.red} opacity={0.6} />
            <SvgText x={tankX + 13} y={liquidTopY - 12} fontSize={7} fill={C.red} textAnchor="middle">シール部</SvgText>
            <Path d="M 70 40 q 0 20 -6 30" stroke={C.blue} strokeWidth={2.2} fill="none" />
            <Polygon points="64,70 60,62 68,64" fill={C.blue} />
            <SvgText x={100} y={48} fontSize={8} fill={C.dark}>特型：環状部（シール部）に泡を放出</SvgText>
          </G>
        ) : type === 'I' || type === 'II' ? (
          <G>
            {/* 反射板から静かに流下 */}
            <Rect x={tankX + 10} y={tankTopY + 6} width={26} height={6} fill={C.gray} />
            <SvgText x={tankX + 23} y={tankTopY - 2} fontSize={7} fill={C.gray} textAnchor="middle">反射板</SvgText>
            <Path d={`M ${tankX + 23} ${tankTopY + 12} q -2 30 0 ${liquidTopY - tankTopY - 12}`} stroke={C.blue} strokeWidth={2.2} fill="none" />
            <Polygon points={`${tankX + 22},${liquidTopY} ${tankX + 18},${liquidTopY - 9} ${tankX + 26},${liquidTopY - 9}`} fill={C.blue} />
            {type === 'II' && (
              <Rect x={tankX + 4} y={liquidTopY - 6} width={6} height={14} fill={C.green} />
            )}
            <SvgText x={120} y={44} fontSize={8} fill={C.dark}>
              {type === 'I' ? 'I型：側壁に沿わせて静かに流下' : 'II型：泡だまり（フォームダム）で液面を乱さず展開'}
            </SvgText>
          </G>
        ) : type === 'III' ? (
          <G>
            {/* 底部から注入し浮上 */}
            <Path d={`M ${tankX + 30} ${tankBottomY - 4} V ${(liquidTopY + tankBottomY) / 2}`} stroke={C.green} strokeWidth={2.4} fill="none" />
            {[0, 1, 2].map(i => (
              <Circle key={i} cx={tankX + 30 + (i - 1) * 3} cy={(liquidTopY + tankBottomY) / 2 - 14 - i * 10} r={3} fill={C.green} opacity={0.8} />
            ))}
            <SvgText x={tankX + 30} y={tankBottomY + 14} fontSize={7} fill={C.green} textAnchor="middle">発泡機</SvgText>
            <SvgText x={150} y={44} fontSize={8} fill={C.dark}>III型：底部から圧入し油中を浮上（表面下注入）</SvgText>
          </G>
        ) : (
          <G>
            {/* ホース（格納筒）で液面付近まで案内 */}
            <Rect x={tankX + 24} y={tankBottomY - 16} width={14} height={14} fill={C.purple} opacity={0.3} rx={3} />
            <SvgText x={tankX + 31} y={tankBottomY + 14} fontSize={7} fill={C.purple} textAnchor="middle">格納筒</SvgText>
            <Path d={`M ${tankX + 31} ${tankBottomY - 16} q 6 -40 0 ${-(tankBottomY - 16 - liquidTopY - 6)}`} stroke={C.purple} strokeWidth={2} strokeDasharray="3,2" fill="none" />
            <Circle cx={tankX + 31} cy={liquidTopY + 6} r={4} fill={C.purple} />
            <SvgText x={150} y={44} fontSize={8} fill={C.dark}>IV型：ホースで液面付近まで案内（反表面下注入）</SvgText>
          </G>
        )}
        <SvgText x={tankX + tankW / 2} y={H - 6} fontSize={8} fill={C.gray} textAnchor="middle">固定屋根式タンクの断面（模式図）</SvgText>
      </Svg>
    </Wrap>
  );
}

/**
 * 避難器具の降下空間（器具が安全に降下動作できる空間）と、着地後の
 * 避難空地（安全な空地）の位置関係を建物の断面で示す。
 */
export function EvacuationSpace({ title }: { title?: string }) {
  const W = 300, H = 190;
  const wallX = 140, groundY = 160, openY = 40, openH = 30;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 建物の壁 */}
        <Rect x={wallX} y={10} width={30} height={groundY - 10} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} />
        {/* 開口部 */}
        <Rect x={wallX} y={openY} width={30} height={openH} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} />
        <SvgText x={wallX - 4} y={openY + openH / 2 + 3} fontSize={7.5} fill={C.blue} textAnchor="end">開口部</SvgText>
        {/* 降下空間（器具の降下動作に必要な空間） */}
        <Rect x={wallX - 60} y={openY} width={60} height={groundY - openY} fill={C.green} opacity={0.14} stroke={C.green} strokeWidth={1.6} strokeDasharray="4,3" />
        <SvgText x={wallX - 30} y={openY + 14} fontSize={7.8} fill={C.green} fontWeight="bold" textAnchor="middle">降下空間</SvgText>
        <SvgText x={wallX - 30} y={(openY + groundY) / 2} fontSize={7} fill={C.green} textAnchor="middle">器具の動作に{"\n"}支障がない空間</SvgText>
        {/* 地面 */}
        <Line x1={10} y1={groundY} x2={290} y2={groundY} stroke={C.dark} strokeWidth={2} />
        {/* 避難空地 */}
        <Rect x={wallX - 130} y={groundY} width={70} height={22} fill={C.orange} opacity={0.16} stroke={C.orange} strokeWidth={1.6} strokeDasharray="4,3" />
        <SvgText x={wallX - 95} y={groundY + 14} fontSize={7.8} fill={C.orange} fontWeight="bold" textAnchor="middle">避難空地</SvgText>
        <SvgText x={wallX - 95} y={groundY - 6} fontSize={7} fill={C.gray} textAnchor="middle">着地後の安全な空地</SvgText>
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
