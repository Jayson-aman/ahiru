import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle, Rect, Text as SvgText, Polygon, G, Ellipse } from 'react-native-svg';
import { Arrow } from './ZukaiSvg';

/** 給水装置工事主任技術者「給水装置工事法」専用のカラーパレット */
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
 * 1. 配水管からの分岐の離隔（30cmルール）
 * ========================================================== */
export function BranchClearanceDiagram({ title }: { title?: string }) {
  const y = 70;
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">配水管への取付口の離隔</SvgText>
        <Rect x={10} y={y - 10} width={280} height={20} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={4} />
        <SvgText x={16} y={y - 16} fontSize={8} fill={C.gray}>配水管</SvgText>
        {/* 既設の分岐 */}
        <Line x1={55} y1={y - 10} x2={55} y2={y - 34} stroke={C.gray} strokeWidth={4} />
        <SvgText x={55} y={y - 40} fontSize={8} fill={C.gray} textAnchor="middle">既設の分岐</SvgText>
        {/* 継手端面 */}
        <Line x1={150} y1={y - 10} x2={150} y2={y + 10} stroke={C.dark} strokeWidth={3} strokeDasharray="2 2" />
        <SvgText x={150} y={y + 24} fontSize={8} fill={C.dark} textAnchor="middle">継手端面</SvgText>
        {/* 新設の分岐 */}
        <Line x1={225} y1={y - 10} x2={225} y2={y - 34} stroke={C.red} strokeWidth={4} />
        <SvgText x={225} y={y - 40} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">新設の分岐</SvgText>
        {/* 離隔の矢印 */}
        <Arrow x1={62} y1={y - 28} x2={150} y2={y - 28} color={C.orange} w={1.6} />
        <Arrow x1={150} y1={y - 28} x2={62} y2={y - 28} color={C.orange} w={1.6} />
        <SvgText x={106} y={y - 32} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">30cm以上</SvgText>
        <Arrow x1={162} y1={y - 28} x2={218} y2={y - 28} color={C.orange} w={1.6} />
        <Arrow x1={218} y1={y - 28} x2={162} y2={y - 28} color={C.orange} w={1.6} />
        <SvgText x={190} y={y - 32} fontSize={8} fill={C.orange} textAnchor="middle" fontWeight="bold">30cm以上</SvgText>
        <SvgText x={150} y={120} fontSize={9.5} fill={C.dark} textAnchor="middle">
          分岐口径は配水管の口径より小さくする
        </SvgText>
        <SvgText x={150} y={140} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 他の分岐・継手端面からいずれも30cm以上離す
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 2. サドル付分水栓の取付け
 * ========================================================== */
export function SaddleTapDiagram({ title }: { title?: string }) {
  const cx = 150, cy = 90, r = 48;
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 165" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">サドル付分水栓の取付け位置</SvgText>
        <Circle cx={cx} cy={cy} r={r} fill="#ECEFF1" stroke={C.dark} strokeWidth={3} />
        <SvgText x={cx} y={cy + 4} fontSize={9} fill={C.gray} textAnchor="middle">配水管</SvgText>
        {/* サドル（管頂部・正しい） */}
        <Rect x={cx - 18} y={cy - r - 14} width={36} height={18} fill={C.green} opacity={0.85} rx={4} />
        <SvgText x={cx} y={cy - r - 20} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">○管軸頂部</SvgText>
        {/* ボルト4箇所・均等締付けの矢印 */}
        {[{ x: cx - 22, y: cy - r - 4 }, { x: cx + 22, y: cy - r - 4 }].map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={3.4} fill={C.dark} />
        ))}
        <Path d={`M ${cx - 30} ${cy - r - 22} A 10 10 0 0 1 ${cx - 14} ${cy - r - 26}`} stroke={C.blue} strokeWidth={1.6} fill="none" />
        <Path d={`M ${cx + 30} ${cy - r - 22} A 10 10 0 0 0 ${cx + 14} ${cy - r - 26}`} stroke={C.blue} strokeWidth={1.6} fill="none" />
        <SvgText x={cx} y={cy - r - 32} fontSize={8} fill={C.blue} textAnchor="middle">上下左右 均等に締付け</SvgText>
        {/* 誤り：側面・管底 */}
        <G>
          <Rect x={cx + r - 6} y={cy - 10} width={18} height={20} fill={C.red} opacity={0.5} rx={3} />
          <SvgText x={cx + r + 14} y={cy - 16} fontSize={8} fill={C.red} fontWeight="bold">×側面</SvgText>
        </G>
        <G>
          <Rect x={cx - 9} y={cy + r - 10} width={18} height={14} fill={C.red} opacity={0.5} rx={3} />
          <SvgText x={cx} y={cy + r + 24} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">×管底（土砂を吸込む）</SvgText>
        </G>
        <SvgText x={150} y={156} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 管軸頂部に取付け、ボルトは均等に数回で締付け
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 3. 割T字管による不断水分岐
 * ========================================================== */
export function WariTDiagram({ title }: { title?: string }) {
  const cx = 150, cy = 80, r = 42;
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 156" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">割T字管の取付け（配水管の管軸水平部）</SvgText>
        <Circle cx={cx} cy={cy} r={r} fill="#ECEFF1" stroke={C.dark} strokeWidth={3} />
        {/* 水平に挟み込む2分割体 */}
        <Path d={`M ${cx - r - 14} ${cy - 10} L ${cx - r + 6} ${cy - 10} L ${cx - r + 6} ${cy + 10} L ${cx - r - 14} ${cy + 10} Z`} fill={C.blue} opacity={0.3} stroke={C.blue} strokeWidth={1.6} />
        <Path d={`M ${cx + r - 6} ${cy - 10} L ${cx + r + 14} ${cy - 10} L ${cx + r + 14} ${cy + 10} L ${cx + r - 6} ${cy + 10} Z`} fill={C.blue} opacity={0.3} stroke={C.blue} strokeWidth={1.6} />
        <Line x1={cx - r - 8} y1={cy} x2={cx + r + 8} y2={cy} stroke={C.blue} strokeWidth={3} strokeDasharray="5 3" />
        <SvgText x={cx} y={cy - r - 10} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">管軸水平部に中心を合わせる</SvgText>
        {/* ボルト締結（挟み込み） */}
        <Circle cx={cx - r - 4} cy={cy - 8} r={2.6} fill={C.dark} />
        <Circle cx={cx - r - 4} cy={cy + 8} r={2.6} fill={C.dark} />
        <Circle cx={cx + r + 4} cy={cy - 8} r={2.6} fill={C.dark} />
        <Circle cx={cx + r + 4} cy={cy + 8} r={2.6} fill={C.dark} />
        <SvgText x={cx} y={cy + r + 24} fontSize={8.5} fill={C.dark} textAnchor="middle">配水管を切断せず挟み込んでボルト締結</SvgText>
        <SvgText x={150} y={148} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 不断水のまま取付け、穿孔前に水密試験を行う
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 4. サドル付分水栓と割T字管の口径による使い分け
 * ========================================================== */
export function SaddleVsWariTCompare({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">小口径の分岐</SvgText>
        <Circle cx={75} cy={74} r={30} fill="#ECEFF1" stroke={C.dark} strokeWidth={2.4} />
        <Rect x={60} y={32} width={30} height={14} fill={C.blue} opacity={0.85} rx={3} />
        <SvgText x={75} y={116} fontSize={9} fill={C.blue} fontWeight="bold" textAnchor="middle">サドル付分水栓</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">大口径の分岐</SvgText>
        <Circle cx={225} cy={74} r={44} fill="#ECEFF1" stroke={C.dark} strokeWidth={2.4} />
        <Path d="M 185 60 L 199 60 L 199 88 L 185 88 Z" fill={C.green} opacity={0.3} stroke={C.green} strokeWidth={1.6} />
        <Path d="M 251 60 L 265 60 L 265 88 L 251 88 Z" fill={C.green} opacity={0.3} stroke={C.green} strokeWidth={1.6} />
        <Line x1={181} y1={74} x2={269} y2={74} stroke={C.green} strokeWidth={2.4} strokeDasharray="5 3" />
        <SvgText x={225} y={132} fontSize={9} fill={C.green} fontWeight="bold" textAnchor="middle">割T字管</SvgText>

        <SvgText x={150} y={146} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ いずれも不断水で取付け・穿孔ができる
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 5. 防食コアの装着（ダクタイル鋳鉄管の穿孔断面）
 * ========================================================== */
export function ProtectionCoreDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 158" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">防食コアの装着（ダクタイル鋳鉄管）</SvgText>
        <Rect x={30} y={44} width={240} height={60} fill="#CFD8DC" stroke={C.dark} strokeWidth={2} />
        <Rect x={30} y={44} width={240} height={10} fill="#90A4AE" />
        <SvgText x={150} y={38} fontSize={8} fill={C.gray} textAnchor="middle">内面ライニング</SvgText>
        <Circle cx={150} cy={74} r={20} fill="#546E7A" />
        <SvgText x={150} y={122} fontSize={8} fill={C.gray} textAnchor="middle">穿孔により鋳鉄の地肌が露出</SvgText>
        <Circle cx={150} cy={74} r={13} fill={C.orange} opacity={0.85} stroke={C.dark} strokeWidth={1.6} />
        <SvgText x={150} y={77} fontSize={7} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">コア</SvgText>
        <Arrow x1={150} y1={30} x2={150} y2={56} color={C.orange} w={2} />
        <SvgText x={150} y={20} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">非金属製の防食コアを挿入機で装着</SvgText>
        <SvgText x={150} y={148} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 樹脂管には不要。ハンマで直接たたき込まない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 6. 給水管の埋設深さの比較（道路部・例外・宅地内）
 * ========================================================== */
export function BuriedDepthCompare({ title }: { title?: string }) {
  const bars = [
    { x: 30, label: '道路部（原則）', val: '1.2m以上', h: 90, col: C.blue },
    { x: 130, label: 'やむを得ない場合', val: '0.6m以上', h: 50, col: C.orange },
    { x: 230, label: '宅地内（標準）', val: '0.3m以上', h: 26, col: C.green },
  ];
  const gl = 24;
  return (
    <Wrap ratio={1.78} title={title}>
      <Svg viewBox="0 0 300 168" width="100%" height="100%">
        <Line x1={10} y1={gl} x2={290} y2={gl} stroke={C.dark} strokeWidth={2} />
        <SvgText x={16} y={gl - 6} fontSize={8} fill={C.gray}>地表面</SvgText>
        {bars.map(b => (
          <G key={b.label}>
            <Rect x={b.x - 16} y={gl} width={32} height={b.h} fill={b.col} opacity={0.22} stroke={b.col} strokeWidth={1.8} strokeDasharray="4 3" />
            <Circle cx={b.x} cy={gl + b.h - 6} r={6} fill={b.col} />
            <SvgText x={b.x} y={gl + b.h + 18} fontSize={9} fill={b.col} fontWeight="bold" textAnchor="middle">{b.val}</SvgText>
            <SvgText x={b.x} y={gl + b.h + 32} fontSize={7.5} fill={C.dark} textAnchor="middle">{b.label}</SvgText>
          </G>
        ))}
        <SvgText x={150} y={158} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 「道路1.2／例外0.6／宅地0.3」で覚える
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 7. 施工位置の記録（オフセット測定）
 * ========================================================== */
export function OffsetRecordDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">施工位置のオフセット測定</SvgText>
        <Line x1={16} y1={30} x2={16} y2={140} stroke={C.gray} strokeWidth={3} />
        <SvgText x={16} y={150} fontSize={8} fill={C.gray} textAnchor="middle">道路境界線</SvgText>
        <Rect x={220} y={30} width={60} height={60} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        <SvgText x={250} y={25} fontSize={8} fill={C.gray} textAnchor="middle">建物</SvgText>
        <Circle cx={110} cy={100} r={6} fill={C.red} />
        <SvgText x={110} y={120} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">分岐部・止水栓・メーター</SvgText>
        <Line x1={16} y1={100} x2={104} y2={100} stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 3" />
        <SvgText x={60} y={94} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">距離①</SvgText>
        <Line x1={116} y1={100} x2={220} y2={60} stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 3" />
        <SvgText x={168} y={75} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">距離②</SvgText>
        <SvgText x={150} y={152} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 不動の基準点から2方向以上測定し竣工図に記録する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 8. 水道メーターの取付姿勢・流れ方向
 * ========================================================== */
export function MeterOrientationDiagram({ title }: { title?: string }) {
  const meter = (x: number, ok: boolean, vertical: boolean) => (
    <G>
      <Rect x={x} y={44} width={70} height={36} fill="#FFFFFF" stroke={ok ? C.green : C.red} strokeWidth={2.2} rx={6}
        transform={vertical ? `rotate(90 ${x + 35} ${62})` : undefined} />
      <SvgText x={x + 35} y={66} fontSize={9} fill={ok ? C.green : C.red} textAnchor="middle" fontWeight="bold">METER</SvgText>
      {ok
        ? <Arrow x1={x - 10} y1={62} x2={x + 76} y2={62} color={C.green} w={2} />
        : vertical
          ? <Arrow x1={x + 35} y1={20} x2={x + 35} y2={38} color={C.red} w={2} />
          : <Arrow x1={x + 76} y1={62} x2={x - 10} y2={62} color={C.red} w={2} />}
    </G>
  );
  return (
    <Wrap ratio={1.95} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">○水平・矢印どおり</SvgText>
        {meter(40, true, false)}
        <SvgText x={225} y={16} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">×逆向き・垂直設置</SvgText>
        {meter(190, false, false)}
        <SvgText x={150} y={120} fontSize={9.5} fill={C.dark} textAnchor="middle">本体に表示された流れ方向の矢印に合わせる</SvgText>
        <SvgText x={150} y={140} fontSize={10} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 原則水平、矢印の向きを逆にしない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 9. 継手の接合方式（汎用パラメータ化）
 * ========================================================== */
export type JointType =
  | 'mechanical' | 'titon' | 'ts' | 'rr' | 'ef' | 'threaded'
  | 'brazing' | 'press' | 'flange' | 'innercore' | 'insulated' | 'tape';

const JOINT_TITLE: Record<JointType, string> = {
  mechanical: 'メカニカル継手（K形）の接合',
  titon: 'タイトン形継手（T形）の接合',
  ts: 'TS接合（接着接合）',
  rr: 'RR接合（ゴム輪形接合）',
  ef: '電気融着（EF）接合',
  threaded: 'ねじ接合（管端防食継手）',
  brazing: '銅管のろう付け接合',
  press: 'プレス式継手の接合',
  flange: 'フランジ接合',
  innercore: 'インナーコア＋金属継手（ポリエチレン二層管）',
  insulated: '異種金属間の絶縁接合',
  tape: '防食テープ巻き（外面防食）',
};
const JOINT_NOTE: Record<JointType, string> = {
  mechanical: '押輪をボルトで対角線状・数回に分けて均等に締付け',
  titon: 'ロックリングでゴム輪を保持し、挿し込むだけで接合',
  ts: '接着剤を両面に薄く塗布し、標線までただちに一気に挿入',
  rr: 'ゴム輪に指定の滑剤を塗布し、標線まで挿入して圧縮',
  ef: 'スクレープ＋清掃後、通電し所定の冷却時間を確保',
  threaded: 'シールテープを適量巻き、管端防食継手で鋼素地を保護',
  brazing: 'フラックス塗布→継手全体を均一に加熱→残留フラックス除去',
  press: '専用工具でOリング内蔵の継手部を圧着し、ゲージで確認',
  flange: 'ガスケットを挟み、ボルトを対角線状に数回で均等締付け',
  innercore: '管端にインナーコアを挿入してから袋ナットを締付け',
  insulated: '絶縁ワッシャー・絶縁スリーブで電気的に絶縁し電食を防止',
  tape: '工場塗装のない現場接合部の外面に重ね幅を確保して巻く',
};

function JointMiddle({ type }: { type: JointType }) {
  const cx = 150;
  switch (type) {
    case 'mechanical':
      return (
        <G>
          <Rect x={118} y={44} width={64} height={66} fill="#ECEFF1" stroke={C.dark} strokeWidth={2.4} rx={6} />
          <Ellipse cx={cx} cy={77} rx={10} ry={22} fill={C.dark} opacity={0.85} />
          {[52, 102].map(y => (
            <G key={y}>
              <Circle cx={124} cy={y} r={3.4} fill={C.gray} />
              <Circle cx={176} cy={y} r={3.4} fill={C.gray} />
              <Line x1={124} y1={y} x2={176} y2={y} stroke={C.gray} strokeWidth={1.4} strokeDasharray="2 2" />
            </G>
          ))}
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">押輪＋ボルト</SvgText>
        </G>
      );
    case 'titon':
      return (
        <G>
          <Rect x={118} y={44} width={64} height={66} fill="#ECEFF1" stroke={C.dark} strokeWidth={2.4} rx={6} />
          <Ellipse cx={cx} cy={77} rx={10} ry={22} fill={C.dark} opacity={0.85} />
          <Ellipse cx={cx} cy={77} rx={18} ry={30} fill="none" stroke={C.green} strokeWidth={1.6} strokeDasharray="3 2" />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">ロックリング</SvgText>
          <Arrow x1={210} y1={77} x2={184} y2={77} color={C.green} w={2} />
        </G>
      );
    case 'ts':
      return (
        <G>
          <Rect x={122} y={56} width={56} height={44} fill={C.orange} opacity={0.35} stroke={C.orange} strokeWidth={1.8} />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">接着剤（両面に薄く）</SvgText>
          <Line x1={cx} y1={60} x2={cx} y2={96} stroke={C.red} strokeWidth={1.4} strokeDasharray="2 2" />
          <SvgText x={cx} y={112} fontSize={7.5} fill={C.red}>標線</SvgText>
        </G>
      );
    case 'rr':
      return (
        <G>
          <Rect x={118} y={50} width={64} height={56} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={6} />
          <Ellipse cx={cx} cy={78} rx={9} ry={18} fill={C.dark} opacity={0.85} />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">ゴム輪（滑剤使用）</SvgText>
          <Arrow x1={200} y1={78} x2={184} y2={78} color={C.blue} w={2} />
        </G>
      );
    case 'ef':
      return (
        <G>
          {[0, 1, 2].map(i => (
            <Ellipse key={i} cx={cx} cy={56 + i * 7} rx={26} ry={5} fill="none" stroke={C.orange} strokeWidth={2} />
          ))}
          <Line x1={cx - 10} y1={66} x2={cx - 10} y2={118} stroke={C.gray} strokeWidth={1.6} />
          <Line x1={cx + 10} y1={66} x2={cx + 10} y2={118} stroke={C.gray} strokeWidth={1.6} />
          <Rect x={cx - 24} y={118} width={48} height={18} fill="#FFFFFF" stroke={C.dark} strokeWidth={1.6} rx={3} />
          <SvgText x={cx} y={130} fontSize={7} fill={C.dark} textAnchor="middle" fontWeight="bold">EFコントローラ</SvgText>
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">コイルに通電→融着</SvgText>
        </G>
      );
    case 'threaded':
      return (
        <G>
          <Path d="M 120 50 l 8 6 l -8 6 l 8 6 l -8 6 l 8 6 l -8 6 l 8 6 l -8 6" stroke={C.gray} strokeWidth={1.6} fill="none" />
          <Path d="M 180 50 l -8 6 l 8 6 l -8 6 l 8 6 l -8 6 l 8 6 l -8 6 l 8 6 l -8 6" stroke={C.gray} strokeWidth={1.6} fill="none" />
          <Rect x={128} y={48} width={44} height={60} fill={C.orange} opacity={0.3} stroke={C.orange} strokeWidth={1.8} rx={8} />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">管端防食継手（コア内蔵）</SvgText>
        </G>
      );
    case 'brazing':
      return (
        <G>
          <Rect x={128} y={52} width={44} height={52} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={6} />
          <Path d={`M ${cx} 40 q -8 10 -8 18 q 0 8 8 10 q 8 -2 8 -10 q 0 -8 -8 -18 z`} fill={C.orange} opacity={0.9} />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.red} fontWeight="bold" textAnchor="middle">加熱＋ろう材</SvgText>
        </G>
      );
    case 'press':
      return (
        <G>
          <Rect x={122} y={50} width={56} height={56} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={6} />
          <Circle cx={cx} cy={78} r={6} fill="none" stroke={C.green} strokeWidth={2.2} />
          <Path d="M 110 50 l 14 10 M 110 106 l 14 -10" stroke={C.dark} strokeWidth={4} />
          <Path d="M 190 50 l -14 10 M 190 106 l -14 -10" stroke={C.dark} strokeWidth={4} />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.green} fontWeight="bold" textAnchor="middle">専用工具で圧着（Oリング）</SvgText>
        </G>
      );
    case 'flange':
      return (
        <G>
          <Ellipse cx={128} cy={77} rx={10} ry={34} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
          <Ellipse cx={172} cy={77} rx={10} ry={34} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
          <Rect x={146} y={60} width={8} height={34} fill={C.orange} opacity={0.6} />
          {[-24, -8, 8, 24].map(dy => (
            <G key={dy}>
              <Circle cx={128} cy={77 + dy} r={3} fill={C.gray} />
              <Circle cx={172} cy={77 + dy} r={3} fill={C.gray} />
            </G>
          ))}
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">ガスケット＋ボルト</SvgText>
        </G>
      );
    case 'innercore':
      return (
        <G>
          <Rect x={122} y={54} width={60} height={46} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={6} />
          <Rect x={132} y={62} width={14} height={30} fill={C.purple} opacity={0.7} rx={3} />
          <SvgText x={139} y={106} fontSize={7} fill={C.purple} textAnchor="middle" fontWeight="bold">コア</SvgText>
          <Circle cx={168} cy={77} r={4} fill={C.gray} />
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.purple} fontWeight="bold" textAnchor="middle">インナーコア＋袋ナット</SvgText>
        </G>
      );
    case 'insulated':
      return (
        <G>
          <Ellipse cx={128} cy={77} rx={10} ry={30} fill="#E3F2FD" stroke={C.blue} strokeWidth={2} />
          <Ellipse cx={172} cy={77} rx={10} ry={30} fill="#FFF3E0" stroke={C.orange} strokeWidth={2} />
          <Rect x={146} y={54} width={8} height={46} fill={C.purple} opacity={0.75} />
          <SvgText x={150} y={40} fontSize={8} fill={C.purple} fontWeight="bold" textAnchor="middle">絶縁ワッシャー／スリーブ</SvgText>
          <SvgText x={118} y={115} fontSize={7} fill={C.blue}>金属A</SvgText>
          <SvgText x={166} y={115} fontSize={7} fill={C.orange}>金属B</SvgText>
        </G>
      );
    case 'tape':
    default:
      return (
        <G>
          <Rect x={118} y={62} width={64} height={30} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={6} />
          {[128, 138, 148, 158, 168].map(x => (
            <Line key={x} x1={x} y1={58} x2={x + 10} y2={96} stroke={C.orange} strokeWidth={3} opacity={0.75} />
          ))}
          <SvgText x={cx} y={35} fontSize={8.5} fill={C.orange} fontWeight="bold" textAnchor="middle">防食テープを重ね巻き</SvgText>
        </G>
      );
  }
}

/** 継手の接合方式を示す断面図（汎用・パラメータ化） */
export function JointCrossSection({ type, title }: { type: JointType; title?: string }) {
  return (
    <Wrap ratio={1.9} title={title ?? JOINT_TITLE[type]}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Rect x={8} y={62} width={110} height={30} fill={C.light} opacity={0.6} stroke={C.dark} strokeWidth={2} />
        <Rect x={182} y={62} width={110} height={30} fill={C.light} opacity={0.6} stroke={C.dark} strokeWidth={2} />
        <JointMiddle type={type} />
        <SvgText x={150} y={140} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ {JOINT_NOTE[type]}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 10. 継手の許容曲げ角度
 * ========================================================== */
export function BendAngleDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.green} fontWeight="bold" textAnchor="middle">許容曲げ角度内（継手で対応）</SvgText>
        <Line x1={10} y1={80} x2={75} y2={80} stroke={C.dark} strokeWidth={6} />
        <Line x1={75} y1={80} x2={140} y2={70} stroke={C.dark} strokeWidth={6} />
        <Circle cx={75} cy={80} r={6} fill={C.green} />
        <SvgText x={75} y={100} fontSize={8} fill={C.green} textAnchor="middle">わずかな角度調整</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.red} fontWeight="bold" textAnchor="middle">許容角度を超える方向変化</SvgText>
        <Line x1={160} y1={80} x2={225} y2={80} stroke={C.dark} strokeWidth={6} />
        <Line x1={225} y1={80} x2={225} y2={30} stroke={C.dark} strokeWidth={6} />
        <Rect x={213} y={66} width={24} height={24} fill={C.red} opacity={0.7} rx={4} />
        <SvgText x={225} y={100} fontSize={8} fill={C.red} textAnchor="middle" fontWeight="bold">曲管（異形管）を使用</SvgText>

        <SvgText x={150} y={134} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 直管の管体自体は曲げられない
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 11. 曲管部の不平均力と防護工
 * ========================================================== */
export function ThrustRestraintDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.86} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <SvgText x={150} y={14} fontSize={10} fill={C.dark} fontWeight="bold" textAnchor="middle">曲管部の不平均力と防護工</SvgText>
        <Line x1={30} y1={70} x2={120} y2={70} stroke={C.dark} strokeWidth={8} />
        <Line x1={120} y1={70} x2={190} y2={130} stroke={C.dark} strokeWidth={8} />
        <Arrow x1={120} y1={70} x2={150} y2={40} color={C.red} w={2.6} />
        <SvgText x={168} y={34} fontSize={9} fill={C.red} fontWeight="bold">不平均力（管を押し広げる）</SvgText>
        <Polygon points="170,80 230,80 215,120 155,120" fill="#90A4AE" stroke={C.dark} strokeWidth={1.8} />
        <SvgText x={192} y={104} fontSize={8} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">防護工</SvgText>
        <SvgText x={192} y={116} fontSize={7} fill="#FFFFFF" textAnchor="middle">（コンクリートブロック）</SvgText>
        <SvgText x={150} y={150} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 離脱防止継手の使用、又は防護工で離脱を防止
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 12. 異径継手（レジューサー）の同心形・偏心形
 * ========================================================== */
export function ReducerCompare({ title }: { title?: string }) {
  return (
    <Wrap ratio={2.0} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">同心形（中心軸を一致）</SvgText>
        <Path d="M 16 56 L 70 56 L 112 70 L 112 90 L 70 104 L 16 104 Z" fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        <Line x1={16} y1={80} x2={112} y2={80} stroke={C.blue} strokeWidth={1.4} strokeDasharray="3 2" />
        <SvgText x={64} y={122} fontSize={8} fill={C.blue}>軸を揃えて口径変化</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">偏心形（管頂・管底を揃える）</SvgText>
        <Path d="M 166 56 L 220 56 L 262 66 L 262 86 L 220 90 L 166 90 Z" fill="#ECEFF1" stroke={C.dark} strokeWidth={2} />
        <Line x1={166} y1={56} x2={262} y2={66} stroke={C.orange} strokeWidth={1.6} strokeDasharray="3 2" />
        <SvgText x={214} y={122} fontSize={8} fill={C.orange}>管頂を揃えエア溜まりを防止</SvgText>

        <SvgText x={150} y={144} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ レジューサーは口径を変化させる継手（方向は変えない）
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 13. 弁類の開閉機構（仕切弁・玉形弁・ボール弁・ダイヤフラム弁）
 * ========================================================== */
export type ValveType = 'gate' | 'globe' | 'ball' | 'diaphragm';
const VALVE_TITLE: Record<ValveType, string> = {
  gate: '仕切弁（ゲートバルブ）の開閉機構',
  globe: '玉形弁（グローブバルブ）の開閉機構',
  ball: 'ボール弁の開閉機構',
  diaphragm: 'ダイヤフラム弁の開閉機構',
};
const VALVE_NOTE: Record<ValveType, string> = {
  gate: '弁体を上下させて開閉。全開時は損失水頭が小さい',
  globe: '弁内で流れがS字に変化。損失水頭は大きいが流量調整に適する',
  ball: 'ボールを90度回転。少ない操作角で全開・全閉ができる',
  diaphragm: '可とう性の膜（ダイヤフラム）が変形して開閉。摺動部が少ない',
};

export function ValveTypeDiagram({ type, title }: { type: ValveType; title?: string }) {
  return (
    <Wrap ratio={1.9} title={title ?? VALVE_TITLE[type]}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={10} y1={80} x2={290} y2={80} stroke={C.dark} strokeWidth={6} />
        <Rect x={118} y={40} width={64} height={80} fill="#ECEFF1" stroke={C.dark} strokeWidth={2} rx={6} />
        {type === 'gate' && (
          <G>
            <Rect x={142} y={44} width={16} height={60} fill={C.blue} opacity={0.8} />
            <Arrow x1={150} y1={44} x2={150} y2={26} color={C.blue} w={2} />
            <SvgText x={150} y={20} fontSize={8} fill={C.blue} fontWeight="bold" textAnchor="middle">上下に動く弁体</SvgText>
          </G>
        )}
        {type === 'globe' && (
          <G>
            <Path d="M 118 74 L 140 74 Q 150 74 150 56 Q 150 44 165 44" stroke={C.orange} strokeWidth={4} fill="none" />
            <Path d="M 165 44 L 182 44" stroke={C.orange} strokeWidth={4} fill="none" />
            <Circle cx={150} cy={56} r={6} fill={C.orange} />
            <SvgText x={150} y={30} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">S字に流れる</SvgText>
          </G>
        )}
        {type === 'ball' && (
          <G>
            <Circle cx={150} cy={80} r={22} fill="#FFFFFF" stroke={C.green} strokeWidth={2.4} />
            <Rect x={138} y={74} width={24} height={12} fill={C.green} opacity={0.3} transform="rotate(35 150 80)" />
            <Path d="M 150 80 A 22 22 0 0 1 172 80" stroke={C.green} strokeWidth={1.4} fill="none" strokeDasharray="2 2" />
            <SvgText x={150} y={30} fontSize={8} fill={C.green} fontWeight="bold" textAnchor="middle">90度回転で全開・全閉</SvgText>
          </G>
        )}
        {type === 'diaphragm' && (
          <G>
            <Path d="M 128 70 Q 150 50 172 70" stroke={C.purple} strokeWidth={3.4} fill="none" />
            <Path d="M 128 70 Q 150 86 172 70" stroke={C.purple} strokeWidth={1.6} fill="none" strokeDasharray="3 2" />
            <SvgText x={150} y={30} fontSize={8} fill={C.purple} fontWeight="bold" textAnchor="middle">膜（ダイヤフラム）が変形</SvgText>
          </G>
        )}
        <SvgText x={150} y={140} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">⚠ {VALVE_NOTE[type]}</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 14. 逆止弁3方式の比較（スイング式・リフト式・ばね式）
 * ========================================================== */
export function CheckValveCompare({ title }: { title?: string }) {
  const panel = (x: number, label: string, col: string, draw: React.ReactNode, note: string) => (
    <G>
      <Rect x={x} y={20} width={88} height={78} fill="#FFFFFF" stroke={col} strokeWidth={1.8} rx={6} />
      <SvgText x={x + 44} y={34} fontSize={9} fill={col} fontWeight="bold" textAnchor="middle">{label}</SvgText>
      {draw}
      <SvgText x={x + 44} y={110} fontSize={7.5} fill={C.dark} textAnchor="middle">{note}</SvgText>
    </G>
  );
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        {panel(6, 'スイング式', C.blue,
          <G>
            <Line x1={30} y1={82} x2={30} y2={48} stroke={C.blue} strokeWidth={3} />
            <Path d="M 30 48 L 60 60" stroke={C.blue} strokeWidth={3} />
          </G>, '損失水頭は比較的小さい')}
        {panel(106, 'リフト式', C.orange,
          <G>
            <Line x1={150} y1={48} x2={150} y2={78} stroke={C.orange} strokeWidth={3} />
            <Circle cx={150} cy={82} r={8} fill={C.orange} opacity={0.8} />
          </G>, '自重で閉止、設置姿勢に制約')}
        {panel(206, 'ばね式', C.green,
          <G>
            <Path d="M 254 48 q 6 6 0 12 q -6 6 0 12 q 6 6 0 12" stroke={C.green} strokeWidth={2.2} fill="none" />
            <Circle cx={254} cy={84} r={7} fill={C.green} opacity={0.8} />
          </G>, 'ばねで閉止、設置姿勢の自由度が高い')}
        <SvgText x={150} y={140} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 自重に頼らないばね式ほど設置姿勢の自由度が高い
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 15. 減圧式逆流防止器
 * ========================================================== */
export function BackflowPreventerDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Line x1={10} y1={78} x2={290} y2={78} stroke={C.dark} strokeWidth={6} />
        {[80, 220].map((x, i) => (
          <G key={i}>
            <Rect x={x - 14} y={62} width={28} height={32} fill="#ECEFF1" stroke={C.blue} strokeWidth={2} rx={4} />
            <Path d={`M ${x - 8} 78 L ${x + 8} 70`} stroke={C.blue} strokeWidth={3} />
            <SvgText x={x} y={108} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">逆止弁{i + 1}</SvgText>
          </G>
        ))}
        <Rect x={108} y={48} width={84} height={60} fill="#FFF8E1" stroke={C.orange} strokeWidth={1.8} rx={6} />
        <SvgText x={150} y={40} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">中間室</SvgText>
        <Arrow x1={150} y1={94} x2={150} y2={118} color={C.orange} w={2} />
        <SvgText x={150} y={130} fontSize={7.5} fill={C.orange} fontWeight="bold" textAnchor="middle">逃し弁から排水（逆流のおそれ時）</SvgText>
        <SvgText x={150} y={20} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">二つの逆止弁＋逃し弁付き中間室</SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 16. バキュームブレーカの設置区分（大気圧式・圧力式）
 * ========================================================== */
export function VacuumBreakerCompare({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.9} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <SvgText x={75} y={16} fontSize={9.5} fill={C.orange} fontWeight="bold" textAnchor="middle">大気圧式</SvgText>
        <Line x1={10} y1={70} x2={140} y2={70} stroke={C.dark} strokeWidth={5} />
        <Rect x={58} y={48} width={14} height={22} fill={C.gray} />
        <SvgText x={65} y={44} fontSize={7} fill={C.gray} textAnchor="middle">止水栓</SvgText>
        <Circle cx={108} cy={60} r={9} fill="none" stroke={C.orange} strokeWidth={2.2} />
        <SvgText x={108} y={88} fontSize={7.5} fill={C.orange} textAnchor="middle" fontWeight="bold">止水栓の下流（常時無圧部）に設置</SvgText>

        <SvgText x={225} y={16} fontSize={9.5} fill={C.blue} fontWeight="bold" textAnchor="middle">圧力式</SvgText>
        <Line x1={160} y1={70} x2={290} y2={70} stroke={C.dark} strokeWidth={5} />
        <Circle cx={200} cy={70} r={9} fill="none" stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={225} y={88} fontSize={7.5} fill={C.blue} textAnchor="middle" fontWeight="bold">常時圧力のかかる部分にも設置可</SvgText>

        <SvgText x={150} y={134} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 逆サイホン作用による吸引・逆流を防止する
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 17. 空気弁（吸排気弁）の設置位置
 * ========================================================== */
export function AirValveDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Path d="M 16 110 L 110 50 L 190 50 L 284 110" stroke={C.dark} strokeWidth={6} fill="none" />
        <Circle cx={150} cy={50} r={14} fill="#FFFFFF" stroke={C.orange} strokeWidth={2.4} />
        <Arrow x1={150} y1={36} x2={150} y2={14} color={C.orange} w={2} />
        <SvgText x={150} y={8} fontSize={8} fill={C.orange} fontWeight="bold" textAnchor="middle">排気（空気を自動排出）</SvgText>
        <Arrow x1={150} y1={14} x2={150} y2={36} color={C.blue} w={2} />
        <SvgText x={150} y={120} fontSize={8} fill={C.blue} textAnchor="middle" fontWeight="bold">負圧時は吸気（水柱分離防止）</SvgText>
        <SvgText x={150} y={138} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 配管の高所（凸部）に設置するのが原則
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 18. ボールタップの仕組み
 * ========================================================== */
export function BallTapDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.7} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Rect x={30} y={30} width={240} height={110} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} rx={6} />
        <Line x1={30} y1={100} x2={270} y2={100} stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={276} y={104} fontSize={7} fill={C.blue}>満水位</SvgText>
        <Rect x={30} y={100} width={240} height={40} fill={C.blue} opacity={0.22} />
        <Circle cx={190} cy={100} r={14} fill="#FFFFFF" stroke={C.blue} strokeWidth={2.2} />
        <SvgText x={190} y={104} fontSize={7} fill={C.blue} fontWeight="bold" textAnchor="middle">浮球</SvgText>
        <Line x1={190} y1={86} x2={100} y2={50} stroke={C.dark} strokeWidth={2.4} />
        <Rect x={84} y={42} width={28} height={16} fill="#FFFFFF" stroke={C.orange} strokeWidth={2} rx={3} />
        <SvgText x={98} y={53} fontSize={6.5} fill={C.orange} fontWeight="bold" textAnchor="middle">弁</SvgText>
        <Arrow x1={70} y1={50} x2={84} y2={50} color={C.orange} w={1.8} />
        <SvgText x={150} y={20} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">浮球の上下動で弁を開閉し水位を一定に保つ</SvgText>
        <SvgText x={150} y={154} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 受水槽・ロータンク等の水位制御に使用
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 19. セラミックディスク弁の構造
 * ========================================================== */
export function SeramicDiskValveDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.85} title={title}>
      <Svg viewBox="0 0 300 150" width="100%" height="100%">
        <Circle cx={150} cy={74} r={44} fill="#ECEFF1" stroke={C.dark} strokeWidth={2.4} />
        <Circle cx={150} cy={74} r={30} fill="#FFFFFF" stroke={C.gray} strokeWidth={1.6} />
        <Path d="M 150 50 A 24 24 0 0 1 174 74 L 150 74 Z" fill={C.blue} opacity={0.7} />
        <Path d="M 150 50 A 24 24 0 0 0 126 74 L 150 74 Z" fill={C.orange} opacity={0.7} transform="rotate(35 150 74)" />
        <SvgText x={150} y={28} fontSize={8.5} fill={C.dark} fontWeight="bold" textAnchor="middle">2枚の円板の相対位置で開閉</SvgText>
        <Circle cx={230} cy={40} r={8} fill={C.red} opacity={0.5} />
        <SvgText x={246} y={43} fontSize={7} fill={C.red} fontWeight="bold">硬い異物のかみ込みに注意</SvgText>
        <SvgText x={150} y={134} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 耐摩耗性に優れるが、異物でディスクに傷がつくと止水不良
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 20. オーバーフロー管の役割
 * ========================================================== */
export function OverflowPipeDiagram({ title }: { title?: string }) {
  return (
    <Wrap ratio={1.75} title={title}>
      <Svg viewBox="0 0 300 160" width="100%" height="100%">
        <Rect x={40} y={30} width={160} height={100} fill="#F5F8FC" stroke={C.dark} strokeWidth={2} rx={6} />
        <Line x1={40} y1={92} x2={200} y2={92} stroke={C.blue} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={206} y={96} fontSize={7} fill={C.blue}>通常水位</SvgText>
        <Rect x={40} y={92} width={160} height={38} fill={C.blue} opacity={0.22} />
        <Line x1={40} y1={66} x2={200} y2={66} stroke={C.red} strokeWidth={1.6} strokeDasharray="4 2" />
        <SvgText x={206} y={70} fontSize={7} fill={C.red} fontWeight="bold">満水位（オーバーフロー）</SvgText>
        <Rect x={168} y={66} width={10} height={70} fill="#FFFFFF" stroke={C.red} strokeWidth={2} />
        <Line x1={178} y1={120} x2={230} y2={120} stroke={C.red} strokeWidth={3} />
        <Rect x={230} y={112} width={8} height={16} fill="none" stroke={C.gray} strokeWidth={1.4} strokeDasharray="2 2" />
        <SvgText x={234} y={140} fontSize={7} fill={C.gray} textAnchor="middle">間接排水（排水口空間）</SvgText>
        <SvgText x={150} y={20} fontSize={9.5} fill={C.dark} textAnchor="middle" fontWeight="bold">ボールタップ故障時の安全装置</SvgText>
        <SvgText x={150} y={154} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          ⚠ 排水管に直結せず、間接排水とするのが原則
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 21. 寒冷地の凍結防止（水抜き栓・不凍水栓柱・電熱ヒーター）
 * ========================================================== */
export type FrostVariant = 'suikonuki' | 'futou' | 'heater';
const FROST_TITLE: Record<FrostVariant, string> = {
  suikonuki: '水抜き栓・水抜き配管',
  futou: '不凍水栓柱・不凍給水栓',
  heater: '凍結防止用電熱ヒーター（補助的対策）',
};
export function FrostProtectionSection({ variant, title }: { variant: FrostVariant; title?: string }) {
  const gl = 36;
  return (
    <Wrap ratio={1.68} title={title ?? FROST_TITLE[variant]}>
      <Svg viewBox="0 0 300 172" width="100%" height="100%">
        <Rect x={14} y={gl} width={272} height={110} fill="#EFEBE4" />
        <Line x1={14} y1={gl} x2={286} y2={gl} stroke={C.dark} strokeWidth={2.4} />
        <SvgText x={20} y={gl - 8} fontSize={9} fill={C.gray}>地表面</SvgText>
        <Line x1={14} y1={gl + 70} x2={286} y2={gl + 70} stroke={C.blue} strokeWidth={1.4} strokeDasharray="4 3" />
        <SvgText x={20} y={gl + 66} fontSize={8} fill={C.blue}>凍結深度</SvgText>

        {variant === 'suikonuki' && (
          <G>
            <Rect x={130} y={gl + 60} width={40} height={20} fill={C.orange} opacity={0.85} rx={3} />
            <SvgText x={150} y={gl + 74} fontSize={7} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">水抜き栓</SvgText>
            <Path d={`M 150 ${gl + 80} L 220 ${gl + 100}`} stroke={C.blue} strokeWidth={3} />
            <Circle cx={220} cy={gl + 100} r={5} fill={C.blue} />
            <SvgText x={226} y={gl + 108} fontSize={7} fill={C.blue} fontWeight="bold">排水口（地下水位より高い位置）</SvgText>
            <Line x1={14} y1={gl + 95} x2={286} y2={gl + 95} stroke={C.purple} strokeWidth={1.2} strokeDasharray="2 2" />
            <SvgText x={20} y={gl + 108} fontSize={7} fill={C.purple}>地下水位</SvgText>
          </G>
        )}
        {variant === 'futou' && (
          <G>
            <Rect x={142} y={6} width={16} height={gl + 60} fill="#FFFFFF" stroke={C.dark} strokeWidth={2.2} />
            <Circle cx={150} cy={10} r={8} fill={C.orange} />
            <SvgText x={150} y={2} fontSize={7} fill={C.orange} fontWeight="bold" textAnchor="middle">ハンドル</SvgText>
            <Rect x={136} y={gl + 56} width={28} height={16} fill={C.green} opacity={0.85} rx={3} />
            <SvgText x={150} y={gl + 68} fontSize={6.5} fill="#FFFFFF" textAnchor="middle" fontWeight="bold">弁体</SvgText>
            <Arrow x1={160} y1={gl + 30} x2={178} y2={gl + 20} color={C.blue} w={1.8} />
            <SvgText x={210} y={gl + 16} fontSize={7} fill={C.blue} fontWeight="bold">閉止時は地上部の水を自動排水</SvgText>
          </G>
        )}
        {variant === 'heater' && (
          <G>
            <Line x1={60} y1={gl + 10} x2={240} y2={gl + 10} stroke={C.gray} strokeWidth={8} />
            <Path
              d={`M 60 ${gl + 10} Q 80 ${gl - 10} 100 ${gl + 10} Q 120 ${gl + 30} 140 ${gl + 10} Q 160 ${gl - 10} 180 ${gl + 10} Q 200 ${gl + 30} 220 ${gl + 10} Q 230 ${gl} 240 ${gl + 10}`}
              stroke={C.red} strokeWidth={2} fill="none"
            />
            <SvgText x={150} y={gl - 14} fontSize={8} fill={C.red} fontWeight="bold" textAnchor="middle">電熱ヒーター（露出部に巻く）</SvgText>
          </G>
        )}
        <SvgText x={150} y={164} fontSize={9.5} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {variant === 'heater' ? '⚠ 基本は深い埋設、ヒーターは補助的な対策' : '⚠ 弁体は凍結深度より深い位置に設置する'}
        </SvgText>
      </Svg>
    </Wrap>
  );
}

/* ============================================================
 * 22. 給水装置の範囲（受水槽式・直結増圧式）
 * ========================================================== */
export type ScopeVariant = 'juisou' | 'chokuketsu';
export function WaterSupplyScopeDiagram({ variant, title }: { variant: ScopeVariant; title?: string }) {
  const nodesJuisou = ['配水管', '分岐部', '水道メーター', '受水槽\nへの給水口', '受水槽', '揚水ポンプ', '高置水槽'];
  const nodesChoku = ['配水管', '逆流防止器', '直結加圧形\nポンプユニット', '水道メーター', '給水栓'];
  const nodes = variant === 'juisou' ? nodesJuisou : nodesChoku;
  const boundaryIndex = variant === 'juisou' ? 3 : nodes.length - 1;
  const n = nodes.length;
  const W = 320, boxW = Math.min(70, (W - 20 - (n - 1) * 10) / n);
  const gap = (W - 20 - n * boxW) / Math.max(1, n - 1);
  const H = 128;
  return (
    <Wrap ratio={W / H} title={title ?? (variant === 'juisou' ? '給水装置の範囲（受水槽式）' : '給水装置の範囲（直結増圧式）')}>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        {nodes.map((lab, i) => {
          const x = 10 + i * (boxW + gap);
          const inScope = i <= boundaryIndex;
          const col = inScope ? C.blue : C.gray;
          const lines = lab.split('\n');
          return (
            <G key={i}>
              <Rect x={x} y={34} width={boxW} height={48} fill={inScope ? '#E3F2FD' : '#F0F0F0'} stroke={col} strokeWidth={2} rx={5} />
              {lines.map((ln, j) => (
                <SvgText key={j} x={x + boxW / 2} y={54 + j * 11} fontSize={7.6} fill={col} fontWeight="bold" textAnchor="middle">{ln}</SvgText>
              ))}
              {i < n - 1 && <Arrow x1={x + boxW + 1} y1={58} x2={x + boxW + gap - 1} y2={58} color={C.gray} w={1.6} />}
              {i === boundaryIndex && (
                <Line x1={x + boxW + gap / 2} y1={16} x2={x + boxW + gap / 2} y2={100} stroke={C.red} strokeWidth={2} strokeDasharray="5 3" />
              )}
            </G>
          );
        })}
        <SvgText x={(boundaryIndex + 1) * (boxW + gap) / 2} y={14} fontSize={8.5} fill={C.blue} fontWeight="bold" textAnchor="middle">給水装置の範囲</SvgText>
        <SvgText x={W / 2} y={116} fontSize={9} fill={C.orange} textAnchor="middle" fontWeight="bold">
          {variant === 'juisou' ? '受水槽以下（揚水ポンプ・高置水槽等）は給水装置ではない' : '直結加圧形ポンプユニットも給水装置に含まれる'}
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
