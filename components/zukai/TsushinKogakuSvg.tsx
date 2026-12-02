import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 1級電気通信工事施工管理技士「電気通信工学(kogaku)」科目専用のSVG図解プリミティブ。
 * 既存プリミティブ(ZukaiSvg/ShoboKisokSvg/ShoboKisodSvg/KankojiGenronSvg/DenkisekouRironSvg)
 * では表現しにくい、論理回路・OPアンプ・AM/FM変調・デジタル変調・PCM標本化・
 * 多重化・周波数帯・アンテナ・光ファイバ構造・損失収支・OSI階層を
 * 汎用コンポーネント化する。他の計算問題は既存のSteps等で対応する。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title, note }:
  { children: React.ReactNode; ratio?: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/* ══════════════════════════════════════════
   1. CompareTable — key-value 比較表（汎用）
   ══════════════════════════════════════════ */
export function CompareTable({
  rows, head, note, title,
}: { rows: { k: string; v: string; color?: string }[]; head?: [string, string]; note?: string; title?: string }) {
  const pal = [C.blue, C.green, C.orange, C.red, C.purple, C.gray];
  const top = head ? 26 : 12;
  const H = top + rows.length * 25 + (note ? 24 : 8);
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {head ? (
          <G>
            <SvgText x={76} y={15} fontSize={9} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[0]}</SvgText>
            <SvgText x={200} y={15} fontSize={9} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[1]}</SvgText>
            <Line x1={12} y1={20} x2={288} y2={20} stroke={C.dark} strokeWidth={1.3} />
          </G>
        ) : null}
        {rows.map((r, i) => {
          const y = top + i * 25;
          const col = r.color ?? pal[i % pal.length];
          return (
            <G key={r.k}>
              <Rect x={12} y={y} width={276} height={21} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={3} />
              <Rect x={12} y={y} width={4} height={21} fill={col} rx={2} />
              <SvgText x={22} y={y + 14} fontSize={9.5} fill={col} fontWeight="bold">{r.k}</SvgText>
              <SvgText x={126} y={y + 14} fontSize={8.5} fill={C.dark}>{r.v}</SvgText>
            </G>
          );
        })}
        {note ? (
          <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2. TwoPanelCompare — 2項目の対比パネル
   ══════════════════════════════════════════ */
export function TwoPanelCompare({
  left, right, note, title,
}: { left: { head: string; items: string[] }; right: { head: string; items: string[] }; note?: string; title?: string }) {
  const rows = Math.max(left.items.length, right.items.length);
  const H = 46 + rows * 17 + (note ? 22 : 6);
  const panel = (x: number, d: { head: string; items: string[] }, col: string, bg: string) => (
    <G>
      <Rect x={x} y={12} width={138} height={26 + rows * 17} fill={bg} stroke={col} strokeWidth={1.7} rx={6} />
      <Rect x={x} y={12} width={138} height={22} fill={col} rx={6} />
      <Rect x={x} y={26} width={138} height={8} fill={col} />
      <SvgText x={x + 69} y={28} fontSize={11} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{d.head}</SvgText>
      {d.items.map((it, i) => (
        <SvgText key={i} x={x + 8} y={50 + i * 17} fontSize={9.5} fill={C.dark}>• {it}</SvgText>
      ))}
    </G>
  );
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {panel(8, left, C.blue, '#F2F7FD')}
        {panel(154, right, C.green, '#F1F8F2')}
        {note ? <SvgText x={150} y={H - 8} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   3. LogicGate — 基本論理回路の記号＋真理値表
   ══════════════════════════════════════════ */
export function LogicGate({
  gate, truth, title, note,
}: { gate: 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'; truth: string[][]; title?: string; note?: string }) {
  const bubble = gate === 'NAND' || gate === 'NOR' || gate === 'NOT' || gate === 'XNOR';
  const curved = gate === 'OR' || gate === 'NOR' || gate === 'XOR' || gate === 'XNOR';
  const single = gate === 'NOT';
  const cols = truth[0]?.length ?? 3;
  const tblX = 150, tblY = 10, rowH = 16, colW = 36;
  return (
    <Wrap ratio={300 / (70 + truth.length * rowH + 16)} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${70 + truth.length * rowH + 16}`} width="100%" height="100%">
        {/* ゲート記号（簡略） */}
        <Line x1={10} y1={34} x2={32} y2={34} stroke={C.dark} strokeWidth={2} />
        {!single && <Line x1={10} y1={54} x2={32} y2={54} stroke={C.dark} strokeWidth={2} />}
        {curved ? (
          <Path d="M 32 14 Q 60 14 72 44 Q 60 74 32 74 Q 46 44 32 14 Z" fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} />
        ) : single ? (
          <Polygon points="32,24 32,64 72,44" fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} />
        ) : (
          <Path d="M 32 14 L 32 74 L 52 74 A 30 30 0 0 0 52 14 Z" fill="#FFF3E0" stroke={C.orange} strokeWidth={2.2} />
        )}
        {bubble && <Circle cx={single ? 78 : 86} cy={44} r={5} fill="#FFF" stroke={C.orange} strokeWidth={2.2} />}
        <Line x1={bubble ? (single ? 83 : 91) : (single ? 72 : 82)} y1={44} x2={120} y2={44} stroke={C.dark} strokeWidth={2} />
        <SvgText x={44} y={48} fontSize={10.5} fill={C.orange} fontWeight="bold" textAnchor="middle">{gate}</SvgText>
        <SvgText x={2} y={30} fontSize={9} fill={C.dark}>A</SvgText>
        {!single && <SvgText x={2} y={58} fontSize={9} fill={C.dark}>B</SvgText>}
        <SvgText x={126} y={40} fontSize={9} fill={C.dark}>出力</SvgText>
        {/* 真理値表 */}
        {truth.map((row, ri) => (
          <G key={ri}>
            {row.map((cell, ci) => (
              <G key={ci}>
                <Rect x={tblX + ci * colW} y={tblY + ri * rowH} width={colW} height={rowH}
                  fill={ri === 0 ? C.dark : (ci === cols - 1 ? '#FDECEA' : (ri % 2 ? '#F7FAFD' : '#FFFFFF'))}
                  stroke={C.light} strokeWidth={0.8} />
                <SvgText x={tblX + ci * colW + colW / 2} y={tblY + ri * rowH + rowH - 5} fontSize={9}
                  fill={ri === 0 ? '#FFF' : (ci === cols - 1 ? C.red : C.dark)} fontWeight={ri === 0 || ci === cols - 1 ? 'bold' : 'normal'}
                  textAnchor="middle">{cell}</SvgText>
              </G>
            ))}
          </G>
        ))}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   4. OpAmpCircuit — 反転／非反転増幅回路
   ══════════════════════════════════════════ */
export function OpAmpCircuit({
  mode, rin, rf, rs, title, note,
}: { mode: 'inverting' | 'nonInverting'; rin?: string; rf?: string; rs?: string; title?: string; note?: string }) {
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Polygon points="110,30 110,100 190,65" fill="#F2F7FD" stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={140} y={56} fontSize={11} fill={C.blue} fontWeight="bold">－</SvgText>
        <SvgText x={140} y={88} fontSize={11} fill={C.blue} fontWeight="bold">＋</SvgText>
        {/* 入力・帰還 */}
        {mode === 'inverting' ? (
          <G>
            <Line x1={20} y1={50} x2={70} y2={50} stroke={C.dark} strokeWidth={2} />
            <Rect x={70} y={42} width={40} height={16} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} rx={3} />
            <SvgText x={90} y={54} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">{rin ?? 'Rin'}</SvgText>
            <Line x1={110} y1={50} x2={110} y2={44} stroke={C.dark} strokeWidth={2} />
            <Line x1={90} y1={90} x2={110} y2={90} stroke={C.dark} strokeWidth={2} />
            <Line x1={90} y1={90} x2={90} y2={110} stroke={C.gray} strokeWidth={1.6} />
            <Line x1={82} y1={110} x2={98} y2={110} stroke={C.gray} strokeWidth={1.6} />
            <SvgText x={76} y={108} fontSize={8} fill={C.gray}>接地</SvgText>
            <Path d="M 90 50 L 90 20 L 230 20 L 230 65" stroke={C.red} strokeWidth={2} fill="none" />
            <Rect x={150} y={12} width={40} height={16} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={3} />
            <SvgText x={170} y={24} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">{rf ?? 'Rf'}</SvgText>
            <SvgText x={40} y={42} fontSize={9} fill={C.dark} textAnchor="middle">Vin</SvgText>
          </G>
        ) : (
          <G>
            <Line x1={20} y1={90} x2={110} y2={90} stroke={C.dark} strokeWidth={2} />
            <Line x1={90} y1={50} x2={110} y2={50} stroke={C.dark} strokeWidth={2} />
            <Line x1={90} y1={50} x2={90} y2={30} stroke={C.gray} strokeWidth={1.6} />
            <Rect x={70} y={10} width={40} height={16} fill="#FFF8E1" stroke={C.orange} strokeWidth={2} rx={3} />
            <SvgText x={90} y={22} fontSize={9} fill={C.orange} fontWeight="bold" textAnchor="middle">{rs ?? 'Rs'}</SvgText>
            <Line x1={82} y1={6} x2={98} y2={6} stroke={C.gray} strokeWidth={1.6} />
            <SvgText x={64} y={10} fontSize={8} fill={C.gray}>接地</SvgText>
            <Path d="M 90 50 L 90 30" stroke={C.gray} strokeWidth={1.6} />
            <Path d="M 230 65 L 230 110 L 90 110 L 90 90" stroke={C.red} strokeWidth={2} fill="none" />
            <Rect x={140} y={102} width={40} height={16} fill="#FDECEA" stroke={C.red} strokeWidth={2} rx={3} />
            <SvgText x={160} y={114} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">{rf ?? 'Rf'}</SvgText>
            <SvgText x={40} y={82} fontSize={9} fill={C.dark} textAnchor="middle">Vin</SvgText>
          </G>
        )}
        <Line x1={190} y1={65} x2={240} y2={65} stroke={C.dark} strokeWidth={2} />
        <SvgText x={250} y={60} fontSize={9} fill={C.dark}>Vout</SvgText>
        <SvgText x={150} y={140} fontSize={10.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {mode === 'inverting' ? '増幅度＝－Rf／Rin（位相反転）' : '増幅度＝1＋Rf／Rs（同相）'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   5. CarrierModulation — AM／FM変調波形
   ══════════════════════════════════════════ */
export function CarrierModulation({ mode, title, note }: { mode: 'AM' | 'FM'; title?: string; note?: string }) {
  const N = 200, x0 = 20, x1 = 288, y0 = 70;
  const pts: string[] = [];
  const envTop: string[] = [];
  const envBot: string[] = [];
  let phase = 0;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = x0 + t * (x1 - x0);
    const sig = Math.sin(2 * Math.PI * 2 * t); // baseband
    if (mode === 'AM') {
      const env = 1 + 0.6 * sig;
      const carrier = Math.sin(2 * Math.PI * 22 * t);
      pts.push(`${x},${y0 - env * carrier * 36}`);
      envTop.push(`${x},${y0 - env * 36}`);
      envBot.push(`${x},${y0 + env * 36}`);
    } else {
      const instFreq = 22 + 10 * sig;
      phase += (2 * Math.PI * instFreq) / N;
      pts.push(`${x},${y0 - Math.sin(phase) * 36}`);
    }
  }
  const basePts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = x0 + t * (x1 - x0);
    basePts.push(`${x},${140 - Math.sin(2 * Math.PI * 2 * t) * 22}`);
  }
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.light} strokeWidth={1} strokeDasharray="4 3" />
        {mode === 'AM' && <Path d={`M ${envTop.join(' L ')}`} stroke={C.red} strokeWidth={1.3} strokeDasharray="3 3" fill="none" />}
        {mode === 'AM' && <Path d={`M ${envBot.join(' L ')}`} stroke={C.red} strokeWidth={1.3} strokeDasharray="3 3" fill="none" />}
        <Path d={`M ${pts.join(' L ')}`} stroke={C.blue} strokeWidth={2} fill="none" />
        <SvgText x={x0} y={20} fontSize={10} fill={C.red} fontWeight="bold">{mode === 'AM' ? '包絡線＝信号波の形' : '搬送波（周波数が変化）'}</SvgText>
        <Line x1={x0} y1={118} x2={x1} y2={118} stroke={C.light} strokeWidth={1} strokeDasharray="4 3" />
        <Path d={`M ${basePts.join(' L ')}`} stroke={C.green} strokeWidth={2} fill="none" />
        <SvgText x={x0} y={150} fontSize={10} fill={C.green} fontWeight="bold">信号波（ベースバンド）</SvgText>
        <SvgText x={150} y={168} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">
          {mode === 'AM' ? 'AM：振幅が信号波に応じて変化' : 'FM：周波数が信号波に応じて変化（振幅は一定）'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   6. DigitalConstellation — デジタル変調の信号点配置図
   ══════════════════════════════════════════ */
export function DigitalConstellation({
  m, bitsPerSymbol, title, note,
}: { m: 2 | 4 | 16 | 64; bitsPerSymbol: number; title?: string; note?: string }) {
  const cx = 150, cy = 90, R = 60;
  let points: { x: number; y: number }[] = [];
  if (m === 2) {
    points = [{ x: cx - R, y: cy }, { x: cx + R, y: cy }];
  } else if (m === 4) {
    [45, 135, 225, 315].forEach(a => {
      const r = (a * Math.PI) / 180;
      points.push({ x: cx + R * Math.cos(r), y: cy + R * Math.sin(r) });
    });
  } else {
    const n = m === 16 ? 4 : 8;
    const step = (2 * R) / (n - 1);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      points.push({ x: cx - R + c * step, y: cy - R + r * step });
    }
  }
  return (
    <Wrap ratio={1.86} title={title} note={note}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Line x1={cx - R - 20} y1={cy} x2={cx + R + 20} y2={cy} stroke={C.light} strokeWidth={1.3} />
        <Line x1={cx} y1={cy - R - 20} x2={cx} y2={cy + R + 20} stroke={C.light} strokeWidth={1.3} />
        <SvgText x={cx + R + 24} y={cy + 4} fontSize={10} fill={C.gray}>I</SvgText>
        <SvgText x={cx + 4} y={cy - R - 22} fontSize={10} fill={C.gray}>Q</SvgText>
        {points.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={5} fill={C.blue} stroke="#FFF" strokeWidth={1} />
        ))}
        <SvgText x={150} y={150} fontSize={10.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          信号点数M＝{m}（log2 Mビット/シンボル＝{bitsPerSymbol}ビット）
        </SvgText>
        <SvgText x={150} y={166} fontSize={9.5} fill={C.orange} textAnchor="middle">多値化するほど信号点が密集→雑音耐性は低下</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   7. SamplingDiagram — PCM標本化・量子化・符号化
   ══════════════════════════════════════════ */
export function SamplingDiagram({ title, note }: { title?: string; note?: string }) {
  const x0 = 24, x1 = 284, y0 = 90, amp = 60;
  const N = 150;
  const pts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    pts.push(`${x0 + t * (x1 - x0)},${y0 - Math.sin(2 * Math.PI * 1.3 * t) * amp * 0.85}`);
  }
  const nSamples = 9;
  const codes = ['011', '101', '110', '111', '110', '100', '010', '001', '010'];
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.light} strokeWidth={1} strokeDasharray="4 3" />
        <Path d={`M ${pts.join(' L ')}`} stroke={C.light} strokeWidth={1.6} fill="none" />
        {Array.from({ length: nSamples }, (_, i) => {
          const t = i / (nSamples - 1);
          const x = x0 + t * (x1 - x0);
          const v = Math.sin(2 * Math.PI * 1.3 * t) * amp * 0.85;
          const yq = Math.round(v / 12) * 12;
          return (
            <G key={i}>
              <Line x1={x} y1={y0} x2={x} y2={y0 - yq} stroke={C.gray} strokeWidth={1} strokeDasharray="2 2" />
              <Circle cx={x} cy={y0 - yq} r={3.4} fill={C.red} />
              <SvgText x={x} y={y0 + 20} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">{codes[i]}</SvgText>
            </G>
          );
        })}
        <SvgText x={24} y={24} fontSize={10} fill={C.blue} fontWeight="bold">① 標本化（時間軸を離散化）</SvgText>
        <SvgText x={24} y={38} fontSize={10} fill={C.red} fontWeight="bold">② 量子化（振幅軸を丸める）</SvgText>
        <SvgText x={24} y={140} fontSize={10} fill={C.orange} fontWeight="bold">③ 符号化（2進符号に変換）</SvgText>
        <SvgText x={150} y={154} fontSize={9.5} fill={C.gray} textAnchor="middle">標本化 fs≧2fm（標本化定理）／量子化の丸め誤差＝量子化雑音</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   8. MultiplexDiagram — 多重化方式（TDM／FDM／WDM／OFDM）
   ══════════════════════════════════════════ */
export function MultiplexDiagram({ mode, title, note }: { mode: 'TDM' | 'FDM' | 'WDM' | 'OFDM'; title?: string; note?: string }) {
  const pal = [C.blue, C.green, C.orange, C.purple];
  if (mode === 'TDM') {
    const slots = 8;
    const x0 = 20, x1 = 288, w = (x1 - x0) / slots;
    return (
      <Wrap ratio={2.2} title={title} note={note}>
        <Svg viewBox="0 0 300 118" width="100%" height="100%">
          {Array.from({ length: slots }, (_, i) => (
            <G key={i}>
              <Rect x={x0 + i * w} y={30} width={w - 2} height={40} fill={pal[i % 4]} opacity={0.75} />
              <SvgText x={x0 + i * w + w / 2} y={54} fontSize={9} fill="#FFF" fontWeight="bold" textAnchor="middle">ch{(i % 4) + 1}</SvgText>
            </G>
          ))}
          <Arrow x1={x0} y1={85} x2={x1} y2={85} color={C.dark} w={1.6} />
          <SvgText x={(x0 + x1) / 2} y={100} fontSize={10} fill={C.dark} textAnchor="middle">時間 t（各chが順番にスロットを使用）</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (mode === 'FDM') {
    const bands = 4, x0 = 20, x1 = 288, w = (x1 - x0) / bands;
    return (
      <Wrap ratio={2.2} title={title} note={note}>
        <Svg viewBox="0 0 300 118" width="100%" height="100%">
          {Array.from({ length: bands }, (_, i) => (
            <G key={i}>
              <Rect x={x0 + i * w + 4} y={24} width={w - 14} height={50} fill={pal[i]} opacity={0.75} />
              <SvgText x={x0 + i * w + (w - 14) / 2 + 4} y={54} fontSize={9} fill="#FFF" fontWeight="bold" textAnchor="middle">ch{i + 1}</SvgText>
            </G>
          ))}
          <Arrow x1={x0} y1={92} x2={x1} y2={92} color={C.dark} w={1.6} />
          <SvgText x={(x0 + x1) / 2} y={106} fontSize={10} fill={C.dark} textAnchor="middle">周波数 f（帯の間はガードバンド／全chが同時に伝送）</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (mode === 'WDM') {
    return (
      <Wrap ratio={1.95} title={title} note={note}>
        <Svg viewBox="0 0 300 154" width="100%" height="100%">
          {pal.map((col, i) => (
            <Arrow key={i} x1={20} y1={30 + i * 20} x2={110} y2={77} color={col} w={2.2} />
          ))}
          <Rect x={110} y={66} width={80} height={22} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={4} />
          <SvgText x={150} y={81} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">1本の光ファイバ</SvgText>
          {pal.map((col, i) => (
            <Arrow key={`r${i}`} x1={190} y1={77} x2={280} y2={30 + i * 20} color={col} w={2.2} />
          ))}
          <SvgText x={65} y={20} fontSize={9} fill={C.dark} textAnchor="middle">波長λ1〜λ4の光源</SvgText>
          <SvgText x={150} y={140} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">合波器で1本に多重化→分波器で波長ごとに分離</SvgText>
        </Svg>
      </Wrap>
    );
  }
  // OFDM
  const N = 7, x0 = 24, x1 = 284, span = x1 - x0;
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Line x1={x0} y1={110} x2={x1} y2={110} stroke={C.dark} strokeWidth={1.5} />
        {Array.from({ length: N }, (_, i) => {
          const cx = x0 + span * ((i + 0.5) / N);
          const pts: string[] = [];
          for (let j = 0; j <= 40; j++) {
            const dx = (j / 40 - 0.5) * (span / N) * 2.6;
            const v = Math.cos((dx / (span / N)) * Math.PI) ** 2;
            pts.push(`${cx + dx},${110 - v * 72}`);
          }
          return <Path key={i} d={`M ${pts.join(' L ')}`} stroke={pal[i % 4]} strokeWidth={1.8} fill="none" opacity={0.85} />;
        })}
        <SvgText x={150} y={30} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">直交する多数のサブキャリアが重なって並ぶ</SvgText>
        <SvgText x={150} y={130} fontSize={10} fill={C.dark} textAnchor="middle">周波数 f</SvgText>
        <SvgText x={150} y={146} fontSize={9.5} fill={C.orange} textAnchor="middle">各サブキャリアの中心で他は零→干渉せず分離できる</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   9. FrequencyBandScale — 周波数帯の区分
   ══════════════════════════════════════════ */
export function FrequencyBandScale({
  mark, title, note,
}: { mark?: string; title?: string; note?: string }) {
  const bands = [
    { name: 'HF', range: '3〜30MHz', use: '短波放送', color: C.blue },
    { name: 'VHF', range: '30〜300MHz', use: 'FM放送', color: C.green },
    { name: 'UHF', range: '300MHz〜3GHz', use: '地デジ・携帯', color: C.orange },
    { name: 'SHF', range: '3〜30GHz', use: '衛星・中継', color: C.purple },
  ];
  const x0 = 16, w = 68;
  return (
    <Wrap ratio={2.15} title={title} note={note}>
      <Svg viewBox="0 0 300 140" width="100%" height="100%">
        {bands.map((b, i) => (
          <G key={b.name}>
            <Rect x={x0 + i * w} y={16} width={w - 4} height={58} fill={b.color} opacity={0.82} rx={4} />
            <SvgText x={x0 + i * w + (w - 4) / 2} y={38} fontSize={11} fill="#FFF" fontWeight="bold" textAnchor="middle">{b.name}</SvgText>
            <SvgText x={x0 + i * w + (w - 4) / 2} y={54} fontSize={8} fill="#FFF" textAnchor="middle">{b.range}</SvgText>
            <SvgText x={x0 + i * w + (w - 4) / 2} y={66} fontSize={8} fill="#FFF" textAnchor="middle">{b.use}</SvgText>
          </G>
        ))}
        <Arrow x1={x0} y1={92} x2={x0 + 4 * w} y2={92} color={C.dark} w={1.6} />
        <SvgText x={x0 + 2 * w} y={106} fontSize={10} fill={C.dark} textAnchor="middle">周波数が高くなる方向（3と30が10倍ごとに繰り返す）</SvgText>
        {mark ? <SvgText x={x0 + 2 * w} y={124} fontSize={10.5} fill={C.red} textAnchor="middle" fontWeight="bold">{mark}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   10. AntennaDiagram — ダイポール／八木／パラボラ
   ══════════════════════════════════════════ */
export function AntennaDiagram({ type, title, note }: { type: 'dipole' | 'yagi' | 'parabola'; title?: string; note?: string }) {
  if (type === 'dipole') {
    return (
      <Wrap ratio={1.95} title={title} note={note}>
        <Svg viewBox="0 0 300 154" width="100%" height="100%">
          <Line x1={60} y1={70} x2={145} y2={70} stroke={C.blue} strokeWidth={4} />
          <Line x1={155} y1={70} x2={240} y2={70} stroke={C.blue} strokeWidth={4} />
          <Circle cx={150} cy={70} r={4} fill={C.red} />
          <SvgText x={150} y={58} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">給電点</SvgText>
          <Arrow x1={60} y1={95} x2={240} y2={95} color={C.gray} w={1.4} />
          <SvgText x={150} y={110} fontSize={10} fill={C.gray} textAnchor="middle">全長 λ／2</SvgText>
          <Path d="M 150 30 C 190 40 190 100 150 110 C 110 100 110 40 150 30 Z" fill="none" stroke={C.orange} strokeWidth={1.6} strokeDasharray="3 3" />
          <SvgText x={150} y={140} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">指向性は8の字型（軸方向の放射は零）</SvgText>
        </Svg>
      </Wrap>
    );
  }
  if (type === 'yagi') {
    return (
      <Wrap ratio={1.95} title={title} note={note}>
        <Svg viewBox="0 0 300 154" width="100%" height="100%">
          <Line x1={30} y1={76} x2={270} y2={76} stroke={C.light} strokeWidth={1.4} />
          <Line x1={50} y1={40} x2={50} y2={112} stroke={C.gray} strokeWidth={4} />
          <SvgText x={50} y={130} fontSize={9} fill={C.gray} textAnchor="middle">反射器</SvgText>
          <Line x1={100} y1={46} x2={100} y2={106} stroke={C.red} strokeWidth={4} />
          <Circle cx={100} cy={76} r={3.5} fill={C.red} />
          <SvgText x={100} y={130} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">放射器</SvgText>
          {[150, 190, 225, 255].map((x, i) => (
            <Line key={i} x1={x} y1={54 + i} x2={x} y2={98 - i} stroke={C.blue} strokeWidth={3.2} />
          ))}
          <SvgText x={200} y={130} fontSize={9} fill={C.blue} textAnchor="middle">導波器（複数）</SvgText>
          <Arrow x1={270} y1={76} x2={296} y2={76} color={C.orange} w={2.4} />
          <SvgText x={282} y={66} fontSize={9} fill={C.orange} fontWeight="bold">最大放射</SvgText>
        </Svg>
      </Wrap>
    );
  }
  return (
    <Wrap ratio={1.95} title={title} note={note}>
      <Svg viewBox="0 0 300 154" width="100%" height="100%">
        <Path d="M 90 20 Q 40 76 90 132" fill="none" stroke={C.blue} strokeWidth={4} />
        {[0, 1, 2, 3].map(i => (
          <Line key={i} x1={20} y1={32 + i * 30} x2={70 + i * (i < 2 ? -6 : 6)} y2={76} stroke={C.gray} strokeWidth={1.3} strokeDasharray="3 2" />
        ))}
        <Circle cx={150} cy={76} r={5} fill={C.red} />
        <SvgText x={150} y={64} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">焦点（一次放射器）</SvgText>
        <SvgText x={55} y={146} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">開口面（反射鏡）直径D</SvgText>
        <SvgText x={150} y={20} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">利得は(D／λ)の2乗に比例</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   11. FiberCrossSection — 光ファイバの全反射伝搬
   ══════════════════════════════════════════ */
export function FiberCrossSection({ title, note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={2.1} title={title} note={note}>
      <Svg viewBox="0 0 300 143" width="100%" height="100%">
        <Rect x={20} y={20} width={260} height={90} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} rx={4} />
        <Rect x={20} y={52} width={260} height={26} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.8} />
        <SvgText x={30} y={34} fontSize={9} fill={C.blue} fontWeight="bold">クラッド（屈折率やや低い）</SvgText>
        <SvgText x={30} y={69} fontSize={9} fill={C.orange} fontWeight="bold">コア（屈折率高い）</SvgText>
        <Path d="M 40 55 L 90 78 L 140 55 L 190 78 L 240 55" stroke={C.red} strokeWidth={2.2} fill="none" />
        <Arrow x1={240} y1={55} x2={270} y2={44} color={C.red} w={2.2} />
        <SvgText x={65} y={50} fontSize={8} fill={C.red}>全反射</SvgText>
        <SvgText x={150} y={125} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">入射角が臨界角より大きい光だけがコア内を全反射して伝搬</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   12. LinkBudgetBar — 損失収支（送信〜受信レベル）
   ══════════════════════════════════════════ */
export function LinkBudgetBar({
  txLabel, segments, rxLabel, marginLabel, title, note,
}: {
  txLabel: string; segments: { label: string; color?: string }[]; rxLabel: string; marginLabel?: string;
  title?: string; note?: string;
}) {
  const n = segments.length;
  const H = 46 + n * 24 + (marginLabel ? 24 : 0) + 30;
  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={90} y={10} width={120} height={22} fill="#E8F5E9" stroke={C.green} strokeWidth={1.8} rx={4} />
        <SvgText x={150} y={25} fontSize={10} fill={C.green} fontWeight="bold" textAnchor="middle">{txLabel}</SvgText>
        {segments.map((seg, i) => {
          const y = 42 + i * 24;
          const col = seg.color ?? C.red;
          return (
            <G key={i}>
              <Arrow x1={150} y1={y - 10} x2={150} y2={y + 8} color={C.gray} w={1.4} />
              <Rect x={70} y={y + 8} width={160} height={20} fill="#FDECEA" stroke={col} strokeWidth={1.6} rx={4} />
              <SvgText x={150} y={y + 22} fontSize={9.5} fill={col} fontWeight="bold" textAnchor="middle">{seg.label}</SvgText>
            </G>
          );
        })}
        {marginLabel ? (
          <G>
            <Arrow x1={150} y1={42 + n * 24 - 2} x2={150} y2={42 + n * 24 + 16} color={C.gray} w={1.4} />
            <Rect x={70} y={42 + n * 24 + 16} width={160} height={20} fill="#E8F5E9" stroke={C.green} strokeWidth={1.6} rx={4} />
            <SvgText x={150} y={42 + n * 24 + 30} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">{marginLabel}</SvgText>
          </G>
        ) : null}
        <Rect x={90} y={H - 24} width={120} height={22} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.8} rx={4} />
        <SvgText x={150} y={H - 9} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">{rxLabel}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   13. OSILayerStack — OSI参照モデル7階層
   ══════════════════════════════════════════ */
export function OSILayerStack({ title, note }: { title?: string; note?: string }) {
  const layers = [
    { n: 7, name: 'アプリケーション', dev: '', color: C.purple },
    { n: 6, name: 'プレゼンテーション', dev: '', color: C.purple },
    { n: 5, name: 'セッション', dev: '', color: C.purple },
    { n: 4, name: 'トランスポート', dev: '(TCP/UDP)', color: C.blue },
    { n: 3, name: 'ネットワーク', dev: 'ルータ(IP)', color: C.green },
    { n: 2, name: 'データリンク', dev: 'L2スイッチ(MAC)', color: C.orange },
    { n: 1, name: '物理', dev: 'リピータ/ハブ', color: C.gray },
  ];
  const rowH = 20, top = 8;
  return (
    <Wrap ratio={300 / (top + layers.length * rowH + 12)} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${top + layers.length * rowH + 12}`} width="100%" height="100%">
        {layers.map((l, i) => {
          const y = top + i * rowH;
          return (
            <G key={l.n}>
              <Rect x={16} y={y} width={190} height={rowH - 2} fill={l.color} opacity={0.82} />
              <SvgText x={28} y={y + 14} fontSize={9.5} fill="#FFF" fontWeight="bold">第{l.n}層 {l.name}</SvgText>
              {l.dev ? <SvgText x={210} y={y + 14} fontSize={9} fill={l.color} fontWeight="bold">{l.dev}</SvgText> : null}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
  note: { fontSize: 11, color: C.gray, textAlign: 'center', marginTop: 4 },
});
