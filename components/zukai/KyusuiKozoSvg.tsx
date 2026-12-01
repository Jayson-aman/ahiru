import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/**
 * 給水装置工事主任技術者「給水装置の構造及び性能」専用の図解プリミティブ。
 * 既存の KenchikuKyuhaisuiSvg（WaterHammerMechanism / CrossConnectionDiagram 等）や
 * GasSvg（SpecTable / ComparePanel 等）で表現できない、性能基準試験・凍結防止・
 * 腐食メカニズム・分岐工法等に特化したコンポーネントを提供する。
 */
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
 * 1. 耐圧性能試験ゲージ（1.75MPa・1分間／可変圧力・適用除外）
 * ========================================================== */
export function PressureTestGauge({
  pressure = '1.75MPa',
  duration = '1分間',
  note,
  exclude,
  title,
}: { pressure?: string; duration?: string; note?: string; exclude?: string[]; title?: string }) {
  const cx = 86, cy = 96, r = 62;
  const needleAngleDeg = -140; // ほぼ最大値付近を指す
  const rad = (needleAngleDeg * Math.PI) / 180;
  const nx = cx + (r - 14) * Math.cos(rad);
  const ny = cy + (r - 14) * Math.sin(rad);
  const H = exclude ? 196 : 168;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        <Path d={`M ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy}`} fill="none" stroke={C.light} strokeWidth={10} />
        <Path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx - r * 0.1} ${cy - r}`} fill="none" stroke={C.red} strokeWidth={10} />
        <Line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.dark} strokeWidth={3} />
        <Circle cx={cx} cy={cy} r={5} fill={C.dark} />
        <SvgText x={cx} y={cy + 30} fontSize={15} fill={C.red} fontWeight="bold" textAnchor="middle">{pressure}</SvgText>
        <SvgText x={cx} y={cy - 70} fontSize={8.5} fill={C.gray} textAnchor="middle">静水圧</SvgText>

        <Rect x={168} y={46} width={118} height={30} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={6} />
        <SvgText x={227} y={66} fontSize={12} fill={C.orange} fontWeight="bold" textAnchor="middle">加圧保持：{duration}</SvgText>
        <Arrow x1={150} y1={60} x2={166} y2={60} color={C.orange} w={2} />

        <Rect x={168} y={86} width={118} height={56} fill="#FFFFFF" stroke={C.green} strokeWidth={1.6} rx={6} />
        <SvgText x={227} y={102} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">判定（異常がないこと）</SvgText>
        <SvgText x={178} y={118} fontSize={8.5} fill={C.dark}>・水漏れ　・変形</SvgText>
        <SvgText x={178} y={132} fontSize={8.5} fill={C.dark}>・破損　その他の異常</SvgText>

        {exclude ? (
          <G>
            <Rect x={10} y={168} width={280} height={H - 176} fill="#FDF2F2" stroke={C.red} strokeWidth={1.4} rx={6} />
            <SvgText x={150} y={182} fontSize={9} fill={C.red} fontWeight="bold" textAnchor="middle">適用除外（高水圧が加わらない部分）</SvgText>
            {exclude.map((t, i) => (
              <SvgText key={i} x={20} y={196 + i * 13} fontSize={8} fill={C.dark}>・{t}</SvgText>
            ))}
          </G>
        ) : null}
        {note ? <SvgText x={150} y={H - 6} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">{note}</SvgText> : null}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. 吐水口空間（越流面からの垂直距離／呼び径別の数値表）
 * ========================================================== */
const DOS_ROWS: { label: string; val: string }[] = [
  { label: '13mm以下', val: '25mm以上' },
  { label: '13超20以下', val: '40mm以上' },
  { label: '20超25以下', val: '50mm以上' },
];
export function DischargeOpeningSpace({
  highlight,
  title,
}: { highlight?: '13' | '20' | '25' | 'over25'; title?: string }) {
  const rowIdx = highlight === '13' ? 0 : highlight === '20' ? 1 : highlight === '25' ? 2 : -1;
  return (
    <Wrap ratio={1.55} title={title}>
      <Svg viewBox="0 0 300 194" width="100%" height="100%">
        {/* 吐水口と水受け容器 */}
        <Rect x={30} y={10} width={16} height={22} fill={C.blue} rx={2} />
        <SvgText x={38} y={8} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">給水栓</SvgText>
        <Line x1={38} y1={32} x2={38} y2={40} stroke={C.blue} strokeWidth={3} />
        <SvgText x={14} y={44} fontSize={7} fill={C.gray}>吐水口最下端</SvgText>
        <Arrow x1={38} y1={40} x2={38} y2={78} color={C.red} w={2} />
        <SvgText x={52} y={62} fontSize={9} fill={C.red} fontWeight="bold">吐水口空間</SvgText>
        <Line x1={10} y1={80} x2={120} y2={80} stroke={C.dark} strokeWidth={2} strokeDasharray="2 2" />
        <SvgText x={14} y={76} fontSize={7} fill={C.dark} fontWeight="bold">越流面（あふれ縁）</SvgText>
        <Rect x={16} y={80} width={108} height={30} fill="#E1F5FE" stroke={C.blue} strokeWidth={1.4} />
        <SvgText x={70} y={99} fontSize={7.5} fill={C.blue} textAnchor="middle">水受け容器</SvgText>
        {/* 近接壁 */}
        <Rect x={130} y={0} width={10} height={110} fill={C.light} />
        <SvgText x={135} y={122} fontSize={6.5} fill={C.gray} textAnchor="middle">近接壁</SvgText>
        <Arrow x1={38} y1={46} x2={128} y2={46} color={C.orange} w={1.4} />
        <SvgText x={150} y={44} fontSize={7} fill={C.orange}>壁からの離れ</SvgText>

        {/* 数値表 */}
        <SvgText x={210} y={14} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">呼び径別の必要値（近接壁の影響がない場合）</SvgText>
        {DOS_ROWS.map((r, i) => {
          const y = 22 + i * 26;
          const hi = i === rowIdx;
          return (
            <G key={r.label}>
              <Rect x={150} y={y} width={140} height={22} fill={hi ? '#FFF3E0' : i % 2 ? '#F7FAFD' : '#FFFFFF'} stroke={hi ? C.orange : '#E3EAF2'} strokeWidth={hi ? 1.8 : 1} rx={4} />
              <SvgText x={158} y={y + 15} fontSize={8.5} fill={hi ? C.orange : C.dark} fontWeight={hi ? 'bold' : 'normal'}>呼び径 {r.label}</SvgText>
              <SvgText x={282} y={y + 15} fontSize={8.5} fill={hi ? C.orange : C.dark} fontWeight="bold" textAnchor="end">{r.val}</SvgText>
            </G>
          );
        })}
        <SvgText x={220} y={110} fontSize={7.5} fill={C.gray} textAnchor="middle">
          {highlight === 'over25' ? '25mm超は近接壁の影響を踏まえて算定' : '壁からの離れも同じ数値が必要'}
        </SvgText>

        <SvgText x={150} y={180} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          ⚠ 基準面は「越流面」。底面や水平距離ではない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. 逆流防止・負圧破壊器具の内部構造（逆止弁／減圧式／バキュームブレーカ）
 * ========================================================== */
export function BackflowPreventerSection({
  type,
  title,
}: {
  type: 'checkSingle' | 'checkDual' | 'reducedPressure' | 'vacuumAtmospheric' | 'vacuumPressure' | 'vacuumCompare';
  title?: string;
}) {
  const H = type === 'vacuumCompare' ? 170 : 160;
  return (
    <Wrap ratio={300 / H} title={title}>
      <Svg viewBox={`0 0 300 ${H}`} width="100%" height="100%">
        {type === 'checkSingle' && (
          <G>
            <Line x1={20} y1={70} x2={280} y2={70} stroke={C.gray} strokeWidth={10} />
            <Arrow x1={30} y1={70} x2={60} y2={70} color={C.blue} w={2} />
            <SvgText x={60} y={56} fontSize={8.5} fill={C.blue} fontWeight="bold">順流（開く）</SvgText>
            <Polygon points="150,46 172,70 150,94" fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
            <SvgText x={150} y={112} fontSize={8.5} fill={C.dark} textAnchor="middle">弁体</SvgText>
            <Path d="M 230 56 L 250 70 L 230 84" fill="none" stroke={C.red} strokeWidth={2.4} />
            <SvgText x={240} y={44} fontSize={8} fill={C.red} fontWeight="bold">逆流（弁が閉止）</SvgText>
            <SvgText x={150} y={140} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 異物のかみ込みに注意し定期点検する</SvgText>
          </G>
        )}
        {type === 'checkDual' && (
          <G>
            <Line x1={16} y1={70} x2={284} y2={70} stroke={C.gray} strokeWidth={10} />
            <Arrow x1={26} y1={70} x2={50} y2={70} color={C.blue} w={2} />
            {[110, 190].map((x, i) => (
              <G key={i}>
                <Polygon points={`${x - 14},50 ${x + 10},70 ${x - 14},90`} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
                <SvgText x={x} y={44} fontSize={8} fill={C.dark} textAnchor="middle" fontWeight="bold">逆止弁{i + 1}</SvgText>
              </G>
            ))}
            <SvgText x={150} y={112} fontSize={8.5} fill={C.green} textAnchor="middle" fontWeight="bold">中間室（逃し弁なし）</SvgText>
            <SvgText x={150} y={140} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 一方が故障しても他方で防ぐが、故障を外部から検知できない</SvgText>
          </G>
        )}
        {type === 'reducedPressure' && (
          <G>
            <Line x1={16} y1={60} x2={284} y2={60} stroke={C.gray} strokeWidth={9} />
            <Arrow x1={26} y1={60} x2={48} y2={60} color={C.blue} w={2} />
            {[104, 196].map((x, i) => (
              <G key={i}>
                <Polygon points={`${x - 12},44 ${x + 9},60 ${x - 12},76`} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} />
                <SvgText x={x} y={38} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">逆止弁{i + 1}</SvgText>
              </G>
            ))}
            <Rect x={118} y={50} width={64} height={20} fill="#E1F5FE" stroke={C.blue} strokeWidth={1.4} rx={4} opacity={0.8} />
            <SvgText x={150} y={40 + 24} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">中間室</SvgText>
            <Line x1={150} y1={70} x2={150} y2={104} stroke={C.red} strokeWidth={2.4} />
            <Polygon points="142,104 158,104 150,118" fill={C.red} />
            <SvgText x={150} y={132} fontSize={8.5} fill={C.red} textAnchor="middle" fontWeight="bold">逃し弁 → 外部へ排水</SvgText>
            <SvgText x={150} y={H - 10} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 排水は中間室の異常を知らせる信号。給水管へ戻さない</SvgText>
          </G>
        )}
        {(type === 'vacuumAtmospheric' || type === 'vacuumPressure') && (
          <VacuumBreakerGlyph x={150} pressureType={type === 'vacuumPressure'} H={H} />
        )}
        {type === 'vacuumCompare' && (
          <G>
            <VacuumBreakerGlyph x={78} pressureType={false} H={H} compact label="大気圧式" />
            <VacuumBreakerGlyph x={222} pressureType={true} H={H} compact label="圧力式" />
            <Line x1={150} y1={10} x2={150} y2={H - 26} stroke={C.light} strokeWidth={1} strokeDasharray="3 3" />
          </G>
        )}
      </Svg>
    </Wrap>
  );
}

function VacuumBreakerGlyph({ x, pressureType, H, compact, label }: { x: number; pressureType: boolean; H: number; compact?: boolean; label?: string }) {
  const w = compact ? 120 : 220;
  const left = x - w / 2;
  return (
    <G>
      {label ? <SvgText x={x} y={16} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">{label}</SvgText> : null}
      <Line x1={left} y1={64} x2={left + w} y2={64} stroke={C.gray} strokeWidth={8} />
      <Circle cx={x} cy={48} r={9} fill="#FFFFFF" stroke={C.green} strokeWidth={2} />
      <Arrow x1={x} y1={32} x2={x} y2={40} color={C.green} w={1.8} />
      <SvgText x={x} y={24} fontSize={7.5} fill={C.green} fontWeight="bold" textAnchor="middle">大気導入口</SvgText>
      {pressureType ? (
        <G>
          <Rect x={left + w - 26} y={58} width={16} height={12} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.6} />
          <SvgText x={left + w - 18} y={82} fontSize={7} fill={C.dark} textAnchor="middle">止水弁あり</SvgText>
          <SvgText x={x} y={96} fontSize={7.5} fill={C.blue} textAnchor="middle">常時水圧がかかる配管の途中</SvgText>
        </G>
      ) : (
        <G>
          <SvgText x={left + w - 18} y={82} fontSize={7} fill={C.dark} textAnchor="middle">下流に弁なし</SvgText>
          <SvgText x={x} y={96} fontSize={7.5} fill={C.blue} textAnchor="middle">常時水圧がかからない箇所（散水栓先端等）</SvgText>
        </G>
      )}
      <Line x1={left} y1={112} x2={left + w} y2={112} stroke={C.dark} strokeWidth={1.4} strokeDasharray="3 2" />
      <SvgText x={x} y={110} fontSize={7} fill={C.dark} textAnchor="middle">越流面</SvgText>
      <Arrow x1={x + w / 2 - 6} y1={110} x2={x + w / 2 - 6} y2={64} color={C.orange} w={1.4} />
      <SvgText x={x} y={H - 10} fontSize={compact ? 8 : 9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
        {compact ? '' : '⚠ 越流面より150mm以上高い位置に設置し水没させない'}
      </SvgText>
    </G>
  );
}

/* ============================================================
 * 4. 耐寒性能試験（零下20℃±2℃・1時間保持）
 * ========================================================== */
export function FreezeTestDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.78} title={title}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Rect x={44} y={16} width={22} height={90} rx={11} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} />
        <Rect x={50} y={60} width={10} height={40} rx={5} fill={C.blue} />
        <Circle cx={55} cy={106} r={13} fill={C.blue} />
        <SvgText x={55} y={14} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">零下20℃±2℃</SvgText>
        <SvgText x={55} y={138} fontSize={8.5} fill={C.dark} textAnchor="middle">低温環境</SvgText>

        <Circle cx={108} cy={60} r={18} fill="none" stroke={C.dark} strokeWidth={1.8} />
        <Line x1={108} y1={60} x2={108} y2={48} stroke={C.dark} strokeWidth={1.6} />
        <Line x1={108} y1={60} x2={117} y2={64} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={108} y={88} fontSize={8.5} fill={C.dark} textAnchor="middle">1時間保持</SvgText>

        <Arrow x1={132} y1={60} x2={168} y2={60} color={C.orange} w={2.2} />
        <SvgText x={150} y={48} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">通常の使用状態に戻す</SvgText>

        <Rect x={172} y={30} width={118} height={100} fill="#F1F8F2" stroke={C.green} strokeWidth={1.6} rx={6} />
        <SvgText x={231} y={46} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">通水して確認（該当するもの）</SvgText>
        {['耐圧性能', '水撃限界性能', '逆流防止性能', '負圧破壊性能'].map((t, i) => (
          <SvgText key={t} x={182} y={62 + i * 16} fontSize={8} fill={C.dark}>✓ {t}</SvgText>
        ))}

        <SvgText x={150} y={158} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          ⚠ 「-20℃×1時間」の数値を正確に覚える
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 寒冷地の凍結防止（埋設深さ・保温・水抜き）
 * ========================================================== */
export function FreezeProtectionCrossSection({ title }: { title?: string }) {
  const gl = 42;
  return (
    <Wrap ratio={1.72} title={title}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Rect x={10} y={gl} width={280} height={100} fill="#EFEBE4" />
        <Line x1={10} y1={gl} x2={290} y2={gl} stroke={C.dark} strokeWidth={2.2} />
        <SvgText x={16} y={gl - 8} fontSize={9} fill={C.gray}>地表面</SvgText>
        <Line x1={10} y1={gl + 60} x2={290} y2={gl + 60} stroke={C.blue} strokeWidth={1.4} strokeDasharray="5 3" />
        <SvgText x={240} y={gl + 56} fontSize={8} fill={C.blue} fontWeight="bold">凍結深度</SvgText>

        {/* 埋設管（凍結深度より深い） */}
        <Circle cx={70} cy={gl + 80} r={11} fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={70} y={gl + 84} fontSize={7.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">管</SvgText>
        <Arrow x1={70} y1={gl} x2={70} y2={gl + 69} color={C.green} w={1.6} />
        <SvgText x={76} y={gl + 30} fontSize={8} fill={C.green} fontWeight="bold">深く埋める</SvgText>

        {/* 保温材で被覆した露出配管 */}
        <Rect x={128} y={gl - 30} width={52} height={14} rx={7} fill="#FFE0B2" stroke={C.orange} strokeWidth={1.6} />
        <SvgText x={154} y={gl - 38} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">保温材で被覆（包む）</SvgText>
        <Line x1={154} y1={gl - 23} x2={154} y2={gl + 10} stroke={C.gray} strokeWidth={5} />

        {/* 水抜き栓 */}
        <Rect x={210} y={gl + 30} width={20} height={20} fill="#FFFFFF" stroke={C.red} strokeWidth={1.8} rx={3} />
        <SvgText x={220} y={gl + 22} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">水抜き栓</SvgText>
        <Arrow x1={220} y1={gl + 50} x2={220} y2={gl + 76} color={C.red} w={1.8} />
        <SvgText x={226} y={gl + 70} fontSize={7.5} fill={C.red}>抜く</SvgText>
        <SvgText x={220} y={gl + 96} fontSize={7} fill={C.gray} textAnchor="middle">排水口は水没させない</SvgText>

        <SvgText x={150} y={158} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 「深く埋める」「包む」「抜く」の3本柱
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. 耐久性能試験（10万回の開閉サイクル）
 * ========================================================== */
export function DurabilityCycleDiagram({ cycles = '10万回', title }: { cycles?: string; title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Circle cx={90} cy={72} r={44} fill="none" stroke={C.blue} strokeWidth={6} strokeDasharray="10 7" />
        <Polygon points="128,34 138,46 118,46" fill={C.blue} />
        <Rect x={68} y={54} width={44} height={36} fill="#FFFFFF" stroke={C.dark} strokeWidth={2} rx={6} />
        <Circle cx={90} cy={72} r={10} fill="none" stroke={C.dark} strokeWidth={2.4} />
        <Line x1={90} y1={72} x2={98} y2={64} stroke={C.red} strokeWidth={2.4} />
        <SvgText x={90} y={112} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">弁（減圧弁・逆止弁・電磁弁等）</SvgText>
        <SvgText x={90} y={18} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">自動的に開閉を繰り返す</SvgText>

        <Rect x={168} y={28} width={118} height={38} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} rx={6} />
        <SvgText x={227} y={45} fontSize={15} fill={C.orange} fontWeight="bold" textAnchor="middle">{cycles}</SvgText>
        <SvgText x={227} y={60} fontSize={8} fill={C.dark} textAnchor="middle">開閉操作を繰り返す</SvgText>
        <Arrow x1={160} y1={48} x2={166} y2={48} color={C.orange} w={2} />

        <Rect x={168} y={74} width={118} height={56} fill="#F1F8F2" stroke={C.green} strokeWidth={1.8} rx={6} />
        <SvgText x={227} y={90} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">試験後に確認</SvgText>
        <SvgText x={178} y={106} fontSize={8} fill={C.dark}>耐圧・水撃限界</SvgText>
        <SvgText x={178} y={120} fontSize={8} fill={C.dark}>逆流防止 等を保持</SvgText>

        <SvgText x={150} y={154} fontSize={9.5} fill={C.red} textAnchor="middle" fontWeight="bold">
          ⚠ 給水栓・止水栓（手動・低頻度）は対象外
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 浸出性能試験（試験水への接触→濃度分析→判定値）
 * ========================================================== */
export function LeachingTestDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.78} title={title}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        {/* ビーカーと試料 */}
        <Path d="M 36 30 L 36 110 Q 36 122 48 122 L 96 122 Q 108 122 108 110 L 108 30" fill="none" stroke={C.dark} strokeWidth={2.4} />
        <Rect x={38} y={70} width={68} height={50} fill="#E1F5FE" opacity={0.85} />
        <SvgText x={72} y={16} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">浸出用液（試験水）</SvgText>
        <Rect x={58} y={84} width={28} height={22} fill="#90A4AE" stroke={C.dark} strokeWidth={1.6} rx={3} />
        <SvgText x={72} y={134} fontSize={7.5} fill={C.dark} textAnchor="middle">給水用具・部材</SvgText>
        <Circle cx={66} cy={80} r={2.2} fill={C.orange} /><Circle cx={80} cy={76} r={1.8} fill={C.orange} /><Circle cx={74} cy={86} r={1.6} fill={C.orange} />
        <SvgText x={72} y={150} fontSize={7.5} fill={C.gray} textAnchor="middle">一定時間 接触させる</SvgText>

        <Arrow x1={116} y1={80} x2={148} y2={80} color={C.orange} w={2.2} />
        <SvgText x={132} y={68} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">分析</SvgText>

        {/* 濃度バーと判定値 */}
        <SvgText x={226} y={18} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">浸出した物質の濃度</SvgText>
        <Line x1={160} y1={100} x2={290} y2={100} stroke={C.dark} strokeWidth={1.8} />
        <Rect x={160} y={60} width={46} height={40} fill={C.green} opacity={0.75} rx={3} />
        <SvgText x={183} y={112} fontSize={7.5} fill={C.dark} textAnchor="middle">末端以外</SvgText>
        <Rect x={214} y={46} width={46} height={54} fill={C.blue} opacity={0.75} rx={3} />
        <SvgText x={237} y={112} fontSize={7.5} fill={C.dark} textAnchor="middle">末端給水用具</SvgText>
        <Line x1={160} y1={40} x2={290} y2={40} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 3" />
        <SvgText x={265} y={36} fontSize={7.5} fill={C.red} fontWeight="bold">判定値（末端はより厳しい）</SvgText>

        <SvgText x={150} y={158} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 飲用に供する水が接触する部分が対象
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. 電食（迷走電流腐食）と排流法
 * ========================================================== */
export function StrayCurrentCorrosionDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Line x1={10} y1={24} x2={290} y2={24} stroke={C.dark} strokeWidth={5} />
        <Line x1={10} y1={34} x2={290} y2={34} stroke={C.dark} strokeWidth={5} />
        <SvgText x={150} y={14} fontSize={9} fill={C.dark} textAnchor="middle" fontWeight="bold">直流電気鉄道のレール</SvgText>

        <Rect x={16} y={90} width={268} height={14} fill="#90A4AE" stroke={C.dark} strokeWidth={1.6} rx={3} />
        <SvgText x={150} y={116} fontSize={8} fill={C.gray} textAnchor="middle">埋設金属管</SvgText>

        <Path d="M 70 34 Q 70 60 90 90" stroke={C.orange} strokeWidth={2} fill="none" strokeDasharray="4 3" />
        <Polygon points="86,86 94,90 86,96" fill={C.orange} />
        <SvgText x={54} y={60} fontSize={7.5} fill={C.orange} fontWeight="bold">流入（腐食しにくい）</SvgText>

        <Path d="M 210 104 Q 210 128 230 140" stroke={C.red} strokeWidth={2.4} fill="none" />
        <Polygon points="226,136 236,140 228,146" fill={C.red} />
        <Circle cx={210} cy={100} r={9} fill="none" stroke={C.red} strokeWidth={2.2} />
        <SvgText x={210} y={158} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">流出部で急速に腐食</SvgText>

        <Path d="M 230 140 Q 260 120 260 34" stroke={C.green} strokeWidth={1.8} fill="none" strokeDasharray="5 3" />
        <Polygon points="256,42 260,32 264,42" fill={C.green} />
        <SvgText x={272} y={90} fontSize={7.5} fill={C.green} fontWeight="bold">排流線でレールへ戻す（排流法）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 9. 給水管の埋設・防護（深さ／明示／可とう継手／防護）
 * ========================================================== */
export function BuriedPipeDepthDiagram({
  mode,
  title,
}: { mode: 'depth' | 'marking' | 'flexJoint' | 'protection'; title?: string }) {
  const gl = 40;
  return (
    <Wrap ratio={1.74} title={title}>
      <Svg viewBox="0 0 300 170" width="100%" height="100%">
        <Rect x={10} y={gl} width={280} height={100} fill="#EFEBE4" />
        <Line x1={10} y1={gl} x2={290} y2={gl} stroke={C.dark} strokeWidth={2.2} />
        <SvgText x={16} y={gl - 8} fontSize={9} fill={C.gray}>地表面（公道）</SvgText>

        {mode === 'depth' && (
          <G>
            <Circle cx={150} cy={gl + 76} r={12} fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} />
            <Arrow x1={60} y1={gl} x2={60} y2={gl + 76} color={C.red} w={1.8} />
            <SvgText x={66} y={gl + 40} fontSize={9} fill={C.red} fontWeight="bold">公道内 1.2m以上</SvgText>
            <SvgText x={66} y={gl + 52} fontSize={7.5} fill={C.gray}>（やむを得ない場合0.6m）</SvgText>
            <Rect x={200} y={gl + 60} width={70} height={28} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.6} rx={4} />
            <SvgText x={235} y={gl + 48} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">宅地内 0.3m以上</SvgText>
            <SvgText x={150} y={156} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 最終的には道路管理者の指示による</SvgText>
          </G>
        )}

        {mode === 'marking' && (
          <G>
            <Circle cx={150} cy={gl + 70} r={12} fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} />
            <Rect x={60} y={gl + 24} width={180} height={8} fill={C.blue} />
            <SvgText x={150} y={gl + 20} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">明示シート（水道は青色）</SvgText>
            <Rect x={138} y={gl + 60} width={24} height={20} fill={C.blue} opacity={0.5} />
            <SvgText x={150} y={gl + 96} fontSize={7.5} fill={C.gray} textAnchor="middle">明示テープ（管に巻付け）</SvgText>
            <SvgText x={150} y={156} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 他工事による誤掘削（損傷）を防ぐ</SvgText>
          </G>
        )}

        {mode === 'flexJoint' && (
          <G>
            <Rect x={170} y={gl} width={60} height={100} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.8} />
            <SvgText x={200} y={gl + 16} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">構造物（基礎・壁）</SvgText>
            <Line x1={60} y1={gl + 76} x2={176} y2={gl + 76} stroke={C.gray} strokeWidth={10} />
            <Rect x={176} y={gl + 68} width={58} height={16} fill="none" stroke={C.orange} strokeWidth={1.8} strokeDasharray="3 2" />
            <SvgText x={205} y={gl + 60} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">さや管（すき間）</SvgText>
            <Line x1={234} y1={gl + 76} x2={270} y2={gl + 76} stroke={C.gray} strokeWidth={10} />
            <Line x1={234} y1={gl + 70} x2={244} y2={gl + 82} stroke={C.green} strokeWidth={4} />
            <Line x1={244} y1={gl + 70} x2={254} y2={gl + 82} stroke={C.green} strokeWidth={4} />
            <SvgText x={244} y={gl + 100} fontSize={7.5} fill={C.green} fontWeight="bold" textAnchor="middle">可とう継手（変位を吸収）</SvgText>
            <SvgText x={150} y={156} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 直接固着させず「逃げ」を作る</SvgText>
          </G>
        )}

        {mode === 'protection' && (
          <G>
            <Rect x={90} y={gl - 26} width={120} height={14} fill={C.gray} rx={2} />
            <SvgText x={150} y={gl - 30} fontSize={7.5} fill={C.dark} textAnchor="middle" fontWeight="bold">車両荷重・外力</SvgText>
            <Arrow x1={110} y1={gl - 10} x2={110} y2={gl + 2} color={C.red} w={1.6} />
            <Arrow x1={190} y1={gl - 10} x2={190} y2={gl + 2} color={C.red} w={1.6} />
            <Rect x={70} y={gl + 60} width={160} height={24} fill="none" stroke={C.orange} strokeWidth={2} strokeDasharray="4 2" rx={10} />
            <Circle cx={150} cy={gl + 72} r={10} fill="#90A4AE" stroke={C.dark} strokeWidth={1.6} />
            <SvgText x={150} y={gl + 50} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">さや管・防護コンクリート</SvgText>
            <SvgText x={150} y={156} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 外力を受ける箇所は必ず防護する</SvgText>
          </G>
        )}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 10. ライニング鋼管の管端・穿孔部の防食（防食コア／管端防食継手）
 * ========================================================== */
export function PipeEndCorrosionDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">ライニング鋼管の弱点＝「切り口」</SvgText>

        {/* 問題：管端露出 */}
        <Rect x={16} y={34} width={120} height={28} fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} />
        <Rect x={20} y={38} width={112} height={20} fill="#E1F5FE" />
        <Rect x={124} y={34} width={12} height={28} fill={C.red} />
        <SvgText x={76} y={28} fontSize={7.5} fill={C.blue} fontWeight="bold">内面ライニング（耐食）</SvgText>
        <SvgText x={130} y={76} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">切断面で鋼が露出</SvgText>
        <SvgText x={76} y={92} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">→ 腐食・赤水の原因</SvgText>

        <Arrow x1={150} y1={48} x2={178} y2={48} color={C.orange} w={2.2} />
        <SvgText x={164} y={38} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">対策</SvgText>

        {/* 対策：防食コア／管端防食継手 */}
        <Rect x={186} y={34} width={98} height={28} fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} />
        <Rect x={190} y={38} width={90} height={20} fill="#E1F5FE" />
        <Rect x={266} y={30} width={22} height={36} fill="none" stroke={C.green} strokeWidth={2.4} rx={4} />
        <SvgText x={277} y={22} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">防食コア／管端防食継手</SvgText>
        <SvgText x={235} y={76} fontSize={7.5} fill={C.green} fontWeight="bold" textAnchor="middle">露出面を被覆し保護</SvgText>

        {/* サドル分水栓の穿孔部 */}
        <SvgText x={150} y={104} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">分岐（穿孔）部も同じ弱点</SvgText>
        <Line x1={40} y1={130} x2={260} y2={130} stroke={C.gray} strokeWidth={10} />
        <Rect x={138} y={112} width={24} height={14} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} rx={3} />
        <Circle cx={150} cy={130} r={5} fill={C.red} />
        <SvgText x={150} y={150} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">⚠ 穿孔部には防食コアを必ず装着する</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 11. ポリエチレンスリーブによる防食（連続被覆の重要性）
 * ========================================================== */
export function SleeveContinuityDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">ポリエチレンスリーブによる防食</SvgText>

        <SvgText x={90} y={32} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">○ 連続被覆（正しい）</SvgText>
        <Rect x={30} y={40} width={120} height={26} rx={13} fill="none" stroke={C.green} strokeWidth={4} />
        <Rect x={36} y={46} width={108} height={14} rx={7} fill="#90A4AE" />
        <SvgText x={90} y={78} fontSize={7.5} fill={C.dark} textAnchor="middle">土壌との接触を完全に遮断</SvgText>

        <SvgText x={220} y={32} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">× 破れ・すき間（誤り）</SvgText>
        <Path d="M 160 40 Q 190 38 205 48 L 215 38 Q 230 42 240 52 Q 250 58 280 40" fill="none" stroke={C.red} strokeWidth={4} />
        <Rect x={166} y={46} width={108} height={14} rx={7} fill="#90A4AE" />
        <Circle cx={212} cy={53} r={5} fill={C.red} />
        <SvgText x={220} y={78} fontSize={7.5} fill={C.red} textAnchor="middle" fontWeight="bold">破れた部分に腐食が集中</SvgText>

        <Line x1={150} y1={30} x2={150} y2={90} stroke={C.light} strokeWidth={1} strokeDasharray="3 3" />
        <SvgText x={150} y={120} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 重ね合わせ部を確実に固定し、破損させない</SvgText>
        <SvgText x={150} y={142} fontSize={8.5} fill={C.gray} textAnchor="middle">対象：ダクタイル鋳鉄管等の外面（管内には挿入しない）</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 12. 配水管からの分岐（サドル分水栓／割T字管）
 * ========================================================== */
export function BranchTapDiagram({ type, title }: { type: 'saddle' | 'splitTee'; title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Rect x={16} y={70} width={268} height={32} fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} rx={4} />
        <SvgText x={150} y={120} fontSize={8.5} fill={C.dark} textAnchor="middle" fontWeight="bold">配水管（不断水で穿孔）</SvgText>

        {type === 'saddle' ? (
          <G>
            <Path d="M 118 70 Q 118 42 150 42 Q 182 42 182 70" fill="none" stroke={C.blue} strokeWidth={8} />
            <SvgText x={150} y={30} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">サドル分水栓（取付バンド）</SvgText>
            <Rect x={140} y={10} width={20} height={16} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} />
            <Line x1={150} y1={26} x2={150} y2={42} stroke={C.dark} strokeWidth={4} />
            <Circle cx={150} cy={86} r={5} fill={C.green} />
            <SvgText x={150} y={148} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">比較的小口径の分岐に用いる</SvgText>
          </G>
        ) : (
          <G>
            <Path d="M 110 70 L 110 54 Q 110 40 150 40 Q 190 40 190 54 L 190 70" fill="none" stroke={C.purple} strokeWidth={8} />
            <Path d="M 110 102 L 110 118 Q 110 132 150 132 Q 190 132 190 118 L 190 102" fill="none" stroke={C.purple} strokeWidth={8} />
            <SvgText x={150} y={30} fontSize={8.5} fill={C.purple} fontWeight="bold" textAnchor="middle">割T字管（二つ割で抱き込む）</SvgText>
            {[120, 180].map((x, i) => (
              <Line key={i} x1={x} y1={44} x2={x} y2={128} stroke={C.dark} strokeWidth={2} strokeDasharray="2 2" />
            ))}
            <SvgText x={150} y={148} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">大口径の分岐・確実な固定に用いる</SvgText>
          </G>
        )}
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 13. 停滞水（死水）対策
 * ========================================================== */
export function StagnantWaterDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.82} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <Line x1={16} y1={60} x2={284} y2={60} stroke={C.blue} strokeWidth={9} />
        <Arrow x1={26} y1={60} x2={60} y2={60} color={C.blue} w={2} />
        <SvgText x={60} y={46} fontSize={8} fill={C.blue} fontWeight="bold">通水中（新しい水）</SvgText>

        <Line x1={150} y1={60} x2={150} y2={118} stroke={C.gray} strokeWidth={9} />
        <Rect x={132} y={100} width={36} height={30} fill="#CFD8DC" stroke={C.dark} strokeWidth={1.6} rx={4} />
        <SvgText x={150} y={120} fontSize={7} fill={C.dark} textAnchor="middle">行き止まり</SvgText>
        <Circle cx={150} cy={88} r={14} fill={C.gray} opacity={0.45} />
        <SvgText x={150} y={92} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">停滞水</SvgText>
        <SvgText x={150} y={150} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">塩素減少・細菌増殖・異臭味</SvgText>

        <Line x1={220} y1={60} x2={220} y2={100} stroke={C.gray} strokeWidth={9} />
        <Polygon points="212,100 228,100 220,114" fill={C.orange} />
        <SvgText x={220} y={22} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">使用前に十分排水（捨て水）</SvgText>

        <SvgText x={150} y={10} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">停滞水（死水）対策</SvgText>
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
