import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle, Rect, Text as SvgText, G } from 'react-native-svg';
import { C } from './ZukaiSvg';

/**
 * 消防設備士甲種「消防関係法令（共通）」専用のSVG図解部品。
 * 既存の汎用コンポーネント（SpecTable/ComparePanel/ThreeWayCompare/FlowSteps等）では
 * 表現しにくい、消防用設備等の分類ツリー・無窓階の判定・避難階段の配置のような
 * 図形的な論点をここで描く。
 *
 * 標準カラーパレット：
 * blue #1E5FBE / red #D32F2F / green #2E7D32 / orange #E65100 /
 * purple #6A1B9A / gray #607D8B / dark #1A2A44 / light #B0BEC5
 */
const purple = '#6A1B9A';
const light = '#B0BEC5';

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

/** 消防用設備等の全体像（3大区分とその内訳） */
export function EquipmentTaxonomy({ title }: { title?: string }) {
  const W = 320, H = 300;
  const chip = (x: number, y: number, w: number, label: string, col: string) => (
    <G key={label}>
      <Rect x={x} y={y} width={w} height={18} fill="#FFFFFF" stroke={col} strokeWidth={1.3} rx={4} />
      <SvgText x={x + w / 2} y={y + 12.5} fontSize={8} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 頂点：消防用設備等 */}
        <Rect x={90} y={4} width={140} height={24} fill={C.dark} rx={5} />
        <SvgText x={160} y={20} fontSize={11} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">消防用設備等</SvgText>
        <Line x1={160} y1={28} x2={160} y2={40} stroke={C.gray} strokeWidth={1.4} />
        <Line x1={44} y1={40} x2={276} y2={40} stroke={C.gray} strokeWidth={1.4} />

        {/* 3大区分の見出し */}
        <Line x1={44} y1={40} x2={44} y2={50} stroke={C.gray} strokeWidth={1.4} />
        <Line x1={160} y1={40} x2={160} y2={50} stroke={C.gray} strokeWidth={1.4} />
        <Line x1={276} y1={40} x2={276} y2={50} stroke={C.gray} strokeWidth={1.4} />

        <Rect x={6} y={50} width={116} height={20} fill={C.blue} rx={4} />
        <SvgText x={64} y={64} fontSize={8.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">① 消防の用に供する設備</SvgText>
        <Rect x={132} y={50} width={56} height={20} fill={C.green} rx={4} />
        <SvgText x={160} y={64} fontSize={8.5} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">② 消防用水</SvgText>
        <Rect x={198} y={50} width={116} height={20} fill={C.orange} rx={4} />
        <SvgText x={256} y={64} fontSize={8.3} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">③ 消火活動上必要な施設</SvgText>

        {/* ①の内訳：消火・警報・避難 */}
        <Line x1={64} y1={70} x2={64} y2={80} stroke={C.blue} strokeWidth={1.2} />
        <SvgText x={10} y={90} fontSize={8} fill={C.blue} fontWeight="bold">消火設備</SvgText>
        {chip(6, 94, 60, '消火器・簡易消火用具', C.blue)}
        {chip(6, 115, 60, '屋内/屋外消火栓', C.blue)}
        {chip(6, 136, 60, 'スプリンクラー', C.blue)}
        {chip(6, 157, 60, '水噴霧/泡/不活性ガス/ハロゲン化物/粉末', C.blue)}
        {chip(6, 184, 60, '動力消防ポンプ設備', C.blue)}

        <SvgText x={72} y={90} fontSize={8} fill={C.blue} fontWeight="bold">警報設備</SvgText>
        {chip(68, 94, 58, '自動火災報知設備', C.blue)}
        {chip(68, 115, 58, 'ガス漏れ火災警報設備', C.blue)}
        {chip(68, 136, 58, '漏電火災警報器', C.blue)}
        {chip(68, 157, 58, '消防機関へ通報する火災報知設備', C.blue)}
        {chip(68, 184, 58, '非常警報器具/非常警報設備', C.blue)}

        <SvgText x={158} y={90} fontSize={8} fill={C.blue} fontWeight="bold">避難設備</SvgText>
        {chip(128, 94, 58, '避難器具', C.blue)}
        {chip(128, 115, 58, '誘導灯/誘導標識', C.blue)}

        {/* ②消防用水 */}
        <Line x1={160} y1={70} x2={160} y2={80} stroke={C.green} strokeWidth={1.2} />
        {chip(130, 84, 60, '防火水槽・これに代わる貯水池等', C.green)}

        {/* ③消火活動上必要な施設の内訳 */}
        <Line x1={256} y1={70} x2={256} y2={80} stroke={C.orange} strokeWidth={1.2} />
        {chip(198, 84, 116, '排煙設備', C.orange)}
        {chip(198, 105, 116, '連結散水設備', C.orange)}
        {chip(198, 126, 116, '連結送水管', C.orange)}
        {chip(198, 147, 116, '非常コンセント設備', C.orange)}
        {chip(198, 168, 116, '無線通信補助設備', C.orange)}
        <SvgText x={256} y={198} fontSize={7.5} fill={C.gray} textAnchor="middle">（主に消防隊が使用）</SvgText>

        <Line x1={10} y1={212} x2={310} y2={212} stroke="#E3EAF2" strokeWidth={1} />
        <SvgText x={160} y={226} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          「在館者が使う＝①消火/警報/避難」「消防隊が使う＝③消火活動上必要な施設」
        </SvgText>
        <SvgText x={160} y={240} fontSize={9} fill={purple} textAnchor="middle" fontWeight="bold">
          ⚠ 連結散水設備・連結送水管は「連結」がつくが消火設備ではない
        </SvgText>
        <SvgText x={160} y={253} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">
          ⚠ 屋外消火栓設備・動力消防ポンプ設備は①消火設備（③ではない）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 無窓階の判定（開口部の面積比・大きさ） */
export function WindowlessFloorDiagram({ title }: { title?: string }) {
  const W = 300, H = 220;
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 床のフレーム（建物の一階を模式化） */}
        <Rect x={20} y={20} width={260} height={120} fill="#FAFCFE" stroke={C.dark} strokeWidth={2} />
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">ある階の床面積＝S</SvgText>
        {/* 開口部（窓） */}
        {[50, 110, 170, 230].map((x, i) => (
          <Rect key={i} x={x} y={28} width={22} height={16} fill="#B3E5FC" stroke={C.blue} strokeWidth={1.4} />
        ))}
        <SvgText x={150} y={70} fontSize={9} fill={C.gray} textAnchor="middle">開口部（窓）の合計面積＝a</SvgText>
        {/* 不等式 */}
        <Rect x={46} y={86} width={208} height={26} fill="#FFFFFF" stroke={C.red} strokeWidth={1.6} rx={5} />
        <SvgText x={150} y={103} fontSize={12} fill={C.red} fontWeight="bold" textAnchor="middle">a ÷ S ≦ 1/30 → 無窓階</SvgText>
        <SvgText x={150} y={118} fontSize={8} fill={C.gray} textAnchor="middle">（1/30を超えれば無窓階ではない）</SvgText>

        {/* 有効な開口部の大きさ要件 */}
        <Circle cx={60} cy={168} r={18} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
        <Line x1={44} y1={168} x2={76} y2={168} stroke={C.green} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={60} y={196} fontSize={8} fill={C.green} textAnchor="middle" fontWeight="bold">直径50cm以上の円が内接</SvgText>

        <SvgText x={190} y={163} fontSize={8.5} fill={C.dark} textAnchor="middle">＋ 外部からの進入・内部からの</SvgText>
        <SvgText x={190} y={175} fontSize={8.5} fill={C.dark} textAnchor="middle">避難に支障がない構造</SvgText>
        <SvgText x={190} y={192} fontSize={9} fill={purple} textAnchor="middle" fontWeight="bold">＝「有効な開口部」</SvgText>

        <SvgText x={150} y={214} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 無窓階は地上階の概念（地階は別）。該当すると設備基準が厳しくなる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/** 特定一階段等防火対象物（避難階以外に特定用途＋屋内階段が1系統のみ） */
export function StairsEscapeDiagram({ title }: { title?: string }) {
  const W = 300, H = 220;
  const floorYs = [150, 118, 86, 54];
  return (
    <Wrap ratio={W / H} title={title}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {/* 建物の断面（4階建てイメージ、1階が避難階） */}
        {floorYs.map((y, i) => (
          <G key={i}>
            <Rect x={40} y={y} width={180} height={32} fill={i === 0 ? '#E8F5E9' : '#F5F8FC'} stroke={C.dark} strokeWidth={1.4} />
            <SvgText x={48} y={y + 20} fontSize={8.5} fill={C.dark} fontWeight="bold">
              {i === 0 ? '避難階（1階）' : `${i + 1}階`}
            </SvgText>
            {i > 0 && (
              <SvgText x={210} y={y + 20} fontSize={7.5} fill={C.red} textAnchor="end" fontWeight="bold">特定用途</SvgText>
            )}
          </G>
        ))}
        {/* 唯一の屋内階段 */}
        <Rect x={150} y={54} width={26} height={128} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <Line key={i} x1={150} y1={60 + i * 20} x2={176} y2={60 + i * 20} stroke={C.blue} strokeWidth={1} />
        ))}
        <SvgText x={163} y={48} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">屋内階段（1系統のみ）</SvgText>

        {/* もう1つの階段はない（×） */}
        <Rect x={226} y={120} width={26} height={62} fill="#FBE9E7" stroke={light} strokeWidth={1.6} strokeDasharray="4 3" />
        <SvgText x={239} y={154} fontSize={14} fill={C.red} fontWeight="bold" textAnchor="middle">×</SvgText>
        <SvgText x={239} y={112} fontSize={7.5} fill={C.gray} textAnchor="middle">別の階段は</SvgText>
        <SvgText x={239} y={196} fontSize={7.5} fill={C.gray} textAnchor="middle">存在しない</SvgText>

        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">
          避難階以外（地階又は3階以上）に特定用途あり
        </SvgText>
        <SvgText x={150} y={212} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 屋外階段や特別避難階段が別にあれば原則対象外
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
  note: { fontSize: 11, fontWeight: '700', color: '#E65100', marginTop: 6, textAlign: 'center' },
});
