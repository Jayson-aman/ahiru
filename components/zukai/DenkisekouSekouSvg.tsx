import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級電気工事施工管理技士「施工管理法」(subject: 'sekou', id prefix: ds-sekou) 専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / SekokanKanriSvg / KankojiSekouSvg / KenchikuDenkiSvg）
 * で表現しづらい、ネットワーク工程表の作業間関係・バッファ管理・労務平準化・
 * 等電位ボンディングなど電気工事施工管理に特有の図解をここに追加する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/**
 * ネットワーク工程表（PDM）の作業間関係 FS・SS・FF・SF を、
 * 先行作業と後続作業の帯（バー）とその結合点で示す。
 */
export function ActivityRelationDiagram({ note, title }: { note?: string; title?: string }) {
  const rows: { key: string; label: string; desc: string }[] = [
    { key: 'FS', label: 'FS（Finish-to-Start）', desc: '先行の終了→後続の開始（最も一般的）' },
    { key: 'SS', label: 'SS（Start-to-Start）', desc: '先行の開始→後続の開始（並行着手）' },
    { key: 'FF', label: 'FF（Finish-to-Finish）', desc: '先行の終了→後続の終了（終了を揃える）' },
    { key: 'SF', label: 'SF（Start-to-Finish）', desc: '先行の開始→後続の終了（まれな関係）' },
  ];
  const rowH = 48;
  const H = 14 + rows.length * rowH + (note ? 20 : 6);
  const barX0 = 70, barX1 = 180, barW = barX1 - barX0;
  const sucX0 = 190, sucX1 = 290, sucW = sucX1 - sucX0;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {rows.map((r, i) => {
          const y = 10 + i * rowH;
          const predY = y + 8, sucY = y + 24;
          // successor bar offset per relation to visualize link point
          let sucBarX = sucX0, sucBarW = sucW * 0.55;
          let fromX = barX1, fromY = predY + 6, toX = sucBarX, toY = sucY + 6;
          if (r.key === 'FS') { sucBarX = barX1 + 10; sucBarW = sucX1 - sucBarX; fromX = barX1; toX = sucBarX; }
          if (r.key === 'SS') { sucBarX = barX0; sucBarW = sucW * 0.5; fromX = barX0; toX = sucBarX; toY = sucY + 6; }
          if (r.key === 'FF') { sucBarX = sucX1 - sucW * 0.55; sucBarW = sucW * 0.55; fromX = barX1; toX = sucBarX + sucBarW; }
          if (r.key === 'SF') { sucBarX = sucX1 - sucW * 0.3; sucBarW = sucW * 0.3; fromX = barX0; toX = sucBarX + sucBarW; toY = sucY + 6; }
          return (
            <G key={r.key}>
              <SvgText x={6} y={y + 6} fontSize={9} fill={C.blue} fontWeight="bold">{r.label}</SvgText>
              <Rect x={barX0} y={predY} width={barW} height={12} fill={C.blue} opacity={0.82} rx={3} />
              <Rect x={sucBarX} y={sucY} width={sucBarW} height={12} fill={C.orange} opacity={0.82} rx={3} />
              <Arrow x1={fromX} y1={fromY} x2={toX} y2={toY} color={C.red} w={1.6} />
              <SvgText x={298} y={y + 18} fontSize={7.5} fill={C.gray} textAnchor="end">{r.desc}</SvgText>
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

/** アロー形ネットワーク工程表のダミー作業（所要日数0の点線矢線）が順序関係のみを表すことを示す */
export function DummyActivityDiagram({ note, title }: { note?: string; title?: string }) {
  const nodes = [
    { x: 30, y: 60, n: '①' },
    { x: 120, y: 30, n: '②' },
    { x: 120, y: 90, n: '③' },
    { x: 220, y: 60, n: '④' },
  ];
  const nodeAt = (i: number) => nodes[i];
  return (
    <Wrap ratio={300 / 170} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Arrow x1={nodeAt(0).x} y1={nodeAt(0).y} x2={nodeAt(1).x} y2={nodeAt(1).y} color={C.blue} w={2} />
        <SvgText x={70} y={38} fontSize={8.5} fill={C.blue} fontWeight="bold">作業A（3日）</SvgText>
        <Arrow x1={nodeAt(0).x} y1={nodeAt(0).y} x2={nodeAt(2).x} y2={nodeAt(2).y} color={C.blue} w={2} />
        <SvgText x={70} y={100} fontSize={8.5} fill={C.blue} fontWeight="bold">作業B（5日）</SvgText>
        <Line x1={nodeAt(1).x} y1={nodeAt(1).y} x2={nodeAt(2).x} y2={nodeAt(2).y} stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
        <SvgText x={134} y={58} fontSize={8} fill={C.red} fontWeight="bold">ダミー（0日）</SvgText>
        <Arrow x1={nodeAt(2).x} y1={nodeAt(2).y} x2={nodeAt(3).x} y2={nodeAt(3).y} color={C.green} w={2} />
        <SvgText x={160} y={100} fontSize={8.5} fill={C.green} fontWeight="bold">作業C（4日）</SvgText>
        {nodes.map((n, i) => (
          <G key={i}>
            <Circle cx={n.x} cy={n.y} r={11} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
            <SvgText x={n.x} y={n.y + 4} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">{n.n}</SvgText>
          </G>
        ))}
        <SvgText x={150} y={134} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          ダミー作業は実体を持たず、所要日数は常に0日
        </SvgText>
        <SvgText x={150} y={150} fontSize={9} fill={C.dark} textAnchor="middle">
          役割：作業Cは作業A・Bの両方の終了を待つ、という順序関係だけを表現する
        </SvgText>
        {note ? (
          <SvgText x={150} y={166} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 労務山積み表：日々の必要人員の積み上げ山から、フロートを使って山崩し（平準化）する考え方を示す */
export function LaborLevelingDiagram({ note, title }: { note?: string; title?: string }) {
  const before = [4, 5, 7, 9, 10, 8, 6, 5, 4, 6];
  const after = [5, 6, 7, 8, 8, 7, 7, 6, 5, 6];
  const n = before.length;
  const x0 = 26, x1 = 286, y0 = 128, barMax = 90;
  const bw = (x1 - x0) / n - 4;
  const py = (v: number) => y0 - (v / 10) * barMax;
  return (
    <Wrap ratio={300 / 184} title={title}>
      <Svg viewBox="0 0 300 184" width="100%" height="100%">
        <SvgText x={150} y={12} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          山積み（当初）→ フロート内で前後移動して山崩し
        </SvgText>
        <Line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.dark} strokeWidth={1.4} />
        {before.map((v, i) => {
          const x = x0 + i * ((x1 - x0) / n) + 2;
          return <Rect key={i} x={x} y={py(v)} width={bw} height={y0 - py(v)} fill={C.red} opacity={0.35} rx={2} />;
        })}
        <Path
          d={`M ${after.map((v, i) => `${x0 + i * ((x1 - x0) / n) + 2 + bw / 2},${py(v)}`).join(' L ')}`}
          stroke={C.blue} strokeWidth={2.4} fill="none"
        />
        {after.map((v, i) => (
          <Circle key={i} cx={x0 + i * ((x1 - x0) / n) + 2 + bw / 2} cy={py(v)} r={2.6} fill={C.blue} />
        ))}
        <Line x1={x0} y1={py(7)} x2={x1} y2={py(7)} stroke={C.green} strokeWidth={1.2} strokeDasharray="4 3" />
        <SvgText x={x1 + 2} y={py(7) + 3} fontSize={7.5} fill={C.green} textAnchor="end">平準化後の目安</SvgText>
        <SvgText x={x0 - 4} y={py(10) + 4} fontSize={7.5} fill={C.red} textAnchor="end">赤：山積み（当初）</SvgText>
        <SvgText x={x0 - 4} y={py(10) - 8} fontSize={7.5} fill={C.blue} textAnchor="end">青：山崩し後</SvgText>
        <SvgText x={150} y={y0 + 16} fontSize={9} fill={C.dark} textAnchor="middle">日程（左→右）</SvgText>
        <SvgText x={150} y={168} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ フロートの範囲内で移動できる作業に限られる（CP上の作業は移動不可）
        </SvgText>
        {note ? (
          <SvgText x={150} y={182} fontSize={8.5} fill={C.gray} textAnchor="middle">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** クリティカルチェーン法：各作業の個別安全余裕を削り、末尾にプロジェクトバッファとして集約する考え方を示す */
export function CriticalChainBufferDiagram({ note, title }: { note?: string; title?: string }) {
  const tasks = ['作業A', '作業B', '作業C'];
  const taskW = 60, gap = 10, x0 = 14, y = 36, h = 26;
  return (
    <Wrap ratio={300 / 182} title={title}>
      <Svg viewBox="0 0 300 182" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.gray} textAnchor="middle" fontWeight="bold">従来：各作業に個別の安全余裕（浪費されやすい）</SvgText>
        {tasks.map((t, i) => {
          const x = x0 + i * (taskW + 30 + gap);
          return (
            <G key={t}>
              <Rect x={x} y={y} width={taskW} height={h} fill={C.blue} opacity={0.85} rx={4} />
              <SvgText x={x + taskW / 2} y={y + h / 2 + 4} fontSize={9} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{t}</SvgText>
              <Rect x={x + taskW + 2} y={y} width={26} height={h} fill={C.light} opacity={0.6} rx={4} strokeDasharray="3 2" stroke={C.gray} strokeWidth={1} />
              <SvgText x={x + taskW + 15} y={y + h / 2 + 3} fontSize={7} fill={C.gray} textAnchor="middle">余裕</SvgText>
              {i < tasks.length - 1 && <Line x1={x + taskW + 28} y1={y + h / 2} x2={x + taskW + 30 + gap} y2={y + h / 2} stroke={C.gray} strokeWidth={1.4} />}
            </G>
          );
        })}
        <Arrow x1={150} y1={78} x2={150} y2={96} color={C.orange} w={2} />
        <SvgText x={150} y={92} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">個別余裕を削減</SvgText>

        <SvgText x={150} y={116} fontSize={9.5} fill={C.gray} textAnchor="middle" fontWeight="bold">クリティカルチェーン法：末尾にプロジェクトバッファとして集約</SvgText>
        {tasks.map((t, i) => {
          const x = x0 + i * (taskW + 8);
          return (
            <G key={t}>
              <Rect x={x} y={134} width={taskW} height={h} fill={C.blue} opacity={0.85} rx={4} />
              <SvgText x={x + taskW / 2} y={134 + h / 2 + 4} fontSize={9} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{t}</SvgText>
              {i < tasks.length - 1 && <Line x1={x + taskW} y1={134 + h / 2} x2={x + taskW + 8} y2={134 + h / 2} stroke={C.dark} strokeWidth={1.4} />}
            </G>
          );
        })}
        <Rect x={x0 + tasks.length * (taskW + 8)} y={134} width={70} height={h} fill={C.red} opacity={0.88} rx={4} />
        <SvgText x={x0 + tasks.length * (taskW + 8) + 35} y={134 + h / 2 + 4} fontSize={8} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">
          プロジェクトバッファ
        </SvgText>
        <SvgText x={150} y={178} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ 個別に上乗せする発想は逆。バッファの消費状況を監視して遅延を早期把握する'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 等電位ボンディング：金属製の配管・ダクト・鉄骨等を導線で接続し、電位差を小さくして感電・火花放電を防止する考え方を示す */
export function EquipotentialBondingDiagram({ note, title }: { note?: string; title?: string }) {
  const panel = (x: number, bonded: boolean) => {
    const col = bonded ? C.green : C.red;
    const items = [
      { label: '配管', ox: x + 14, oy: 40 },
      { label: 'ダクト', ox: x + 70, oy: 24 },
      { label: '鉄骨', ox: x + 70, oy: 70 },
    ];
    return (
      <G>
        <Rect x={x} y={14} width={118} height={100} fill={bonded ? '#F1F8F2' : '#FDF2F2'} stroke={col} strokeWidth={1.6} rx={7} />
        <SvgText x={x + 59} y={30} fontSize={10} fill={col} fontWeight="bold" textAnchor="middle">
          {bonded ? 'ボンディングあり' : 'ボンディングなし'}
        </SvgText>
        {items.map((it, i) => (
          <G key={i}>
            <Rect x={it.ox} y={it.oy} width={30} height={16} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.4} rx={3} />
            <SvgText x={it.ox + 15} y={it.oy + 11} fontSize={6.5} fill={C.dark} textAnchor="middle">{it.label}</SvgText>
          </G>
        ))}
        {bonded ? (
          <G>
            <Line x1={x + 29} y1={48} x2={x + 85} y2={32} stroke={col} strokeWidth={2} />
            <Line x1={x + 29} y1={48} x2={x + 85} y2={78} stroke={col} strokeWidth={2} />
            <SvgText x={x + 59} y={100} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">全て同電位（0V差）</SvgText>
          </G>
        ) : (
          <G>
            <SvgText x={x + 29} y={64} fontSize={7} fill={col}>V1</SvgText>
            <SvgText x={x + 85} y={28} fontSize={7} fill={col}>V2</SvgText>
            <Path d="M 0 0" />
            <SvgText x={x + 59} y={100} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">電位差→火花放電の危険</SvgText>
          </G>
        )}
      </G>
    );
  };
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        {panel(6, false)}
        {panel(156, true)}
        <SvgText x={150} y={152} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '⚠ 目的は電位差を小さくすること。あえて差を大きくするのは本末転倒'}
        </SvgText>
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
