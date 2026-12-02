import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { C } from './KenchikuDenkiSvg';

/**
 * 1級電気工事施工管理技士「電気設備」科目(ds-setsubi-xxx)専用のSVG図解部品。
 * KenchikuDenkiSvg/ZukaiSvg/GasSvgの汎用プリミティブ(MultiColTable・KeyPoints等)で
 * 表現しにくい、電気設備特有の単線結線図・系統図・断面図を追加する。
 */

function Wrap({ children, ratio = 1.6, title }:
  { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
    </View>
  );
}

function Arrow({ x1, y1, x2, y2, color = C.dark, w = 1.8 }:
  { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = 7;
  const p1 = `${x2},${y2}`;
  const p2 = `${x2 - L * Math.cos(ang - 0.42)},${y2 - L * Math.sin(ang - 0.42)}`;
  const p3 = `${x2 - L * Math.cos(ang + 0.42)},${y2 - L * Math.sin(ang + 0.42)}`;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} />
      <Polygon points={`${p1} ${p2} ${p3}`} fill={color} />
    </G>
  );
}

/* ============================================================
 * 1. 架空送電線路の各種部材(ds-setsubi-174〜180)
 * ============================================================ */
export function OverheadLineDiagram({ variant, title }: {
  variant: 'tower' | 'insulator' | 'bundle' | 'vibration' | 'galloping' | 'salt';
  title?: string;
}) {
  if (variant === 'tower') {
    return (
      <Wrap ratio={1.7} title={title}>
        <Svg viewBox="0 0 300 180" width="100%" height="100%">
          {/* 直線鉄塔：垂直に吊り下げる懸垂がいし */}
          <Line x1={70} y1={10} x2={70} y2={150} stroke={C.gray} strokeWidth={3} />
          <Line x1={30} y1={30} x2={110} y2={30} stroke={C.gray} strokeWidth={3} />
          <Line x1={40} y1={10} x2={100} y2={150} stroke={C.gray} strokeWidth={1.4} />
          <Line x1={100} y1={10} x2={40} y2={150} stroke={C.gray} strokeWidth={1.4} />
          <Line x1={30} y1={30} x2={30} y2={46} stroke={C.dark} strokeWidth={1.6} />
          <Line x1={110} y1={30} x2={110} y2={46} stroke={C.dark} strokeWidth={1.6} />
          <Circle cx={30} cy={48} r={2.6} fill={C.blue} />
          <Circle cx={110} cy={48} r={2.6} fill={C.blue} />
          <SvgText x={70} y={166} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">直線鉄塔</SvgText>
          <SvgText x={70} y={178} fontSize={7.5} fill={C.gray} textAnchor="middle">がいしは垂直に吊下げ</SvgText>

          {/* 耐張鉄塔：水平張力を支える耐張がいし装置 */}
          <Line x1={230} y1={10} x2={230} y2={150} stroke={C.gray} strokeWidth={3} />
          <Line x1={190} y1={34} x2={270} y2={34} stroke={C.gray} strokeWidth={3} />
          <Line x1={200} y1={10} x2={260} y2={150} stroke={C.gray} strokeWidth={1.4} />
          <Line x1={260} y1={10} x2={200} y2={150} stroke={C.gray} strokeWidth={1.4} />
          <Line x1={190} y1={34} x2={160} y2={34} stroke={C.orange} strokeWidth={2.2} />
          <Line x1={270} y1={34} x2={300} y2={34} stroke={C.orange} strokeWidth={2.2} />
          <Circle cx={160} cy={34} r={2.6} fill={C.orange} />
          <Circle cx={300} cy={34} r={2.6} fill={C.orange} />
          <SvgText x={230} y={166} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">耐張鉄塔</SvgText>
          <SvgText x={230} y={178} fontSize={7.5} fill={C.orange} textAnchor="middle">がいしは水平方向に張力支持</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (variant === 'insulator') {
    const discs = [0, 1, 2, 3, 4];
    return (
      <Wrap ratio={1.6} title={title}>
        <Svg viewBox="0 0 300 190" width="100%" height="100%">
          <Line x1={60} y1={10} x2={240} y2={10} stroke={C.dark} strokeWidth={3} />
          <SvgText x={150} y={24} fontSize={8.5} fill={C.gray} textAnchor="middle">腕金（クロスアーム）</SvgText>
          <Line x1={150} y1={13} x2={150} y2={34} stroke={C.gray} strokeWidth={1.6} />
          {discs.map((i) => (
            <G key={i}>
              <Circle cx={150} cy={38 + i * 16} r={10} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} />
            </G>
          ))}
          <Line x1={150} y1={118} x2={150} y2={140} stroke={C.dark} strokeWidth={2.4} />
          <SvgText x={168} y={70} fontSize={8} fill={C.blue} fontWeight="bold">懸垂がいし（連結個数）</SvgText>

          <Path d="M 118 46 Q 100 40 112 26" stroke={C.red} strokeWidth={2} fill="none" />
          <Path d="M 182 46 Q 200 40 188 26" stroke={C.red} strokeWidth={2} fill="none" />
          <SvgText x={150} y={16} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle" />
          <SvgText x={226} y={34} fontSize={7.5} fill={C.red} fontWeight="bold">アークホーン</SvgText>

          <SvgText x={150} y={160} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 使用電圧が高いほど連結個数を増やし絶縁強度を確保</SvgText>
          <SvgText x={150} y={176} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ アークホーンはフラッシオーバ時のアークをがいしから離す</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (variant === 'bundle') {
    return (
      <Wrap ratio={1.75} title={title}>
        <Svg viewBox="0 0 300 170" width="100%" height="100%">
          <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">多導体方式：1相＝複数の素導体＋スペーサ</SvgText>
          <Rect x={110} y={34} width={80} height={14} fill={C.gray} rx={3} />
          <SvgText x={150} y={44} fontSize={7.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">スペーサ（間隔棒）</SvgText>
          <Circle cx={110} cy={70} r={14} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.4} />
          <Circle cx={190} cy={70} r={14} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.4} />
          <Line x1={110} y1={48} x2={110} y2={56} stroke={C.gray} strokeWidth={2} />
          <Line x1={190} y1={48} x2={190} y2={56} stroke={C.gray} strokeWidth={2} />
          <SvgText x={150} y={74} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">素導体</SvgText>

          <Line x1={60} y1={116} x2={240} y2={116} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
          <Arrow x1={90} y1={116} x2={90} y2={70} color={C.red} w={1.4} />
          <Arrow x1={210} y1={116} x2={210} y2={70} color={C.red} w={1.4} />
          <SvgText x={150} y={130} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">短絡時：素導体間に吸引・反発の電磁力</SvgText>

          <SvgText x={150} y={150} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ コロナ抑制・送電容量増。スペーサは電磁力に耐える強度が必要</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (variant === 'vibration') {
    return (
      <Wrap ratio={1.8} title={title}>
        <Svg viewBox="0 0 300 160" width="100%" height="100%">
          <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">微風振動：弱風による高周波・小振幅の振動</SvgText>
          <Path d="M 20 60 Q 32 46 44 60 Q 56 74 68 60 Q 80 46 92 60 Q 104 74 116 60 Q 128 46 140 60 Q 152 74 164 60 Q 176 46 188 60" stroke={C.blue} strokeWidth={2.4} fill="none" />
          <SvgText x={100} y={88} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">小振幅・高周波の繰返し振動（疲労の蓄積）</SvgText>

          <Rect x={200} y={46} width={60} height={28} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={6} />
          <Circle cx={230} cy={60} r={9} fill={C.orange} />
          <SvgText x={230} y={84} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">ダンパ</SvgText>
          <Line x1={190} y1={60} x2={200} y2={60} stroke={C.dark} strokeWidth={2} />
          <SvgText x={230} y={34} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">振動エネルギーを吸収</SvgText>

          <SvgText x={150} y={118} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ ダンパ・アーマロッドで疲労断線を防止</SvgText>
          <SvgText x={150} y={134} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 「断線原因にならず省略可」は誤り。放置は断線事故に直結</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (variant === 'galloping') {
    return (
      <Wrap ratio={1.8} title={title}>
        <Svg viewBox="0 0 300 160" width="100%" height="100%">
          <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">ギャロッピング：着氷雪＋風による低周波・大振幅振動</SvgText>
          <Path d="M 20 70 Q 70 20 120 70 Q 170 120 220 70 Q 250 42 280 70" stroke={C.purple} strokeWidth={2.6} fill="none" />
          <Path d="M 20 70 Q 70 110 120 70 Q 170 30 220 70 Q 250 98 280 70" stroke={C.light} strokeWidth={1.4} fill="none" strokeDasharray="4 3" />
          <SvgText x={150} y={16} fontSize={0} />
          <Circle cx={70} cy={20} r={5} fill={C.blue} />
          <SvgText x={70} y={38} fontSize={7} fill={C.blue}>着氷雪断面</SvgText>
          <Arrow x1={40} y1={92} x2={55} y2={78} color={C.gray} w={1.6} />
          <SvgText x={38} y={102} fontSize={7.5} fill={C.gray}>風</SvgText>

          <SvgText x={150} y={118} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">⚠ 相間短絡・スリートジャンプのおそれ</SvgText>
          <SvgText x={150} y={134} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 対策：相間スペーサ・難着雪リング（寒冷・積雪地域で発生）</SvgText>
        </Svg>
      </Wrap>
    );
  }
  // salt
  return (
    <Wrap ratio={1.8} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">塩害対策：沿面距離を長くしフラッシオーバを防止</SvgText>
        <Line x1={70} y1={26} x2={70} y2={40} stroke={C.gray} strokeWidth={2} />
        <Circle cx={70} cy={50} r={12} fill="#FFFFFF" stroke={C.gray} strokeWidth={2.2} />
        <Circle cx={70} cy={74} r={12} fill="#FFFFFF" stroke={C.gray} strokeWidth={2.2} />
        <SvgText x={70} y={98} fontSize={8} fill={C.gray} fontWeight="bold" textAnchor="middle">一般がいし</SvgText>

        <Line x1={220} y1={26} x2={220} y2={40} stroke={C.blue} strokeWidth={2} />
        <Path d="M 200 50 Q 220 40 240 50 Q 220 60 200 62 Q 220 66 240 62 Q 220 80 200 74 Q 220 90 240 74" stroke={C.blue} strokeWidth={2.4} fill="none" />
        <SvgText x={220} y={104} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">耐塩がいし（ひだが深く沿面距離が長い）</SvgText>

        <Path d="M 10 130 Q 40 120 70 130 Q 100 140 130 130 Q 160 120 190 130 Q 220 140 250 130 Q 280 120 300 130" stroke={C.light} strokeWidth={2} fill="none" />
        <SvgText x={150} y={118} fontSize={7.5} fill={C.gray} textAnchor="middle">（海岸付近：塩分付着）</SvgText>

        <SvgText x={150} y={152} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 全国一律ではなく汚損区分に応じた地域別設計が必要</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. 変圧器の特殊結線(V結線・スコット結線) ds-setsubi-207,208
 * ============================================================ */
export function TransformerConnectionDiagram({ variant, title }: {
  variant: 'v' | 'scott';
  title?: string;
}) {
  if (variant === 'v') {
    return (
      <Wrap ratio={1.6} title={title}>
        <Svg viewBox="0 0 300 190" width="100%" height="100%">
          <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">単相変圧器2台によるV結線（三相出力）</SvgText>
          {['R', 'S', 'T'].map((p, i) => (
            <SvgText key={p} x={60 + i * 90} y={32} fontSize={9} fill={C.gray} fontWeight="bold" textAnchor="middle">{p}</SvgText>
          ))}
          <Line x1={60} y1={36} x2={60} y2={60} stroke={C.gray} strokeWidth={2} />
          <Line x1={150} y1={36} x2={150} y2={60} stroke={C.gray} strokeWidth={2} />
          <Line x1={240} y1={36} x2={240} y2={60} stroke={C.gray} strokeWidth={2} />

          <Rect x={30} y={60} width={60} height={46} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} rx={6} />
          <SvgText x={60} y={87} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">変圧器①</SvgText>
          <Rect x={210} y={60} width={60} height={46} fill="#FFFFFF" stroke={C.orange} strokeWidth={2.2} rx={6} />
          <SvgText x={240} y={87} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">変圧器②</SvgText>

          <Line x1={90} y1={106} x2={150} y2={150} stroke={C.dark} strokeWidth={2.2} />
          <Line x1={150} y1={60} x2={150} y2={150} stroke={C.dark} strokeWidth={2.2} strokeDasharray="1 0" opacity={0} />
          <Line x1={150} y1={150} x2={210} y2={106} stroke={C.dark} strokeWidth={2.2} />
          <Line x1={90} y1={106} x2={150} y2={60} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
          <Line x1={210} y1={106} x2={150} y2={60} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
          <SvgText x={150} y={168} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">V字状に接続 → 三相負荷へ給電</SvgText>

          <SvgText x={150} y={184} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 出力容量は単相容量合計の約86.6%（√3/2）に低下</SvgText>
        </Svg>
      </Wrap>
    );
  }
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 300 195" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">スコット結線：三相→位相差90度の2組単相へ変換</SvgText>
        {['R', 'S', 'T'].map((p, i) => (
          <SvgText key={p} x={70 + i * 80} y={30} fontSize={9} fill={C.gray} fontWeight="bold" textAnchor="middle">{p}</SvgText>
        ))}
        <Line x1={70} y1={34} x2={70} y2={54} stroke={C.gray} strokeWidth={2} />
        <Line x1={150} y1={34} x2={150} y2={54} stroke={C.gray} strokeWidth={2} />
        <Line x1={230} y1={34} x2={230} y2={54} stroke={C.gray} strokeWidth={2} />

        <Rect x={40} y={54} width={60} height={40} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} rx={6} />
        <SvgText x={70} y={78} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">主座（M座）</SvgText>
        <Rect x={160} y={54} width={60} height={40} fill="#FFFFFF" stroke={C.purple} strokeWidth={2.2} rx={6} />
        <SvgText x={190} y={78} fontSize={8.5} fill={C.purple} fontWeight="bold" textAnchor="middle">ティー座（T座）</SvgText>
        <Line x1={100} y1={74} x2={160} y2={74} stroke={C.dark} strokeWidth={1.6} strokeDasharray="3 2" />

        <Arrow x1={70} y1={94} x2={70} y2={126} color={C.blue} w={1.8} />
        <Arrow x1={190} y1={94} x2={190} y2={126} color={C.purple} w={1.8} />
        <Rect x={30} y={126} width={80} height={28} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} rx={5} />
        <SvgText x={70} y={144} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">単相出力①（0度）</SvgText>
        <Rect x={150} y={126} width={80} height={28} fill="#F3E5F5" stroke={C.purple} strokeWidth={1.6} rx={5} />
        <SvgText x={190} y={144} fontSize={8} fill={C.purple} fontWeight="bold" textAnchor="middle">単相出力②（90度）</SvgText>

        <SvgText x={130} y={172} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">電気鉄道の単相負荷に供給</SvgText>
        <SvgText x={150} y={188} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 三相側の負荷不平衡を軽減するのが採用の主目的</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. 配電方式の比較 ds-setsubi-215,216
 * ============================================================ */
export function DistributionWiringDiagram({ highlightNeutral, title }: {
  highlightNeutral?: boolean;
  title?: string;
}) {
  const col = [
    { x: 16, label: '単相2線式', wires: 2, neutral: false },
    { x: 92, label: '単相3線式', wires: 3, neutral: true },
    { x: 168, label: '三相3線式', wires: 3, neutral: false },
    { x: 244, label: '三相4線式', wires: 4, neutral: true },
  ];
  return (
    <Wrap ratio={1.65} title={title}>
      <Svg viewBox="0 0 300 180" width="100%" height="100%">
        {col.map((c, ci) => (
          <G key={ci}>
            {Array.from({ length: c.wires }).map((_, i) => {
              const isNeutral = c.neutral && i === c.wires - 1;
              const hl = isNeutral && highlightNeutral;
              return (
                <Line
                  key={i}
                  x1={c.x} y1={30 + i * 12} x2={c.x + 52} y2={30 + i * 12}
                  stroke={hl ? C.red : (isNeutral ? C.gray : C.blue)}
                  strokeWidth={hl ? 2.6 : 2}
                  strokeDasharray={isNeutral ? '4 2' : undefined}
                />
              );
            })}
            <SvgText x={c.x + 26} y={20} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">{c.label}</SvgText>
            <SvgText x={c.x + 26} y={94} fontSize={7} fill={c.neutral ? C.gray : C.light} textAnchor="middle">
              {c.neutral ? '中性線あり' : '中性線なし'}
            </SvgText>
          </G>
        ))}
        <SvgText x={150} y={122} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">
          三相4線式は三相3線＋中性線で単相・三相の負荷に両対応
        </SvgText>
        {highlightNeutral ? (
          <>
            <SvgText x={150} y={140} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">
              ⚠ 負荷不平衡・第3次高調波の重畳で中性線に電流が流れる
            </SvgText>
            <SvgText x={150} y={158} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">
              ⇒「中性線電流は常にゼロ」は誤り。太さは不平衡分も考慮して選定
            </SvgText>
          </>
        ) : (
          <SvgText x={150} y={142} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">
            ⇒ 単相3線式は2電圧、三相4線式は相電圧・線間電圧を両方利用できる
          </SvgText>
        )}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. スポットネットワーク受電方式 ds-setsubi-169
 * ============================================================ */
export function SpotNetworkDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 300 195" width="100%" height="100%">
        <SvgText x={150} y={12} fontSize={9} fill={C.gray} textAnchor="middle">複数の配電線（常時並列受電）</SvgText>
        {[70, 150, 230].map((x, i) => (
          <G key={i}>
            <Line x1={x} y1={16} x2={x} y2={40} stroke={C.dark} strokeWidth={2} />
            <Rect x={x - 26} y={40} width={52} height={22} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} rx={4} />
            <SvgText x={x} y={55} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">NW変圧器</SvgText>
            <Line x1={x} y1={62} x2={x} y2={84} stroke={C.dark} strokeWidth={2} />
            <Rect x={x - 28} y={84} width={56} height={20} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
            <SvgText x={x} y={98} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">プロテクタ</SvgText>
            <Line x1={x} y1={104} x2={x} y2={130} stroke={C.dark} strokeWidth={2} />
          </G>
        ))}
        <Line x1={44} y1={130} x2={256} y2={130} stroke={C.dark} strokeWidth={3} />
        <SvgText x={150} y={126} fontSize={7.5} fill={C.gray} textAnchor="middle">共通母線</SvgText>
        <Line x1={150} y1={133} x2={150} y2={156} stroke={C.dark} strokeWidth={2.4} />
        <Rect x={100} y={156} width={100} height={26} fill="#E8F5E9" stroke={C.green} strokeWidth={2} rx={5} />
        <SvgText x={150} y={173} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">需要家負荷</SvgText>

        <SvgText x={150} y={192} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠「常に1回線のみ使用」は誤り。逆電力検出で事故回線のみ自動切離し</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 変電所の母線方式 ds-setsubi-156
 * ============================================================ */
export function BusConfigDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        {/* 単一母線 */}
        <SvgText x={50} y={14} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">単一母線</SvgText>
        <Line x1={16} y1={30} x2={84} y2={30} stroke={C.dark} strokeWidth={3} />
        {[26, 50, 74].map((x, i) => (
          <G key={i}>
            <Line x1={x} y1={30} x2={x} y2={46} stroke={C.gray} strokeWidth={1.6} />
            <Rect x={x - 5} y={46} width={10} height={8} fill={C.blue} />
          </G>
        ))}
        <SvgText x={50} y={70} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">全停電リスク</SvgText>

        {/* 二重母線 */}
        <SvgText x={150} y={14} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">二重母線</SvgText>
        <Line x1={116} y1={26} x2={184} y2={26} stroke={C.dark} strokeWidth={2.6} />
        <Line x1={116} y1={38} x2={184} y2={38} stroke={C.dark} strokeWidth={2.6} />
        <Rect x={146} y={28} width={8} height={8} fill={C.purple} />
        <SvgText x={150} y={52} fontSize={6.5} fill={C.purple} fontWeight="bold" textAnchor="middle">バスタイ遮断器</SvgText>
        {[126, 174].map((x, i) => (
          <G key={i}>
            <Line x1={x} y1={38} x2={x} y2={58} stroke={C.gray} strokeWidth={1.6} />
            <Rect x={x - 5} y={58} width={10} height={8} fill={C.blue} />
          </G>
        ))}
        <SvgText x={150} y={74} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">片方停止でも送電継続</SvgText>

        {/* 1.5遮断器方式 */}
        <SvgText x={250} y={14} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">1.5遮断器方式</SvgText>
        <Line x1={216} y1={26} x2={284} y2={26} stroke={C.dark} strokeWidth={2} />
        <Line x1={216} y1={46} x2={284} y2={46} stroke={C.dark} strokeWidth={2} />
        {[230, 250, 270].map((x, i) => (
          <G key={i}>
            <Line x1={x} y1={26} x2={x} y2={46} stroke={C.gray} strokeWidth={1.6} />
            <Rect x={x - 5} y={32} width={10} height={8} fill={C.green} />
          </G>
        ))}
        <SvgText x={250} y={66} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">2回線に3遮断器</SvgText>

        <SvgText x={150} y={104} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">信頼度：単一母線 ＜ 二重母線 ≒ 1.5遮断器方式</SvgText>
        <SvgText x={150} y={122} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 信頼度が必要な基幹系統ほど母線を多重化する</SvgText>
        <SvgText x={150} y={140} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠「単一母線の方が信頼性が高い」は逆の記述</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. 同期発電機の並列投入条件 ds-setsubi-171
 * ============================================================ */
export function SyncConditionsDiagram({ title }: { title?: string }) {
  const conds = [
    { label: '電圧の大きさ', ok: true },
    { label: '周波数', ok: true },
    { label: '位相', ok: true },
    { label: '相回転（相順）', ok: true },
  ];
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 300 195" width="100%" height="100%">
        <Circle cx={60} cy={60} r={30} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={60} y={56} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">発電機</SvgText>
        <SvgText x={60} y={70} fontSize={8} fill={C.blue} textAnchor="middle">G</SvgText>
        <Arrow x1={90} y1={60} x2={140} y2={60} color={C.dark} w={2} />
        <Rect x={140} y={48} width={30} height={24} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={155} y={64} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">同期検定器</SvgText>
        <Arrow x1={170} y1={60} x2={220} y2={60} color={C.dark} w={2} />
        <Rect x={220} y={30} width={60} height={60} fill="#E8F5E9" stroke={C.green} strokeWidth={2} rx={6} />
        <SvgText x={250} y={64} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">系統</SvgText>

        {conds.map((c, i) => (
          <G key={i}>
            <Circle cx={30} cy={110 + i * 20} r={5} fill={C.green} />
            <SvgText x={42} y={113 + i * 20} fontSize={8.5} fill={C.dark} fontWeight="bold">{c.label}：一致していること</SvgText>
          </G>
        ))}
        <SvgText x={150} y={192} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 相順不一致での投入は大電流・機器損傷を招く危険事故</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 非接地方式(6.6kV配電系統)の1線地絡 ds-setsubi-194
 * ============================================================ */
export function NeutralGroundingDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 300 195" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">非接地方式：中性点を大地に接続しない</SvgText>
        <Circle cx={60} cy={50} r={22} fill="#FFFFFF" stroke={C.gray} strokeWidth={2.2} />
        <SvgText x={60} y={54} fontSize={8} fill={C.gray} fontWeight="bold" textAnchor="middle">変圧器</SvgText>
        <Circle cx={60} cy={72} r={2.6} fill={C.gray} />
        <SvgText x={76} y={76} fontSize={7} fill={C.gray}>中性点（接地なし）</SvgText>

        {['R', 'S', 'T'].map((p, i) => {
          const y = 40 + i * 20;
          const fault = i === 1;
          return (
            <G key={p}>
              <Line x1={82} y1={y} x2={250} y2={y} stroke={fault ? C.red : C.blue} strokeWidth={fault ? 2.6 : 2} />
              <SvgText x={260} y={y + 3} fontSize={8} fill={fault ? C.red : C.blue} fontWeight="bold">{p}</SvgText>
              {!fault && (
                <Line x1={200} y1={y} x2={200} y2={150} stroke={C.light} strokeWidth={1.2} strokeDasharray="3 2" />
              )}
            </G>
          );
        })}
        <Circle cx={160} cy={60} r={4} fill={C.red} />
        <SvgText x={160} y={46} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">1線地絡</SvgText>
        <Line x1={160} y1={64} x2={160} y2={150} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 2" />
        <Line x1={200} y1={150} x2={160} y2={150} stroke={C.gray} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={180} y={163} fontSize={7} fill={C.gray}>対地静電容量を介した充電電流</SvgText>

        <SvgText x={150} y={178} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 地絡電流は小さいが健全相の対地電圧がむしろ上昇</SvgText>
        <SvgText x={150} y={192} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 電圧面のリスクがあり、DGR等の地絡保護は省略できない</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. 高圧受電設備の主遮断装置方式 ds-setsubi-192
 * ============================================================ */
export function MainBreakerTypeDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 180" width="100%" height="100%">
        <SvgText x={85} y={14} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">CB形</SvgText>
        <Line x1={85} y1={18} x2={85} y2={34} stroke={C.dark} strokeWidth={2} />
        <Rect x={55} y={34} width={60} height={24} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} rx={5} />
        <SvgText x={85} y={50} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">VCB</SvgText>
        <Line x1={85} y1={58} x2={85} y2={74} stroke={C.dark} strokeWidth={2} />
        <Rect x={55} y={74} width={60} height={22} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} rx={5} />
        <SvgText x={85} y={89} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">OCR等</SvgText>
        <SvgText x={85} y={112} fontSize={7.5} fill={C.dark} fontWeight="bold" textAnchor="middle">大容量・高度な保護協調</SvgText>

        <SvgText x={220} y={14} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">PF・S形</SvgText>
        <Line x1={220} y1={18} x2={220} y2={34} stroke={C.dark} strokeWidth={2} />
        <Rect x={190} y={34} width={60} height={24} fill="#FFFFFF" stroke={C.orange} strokeWidth={2.2} rx={5} />
        <SvgText x={220} y={50} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">LBS</SvgText>
        <Line x1={220} y1={58} x2={220} y2={74} stroke={C.dark} strokeWidth={2} />
        <Rect x={190} y={74} width={60} height={22} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={5} />
        <SvgText x={220} y={89} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">限流ヒューズ</SvgText>
        <SvgText x={220} y={112} fontSize={7.5} fill={C.dark} fontWeight="bold" textAnchor="middle">小容量（目安300kVA以下）</SvgText>

        <SvgText x={150} y={140} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 需要設備容量に応じて方式を選定する</SvgText>
        <SvgText x={150} y={158} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠「完全に同等で差異なし」は誤り。適用範囲が異なる</SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
});
