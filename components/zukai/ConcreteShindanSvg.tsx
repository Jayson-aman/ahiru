import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * コンクリート技士・診断士「劣化診断・補修補強」(cc-q-sd-001〜100) 用の
 * 汎用パラメータ化SVG図解プリミティブ。
 * カラーパレットはZukaiSvgのCを使用（blue/red/green/orange/gray/dark/light）。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/* ============================================================
 * 1. 中性化の断面図（かぶり・中性化深さ・中性化残り）
 * ========================================================== */
export function CarbonationCrossSection({
  coverMm,
  carbonationMm,
  title,
}: { coverMm: number; carbonationMm: number; title?: string }) {
  const x0 = 50, x1 = 270, y0 = 30, y1 = 100;
  const maxMm = Math.max(coverMm, carbonationMm) * 1.25;
  const scale = (x1 - x0) / maxMm;
  const xCarb = x0 + carbonationMm * scale;
  const xCover = x0 + coverMm * scale;
  const residual = coverMm - carbonationMm;
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {/* 中性化域 */}
        <Rect x={x0} y={y0} width={xCarb - x0} height={y1 - y0} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.3} />
        <SvgText x={(x0 + xCarb) / 2} y={(y0 + y1) / 2 - 4} fontSize={8.5} fill={C.gray} textAnchor="middle" fontWeight="bold">中性化域</SvgText>
        <SvgText x={(x0 + xCarb) / 2} y={(y0 + y1) / 2 + 9} fontSize={7.5} fill={C.gray} textAnchor="middle">pH10以下</SvgText>
        {/* 健全域 */}
        <Rect x={xCarb} y={y0} width={x1 - xCarb} height={y1 - y0} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.3} />
        <SvgText x={(xCarb + x1) / 2} y={(y0 + y1) / 2 - 4} fontSize={8.5} fill={C.blue} textAnchor="middle" fontWeight="bold">健全域</SvgText>
        <SvgText x={(xCarb + x1) / 2} y={(y0 + y1) / 2 + 9} fontSize={7.5} fill={C.blue} textAnchor="middle">pH12以上</SvgText>
        {/* CO2矢印 */}
        <Arrow x1={x0 - 22} y1={y0 + 18} x2={x0 - 2} y2={y0 + 18} color={C.orange} w={1.8} />
        <SvgText x={x0 - 24} y={y0 + 14} fontSize={8} fill={C.orange} textAnchor="end" fontWeight="bold">CO₂</SvgText>
        {/* 鉄筋（かぶり位置） */}
        <Circle cx={xCover} cy={(y0 + y1) / 2} r={7} fill={C.dark} />
        <SvgText x={xCover} y={y0 - 8} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">鉄筋</SvgText>
        {/* 中性化深さ寸法線 */}
        <Line x1={x0} y1={y1 + 12} x2={xCarb} y2={y1 + 12} stroke={C.gray} strokeWidth={1.2} />
        <SvgText x={(x0 + xCarb) / 2} y={y1 + 24} fontSize={8} fill={C.gray} textAnchor="middle">中性化深さ {carbonationMm} mm</SvgText>
        {/* かぶり寸法線 */}
        <Line x1={x0} y1={y1 + 34} x2={xCover} y2={y1 + 34} stroke={C.dark} strokeWidth={1.2} />
        <SvgText x={(x0 + xCover) / 2} y={y1 + 46} fontSize={8} fill={C.dark} textAnchor="middle">かぶり {coverMm} mm</SvgText>
        <SvgText x={150} y={10} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          中性化残り：{coverMm}－{carbonationMm}＝{residual} mm
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. 塩化物イオン濃度の深さ方向分布
 * ========================================================== */
export function ChlorideProfileChart({
  bars,
  threshold,
  unit = 'kg/m³',
  title,
}: { bars: { label: string; value: number }[]; threshold: number; unit?: string; title?: string }) {
  const x0 = 34, x1 = 284, yTop = 20, yBase = 108;
  const maxV = Math.max(threshold * 1.15, ...bars.map(b => b.value)) * 1.1;
  const n = bars.length;
  const bw = (x1 - x0) / n - 8;
  const yOf = (v: number) => yBase - (v / maxV) * (yBase - yTop);
  const yThr = yOf(threshold);
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={x0} y1={yBase} x2={x1} y2={yBase} stroke={C.dark} strokeWidth={1.5} />
        <Line x1={x0} y1={yTop - 4} x2={x0} y2={yBase} stroke={C.dark} strokeWidth={1.5} />
        {bars.map((b, i) => {
          const bx = x0 + 8 + i * ((x1 - x0) / n);
          const by = yOf(b.value);
          return (
            <G key={i}>
              <Rect x={bx} y={by} width={bw} height={yBase - by} fill={b.value >= threshold ? C.red : C.blue} opacity={0.75} rx={2} />
              <SvgText x={bx + bw / 2} y={by - 4} fontSize={7.5} fill={C.dark} textAnchor="middle">{b.value}</SvgText>
              <SvgText x={bx + bw / 2} y={yBase + 11} fontSize={7.5} fill={C.gray} textAnchor="middle">{b.label}</SvgText>
            </G>
          );
        })}
        <Line x1={x0} y1={yThr} x2={x1} y2={yThr} stroke={C.orange} strokeWidth={1.4} strokeDasharray="5 3" />
        <SvgText x={x1 - 2} y={yThr - 4} fontSize={8} fill={C.orange} textAnchor="end" fontWeight="bold">
          限界濃度 {threshold} {unit}
        </SvgText>
        <SvgText x={x0 - 4} y={14} fontSize={8} fill={C.gray}>表面 → 深部</SvgText>
        <SvgText x={150} y={140} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">
          赤：限界濃度超過（腐食の可能性）　青：限界濃度以下
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. ひび割れパターンのギャラリー
 * ========================================================== */
type CrackKind = 'map' | 'parallel' | 'rebarLine' | 'radial' | 'oneway';

function CrackIcon({ kind, x, y, w, h, color }: { kind: CrackKind; x: number; y: number; w: number; h: number; color: string }) {
  const cx = x + w / 2, cy = y + h / 2;
  if (kind === 'map') {
    return (
      <G>
        <Path d={`M ${x + 6} ${y + 10} L ${x + 22} ${y + 26} L ${x + 14} ${y + 42} M ${x + 22} ${y + 26} L ${x + 40} ${y + 14} M ${x + 22} ${y + 26} L ${x + 36} ${y + 40} M ${x + 14} ${y + 42} L ${x + 36} ${y + 40}`}
          stroke={color} strokeWidth={1.6} fill="none" />
      </G>
    );
  }
  if (kind === 'parallel') {
    return (
      <G>
        {[0, 1, 2].map(i => (
          <Line key={i} x1={x + 10 + i * 10} y1={y + 6} x2={x + 10 + i * 10} y2={y + h - 6} stroke={color} strokeWidth={1.6} />
        ))}
      </G>
    );
  }
  if (kind === 'rebarLine') {
    return (
      <G>
        <Line x1={x + 6} y1={cy} x2={x + w - 6} y2={cy} stroke={color} strokeWidth={2} />
        {[0, 1, 2].map(i => <Circle key={i} cx={x + 12 + i * 12} cy={cy} r={1.6} fill={C.orange} />)}
      </G>
    );
  }
  if (kind === 'radial') {
    return (
      <G>
        {[-50, -20, 10, 40].map((a, i) => {
          const rad = (a * Math.PI) / 180;
          return <Line key={i} x1={cx} y1={cy} x2={cx + 20 * Math.cos(rad)} y2={cy + 20 * Math.sin(rad)} stroke={color} strokeWidth={1.6} />;
        })}
        <Circle cx={cx} cy={cy} r={2} fill={color} />
      </G>
    );
  }
  // oneway
  return (
    <G>
      {[0, 1, 2].map(i => (
        <Line key={i} x1={x + 10} y1={y + 10 + i * 10} x2={x + w - 10} y2={y + 10 + i * 10} stroke={color} strokeWidth={1.6} />
      ))}
      <Arrow x1={x + 4} y1={cy} x2={x + 12} y2={cy} color={C.red} w={1.3} />
      <Arrow x1={x + w - 4} y1={cy} x2={x + w - 12} y2={cy} color={C.red} w={1.3} />
    </G>
  );
}

export function CrackPatternGallery({
  patterns,
  title,
}: { patterns: { label: string; kind: CrackKind; cause: string }[]; title?: string }) {
  const n = patterns.length;
  const cw = 300 / n;
  const H = 150;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {patterns.map((p, i) => {
          const x = i * cw + 4;
          return (
            <G key={i}>
              <Rect x={x} y={8} width={cw - 8} height={56} fill="#FAFBFC" stroke={C.light} strokeWidth={1.2} rx={5} />
              <CrackIcon kind={p.kind} x={x} y={8} w={cw - 8} h={56} color={C.red} />
              <SvgText x={x + (cw - 8) / 2} y={78} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">{p.label}</SvgText>
              <SvgText x={x + (cw - 8) / 2} y={90} fontSize={7.3} fill={C.gray} textAnchor="middle">{p.cause}</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={140} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 形態は一次推定の手がかり。他の調査と併せて確認する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. アルカリシリカ反応の三要素
 * ========================================================== */
export function ASRMechanism({ title }: { title?: string }) {
  const cx = 150, cy = 72, r = 56;
  const pts = [
    { a: -90, label: '反応性骨材', sub: '反応性シリカ' },
    { a: 30, label: 'アルカリ', sub: '細孔溶液中' },
    { a: 150, label: '水分', sub: 'ゲルの吸水源' },
  ];
  return (
    <Wrap ratio={300 / 160} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Polygon
          points={pts.map(p => {
            const rad = (p.a * Math.PI) / 180;
            return `${cx + r * Math.cos(rad)},${cy + r * Math.sin(rad)}`;
          }).join(' ')}
          fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6}
        />
        {pts.map((p, i) => {
          const rad = (p.a * Math.PI) / 180;
          const px = cx + r * Math.cos(rad), py = cy + r * Math.sin(rad);
          return (
            <G key={i}>
              <Circle cx={px} cy={py} r={9} fill={C.blue} />
              <SvgText x={px} y={py < cy ? py - 14 : py + 20} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">{p.label}</SvgText>
              <SvgText x={px} y={py < cy ? py - 4 : py + 32} fontSize={7} fill={C.gray} textAnchor="middle">{p.sub}</SvgText>
            </G>
          );
        })}
        <SvgText x={cx} y={cy + 4} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">ASRゲル膨張</SvgText>
        <SvgText x={cx} y={cy + 16} fontSize={7.5} fill={C.red} textAnchor="middle">ひび割れ・はく離</SvgText>
        <SvgText x={150} y={152} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ いずれか一つを断てば反応は進行しない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 凍害（凍結膨張）の機構
 * ========================================================== */
export function FreezeThawPore({ title }: { title?: string }) {
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={20} y={20} width={260} height={80} fill="#ECEFF1" stroke={C.gray} strokeWidth={1.4} rx={6} />
        <Circle cx={100} cy={60} r={26} fill="#E1F5FE" stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={100} y={64} fontSize={9} fill={C.blue} textAnchor="middle" fontWeight="bold">毛細管水</SvgText>
        <Arrow x1={140} y1={60} x2={175} y2={60} color={C.orange} w={2} />
        <SvgText x={157} y={50} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">凍結</SvgText>
        <Circle cx={210} cy={60} r={32} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
        <Path d="M 210 36 L 210 84 M 189 46 L 231 74 M 189 74 L 231 46" stroke={C.light} strokeWidth={1.4} />
        <SvgText x={210} y={64} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">氷（体積約9％増）</SvgText>
        <Arrow x1={242} y1={46} x2={255} y2={34} color={C.red} w={1.6} />
        <Arrow x1={242} y1={74} x2={255} y2={86} color={C.red} w={1.6} />
        <SvgText x={150} y={116} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">
          膨張圧＋未凍結水の浸透圧がコンクリート組織を破壊
        </SvgText>
        <SvgText x={150} y={132} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 凍結融解の繰返しで損傷が累積する（飽水度が支配要因）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. 火害の受熱温度と断面変質
 * ========================================================== */
export function FireZoneCrossSection({ title }: { title?: string }) {
  const zones = [
    { w: 34, color: '#B0BEC5', t: '570℃〜', d: '骨材の石英相転移・急膨張' },
    { w: 44, color: '#D7CCC8', t: '500℃程度', d: '水酸化カルシウム分解' },
    { w: 54, color: '#FFE0B2', t: '300℃程度', d: '水和物の脱水・強度低下開始' },
    { w: 70, color: '#E3F2FD', t: '100℃未満', d: '自由水の逸散のみ' },
  ];
  const x0 = 30, y0 = 30, h = 70;
  let x = x0;
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={x0 - 10} y={20} fontSize={8} fill={C.red} textAnchor="start" fontWeight="bold">受熱面（高温側）</SvgText>
        {zones.map((z, i) => {
          const rect = <Rect key={i} x={x} y={y0} width={z.w} height={h} fill={z.color} stroke={C.dark} strokeWidth={1} />;
          const label = (
            <G key={`t-${i}`}>
              <SvgText x={x + z.w / 2} y={y0 + h + 12} fontSize={7.3} fill={C.dark} textAnchor="middle" fontWeight="bold">{z.t}</SvgText>
            </G>
          );
          x += z.w;
          return <G key={`g-${i}`}>{rect}{label}</G>;
        })}
        <SvgText x={x0 + 202} y={20} fontSize={8} fill={C.blue} textAnchor="end" fontWeight="bold">内部（低温側）</SvgText>
        <SvgText x={150} y={128} fontSize={8.3} fill={C.gray} textAnchor="middle">
          表層ほど受熱温度が高く損傷が大きい。冷却後も回復しない
        </SvgText>
        <SvgText x={150} y={142} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 損傷表層をはつり取り断面修復するのが基本
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 非破壊検査の測定セットアップ（汎用）
 * ========================================================== */
export type NDTVariant = 'rebound' | 'ultrasonic' | 'impact-echo' | 'radar' | 'induction' | 'thermography' | 'polarization';

export function NDTSetup({ variant, title }: { variant: NDTVariant; title?: string }) {
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={20} y={70} width={260} height={50} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={150} y={135} fontSize={8} fill={C.gray} textAnchor="middle">コンクリート部材</SvgText>

        {variant === 'rebound' && (
          <G>
            <Rect x={135} y={22} width={10} height={34} fill={C.gray} />
            <Circle cx={140} cy={60} r={6} fill={C.dark} />
            <Arrow x1={140} y1={28} x2={140} y2={58} color={C.red} w={2} />
            <Arrow x1={150} y1={58} x2={150} y2={30} color={C.green} w={2} />
            <SvgText x={120} y={20} fontSize={8} fill={C.red} textAnchor="end">打撃</SvgText>
            <SvgText x={160} y={20} fontSize={8} fill={C.green} textAnchor="start">反発（反発度）</SvgText>
            <SvgText x={150} y={150} fontSize={8} fill={C.gray} textAnchor="middle" />
          </G>
        )}

        {variant === 'ultrasonic' && (
          <G>
            <Rect x={28} y={60} width={16} height={24} fill={C.blue} />
            <SvgText x={36} y={54} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">発信子</SvgText>
            <Rect x={256} y={60} width={16} height={24} fill={C.green} />
            <SvgText x={264} y={54} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">受信子</SvgText>
            <Path d="M 44 72 Q 150 50 256 72" stroke={C.orange} strokeWidth={1.6} fill="none" strokeDasharray="4 3" />
            <Arrow x1={210} y1={57} x2={240} y2={69} color={C.orange} w={1.4} />
            <SvgText x={150} y={44} fontSize={8} fill={C.orange} textAnchor="middle">伝播時間から速度を算出</SvgText>
          </G>
        )}

        {variant === 'impact-echo' && (
          <G>
            <Circle cx={110} cy={60} r={5} fill={C.red} />
            <SvgText x={110} y={48} fontSize={8} fill={C.red} textAnchor="middle">打撃（鋼球）</SvgText>
            <Line x1={110} y1={65} x2={110} y2={112} stroke={C.gray} strokeWidth={1.4} strokeDasharray="3 3" />
            <Line x1={110} y1={112} x2={160} y2={65} stroke={C.gray} strokeWidth={1.4} strokeDasharray="3 3" />
            <Arrow x1={135} y1={88} x2={158} y2={68} color={C.gray} w={1.3} />
            <Circle cx={168} cy={60} r={5} fill={C.blue} />
            <SvgText x={168} y={48} fontSize={8} fill={C.blue} textAnchor="middle">センサ</SvgText>
            <Path d="M 190 60 q 6 -10 12 0 q 6 10 12 0 q 6 -10 12 0" stroke={C.orange} strokeWidth={1.5} fill="none" />
            <SvgText x={226} y={48} fontSize={7.5} fill={C.orange} textAnchor="middle">卓越周波数</SvgText>
          </G>
        )}

        {variant === 'radar' && (
          <G>
            <Rect x={100} y={48} width={36} height={14} fill={C.dark} rx={2} />
            <SvgText x={118} y={42} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">アンテナ（走査）</SvgText>
            <Arrow x1={70} y1={62} x2={170} y2={62} color={C.light} w={1.3} />
            <Path d="M 118 62 L 100 95 M 118 62 L 136 95" stroke={C.orange} strokeWidth={1.4} />
            <Circle cx={118} cy={95} r={5} fill={C.red} />
            <SvgText x={118} y={112} fontSize={7.5} fill={C.red} textAnchor="middle">鉄筋・空洞で反射</SvgText>
          </G>
        )}

        {variant === 'induction' && (
          <G>
            <Circle cx={150} cy={55} r={14} fill="none" stroke={C.blue} strokeWidth={2.2} />
            <SvgText x={150} y={36} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">探査コイル</SvgText>
            <Path d="M 136 60 Q 150 85 164 60" stroke={C.orange} strokeWidth={1.3} fill="none" />
            <Path d="M 130 62 Q 150 95 170 62" stroke={C.orange} strokeWidth={1.1} fill="none" strokeDasharray="3 2" />
            <Line x1={100} y1={95} x2={200} y2={95} stroke={C.dark} strokeWidth={3} />
            <SvgText x={200} y={108} fontSize={7.5} fill={C.dark} textAnchor="end">鉄筋（磁性体）</SvgText>
            <SvgText x={150} y={120} fontSize={7.5} fill={C.orange} textAnchor="middle">磁界の変化を検出</SvgText>
          </G>
        )}

        {variant === 'thermography' && (
          <G>
            <Circle cx={60} cy={30} r={10} fill="#FFD54F" />
            <SvgText x={60} y={16} fontSize={7.5} fill={C.orange} textAnchor="middle">日射</SvgText>
            <Arrow x1={70} y1={38} x2={110} y2={64} color={C.orange} w={1.4} />
            <Rect x={150} y={70} width={40} height={16} fill="#FFCDD2" opacity={0.9} />
            <SvgText x={170} y={66} fontSize={7.3} fill={C.red} textAnchor="middle">浮き（空隙＝断熱層）</SvgText>
            <Rect x={230} y={30} width={26} height={18} fill={C.dark} rx={3} />
            <SvgText x={243} y={24} fontSize={7.5} fill={C.dark} textAnchor="middle">赤外線カメラ</SvgText>
            <Arrow x1={230} y1={48} x2={190} y2={75} color={C.gray} w={1.2} />
          </G>
        )}

        {variant === 'polarization' && (
          <G>
            <Line x1={60} y1={95} x2={240} y2={95} stroke={C.dark} strokeWidth={3} />
            <SvgText x={240} y={108} fontSize={7.5} fill={C.dark} textAnchor="end">鉄筋</SvgText>
            <Rect x={120} y={40} width={60} height={14} fill={C.light} rx={2} />
            <SvgText x={150} y={34} fontSize={7.5} fill={C.gray} textAnchor="middle">対極</SvgText>
            <Circle cx={200} cy={47} r={6} fill={C.green} />
            <SvgText x={200} y={32} fontSize={7.3} fill={C.green} textAnchor="middle">照合電極</SvgText>
            <Arrow x1={150} y1={54} x2={150} y2={90} color={C.orange} w={1.4} />
            <SvgText x={150} y={66} fontSize={7.3} fill={C.orange} textAnchor="middle">微小電流</SvgText>
          </G>
        )}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. 自然電位の等電位マップ（簡易）
 * ========================================================== */
export function HalfCellPotentialMap({ title }: { title?: string }) {
  const cols = 8, rows = 3;
  const x0 = 24, y0 = 26, cw = 28, ch = 20;
  const colorOf = (i: number, j: number) => {
    const d = Math.abs(i - 5) + Math.abs(j - 1);
    if (d <= 1) return '#C62828';
    if (d <= 3) return '#F9A825';
    return '#2E7D32';
  };
  return (
    <Wrap ratio={300 / 140} title={title}>
      <Svg viewBox="0 0 300 140" width="100%" height="100%">
        {Array.from({ length: rows }).map((_, j) =>
          Array.from({ length: cols }).map((_, i) => (
            <Rect key={`${i}-${j}`} x={x0 + i * cw} y={y0 + j * ch} width={cw - 2} height={ch - 2} fill={colorOf(i, j)} opacity={0.82} />
          ))
        )}
        <SvgText x={150} y={18} fontSize={8} fill={C.dark} textAnchor="middle">コンクリート表面の測定グリッド（等電位線図）</SvgText>
        <Rect x={20} y={96} width={16} height={10} fill="#2E7D32" />
        <SvgText x={40} y={104} fontSize={7.3} fill={C.dark}>貴（－200 mVより高い）：腐食なしの確率高</SvgText>
        <Rect x={20} y={110} width={16} height={10} fill="#F9A825" />
        <SvgText x={40} y={118} fontSize={7.3} fill={C.dark}>中間：不確定（追加調査）</SvgText>
        <Rect x={20} y={124} width={16} height={10} fill="#C62828" />
        <SvgText x={40} y={132} fontSize={7.3} fill={C.dark}>卑（－350 mVより低い）：腐食ありの確率高</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 9. 電気化学的工法（脱塩・再アルカリ化・電気防食・マクロセル）
 * ========================================================== */
export type EChemVariant = 'desalination' | 'realkalization' | 'cathodic-external' | 'cathodic-galvanic' | 'macrocell';

export function ElectrochemicalCell({ variant, title }: { variant: EChemVariant; title?: string }) {
  const isMacro = variant === 'macrocell';
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {isMacro ? (
          <G>
            <Rect x={20} y={40} width={120} height={50} fill="#E8F5E9" stroke={C.green} strokeWidth={1.4} />
            <SvgText x={80} y={34} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">修復部（新規・アルカリ性）</SvgText>
            <SvgText x={80} y={70} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">陰極</SvgText>
            <Rect x={150} y={40} width={130} height={50} fill="#FFEBEE" stroke={C.red} strokeWidth={1.4} />
            <SvgText x={215} y={34} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">未修復部（塩分・中性化残存）</SvgText>
            <SvgText x={215} y={70} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">陽極（腐食が加速）</SvgText>
            <Line x1={60} y1={100} x2={260} y2={100} stroke={C.dark} strokeWidth={3} />
            <SvgText x={150} y={116} fontSize={7.5} fill={C.dark} textAnchor="middle">鉄筋</SvgText>
            <Arrow x1={200} y1={95} x2={110} y2={95} color={C.orange} w={1.6} />
            <SvgText x={155} y={90} fontSize={7.5} fill={C.orange} textAnchor="middle">電子の流れ</SvgText>
          </G>
        ) : (
          <G>
            <Rect x={60} y={40} width={180} height={50} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.3} />
            <SvgText x={150} y={34} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">コンクリート（電解質を含む）</SvgText>
            <Line x1={80} y1={65} x2={220} y2={65} stroke={C.dark} strokeWidth={3} />
            <SvgText x={236} y={68} fontSize={7.5} fill={C.dark}>鉄筋（陰極）</SvgText>
            <Rect x={55} y={92} width={190} height={8} fill={C.gray} />
            <SvgText x={150} y={106} fontSize={7.5} fill={C.gray} textAnchor="middle">
              {variant === 'cathodic-galvanic' ? '犠牲陽極（亜鉛等）' : '外部電極（陽極）'}
            </SvgText>
            {variant !== 'cathodic-galvanic' && (
              <G>
                <Rect x={130} y={18} width={40} height={14} fill={C.dark} rx={2} />
                <SvgText x={150} y={14} fontSize={7.3} fill={C.dark} textAnchor="middle">直流電源</SvgText>
              </G>
            )}
            {variant === 'desalination' && (
              <G>
                <Arrow x1={140} y1={65} x2={100} y2={92} color={C.red} w={1.4} />
                <Arrow x1={160} y1={65} x2={200} y2={92} color={C.red} w={1.4} />
                <SvgText x={150} y={82} fontSize={7.5} fill={C.red} textAnchor="middle">Cl⁻ を陽極側へ排出</SvgText>
              </G>
            )}
            {variant === 'realkalization' && (
              <G>
                <Arrow x1={100} y1={92} x2={140} y2={65} color={C.green} w={1.4} />
                <Arrow x1={200} y1={92} x2={160} y2={65} color={C.green} w={1.4} />
                <SvgText x={150} y={82} fontSize={7.5} fill={C.green} textAnchor="middle">アルカリを浸透させpH回復</SvgText>
              </G>
            )}
            {(variant === 'cathodic-external' || variant === 'cathodic-galvanic') && (
              <SvgText x={150} y={82} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
                鋼材を陰極に保ち腐食反応を抑制
              </SvgText>
            )}
          </G>
        )}
        <SvgText x={150} y={142} fontSize={8} fill={C.gray} textAnchor="middle">
          {variant === 'desalination' && '脱塩工法：塩害が対象'}
          {variant === 'realkalization' && '再アルカリ化工法：中性化が対象'}
          {variant === 'cathodic-external' && '電気防食（外部電源方式）：電流調整が可能'}
          {variant === 'cathodic-galvanic' && '電気防食（流電陽極方式）：電源不要'}
          {variant === 'macrocell' && '断面修復後のマクロセル腐食：未修復部の腐食が加速'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 10. 補修・補強の断面構成（汎用レイヤー図）
 * ========================================================== */
export type RepairVariant = 'injection' | 'fill' | 'sectionRepair' | 'coating' | 'impregnation' | 'steelPlate' | 'frpSheet' | 'overlay';

export function RepairLayerCrossSection({ variant, title }: { variant: RepairVariant; title?: string }) {
  const baseY = 60, baseH = 44, x0 = 40, x1 = 260;
  return (
    <Wrap ratio={300 / 150} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={x0} y={baseY} width={x1 - x0} height={baseH} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.5} />
        <Circle cx={150} cy={baseY + baseH - 10} r={6} fill={C.dark} />
        <SvgText x={170} y={baseY + baseH - 6} fontSize={7.5} fill={C.dark}>鉄筋</SvgText>
        <SvgText x={150} y={baseY + 18} fontSize={8} fill={C.gray} textAnchor="middle">既設コンクリート</SvgText>

        {variant === 'injection' && (
          <G>
            <Line x1={120} y1={30} x2={150} y2={baseY} stroke={C.red} strokeWidth={2} />
            <Line x1={150} y1={baseY} x2={135} y2={baseY + 20} stroke={C.red} strokeWidth={2} />
            <Path d="M 118 30 L 122 30 L 152 60 L 137 90 L 133 90 L 148 60 Z" fill={C.orange} opacity={0.55} />
            <Rect x={108} y={20} width={24} height={12} fill={C.blue} rx={2} />
            <SvgText x={120} y={16} fontSize={7.5} fill={C.blue} textAnchor="middle">注入器具</SvgText>
            <SvgText x={150} y={118} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">低圧で時間をかけ樹脂を充てん</SvgText>
          </G>
        )}

        {variant === 'fill' && (
          <G>
            <Path d="M 130 60 L 136 40 L 164 40 L 170 60 Z" fill="#FFFFFF" stroke={C.dark} strokeWidth={1.3} />
            <Rect x={136} y={40} width={28} height={20} fill={C.green} opacity={0.75} />
            <SvgText x={150} y={32} fontSize={7.5} fill={C.dark} textAnchor="middle">U字形カット（幅・深さ10mm程度）</SvgText>
            <SvgText x={150} y={118} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">シーリング材／ポリマーセメントモルタルを充てん</SvgText>
          </G>
        )}

        {variant === 'sectionRepair' && (
          <G>
            <Path d="M 110 36 L 190 36 L 190 60 L 110 60 Z" fill="none" stroke={C.gray} strokeWidth={1.3} strokeDasharray="4 3" />
            <SvgText x={150} y={30} fontSize={7.5} fill={C.gray} textAnchor="middle">はつり範囲（劣化部除去）</SvgText>
            <Rect x={110} y={36} width={80} height={24} fill={C.green} opacity={0.5} />
            <Circle cx={150} cy={50} r={6} fill={C.dark} stroke={C.orange} strokeWidth={1.6} />
            <SvgText x={150} y={118} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">防錆処理後、断面修復材を充てん</SvgText>
          </G>
        )}

        {variant === 'coating' && (
          <G>
            <Rect x={x0} y={baseY - 8} width={x1 - x0} height={8} fill="#6A1B9A" opacity={0.75} />
            <SvgText x={150} y={baseY - 12} fontSize={7.5} fill={C.dark} textAnchor="middle">表面被覆材（膜）</SvgText>
            <Arrow x1={60} y1={30} x2={60} y2={50} color={C.orange} w={1.4} />
            <Arrow x1={150} y1={30} x2={150} y2={50} color={C.orange} w={1.4} />
            <Arrow x1={240} y1={30} x2={240} y2={50} color={C.orange} w={1.4} />
            <SvgText x={150} y={20} fontSize={7.5} fill={C.orange} textAnchor="middle">CO₂・水分・Cl⁻の侵入を遮断</SvgText>
          </G>
        )}

        {variant === 'impregnation' && (
          <G>
            {[0, 1, 2, 3, 4, 5].map(i => (
              <Circle key={i} cx={70 + i * 32} cy={baseY - 4} r={2.4} fill={C.green} />
            ))}
            <SvgText x={150} y={baseY - 14} fontSize={7.5} fill={C.green} textAnchor="middle">含浸材が表層の空隙に浸透（厚い膜は作らない）</SvgText>
            <Circle cx={90} cy={40} r={3} fill={C.blue} />
            <Arrow x1={90} y1={34} x2={90} y2={24} color={C.blue} w={1.3} />
            <SvgText x={90} y={18} fontSize={7} fill={C.blue} textAnchor="middle">水玉（撥水）</SvgText>
          </G>
        )}

        {variant === 'steelPlate' && (
          <G>
            <Rect x={x0} y={baseY + baseH} width={x1 - x0} height={10} fill={C.gray} />
            <Rect x={x0} y={baseY + baseH - 3} width={x1 - x0} height={3} fill={C.orange} opacity={0.8} />
            <SvgText x={150} y={baseY + baseH + 24} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">鋼板（エポキシ樹脂で接着）</SvgText>
            <Arrow x1={x0 + 10} y1={baseY + baseH + 5} x2={x0 - 8} y2={baseY + baseH + 5} color={C.red} w={1.6} />
            <SvgText x={x0 - 10} y={baseY + baseH + 2} fontSize={7} fill={C.red} textAnchor="end">引張力</SvgText>
          </G>
        )}

        {variant === 'frpSheet' && (
          <G>
            <Rect x={x0} y={baseY + baseH} width={x1 - x0} height={5} fill={C.green} opacity={0.85} />
            <SvgText x={150} y={baseY + baseH + 20} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">連続繊維シート（炭素・アラミド）</SvgText>
            <Arrow x1={x0 + 10} y1={baseY + baseH + 2} x2={x0 - 8} y2={baseY + baseH + 2} color={C.red} w={1.4} />
            <SvgText x={x0 - 10} y={baseY + baseH - 2} fontSize={7} fill={C.red} textAnchor="end">引張力</SvgText>
          </G>
        )}

        {variant === 'overlay' && (
          <G>
            <Rect x={x0} y={baseY - 16} width={x1 - x0} height={16} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.2} />
            <SvgText x={150} y={baseY - 22} fontSize={7.5} fill={C.dark} textAnchor="middle">増厚層（上面）</SvgText>
            <SvgText x={150} y={118} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">厚さ増で断面二次モーメントが大きく向上</SvgText>
          </G>
        )}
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
