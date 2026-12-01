import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/** 建築設備士「給排水衛生設備」専用のカラーパレット */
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
 * 1. 給水方式の系統図
 * ========================================================== */
type SupplyMethod = 'koichi' | 'pumpDirect' | 'directPressure' | 'directBoost' | 'pressureTank';

const SUPPLY_PRESETS: Record<SupplyMethod, { label: string; nodes: string[]; note: string }> = {
  koichi: {
    label: '高置水槽方式',
    nodes: ['配水管', '受水槽', '揚水ポンプ', '高置水槽', '給水栓'],
    note: '重力で給水。断水・停電時も水槽の水を使用できる',
  },
  pumpDirect: {
    label: 'ポンプ直送方式',
    nodes: ['配水管', '受水槽', '加圧ポンプ(インバータ)', '給水栓'],
    note: '高置水槽が不要。停電時には給水が停止する',
  },
  directPressure: {
    label: '直結直圧方式',
    nodes: ['配水管', '給水栓'],
    note: '配水管の水圧で直接給水。水質面で有利・小規模向け',
  },
  directBoost: {
    label: '直結増圧方式',
    nodes: ['配水管', '増圧ポンプ', '給水栓'],
    note: '水槽を介さず増圧して給水。中規模建物で採用例が増加',
  },
  pressureTank: {
    label: '圧力タンク方式',
    nodes: ['配水管', '受水槽', '加圧ポンプ', '圧力タンク', '給水栓'],
    note: 'タンク内の空気圧で給水圧を保持する。小規模建物向け',
  },
};

/** 給水方式の系統図（受水槽・ポンプ・高置水槽などの配置） */
export function WaterSupplySystemDiagram({ method, title }: { method: SupplyMethod; title?: string }) {
  const p = SUPPLY_PRESETS[method];
  const n = p.nodes.length;
  const W = 320;
  const boxW = Math.min(78, (W - 20 - (n - 1) * 12) / n);
  const gap = (W - 20 - n * boxW) / Math.max(1, n - 1);
  const H = 116;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <SvgText x={W / 2} y={16} fontSize={11} fill={C.blue} textAnchor="middle" fontWeight="bold">{p.label}</SvgText>
        {p.nodes.map((lab, i) => {
          const x = 10 + i * (boxW + gap);
          const isTank = /水槽|タンク/.test(lab);
          const isPump = /ポンプ/.test(lab);
          const col = isTank ? C.blue : isPump ? C.orange : C.green;
          const lines = lab.length > 6 ? [lab.slice(0, 5), lab.slice(5)] : [lab];
          return (
            <G key={i}>
              <Rect x={x} y={32} width={boxW} height={46} fill="#FFFFFF" stroke={col} strokeWidth={2} rx={5} />
              {lines.map((ln, j) => (
                <SvgText key={j} x={x + boxW / 2} y={52 + j * 11} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">{ln}</SvgText>
              ))}
              {i < n - 1 && <Arrow x1={x + boxW + 1} y1={55} x2={x + boxW + gap - 1} y2={55} color={C.gray} w={1.8} />}
            </G>
          );
        })}
        <SvgText x={W / 2} y={98} fontSize={9.5} fill={C.dark} textAnchor="middle">{p.note}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. 汎用：3〜4項目の方式比較グリッド
 * ========================================================== */
/** 3〜4方式を枠付きカードで並べて比較する汎用グリッド */
export function QuadCompareGrid({
  items,
  note,
  title,
}: { items: { name: string; feature: string; color?: string }[]; note?: string; title?: string }) {
  const pal = [C.blue, C.green, C.orange, C.purple];
  const n = Math.min(items.length, 4);
  const cols = n <= 2 ? n : 2;
  const rows = Math.ceil(n / cols);
  const w = cols === 1 ? 284 : 142;
  const h = 86;
  const H = 12 + rows * (h + 8) + 22;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {items.slice(0, 4).map((it, i) => {
          const col = it.color ?? pal[i % pal.length];
          const cx = 8 + (i % cols) * (w + 8);
          const cy = 8 + Math.floor(i / cols) * (h + 8);
          const feats = it.feature.split('\n');
          return (
            <G key={it.name}>
              <Rect x={cx} y={cy} width={w} height={h} fill="#FFFFFF" stroke={col} strokeWidth={1.8} rx={6} />
              <Rect x={cx} y={cy} width={w} height={22} fill={col} rx={6} />
              <Rect x={cx} y={cy + 14} width={w} height={8} fill={col} />
              <SvgText x={cx + w / 2} y={cy + 15} fontSize={9.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{it.name}</SvgText>
              {feats.map((ln, j) => (
                <SvgText key={j} x={cx + 8} y={cy + 38 + j * 14} fontSize={8} fill={C.dark}>{ln}</SvgText>
              ))}
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 6} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. クロスコネクション／逆流防止
 * ========================================================== */
export function CrossConnectionDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">上水系統は他系統と直接連結しない</SvgText>
        <Rect x={8} y={24} width={138} height={118} fill="#FDF2F2" stroke={C.red} strokeWidth={1.6} rx={6} />
        <SvgText x={77} y={42} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">クロスコネクション(禁止)</SvgText>
        <Rect x={18} y={64} width={110} height={14} fill={C.blue} opacity={0.75} rx={3} />
        <SvgText x={16} y={60} fontSize={7.5} fill={C.blue} fontWeight="bold">上水(飲料水)</SvgText>
        <Rect x={18} y={94} width={110} height={14} fill={C.red} opacity={0.75} rx={3} />
        <SvgText x={16} y={90} fontSize={7.5} fill={C.red} fontWeight="bold">雑用水・工業用水等</SvgText>
        <Line x1={73} y1={78} x2={73} y2={94} stroke={C.dark} strokeWidth={5} />
        <Circle cx={73} cy={86} r={11} fill="none" stroke={C.red} strokeWidth={2.4} />
        <Line x1={65} y1={78} x2={81} y2={94} stroke={C.red} strokeWidth={2.4} />
        <Line x1={81} y1={78} x2={65} y2={94} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={77} y={128} fontSize={7.5} fill={C.red} textAnchor="middle">直接連結は水質汚染の危険</SvgText>

        <Rect x={154} y={24} width={138} height={118} fill="#F1F8F2" stroke={C.green} strokeWidth={1.6} rx={6} />
        <SvgText x={223} y={42} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">吐水口空間(適正)</SvgText>
        <Rect x={168} y={58} width={110} height={14} fill={C.blue} opacity={0.75} rx={3} />
        <SvgText x={223} y={68} fontSize={7.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">給水管</SvgText>
        <Line x1={223} y1={72} x2={223} y2={94} stroke={C.blue} strokeWidth={3} />
        <Polygon points="212,94 234,94 223,104" fill={C.blue} />
        <SvgText x={252} y={90} fontSize={7} fill={C.gray}>吐水口空間</SvgText>
        <Rect x={190} y={110} width={66} height={22} fill="#FFFFFF" stroke={C.green} strokeWidth={1.6} rx={3} />
        <SvgText x={223} y={124} fontSize={7.5} fill={C.green} fontWeight="bold" textAnchor="middle">受水容器</SvgText>
        <SvgText x={223} y={140} fontSize={7} fill={C.green} textAnchor="middle">空間があれば逆流しない</SvgText>
        <SvgText x={150} y={158} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 逆サイホン作用による汚染を防ぐのが鉄則</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. ウォーターハンマー（水撃作用）の発生メカニズム
 * ========================================================== */
export function WaterHammerMechanism({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.78} title={title}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Line x1={34} y1={128} x2={286} y2={128} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={34} y1={128} x2={34} y2={18} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={160} y={146} fontSize={10} fill={C.dark} textAnchor="middle">時間 →</SvgText>
        <SvgText x={10} y={70} fontSize={10} fill={C.dark}>圧力</SvgText>
        <Line x1={34} y1={92} x2={286} y2={92} stroke={C.gray} strokeWidth={1} strokeDasharray="4 3" />
        <SvgText x={40} y={88} fontSize={8} fill={C.gray}>通常圧力</SvgText>
        <Path d="M 34 92 L 110 92 L 118 28 L 134 108 L 150 48 L 166 98 L 182 70 L 206 86 L 240 90 L 286 92" stroke={C.red} strokeWidth={2.6} fill="none" />
        <Line x1={110} y1={128} x2={110} y2={20} stroke={C.orange} strokeWidth={1.4} strokeDasharray="3 2" />
        <SvgText x={110} y={14} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">弁を急閉止</SvgText>
        <SvgText x={120} y={38} fontSize={8.5} fill={C.red} fontWeight="bold">圧力急上昇</SvgText>
        <SvgText x={188} y={64} fontSize={8} fill={C.gray}>減衰振動</SvgText>
        <SvgText x={150} y={160} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 流速の変化量Δvを小さくするのが最も直接的な対策
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. トラップの断面形状（S・P・U・ドラム・わん）
 * ========================================================== */
type TrapType = 'S' | 'P' | 'U' | 'drum' | 'bowl';

function trapGlyph(type: TrapType, cx: number, cy: number, scale: number, col: string) {
  const sc = scale;
  switch (type) {
    case 'S':
      return (
        <Path
          d={`M ${cx} ${cy - 26 * sc} L ${cx} ${cy - 8 * sc} Q ${cx} ${cy + 4 * sc} ${cx - 16 * sc} ${cy + 8 * sc} Q ${cx - 32 * sc} ${cy + 12 * sc} ${cx - 32 * sc} ${cy + 28 * sc} Q ${cx - 32 * sc} ${cy + 44 * sc} ${cx - 16 * sc} ${cy + 48 * sc} L ${cx} ${cy + 48 * sc} L ${cx} ${cy + 64 * sc}`}
          fill="none" stroke={col} strokeWidth={7 * sc} strokeLinecap="round"
        />
      );
    case 'P':
      return (
        <Path
          d={`M ${cx - 12 * sc} ${cy - 26 * sc} L ${cx - 12 * sc} ${cy + 6 * sc} Q ${cx - 12 * sc} ${cy + 30 * sc} ${cx + 12 * sc} ${cy + 30 * sc} Q ${cx + 36 * sc} ${cy + 30 * sc} ${cx + 36 * sc} ${cy + 6 * sc} L ${cx + 36 * sc} ${cy - 16 * sc} L ${cx + 64 * sc} ${cy - 16 * sc}`}
          fill="none" stroke={col} strokeWidth={7 * sc} strokeLinecap="round"
        />
      );
    case 'U':
      return (
        <Path
          d={`M ${cx - 56 * sc} ${cy - 4 * sc} L ${cx - 24 * sc} ${cy - 4 * sc} Q ${cx - 4 * sc} ${cy - 4 * sc} ${cx - 4 * sc} ${cy + 20 * sc} Q ${cx - 4 * sc} ${cy + 44 * sc} ${cx + 22 * sc} ${cy + 44 * sc} Q ${cx + 48 * sc} ${cy + 44 * sc} ${cx + 48 * sc} ${cy + 20 * sc} L ${cx + 48 * sc} ${cy - 4 * sc} L ${cx + 60 * sc} ${cy - 4 * sc}`}
          fill="none" stroke={col} strokeWidth={7 * sc} strokeLinecap="round"
        />
      );
    case 'drum':
      return (
        <G>
          <Line x1={cx - 50 * sc} y1={cy - 22 * sc} x2={cx - 26 * sc} y2={cy - 6 * sc} stroke={col} strokeWidth={6 * sc} />
          <Rect x={cx - 30 * sc} y={cy - 6 * sc} width={60 * sc} height={46 * sc} rx={10 * sc} fill="#FFFFFF" stroke={col} strokeWidth={3 * sc} />
          <Rect x={cx - 30 * sc} y={cy + 16 * sc} width={60 * sc} height={24 * sc} fill={C.blue} opacity={0.3} />
          <Line x1={cx + 22 * sc} y1={cy + 12 * sc} x2={cx + 50 * sc} y2={cy - 4 * sc} stroke={col} strokeWidth={6 * sc} />
        </G>
      );
    case 'bowl':
    default:
      return (
        <G>
          <Rect x={cx - 42 * sc} y={cy - 8 * sc} width={84 * sc} height={8 * sc} fill={C.light} />
          <Path d={`M ${cx - 24 * sc} ${cy} Q ${cx} ${cy + 30 * sc} ${cx + 24 * sc} ${cy}`} fill="none" stroke={col} strokeWidth={5 * sc} />
          <Path d={`M ${cx - 15 * sc} ${cy} Q ${cx} ${cy + 16 * sc} ${cx + 15 * sc} ${cy}`} fill="none" stroke={C.blue} strokeWidth={3 * sc} opacity={0.75} />
        </G>
      );
  }
}

const TRAP_LABEL: Record<TrapType, string> = {
  S: 'Sトラップ(床排水・自己サイホンを起こしやすい)',
  P: 'Pトラップ(壁排水・サイホン作用に比較的強い)',
  U: 'Uトラップ(横走管の途中・汚物が堆積しやすい)',
  drum: 'ドラムトラップ(封水量が多く破封しにくい)',
  bowl: 'わんトラップ(封水が浅く蒸発で破封しやすい)',
};

/** トラップ単体の断面図（封水部を強調） */
export function TrapCrossSection({ type, title }: { type: TrapType; title?: string }) {
  return (
    <Wrap ratio={1.45} title={title}>
      <Svg viewBox="0 0 220 165" width="100%" height="100%">
        <Rect x={78} y={6} width={32} height={10} fill={C.gray} />
        <SvgText x={94} y={2} fontSize={7.5} fill={C.gray} textAnchor="middle">器具排水口</SvgText>
        {trapGlyph(type, 110, 78, 1.1, C.dark)}
        <Circle cx={type === 'bowl' ? 110 : type === 'U' ? 118 : 94} cy={type === 'U' ? 103 : 110} r={3} fill="none" />
        <SvgText x={178} y={108} fontSize={8.5} fill={C.blue} fontWeight="bold">← 封水</SvgText>
        <SvgText x={110} y={150} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">{TRAP_LABEL[type]}</SvgText>
        <SvgText x={110} y={163} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 封水が下水からの臭気・虫の侵入を防ぐ</SvgText>
      </Svg>
    </Wrap>
  );
}

/** 複数のトラップ形状を並べて比較するグリッド */
export function TrapGrid({ types, title }: { types: TrapType[]; title?: string }) {
  const n = Math.min(types.length, 4);
  const cols = n <= 2 ? n : 2;
  const rows = Math.ceil(n / cols);
  const w = 138, h = 86;
  const H = 8 + rows * (h + 6) + 16;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {types.slice(0, 4).map((t, i) => {
          const x = 8 + (i % cols) * (w + 8);
          const y = 8 + Math.floor(i / cols) * (h + 6);
          return (
            <G key={t}>
              <Rect x={x} y={y} width={w} height={h} fill="#FAFCFE" stroke={C.gray} strokeWidth={1.2} rx={5} />
              {trapGlyph(t, x + w / 2, y + 36, 0.5, C.dark)}
              <SvgText x={x + w / 2} y={y + h - 6} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">{TRAP_LABEL[t].split('(')[0]}</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={H - 4} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 形状と設置方向(床排水/壁排水)の対応を押さえる</SvgText>
      </Svg>
    </Wrap>
  );
}

/** トラップの封水と破封原因の整理（型を問わない一般的な解説図） */
export function TrapAnatomyDiagram({ title }: { title?: string }) {
  const causes = ['自己サイホン作用', '誘導(吸出し・はね出し)', '蒸発', '毛細管現象', '逆圧による噴出'];
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 230 180" width="100%" height="100%">
        <SvgText x={115} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">トラップの封水と破封原因</SvgText>
        {trapGlyph('P', 70, 60, 1.05, C.dark)}
        <Line x1={96} y1={66} x2={96} y2={86} stroke={C.red} strokeWidth={1.6} />
        <Line x1={90} y1={66} x2={102} y2={66} stroke={C.red} strokeWidth={1.6} />
        <Line x1={90} y1={86} x2={102} y2={86} stroke={C.red} strokeWidth={1.6} />
        <SvgText x={108} y={80} fontSize={8} fill={C.red} fontWeight="bold">封水深</SvgText>
        <SvgText x={108} y={92} fontSize={7} fill={C.gray}>(一般に50〜100mm)</SvgText>
        <Rect x={14} y={120} width={202} height={48} fill="#FFF8F0" stroke={C.orange} strokeWidth={1.4} rx={6} />
        <SvgText x={115} y={132} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">主な破封原因</SvgText>
        {causes.map((c, i) => (
          <SvgText key={c} x={22 + (i % 2) * 104} y={146 + Math.floor(i / 2) * 14} fontSize={7.5} fill={C.dark}>• {c}</SvgText>
        ))}
        <SvgText x={115} y={176} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 封水を失うと下水臭気・害虫が室内に侵入する</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. 二重トラップ
 * ========================================================== */
export function DoubleTrapDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Rect x={10} y={16} width={130} height={140} fill="#FDF2F2" stroke={C.red} strokeWidth={1.6} rx={6} />
        <SvgText x={75} y={32} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">二重トラップ(禁止)</SvgText>
        {trapGlyph('P', 70, 70, 0.6, C.dark)}
        {trapGlyph('P', 70, 108, 0.6, C.dark)}
        <Circle cx={88} cy={95} r={13} fill="none" stroke={C.orange} strokeWidth={1.6} strokeDasharray="3 2" />
        <SvgText x={88} y={98} fontSize={6.5} fill={C.orange} textAnchor="middle" fontWeight="bold">空気閉塞</SvgText>
        <SvgText x={75} y={148} fontSize={8} fill={C.red} textAnchor="middle">2つのトラップ間で流れが妨げられる</SvgText>

        <Rect x={158} y={16} width={132} height={140} fill="#F1F8F2" stroke={C.green} strokeWidth={1.6} rx={6} />
        <SvgText x={224} y={32} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">トラップは1系統に1つ</SvgText>
        {trapGlyph('P', 224, 80, 0.75, C.dark)}
        <SvgText x={224} y={140} fontSize={8} fill={C.green} textAnchor="middle">通気が確保され円滑に流れる</SvgText>

        <SvgText x={150} y={168} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ いずれか一方のトラップを撤去して通気を確保する</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 通気方式の系統図
 * ========================================================== */
type VentMode = 'stack' | 'loop' | 'individual' | 'combined' | 'relief' | 'special';

const VENT_TITLE: Record<VentMode, string> = {
  stack: '伸頂通気方式', loop: 'ループ通気方式', individual: '各個通気方式',
  combined: '結合通気管', relief: '逃し通気管', special: '特殊継手排水システム',
};
const VENT_NOTE: Record<VentMode, string> = {
  stack: '通気立て管を設けない最も簡易な方式。小規模向け',
  loop: '横枝管の最上流器具の下流から通気管を立ち上げる',
  individual: '器具ごとに通気管を設ける最も確実な方式',
  combined: '高層建物で排水立て管と通気立て管をおおむね10階ごとに接続',
  relief: '器具数が多い横枝管の圧力変動を緩和する',
  special: '継手内部の旋回流で空気芯を確保し通気立て管を省く',
};

/** 通気方式ごとの排水立て管・横枝管・通気管の配置図 */
export function VentSystemDiagram({ mode, title }: { mode: VentMode; title?: string }) {
  return (
    <Wrap ratio={1.42} title={title}>
      <Svg viewBox="0 0 230 180" width="100%" height="100%">
        <SvgText x={115} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">{VENT_TITLE[mode]}</SvgText>
        <Line x1={10} y1={24} x2={220} y2={24} stroke={C.light} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={14} y={21} fontSize={7} fill={C.gray}>屋上</SvgText>
        <Line x1={70} y1={30} x2={70} y2={158} stroke={C.dark} strokeWidth={6} />
        <SvgText x={38} y={166} fontSize={7.5} fill={C.dark} fontWeight="bold">排水立て管</SvgText>
        {[70, 118].map((y, i) => (
          <G key={i}>
            <Line x1={70} y1={y} x2={32} y2={y} stroke={C.dark} strokeWidth={3} />
            <Rect x={14} y={y - 8} width={18} height={16} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.2} rx={2} />
          </G>
        ))}
        {mode === 'stack' && <Line x1={70} y1={30} x2={70} y2={10} stroke={C.dark} strokeWidth={6} />}
        {mode !== 'stack' && mode !== 'special' && (
          <G>
            <Line x1={160} y1={30} x2={160} y2={150} stroke={C.blue} strokeWidth={3.5} strokeDasharray="5 3" />
            <SvgText x={175} y={40} fontSize={7} fill={C.blue} fontWeight="bold">通気立て管</SvgText>
            {mode === 'loop' && <Line x1={32} y1={70} x2={160} y2={70} stroke={C.blue} strokeWidth={2.4} strokeDasharray="4 2" />}
            {mode === 'individual' && (
              <G>
                <Line x1={32} y1={70} x2={32} y2={28} stroke={C.blue} strokeWidth={2} strokeDasharray="3 2" />
                <Line x1={32} y1={118} x2={32} y2={28} stroke={C.blue} strokeWidth={2} strokeDasharray="3 2" />
                <Line x1={32} y1={28} x2={160} y2={28} stroke={C.blue} strokeWidth={2} strokeDasharray="3 2" />
              </G>
            )}
            {mode === 'combined' && (
              <G>
                <Line x1={70} y1={50} x2={160} y2={50} stroke={C.purple} strokeWidth={2.6} />
                <Line x1={70} y1={98} x2={160} y2={98} stroke={C.purple} strokeWidth={2.6} />
                <SvgText x={115} y={46} fontSize={6.5} fill={C.purple} fontWeight="bold" textAnchor="middle">結合通気管(10階毎)</SvgText>
              </G>
            )}
            {mode === 'relief' && (
              <G>
                <Line x1={32} y1={118} x2={160} y2={118} stroke={C.purple} strokeWidth={2.4} strokeDasharray="4 2" />
                <SvgText x={96} y={132} fontSize={6.5} fill={C.purple} fontWeight="bold" textAnchor="middle">逃し通気管</SvgText>
              </G>
            )}
          </G>
        )}
        {mode === 'special' && (
          <G>
            <Circle cx={70} cy={92} r={18} fill="none" stroke={C.orange} strokeWidth={2} />
            <Path d="M 58 84 Q 70 76 82 84 Q 88 92 82 100 Q 70 108 58 100 Q 52 92 58 84" fill="none" stroke={C.orange} strokeWidth={1.6} />
            <SvgText x={130} y={96} fontSize={7} fill={C.orange} fontWeight="bold">特殊継手(旋回流で空気芯確保)</SvgText>
          </G>
        )}
        <SvgText x={115} y={173} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">{VENT_NOTE[mode]}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. 排水立て管の流量状態（正常時・満流時）
 * ========================================================== */
export function StackFlowSection({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">適正流量(水膜+空気芯)</SvgText>
        <Circle cx={75} cy={80} r={46} fill="#FFFFFF" stroke={C.dark} strokeWidth={3} />
        <Circle cx={75} cy={80} r={46} fill="none" stroke={C.blue} strokeWidth={7} opacity={0.6} />
        <Circle cx={75} cy={80} r={30} fill="#FAFCFE" />
        <SvgText x={75} y={84} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">空気芯</SvgText>
        <SvgText x={75} y={134} fontSize={8} fill={C.green} textAnchor="middle">管断面の1/3〜1/4が水膜</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">許容流量超過(満流)</SvgText>
        <Circle cx={225} cy={80} r={46} fill={C.blue} opacity={0.5} stroke={C.dark} strokeWidth={3} />
        <SvgText x={225} y={84} fontSize={8} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">水栓状態</SvgText>
        <SvgText x={225} y={134} fontSize={8} fill={C.red} textAnchor="middle">空気の通路が遮断→圧力変動大</SvgText>

        <SvgText x={150} y={148} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 空気芯の確保が排水立て管設計の前提</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 9. 排水立て管内の圧力分布
 * ========================================================== */
export function StackPressureProfile({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.25} title={title}>
      <Svg viewBox="0 0 220 180" width="100%" height="100%">
        <SvgText x={110} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">排水立て管内の圧力分布</SvgText>
        <Line x1={110} y1={26} x2={110} y2={150} stroke={C.gray} strokeWidth={1} strokeDasharray="3 2" />
        <SvgText x={110} y={22} fontSize={7.5} fill={C.gray} textAnchor="middle">0(大気圧)</SvgText>
        <Rect x={100} y={26} width={20} height={124} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.6} />
        <Path d="M 110 30 Q 70 52 78 80 Q 84 100 110 110 Q 150 128 160 146" stroke={C.red} strokeWidth={2.6} fill="none" />
        <SvgText x={28} y={30} fontSize={8} fill={C.dark}>上層階</SvgText>
        <SvgText x={28} y={148} fontSize={8} fill={C.dark}>下層階</SvgText>
        <SvgText x={46} y={58} fontSize={8} fill={C.blue} fontWeight="bold">負圧(吸出し作用)</SvgText>
        <SvgText x={130} y={140} fontSize={8} fill={C.red} fontWeight="bold">正圧(はね出し作用)</SvgText>
        <SvgText x={110} y={172} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 上部は負圧、下部は正圧でトラップ封水を脅かす</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 10. オフセット部の通気
 * ========================================================== */
export function OffsetVentDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.28} title={title}>
      <Svg viewBox="0 0 230 180" width="100%" height="100%">
        <SvgText x={115} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">排水立て管のオフセット部の通気</SvgText>
        <Line x1={90} y1={24} x2={90} y2={70} stroke={C.dark} strokeWidth={6} />
        <Line x1={90} y1={70} x2={150} y2={92} stroke={C.dark} strokeWidth={6} />
        <Line x1={150} y1={92} x2={150} y2={156} stroke={C.dark} strokeWidth={6} />
        <SvgText x={170} y={62} fontSize={7.5} fill={C.dark} fontWeight="bold">オフセット(横引き部)</SvgText>
        <Line x1={90} y1={70} x2={60} y2={50} stroke={C.blue} strokeWidth={2.6} strokeDasharray="4 2" />
        <SvgText x={14} y={44} fontSize={7} fill={C.blue} fontWeight="bold">逃し通気管(上部)</SvgText>
        <SvgText x={14} y={56} fontSize={7} fill={C.red} fontWeight="bold">正圧が生じやすい</SvgText>
        <Line x1={150} y1={92} x2={180} y2={112} stroke={C.blue} strokeWidth={2.6} strokeDasharray="4 2" />
        <SvgText x={182} y={122} fontSize={7} fill={C.blue} fontWeight="bold">逃し通気管(下部)</SvgText>
        <SvgText x={182} y={134} fontSize={7} fill={C.purple} fontWeight="bold">負圧が生じやすい</SvgText>
        <Rect x={150} y={98} width={64} height={28} fill="#FDF2F2" stroke={C.red} strokeWidth={1.2} strokeDasharray="3 2" rx={4} />
        <SvgText x={182} y={110} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">上下600mm以内は</SvgText>
        <SvgText x={182} y={120} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">横枝管を接続しない</SvgText>
        <SvgText x={115} y={172} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ オフセット部の上下に逃し通気管を設ける</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 11. 排水横管の分岐継手（45°Y管 vs 90°Tチーズ）
 * ========================================================== */
export function BranchFittingCompare({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">45°Y管(適する)</SvgText>
        <Line x1={10} y1={70} x2={140} y2={70} stroke={C.dark} strokeWidth={6} />
        <Line x1={60} y1={70} x2={20} y2={30} stroke={C.dark} strokeWidth={6} />
        <Arrow x1={30} y1={38} x2={54} y2={62} color={C.green} w={2} />
        <Arrow x1={72} y1={70} x2={130} y2={70} color={C.green} w={2} />
        <SvgText x={75} y={100} fontSize={8} fill={C.green} textAnchor="middle">流れに沿って緩やかに合流</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">90°Tチーズ(適さない)</SvgText>
        <Line x1={160} y1={70} x2={290} y2={70} stroke={C.dark} strokeWidth={6} />
        <Line x1={225} y1={70} x2={225} y2={22} stroke={C.dark} strokeWidth={6} />
        <Arrow x1={225} y1={30} x2={225} y2={62} color={C.red} w={2} />
        <Circle cx={225} cy={70} r={7} fill={C.red} opacity={0.6} />
        <SvgText x={225} y={100} fontSize={8} fill={C.red} textAnchor="middle">直角に衝突し乱れ・堆積が発生</SvgText>

        <SvgText x={150} y={134} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 分岐は流れの方向に沿わせる</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 12. 排水横枝管への器具配列
 * ========================================================== */
export function BranchFixtureOrderDiagram({ title }: { title?: string }) {
  const fx = (x: number, w: number, label: string, col: string) => (
    <G>
      <Rect x={x} y={54} width={w} height={22} fill="#FFFFFF" stroke={col} strokeWidth={1.8} rx={3} />
      <SvgText x={x + w / 2} y={69} fontSize={7.5} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.green} fontWeight="bold" textAnchor="middle">適正な配列(立て管側に大流量器具)</SvgText>
        <Line x1={20} y1={65} x2={272} y2={65} stroke={C.dark} strokeWidth={5} />
        <Rect x={272} y={40} width={16} height={90} fill={C.dark} />
        <SvgText x={280} y={136} fontSize={7.5} fill={C.dark} textAnchor="middle">立て管</SvgText>
        {fx(28, 46, '洗面器(小)', C.blue)}
        {fx(90, 50, '手洗い器(小)', C.blue)}
        {fx(190, 60, '大便器(大)', C.green)}
        <Arrow x1={60} y1={90} x2={240} y2={90} color={C.gray} w={1.6} />
        <SvgText x={150} y={102} fontSize={8} fill={C.gray} textAnchor="middle">流れの方向</SvgText>
        <SvgText x={150} y={150} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 小流量器具を上流、大流量器具を立て管側(下流)に接続</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 13. 特殊継手内部の旋回流・空気芯
 * ========================================================== */
export function SpecialFittingCrossSection({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.73} title={title}>
      <Svg viewBox="0 0 260 150" width="100%" height="100%">
        <SvgText x={130} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">特殊継手内部の旋回流と空気芯</SvgText>
        <Circle cx={130} cy={82} r={54} fill="#FFFFFF" stroke={C.dark} strokeWidth={3} />
        <Path d="M 130 36 A 46 46 0 1 1 84 82" stroke={C.blue} strokeWidth={6} fill="none" opacity={0.7} />
        <Path d="M 130 36 A 46 46 0 1 0 176 82" stroke={C.blue} strokeWidth={6} fill="none" opacity={0.35} />
        <Circle cx={130} cy={82} r={20} fill="#FAFCFE" stroke={C.orange} strokeWidth={1.6} strokeDasharray="3 2" />
        <SvgText x={130} y={86} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">空気芯</SvgText>
        <SvgText x={130} y={30} fontSize={7} fill={C.blue} fontWeight="bold" textAnchor="middle">排水が旋回しながら流下</SvgText>
        <SvgText x={130} y={142} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 通気立て管を設けずに大きな排水能力を確保</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 14. グリース阻集器
 * ========================================================== */
export function GreaseTrapDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">グリース阻集器の構造</SvgText>
        <Rect x={30} y={34} width={240} height={100} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} rx={6} />
        <Rect x={30} y={100} width={240} height={34} fill={C.blue} opacity={0.22} />
        <Rect x={30} y={44} width={240} height={14} fill="#FFECB3" />
        <SvgText x={150} y={54} fontSize={8} fill="#8D6E00" fontWeight="bold" textAnchor="middle">グリース(油脂)層 － 水面に浮く</SvgText>
        <Line x1={130} y1={34} x2={130} y2={112} stroke={C.gray} strokeWidth={5} />
        <SvgText x={118} y={128} fontSize={7} fill={C.gray} textAnchor="middle">バッフル</SvgText>
        <Rect x={10} y={56} width={22} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={21} y={24} fontSize={7} fill={C.dark} textAnchor="middle">厨房排水(流入)</SvgText>
        <Arrow x1={21} y1={70} x2={21} y2={90} color={C.dark} w={1.6} />
        <Rect x={248} y={90} width={22} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <Arrow x1={259} y1={104} x2={259} y2={118} color={C.dark} w={1.6} />
        <SvgText x={259} y={150} fontSize={7} fill={C.dark} textAnchor="middle">排水(下流側へ)</SvgText>
        <SvgText x={150} y={160} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 油脂を分離・捕集し下流配管の閉塞を防ぐ</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 15. 雨水排水系統
 * ========================================================== */
export function RainwaterDrainSystemDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.33} title={title}>
      <Svg viewBox="0 0 240 180" width="100%" height="100%">
        <SvgText x={120} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">雨水排水の系統</SvgText>
        <Rect x={40} y={24} width={160} height={10} fill={C.gray} />
        <SvgText x={120} y={20} fontSize={7} fill={C.gray} textAnchor="middle">屋根</SvgText>
        <Circle cx={120} cy={34} r={8} fill={C.blue} />
        <SvgText x={120} y={50} fontSize={7} fill={C.blue} fontWeight="bold" textAnchor="middle">ルーフドレン</SvgText>
        <Line x1={120} y1={42} x2={120} y2={126} stroke={C.blue} strokeWidth={6} />
        <SvgText x={148} y={90} fontSize={7} fill={C.blue} fontWeight="bold">雨水立て管(トラップなし)</SvgText>
        <Line x1={120} y1={126} x2={70} y2={146} stroke={C.blue} strokeWidth={6} />
        <SvgText x={16} y={160} fontSize={6.5} fill={C.blue}>雨水排水管 → 敷地内で雑排水と分離して放流</SvgText>
        <Circle cx={168} cy={146} r={10} fill="none" stroke={C.red} strokeWidth={2} />
        <SvgText x={168} y={149} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">トラップ</SvgText>
        <Line x1={120} y1={126} x2={168} y2={136} stroke={C.red} strokeWidth={4} strokeDasharray="4 3" />
        <SvgText x={178} y={132} fontSize={6} fill={C.red}>合流式下水道に接続する場合のみ必要</SvgText>
        <SvgText x={120} y={174} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 雑排水系統とは原則分離、合流式接続時のみトラップ</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 16. 排水槽（汚水槽・雑排水槽）とポンプ
 * ========================================================== */
export function SumpPitDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.5} title={title}>
      <Svg viewBox="0 0 220 170" width="100%" height="100%">
        <SvgText x={110} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">排水槽(汚水槽・雑排水槽)の構造</SvgText>
        <Rect x={30} y={26} width={160} height={110} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} rx={4} />
        <Rect x={30} y={74} width={160} height={62} fill={C.blue} opacity={0.25} />
        <Line x1={30} y1={60} x2={190} y2={60} stroke={C.red} strokeWidth={1.4} strokeDasharray="4 2" />
        <SvgText x={196} y={62} fontSize={6.5} fill={C.red}>満水位</SvgText>
        <Line x1={30} y1={118} x2={190} y2={118} stroke={C.orange} strokeWidth={1.4} strokeDasharray="4 2" />
        <SvgText x={196} y={120} fontSize={6.5} fill={C.orange}>低水位</SvgText>
        <Circle cx={70} cy={126} r={11} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <SvgText x={70} y={129} fontSize={6.5} fill={C.green} textAnchor="middle" fontWeight="bold">P1</SvgText>
        <Circle cx={150} cy={126} r={11} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <SvgText x={150} y={129} fontSize={6.5} fill={C.green} textAnchor="middle" fontWeight="bold">P2</SvgText>
        <SvgText x={110} y={148} fontSize={7} fill={C.green} textAnchor="middle">排水ポンプ2台(本機+予備)で交互運転</SvgText>
        <Line x1={170} y1={26} x2={170} y2={6} stroke={C.gray} strokeWidth={3} />
        <SvgText x={178} y={10} fontSize={6.5} fill={C.gray}>通気管(臭気対策)</SvgText>
        <SvgText x={110} y={163} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 悪臭防止のため槽内を陰圧に保ち通気を確保する</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 17. 排水横管の勾配
 * ========================================================== */
export function DrainageSlopeSection({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">排水横管の勾配と流れ</SvgText>
        <Line x1={10} y1={48} x2={90} y2={50} stroke={C.dark} strokeWidth={5} />
        <Circle cx={40} cy={48} r={2.4} fill={C.gray} /><Circle cx={60} cy={49} r={2.4} fill={C.gray} />
        <SvgText x={50} y={66} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">勾配不足</SvgText>
        <SvgText x={50} y={76} fontSize={6.5} fill={C.red} textAnchor="middle">流速が遅く汚物が沈殿</SvgText>

        <Line x1={105} y1={38} x2={195} y2={58} stroke={C.dark} strokeWidth={5} />
        <SvgText x={150} y={78} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">適正勾配</SvgText>
        <SvgText x={150} y={88} fontSize={6.5} fill={C.green} textAnchor="middle">自己洗浄流速を確保</SvgText>

        <Line x1={210} y1={30} x2={290} y2={70} stroke={C.dark} strokeWidth={5} />
        <SvgText x={250} y={90} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">勾配過大</SvgText>
        <SvgText x={250} y={100} fontSize={6.5} fill={C.red} textAnchor="middle">水だけ先行し固形物が残る</SvgText>

        <SvgText x={150} y={134} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 管径が細いほど勾配は急にする(標準勾配による)</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 18. さや管ヘッダー工法
 * ========================================================== */
export function SayakanHeaderDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">さや管ヘッダー工法(ヘッダーから1対1配管)</SvgText>
        <Rect x={14} y={48} width={30} height={60} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
        <SvgText x={29} y={82} fontSize={7} fill={C.blue} textAnchor="middle" fontWeight="bold">ヘッダー</SvgText>
        {[0, 1, 2, 3].map(i => (
          <G key={i}>
            <Line x1={44} y1={58 + i * 12} x2={230} y2={46 + i * 22} stroke={C.gray} strokeWidth={2} />
            <Rect x={230} y={38 + i * 22} width={48} height={16} fill="#FFFFFF" stroke={C.green} strokeWidth={1.4} rx={2} />
          </G>
        ))}
        <SvgText x={254} y={34} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">器具へ単独配管(継手なし)</SvgText>
        <SvgText x={150} y={136} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 同時使用時の圧力変動が小さく、更新性にも優れる</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 19. 高置水槽の設置高さと揚水ポンプ全揚程
 * ========================================================== */
export function HighTankHeadDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.22} title={title}>
      <Svg viewBox="0 0 220 180" width="100%" height="100%">
        <SvgText x={110} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">高置水槽の高さと揚水ポンプ全揚程</SvgText>
        <Rect x={150} y={20} width={50} height={26} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
        <SvgText x={175} y={37} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">高置水槽</SvgText>
        <Rect x={150} y={132} width={50} height={26} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
        <SvgText x={175} y={149} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">受水槽</SvgText>
        <Circle cx={175} cy={110} r={11} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <SvgText x={175} y={113} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">P</SvgText>
        <Line x1={175} y1={46} x2={175} y2={99} stroke={C.dark} strokeWidth={2.4} />
        <Line x1={175} y1={121} x2={175} y2={132} stroke={C.dark} strokeWidth={2.4} />
        <Rect x={20} y={28} width={40} height={16} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={40} y={22} fontSize={7} fill={C.dark} textAnchor="middle">最高位器具</SvgText>
        <Arrow x1={10} y1={132} x2={10} y2={34} color={C.red} w={1.8} />
        <SvgText x={4} y={84} fontSize={7} fill={C.red} textAnchor="middle" transform="rotate(-90 4 84)">実揚程</SvgText>
        <SvgText x={110} y={62} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">最高位器具が必要水頭＋摩擦損失を確保できる高さに設置</SvgText>
        <SvgText x={110} y={168} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 全揚程＝実揚程＋管路摩擦損失・局部損失</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 20. 受水槽の六面点検スペース
 * ========================================================== */
export function ReceivingTankStructure({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.65} title={title}>
      <Svg viewBox="0 0 260 158" width="100%" height="100%">
        <SvgText x={130} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">受水槽の六面点検スペース</SvgText>
        <Rect x={20} y={30} width={220} height={16} fill="#ECEFF1" />
        <Rect x={70} y={46} width={120} height={70} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.4} rx={4} />
        <SvgText x={130} y={85} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">受水槽</SvgText>
        <Arrow x1={130} y1={46} x2={130} y2={34} color={C.red} w={1.6} />
        <SvgText x={148} y={28} fontSize={6.5} fill={C.red}>上部100cm以上</SvgText>
        <Arrow x1={70} y1={80} x2={30} y2={80} color={C.red} w={1.6} />
        <SvgText x={30} y={74} fontSize={6.5} fill={C.red}>側面・下部60cm以上</SvgText>
        <Circle cx={150} cy={54} r={6} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={150} y={66} fontSize={5.5} fill={C.dark} textAnchor="middle">マンホール</SvgText>
        <Line x1={170} y1={46} x2={180} y2={30} stroke={C.gray} strokeWidth={2} />
        <SvgText x={200} y={28} fontSize={6.5} fill={C.gray}>オーバーフロー管(防虫網)</SvgText>
        <SvgText x={130} y={140} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 全周点検のため壁面との距離を確保する</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 21. 太陽熱利用給湯設備（自然循環式・強制循環式）
 * ========================================================== */
export function SolarWaterHeaterCompare({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">太陽熱利用給湯システム</SvgText>

        <SvgText x={65} y={28} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">自然循環式</SvgText>
        <Rect x={44} y={34} width={46} height={24} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
        <SvgText x={67} y={50} fontSize={6.5} fill={C.blue} fontWeight="bold" textAnchor="middle">タンク(上)</SvgText>
        <Path d="M 16 96 L 76 72" stroke={C.orange} strokeWidth={8} />
        <SvgText x={30} y={90} fontSize={6.5} fill={C.orange} fontWeight="bold">集熱器(下)</SvgText>
        <Line x1={56} y1={58} x2={56} y2={78} stroke={C.red} strokeWidth={2} />
        <Line x1={78} y1={58} x2={78} y2={78} stroke={C.blue} strokeWidth={2} />
        <SvgText x={67} y={110} fontSize={6.5} fill={C.gray} textAnchor="middle">温度差で自然に循環</SvgText>

        <SvgText x={225} y={28} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">強制循環式</SvgText>
        <Path d="M 166 100 L 220 80" stroke={C.orange} strokeWidth={8} />
        <SvgText x={176} y={94} fontSize={6.5} fill={C.orange} fontWeight="bold">集熱器</SvgText>
        <Rect x={250} y={36} width={42} height={24} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} rx={4} />
        <SvgText x={271} y={52} fontSize={6.5} fill={C.blue} fontWeight="bold" textAnchor="middle">タンク</SvgText>
        <Circle cx={210} cy={116} r={10} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <SvgText x={210} y={119} fontSize={6.5} fill={C.green} textAnchor="middle" fontWeight="bold">P</SvgText>
        <Line x1={219} y1={112} x2={266} y2={60} stroke={C.red} strokeWidth={2} />
        <SvgText x={252} y={100} fontSize={6.5} fill={C.gray}>ポンプでタンクの位置は自由</SvgText>

        <Rect x={118} y={128} width={64} height={28} fill="#FDECEA" stroke={C.red} strokeWidth={1.6} rx={4} />
        <SvgText x={150} y={144} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">補助熱源</SvgText>
        <SvgText x={150} y={154} fontSize={6} fill={C.gray} textAnchor="middle">曇天・夜間に必須</SvgText>
        <SvgText x={150} y={167} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 日射変動に備え補助熱源を必ず併設する</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 22. 給湯配管の保温と熱損失
 * ========================================================== */
export function PipeInsulationDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.88} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">保温なし</SvgText>
        <Circle cx={75} cy={64} r={22} fill={C.red} opacity={0.22} stroke={C.red} strokeWidth={1.6} />
        <Circle cx={75} cy={64} r={10} fill={C.red} opacity={0.7} />
        {[0, 60, 120, 180, 240, 300].map(a => {
          const rad = (a * Math.PI) / 180;
          return (
            <Line key={a} x1={75 + 24 * Math.cos(rad)} y1={64 + 24 * Math.sin(rad)} x2={75 + 34 * Math.cos(rad)} y2={64 + 34 * Math.sin(rad)} stroke={C.red} strokeWidth={1.6} />
          );
        })}
        <SvgText x={75} y={108} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">熱損失 大</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">保温あり(厚め)</SvgText>
        <Circle cx={225} cy={64} r={30} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.6} strokeDasharray="3 2" />
        <Circle cx={225} cy={64} r={22} fill={C.green} opacity={0.18} stroke={C.green} strokeWidth={1.6} />
        <Circle cx={225} cy={64} r={10} fill={C.red} opacity={0.7} />
        <SvgText x={225} y={108} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">熱損失 小</SvgText>

        <Rect x={40} y={126} width={60} height={14} fill={C.red} opacity={0.75} rx={2} />
        <Rect x={200} y={126} width={24} height={14} fill={C.green} opacity={0.75} rx={2} />
        <SvgText x={150} y={150} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 保温を厚くするほど放熱による熱損失は減る</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 23. 湿式・乾式スプリンクラー設備の比較
 * ========================================================== */
export function SprinklerWetDryDiagram({ title }: { title?: string }) {
  const panel = (x: number, wet: boolean) => (
    <G>
      <Rect x={x} y={22} width={132} height={110} fill={wet ? '#E3F2FD' : '#F5F5F5'} stroke={wet ? C.blue : C.gray} strokeWidth={1.8} rx={6} />
      <SvgText x={x + 66} y={40} fontSize={10} fill={wet ? C.blue : C.gray} fontWeight="bold" textAnchor="middle">{wet ? '湿式' : '乾式'}</SvgText>
      <Line x1={x + 16} y1={60} x2={x + 116} y2={60} stroke={wet ? C.blue : C.gray} strokeWidth={9} opacity={0.6} />
      <SvgText x={x + 66} y={78} fontSize={7.5} fill={wet ? C.blue : C.gray} textAnchor="middle">{wet ? '配管内は常時加圧水' : '配管内は圧縮空気'}</SvgText>
      <Circle cx={x + 30} cy={100} r={6} fill={C.red} />
      <SvgText x={x + 66} y={118} fontSize={7.5} fill={C.dark} textAnchor="middle">{wet ? '開放と同時に放水' : '空気排出後に放水(時間差)'}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {panel(6, true)}
        {panel(162, false)}
        <SvgText x={150} y={144} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 凍結のおそれがある場所には乾式・予作動式を選ぶ</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 24. 一斉開放弁方式（デリュージュ）
 * ========================================================== */
export function DelugeSystemDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 280 160" width="100%" height="100%">
        <SvgText x={140} y={14} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">一斉開放弁方式(デリュージュ)</SvgText>
        <Rect x={16} y={70} width={40} height={22} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} rx={3} />
        <SvgText x={36} y={85} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">感知器</SvgText>
        <Arrow x1={56} y1={81} x2={90} y2={81} color={C.orange} w={1.8} />
        <Rect x={92} y={66} width={44} height={30} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={4} />
        <SvgText x={114} y={78} fontSize={6.5} fill={C.red} textAnchor="middle" fontWeight="bold">一斉開放弁</SvgText>
        <SvgText x={114} y={88} fontSize={6} fill={C.red} textAnchor="middle">(デリュージュ弁)</SvgText>
        <Line x1={136} y1={81} x2={250} y2={81} stroke={C.blue} strokeWidth={5} />
        {[160, 200, 240].map(x => (
          <G key={x}>
            <Line x1={x} y1={81} x2={x} y2={60} stroke={C.blue} strokeWidth={3} />
            <Circle cx={x} cy={56} r={6} fill="none" stroke={C.blue} strokeWidth={2} />
            <Line x1={x - 5} y1={62} x2={x + 5} y2={50} stroke={C.blue} strokeWidth={1.4} />
          </G>
        ))}
        <SvgText x={200} y={38} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">開放型ヘッド(全数同時放水)</SvgText>
        <SvgText x={140} y={126} fontSize={8} fill={C.dark} textAnchor="middle">感知器または手動起動で弁が開き、区画内の全ヘッドから同時放水</SvgText>
        <SvgText x={140} y={148} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 延焼の速い舞台部・危険物施設等に採用</SvgText>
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
