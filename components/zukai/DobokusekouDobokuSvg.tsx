import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle, Path, Polygon, Text as SvgText, G } from 'react-native-svg';
import { C, Arrow } from './ZukaiSvg';

/**
 * 1級土木施工管理技士「土木一般」(subject: 'doboku', id prefix: ds-doboku) 専用の
 * SVG図解プリミティブ。既存の汎用コンポーネント（KikaisekouDobokuSvg / ConcreteSekouSvg /
 * ConcreteZairyoSvg / ConcreteHaigoSvg / ConcreteKakushuSvg / ConcreteShindanSvg /
 * ConcreteSeizoSvg / Nikkyu1SekouSvg / GasSvg / ZukaiSvg / KozoSvg）で表現しづらい、
 * 土質試験・地盤改良・地下水低下・掘削底面の破壊・土留め・場所打ち杭の施工方式など、
 * 土木一般に特有の図解パターンのみをここに追加する。
 */

const PAL = [C.blue, C.green, C.orange, C.red, '#6A1B9A', C.gray];

function Wrap({ children, ratio = 1.7, title }: { children: React.ReactNode; ratio?: number; title?: string }) {
  return (
    <View style={s.wrap}>
      {title ? <Text style={s.title}>📐 {title}</Text> : null}
      <View style={{ width: '100%', maxWidth: 420, alignSelf: 'center', aspectRatio: ratio }}>{children}</View>
    </View>
  );
}

/* ══════════════════════════════════════════
   1. サウンディング試験の模式図（標準貫入試験／スウェーデン式サウンディング試験）
   ══════════════════════════════════════════ */
export function PenetrationTestDiagram({
  variant,
  title,
  note,
}: {
  variant: 'spt' | 'sws';
  title?: string;
  note?: string;
}) {
  const groundY = 46;
  return (
    <Wrap ratio={300 / 206} title={title}>
      <Svg viewBox="0 0 300 206" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={150} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={252} y={groundY - 6} fontSize={7.5} fill={C.gray}>地表面</SvgText>
        {/* 孔（ボーリング） */}
        <Rect x={140} y={groundY} width={20} height={150} fill="#D7CCC8" opacity={0.6} />
        <Line x1={150} y1={10} x2={150} y2={groundY + 140} stroke={C.dark} strokeWidth={2.6} />

        {variant === 'spt' ? (
          <G>
            {/* ハンマー */}
            <Rect x={126} y={8} width={48} height={24} fill={C.orange} rx={3} />
            <SvgText x={150} y={24} fontSize={8} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">63.5±0.5kg</SvgText>
            <Arrow x1={150} y1={34} x2={150} y2={62} color={C.red} w={2} />
            <SvgText x={196} y={50} fontSize={8} fill={C.red} fontWeight="bold">75±1cm</SvgText>
            <SvgText x={196} y={62} fontSize={8} fill={C.red} fontWeight="bold">自由落下</SvgText>
            {/* サンプラー */}
            <Rect x={138} y={groundY + 130} width={24} height={18} fill={C.blue} />
            <SvgText x={204} y={groundY + 126} fontSize={8} fill={C.blue} fontWeight="bold">サンプラーを</SvgText>
            <SvgText x={204} y={groundY + 138} fontSize={8} fill={C.blue} fontWeight="bold">30cm貫入</SvgText>
            <SvgText x={150} y={196} fontSize={10} fill={C.dark} textAnchor="middle" fontWeight="bold">打撃回数＝N値（大＝地盤が締まっている）</SvgText>
          </G>
        ) : (
          <G>
            {[0, 1, 2, 3].map(i => (
              <Rect key={i} x={118} y={14 + i * 16} width={64} height={13} fill={C.gray} opacity={0.65} rx={2} />
            ))}
            <SvgText x={196} y={26} fontSize={8} fill={C.gray} fontWeight="bold">おもり（最大100kg）</SvgText>
            <Path d={`M 140 ${groundY + 140} L 160 ${groundY + 140} L 150 ${groundY + 156} Z`} fill={C.orange} stroke={C.dark} strokeWidth={1} />
            <SvgText x={204} y={groundY + 142} fontSize={8} fill={C.orange} fontWeight="bold">スクリューポイント</SvgText>
            <SvgText x={150} y={190} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">①静的荷重で貫入 → ②貫入停止後の半回転数Nswを測定</SvgText>
            <SvgText x={150} y={202} fontSize={8.5} fill={C.gray} textAnchor="middle">試料採取は行わない簡易な原位置試験</SvgText>
          </G>
        )}
        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   2. 荷重－沈下量曲線（平板載荷試験／杭の鉛直載荷試験）
   ══════════════════════════════════════════ */
export function LoadSettlementCurveDiagram({
  mode,
  title,
  note,
}: {
  mode: 'plate' | 'pile';
  title?: string;
  note?: string;
}) {
  return (
    <Wrap ratio={1.68} title={title}>
      <Svg viewBox="0 0 300 184" width="100%" height="100%">
        <Line x1={40} y1={18} x2={40} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={140} x2={280} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={158} fontSize={9.5} fill={C.dark} textAnchor="middle">荷重 →</SvgText>
        <SvgText x={14} y={30} fontSize={9} fill={C.dark}>沈下量</SvgText>
        <SvgText x={14} y={42} fontSize={8} fill={C.gray}>（↓大）</SvgText>
        <Path d="M 40 20 Q 140 38 195 78 Q 235 108 262 136" stroke={C.blue} strokeWidth={2.6} fill="none" />
        <Circle cx={195} cy={78} r={4.2} fill={C.red} />
        <Line x1={195} y1={78} x2={195} y2={16} stroke={C.red} strokeWidth={1.2} strokeDasharray="3 2" />
        <SvgText x={195} y={10} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          {mode === 'plate' ? '降伏荷重付近' : '極限支持力付近'}
        </SvgText>
        <SvgText x={150} y={174} fontSize={9.3} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {mode === 'plate'
            ? '荷重と沈下量の関係から地盤反力係数（K値）等を求める'
            : '荷重と杭頭沈下量の関係から極限・許容支持力を確認する'}
        </SvgText>
        {note ? (
          <SvgText x={150} y={172} fontSize={8} fill={C.gray} textAnchor="middle" />
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   3. 締固め曲線（含水比×乾燥密度、締固めエネルギーの影響）
   ══════════════════════════════════════════ */
export function CompactionCurveDiagram({ title, note }: { title?: string; note?: string }) {
  return (
    <Wrap ratio={1.68} title={title}>
      <Svg viewBox="0 0 300 184" width="100%" height="100%">
        <Line x1={40} y1={18} x2={40} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={40} y1={140} x2={280} y2={140} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={160} y={158} fontSize={9.5} fill={C.dark} textAnchor="middle">含水比 w →</SvgText>
        <SvgText x={14} y={60} fontSize={9} fill={C.dark}>乾燥密度</SvgText>
        <SvgText x={14} y={72} fontSize={8} fill={C.gray}>ρd</SvgText>

        <Path d="M 60 122 Q 120 44 150 44 Q 182 46 232 112" stroke={C.blue} strokeWidth={2.6} fill="none" />
        <Circle cx={150} cy={44} r={4} fill={C.blue} />
        <Line x1={150} y1={44} x2={150} y2={140} stroke={C.light} strokeWidth={1} strokeDasharray="2 2" />
        <SvgText x={150} y={152} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">最適含水比 wopt</SvgText>
        <SvgText x={232} y={124} fontSize={7.5} fill={C.blue} fontWeight="bold">標準エネルギー</SvgText>

        <Path d="M 56 130 Q 100 26 120 26 Q 152 30 192 96" stroke={C.red} strokeWidth={2.4} fill="none" strokeDasharray="5 3" />
        <Circle cx={120} cy={26} r={4} fill={C.red} />
        <SvgText x={68} y={20} fontSize={7.5} fill={C.red} fontWeight="bold">エネルギー増（締固め強め）</SvgText>
        <Arrow x1={150} y1={44} x2={122} y2={28} color={C.red} w={1.4} />

        <SvgText x={150} y={174} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          エネルギー増 → 最大乾燥密度は増加・最適含水比は低下
        </SvgText>
        {note ? null : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   4. 軟弱地盤の改良工法 断面図（まとめ用の汎用コンポーネント）
   ══════════════════════════════════════════ */
export function SoftGroundTreatmentSection({
  variant,
  title,
  note,
}: {
  variant:
    | 'sandMat'
    | 'verticalDrain'
    | 'preloading'
    | 'scp'
    | 'deepMixing'
    | 'surfaceMixing'
    | 'counterweight'
    | 'stagedLoading';
  title?: string;
  note?: string;
}) {
  const groundY = 88, softBottom = 172;
  return (
    <Wrap ratio={300 / 206} title={title}>
      <Svg viewBox="0 0 300 206" width="100%" height="100%">
        {variant !== 'stagedLoading' ? (
          <G>
            <Rect x={0} y={groundY} width={300} height={softBottom - groundY} fill="#D7CCC8" stroke={C.dark} strokeWidth={1.2} />
            <SvgText x={268} y={groundY + 16} fontSize={7.5} fill={C.gray} textAnchor="end">軟弱層</SvgText>
            <Rect x={0} y={softBottom} width={300} height={18} fill="#A1887F" />
            <SvgText x={268} y={softBottom + 13} fontSize={7} fill="#FFFFFF" textAnchor="end">支持層</SvgText>
          </G>
        ) : null}

        {variant === 'sandMat' && (
          <G>
            <Rect x={16} y={groundY - 10} width={268} height={10} fill="#FFE0B2" stroke={C.orange} strokeWidth={1.2} />
            <SvgText x={150} y={groundY - 16} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">サンドマット（透水性の良い砂）</SvgText>
            {[40, 110, 190, 260].map((x, i) => (
              <Arrow key={i} x1={x} y1={groundY + 44} x2={x} y2={groundY - 2} color={C.blue} w={1.4} />
            ))}
            <SvgText x={150} y={groundY + 60} fontSize={8} fill={C.blue} textAnchor="middle">間隙水を水平方向に排水</SvgText>
            <SvgText x={150} y={groundY + 74} fontSize={8} fill={C.dark} textAnchor="middle">機械の走行性（トラフィカビリティ）も確保</SvgText>
          </G>
        )}

        {variant === 'verticalDrain' && (
          <G>
            <Rect x={16} y={groundY - 8} width={268} height={8} fill="#FFE0B2" opacity={0.8} />
            {[66, 126, 186, 246].map((x, i) => (
              <Rect key={i} x={x - 6} y={groundY} width={12} height={softBottom - groundY} fill={C.blue} opacity={0.55} />
            ))}
            <SvgText x={150} y={groundY - 14} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">バーチカルドレーン（砂柱・カードボードドレーン）</SvgText>
            <Arrow x1={66} y1={130} x2={66} y2={groundY + 4} color={C.blue} w={1.2} />
            <SvgText x={150} y={groundY + 100} fontSize={8} fill={C.blue} textAnchor="middle">水平排水距離を短縮 → 圧密を促進</SvgText>
          </G>
        )}

        {variant === 'preloading' && (
          <G>
            <Polygon points={`86,${groundY} 126,${groundY - 36} 174,${groundY - 36} 214,${groundY}`} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={150} y={groundY - 2} fontSize={7.5} fill={C.dark} textAnchor="middle">本体盛土</SvgText>
            <Polygon
              points={`110,${groundY - 36} 134,${groundY - 64} 166,${groundY - 64} 190,${groundY - 36}`}
              fill="#FFCCBC" stroke={C.red} strokeWidth={1.8} strokeDasharray="4 2"
            />
            <SvgText x={150} y={groundY - 70} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">プレロード（余盛荷重）</SvgText>
            <Arrow x1={150} y1={groundY - 48} x2={150} y2={groundY - 82} color={C.red} w={1.6} />
            <SvgText x={150} y={groundY - 88} fontSize={7.5} fill={C.red} textAnchor="middle">圧密完了後に撤去</SvgText>
            <SvgText x={150} y={groundY + 48} fontSize={8} fill={C.dark} textAnchor="middle">先に荷重をかけて圧密を先行させ、地盤強度を増加</SvgText>
          </G>
        )}

        {variant === 'scp' && (
          <G>
            {[70, 120, 170, 220].map((x, i) => (
              <Rect key={i} x={x - 9} y={groundY} width={18} height={softBottom - groundY} fill="#EFD9A8" stroke={C.orange} strokeWidth={1.2} />
            ))}
            <SvgText x={150} y={groundY - 8} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">サンドコンパクションパイル（砂杭）</SvgText>
            <SvgText x={150} y={groundY + 52} fontSize={8} fill={C.orange} textAnchor="middle">砂質地盤：締固め効果で液状化対策</SvgText>
            <SvgText x={150} y={groundY + 66} fontSize={8} fill={C.gray} textAnchor="middle">粘性土地盤：複合地盤として強度増加</SvgText>
          </G>
        )}

        {variant === 'deepMixing' && (
          <G>
            {[90, 150, 210].map((x, i) => (
              <Rect key={i} x={x - 16} y={groundY} width={32} height={softBottom - groundY} fill="#C5CAE9" stroke="#6A1B9A" strokeWidth={1.4} />
            ))}
            <SvgText x={150} y={groundY - 8} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">深層混合処理（固化材を全層にわたり攪拌混合）</SvgText>
            <SvgText x={150} y={softBottom + 36} fontSize={8} fill={C.gray} textAnchor="middle">強度増加・変形抑制・すべり防止・液状化対策に幅広く用いる</SvgText>
          </G>
        )}

        {variant === 'surfaceMixing' && (
          <G>
            <Rect x={16} y={groundY} width={268} height={28} fill="#C5CAE9" stroke="#6A1B9A" strokeWidth={1.4} />
            <SvgText x={150} y={groundY + 18} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">表層混合処理（表層1〜2m程度）</SvgText>
            <SvgText x={150} y={groundY + 48} fontSize={8} fill={C.orange} textAnchor="middle">トラフィカビリティ確保・表層の支持力増加が目的</SvgText>
            <SvgText x={150} y={softBottom + 34} fontSize={7.8} fill={C.gray} textAnchor="middle">深部の抜本改良には深層混合処理工法を用いる</SvgText>
          </G>
        )}

        {variant === 'counterweight' && (
          <G>
            <Polygon points={`110,${groundY} 150,${groundY - 48} 190,${groundY - 48} 230,${groundY}`} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={170} y={groundY - 54} fontSize={7.5} fill={C.dark} textAnchor="middle">本体盛土</SvgText>
            <Polygon points={`20,${groundY} 50,${groundY - 14} 112,${groundY - 14} 112,${groundY}`} fill="#B0BEC5" opacity={0.85} stroke={C.orange} strokeWidth={1.6} />
            <SvgText x={65} y={groundY - 20} fontSize={7.5} fill={C.orange} fontWeight="bold">押え盛土（低く広く）</SvgText>
            <Path d={`M 150 ${groundY} A 90 90 0 0 1 24 ${groundY - 2}`} fill="none" stroke={C.red} strokeWidth={2} strokeDasharray="4 3" />
            <SvgText x={60} y={groundY - 58} fontSize={7.5} fill={C.red} fontWeight="bold">想定すべり円弧</SvgText>
            <SvgText x={150} y={groundY + 52} fontSize={8} fill={C.dark} textAnchor="middle">抵抗モーメントを増加させ、すべり破壊に対抗</SvgText>
          </G>
        )}

        {variant === 'stagedLoading' && (
          <G>
            <Line x1={40} y1={18} x2={40} y2={150} stroke={C.dark} strokeWidth={1.6} />
            <Line x1={40} y1={150} x2={280} y2={150} stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={160} y={168} fontSize={9.5} fill={C.dark} textAnchor="middle">時間 →</SvgText>
            <SvgText x={14} y={40} fontSize={9} fill={C.dark}>盛土高さ</SvgText>
            <Path d="M 40 150 L 40 120 L 100 120 L 100 90 L 160 90 L 160 60 L 220 60 L 220 36 L 270 36" stroke={C.blue} strokeWidth={2.6} fill="none" />
            {[100, 160, 220].map((x, i) => (
              <G key={i}>
                <Line x1={x} y1={150} x2={x} y2={18} stroke={C.light} strokeWidth={1} strokeDasharray="2 2" />
                <SvgText x={x - 24} y={168} fontSize={7} fill={C.gray}>強度増加を待つ</SvgText>
              </G>
            ))}
            <Path d="M 40 150 L 280 150" stroke="none" />
            <SvgText x={150} y={188} fontSize={9} fill={C.red} textAnchor="middle" fontWeight="bold">
              急速載荷：強度増加が追いつかず、すべり破壊（施工中破壊）のおそれ
            </SvgText>
            <SvgText x={150} y={202} fontSize={8.3} fill={C.orange} textAnchor="middle" fontWeight="bold">対策：段階載荷＋変位・間隙水圧の計測管理</SvgText>
          </G>
        )}

        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   5. 地下水位低下工法（ウェルポイント／ディープウェル）
   ══════════════════════════════════════════ */
export function GroundwaterLoweringDiagram({
  variant,
  title,
  note,
}: {
  variant: 'wellpoint' | 'deepwell';
  title?: string;
  note?: string;
}) {
  const groundY = 40, waterY0 = 70;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={140} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />

        {variant === 'wellpoint' ? (
          <G>
            {/* ヘッダーパイプ＋真空ポンプ */}
            <Line x1={20} y1={56} x2={280} y2={56} stroke={C.gray} strokeWidth={5} />
            <Rect x={236} y={42} width={44} height={18} fill={C.dark} rx={3} />
            <SvgText x={258} y={36} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">真空ポンプ</SvgText>
            {[50, 100, 150, 200].map((x, i) => (
              <G key={i}>
                <Line x1={x} y1={56} x2={x} y2={150} stroke={C.blue} strokeWidth={3} />
                <Path d={`M ${x - 4} 150 L ${x + 4} 150 L ${x} 160 Z`} fill={C.blue} />
              </G>
            ))}
            <SvgText x={120} y={70} fontSize={7.5} fill={C.blue} fontWeight="bold">ウェルポイント（吸水管）多数</SvgText>
            <Path d={`M 20 ${waterY0} Q 125 ${waterY0 + 40} 230 ${waterY0 + 6}`} stroke={C.red} strokeWidth={2} fill="none" strokeDasharray="4 2" />
            <SvgText x={40} y={waterY0 - 6} fontSize={7.5} fill={C.red} fontWeight="bold">地下水位</SvgText>
            <SvgText x={150} y={180} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">真空吸引で強制排水（1段あたり水位低下4〜6m程度）</SvgText>
            <SvgText x={150} y={194} fontSize={8} fill={C.gray} textAnchor="middle">透水性の高い砂質土地盤向け。周辺地盤沈下への配慮が必要</SvgText>
          </G>
        ) : (
          <G>
            {[90, 210].map((x, i) => (
              <G key={i}>
                <Line x1={x} y1={groundY} x2={x} y2={162} stroke={C.gray} strokeWidth={9} opacity={0.5} />
                <Line x1={x} y1={groundY} x2={x} y2={162} stroke={C.dark} strokeWidth={2.2} />
                <Rect x={x - 10} y={groundY - 16} width={20} height={16} fill={C.dark} rx={2} />
              </G>
            ))}
            <SvgText x={150} y={groundY - 22} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">深井戸＋水中ポンプ</SvgText>
            <Path d={`M 20 ${waterY0} Q 150 ${waterY0 + 54} 280 ${waterY0 + 8}`} stroke={C.red} strokeWidth={2} fill="none" strokeDasharray="4 2" />
            <SvgText x={40} y={waterY0 - 6} fontSize={7.5} fill={C.red} fontWeight="bold">地下水位（低下後）</SvgText>
            <SvgText x={150} y={180} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">1本あたりの揚水量が大きく、深い水位低下にも対応</SvgText>
            <SvgText x={150} y={194} fontSize={8} fill={C.gray} textAnchor="middle">砂礫層・被圧地下水に適用。周辺井戸・沈下の事前調査が必須</SvgText>
          </G>
        )}
        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   6. 掘削底面の破壊現象（ヒービング／ボイリング／盤ぶくれ）
   ══════════════════════════════════════════ */
export function ExcavationBottomFailureDiagram({
  variant,
  title,
  note,
}: {
  variant: 'heaving' | 'boiling' | 'upheaval';
  title?: string;
  note?: string;
}) {
  const groundY = 20, pitBottom = 110, wallL = 90, wallR = 210, baseline = 190;
  return (
    <Wrap ratio={300 / 206} title={title}>
      <Svg viewBox="0 0 300 206" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={baseline - groundY} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />
        {/* 土留め壁 */}
        <Rect x={wallL - 6} y={groundY} width={6} height={pitBottom - groundY + 30} fill={C.gray} />
        <Rect x={wallR} y={groundY} width={6} height={pitBottom - groundY + 30} fill={C.gray} />
        {/* 掘削面 */}
        <Rect x={wallL} y={pitBottom} width={wallR - wallL} height={6} fill="#FAFAFA" />

        {variant === 'heaving' && (
          <G>
            <Rect x={0} y={pitBottom} width={300} height={baseline - pitBottom} fill="#D7CCC8" />
            <SvgText x={262} y={pitBottom + 16} fontSize={7.5} fill={C.gray} textAnchor="end">軟弱粘性土</SvgText>
            <Arrow x1={40} y1={groundY + 10} x2={40} y2={pitBottom - 6} color={C.orange} w={2} />
            <Arrow x1={260} y1={groundY + 10} x2={260} y2={pitBottom - 6} color={C.orange} w={2} />
            <SvgText x={40} y={groundY + 4} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">背面土の重量</SvgText>
            <Path d={`M ${wallL} ${pitBottom} Q 150 ${pitBottom - 26} ${wallR} ${pitBottom}`} fill="none" stroke={C.red} strokeWidth={2.6} />
            <Arrow x1={150} y1={pitBottom + 2} x2={150} y2={pitBottom - 20} color={C.red} w={2} />
            <SvgText x={150} y={pitBottom - 30} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">掘削底面が回り込むように隆起</SvgText>
            <SvgText x={150} y={192} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">ヒービング：軟弱粘性土・背面土圧が原因</SvgText>
          </G>
        )}

        {variant === 'boiling' && (
          <G>
            <Rect x={0} y={pitBottom} width={300} height={baseline - pitBottom} fill="#E8D9B5" />
            <SvgText x={262} y={pitBottom + 16} fontSize={7.5} fill={C.gray} textAnchor="end">透水性の高い砂質土</SvgText>
            <Line x1={0} y1={groundY + 14} x2={wallL} y2={groundY + 14} stroke={C.blue} strokeWidth={1.6} strokeDasharray="3 2" />
            <SvgText x={20} y={groundY + 8} fontSize={7.5} fill={C.blue} fontWeight="bold">背面水位（高）</SvgText>
            <Line x1={wallL} y1={pitBottom - 2} x2={wallR} y2={pitBottom - 2} stroke={C.blue} strokeWidth={1.2} strokeDasharray="2 2" />
            <SvgText x={150} y={pitBottom - 8} fontSize={7} fill={C.blue}>掘削面水位（低）</SvgText>
            {[120, 150, 180].map((x, i) => (
              <Arrow key={i} x1={x} y1={pitBottom + 30} x2={x} y2={pitBottom + 4} color={C.red} w={2} />
            ))}
            <Circle cx={120} cy={pitBottom + 2} r={3} fill={C.red} />
            <Circle cx={150} cy={pitBottom + 2} r={3} fill={C.red} />
            <Circle cx={180} cy={pitBottom + 2} r={3} fill={C.red} />
            <SvgText x={150} y={pitBottom + 44} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">上向き浸透水圧で土粒子が湧き上がる</SvgText>
            <SvgText x={150} y={192} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">ボイリング：砂質土・水位差による浸透水圧が原因</SvgText>
          </G>
        )}

        {variant === 'upheaval' && (
          <G>
            <Rect x={0} y={pitBottom} width={300} height={28} fill="#BCAAA4" />
            <SvgText x={262} y={pitBottom + 16} fontSize={7.5} fill="#FFFFFF" textAnchor="end">難透水性層</SvgText>
            <Rect x={0} y={pitBottom + 28} width={300} height={34} fill="#D6ECF5" />
            <SvgText x={262} y={pitBottom + 50} fontSize={7.5} fill={C.blue} textAnchor="end">被圧帯水層（透水層）</SvgText>
            {[90, 150, 210].map((x, i) => (
              <Arrow key={i} x1={x} y1={pitBottom + 26} x2={x} y2={pitBottom - 4} color={C.red} w={2} />
            ))}
            <SvgText x={150} y={pitBottom - 10} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">被圧水圧（揚圧力）で難透水性層が浮き上がる</SvgText>
            <SvgText x={150} y={192} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">盤ぶくれ：難透水性層の自重と揚圧力の釣合いで検討</SvgText>
          </G>
        )}
        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   7. 土留め支保工の断面（親杭横矢板／鋼矢板／切梁・腹起し／計測管理）
   ══════════════════════════════════════════ */
export function ExcavationWallSection({
  variant,
  title,
  note,
}: {
  variant: 'soldierPile' | 'sheetPile' | 'strut' | 'measurement';
  title?: string;
  note?: string;
}) {
  const groundY = 20, bottom = 150, wallL = 90, wallR = 210;
  return (
    <Wrap ratio={300 / 198} title={title}>
      <Svg viewBox="0 0 300 198" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={bottom - groundY + 20} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />
        <Rect x={wallL} y={bottom} width={wallR - wallL} height={6} fill="#FAFAFA" />

        {variant === 'soldierPile' && (
          <G>
            {[wallL, (wallL + wallR) / 2, wallR].map((x, i) => (
              <Rect key={i} x={x - 4} y={groundY} width={8} height={bottom - groundY} fill={C.dark} />
            ))}
            {Array.from({ length: 6 }, (_, i) => groundY + 8 + i * 22).map((y, i) => (
              <Rect key={i} x={wallL - 4} y={y} width={wallR - wallL + 8} height={6} fill="#B0BEC5" stroke={C.gray} strokeWidth={0.6} />
            ))}
            <SvgText x={44} y={groundY + 40} fontSize={7.5} fill={C.dark} textAnchor="end" fontWeight="bold">親杭</SvgText>
            <SvgText x={44} y={groundY + 54} fontSize={7.5} fill={C.gray} textAnchor="end">(H形鋼)</SvgText>
            <SvgText x={256} y={groundY + 90} fontSize={7.5} fill={C.gray}>横矢板</SvgText>
            <SvgText x={150} y={182} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">掘削の進行に合わせて横矢板を挿入／遮水性は低い</SvgText>
          </G>
        )}

        {variant === 'sheetPile' && (
          <G>
            {Array.from({ length: 9 }, (_, i) => wallL + i * ((wallR - wallL) / 8)).map((x, i) => (
              <Path key={i} d={`M ${x} ${groundY} L ${x} ${bottom} L ${x + 4} ${bottom - 6} L ${x + 4} ${groundY + 6} Z`} fill="#90A4AE" stroke={C.dark} strokeWidth={0.8} />
            ))}
            <SvgText x={150} y={groundY - 6} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">鋼矢板（継手でかみ合わせて連続打設）</SvgText>
            <SvgText x={150} y={182} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">遮水性・止水性が高く、転用（再使用）も可能</SvgText>
          </G>
        )}

        {(variant === 'strut' || variant === 'measurement') && (
          <G>
            {[wallL, wallR].map((x, i) => (
              <Rect key={i} x={i === 0 ? x - 5 : x} y={groundY} width={5} height={bottom - groundY} fill={C.dark} />
            ))}
            {[46, 90].map((y, i) => (
              <G key={i}>
                <Rect x={wallL - 5} y={y} width={wallR - wallL + 10} height={6} fill={C.orange} />
                <SvgText x={wallL - 10} y={y + 5} fontSize={7} fill={C.orange} textAnchor="end">腹起し</SvgText>
                <Line x1={wallL + 20} y1={y + 3} x2={wallR - 20} y2={y + 3} stroke={C.red} strokeWidth={5} />
              </G>
            ))}
            <SvgText x={150} y={groundY - 6} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">切梁（プレロードで軸力を導入）</SvgText>
            {variant === 'measurement' ? (
              <G>
                <Circle cx={wallL - 5} cy={70} r={6} fill={C.blue} />
                <SvgText x={40} y={74} fontSize={7} fill={C.blue} textAnchor="end">壁体変位計</SvgText>
                <Circle cx={150} cy={49} r={6} fill={C.green} />
                <SvgText x={150} y={38} fontSize={7} fill={C.green} textAnchor="middle">切梁軸力計</SvgText>
                <Circle cx={255} cy={groundY + 6} r={6} fill="#6A1B9A" />
                <SvgText x={262} y={groundY + 4} fontSize={7} fill="#6A1B9A">地盤沈下計</SvgText>
                <SvgText x={150} y={182} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">初期値との変化量を管理基準値と対比して安全性を確認</SvgText>
              </G>
            ) : (
              <SvgText x={150} y={182} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">掘削の進行に合わせ上段から順次設置（無支保掘削を避ける）</SvgText>
            )}
          </G>
        )}
        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   8. 土量の変化率（地山→ほぐし→締固め）
   ══════════════════════════════════════════ */
export function VolumeChangeDiagram({
  L,
  Cc,
  note,
  title,
}: {
  L: number;
  Cc: number;
  note?: string;
  title?: string;
}) {
  const rows = [
    { label: '地山土量', value: 1.0, color: C.gray, desc: '掘削前の自然状態' },
    { label: `ほぐし土量（L＝${L}）`, value: L, color: C.orange, desc: '掘削・運搬時。一般にL＞1' },
    { label: `締固め土量（C＝${Cc}）`, value: Cc, color: C.blue, desc: '盛土完成後。一般にC＜1' },
  ];
  const maxV = Math.max(...rows.map(r => r.value), 1) * 1.15;
  const x0 = 110, barMax = 170;
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {rows.map((r, i) => {
          const y = 20 + i * 38;
          const w = (r.value / maxV) * barMax;
          return (
            <G key={i}>
              <SvgText x={x0 - 6} y={y + 13} fontSize={8.3} fill={C.dark} textAnchor="end" fontWeight="bold">{r.label}</SvgText>
              <Rect x={x0} y={y} width={w} height={20} fill={r.color} opacity={0.82} rx={3} />
              <SvgText x={x0 + w + 6} y={y + 14} fontSize={9} fill={r.color} fontWeight="bold">{r.value.toFixed(2)}</SvgText>
            </G>
          );
        })}
        <SvgText x={150} y={140} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {note ?? '一般に L（ほぐし率）＞ 1 ＞ C（締固め率）の関係'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   9. 場所打ち杭・ケーソン・深礎の施工方式（まとめ用の汎用コンポーネント）
   ══════════════════════════════════════════ */
export function BoredPileConstructionDiagram({
  variant,
  title,
  note,
}: {
  variant: 'allCasing' | 'earthDrill' | 'reverse' | 'openCaisson' | 'pneumaticCaisson' | 'shinso' | 'innerBoring';
  title?: string;
  note?: string;
}) {
  const groundY = 24, bottom = 168, cx = 150, holeW = 44;
  return (
    <Wrap ratio={300 / 206} title={title}>
      <Svg viewBox="0 0 300 206" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={bottom - groundY} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />

        {variant === 'allCasing' && (
          <G>
            <Rect x={cx - holeW / 2} y={groundY} width={holeW} height={bottom - groundY} fill="#B0BEC5" stroke={C.dark} strokeWidth={2.4} />
            <SvgText x={cx + holeW / 2 + 10} y={groundY + 30} fontSize={7.5} fill={C.dark}>ケーシングチューブ</SvgText>
            <SvgText x={cx + holeW / 2 + 10} y={groundY + 42} fontSize={7.5} fill={C.dark}>（揺動・回転で圧入）</SvgText>
            <Path d={`M ${cx - 16} ${groundY + 60} L ${cx + 16} ${groundY + 60} L ${cx + 10} ${groundY + 84} L ${cx - 10} ${groundY + 84} Z`} fill={C.orange} stroke={C.dark} strokeWidth={1.4} />
            <SvgText x={cx} y={groundY + 100} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">ハンマーグラブで掘削・排土</SvgText>
            <SvgText x={150} y={190} fontSize={8.6} fill={C.dark} textAnchor="middle" fontWeight="bold">孔壁を全長保護（崩壊に強いが騒音・振動は大きい）</SvgText>
          </G>
        )}

        {variant === 'earthDrill' && (
          <G>
            <Rect x={cx - holeW / 2} y={groundY} width={holeW} height={bottom - groundY} fill="#C9B38A" opacity={0.75} stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={cx + holeW / 2 + 10} y={groundY + 30} fontSize={7.5} fill={C.dark}>安定液（ベントナイト泥水）</SvgText>
            <SvgText x={cx + holeW / 2 + 10} y={groundY + 42} fontSize={7.5} fill={C.dark}>で孔壁を保護</SvgText>
            <Circle cx={cx} cy={groundY + 70} r={16} fill="none" stroke={C.orange} strokeWidth={3} />
            <SvgText x={cx} y={groundY + 74} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">回転バケット</SvgText>
            <Rect x={cx - 20} y={groundY - 20} width={40} height={14} fill={C.gray} opacity={0.85} rx={2} />
            <SvgText x={cx} y={groundY - 24} fontSize={7.5} fill={C.gray} textAnchor="middle">表層ケーシング</SvgText>
            <SvgText x={150} y={190} fontSize={8.6} fill={C.dark} textAnchor="middle" fontWeight="bold">機械が比較的小型で、狭小な現場でも施工しやすい</SvgText>
          </G>
        )}

        {variant === 'reverse' && (
          <G>
            <Rect x={cx - holeW / 2} y={groundY} width={holeW} height={bottom - groundY} fill="#D6ECF5" stroke={C.blue} strokeWidth={1.8} />
            <Line x1={0} y1={groundY + 10} x2={cx - holeW / 2} y2={groundY + 10} stroke={C.red} strokeWidth={1.6} strokeDasharray="3 2" />
            <SvgText x={20} y={groundY + 4} fontSize={7.5} fill={C.red} fontWeight="bold">孔内水位（高）</SvgText>
            <Line x1={cx + holeW / 2} y1={groundY + 40} x2={300} y2={groundY + 40} stroke={C.blue} strokeWidth={1.2} strokeDasharray="2 2" />
            <SvgText x={210} y={groundY + 34} fontSize={7} fill={C.blue}>地下水位（低）</SvgText>
            <Line x1={cx} y1={0} x2={cx} y2={bottom - 10} stroke={C.dark} strokeWidth={6} />
            <Arrow x1={cx} y1={bottom - 20} x2={cx} y2={30} color={C.orange} w={1.6} />
            <SvgText x={cx + 24} y={70} fontSize={7.5} fill={C.orange} fontWeight="bold">泥水＋土砂を吸い上げ</SvgText>
            <SvgText x={cx + 24} y={84} fontSize={7.5} fill={C.orange} fontWeight="bold">地上で分離後、孔内へ還流</SvgText>
            <SvgText x={150} y={190} fontSize={8.6} fill={C.dark} textAnchor="middle" fontWeight="bold">水位差の静水圧で孔壁を保護。大口径・大深度に適する</SvgText>
          </G>
        )}

        {(variant === 'openCaisson' || variant === 'pneumaticCaisson') && (
          <G>
            <Rect x={cx - 58} y={groundY - 10} width={10} height={bottom - groundY + 10} fill={C.gray} />
            <Rect x={cx + 48} y={groundY - 10} width={10} height={bottom - groundY + 10} fill={C.gray} />
            <SvgText x={cx} y={groundY - 16} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">
              {variant === 'openCaisson' ? 'オープンケーソン（上下端開放）' : 'ニューマチックケーソン（作業室に圧気）'}
            </SvgText>
            {variant === 'openCaisson' ? (
              <G>
                <Path d={`M ${cx - 48} ${bottom - 30} L ${cx + 48} ${bottom - 30} L ${cx + 30} ${bottom + 6} L ${cx - 30} ${bottom + 6} Z`} fill="#D7CCC8" opacity={0.85} />
                <SvgText x={cx} y={bottom + 24} fontSize={7.5} fill={C.dark} textAnchor="middle">内部の土砂を掘削・排土しながら自重で沈下</SvgText>
                <Arrow x1={cx} y1={groundY + 20} x2={cx} y2={groundY + 48} color={C.red} w={1.6} />
                <SvgText x={cx} y={groundY + 16} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">自重で沈下</SvgText>
              </G>
            ) : (
              <G>
                <Rect x={cx - 48} y={bottom - 34} width={96} height={34} fill="#E3F2FD" stroke={C.blue} strokeWidth={1.6} />
                <SvgText x={cx} y={bottom - 16} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">作業室（圧縮空気でドライ化）</SvgText>
                <Circle cx={cx + 70} cy={bottom - 40} r={10} fill={C.dark} />
                <SvgText x={cx + 70} y={bottom - 56} fontSize={7} fill={C.dark} textAnchor="middle">圧力計</SvgText>
                <SvgText x={cx} y={bottom + 24} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">圧気圧力で地下水浸入を防止。高気圧作業の健康管理が必須</SvgText>
              </G>
            )}
            <SvgText x={150} y={190} fontSize={8.3} fill={C.dark} textAnchor="middle" fontWeight="bold">
              {variant === 'openCaisson' ? '目視による地質確認は困難。掘削の均等性管理が重要' : '作業室内で地質を直接確認しながら掘削できる'}
            </SvgText>
          </G>
        )}

        {variant === 'shinso' && (
          <G>
            {Array.from({ length: 10 }, (_, i) => groundY + i * 14).map((y, i) => (
              <Rect key={i} x={cx - holeW / 2} y={y} width={holeW} height={12} fill="#CFD8DC" stroke={C.gray} strokeWidth={0.6} />
            ))}
            <SvgText x={cx + holeW / 2 + 10} y={groundY + 30} fontSize={7.5} fill={C.dark}>ライナープレート</SvgText>
            <SvgText x={cx + holeW / 2 + 10} y={groundY + 42} fontSize={7.5} fill={C.dark}>（山留めを設置しながら掘下げ）</SvgText>
            <Circle cx={cx} cy={groundY + 100} r={9} fill={C.orange} />
            <SvgText x={cx} y={groundY + 118} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">人力・小型機械で掘削</SvgText>
            <SvgText x={150} y={190} fontSize={8.6} fill={C.dark} textAnchor="middle" fontWeight="bold">換気・酸素濃度測定が必須（酸欠・有毒ガスのリスク）</SvgText>
          </G>
        )}

        {variant === 'innerBoring' && (
          <G>
            <Rect x={cx - 16} y={groundY} width={32} height={bottom - groundY} fill="#B0BEC5" stroke={C.dark} strokeWidth={2} />
            <SvgText x={cx + 40} y={groundY + 20} fontSize={7.5} fill={C.dark}>既製杭（中空）</SvgText>
            <Line x1={cx} y1={groundY - 10} x2={cx} y2={bottom + 10} stroke={C.orange} strokeWidth={5} strokeDasharray="6 4" />
            <SvgText x={cx + 40} y={groundY + 40} fontSize={7.5} fill={C.orange} fontWeight="bold">オーガで先端地盤を掘削</SvgText>
            <Circle cx={cx} cy={bottom + 14} r={14} fill="#A1887F" opacity={0.8} />
            <SvgText x={cx} y={bottom + 36} fontSize={7.5} fill={C.dark} textAnchor="middle">セメントミルクで根固め</SvgText>
            <SvgText x={150} y={190} fontSize={8.6} fill={C.dark} textAnchor="middle" fontWeight="bold">打撃工法より騒音・振動が小さい。杭の鉛直精度管理は必須</SvgText>
          </G>
        )}
        {note ? (
          <SvgText x={150} y={14} fontSize={8.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText>
        ) : null}
      </Svg>
    </Wrap>
  );
}

/* ══════════════════════════════════════════
   10. 直接基礎（フーチング底面の支圧で荷重を伝達）
   ══════════════════════════════════════════ */
export function DirectFoundationDiagram({ title, note }: { title?: string; note?: string }) {
  const groundY = 30, footingTop = 70, footingBottom = 108, bearingY = 160;
  return (
    <Wrap ratio={1.68} title={title}>
      <Svg viewBox="0 0 300 184" width="100%" height="100%">
        <Rect x={0} y={groundY} width={300} height={bearingY - groundY} fill="#EFEBE3" />
        <Line x1={0} y1={groundY} x2={300} y2={groundY} stroke={C.dark} strokeWidth={1.4} />
        <Rect x={0} y={bearingY} width={300} height={20} fill="#A1887F" />
        <SvgText x={262} y={bearingY + 14} fontSize={7.5} fill="#FFFFFF" textAnchor="end">良好な支持層</SvgText>

        <Rect x={118} y={40} width={24} height={footingTop - 40} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.6} />
        <Arrow x1={130} y1={16} x2={130} y2={40} color={C.dark} w={2} />
        <SvgText x={130} y={12} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">柱の荷重 N</SvgText>
        <Rect x={90} y={footingTop} width={80} height={footingBottom - footingTop} fill="#CFD8DC" stroke={C.dark} strokeWidth={2} />
        <SvgText x={130} y={footingTop + 24} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">フーチング</SvgText>

        <Line x1={70} y1={footingTop} x2={70} y2={groundY} stroke={C.red} strokeWidth={1.2} strokeDasharray="2 2" />
        <Arrow x1={70} y1={groundY} x2={70} y2={footingTop} color={C.red} w={1.6} />
        <SvgText x={62} y={(groundY + footingTop) / 2} fontSize={7.5} fill={C.red} textAnchor="end">根入れ深さ</SvgText>
        <SvgText x={62} y={(groundY + footingTop) / 2 + 12} fontSize={7} fill={C.gray} textAnchor="end">(凍結深さ・洗掘を考慮)</SvgText>

        {[0, 1, 2, 3, 4].map(i => (
          <Arrow key={i} x1={100 + i * 16} y1={footingBottom + 24} x2={100 + i * 16} y2={footingBottom} color={C.blue} w={1.6} />
        ))}
        <SvgText x={130} y={footingBottom + 38} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">地盤の支圧（支持力）</SvgText>
        <SvgText x={150} y={170} fontSize={8.6} fill={C.orange} textAnchor="middle" fontWeight="bold">浅い位置に良好な支持層がある場合に適用</SvgText>
        {note ? (
          <SvgText x={150} y={10} fontSize={8} fill={C.orange} textAnchor="middle" />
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
