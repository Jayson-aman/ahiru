import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Text as SvgText, Rect, G } from 'react-native-svg';
import { C } from './Nikkyu1KeikakuSvg';

/**
 * 建築設備士「建築一般知識」専用のSVG図解部品。
 *
 * 梁・トラス・座屈・断面・偏心率・基礎形式・RC配筋などの構造特有の図は
 * 既存の汎用プリミティブ（KozoSvg / Ikkyu1KozoSvg / Nikkyu1KozoSvg /
 * Nikkyu1SekouSvg / Nikkyu1KeikakuSvg / GasSvg / ZukaiSvg）をそのまま再利用する。
 *
 * ここで新規に追加するのは、既存のSpecTable（GasSvg、2列）では表現できない
 * 「3列の仕様比較表」（例：支持条件｜座屈長さ｜座屈荷重、のような3項目の対応表）
 * のみ。建築一般知識の設問解説には3列構成の表が非常に多いため、汎用的な
 * パラメータ付きコンポーネントとして用意する。
 */

const box = { width: '100%' as const, height: '100%' as const };

function Wrap({ children, ratio, title, note }:
  { children: React.ReactNode; ratio: number; title?: string; note?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>
        {children}
      </View>
      {note ? <Text style={s.note}>{note}</Text> : null}
    </View>
  );
}

/** 日本語の文章を maxChars 文字ごとに改行用の配列へ分割する（簡易ワードラップ） */
function wrapCell(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text];
  const lines: string[] = [];
  let i = 0;
  while (i < text.length) {
    lines.push(text.slice(i, i + maxChars));
    i += maxChars;
  }
  return lines.slice(0, 3); // 3行まで（それ以上は最後の行に収める）
}

/**
 * 3列の仕様比較表（例：支持条件｜座屈長さ係数K｜座屈長さlk）。
 * GasSvg の SpecTable（2列）を3列に拡張したもの。head は必ず3要素のタプル。
 */
export function SpecTable3({
  head,
  rows,
  note,
  title,
}: {
  head: [string, string, string];
  rows: { a: string; b: string; c: string; color?: string }[];
  note?: string;
  title?: string;
}) {
  const pal = [C.blue, C.green, C.orange, C.red, C.purple, C.gray];
  const xA = 12, wA = 80;
  const xB = xA + wA + 4, wB = 98;
  const xC = xB + wB + 4, wC = 288 - xC;
  const charsA = 8, charsB = 11, charsC = 10;

  const laidRows = rows.map((r, i) => {
    const la = wrapCell(r.a, charsA);
    const lb = wrapCell(r.b, charsB);
    const lc = wrapCell(r.c, charsC);
    const lines = Math.max(la.length, lb.length, lc.length, 1);
    const h = 8 + lines * 11;
    return { r, la, lb, lc, lines, h, color: r.color ?? pal[i % pal.length] };
  });

  const top = 24;
  const bodyH = laidRows.reduce((acc, row) => acc + row.h, 0);
  const H = top + bodyH + (note ? 24 : 8);

  let y = top;
  const rowEls = laidRows.map((row, i) => {
    const ry = y;
    y += row.h;
    return (
      <G key={i}>
        <Rect x={xA} y={ry} width={xC + wC - xA} height={row.h - 2} fill={i % 2 ? '#F7FAFD' : '#FFFFFF'} rx={3} />
        <Rect x={xA} y={ry} width={4} height={row.h - 2} fill={row.color} rx={2} />
        {row.la.map((ln, li) => (
          <SvgText key={li} x={xA + 10} y={ry + 13 + li * 11} fontSize={9} fill={row.color} fontWeight="bold">
            {ln}
          </SvgText>
        ))}
        {row.lb.map((ln, li) => (
          <SvgText key={li} x={xB + 5} y={ry + 13 + li * 11} fontSize={8.3} fill={C.dark}>
            {ln}
          </SvgText>
        ))}
        {row.lc.map((ln, li) => (
          <SvgText key={li} x={xC + 5} y={ry + 13 + li * 11} fontSize={8.3} fill={C.dark}>
            {ln}
          </SvgText>
        ))}
      </G>
    );
  });

  return (
    <Wrap ratio={300 / H} title={title} note={note}>
      <Svg viewBox={`0 0 300 ${H}`} {...box}>
        <SvgText x={xA + wA / 2} y={14} fontSize={9} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[0]}</SvgText>
        <SvgText x={xB + wB / 2} y={14} fontSize={9} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[1]}</SvgText>
        <SvgText x={xC + wC / 2} y={14} fontSize={9} fill={C.gray} textAnchor="middle" fontWeight="bold">{head[2]}</SvgText>
        <Line x1={xA} y1={19} x2={xC + wC} y2={19} stroke={C.dark} strokeWidth={1.3} />
        {rowEls}
      </Svg>
    </Wrap>
  );
}

const s = StyleSheet.create({
  wrap: {
    backgroundColor: '#FFFFFF', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 8,
    marginVertical: 8, borderWidth: 1, borderColor: '#E3EAF2',
  },
  title: { fontSize: 12.5, fontWeight: '800', color: '#1E5FBE', marginBottom: 6, marginLeft: 4 },
  note: { fontSize: 11, color: '#555', marginTop: 8, marginHorizontal: 4, lineHeight: 17, fontWeight: '500' },
});
