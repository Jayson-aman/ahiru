import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Ellipse, Text as SvgText, G, Path } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級建築施工管理技士「躯体・仕上施工」専用のSVG図解プリミティブ。
 * 既存の汎用コンポーネント（GasSvg / ZukaiSvg / Nikkyu1SekouSvg / ConcreteSekouSvg 等）
 * で表現しづらい、本科目に特有の断面図・機構図をここに追加する。
 */

function Wrap({ children, ratio = 1.8, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/** 鉄筋ガス圧接継手の断面：ふくらみの直径（1.4d以上）と軸心の偏心（d/5以下）の合否基準を示す */
export function GasPressureJointDiagram({
  bulgeRatio = '1.4d以上',
  offsetRatio = 'd/5以下',
  note,
  title,
}: { bulgeRatio?: string; offsetRatio?: string; note?: string; title?: string }) {
  const y = 90, barH = 16, xL = 30, xR = 270, jointX = 150;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* 鉄筋本体（左右） */}
        <Rect x={xL} y={y - barH / 2} width={jointX - 24 - xL} height={barH} fill={C.gray} stroke={C.dark} strokeWidth={1.3} />
        <Rect x={jointX + 24} y={y - barH / 2} width={xR - (jointX + 24)} height={barH} fill={C.gray} stroke={C.dark} strokeWidth={1.3} />
        <SvgText x={xL + 6} y={y - barH / 2 - 6} fontSize={8} fill={C.gray}>鉄筋径 d</SvgText>
        {/* ふくらみ（圧接部） */}
        <Ellipse cx={jointX} cy={y} rx={30} ry={barH * 0.98} fill="#FFE0B2" stroke={C.orange} strokeWidth={2} />
        <SvgText x={jointX} y={y + 4} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">ふくらみ</SvgText>
        {/* ふくらみ直径 */}
        <Line x1={jointX} y1={y - barH * 0.98} x2={jointX} y2={y - 46} stroke={C.red} strokeWidth={1} strokeDasharray="2 2" />
        <Line x1={jointX} y1={y + barH * 0.98} x2={jointX} y2={y - 46} stroke={C.red} strokeWidth={0} />
        <Arrow x1={jointX} y1={y - 46} x2={jointX} y2={y - barH * 0.98} color={C.red} w={1.6} />
        <Arrow x1={jointX} y1={y + 46} x2={jointX} y2={y + barH * 0.98} color={C.red} w={1.6} />
        <Line x1={jointX} y1={y - 46} x2={jointX} y2={y + 46} stroke="none" />
        <SvgText x={jointX + 10} y={y - 50} fontSize={9} fill={C.red} fontWeight="bold">ふくらみの直径</SvgText>
        <SvgText x={jointX + 10} y={y - 38} fontSize={10} fill={C.red} fontWeight="bold">{bulgeRatio}</SvgText>
        {/* 軸心の偏心 */}
        <Line x1={xL} y1={y} x2={xR} y2={y} stroke={C.blue} strokeWidth={1} strokeDasharray="3 2" />
        <Line x1={jointX} y1={y} x2={jointX} y2={y + 30} stroke={C.green} strokeWidth={1.4} strokeDasharray="2 2" />
        <Arrow x1={jointX - 2} y1={y + 30} x2={jointX + 18} y2={y + 30} color={C.green} w={1.6} />
        <SvgText x={jointX + 22} y={y + 34} fontSize={8.5} fill={C.green} fontWeight="bold">軸心の偏心 {offsetRatio}</SvgText>
        <SvgText x={150} y={24} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">ガス圧接継手の外観検査（合否判定の2要素）</SvgText>
        {note ? (
          <SvgText x={150} y={188} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/**
 * 層間変位への追従機構（ロッキング／スライド）：ALCパネル・PCaカーテンウォール・
 * カーテンウォールファスナー等、下地躯体の変位をパネル自体の回転・滑りで吸収する様子を示す。
 */
export function DriftAccommodationDiagram({
  variant = 'rocking',
  panelLabel = 'パネル',
  note,
  title,
}: { variant?: 'rocking' | 'sliding'; panelLabel?: string; note?: string; title?: string }) {
  const lowerY = 150, upperY = 40, panelW = 60, cx = 150;
  const dx = variant === 'rocking' ? 26 : 0;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* 下階スラブ（固定） */}
        <Rect x={30} y={lowerY} width={240} height={12} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={20} y={lowerY + 10} fontSize={8} fill={C.gray} textAnchor="end">下階</SvgText>
        {/* 上階スラブ：変形前（点線）と変形後（実線・水平移動） */}
        <Rect x={30} y={upperY - 12} width={240} height={12} fill="#ECEFF1" stroke={C.light} strokeWidth={1.2} strokeDasharray="3 2" />
        <Rect x={30 + dx} y={upperY - 12} width={240} height={12} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={20} y={upperY - 2} fontSize={8} fill={C.gray} textAnchor="end">上階</SvgText>
        <Arrow x1={cx} y1={upperY - 20} x2={cx + dx} y2={upperY - 20} color={C.red} w={1.6} />
        <SvgText x={cx + dx / 2} y={upperY - 26} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">層間変位 δ</SvgText>

        {variant === 'rocking' ? (
          <>
            {/* パネル：下端固定ピン、上端は変位に追従して傾く（点線＝変形前） */}
            <Line x1={cx - panelW / 2} y1={lowerY} x2={cx - panelW / 2} y2={upperY} stroke={C.light} strokeWidth={10} strokeDasharray="1 0" opacity={0.35} />
            <Line x1={cx - panelW / 2} y1={lowerY} x2={cx - panelW / 2 + dx} y2={upperY} stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
            <Circle cx={cx - panelW / 2} cy={lowerY} r={5} fill={C.dark} />
            <SvgText x={cx - panelW / 2 - 8} y={lowerY + 20} fontSize={7.5} fill={C.dark} textAnchor="middle">回転支点</SvgText>
            <SvgText x={cx - panelW / 2 + dx + 10} y={upperY + 2} fontSize={7.5} fill={C.blue}>上部は回転しながら追従</SvgText>
            <SvgText x={150} y={178} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">ロッキング方式：{panelLabel}全体が下端を支点に回転し追従</SvgText>
          </>
        ) : (
          <>
            {/* パネル：上端固定、下端のファスナーが長孔内を水平にスライド */}
            <Line x1={cx - panelW / 2} y1={lowerY} x2={cx - panelW / 2} y2={upperY} stroke={C.blue} strokeWidth={10} strokeLinecap="round" />
            <Rect x={cx - panelW / 2 - 20} y={upperY - 6} width={40} height={12} fill="none" stroke={C.dark} strokeWidth={1.6} rx={6} />
            <Circle cx={cx - panelW / 2} cy={upperY} r={5} fill={C.dark} />
            <Arrow x1={cx - panelW / 2 - 14} y1={upperY} x2={cx - panelW / 2 + 14} y2={upperY} color={C.orange} w={1.3} />
            <SvgText x={cx - panelW / 2} y={upperY - 14} fontSize={7.5} fill={C.orange} textAnchor="middle">長孔(スライド)</SvgText>
            <SvgText x={150} y={178} fontSize={9.5} fill={C.blue} textAnchor="middle" fontWeight="bold">スライド方式：ファスナーが長孔内を滑って変位を吸収</SvgText>
          </>
        )}
        {note ? (
          <SvgText x={150} y={194} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/** 場所打ちコンクリート杭の孔壁保護方式：ケーシング／安定液／孔内水位（水頭差）の違いを断面で示す */
export function BoredPileProtectionDiagram({
  mode,
  note,
  title,
}: { mode: 'casing' | 'slurry' | 'headwater'; note?: string; title?: string }) {
  const groundY = 30, bottomY = 170, xL = 110, xR = 190, surfaceW = 40;
  const gwY = mode === 'headwater' ? 70 : 60;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        {/* 地盤 */}
        <Rect x={20} y={groundY} width={260} height={bottomY - groundY} fill="#EFEBE9" />
        <Line x1={20} y1={groundY} x2={280} y2={groundY} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={26} y={groundY - 6} fontSize={8} fill={C.gray}>地表</SvgText>
        {/* 地下水位（点線） */}
        <Line x1={20} y1={gwY + (mode === 'headwater' ? 30 : 0)} x2={280} y2={gwY + (mode === 'headwater' ? 30 : 0)} stroke={C.blue} strokeWidth={1.1} strokeDasharray="4 3" />
        <SvgText x={282} y={gwY + (mode === 'headwater' ? 34 : 4)} fontSize={7.5} fill={C.blue}>地下水位</SvgText>
        {/* 孔 */}
        <Rect x={xL} y={groundY} width={xR - xL} height={bottomY - groundY} fill="#FFFFFF" stroke={C.dark} strokeWidth={1} strokeDasharray="1 0" />

        {mode === 'casing' && (
          <>
            <Rect x={xL - 7} y={groundY} width={7} height={bottomY - groundY} fill={C.dark} />
            <Rect x={xR} y={groundY} width={7} height={bottomY - groundY} fill={C.dark} />
            <SvgText x={150} y={groundY - 12} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">オールケーシング工法</SvgText>
            <SvgText x={150} y={100} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">ケーシングチューブ（全長）で孔壁を保護</SvgText>
            <SvgText x={150} y={116} fontSize={7.5} fill={C.gray} textAnchor="middle">ハンマーグラブで土砂を掘削・排出</SvgText>
          </>
        )}
        {mode === 'slurry' && (
          <>
            <Rect x={xL - 7} y={groundY} width={7} height={40} fill={C.dark} />
            <Rect x={xR} y={groundY} width={7} height={40} fill={C.dark} />
            <SvgText x={150} y={groundY + 18} fontSize={7} fill={C.gray} textAnchor="middle">表層ケーシング</SvgText>
            <Rect x={xL} y={groundY + 40} width={xR - xL} height={bottomY - groundY - 40} fill="#D7CCC8" opacity={0.6} />
            {[0, 1, 2, 3].map(i => (
              <Arrow key={i} x1={xL - 2} y1={groundY + 60 + i * 26} x2={xL - 16} y2={groundY + 60 + i * 26} color={C.red} w={1.3} />
            ))}
            <SvgText x={150} y={groundY - 12} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">アースドリル工法</SvgText>
            <SvgText x={150} y={140} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">安定液（泥水）の水頭圧・造壁作用で孔壁を保護</SvgText>
          </>
        )}
        {mode === 'headwater' && (
          <>
            <Rect x={xL - 7} y={groundY} width={7} height={40} fill={C.dark} />
            <Rect x={xR} y={groundY} width={7} height={40} fill={C.dark} />
            <SvgText x={150} y={groundY + 18} fontSize={7} fill={C.gray} textAnchor="middle">表層ケーシング</SvgText>
            <Rect x={xL + 3} y={gwY} width={xR - xL - 6} height={bottomY - gwY - 6} fill="#90CAF9" opacity={0.55} />
            <Line x1={xL + 3} y1={gwY} x2={xR - 3} y2={gwY} stroke={C.blue} strokeWidth={1.4} />
            <SvgText x={(xL + xR) / 2} y={gwY - 6} fontSize={7.5} fill={C.blue} textAnchor="middle">孔内水位</SvgText>
            <Arrow x1={xL - 4} y1={gwY + 10} x2={xL - 4} y2={gwY + 40} color={C.red} w={1.6} />
            <SvgText x={xL - 8} y={gwY + 26} fontSize={7.5} fill={C.red} textAnchor="end">2m以上高く</SvgText>
            <SvgText x={150} y={groundY - 12} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">リバースサーキュレーション工法</SvgText>
            <SvgText x={150} y={160} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">孔内水位を地下水位より高く保ち水頭差で孔壁を保護</SvgText>
          </>
        )}
        {note ? (
          <SvgText x={150} y={192} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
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
