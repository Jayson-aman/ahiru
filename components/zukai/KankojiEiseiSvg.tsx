import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/** 1級管工事施工管理技士「給排水衛生設備」専用の補助カラーパレット（既存プリミティブと共通） */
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
 * 1. 1号消火栓・2号消火栓の性能比較
 * ========================================================== */
export function FireHydrantCompare({ title }: { title?: string }) {
  const col = (x: number, label: string, pressure: string, flow: string, person: string, c: string) => (
    <G>
      <Rect x={x} y={26} width={132} height={116} fill="#FFFFFF" stroke={c} strokeWidth={1.8} rx={6} />
      <Rect x={x} y={26} width={132} height={22} fill={c} rx={6} />
      <Rect x={x} y={40} width={132} height={8} fill={c} />
      <SvgText x={x + 66} y={41} fontSize={10} fill="#FFFFFF" fontWeight="bold" textAnchor="middle">{label}</SvgText>
      <SvgText x={x + 8} y={66} fontSize={8} fill={C.dark}>放水圧力</SvgText>
      <SvgText x={x + 8} y={80} fontSize={9} fill={c} fontWeight="bold">{pressure}</SvgText>
      <SvgText x={x + 8} y={98} fontSize={8} fill={C.dark}>放水量</SvgText>
      <SvgText x={x + 8} y={112} fontSize={9} fill={c} fontWeight="bold">{flow}</SvgText>
      <SvgText x={x + 8} y={130} fontSize={8} fill={C.dark}>操作人数</SvgText>
      <SvgText x={x + 66} y={130} fontSize={9} fill={c} fontWeight="bold" textAnchor="end">{person}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 152" width="100%" height="100%">
        {col(6, '1号消火栓', '0.17〜0.7MPa', '130L/min以上', '2人以上', C.blue)}
        {col(162, '2号消火栓', '0.25〜0.7MPa', '60L/min以上', '1人で可', C.green)}
        <SvgText x={150} y={16} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">放水性能は消防法令で定められ任意に変更できない</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. 消火ポンプ（加圧送水装置）の性能試験
 * ========================================================== */
export function FirePumpPerformanceCurve({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 176" width="100%" height="100%">
        <Line x1={34} y1={140} x2={286} y2={140} stroke={C.dark} strokeWidth={1.8} />
        <Line x1={34} y1={140} x2={34} y2={20} stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={160} y={158} fontSize={9} fill={C.dark} textAnchor="middle">吐出量 →</SvgText>
        <SvgText x={14} y={76} fontSize={9} fill={C.dark} transform="rotate(-90 14 76)" textAnchor="middle">全揚程</SvgText>
        <Path d="M 40 44 Q 120 54 160 78 Q 220 110 282 134" stroke={C.blue} strokeWidth={2.6} fill="none" />
        <Circle cx={40} cy={44} r={4.5} fill={C.red} />
        <SvgText x={44} y={34} fontSize={8} fill={C.red} fontWeight="bold">締切運転</SvgText>
        <SvgText x={44} y={46} fontSize={7} fill={C.gray}>定格全揚程の140%以下</SvgText>
        <Circle cx={160} cy={78} r={4.5} fill={C.green} />
        <SvgText x={160} y={66} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">定格運転点</SvgText>
        <SvgText x={160} y={100} fontSize={7} fill={C.gray} textAnchor="middle">定格吐出量・定格全揚程</SvgText>
        <Circle cx={252} cy={122} r={4.5} fill={C.orange} />
        <SvgText x={252} y={110} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">150%運転点</SvgText>
        <SvgText x={252} y={150} fontSize={7} fill={C.gray} textAnchor="middle">定格全揚程の65%以上</SvgText>
        <SvgText x={150} y={172} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 一般の給水ポンプとは異なる専用の性能基準を満たす認定品を使う
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. 消火ポンプの呼水装置
 * ========================================================== */
export function PrimingDeviceDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.68} title={title}>
      <Svg viewBox="0 0 280 166" width="100%" height="100%">
        <Rect x={16} y={20} width={68} height={120} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={50} y={36} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">水源水面</SvgText>
        <Line x1={16} y1={44} x2={84} y2={44} stroke={C.blue} strokeWidth={1.4} strokeDasharray="4 2" />
        <Rect x={16} y={44} width={68} height={92} fill={C.blue} opacity={0.2} />
        <SvgText x={50} y={96} fontSize={8} fill={C.blue} textAnchor="middle">水源槐</SvgText>

        <Line x1={84} y1={118} x2={160} y2={118} stroke={C.gray} strokeWidth={6} />
        <Circle cx={100} cy={118} r={8} fill="none" stroke={C.red} strokeWidth={2} />
        <SvgText x={100} y={140} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">フート弁</SvgText>

        <Rect x={160} y={64} width={64} height={24} fill="#FFFFFF" stroke={C.green} strokeWidth={2} rx={4} />
        <SvgText x={192} y={80} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">消火ポンプ</SvgText>
        <SvgText x={192} y={56} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">水源水面より高い位置</SvgText>
        <Line x1={160} y1={88} x2={160} y2={118} stroke={C.gray} strokeWidth={4} />

        <Rect x={222} y={38} width={44} height={38} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.8} rx={4} />
        <SvgText x={244} y={54} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">呼水槐</SvgText>
        <SvgText x={244} y={66} fontSize={6.5} fill={C.orange} textAnchor="middle">(満水を保持)</SvgText>
        <Line x1={222} y1={57} x2={192} y2={64} stroke={C.orange} strokeWidth={1.6} strokeDasharray="3 2" />
        <SvgText x={244} y={92} fontSize={6.5} fill={C.gray} textAnchor="middle">ボールタップで自動補給</SvgText>

        <SvgText x={140} y={158} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ ポンプが水源水面より高い「押し上げでない」場合に必要
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. 消防車からの送水口・採水口（連結送水管・連結散水設備）
 * ========================================================== */
export function SendWaterInletDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        <Rect x={10} y={70} width={54} height={34} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.6} rx={4} />
        <SvgText x={37} y={91} fontSize={8} fill={C.dark} fontWeight="bold" textAnchor="middle">消防車</SvgText>
        <Arrow x1={64} y1={87} x2={96} y2={87} color={C.blue} w={2.2} />
        <SvgText x={80} y={78} fontSize={7} fill={C.blue} fontWeight="bold" textAnchor="middle">送水</SvgText>

        <Circle cx={112} cy={87} r={16} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.4} />
        <SvgText x={112} y={65} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">送水口</SvgText>
        <SvgText x={112} y={112} fontSize={6.5} fill={C.gray} textAnchor="middle">道路側・単口形/双口形</SvgText>

        <Line x1={128} y1={87} x2={230} y2={87} stroke={C.dark} strokeWidth={5} />
        <Line x1={230} y1={87} x2={230} y2={30} stroke={C.dark} strokeWidth={5} />
        {[30, 58].map(y => (
          <G key={y}>
            <Line x1={230} y1={y} x2={258} y2={y} stroke={C.dark} strokeWidth={3} />
            <Circle cx={268} cy={y} r={9} fill="none" stroke={C.green} strokeWidth={2} />
          </G>
        ))}
        <SvgText x={268} y={16} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">放水口</SvgText>
        <SvgText x={268} y={78} fontSize={6.5} fill={C.gray} textAnchor="middle">各階に設置</SvgText>

        <SvgText x={150} y={140} fontSize={9} fill={C.dark} textAnchor="middle">消防隊が送水口から送水し、各階の放水口から放水する</SvgText>
        <SvgText x={150} y={154} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 消防活動に使うため道路側など接近しやすい位置に設ける
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 補助散水栓（スプリンクラー設備の未警戒部分を補完）
 * ========================================================== */
export function AuxiliaryHoseDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        <Rect x={10} y={30} width={280} height={14} fill="#ECEFF1" stroke={C.dark} strokeWidth={1.4} />
        <SvgText x={150} y={26} fontSize={7.5} fill={C.gray} textAnchor="middle">スプリンクラー設備の水源・配管系統を共用</SvgText>
        <Line x1={60} y1={44} x2={60} y2={66} stroke={C.dark} strokeWidth={4} />
        <Circle cx={60} cy={82} r={16} fill="none" stroke={C.blue} strokeWidth={2.4} />
        <Line x1={48} y1={76} x2={72} y2={88} stroke={C.blue} strokeWidth={1.6} />
        <SvgText x={60} y={106} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">スプリンクラー</SvgText>
        <SvgText x={60} y={118} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">ヘッド(自動放水)</SvgText>

        <Line x1={210} y1={44} x2={210} y2={66} stroke={C.dark} strokeWidth={4} />
        <Rect x={186} y={66} width={48} height={40} fill="#FFFFFF" stroke={C.green} strokeWidth={2.2} rx={6} />
        <SvgText x={210} y={84} fontSize={7.5} fill={C.green} fontWeight="bold" textAnchor="middle">補助散水栓</SvgText>
        <SvgText x={210} y={96} fontSize={6.5} fill={C.green} textAnchor="middle">(人が操作)</SvgText>
        <SvgText x={210} y={120} fontSize={7.5} fill={C.dark} textAnchor="middle">未警戒部分を人の操作で補完</SvgText>

        <SvgText x={150} y={146} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ ヘッドの代替ではなく、自動消火を補う付加設備
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. パッケージ型消火設備
 * ========================================================== */
export function PackageFireUnitDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        <Rect x={60} y={30} width={180} height={76} fill="#F5F8FC" stroke={C.dark} strokeWidth={2.2} rx={8} />
        <SvgText x={150} y={46} fontSize={9} fill={C.dark} fontWeight="bold" textAnchor="middle">パッケージ型消火設備</SvgText>
        <Rect x={76} y={56} width={60} height={34} fill="#FFFFFF" stroke={C.blue} strokeWidth={1.8} rx={4} />
        <SvgText x={106} y={76} fontSize={7.5} fill={C.blue} fontWeight="bold" textAnchor="middle">消火薬剤</SvgText>
        <Path d="M 150 60 q 30 10 30 28 q 0 -8 0 -8" stroke={C.green} strokeWidth={5} fill="none" />
        <Rect x={160} y={56} width={64} height={34} fill="none" stroke={C.green} strokeWidth={1.8} rx={4} />
        <SvgText x={192} y={76} fontSize={7.5} fill={C.green} fontWeight="bold" textAnchor="middle">ホース一体</SvgText>
        <SvgText x={150} y={100} fontSize={7} fill={C.gray} textAnchor="middle">水源・加圧送水装置は不要（I型・II型の区分あり）</SvgText>

        <Rect x={16} y={118} width={268} height={30} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.6} rx={5} />
        <SvgText x={150} y={134} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">階数・延べ面積等の適用範囲が定められている</SvgText>
        <SvgText x={150} y={144} fontSize={7} fill={C.gray} textAnchor="middle">⚠ 無制限にあらゆる規模へ設置できるわけではない</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. ガス燃焼機器の給排気方式（開放式・密閉式(BF)・FF式）
 * ========================================================== */
export function GasApplianceVentTypes({ title }: { title?: string }) {
  const room = (x: number, label: string, col: string, openIn: boolean, openOut: boolean, note: string) => (
    <G>
      <Rect x={x} y={28} width={86} height={92} fill="#FAFCFE" stroke={C.dark} strokeWidth={1.6} rx={4} />
      <SvgText x={x + 43} y={20} fontSize={8.5} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      <Rect x={x + 26} y={60} width={34} height={28} fill="#FFFFFF" stroke={col} strokeWidth={1.8} rx={3} />
      <SvgText x={x + 43} y={78} fontSize={7} fill={col} fontWeight="bold" textAnchor="middle">機器</SvgText>
      {openIn ? (
        <Arrow x1={x + 8} y1={74} x2={x + 25} y2={74} color={C.blue} w={1.6} />
      ) : (
        <Line x1={x + 10} y1={56} x2={x + 10} y2={92} stroke={col} strokeWidth={3} />
      )}
      {openOut ? (
        <Arrow x1={x + 61} y1={74} x2={x + 78} y2={74} color={C.red} w={1.6} />
      ) : null}
      <SvgText x={x + 43} y={110} fontSize={6.5} fill={C.dark} textAnchor="middle">{note}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        {room(6, '開放式', C.red, true, false, '室内空気を使用\n排気も室内へ')}
        {room(106, '密閉式(BF式)', C.blue, false, false, '給排気とも\n屋外で完結')}
        {room(206, 'FF式', C.green, false, true, 'ファンで強制\n屋外給排気')}
        <SvgText x={150} y={140} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 開放式は室内の酸素を消費するため十分な換気が不可欠
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. ヒューズガス栓
 * ========================================================== */
export function FuseGasCockDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        <Line x1={16} y1={70} x2={284} y2={70} stroke={C.gray} strokeWidth={8} />
        <Rect x={118} y={48} width={64} height={44} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} rx={6} />
        <SvgText x={150} y={66} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">ヒューズ</SvgText>
        <SvgText x={150} y={78} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">ガス栓</SvgText>
        <Path d="M 200 70 L 260 70" stroke={C.gray} strokeWidth={6} strokeDasharray="6 4" />
        <Polygon points="256,60 272,70 256,80" fill={C.red} />
        <SvgText x={264} y={46} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">ホース外れ等</SvgText>
        <SvgText x={264} y={58} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">の異常流出</SvgText>
        <Circle cx={150} cy={116} r={3} fill={C.red} />
        <SvgText x={150} y={134} fontSize={8} fill={C.dark} textAnchor="middle">異常流出を検知すると自動的にガスを遮断する</SvgText>
        <SvgText x={150} y={150} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 装飾用の栓ではなく保安機能を持つガス栓
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 9. 給湯循環配管（返湯管）と循環ポンプ
 * ========================================================== */
export function CirculationReturnDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        <Rect x={16} y={54} width={54} height={48} fill="#E3F2FD" stroke={C.blue} strokeWidth={2.2} rx={5} />
        <SvgText x={43} y={82} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">貯湯槐</SvgText>
        <Line x1={70} y1={62} x2={210} y2={62} stroke={C.red} strokeWidth={5} />
        <SvgText x={140} y={54} fontSize={7.5} fill={C.red} fontWeight="bold" textAnchor="middle">給湯管(往き)</SvgText>
        <Rect x={210} y={40} width={36} height={44} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.8} rx={4} />
        <SvgText x={228} y={66} fontSize={7} fill={C.dark} fontWeight="bold" textAnchor="middle">給湯栓</SvgText>

        <Line x1={210} y1={96} x2={70} y2={96} stroke={C.purple} strokeWidth={4} />
        <SvgText x={140} y={110} fontSize={7.5} fill={C.purple} fontWeight="bold" textAnchor="middle">返湯管(循環戻り)</SvgText>
        <Circle cx={96} cy={96} r={11} fill="#FFFFFF" stroke={C.green} strokeWidth={2.2} />
        <SvgText x={96} y={99} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">P</SvgText>
        <SvgText x={96} y={122} fontSize={7} fill={C.green} fontWeight="bold" textAnchor="middle">循環ポンプ</SvgText>

        <Rect x={16} y={130} width={268} height={20} fill="#FFF3E0" stroke={C.orange} strokeWidth={1.4} rx={4} />
        <SvgText x={150} y={144} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">循環があっても加熱による膨張対策（膨張管・逃し弁）は別途必要</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 10. 消火設備の非常電源
 * ========================================================== */
export function EmergencyPowerDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 161" width="100%" height="100%">
        <Rect x={16} y={40} width={90} height={40} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={6} />
        <SvgText x={61} y={56} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">自家発電設備</SvgText>
        <SvgText x={61} y={70} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">／蓄電池設備</SvgText>
        <Arrow x1={108} y1={60} x2={150} y2={60} color={C.orange} w={2.2} />
        <SvgText x={128} y={52} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">停電時</SvgText>

        <Rect x={150} y={40} width={90} height={40} fill="#FFFFFF" stroke={C.blue} strokeWidth={2} rx={6} />
        <SvgText x={195} y={56} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">消火ポンプ</SvgText>
        <SvgText x={195} y={70} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">（加圧送水装置）</SvgText>

        <Path d="M 255 36 l 8 14 l -8 0 l 8 14" stroke={C.red} strokeWidth={2.2} fill="none" />
        <SvgText x={266} y={70} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">火災は停電</SvgText>
        <SvgText x={266} y={82} fontSize={7} fill={C.red} fontWeight="bold" textAnchor="middle">と同時発生も</SvgText>

        <Rect x={16} y={100} width={268} height={42} fill="#F5F8FC" stroke="#E3EAF2" strokeWidth={1} rx={5} />
        <SvgText x={150} y={116} fontSize={8} fill={C.dark} textAnchor="middle">停電の継続時間にかかわらず非常電源の接続が必須</SvgText>
        <SvgText x={150} y={130} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ 定期的な点検・試験運転で作動信頼性を確保</SvgText>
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
