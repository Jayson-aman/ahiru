import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/** 給水装置工事主任技術者「給水装置の概要」専用のカラーパレット */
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
 * 1. 汎用：3列テーブル（項目・内容・備考などの整理）
 * ========================================================== */
export function Table3({
  rows,
  head,
  note,
  title,
}: { rows: { a: string; b: string; c: string }[]; head?: [string, string, string]; note?: string; title?: string }) {
  const pal = [C.blue, C.green, C.orange, C.red, C.purple, C.gray];
  const top = head ? 24 : 10;
  const rowH = 25;
  const H = top + rows.length * rowH + (note ? 26 : 10);
  const x0 = 10, x1 = 96, x2 = 192, x3 = 290;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {head ? (
          <G>
            <SvgText x={(x0 + x1) / 2} y={14} fontSize={8} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[0]}</SvgText>
            <SvgText x={(x1 + x2) / 2} y={14} fontSize={8} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[1]}</SvgText>
            <SvgText x={(x2 + x3) / 2} y={14} fontSize={8} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[2]}</SvgText>
            <Line x1={x0} y1={19} x2={x3} y2={19} stroke={C.dark} strokeWidth={1.2} />
          </G>
        ) : null}
        {rows.map((r, i) => {
          const y = top + i * rowH;
          const col = pal[i % pal.length];
          return (
            <G key={i}>
              <Rect x={x0} y={y} width={x3 - x0} height={rowH - 4} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={3} />
              <Rect x={x0} y={y} width={4} height={rowH - 4} fill={col} rx={2} />
              <SvgText x={x0 + 9} y={y + 14} fontSize={8} fill={col} fontWeight="bold">{r.a}</SvgText>
              <SvgText x={x1 + 4} y={y + 14} fontSize={7.6} fill={C.dark}>{r.b}</SvgText>
              <SvgText x={x2 + 4} y={y + 14} fontSize={7.2} fill={C.gray}>{r.c}</SvgText>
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

/* ============================================================
 * 2. 管の接合方法アイコン比較
 * ========================================================== */
export type JointType = 'mechanical' | 'push-on' | 'flange' | 'brazing' | 'press' | 'EF' | 'TS' | 'rubber-ring' | 'union' | 'screw' | 'flare';

const JOINT_LABEL: Record<JointType, string> = {
  mechanical: 'メカニカル継手', 'push-on': 'プッシュオン継手', flange: 'フランジ継手',
  brazing: 'ろう接合', press: 'プレス式継手', EF: '電気融着(EF)接合',
  TS: 'TS接合(接着)', 'rubber-ring': 'ゴム輪形接合', union: 'ユニオン継手',
  screw: 'ねじ接合', flare: 'フレア式継手',
};

function jointGlyph(type: JointType, cx: number, cy: number, col: string) {
  const pipe = (
    <G>
      <Rect x={cx - 38} y={cy - 7} width={28} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
      <Rect x={cx + 10} y={cy - 7} width={28} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
    </G>
  );
  switch (type) {
    case 'mechanical':
      return (
        <G>
          {pipe}
          <Rect x={cx - 12} y={cy - 12} width={24} height={24} fill="none" stroke={col} strokeWidth={2.2} rx={3} />
          <Circle cx={cx - 8} cy={cy - 12} r={2.6} fill={col} /><Circle cx={cx + 8} cy={cy - 12} r={2.6} fill={col} />
          <Circle cx={cx - 8} cy={cy + 12} r={2.6} fill={col} /><Circle cx={cx + 8} cy={cy + 12} r={2.6} fill={col} />
        </G>
      );
    case 'push-on':
      return (
        <G>
          <Rect x={cx - 38} y={cy - 7} width={30} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
          <Path d={`M ${cx - 8} ${cy - 11} L ${cx + 14} ${cy - 11} L ${cx + 14} ${cy + 11} L ${cx - 8} ${cy + 11}`} fill="none" stroke={col} strokeWidth={2.2} />
          <Rect x={cx + 14} y={cy - 6} width={24} height={12} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
          <Arrow x1={cx - 2} y1={cy} x2={cx + 10} y2={cy} color={col} w={1.8} />
        </G>
      );
    case 'flange':
      return (
        <G>
          {pipe}
          <Rect x={cx - 4} y={cy - 16} width={8} height={32} fill={col} opacity={0.85} />
          {[cy - 11, cy + 11].map((y, i) => (
            <G key={i}><Circle cx={cx - 4} cy={y} r={2.2} fill={C.dark} /><Circle cx={cx + 4} cy={y} r={2.2} fill={C.dark} /></G>
          ))}
        </G>
      );
    case 'brazing':
      return (
        <G>
          <Rect x={cx - 38} y={cy - 6} width={30} height={12} fill="#D9A765" stroke={C.dark} strokeWidth={1.2} />
          <Rect x={cx - 10} y={cy - 9} width={20} height={18} fill="#D9A765" stroke={C.dark} strokeWidth={1.2} />
          <Path d={`M ${cx + 10} ${cy + 4} q 4 -6 0 -10 q 6 2 4 10 q 4 -4 0 -8 q 4 2 2 10 Z`} fill={C.orange} opacity={0.85} />
        </G>
      );
    case 'press':
      return (
        <G>
          {pipe}
          <Rect x={cx - 12} y={cy - 10} width={24} height={20} fill="none" stroke={col} strokeWidth={2.2} rx={2} />
          <Arrow x1={cx - 18} y1={cy - 16} x2={cx - 10} y2={cy - 10} color={col} w={1.6} />
          <Arrow x1={cx + 18} y1={cy - 16} x2={cx + 10} y2={cy - 10} color={col} w={1.6} />
          <Arrow x1={cx - 18} y1={cy + 16} x2={cx - 10} y2={cy + 10} color={col} w={1.6} />
          <Arrow x1={cx + 18} y1={cy + 16} x2={cx + 10} y2={cy + 10} color={col} w={1.6} />
        </G>
      );
    case 'EF':
      return (
        <G>
          {pipe}
          <Rect x={cx - 14} y={cy - 12} width={28} height={24} fill="none" stroke={col} strokeWidth={1.8} rx={10} />
          <Path d={`M ${cx - 10} ${cy - 8} q 4 4 0 8 q 4 4 0 8`} stroke={col} strokeWidth={1.6} fill="none" />
          <Path d={`M ${cx} ${cy - 8} q 4 4 0 8 q 4 4 0 8`} stroke={col} strokeWidth={1.6} fill="none" />
          <Path d={`M ${cx + 10} ${cy - 8} q 4 4 0 8 q 4 4 0 8`} stroke={col} strokeWidth={1.6} fill="none" />
          <Path d={`M ${cx - 4} ${cy - 22} l -4 10 l 6 0 l -4 10`} stroke={C.orange} strokeWidth={1.6} fill="none" />
        </G>
      );
    case 'TS':
      return (
        <G>
          {pipe}
          <Rect x={cx - 12} y={cy - 10} width={24} height={20} fill="#FFF3E0" stroke={col} strokeWidth={1.8} rx={2} />
          {[-6, 0, 6].map((d, i) => <Circle key={i} cx={cx + d} cy={cy} r={1.6} fill={C.orange} />)}
        </G>
      );
    case 'rubber-ring':
      return (
        <G>
          {pipe}
          <Circle cx={cx} cy={cy} r={11} fill="none" stroke={col} strokeWidth={4} opacity={0.75} />
        </G>
      );
    case 'union':
      return (
        <G>
          {pipe}
          <Polygon points={`${cx - 12},${cy - 12} ${cx},${cy - 6} ${cx},${cy + 6} ${cx - 12},${cy + 12}`} fill="none" stroke={col} strokeWidth={2} />
          <Polygon points={`${cx + 12},${cy - 12} ${cx},${cy - 6} ${cx},${cy + 6} ${cx + 12},${cy + 12}`} fill="none" stroke={col} strokeWidth={2} />
          <Rect x={cx - 3} y={cy - 14} width={6} height={28} fill={col} opacity={0.3} />
        </G>
      );
    case 'screw':
      return (
        <G>
          {pipe}
          {[-12, -6, 0, 6, 12].map((d, i) => (
            <Line key={i} x1={cx + d} y1={cy - 7} x2={cx + d + 3} y2={cy + 7} stroke={col} strokeWidth={1.4} />
          ))}
        </G>
      );
    case 'flare':
    default:
      return (
        <G>
          <Rect x={cx - 38} y={cy - 7} width={28} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
          <Path d={`M ${cx - 10} ${cy - 7} L ${cx + 6} ${cy - 15} L ${cx + 6} ${cy + 15} L ${cx - 10} ${cy + 7} Z`} fill="none" stroke={col} strokeWidth={2} />
          <Rect x={cx + 6} y={cy - 6} width={28} height={12} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        </G>
      );
  }
}

/** 給水管の接合方法を2〜4個並べて比較するアイコングリッド */
export function JointCompare({ types, note, title }: { types: JointType[]; note?: string; title?: string }) {
  const pal = [C.blue, C.green, C.orange, C.purple];
  const n = Math.min(types.length, 4);
  const cols = n <= 2 ? n : 2;
  const rows = Math.ceil(n / cols);
  const w = cols === 1 ? 280 : 140;
  const h = 86;
  const H = 8 + rows * (h + 8) + (note ? 24 : 6);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {types.slice(0, 4).map((t, i) => {
          const col = pal[i % pal.length];
          const x = 8 + (i % cols) * (w + 8);
          const y = 8 + Math.floor(i / cols) * (h + 8);
          return (
            <G key={t}>
              <Rect x={x} y={y} width={w} height={h} fill="#FAFCFE" stroke={col} strokeWidth={1.4} rx={6} />
              {jointGlyph(t, x + w / 2, y + 34, col)}
              <SvgText x={x + w / 2} y={y + h - 8} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">{JOINT_LABEL[t]}</SvgText>
            </G>
          );
        })}
        {note ? <SvgText x={150} y={H - 6} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. 弁の構造断面（止水栓・仕切弁・玉形弁・バタフライ弁・逆止弁）
 * ========================================================== */
export type ValveType = 'kou-gata' | 'ball' | 'gate' | 'globe' | 'butterfly' | 'check-swing' | 'check-lift' | 'check-spring';

const VALVE_LABEL: Record<ValveType, string> = {
  'kou-gata': '甲形止水栓（落しこま構造・S字流路）',
  ball: 'ボール式止水栓（直線流路）',
  gate: '仕切弁（弁体が上下）',
  globe: '玉形弁（吊りこま・S字流路）',
  butterfly: 'バタフライ弁（円板が回転）',
  'check-swing': 'スイング式逆止弁（弁体が回転）',
  'check-lift': 'リフト式逆止弁（弁体が垂直昇降）',
  'check-spring': 'ばね式逆止弁（ばねで弁体を押付け）',
};

function valveGlyph(type: ValveType, cx: number, cy: number) {
  const pipeIn = <Rect x={cx - 70} y={cy - 7} width={46} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />;
  const pipeOut = <Rect x={cx + 24} y={cy - 7} width={46} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />;
  const body = <Rect x={cx - 26} y={cy - 30} width={52} height={60} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} rx={6} />;
  switch (type) {
    case 'kou-gata':
    case 'globe':
      return (
        <G>
          {pipeIn}{pipeOut}{body}
          <Path d={`M ${cx - 24} ${cy} Q ${cx - 10} ${cy} ${cx - 10} ${cy - 14} L ${cx - 10} ${cy - 18}`} stroke={C.blue} strokeWidth={3} fill="none" />
          <Path d={`M ${cx - 10} ${cy - 18} L ${cx + 10} ${cy - 18} L ${cx + 10} ${cy + 14} Q ${cx + 10} ${cy} ${cx + 24} ${cy}`} stroke={C.blue} strokeWidth={3} fill="none" />
          <Rect x={cx - 6} y={cy - 20} width={12} height={8} fill={C.red} />
          <Line x1={cx} y1={cy - 28} x2={cx} y2={cy - 20} stroke={C.gray} strokeWidth={3} />
          <SvgText x={cx} y={cy + 26} fontSize={7} fill={C.red} textAnchor="middle" fontWeight="bold">S字流路＝損失大</SvgText>
        </G>
      );
    case 'ball':
      return (
        <G>
          {pipeIn}{pipeOut}{body}
          <Circle cx={cx} cy={cy} r={16} fill="#FFFFFF" stroke={C.green} strokeWidth={2.4} />
          <Rect x={cx - 16} y={cy - 4} width={32} height={8} fill={C.blue} opacity={0.5} />
          <Line x1={cx} y1={cy - 16} x2={cx} y2={cy - 28} stroke={C.gray} strokeWidth={3} />
          <SvgText x={cx} y={cy + 26} fontSize={7} fill={C.green} textAnchor="middle" fontWeight="bold">直線流路＝損失小</SvgText>
        </G>
      );
    case 'gate':
      return (
        <G>
          {pipeIn}{pipeOut}{body}
          <Rect x={cx - 6} y={cy - 24} width={12} height={20} fill={C.red} opacity={0.85} />
          <Line x1={cx} y1={cy - 28} x2={cx} y2={cy - 24} stroke={C.gray} strokeWidth={3} />
          <Line x1={cx - 24} y1={cy} x2={cx + 24} y2={cy} stroke={C.blue} strokeWidth={3} strokeDasharray="4 3" />
          <SvgText x={cx} y={cy + 26} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">弁体が昇降・開閉専用</SvgText>
        </G>
      );
    case 'butterfly':
      return (
        <G>
          {pipeIn}{pipeOut}
          <Circle cx={cx} cy={cy} r={24} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
          <Path d={`M ${cx} ${cy - 22} L ${cx} ${cy + 22}`} stroke={C.purple} strokeWidth={6} />
          <Path d={`M ${cx - 8} ${cy - 20} Q ${cx} ${cy} ${cx + 8} ${cy + 20}`} stroke={C.purple} strokeWidth={3} fill="none" opacity={0.5} />
          <SvgText x={cx} y={cy + 36} fontSize={7} fill={C.purple} textAnchor="middle" fontWeight="bold">円板回転・軽量・大口径向き</SvgText>
        </G>
      );
    case 'check-swing':
      return (
        <G>
          {pipeIn}{pipeOut}{body}
          <Circle cx={cx - 14} cy={cy - 20} r={2.4} fill={C.dark} />
          <Polygon points={`${cx - 14},${cy - 20} ${cx + 16},${cy - 10} ${cx + 16},${cy + 10} ${cx - 14},${cy + 2}`} fill={C.blue} opacity={0.55} stroke={C.blue} strokeWidth={1.4} />
          <Arrow x1={cx - 24} y1={cy} x2={cx - 4} y2={cy} color={C.green} w={1.6} />
          <SvgText x={cx} y={cy + 26} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">ヒンジで回転・損失小</SvgText>
        </G>
      );
    case 'check-lift':
      return (
        <G>
          {pipeIn}{pipeOut}{body}
          <Line x1={cx} y1={cy + 16} x2={cx} y2={cy - 2} stroke={C.gray} strokeWidth={2} strokeDasharray="2 2" />
          <Rect x={cx - 14} y={cy - 6} width={28} height={6} fill={C.blue} opacity={0.7} />
          <Arrow x1={cx} y1={cy + 16} x2={cx} y2={cy - 4} color={C.green} w={1.6} />
          <SvgText x={cx} y={cy + 26} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">弁体が垂直昇降・原則水平配管</SvgText>
        </G>
      );
    case 'check-spring':
    default:
      return (
        <G>
          {pipeIn}{pipeOut}{body}
          <Path d={`M ${cx - 14} ${cy} q 4 -6 8 0 q 4 6 8 0 q 4 -6 8 0`} stroke={C.orange} strokeWidth={2} fill="none" />
          <Rect x={cx + 10} y={cy - 12} width={6} height={24} fill={C.blue} opacity={0.7} />
          <Arrow x1={cx - 22} y1={cy} x2={cx - 2} y2={cy} color={C.green} w={1.6} />
          <SvgText x={cx} y={cy + 26} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">ばねで押付け・取付姿勢自由</SvgText>
        </G>
      );
  }
}

/** 弁の内部構造を1〜2個並べて示す断面図 */
export function ValveCutaway({ type, compareWith, note, title }: { type: ValveType; compareWith?: ValveType; note?: string; title?: string }) {
  const n = compareWith ? 2 : 1;
  const H = 150;
  return (
    <Wrap ratio={(n === 2 ? 300 : 200) / H} title={title}>
      <Svg viewBox={`0 0 ${n === 2 ? 300 : 200} ${H}`} width="100%" height="100%">
        <SvgText x={n === 2 ? 75 : 100} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{VALVE_LABEL[type]}</SvgText>
        {valveGlyph(type, n === 2 ? 75 : 100, 78)}
        {compareWith ? (
          <G>
            <SvgText x={225} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">{VALVE_LABEL[compareWith]}</SvgText>
            {valveGlyph(compareWith, 225, 78)}
          </G>
        ) : null}
        {note ? <SvgText x={n === 2 ? 150 : 100} y={H - 6} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. 水位制御機構（ボールタップ・副弁付定水位弁・電極式）
 * ========================================================== */
export type FloatType = 'ball-single' | 'ball-double' | 'sub-valve' | 'electrode';

export function FloatValveDiagram({ type, note, title }: { type: FloatType; note?: string; title?: string }) {
  const H = 170;
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={20} y={30} width={260} height={100} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} rx={4} />
        <Rect x={20} y={64} width={260} height={66} fill={C.blue} opacity={0.22} />
        <Line x1={20} y1={64} x2={280} y2={64} stroke={C.blue} strokeWidth={1.4} strokeDasharray="4 2" />
        <SvgText x={286} y={67} fontSize={6.5} fill={C.blue}>水位</SvgText>

        {type === 'ball-single' && (
          <G>
            <Circle cx={60} cy={60} r={13} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} />
            <Line x1={73} y1={58} x2={128} y2={46} stroke={C.dark} strokeWidth={2.4} />
            <Rect x={126} y={38} width={16} height={16} fill="#FFFFFF" stroke={C.red} strokeWidth={2} rx={2} />
            <SvgText x={134} y={28} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">弁</SvgText>
            <SvgText x={150} y={150} fontSize={9} fill={C.dark} textAnchor="middle">浮玉のてこが弁を直接開閉（単式・小容量向き）</SvgText>
          </G>
        )}
        {type === 'ball-double' && (
          <G>
            <Circle cx={60} cy={60} r={11} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} />
            <Line x1={71} y1={58} x2={110} y2={48} stroke={C.dark} strokeWidth={2} />
            <Rect x={108} y={42} width={14} height={12} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.8} rx={2} />
            <SvgText x={115} y={34} fontSize={6.5} fill={C.purple} fontWeight="bold" textAnchor="middle">副弁</SvgText>
            <Line x1={122} y1={48} x2={170} y2={40} stroke={C.purple} strokeWidth={1.6} strokeDasharray="3 2" />
            <Rect x={168} y={26} width={30} height={22} fill="#FFFFFF" stroke={C.red} strokeWidth={2.2} rx={3} />
            <SvgText x={183} y={40} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">主弁</SvgText>
            <SvgText x={150} y={150} fontSize={8.5} fill={C.dark} textAnchor="middle">浮玉が副弁（小さな操作力）を動かし主弁（大口径）を開閉</SvgText>
          </G>
        )}
        {type === 'sub-valve' && (
          <G>
            <Rect x={44} y={54} width={18} height={14} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={2} />
            <SvgText x={53} y={46} fontSize={6.5} fill={C.orange} fontWeight="bold" textAnchor="middle">副弁</SvgText>
            <Line x1={62} y1={60} x2={160} y2={42} stroke={C.purple} strokeWidth={1.6} strokeDasharray="3 2" />
            <SvgText x={110} y={34} fontSize={6.5} fill={C.purple}>圧力を伝達（パイロット）</SvgText>
            <Rect x={156} y={26} width={36} height={24} fill="#FFFFFF" stroke={C.red} strokeWidth={2.4} rx={3} />
            <SvgText x={174} y={41} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">主弁(大口径)</SvgText>
            <SvgText x={150} y={150} fontSize={8.5} fill={C.dark} textAnchor="middle">副弁の水位検知で主弁を緩やかに開閉（大容量の受水槽向き）</SvgText>
          </G>
        )}
        {type === 'electrode' && (
          <G>
            {[0, 1, 2].map(i => (
              <Line key={i} x1={60 + i * 10} y1={40} x2={60 + i * 10} y2={80 + i * 16} stroke={C.purple} strokeWidth={1.8} />
            ))}
            <SvgText x={70} y={32} fontSize={6.5} fill={C.purple} textAnchor="middle" fontWeight="bold">電極（長さの違いで水位を検知）</SvgText>
            <Rect x={150} y={30} width={40} height={24} fill="#FFFFFF" stroke={C.red} strokeWidth={2} rx={3} />
            <SvgText x={170} y={45} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">制御器</SvgText>
            <Line x1={86} y1={46} x2={150} y2={42} stroke={C.gray} strokeWidth={1.4} strokeDasharray="3 2" />
            <SvgText x={150} y={150} fontSize={8.5} fill={C.dark} textAnchor="middle">水の導電性で複数水位を検知し電磁弁等を制御（可動部が少ない）</SvgText>
          </G>
        )}
        {note ? <SvgText x={150} y={164} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 圧力・流量を制御する弁（減圧弁・安全弁・定流量弁）
 * ========================================================== */
export type PCType = 'reducing' | 'relief' | 'constant-flow';

export function PressureControlDiagram({ type, note, title }: { type: PCType; note?: string; title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Rect x={20} y={56} width={60} height={20} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={50} y={48} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">一次側</SvgText>
        <Rect x={110} y={40} width={80} height={52} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={6} />
        <Rect x={220} y={56} width={60} height={20} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={250} y={48} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">二次側</SvgText>
        <Arrow x1={80} y1={66} x2={108} y2={66} color={C.blue} w={2} />
        <Arrow x1={192} y1={66} x2={218} y2={66} color={C.blue} w={2} />

        {type === 'reducing' && (
          <G>
            <Path d={`M 140 50 q 4 -6 8 0 q 4 6 8 0`} stroke={C.red} strokeWidth={2} fill="none" />
            <Line x1={156} y1={50} x2={156} y2={80} stroke={C.gray} strokeWidth={1.6} />
            <Rect x={130} y={72} width={40} height={10} fill={C.purple} opacity={0.5} />
            <SvgText x={50} y={30} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">圧力↑↓（変動）</SvgText>
            <SvgText x={250} y={30} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">圧力は一定に保持</SvgText>
            <SvgText x={150} y={110} fontSize={9} fill={C.dark} textAnchor="middle">一次側が変動しても、ばね＋ダイヤフラムで二次側圧力を一定化</SvgText>
          </G>
        )}
        {type === 'relief' && (
          <G>
            <Rect x={140} y={48} width={20} height={16} fill={C.red} opacity={0.75} />
            <Path d={`M 150 48 q 3 -8 0 -14`} stroke={C.orange} strokeWidth={2} fill="none" />
            <Arrow x1={150} y1={40} x2={150} y2={20} color={C.red} w={2} />
            <SvgText x={150} y={14} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">設定圧超過で開放・排水</SvgText>
            <SvgText x={150} y={110} fontSize={9} fill={C.dark} textAnchor="middle">通常は閉。圧力が設定値を超えると自動的に開いて圧力を逃がす</SvgText>
          </G>
        )}
        {type === 'constant-flow' && (
          <G>
            <Circle cx={150} cy={66} r={14} fill="none" stroke={C.purple} strokeWidth={2.2} />
            <Circle cx={150} cy={66} r={5} fill={C.purple} opacity={0.6} />
            <SvgText x={50} y={30} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">圧力は変動してもよい</SvgText>
            <SvgText x={250} y={30} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">流量は一定(Q=一定)</SvgText>
            <SvgText x={150} y={110} fontSize={9} fill={C.dark} textAnchor="middle">オリフィス・ばね等の絞り構造で流量そのものを一定に保つ</SvgText>
          </G>
        )}
        {note ? <SvgText x={150} y={152} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. バキュームブレーカの設置位置と作動
 * ========================================================== */
export type VBType = 'atmospheric' | 'pressure';

export function VacuumBreakerDiagram({ type, note, title }: { type: VBType; note?: string; title?: string }) {
  const atm = type === 'atmospheric';
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 230 170" width="100%" height="100%">
        <SvgText x={115} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">
          {atm ? '大気圧式バキュームブレーカ' : '圧力式バキュームブレーカ'}
        </SvgText>
        <Line x1={60} y1={30} x2={60} y2={150} stroke={C.dark} strokeWidth={6} />
        <Rect x={20} y={60} width={40} height={18} fill="#FFFFFF" stroke={C.red} strokeWidth={2} rx={3} />
        <SvgText x={40} y={56} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">最終の止水機構</SvgText>

        <Circle cx={60} cy={atm ? 30 : 92} r={14} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} />
        <Path d={`M ${60 - 8} ${(atm ? 30 : 92) + 2} l 6 -6 l 2 4 l 6 -6`} stroke={C.blue} strokeWidth={1.6} fill="none" />
        <SvgText x={100} y={(atm ? 30 : 92) + 4} fontSize={7} fill={C.blue} fontWeight="bold">負圧時に大気を導入</SvgText>

        <SvgText x={60} y={166} fontSize={7.5} fill={atm ? C.green : C.gray} textAnchor="middle" fontWeight="bold">
          {atm ? '常時水圧が作用しない部分(下流側)に設置' : '常時水圧が作用してもよい部分(上流側)に設置可'}
        </SvgText>

        <Rect x={130} y={100} width={80} height={44} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.6} rx={5} />
        <SvgText x={170} y={116} fontSize={7} fill={C.dark} fontWeight="bold" textAnchor="middle">共通ルール</SvgText>
        <SvgText x={170} y={130} fontSize={6.5} fill={C.dark} textAnchor="middle">水受け容器の越流面より</SvgText>
        <SvgText x={170} y={140} fontSize={6.5} fill={C.dark} textAnchor="middle">上方の所定位置に設置</SvgText>

        {note ? <SvgText x={115} y={160} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 逆流防止機器の内部構造（単式・複式逆止弁／減圧式逆流防止器）
 * ========================================================== */
export type BFType = 'single-check' | 'double-check' | 'reduced-pressure';

export function BackflowDeviceCutaway({ type, note, title }: { type: BFType; note?: string; title?: string }) {
  const checkIcon = (cx: number, cy: number) => (
    <G>
      <Rect x={cx - 11} y={cy - 11} width={22} height={22} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.8} rx={3} />
      <Polygon points={`${cx - 5},${cy - 5} ${cx + 5},${cy} ${cx - 5},${cy + 5}`} fill={C.blue} />
    </G>
  );
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <Line x1={16} y1={74} x2={284} y2={74} stroke={C.dark} strokeWidth={6} />
        {type === 'single-check' && (
          <G>
            {checkIcon(150, 74)}
            <SvgText x={150} y={36} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">単式逆止弁：逆止弁1個</SvgText>
            <SvgText x={150} y={116} fontSize={8.5} fill={C.red} textAnchor="middle">弁の故障を外部から検知する手段はない</SvgText>
          </G>
        )}
        {type === 'double-check' && (
          <G>
            {checkIcon(110, 74)}{checkIcon(190, 74)}
            <SvgText x={150} y={36} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">複式逆止弁：逆止弁2個を直列（冗長化）</SvgText>
            <SvgText x={150} y={116} fontSize={8.5} fill={C.red} textAnchor="middle">信頼性は上がるが故障を知らせる機構はない</SvgText>
          </G>
        )}
        {type === 'reduced-pressure' && (
          <G>
            {checkIcon(90, 74)}
            <Rect x={118} y={54} width={64} height={40} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={4} />
            <SvgText x={150} y={70} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">中間室</SvgText>
            <SvgText x={150} y={82} fontSize={6.5} fill={C.orange} textAnchor="middle">(低圧に保持)</SvgText>
            <Arrow x1={150} y1={94} x2={150} y2={118} color={C.red} w={1.8} />
            <SvgText x={150} y={130} fontSize={6.5} fill={C.red} fontWeight="bold" textAnchor="middle">逃し弁→異常時に排水</SvgText>
            {checkIcon(210, 74)}
            {[72, 150, 228].map((x, i) => (
              <Circle key={i} cx={x} cy={44} r={3} fill="none" stroke={C.gray} strokeWidth={1.4} />
            ))}
            <SvgText x={150} y={30} fontSize={7} fill={C.gray} textAnchor="middle">テストコック（点検口）TC1-TC3</SvgText>
          </G>
        )}
        <Arrow x1={20} y1={74} x2={40} y2={74} color={C.blue} w={2} />
        <SvgText x={150} y={150} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note ?? '構造が複雑になるほど検知・信頼性が高まる'}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. 不断水分岐（サドル付分水栓・割T字管）
 * ========================================================== */
export type TapType = 'saddle' | 'tee';

export function SaddleTappingDiagram({ type, note, title }: { type: TapType; note?: string; title?: string }) {
  const saddle = type === 'saddle';
  return (
    <Wrap ratio={1.76} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">
          {saddle ? 'サドル付分水栓（比較的小口径）' : '割Ｔ字管（比較的大口径）'}
        </SvgText>
        <Rect x={30} y={78} width={240} height={40} fill="#B0BEC5" stroke={C.dark} strokeWidth={2} rx={10} />
        <SvgText x={150} y={102} fontSize={8} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">配水管（断水しない＝不断水）</SvgText>
        <Arrow x1={38} y1={98} x2={262} y2={98} color="#FFFFFF" w={1.4} />

        {saddle ? (
          <G>
            <Path d="M 118 78 Q 150 58 182 78" fill="none" stroke={C.blue} strokeWidth={5} />
            <Rect x={138} y={46} width={24} height={20} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} rx={3} />
            <SvgText x={150} y={40} fontSize={7} fill={C.blue} fontWeight="bold" textAnchor="middle">コック(弁)</SvgText>
          </G>
        ) : (
          <G>
            <Rect x={108} y={66} width={84} height={24} fill="none" stroke={C.green} strokeWidth={3} rx={6} />
            <Line x1={108} y1={78} x2={192} y2={78} stroke={C.green} strokeWidth={1.4} strokeDasharray="4 2" />
            <SvgText x={150} y={60} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">二つ割りで抱き込む</SvgText>
          </G>
        )}
        <Rect x={126} y={20} width={48} height={22} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={4} />
        <SvgText x={150} y={34} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">せん孔機</SvgText>
        <Arrow x1={150} y1={42} x2={150} y2={56} color={C.orange} w={2} />

        <SvgText x={150} y={150} fontSize={9} fill={C.dark} textAnchor="middle">配水管を切断・断水せずに、外側から穿孔して分岐する</SvgText>
        {note ? <SvgText x={150} y={164} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 9. 湯水混合水栓のクロスフロー現象
 * ========================================================== */
export function CrossFlowDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">クロスフロー現象（湯水の圧力差による回り込み）</SvgText>
        <Line x1={20} y1={56} x2={140} y2={56} stroke={C.red} strokeWidth={6} />
        <SvgText x={20} y={48} fontSize={8} fill={C.red} fontWeight="bold">給湯側（高圧）</SvgText>
        <Line x1={20} y1={100} x2={140} y2={100} stroke={C.blue} strokeWidth={6} />
        <SvgText x={20} y={118} fontSize={8} fill={C.blue} fontWeight="bold">給水側（低圧）</SvgText>
        <Rect x={140} y={50} width={44} height={56} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={6} />
        <SvgText x={162} y={82} fontSize={7.5} fill={C.dark} fontWeight="bold" textAnchor="middle">混合水栓</SvgText>
        <Path d="M 140 60 C 120 70 120 86 140 96" stroke={C.red} strokeWidth={2.4} fill="none" strokeDasharray="4 2" />
        <Polygon points="138,94 146,96 142,104" fill={C.red} />
        <SvgText x={96} y={82} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">高圧側→低圧側へ逆流</SvgText>
        <Line x1={184} y1={78} x2={260} y2={78} stroke={C.purple} strokeWidth={5} />
        <SvgText x={260} y={70} fontSize={7.5} fill={C.purple} fontWeight="bold" textAnchor="middle">混合湯</SvgText>
        <Circle cx={60} cy={56} r={9} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <Polygon points={`${60 - 3},${56 - 3} ${60 + 3},${56} ${60 - 3},${56 + 3}`} fill={C.green} />
        <Circle cx={60} cy={100} r={9} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <Polygon points={`${60 - 3},${100 - 3} ${60 + 3},${100} ${60 - 3},${100 + 3}`} fill={C.green} />
        <SvgText x={60} y={136} fontSize={7.5} fill={C.green} textAnchor="middle" fontWeight="bold">対策：給水・給湯の各側に逆止弁を設置</SvgText>
        <SvgText x={150} y={150} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 湯水の圧力バランスを保つことが基本</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 10. 水道メーターの計量方式
 * ========================================================== */
export type MeterType = 'tangential-single' | 'tangential-dual' | 'axial-vertical' | 'axial-horizontal' | 'electromagnetic' | 'volumetric';

const METER_LABEL: Record<MeterType, string> = {
  'tangential-single': '接線流羽根車式（単箱形）',
  'tangential-dual': '接線流羽根車式（複箱形）',
  'axial-vertical': 'たて形軸流羽根車式',
  'axial-horizontal': '横形軸流羽根車式',
  electromagnetic: '電磁式',
  volumetric: '容積式',
};

function meterGlyph(type: MeterType, cx: number, cy: number) {
  const impeller = (r: number, col: string) => (
    <G>
      <Circle cx={cx} cy={cy} r={r} fill="none" stroke={col} strokeWidth={2} />
      {[0, 60, 120, 180, 240, 300].map(a => {
        const rad = (a * Math.PI) / 180;
        return <Line key={a} x1={cx} y1={cy} x2={cx + r * Math.cos(rad)} y2={cy + r * Math.sin(rad)} stroke={col} strokeWidth={1.4} />;
      })}
    </G>
  );
  switch (type) {
    case 'tangential-single':
      return (
        <G>
          <Rect x={cx - 34} y={cy - 24} width={68} height={48} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} rx={8} />
          {impeller(14, C.blue)}
          <Arrow x1={cx - 30} y1={cy} x2={cx - 16} y2={cy} color={C.blue} w={1.6} />
        </G>
      );
    case 'tangential-dual':
      return (
        <G>
          <Rect x={cx - 38} y={cy - 28} width={76} height={56} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} rx={8} />
          <Rect x={cx - 24} y={cy - 18} width={48} height={36} fill="#FFFFFF" stroke={C.purple} strokeWidth={1.6} rx={6} />
          {impeller(12, C.blue)}
          <Arrow x1={cx - 20} y1={cy - 10} x2={cx - 10} y2={cy - 4} color={C.purple} w={1.4} />
          <Arrow x1={cx - 20} y1={cy + 10} x2={cx - 10} y2={cy + 4} color={C.purple} w={1.4} />
        </G>
      );
    case 'axial-vertical':
      return (
        <G>
          <Rect x={cx - 30} y={cy - 24} width={60} height={48} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} rx={8} />
          <Path d={`M ${cx - 26} ${cy} Q ${cx - 26} ${cy - 20} ${cx} ${cy - 20} Q ${cx} ${cy + 20} ${cx} ${cy - 10}`} stroke={C.red} strokeWidth={2} fill="none" />
          <Path d={`M ${cx - 6} ${cy - 2} Q ${cx} ${cy - 10} ${cx + 6} ${cy - 2} Q ${cx} ${cy + 6} ${cx - 6} ${cy - 2}`} stroke={C.blue} strokeWidth={2} fill="none" />
        </G>
      );
    case 'axial-horizontal':
      return (
        <G>
          <Rect x={cx - 30} y={cy - 18} width={60} height={36} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} rx={8} />
          <Arrow x1={cx - 26} y1={cy} x2={cx + 24} y2={cy} color={C.red} w={2} />
          {[-10, 0, 10].map((d, i) => <Path key={i} d={`M ${cx + d} ${cy - 10} Q ${cx + d + 4} ${cy} ${cx + d} ${cy + 10}`} stroke={C.blue} strokeWidth={1.6} fill="none" />)}
        </G>
      );
    case 'electromagnetic':
      return (
        <G>
          <Rect x={cx - 30} y={cy - 16} width={60} height={32} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} rx={16} />
          <Arrow x1={cx - 26} y1={cy} x2={cx + 24} y2={cy} color={C.blue} w={2.2} />
          <Line x1={cx} y1={cy - 20} x2={cx} y2={cy + 20} stroke={C.orange} strokeWidth={2} strokeDasharray="3 2" />
          <Circle cx={cx} cy={cy - 20} r={2.6} fill={C.orange} /><Circle cx={cx} cy={cy + 20} r={2.6} fill={C.orange} />
          <SvgText x={cx} y={cy - 24} fontSize={6} fill={C.orange} textAnchor="middle">電極</SvgText>
        </G>
      );
    case 'volumetric':
    default:
      return (
        <G>
          <Rect x={cx - 30} y={cy - 22} width={60} height={44} fill="#F5F8FC" stroke={C.dark} strokeWidth={1.8} rx={8} />
          <Circle cx={cx} cy={cy} r={16} fill="none" stroke={C.green} strokeWidth={2} />
          <Line x1={cx} y1={cy - 16} x2={cx} y2={cy + 16} stroke={C.green} strokeWidth={1.6} />
          <Line x1={cx - 14} y1={cy} x2={cx + 14} y2={cy} stroke={C.green} strokeWidth={1.6} />
        </G>
      );
  }
}

/** 水道メーターの計量方式の内部構造 */
export function MeterMechanismDiagram({ type, note, title }: { type: MeterType; note?: string; title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={10} fill={C.blue} fontWeight="bold" textAnchor="middle">{METER_LABEL[type]}</SvgText>
        {meterGlyph(type, 150, 76)}
        <SvgText x={150} y={134} fontSize={9} fill={C.dark} textAnchor="middle">
          {type.startsWith('tangential') ? '羽根車の回転数から流量を推測する流速式' :
            type.startsWith('axial') ? '軸流羽根車による流速式。たて形は流れを曲げる' :
            type === 'electromagnetic' ? '可動部がなく損失水頭が極めて小さい' :
            '計量室の出入り回数を数える実測式（精度が高い）'}
        </SvgText>
        {note ? <SvgText x={150} y={150} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 11. メーターユニット（メーターバイパスユニット）
 * ========================================================== */
export function MeterBypassDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.95} title={title}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">メーターユニット（メーターバイパスユニット）</SvgText>
        <Line x1={16} y1={70} x2={284} y2={70} stroke={C.dark} strokeWidth={5} />
        <Rect x={120} y={54} width={30} height={14} fill="none" stroke={C.green} strokeWidth={2} rx={2} />
        <SvgText x={135} y={48} fontSize={6.5} fill={C.green} fontWeight="bold" textAnchor="middle">弁(開)</SvgText>
        <Rect x={160} y={54} width={44} height={32} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} rx={4} />
        <SvgText x={182} y={74} fontSize={7} fill={C.blue} fontWeight="bold" textAnchor="middle">メーター</SvgText>
        <Rect x={212} y={54} width={30} height={14} fill="none" stroke={C.green} strokeWidth={2} rx={2} />
        <SvgText x={227} y={48} fontSize={6.5} fill={C.green} fontWeight="bold" textAnchor="middle">弁(開)</SvgText>

        <Path d="M 130 70 Q 182 118 234 70" stroke={C.gray} strokeWidth={3.5} fill="none" strokeDasharray="5 4" />
        <Rect x={168} y={100} width={30} height={14} fill="none" stroke={C.red} strokeWidth={2} rx={2} />
        <SvgText x={183} y={122} fontSize={6.5} fill={C.red} fontWeight="bold" textAnchor="middle">弁(通常閉)</SvgText>
        <SvgText x={183} y={92} fontSize={6.5} fill={C.gray}>バイパス管（取替え時の迂回路）</SvgText>

        <SvgText x={150} y={144} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ メーター取替え時は断水せずバイパス側に切替える</SvgText>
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
