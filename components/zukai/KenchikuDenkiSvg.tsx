import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';

/**
 * 建築設備士「電気設備」科目のSVG図解部品。
 * 既存の図解プリミティブ(ZukaiSvg/GasSvg/Denki2HokiSvg)で表現しにくい、
 * 電気設備特有の図解パターン(単線結線図・系統図・断面図・配置概念図)と、
 * 問題文の【図解】テキストブロック(項目表・要点リスト)を汎用的に描画する
 * コンポーネントをまとめる。
 */

export const C = {
  blue: '#1E5FBE', red: '#D32F2F', green: '#2E7D32', orange: '#E65100',
  purple: '#6A1B9A', gray: '#607D8B', dark: '#1A2A44', light: '#B0BEC5',
};

function Wrap({ children, ratio = 1.8, title }:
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

/** 矢印付き直線 */
function Arrow({ x1, y1, x2, y2, color = C.red, w = 2 }:
  { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const L = 8;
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

/** CJK文字列を一定文字数で折り返す(SVGはテキスト自動折返しができないため) */
function wrapCJK(text: string, maxChars: number): string[] {
  if (!text) return [''];
  const lines: string[] = [];
  let cur = '';
  for (const ch of text) {
    cur += ch;
    if (cur.length >= maxChars) { lines.push(cur); cur = ''; }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}

/* ============================================================
 * 汎用プリミティブ: 問題文の【図解】テキストを表に起こす
 * ============================================================ */

/**
 * 2〜3列の項目表(問題文中の「項目｜A｜B」形式の図解をそのまま表組みにする)。
 * head: 列見出し(2または3個)。rows: 各行のセル配列(headと同じ列数)。
 * arrow: 「⇒」で始まる結論。warn: 「⚠」で始まる注意点。
 */
export function MultiColTable({
  title, head, rows, arrow, warn,
}: { title?: string; head: string[]; rows: string[][]; arrow?: string; warn?: string }) {
  const ncols = Math.max(1, head.length);
  const colW = 276 / ncols;
  const cellMax = ncols >= 3 ? 10 : 14;
  const lineH = 10.5;
  const rowPad = 8;
  const headH = 20;
  const topY = 14;

  const rowsWrapped = rows.map(r => r.map(cell => wrapCJK(cell, cellMax)));
  const rowHeights = rowsWrapped.map(cells => Math.max(1, ...cells.map(l => l.length)) * lineH + rowPad);
  const tableH = rowHeights.reduce((a, b) => a + b, 0);

  const arrowLines = arrow ? wrapCJK(arrow, 24) : [];
  const warnLines = warn ? wrapCJK(warn, 24) : [];
  const footH = (arrowLines.length ? arrowLines.length * 13 + 8 : 0) + (warnLines.length ? warnLines.length * 12 + 8 : 0) + 6;

  const H = topY + headH + tableH + footH;
  const pal = [C.blue, C.green, C.orange, C.purple, C.red];

  let yCursor = topY + headH;
  const footStartY = topY + headH + tableH;

  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Rect x={12} y={topY} width={276} height={headH} fill={C.dark} rx={4} />
        {head.map((h, i) => (
          <SvgText key={i} x={12 + i * colW + colW / 2} y={topY + headH / 2 + 3.5} fontSize={9} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{h}</SvgText>
        ))}
        {rowsWrapped.map((cells, ri) => {
          const y = yCursor;
          const rh = rowHeights[ri];
          yCursor += rh;
          const col = pal[ri % pal.length];
          return (
            <G key={ri}>
              <Rect x={12} y={y} width={276} height={rh - 2} fill={ri % 2 ? '#F7FAFD' : '#FFFFFF'} stroke={C.light} strokeWidth={0.6} rx={3} />
              <Rect x={12} y={y} width={3} height={rh - 2} fill={col} />
              {cells.map((lines, ci) => (
                <G key={ci}>
                  {lines.map((ln, li) => (
                    <SvgText
                      key={li}
                      x={12 + ci * colW + (ci === 0 ? 9 : 6)}
                      y={y + 12 + li * lineH}
                      fontSize={ci === 0 ? 8.5 : 8}
                      fill={ci === 0 ? col : C.dark}
                      fontWeight={ci === 0 ? 'bold' : 'normal'}
                    >{ln}</SvgText>
                  ))}
                </G>
              ))}
              {Array.from({ length: ncols - 1 }).map((_, vi) => (
                <Line key={vi} x1={12 + (vi + 1) * colW} y1={y} x2={12 + (vi + 1) * colW} y2={y + rh - 2} stroke={C.light} strokeWidth={0.5} />
              ))}
            </G>
          );
        })}
        {arrowLines.map((ln, i) => (
          <SvgText key={`a${i}`} x={150} y={footStartY + 14 + i * 13} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">{i === 0 ? `⇒ ${ln}` : ln}</SvgText>
        ))}
        {warnLines.map((ln, i) => (
          <SvgText
            key={`w${i}`}
            x={150}
            y={footStartY + (arrowLines.length ? arrowLines.length * 13 + 12 : 10) + i * 12}
            fontSize={9}
            fill={C.orange}
            fontWeight="bold"
            textAnchor="middle"
          >{i === 0 ? `⚠ ${ln}` : ln}</SvgText>
        ))}
      </Svg>
    </Wrap>
  );
}

/** 要点リスト(問題文中の「ラベル：説明★」形式の箇条書きをカード化する) */
export function KeyPoints({ title, points }: { title?: string; points: string[] }) {
  const lineH = 11.5;
  const maxChars = 24;
  const wrapped = points.map(p => wrapCJK(p, maxChars));
  const itemHeights = wrapped.map(lines => lines.length * lineH + 8);
  const H = 16 + itemHeights.reduce((a, b) => a + b, 0) + 4;
  const pal = [C.blue, C.green, C.orange, C.purple];
  let y = 14;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {wrapped.map((lines, i) => {
          const ih = itemHeights[i];
          const top = y;
          y += ih;
          const col = pal[i % pal.length];
          return (
            <G key={i}>
              <Circle cx={18} cy={top + 6} r={3.6} fill={col} />
              {lines.map((ln, li) => (
                <SvgText
                  key={li}
                  x={28}
                  y={top + 10 + li * lineH}
                  fontSize={9}
                  fill={li === 0 ? col : C.dark}
                  fontWeight={li === 0 ? 'bold' : 'normal'}
                >{ln}</SvgText>
              ))}
            </G>
          );
        })}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 個別の図解(hasDiagram:trueの8問・diagramDescriptionを反映)
 * ============================================================ */

/** dk-004: 高圧受電系統図(ZCT・ZPD・DGRの接続関係と地絡電流経路) */
export function GroundFaultRelayDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.45} title={title}>
      <Svg viewBox="0 0 300 220" width="100%" height="100%">
        <SvgText x={150} y={12} fontSize={9} fill={C.gray} textAnchor="middle">高圧系統（電力会社）</SvgText>
        <Line x1={150} y1={16} x2={150} y2={40} stroke={C.dark} strokeWidth={2.2} />
        <Rect x={120} y={40} width={60} height={24} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={150} y={56} fontSize={9.5} fill={C.dark} fontWeight="bold" textAnchor="middle">遮断器CB</SvgText>
        <Line x1={150} y1={64} x2={150} y2={88} stroke={C.dark} strokeWidth={2.2} />
        <Circle cx={150} cy={96} r={13} fill="none" stroke={C.blue} strokeWidth={3} />
        <SvgText x={166} y={100} fontSize={9} fill={C.blue} fontWeight="bold">ZCT</SvgText>
        <Line x1={150} y1={109} x2={150} y2={134} stroke={C.dark} strokeWidth={2.2} />
        <Rect x={95} y={134} width={110} height={26} fill="#E3F2FD" stroke={C.dark} strokeWidth={1.6} rx={4} />
        <SvgText x={150} y={151} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">需要家構内（負荷）</SvgText>
        <Circle cx={150} cy={172} r={4} fill={C.red} />
        <SvgText x={158} y={175} fontSize={8} fill={C.red} fontWeight="bold">地絡点(自構内)</SvgText>
        <Arrow x1={150} y1={172} x2={150} y2={161} color={C.red} w={1.8} />

        <Rect x={212} y={84} width={56} height={22} fill="#FFFFFF" stroke={C.purple} strokeWidth={2} rx={4} />
        <SvgText x={240} y={99} fontSize={8.5} fill={C.purple} fontWeight="bold" textAnchor="middle">ZPD</SvgText>
        <Line x1={163} y1={96} x2={212} y2={96} stroke={C.purple} strokeWidth={1.4} strokeDasharray="3 2" />

        <Rect x={200} y={126} width={78} height={28} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={5} />
        <SvgText x={239} y={144} fontSize={10} fill={C.orange} fontWeight="bold" textAnchor="middle">DGR</SvgText>
        <Line x1={163} y1={100} x2={190} y2={100} stroke={C.blue} strokeWidth={1.4} strokeDasharray="3 2" />
        <Line x1={190} y1={100} x2={190} y2={126} stroke={C.blue} strokeWidth={1.4} strokeDasharray="3 2" />
        <Line x1={240} y1={106} x2={240} y2={126} stroke={C.purple} strokeWidth={1.4} strokeDasharray="3 2" />

        <Arrow x1={200} y1={134} x2={180} y2={54} color={C.red} w={1.6} />
        <SvgText x={183} y={96} fontSize={7.5} fill={C.red}>トリップ指令</SvgText>

        <SvgText x={150} y={196} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ ZCT(零相電流)とZPD(零相電圧)で地絡方向を判定</SvgText>
        <SvgText x={150} y={210} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ ZCTのみでは方向判別不可。零相電圧の検出が必須</SvgText>
      </Svg>
    </Wrap>
  );
}

/** dk-007: 単相2線式回路図(電源・往復電線r・x・負荷cosθ・電流I) */
export function VoltageDropCircuit({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Circle cx={30} cy={75} r={18} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
        <SvgText x={30} y={79} fontSize={11} fill={C.dark} fontWeight="bold" textAnchor="middle">V</SvgText>

        <Line x1={30} y1={57} x2={30} y2={40} stroke={C.dark} strokeWidth={2} />
        <Line x1={30} y1={40} x2={230} y2={40} stroke={C.blue} strokeWidth={3} />
        <SvgText x={130} y={32} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">往路：r, x（1本分）</SvgText>
        <Arrow x1={80} y1={40} x2={125} y2={40} color={C.red} w={2.2} />
        <SvgText x={102} y={54} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">I</SvgText>

        <Rect x={230} y={30} width={56} height={90} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={6} />
        <SvgText x={258} y={72} fontSize={10} fill={C.orange} fontWeight="bold" textAnchor="middle">負荷</SvgText>
        <SvgText x={258} y={86} fontSize={9} fill={C.orange} textAnchor="middle">cosθ</SvgText>

        <Line x1={30} y1={93} x2={30} y2={110} stroke={C.dark} strokeWidth={2} />
        <Line x1={30} y1={110} x2={230} y2={110} stroke={C.blue} strokeWidth={3} />
        <SvgText x={130} y={124} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">復路：r, x（1本分）</SvgText>

        <SvgText x={150} y={142} fontSize={10} fill={C.green} fontWeight="bold" textAnchor="middle">e＝2I(r cosθ＋x sinθ)　往復2本分を加算</SvgText>
      </Svg>
    </Wrap>
  );
}

/** dk-024: UPS系統図(商用電源→整流器→蓄電池→インバータ→負荷／常時商用方式の切替) */
export function UPSDiagram({ title }: { title?: string }) {
  const boxes: { x: number; label: string; color: string }[] = [
    { x: 8, label: '商用電源', color: C.blue },
    { x: 90, label: '整流器', color: C.green },
    { x: 172, label: 'インバータ', color: C.orange },
    { x: 254, label: '負荷', color: C.red },
  ];
  const boxW = 60, boxY = 34, boxH = 34;
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 175" width="100%" height="100%">
        <SvgText x={150} y={16} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">常時インバータ給電方式（無瞬断）</SvgText>
        {boxes.map((b, i) => (
          <G key={i}>
            <Rect x={b.x} y={boxY} width={boxW} height={boxH} fill="#FFFFFF" stroke={b.color} strokeWidth={2} rx={6} />
            <SvgText x={b.x + boxW / 2} y={boxY + boxH / 2 + 4} fontSize={9} fill={b.color} fontWeight="bold" textAnchor="middle">{b.label}</SvgText>
            {i < boxes.length - 1 && (
              <Arrow x1={b.x + boxW} y1={boxY + boxH / 2} x2={boxes[i + 1].x} y2={boxY + boxH / 2} color={C.dark} w={1.8} />
            )}
          </G>
        ))}
        <Rect x={90} y={100} width={60} height={30} fill="#F3E5F5" stroke={C.purple} strokeWidth={2} rx={6} />
        <SvgText x={120} y={119} fontSize={9} fill={C.purple} fontWeight="bold" textAnchor="middle">蓄電池</SvgText>
        <Arrow x1={120} y1={100} x2={120} y2={68} color={C.purple} w={1.6} />
        <Arrow x1={150} y1={115} x2={172} y2={68} color={C.purple} w={1.6} />

        <Line x1={38} y1={68} x2={38} y2={150} stroke={C.gray} strokeWidth={1.5} strokeDasharray="4 3" />
        <Line x1={38} y1={150} x2={284} y2={150} stroke={C.gray} strokeWidth={1.5} strokeDasharray="4 3" />
        <Line x1={284} y1={150} x2={284} y2={68} stroke={C.gray} strokeWidth={1.5} strokeDasharray="4 3" />
        <Polygon points="274,158 284,150 274,142" fill="none" stroke={C.gray} strokeWidth={1.5} />
        <SvgText x={150} y={163} fontSize={8.5} fill={C.gray} fontWeight="bold" textAnchor="middle">常時商用給電方式：切替スイッチ経由（数ms〜十数msの切替時間）</SvgText>
      </Svg>
    </Wrap>
  );
}

/** dk-042: 回転球体法による受雷部配置の概念図 */
export function RollingSphereDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 300 190" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">回転球体法：球体が接触する箇所に受雷部を配置</SvgText>
        <Line x1={10} y1={160} x2={290} y2={160} stroke={C.dark} strokeWidth={2} />
        <Rect x={60} y={100} width={120} height={60} fill="#E3F2FD" stroke={C.dark} strokeWidth={1.6} />
        <Rect x={150} y={60} width={30} height={40} fill="#E3F2FD" stroke={C.dark} strokeWidth={1.6} />
        <Polygon points="165,60 161,46 169,46" fill={C.red} />
        <Polygon points="60,100 56,86 64,86" fill={C.red} />
        <SvgText x={62} y={82} fontSize={8} fill={C.red} fontWeight="bold">受雷部</SvgText>

        <Circle cx={165} cy={100} r={54} fill="none" stroke={C.blue} strokeWidth={2.2} strokeDasharray="5 3" />
        <Line x1={165} y1={100} x2={165} y2={46} stroke={C.blue} strokeWidth={1.4} strokeDasharray="3 2" />
        <SvgText x={172} y={74} fontSize={9} fill={C.blue} fontWeight="bold">半径R</SvgText>

        <SvgText x={150} y={178} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ Rは保護レベル(LPL)に応じて20〜60m。等級が高いほど小さい</SvgText>
      </Svg>
    </Wrap>
  );
}

/** dk-044: 接地極の埋設断面図(銅板接地極・合成樹脂管保護範囲・地下水位) */
export function GroundElectrodeSection({ title }: { title?: string }) {
  const surfaceY = 50;
  return (
    <Wrap ratio={1.35} title={title}>
      <Svg viewBox="0 0 300 220" width="100%" height="100%">
        <Rect x={170} y={12} width={100} height={28} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={5} />
        <SvgText x={220} y={30} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">電気設備（分電盤等）</SvgText>

        <Line x1={10} y1={surfaceY} x2={290} y2={surfaceY} stroke={C.dark} strokeWidth={2} />
        <SvgText x={14} y={surfaceY - 6} fontSize={8} fill={C.gray}>地表面 GL</SvgText>
        <Rect x={10} y={surfaceY} width={280} height={150} fill="#EFEBE3" />

        <Line x1={220} y1={40} x2={220} y2={168} stroke={C.gray} strokeWidth={2.4} />
        <Rect x={212} y={surfaceY - 8} width={16} height={28} fill="none" stroke={C.purple} strokeWidth={1.6} strokeDasharray="3 2" />
        <SvgText x={232} y={surfaceY + 8} fontSize={7.5} fill={C.purple} fontWeight="bold">合成樹脂管で保護</SvgText>
        <SvgText x={232} y={surfaceY + 18} fontSize={7} fill={C.purple}>(GL-15cm〜GL+2m)</SvgText>

        <Rect x={190} y={163} width={60} height={10} fill={C.orange} stroke={C.dark} strokeWidth={1.2} />
        <SvgText x={220} y={186} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">銅板接地極(0.35㎡以上)</SvgText>
        <Line x1={260} y1={surfaceY} x2={260} y2={168} stroke={C.dark} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={262} y={120} fontSize={7.5} fill={C.dark}>深さ0.75m以上</SvgText>

        <Line x1={10} y1={140} x2={290} y2={140} stroke={C.blue} strokeWidth={1.4} strokeDasharray="6 3" />
        <SvgText x={14} y={136} fontSize={7.5} fill={C.blue} fontWeight="bold">地下水位（湿潤で接地抵抗が下がる）</SvgText>

        <SvgText x={150} y={206} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 硫酸銅等の薬品散布は土壌汚染のおそれがあり非推奨</SvgText>
      </Svg>
    </Wrap>
  );
}

/** dk-050: 自動火災報知設備の電源構成図(常用電源・非常電源・自動切替・24V供給) */
export function FireAlarmPowerDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Rect x={10} y={14} width={86} height={30} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} rx={5} />
        <SvgText x={53} y={33} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">常用電源(商用)</SvgText>
        <Rect x={10} y={64} width={86} height={30} fill="#F3E5F5" stroke={C.purple} strokeWidth={2} rx={5} />
        <SvgText x={53} y={83} fontSize={8.5} fill={C.purple} fontWeight="bold" textAnchor="middle">非常電源(蓄電池)</SvgText>

        <Rect x={126} y={40} width={56} height={34} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} rx={6} />
        <SvgText x={154} y={54} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">自動切替</SvgText>
        <SvgText x={154} y={66} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">スイッチ</SvgText>
        <Arrow x1={96} y1={29} x2={126} y2={50} color={C.blue} w={1.8} />
        <Arrow x1={96} y1={79} x2={126} y2={64} color={C.purple} w={1.8} />

        <Rect x={210} y={40} width={80} height={34} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={6} />
        <SvgText x={250} y={60} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">受信機</SvgText>
        <Arrow x1={182} y1={57} x2={210} y2={57} color={C.dark} w={2} />

        <Rect x={190} y={110} width={100} height={30} fill="#E8F5E9" stroke={C.green} strokeWidth={2} rx={6} />
        <SvgText x={240} y={129} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">感知器・発信機(DC24V)</SvgText>
        <Arrow x1={250} y1={74} x2={240} y2={110} color={C.green} w={1.8} />

        <SvgText x={150} y={158} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⇒ 停電時は手動操作なしで非常電源へ自動切替</SvgText>
      </Svg>
    </Wrap>
  );
}

/** dk-088: 空気管式差動式分布型感知器の系統図(天井の空気管・検出部・動作の流れ) */
export function AirTubeCeilingDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={10} y1={30} x2={290} y2={30} stroke={C.dark} strokeWidth={2} />
        <SvgText x={14} y={22} fontSize={8} fill={C.gray}>天井面（取付け面から0.3m以内）</SvgText>
        <Path d="M 30 40 Q 55 55 80 40 Q 105 55 130 40 Q 155 55 180 40 Q 205 55 230 40" stroke={C.blue} strokeWidth={3} fill="none" />
        <SvgText x={130} y={66} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">空気管（1区域20〜100m／壁から1.5m以内）</SvgText>

        <Rect x={232} y={28} width={56} height={40} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={6} />
        <Path d="M 242 48 Q 260 38 278 48" stroke={C.orange} strokeWidth={2} fill="none" />
        <SvgText x={260} y={62} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">検出部</SvgText>

        <SvgText x={150} y={92} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">熱→空気膨張→ダイヤフラム動作→接点ON→火災信号</SvgText>
        <SvgText x={150} y={112} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">⇒ 広い天井面を1つの感知区域として監視できる</SvgText>
        <SvgText x={150} y={128} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 煙ではなく熱（温度上昇率）で動作する熱感知器</SvgText>
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: { marginVertical: 8, backgroundColor: '#FAFBFC', borderRadius: 12, padding: 10 },
  title: { fontSize: 12, fontWeight: '700', color: C.dark, marginBottom: 6, textAlign: 'center' },
});
