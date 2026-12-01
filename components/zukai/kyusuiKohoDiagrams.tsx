import React from 'react';
import { View } from 'react-native';
import {
  BranchClearanceDiagram, SaddleTapDiagram, WariTDiagram, SaddleVsWariTCompare,
  ProtectionCoreDiagram, BuriedDepthCompare, OffsetRecordDiagram, MeterOrientationDiagram,
  JointCrossSection, BendAngleDiagram, ThrustRestraintDiagram, ReducerCompare,
  ValveTypeDiagram, CheckValveCompare, BackflowPreventerDiagram, VacuumBreakerCompare,
  AirValveDiagram, BallTapDiagram, SeramicDiskValveDiagram, OverflowPipeDiagram,
  FrostProtectionSection, WaterSupplyScopeDiagram,
} from './KyusuiKohoSvg';
import {
  ComparePanel, SpecTable, ThreeWayCompare, FlowSteps, PressureLossFactors,
  CorrosionCell, BuriedPipe,
} from './GasSvg';
import {
  CrossConnectionDiagram, SayakanHeaderDiagram, WaterHammerMechanism,
} from './KenchikuKyuhaisuiSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

/**
 * 給水装置工事主任技術者試験「給水装置工事法」(subject: 'koho')
 * 問題ID → SVG図解のレジストリ。MCQQuiz / MogiExam が解説表示時に参照する。
 */
export const kyusuiKohoDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 配水管からの分岐工事 =====
  ...entry(['ky-koho-001', 'ky-koho-006', 'ky-koho-206'], () => (
    <BranchClearanceDiagram title="分岐部の離隔（30cmルール）" />
  )),
  ...entry(['ky-koho-002', 'ky-koho-012', 'ky-koho-095'], () => (
    <SaddleTapDiagram title="サドル付分水栓の取付け" />
  )),
  ...entry(['ky-koho-003', 'ky-koho-171'], () => (
    <WariTDiagram title="割T字管による不断水分岐" />
  )),
  ...entry(['ky-koho-004', 'ky-koho-011'], () => (
    <FlowSteps title="穿孔時の切粉処理" steps={[
      { label: '穿孔', sub: '一定速度で' },
      { label: '排水', sub: '排水ホースで受ける' },
      { label: '濁り確認', sub: 'なくなるまで排水' },
      { label: '閉止', sub: '分水栓を閉じる' },
      { label: 'キャップ', sub: '確実に装着' },
    ]} note="⚠ 切粉を残したまま通水してはならない" />
  )),
  ...entry(['ky-koho-005'], () => (
    <ProtectionCoreDiagram title="防食コアの装着" />
  )),
  ...entry(['ky-koho-007'], () => (
    <SpecTable title="穿孔ドリルの選定" head={['条件', '対応するドリル']} rows={[
      { k: 'モルタルライニング管', v: 'モルタルライニング用の専用ドリル' },
      { k: 'エポキシ樹脂粉体塗装管', v: 'エポキシ樹脂粉体塗装用の専用ドリル' },
      { k: '分岐口径', v: '刃先径を分岐口径に適合させる' },
    ]} note="⚠ ライニングの種類に合わせてドリルを選ぶ" />
  )),
  ...entry(['ky-koho-008'], () => (
    <SpecTable title="穿孔後の水質確認" head={['項目', '基準・内容']} rows={[
      { k: '残留塩素', v: '遊離残留塩素 0.1mg/L以上（必ず検出）' },
      { k: 'におい・色', v: '異常がないことを確認' },
      { k: '濁り・味', v: '異常がないことを確認' },
    ]} note="⚠ 残留塩素が検出されない場合は通水してはならない" />
  )),
  ...entry(['ky-koho-009', 'ky-koho-099'], () => (
    <ThreeWayCompare title="管種別の分岐器具" panels={[
      { head: 'ダクタイル鋳鉄管', items: ['サドル付分水栓／割T字管', '穿孔後は防食コアが必要'] },
      { head: '硬質塩化ビニル管', items: ['樹脂管用サドル付分水栓', '防食コアは不要'] },
      { head: '配水用ポリエチレン管', items: ['EFサドル分水栓', '管種適合の金属製サドルも可'] },
    ]} note="⚠ いずれも管種に適合した器具を使用する" />
  )),
  ...entry(['ky-koho-010'], () => (
    <ComparePanel title="給水管の取出し" left={{ head: '適当', items: ['配水管から直接分岐', '異形管・弁類の直近は避ける'] }}
      right={{ head: '不適当', items: ['他の給水管からの分岐', '配水管の異形管部からの分岐'] }}
      note="⚠ 分岐は配水管から直接行う" />
  )),
  ...entry(['ky-koho-013'], () => (
    <FlowSteps title="分岐前の事前調査" steps={[
      { label: '資料調査', sub: '位置・管種・口径' },
      { label: '試験掘り', sub: '図面と現況を確認' },
      { label: '他企業立会い', sub: '近接埋設物の確認' },
      { label: '事業者へ連絡', sub: '事前協議・承認' },
    ]} note="⚠ 掘る前に調べる" />
  )),

  // ===== 埋設深さ・明示・道路工事 =====
  ...entry(['ky-koho-014'], () => (
    <BuriedDepthCompare title="給水管の埋設深さ" />
  )),
  ...entry(['ky-koho-015'], () => (
    <SpecTable title="宅地内配管の留意点" rows={[
      { k: '埋設深さ', v: '0.3m以上を標準' },
      { k: '荷重箇所', v: 'さや管・防護材で防護' },
      { k: '建物基礎下', v: '維持管理困難のため避ける' },
    ]} note="⚠ 駐車場等は荷重対策が必要" />
  )),
  ...entry(['ky-koho-016'], () => (
    <SpecTable title="埋設管の明示テープの識別色" head={['埋設物', '地色']} rows={[
      { k: '水道', v: '青色' },
      { k: 'ガス', v: '緑色' },
      { k: '工業用水', v: '白色' },
      { k: '下水', v: '茶色' },
      { k: '電話（通信）', v: '赤色' },
      { k: '電気', v: 'オレンジ色' },
    ]} note="⚠ 水道は青色で覚える" />
  )),
  ...entry(['ky-koho-017'], () => (
    <BuriedPipe title="埋設管明示シートの敷設" />
  )),
  ...entry(['ky-koho-018', 'ky-koho-019'], () => (
    <SpecTable title="他の地下埋設物との関係" rows={[
      { k: '交差・近接時の離隔', v: '原則30cm以上' },
      { k: '確保できない場合', v: '管理者と協議し防護措置' },
      { k: '構造物の貫通部', v: 'さや管等で可とう性を確保' },
    ]} note="⚠ ガス・電気・通信・下水いずれも対象" />
  )),
  ...entry(['ky-koho-020'], () => (
    <ComparePanel title="道路工事の二つの許可" left={{ head: '占用許可', items: ['道路法に基づく', '許可権者は道路管理者'] }}
      right={{ head: '使用許可', items: ['道路交通法に基づく', '許可権者は所轄警察署長'] }}
      note="⚠ 占用は管理者、使用は警察" />
  )),
  ...entry(['ky-koho-021'], () => (
    <FlowSteps title="道路掘削の基本" steps={[
      { label: '舗装切断', sub: 'カッターで' },
      { label: '掘削', sub: '必要最小限' },
      { label: '保安施設', sub: '通行の安全確保' },
      { label: '埋戻し', sub: '指定の良質土・砂' },
    ]} />
  )),
  ...entry(['ky-koho-022'], () => (
    <FlowSteps title="埋戻しと締固め" steps={[
      { label: '管周り', sub: '良質な砂で保護' },
      { label: '1層30cm以下', sub: '薄く敷く' },
      { label: 'タンパ・ランマ', sub: '層ごとに締固め' },
    ]} note="⚠ 一度に全層投入はしない" />
  )),
  ...entry(['ky-koho-023'], () => (
    <FlowSteps title="舗装復旧の手順" steps={[
      { label: '埋戻し・締固め' },
      { label: '仮復旧', sub: '交通開放' },
      { label: '路床の安定', sub: '所定の期間' },
      { label: '本復旧', sub: '道路管理者の指示' },
    ]} />
  )),
  ...entry(['ky-koho-024'], () => (
    <ComparePanel title="道路横断部の布設" left={{ head: '適当', items: ['道路に直角に横断', '占用延長が最短'] }}
      right={{ head: '不適当', items: ['斜めに横断', '他の埋設物と輻輳しやすい'] }}
      note="⚠ 横断は道路に直角" />
  )),
  ...entry(['ky-koho-025'], () => (
    <OffsetRecordDiagram title="施工位置の記録（オフセット）" />
  )),

  // ===== 水道メーター =====
  ...entry(['ky-koho-026'], () => (
    <SpecTable title="水道メーターの設置場所" rows={[
      { k: '位置', v: '分岐部に最も近接した宅地内' },
      { k: '作業性', v: '検針・取替えが容易' },
      { k: '避ける場所', v: '汚水ます直近・雨水流入箇所' },
    ]} note="⚠ 近く・見やすく・汚れない場所" />
  )),
  ...entry(['ky-koho-027'], () => (
    <MeterOrientationDiagram title="水道メーターの取付姿勢" />
  )),
  ...entry(['ky-koho-028'], () => (
    <SpecTable title="水道メーターますの要件" rows={[
      { k: '大きさ', v: '計量値の読取り・取替えが容易' },
      { k: '底部', v: '水が溜まらない構造' },
      { k: 'ふた', v: '設置場所の荷重に耐える構造' },
      { k: '寒冷地', v: '断熱等の凍結防止措置' },
    ]} note="⚠ ますは乾かす・ふたは強く" />
  )),
  ...entry(['ky-koho-029', 'ky-koho-033', 'ky-koho-035', 'ky-koho-223'], () => (
    <FlowSteps title="メーター周りの給水用具の配置" steps={[
      { label: '分岐部', sub: '配水管から' },
      { label: '第一止水栓', sub: '全体の断水操作' },
      { label: '水道メーター', sub: '直管部を確保' },
      { label: '逆止弁', sub: '必要に応じて' },
      { label: '末端給水用具' },
    ]} note="⚠ 止水栓→メーター→（逆止弁）の順で配置" />
  )),
  ...entry(['ky-koho-030'], () => (
    <ComparePanel title="集合住宅のメーター取替え"
      left={{ head: '通常のメーター', items: ['取替え時は断水が必要'] }}
      right={{ head: 'メーターバイパスユニット', items: ['バイパス側に通水しながら交換', '断水せずに取替え可能'] }}
    />
  )),
  ...entry(['ky-koho-031'], () => (
    <FlowSteps title="遠隔指示装置の構成" steps={[
      { label: '発信装置', sub: 'メーター側' },
      { label: '信号伝送部', sub: 'ケーブル等' },
      { label: '受信器' },
      { label: '本体指示値と照合' },
    ]} note="⚠ 定期的に本体の指示値と照合する" />
  )),
  ...entry(['ky-koho-032'], () => (
    <SpecTable title="水道メーターの選定" rows={[
      { k: '基準', v: '適正使用流量範囲に合わせる' },
      { k: '口径過大', v: '小流量が計れず不感になる' },
      { k: '口径過小', v: '大流量で損傷・誤差' },
      { k: '検定満期', v: '計量法の有効期間内に取替え' },
    ]} note="⚠ 大きい口径ほど精度が高いわけではない" />
  )),
  ...entry(['ky-koho-034'], () => (
    <ComparePanel title="止水用具の配置の考え方" left={{ head: '適当', items: ['系統・階ごとに設置', '断水範囲を限定できる'] }}
      right={{ head: '不適当', items: ['分岐部に1つのみ', '最上階のみに設置'] }} />
  )),
  ...entry(['ky-koho-194'], () => (
    <SpecTable title="水道メーターの材質" rows={[
      { k: '本体（ケース）', v: '青銅製・樹脂製など' },
      { k: '計量部', v: '計量精度・耐久性に関与' },
      { k: 'パッキン等', v: '経年劣化し交換が必要' },
    ]} />
  )),
  ...entry(['ky-koho-195'], () => (
    <FlowSteps title="メーター取替えの手順" steps={[
      { label: '止水栓を閉止', sub: '上流側' },
      { label: '本体を交換', sub: 'パッキンも含め' },
      { label: '通水・確認' },
    ]} note="⚠ パッキンも併せて交換する" />
  )),

  // ===== 止水栓・各種弁 =====
  ...entry(['ky-koho-162', 'ky-koho-163', 'ky-koho-182'], () => (
    <ValveTypeDiagram type="gate" title="仕切弁（ゲートバルブ）" />
  )),
  ...entry(['ky-koho-164'], () => (
    <ValveTypeDiagram type="globe" title="玉形弁（グローブバルブ）" />
  )),
  ...entry(['ky-koho-170', 'ky-koho-183'], () => (
    <ValveTypeDiagram type="ball" title="ボール式弁の開閉機構" />
  )),
  ...entry(['ky-koho-165', 'ky-koho-166'], () => (
    <CheckValveCompare title="逆止弁3方式の比較" />
  )),
  ...entry(['ky-koho-167'], () => (
    <BackflowPreventerDiagram title="減圧式逆流防止器" />
  )),
  ...entry(['ky-koho-168', 'ky-koho-189', 'ky-koho-232'], () => (
    <VacuumBreakerCompare title="バキュームブレーカの設置区分" />
  )),
  ...entry(['ky-koho-169'], () => (
    <SpecTable title="サドル付分水栓の管種適合" rows={[
      { k: 'ダクタイル鋳鉄管', v: '鋳鉄製サドル' },
      { k: '硬質塩化ビニル管', v: '樹脂管用サドル' },
      { k: '配水用ポリエチレン管', v: 'EFサドル等専用品' },
    ]} note="⚠ 管種ごとの専用品を使用（共通品はない）" />
  )),
  ...entry(['ky-koho-172'], () => (
    <ComparePanel title="水栓の種類" left={{ head: '単水栓', items: ['水又は湯の一方のみ吐水'] }}
      right={{ head: '混合水栓', items: ['湯水を混合して吐水'] }} />
  )),
  ...entry(['ky-koho-173'], () => (
    <ThreeWayCompare title="混合水栓の種類" panels={[
      { head: 'サーモスタット式', items: ['感温部で温度を一定に保つ'] },
      { head: 'シングルレバー式', items: ['レバー1本で温度・水量調整'] },
      { head: 'ツーバルブ式', items: ['湯・水を個別に調整'] },
    ]} />
  )),
  ...entry(['ky-koho-174', 'ky-koho-175', 'ky-koho-235'], () => (
    <BallTapDiagram title="ボールタップの仕組み" />
  )),
  ...entry(['ky-koho-176'], () => (
    <ComparePanel title="電磁弁の特性" left={{ head: '構造', items: ['電気信号でコイルを励磁', '弁体を開閉'] }}
      right={{ head: '留意点', items: ['停電時は動作が保証されない', '防水・配線保護が必要'] }} />
  )),
  ...entry(['ky-koho-177'], () => (
    <AirValveDiagram title="空気弁（吸排気弁）" />
  )),
  ...entry(['ky-koho-178'], () => (
    <SpecTable title="安全弁（逃し弁）" rows={[
      { k: '動作', v: '設定圧力を超えると自動的に開いて排水' },
      { k: '復帰', v: '圧力が戻れば再び閉止' },
      { k: '用途例', v: '減圧弁下流側の保護' },
    ]} />
  )),
  ...entry(['ky-koho-179', 'ky-koho-180'], () => (
    <ComparePanel title="定流量弁と減圧弁の違い" left={{ head: '定流量弁', items: ['二次側の流量を一定に保つ', 'オリフィス等で制御'] }}
      right={{ head: '減圧弁', items: ['二次側の圧力を一定以下に保つ', '点検・取替えが容易な位置へ'] }} />
  )),
  ...entry(['ky-koho-181'], () => (
    <FlowSteps title="減圧弁設置の留意点" steps={[
      { label: '点検容易な位置', sub: '耐久性能基準の対象' },
      { label: '流れ方向を確認' },
      { label: '安全弁を併設', sub: '故障時の圧力上昇に備える' },
    ]} />
  )),
  ...entry(['ky-koho-184', 'ky-koho-185'], () => (
    <SpecTable title="ゴム輪・パッキンの材質選定" rows={[
      { k: '耐塩素性', v: '残留塩素による劣化を考慮' },
      { k: '耐候性', v: 'オゾン・紫外線によるひび割れ' },
      { k: '耐油性', v: '油系潤滑剤による膨潤・軟化' },
      { k: '耐熱性', v: '高温による弾性低下' },
    ]} note="⚠ ゴムは光・油・塩素・熱に弱い" />
  )),
  ...entry(['ky-koho-186'], () => (
    <SpecTable title="黄銅（真鍮）材料" rows={[
      { k: '成分', v: '銅と亜鉛の合金' },
      { k: '特徴', v: '加工性・耐食性に優れる' },
      { k: '留意点', v: '浸出性能基準への対応で低鉛化・鉛レス化が進行' },
    ]} />
  )),
  ...entry(['ky-koho-230', 'ky-koho-231'], () => (
    <SeramicDiskValveDiagram title="セラミックディスク弁" />
  )),
  ...entry(['ky-koho-237', 'ky-koho-238'], () => (
    <OverflowPipeDiagram title="オーバーフロー管" />
  )),
  ...entry(['ky-koho-273'], () => (
    <ValveTypeDiagram type="diaphragm" title="ダイヤフラム式の給水用具" />
  )),

  // ===== 継手の接合方式（管種別） =====
  ...entry(['ky-koho-036', 'ky-koho-053', 'ky-koho-242'], () => (
    <JointCrossSection type="mechanical" />
  )),
  ...entry(['ky-koho-037', 'ky-koho-040', 'ky-koho-046', 'ky-koho-050'], () => (
    <FlowSteps title="管の切断・面取り" steps={[
      { label: '専用切断機', sub: '管軸に直角に切断' },
      { label: '面取り', sub: 'ゴム輪・接着面を保護' },
      { label: 'バリ除去' },
    ]} note="⚠ ガス切断・過度の加熱は避ける（ライニング・耐食性を損なう）" />
  )),
  ...entry(['ky-koho-038', 'ky-koho-098'], () => (
    <JointCrossSection type="ts" />
  )),
  ...entry(['ky-koho-039', 'ky-koho-259'], () => (
    <JointCrossSection type="rr" />
  )),
  ...entry(['ky-koho-041', 'ky-koho-149'], () => (
    <JointCrossSection type="innercore" />
  )),
  ...entry(['ky-koho-042', 'ky-koho-043'], () => (
    <JointCrossSection type="ef" />
  )),
  ...entry(['ky-koho-044'], () => (
    <SpecTable title="ポリエチレン管の取扱い" rows={[
      { k: '取扱い', v: '引きずらない・鋭利物に当てない' },
      { k: '保管', v: '直射日光（紫外線）を避ける' },
      { k: '汚染土壌', v: '有機溶剤等はさや管で防護' },
    ]} note="⚠ 可とう性があり許容曲げ半径内で曲げ配管可" />
  )),
  ...entry(['ky-koho-045'], () => (
    <JointCrossSection type="press" />
  )),
  ...entry(['ky-koho-047', 'ky-koho-048'], () => (
    <JointCrossSection type="brazing" />
  )),
  ...entry(['ky-koho-049', 'ky-koho-051', 'ky-koho-266'], () => (
    <JointCrossSection type="threaded" />
  )),
  ...entry(['ky-koho-052'], () => (
    <SpecTable title="挿入寸法の管理" rows={[
      { k: '標線', v: '継手ごとの受口深さに基づき記入' },
      { k: '挿入不足', v: '漏水・抜け出しの原因' },
      { k: '確認', v: '接合後に標線位置で確認' },
    ]} note="⚠ 現場の都合で挿入寸法を短縮してはならない" />
  )),
  ...entry(['ky-koho-054', 'ky-koho-155', 'ky-koho-187'], () => (
    <CorrosionCell title="異種金属接触腐食（ガルバニック腐食）" />
  )),
  ...entry(['ky-koho-055', 'ky-koho-254'], () => (
    <SpecTable title="伸縮・変位の吸収" rows={[
      { k: '貫通部', v: 'さや管等で可とう性を確保' },
      { k: '地震・不同沈下', v: '伸縮可とう継手で吸収' },
      { k: '樹脂管', v: '線膨張係数が大きく伸縮が大きい' },
    ]} />
  )),
  ...entry(['ky-koho-143'], () => (
    <View>
      <JointCrossSection type="mechanical" title="K形継手（ボルトで締め付け）" />
      <JointCrossSection type="titon" title="T形タイトン継手（挿し込むだけ）" />
    </View>
  )),
  ...entry(['ky-koho-144'], () => (
    <SpecTable title="耐震継手（離脱防止継手）" rows={[
      { k: '伸縮性・可とう性', v: '地盤変位を吸収' },
      { k: '離脱防止機構', v: '管の抜け出しを防止' },
      { k: '埋設深さ', v: '耐震継手でも別途規定を遵守' },
    ]} note="⚠ 剛結合ではなく「逃がして抜けない」構造" />
  )),
  ...entry(['ky-koho-145'], () => (
    <JointCrossSection type="flange" />
  )),
  ...entry(['ky-koho-196', 'ky-koho-219'], () => (
    <ComparePanel title="接続方式の使い分け" left={{ head: 'ねじ込み形', items: ['比較的小口径', 'シールテープ等で水密'] }}
      right={{ head: 'フランジ形', items: ['比較的大口径', 'ガスケット＋ボルト'] }} />
  )),
  ...entry(['ky-koho-220', 'ky-koho-221', 'ky-koho-222'], () => (
    <ReducerCompare title="レジューサー（異径継手）の形状" />
  )),
  ...entry(['ky-koho-241'], () => (
    <JointCrossSection type="tape" />
  )),
  ...entry(['ky-koho-243', 'ky-koho-272'], () => (
    <ThrustRestraintDiagram title="曲管部の不平均力と防護工" />
  )),
  ...entry(['ky-koho-260', 'ky-koho-261'], () => (
    <BendAngleDiagram title="継手の許容曲げ角度" />
  )),
  ...entry(['ky-koho-262'], () => (
    <SpecTable title="継手ボルト・ナットの材質" rows={[
      { k: '選定基準', v: '設置環境の腐食性に応じ選定' },
      { k: '例', v: 'ステンレス製／めっき処理した鋼製' },
      { k: '異種金属の組合せ', v: '絶縁ワッシャー等で電食を配慮' },
    ]} />
  )),
  ...entry(['ky-koho-263'], () => (
    <JointCrossSection type="insulated" />
  )),
  ...entry(['ky-koho-264'], () => (
    <FlowSteps title="継手の増し締め・点検" steps={[
      { label: '経年で緩みを点検' },
      { label: '規定トルクの範囲内で増し締め' },
      { label: '点検可能な箇所で継続的に実施' },
    ]} note="⚠ 規定トルクを超える締付けは厳禁" />
  )),
  ...entry(['ky-koho-265'], () => (
    <SpecTable title="フレキシブル管（可とう管）" rows={[
      { k: '構造', v: '金属製の蛇腹状の管等' },
      { k: '目的', v: '位置ずれ・振動を吸収' },
      { k: '留意点', v: '蛇腹部は経年で金属疲労のおそれ' },
    ]} />
  )),
  ...entry(['ky-koho-267'], () => (
    <ComparePanel title="液状シール剤とシールテープ" left={{ head: '液状シール剤', items: ['塗布して硬化・半硬化'] }}
      right={{ head: 'シールテープ', items: ['巻き付けて水密性を確保'] }}
      note="⚠ いずれも水質に影響しない製品を使用" />
  )),

  // ===== 管材の性質・比較 =====
  ...entry(['ky-koho-141'], () => (
    <SpecTable title="ダクタイル鋳鉄管の内面ライニング" rows={[
      { k: 'モルタルライニング', v: '安価だが酸性の強い水には弱い' },
      { k: 'エポキシ樹脂粉体塗装', v: '薄膜で耐食性・耐摩耗性に優れる' },
    ]} note="⚠ 目的は赤水防止・内面腐食防止" />
  )),
  ...entry(['ky-koho-142', 'ky-koho-158'], () => (
    <SpecTable title="ダクタイル鋳鉄管・ライニング鋼管の外面防食" rows={[
      { k: '標準', v: '合成樹脂塗装・亜鉛めっき等' },
      { k: '腐食性土壌', v: 'ポリエチレンスリーブを併用' },
      { k: '内面ライニング鋼管', v: '外面も別途防食処理が必要な場合あり' },
    ]} />
  )),
  ...entry(['ky-koho-146', 'ky-koho-160'], () => (
    <SpecTable title="管材の線膨張係数（伸縮量）の比較" rows={[
      { k: '樹脂管（塩ビ管・PE管等）', v: '線膨張係数が大きい' },
      { k: '金属管（鋳鉄管・鋼管等）', v: '線膨張係数が小さい' },
    ]} note="⚠ 樹脂管はよく伸び縮みする" />
  )),
  ...entry(['ky-koho-147'], () => (
    <SpecTable title="耐衝撃性硬質ポリ塩化ビニル管（HIVP）" rows={[
      { k: '特徴', v: '通常の塩ビ管より耐衝撃性を向上' },
      { k: '用途', v: '寒冷地の地上配管・露出配管' },
      { k: '接合', v: '通常管と同様（TS接合等）' },
    ]} />
  )),
  ...entry(['ky-koho-148'], () => (
    <SpecTable title="硬質ポリ塩化ビニル管の保管" rows={[
      { k: '保管方法', v: '受け台を用い水平で平坦な場所に' },
      { k: '紫外線・高温', v: '避ける（シート養生）' },
      { k: '積み重ね', v: '段数に配慮（変形防止）' },
    ]} />
  )),
  ...entry(['ky-koho-150'], () => (
    <SpecTable title="水道用ポリエチレン二層管の耐性" rows={[
      { k: '耐薬品性', v: '酸・アルカリに強い' },
      { k: '低温下', v: '耐衝撃性の低下が少ない' },
      { k: '接合', v: 'インナーコア＋金属継手' },
    ]} />
  )),
  ...entry(['ky-koho-151'], () => (
    <SpecTable title="水道配水用ポリエチレン管の特徴" rows={[
      { k: '可とう性', v: '地震等への追従性が高い' },
      { k: '耐薬品性', v: '酸・アルカリにも使用可' },
      { k: '紫外線', v: '長期の屋外露出には保護が必要' },
    ]} />
  )),
  ...entry(['ky-koho-152'], () => (
    <ComparePanel title="水道配水用ポリエチレン管の接合" left={{ head: 'EF継手', items: ['電気融着（通電・冷却管理）'] }}
      right={{ head: 'メカニカル継手', items: ['機械的固定（通電不要）'] }} />
  )),
  ...entry(['ky-koho-153'], () => (
    <SpecTable title="水道用架橋ポリエチレン管" rows={[
      { k: '耐熱性', v: '給湯配管にも使用可' },
      { k: '用途', v: 'さや管ヘッダー工法の内管' },
      { k: '紫外線', v: '屋外露出配管には適さない' },
    ]} />
  )),
  ...entry(['ky-koho-154'], () => (
    <SpecTable title="一般配管用ステンレス鋼鋼管" rows={[
      { k: '現場接合', v: 'プレス式・伸縮可とう式継手が主' },
      { k: '溶接', v: '加熱による耐食性低下（鋭敏化）のため不向き' },
      { k: '切断', v: '帯のこ盤等で管軸に直角（ガス切断不可）' },
    ]} />
  )),
  ...entry(['ky-koho-156', 'ky-koho-157'], () => (
    <SpecTable title="銅管の性質" rows={[
      { k: '腐食', v: '低pH水（遊離炭酸多）で孔食のおそれ' },
      { k: '凍結', v: '保温等の凍結防止対策が必要' },
      { k: '接合', v: 'ろう付け・プレス式・フレア継手' },
    ]} />
  )),
  ...entry(['ky-koho-159'], () => (
    <SpecTable title="内面ライニング鋼管の使用条件" rows={[
      { k: '使用温度', v: '樹脂ライニングのため上限がある' },
      { k: '管端部', v: 'ねじ切り露出部は管端防食継手で防食' },
      { k: '外面', v: '腐食性土壌では別途防食処理' },
    ]} />
  )),
  ...entry(['ky-koho-161'], () => (
    <ComparePanel title="管種ごとの曲げ配管" left={{ head: '曲げ配管できる', items: ['ポリエチレン管（許容曲げ半径内）', '銅管（専用ベンダー使用）'] }}
      right={{ head: '継手・曲管で対応', items: ['硬質ポリ塩化ビニル管', 'ダクタイル鋳鉄管（直管は曲げない）'] }} />
  )),
  ...entry(['ky-koho-192'], () => (
    <SpecTable title="さや管の材質選定" rows={[
      { k: '材質', v: '設置環境に応じ選定（塩ビ管・鋼管等）' },
      { k: '目的', v: '外力・薬品・凍結からの保護、更新性の確保' },
      { k: '内管との関係', v: '同一材質である必要はない' },
    ]} />
  )),
  ...entry(['ky-koho-212', 'ky-koho-213', 'ky-koho-214'], () => (
    <SpecTable title="管内面の水質異常（赤水・スケール・バイオフィルム）" rows={[
      { k: '赤水', v: '内面ライニングのない金属管の内面腐食' },
      { k: 'スケール', v: '流速の変化等で剥離し一時的な濁りに' },
      { k: 'バイオフィルム', v: '残留塩素の減少で微生物が増殖' },
    ]} note="⚠ 残留塩素の保持がいずれの抑制にも有効" />
  )),
  ...entry(['ky-koho-228', 'ky-koho-229'], () => (
    <SpecTable title="給湯配管に適した管材" rows={[
      { k: '樹脂管', v: '架橋ポリエチレン管・耐熱性硬質塩化ビニル管（HTVP）' },
      { k: '金属管', v: '銅管・ステンレス鋼鋼管' },
      { k: '通常のVP管', v: '使用温度に制限があり給湯には不適' },
    ]} />
  )),
  ...entry(['ky-koho-247', 'ky-koho-248', 'ky-koho-255'], () => (
    <SpecTable title="ガスケット・パッキンの材質選定" rows={[
      { k: '使用温度', v: '給水・給湯で耐熱性を考慮' },
      { k: '耐薬品性', v: 'フッ素樹脂系・耐熱性ゴム等を選定' },
      { k: 'フランジ用', v: '水圧・水質・規格に適合する厚さ・材質' },
    ]} />
  )),
  ...entry(['ky-koho-256', 'ky-koho-257'], () => (
    <SpecTable title="土壌条件と給水管材" rows={[
      { k: '酸性・アルカリ性土壌', v: '樹脂管は耐薬品性に優れ使用しやすい' },
      { k: '有機溶剤等の汚染土壌', v: '樹脂管は透過のおそれ→さや管で防護' },
      { k: '金属管', v: '透過のリスクは小さい' },
    ]} />
  )),

  // ===== 給水装置の範囲・制度 =====
  ...entry(['ky-koho-061', 'ky-koho-063'], () => (
    <WaterSupplyScopeDiagram variant="juisou" />
  )),
  ...entry(['ky-koho-062', 'ky-koho-064'], () => (
    <WaterSupplyScopeDiagram variant="chokuketsu" />
  )),
  ...entry(['ky-koho-065'], () => (
    <ComparePanel title="水道直結式スプリンクラー設備の配管" left={{ head: '湿式配管', items: ['末端給水栓までの配管途中にヘッド', '停滞水を生じさせない'] }}
      right={{ head: '乾式配管', items: ['停滞水防止の措置が必要'] }}
      note="⚠ 消防法令＋水道法の構造・材質基準の両方に適合" />
  )),
  ...entry(['ky-koho-066'], () => (
    <SpecTable title="水道直結式スプリンクラーの役割分担" rows={[
      { k: '水理計算・機器選定', v: '消防設備士' },
      { k: '給水装置工事の技術管理', v: '給水装置工事主任技術者' },
      { k: '断水時', v: '放水できない旨を需要者に説明' },
    ]} />
  )),
  ...entry(['ky-koho-067', 'ky-koho-188', 'ky-koho-236'], () => (
    <CrossConnectionDiagram title="クロスコネクションの禁止・吐水口空間" />
  )),
  ...entry(['ky-koho-056', 'ky-koho-057'], () => (
    <SpecTable title="水道事業者が指定できる範囲" rows={[
      { k: '指定できる範囲', v: '配水管への取付口～水道メーターまで' },
      { k: '趣旨', v: '災害時の損傷防止・復旧の迅速化' },
      { k: 'メーター下流', v: '構造材質基準適合品なら需要者が選択可' },
    ]} />
  )),
  ...entry(['ky-koho-086'], () => (
    <SpecTable title="給水装置工事主任技術者の4つの職務" rows={[
      { k: '技術上の管理', v: '調査・計画・施工・検査' },
      { k: '指導監督', v: '工事従事者への技術上の指導監督' },
      { k: '基準適合の確認', v: '構造・材質基準への適合確認' },
      { k: '連絡調整', v: '水道事業者との連絡・調整' },
    ]} note="⚠ 現場常駐・自ら施工することは要件ではない" />
  )),
  ...entry(['ky-koho-087'], () => (
    <SpecTable title="給水装置工事の記録" rows={[
      { k: '保存期間', v: '3年間' },
      { k: '記載事項', v: '施主名・施行場所・竣工図・主任技術者名等' },
      { k: '保存方法', v: '電磁的記録による保存も可' },
    ]} />
  )),
  ...entry(['ky-koho-271'], () => (
    <FlowSteps title="材料の使用前検収" steps={[
      { label: '表示・書類で確認', sub: '規格適合品であること' },
      { label: '現場へ搬入' },
      { label: '不適合品は交換' },
    ]} />
  )),
  ...entry(['ky-koho-275'], () => (
    <SpecTable title="新技術・新工法の採用" rows={[
      { k: '性能確認', v: '構造・材質基準への適合を確認' },
      { k: '事前協議', v: '必要に応じ水道事業者と協議' },
    ]} note="⚠ 施工者の判断のみでは採用できない" />
  )),
  ...entry(['ky-koho-278', 'ky-koho-280'], () => (
    <FlowSteps title="材料・施工・検査の一貫管理" steps={[
      { label: '材料検収', sub: '構造・材質基準' },
      { label: '各工程の確認', sub: '管種・条件に応じた工法' },
      { label: '竣工検査', sub: '基準適合の確認' },
    ]} note="⚠ 工事の規模にかかわらず求められる" />
  )),
  ...entry(['ky-koho-279'], () => (
    <SpecTable title="耐用年数と更新計画" rows={[
      { k: '耐用年数', v: '材質・設置環境により異なる' },
      { k: '検討材料', v: '過去の漏水・修繕履歴も踏まえる' },
    ]} />
  )),

  // ===== 撤去・修繕・通水・水質 =====
  ...entry(['ky-koho-059', 'ky-koho-060'], () => (
    <FlowSteps title="給水装置の撤去・切離し" steps={[
      { label: '分岐部で止水', sub: '分水栓・仕切弁を閉止' },
      { label: 'キャップ・フランジ蓋で閉塞' },
      { label: '原則として分岐部から撤去' },
    ]} note="⚠ 残置管は滞留水・漏水・陥没の原因" />
  )),
  ...entry(['ky-koho-058', 'ky-koho-088'], () => (
    <FlowSteps title="竣工検査・水圧試験" steps={[
      { label: '接合部の確認', sub: '埋戻し前' },
      { label: '水圧試験', sub: '試験水圧は水道事業者の規定による' },
      { label: '通水・水質確認' },
      { label: '竣工図の作成' },
    ]} />
  )),
  ...entry(['ky-koho-068', 'ky-koho-071', 'ky-koho-096', 'ky-koho-277'], () => (
    <FlowSteps title="通水前の洗浄・水質確認" steps={[
      { label: '管内洗浄', sub: 'フラッシング' },
      { label: '必要に応じ消毒' },
      { label: '水質確認', sub: '残留塩素・色・濁り・におい・味' },
      { label: '使用開始' },
    ]} note="⚠ 需要者の使用に委ねてはならない" />
  )),
  ...entry(['ky-koho-069'], () => (
    <SpecTable title="残留塩素の基準値" rows={[
      { k: '遊離残留塩素', v: '0.1mg/L以上' },
      { k: '結合残留塩素', v: '0.4mg/L以上' },
      { k: '測定方法', v: 'DPD法等で現場測定' },
    ]} />
  )),
  ...entry(['ky-koho-070', 'ky-koho-276'], () => (
    <FlowSteps title="施工中の異物混入防止" steps={[
      { label: '管材は枕木等の上に保管' },
      { label: '中断・終了時は開口部を閉塞', sub: 'キャップ・テープ等' },
      { label: '汚水ます等付近はさや管で防護' },
    ]} note="⚠ 短時間でも開口部を開放したままにしない" />
  )),
  ...entry(['ky-koho-072'], () => (
    <FlowSteps title="断水を伴う工事の手順" steps={[
      { label: '事前連絡', sub: '水道事業者・需要者へ' },
      { label: '断水・施工' },
      { label: '濁水排出', sub: '通水再開時' },
      { label: '水質確認' },
    ]} />
  )),
  ...entry(['ky-koho-225', 'ky-koho-226'], () => (
    <FlowSteps title="漏水調査の手順" steps={[
      { label: '音聴棒等で聴音', sub: '漏水の疑い箇所を絞込み' },
      { label: 'メーター指示値も確認' },
      { label: '試掘で最終確認', sub: '必要に応じて' },
    ]} />
  )),
  ...entry(['ky-koho-227', 'ky-koho-244', 'ky-koho-245'], () => (
    <SpecTable title="給水管の破損・漏水のリスク" rows={[
      { k: '破損原因', v: '経年劣化・外力（荷重・地震）・凍結など' },
      { k: '漏水の放置', v: '土砂流出→空洞形成→道路陥没のおそれ' },
      { k: '対応', v: '早期発見・早期修繕が重要' },
    ]} />
  )),
  ...entry(['ky-koho-079'], () => (
    <FlowSteps title="凍結管の解氷" steps={[
      { label: '管種に応じた方法を選択' },
      { label: '金属管は電気解氷器も可', sub: '樹脂管は不可' },
      { label: '直火であぶらない' },
      { label: '解氷後は漏水を確認' },
    ]} />
  )),

  // ===== 寒冷地対策 =====
  ...entry(['ky-koho-077', 'ky-koho-078'], () => (
    <FrostProtectionSection variant="suikonuki" />
  )),
  ...entry(['ky-koho-210'], () => (
    <FrostProtectionSection variant="heater" />
  )),
  ...entry(['ky-koho-233', 'ky-koho-234'], () => (
    <FrostProtectionSection variant="futou" />
  )),
  ...entry(['ky-koho-249'], () => (
    <SpecTable title="凍結による損傷防止の基本原則" rows={[
      { k: '対象', v: '管種を問わず凍結すれば損傷し得る' },
      { k: '対策', v: '凍結深度より深い埋設、露出部の保温' },
    ]} />
  )),

  // ===== 掘削・土留め・現場安全 =====
  ...entry(['ky-koho-073'], () => (
    <FlowSteps title="土工事の基本" steps={[
      { label: '掘削', sub: '所要断面に必要最小限' },
      { label: '湧水処理', sub: '釜場排水・ポンプ排水' },
      { label: '掘削土の管理', sub: '道路上に放置しない' },
    ]} />
  )),
  ...entry(['ky-koho-074'], () => (
    <SpecTable title="埋戻し材料の選定" rows={[
      { k: '管の周囲', v: '良質な砂等（管を傷つけない）' },
      { k: '道路部', v: '道路管理者が指定する良質土・砂' },
      { k: '不可', v: '玉石・コンクリート塊などの大きな塊' },
    ]} />
  )),
  ...entry(['ky-koho-075'], () => (
    <FlowSteps title="現場管理の要点" steps={[
      { label: '道路占用・使用許可', sub: '事前に取得' },
      { label: '保安施設・誘導員' },
      { label: '近隣への周知' },
    ]} />
  )),
  ...entry(['ky-koho-076'], () => (
    <FlowSteps title="管の布設・据付け" steps={[
      { label: '床付け面を砂で敷均し', sub: '不陸をなくす' },
      { label: '管を静かに下ろす', sub: '投げ入れ厳禁' },
      { label: '接合部下は掘り下げ作業空間を確保' },
    ]} />
  )),
  ...entry(['ky-koho-080', 'ky-koho-081'], () => (
    <SpecTable title="掘削の安全基準" rows={[
      { k: '掘削深さ1.5m超', v: '原則として土留め工を施す' },
      { k: '掘削面の高さ2m以上', v: '地山の掘削作業主任者を選任' },
      { k: '土留め支保工', v: '定期点検し変形・ゆるみは直ちに補強' },
    ]} note="⚠ 「1.5mで土留め、2mで作業主任者」" />
  )),
  ...entry(['ky-koho-082'], () => (
    <SpecTable title="酸素欠乏危険作業の基準" rows={[
      { k: '酸素濃度', v: '18%以上を確保' },
      { k: '硫化水素濃度', v: '10ppm以下に保つ' },
      { k: '対策', v: '換気の継続、監視人の配置' },
    ]} />
  )),
  ...entry(['ky-koho-083'], () => (
    <FlowSteps title="工事現場の保安施設" steps={[
      { label: '保安柵・標識' },
      { label: '夜間の工事用表示灯' },
      { label: '交通開放時は覆工板' },
    ]} />
  )),
  ...entry(['ky-koho-084'], () => (
    <ComparePanel title="建設機械使用時の安全" left={{ head: '必要な対策', items: ['誘導員の配置', '架空線近接時の防護・監視', '始業前点検'] }}
      right={{ head: '禁止事項', items: ['作業範囲内への立入り'] }} />
  )),
  ...entry(['ky-koho-085'], () => (
    <FlowSteps title="埋設物発見時の対応" steps={[
      { label: '作業を中止' },
      { label: '管理者へ連絡' },
      { label: '立会いを求める' },
      { label: '防護措置を講じる' },
    ]} note="⚠ 無断での移設・切断は厳禁" />
  )),
  ...entry(['ky-koho-258'], () => (
    <FlowSteps title="大口径管の吊り下ろし作業" steps={[
      { label: '吊り具を事前点検' },
      { label: '玉掛け作業者を定め合図を統一' },
      { label: '静かに吊り下ろす', sub: '吊り荷の下に立ち入らない' },
    ]} />
  )),

  // ===== 露出配管・特殊配管 =====
  ...entry(['ky-koho-090'], () => (
    <SpecTable title="屋内配管の支持" rows={[
      { k: '立て管', v: '各階等に振れ止め支持が必要' },
      { k: '貫通部', v: 'さや管等で防護' },
      { k: 'ウォーターハンマー対策', v: '確実な固定＋流速の抑制' },
    ]} />
  )),
  ...entry(['ky-koho-091'], () => (
    <FlowSteps title="給水装置工事の手続の流れ" steps={[
      { label: '申込み' },
      { label: '設計審査（承認）' },
      { label: '着工・施工' },
      { label: '竣工検査' },
      { label: '使用開始' },
    ]} />
  )),
  ...entry(['ky-koho-089'], () => (
    <SayakanHeaderDiagram title="さや管ヘッダー工法" />
  )),
  ...entry(['ky-koho-092'], () => (
    <SpecTable title="露出配管の留意点" rows={[
      { k: '固定', v: '支持金具で確実に固定' },
      { k: '凍結対策', v: '保温材で被覆' },
      { k: '紫外線対策', v: '樹脂管は被覆・塗装等で保護' },
    ]} />
  )),
  ...entry(['ky-koho-093'], () => (
    <ComparePanel title="宅地内の配管経路" left={{ head: '適当', items: ['建物・工作物の下を避ける', '他の埋設物と離隔を確保'] }}
      right={{ head: '不適当', items: ['浄化槽・汚水ますの直下を通す'] }} />
  )),
  ...entry(['ky-koho-094'], () => (
    <SpecTable title="取付口における給水管の口径" rows={[
      { k: '基準', v: '使用水量に比し著しく過大であってはならない' },
      { k: '原則', v: '分岐口径は配水管の口径より小さい' },
    ]} />
  )),
  ...entry(['ky-koho-097'], () => (
    <ComparePanel title="建築物の貫通部の施工" left={{ head: '適当', items: ['建築主等と協議', 'さや管等で可とう性を確保'] }}
      right={{ head: '不適当', items: ['梁・柱に自由に穿孔', 'モルタルで密実に固める'] }} />
  )),
  ...entry(['ky-koho-100'], () => (
    <SpecTable title="施行全般の基本" rows={[
      { k: '材料', v: '構造・材質基準に適合するものに限る' },
      { k: '施工管理', v: '工程管理・品質管理・安全管理' },
      { k: '施工計画書', v: '作成し関係者へ周知' },
    ]} />
  )),
  ...entry(['ky-koho-193', 'ky-koho-215'], () => (
    <SpecTable title="支持金具・頻繁に作動する給水用具の設置" rows={[
      { k: '支持金具', v: '異種金属の組合せは絶縁材を介す' },
      { k: '減圧弁・逆止弁・ボールタップ等', v: '点検・取替えが容易な位置へ' },
    ]} />
  )),
  ...entry(['ky-koho-197'], () => (
    <SpecTable title="同時使用水量の考え方" rows={[
      { k: '原則', v: '設置数が多いほど同時使用率は低下' },
      { k: '口径決定', v: '単純合算ではなく同時使用率を考慮' },
    ]} />
  )),
  ...entry(['ky-koho-198', 'ky-koho-200'], () => (
    <ComparePanel title="流速のバランス" left={{ head: '流速過大', items: ['摩耗（エロージョン）', '水撃作用の増大'] }}
      right={{ head: '流速過小', items: ['空気・異物の滞留'] }}
      note="⚠ 曲がり部・分岐部で摩耗が生じやすい" />
  )),
  ...entry(['ky-koho-199'], () => (
    <PressureLossFactors title="損失水頭の構成（管路損失＋局部損失）" />
  )),
  ...entry(['ky-koho-191', 'ky-koho-250'], () => (
    <WaterHammerMechanism title="ウォーターハンマー（水撃作用）の発生メカニズム" />
  )),
  ...entry(['ky-koho-201', 'ky-koho-202'], () => (
    <SpecTable title="橋梁添架管・水管橋の管材" rows={[
      { k: '管材', v: '強度・剛性・耐候性に優れた鋼管等' },
      { k: '伸縮', v: '伸縮継手＋適切な支持間隔' },
      { k: '防護', v: '防護カバー等で凍結・外傷を防止' },
    ]} />
  )),
  ...entry(['ky-koho-203'], () => (
    <FlowSteps title="推進工法による横断部布設" steps={[
      { label: 'さや管を推進工法で先行設置' },
      { label: '内部に給水管を挿入' },
      { label: '開削困難な道路・軌道・河川に適用' },
    ]} />
  )),
  ...entry(['ky-koho-204'], () => (
    <BuriedPipe title="軌道下・河川等の横断部防護" />
  )),
  ...entry(['ky-koho-205'], () => (
    <SaddleVsWariTCompare title="分岐資機材の口径による使い分け" />
  )),

  // ===== 給水栓類・水漏れ修理・識別表示 =====
  ...entry(['ky-koho-190'], () => (
    <FlowSteps title="自動水栓の施工" steps={[
      { label: 'センサーが感知' },
      { label: '電磁弁が作動', sub: '吐水・止水' },
      { label: '防水性能・配線保護に留意' },
    ]} />
  )),
  ...entry(['ky-koho-207', 'ky-koho-208', 'ky-koho-209'], () => (
    <FlowSteps title="こま・パッキンの摩耗と水栓修理" steps={[
      { label: '摩耗', sub: '止水不良・異音（うなり）' },
      { label: '上流側の止水栓を閉止' },
      { label: 'こま・パッキンを交換' },
    ]} />
  )),
  ...entry(['ky-koho-211'], () => (
    <SpecTable title="給水管の耐震性の考え方" rows={[
      { k: '伸縮性・可とう性', v: '地盤変位への追従性が高い' },
      { k: '剛性の高い接合・硬質直管のみ', v: '変位を吸収できず被害を受けやすい' },
    ]} />
  )),
  ...entry(['ky-koho-216'], () => (
    <SpecTable title="材料の水質への配慮" rows={[
      { k: '対象', v: '飲用に供する水が接触する部分' },
      { k: '配慮', v: '金属等の浸出により水質に影響を及ぼさない' },
    ]} />
  )),
  ...entry(['ky-koho-217', 'ky-koho-224'], () => (
    <SpecTable title="管材選定の考慮要素" rows={[
      { k: '要素', v: '水質・使用圧力・耐震性・施工性・経済性' },
      { k: '評価', v: '初期コストだけでなく耐用年数等も含めた長期視点' },
    ]} />
  )),
  ...entry(['ky-koho-218'], () => (
    <SpecTable title="ダクタイル鋳鉄管の管厚区分" rows={[
      { k: '区分の考え方', v: '内圧・外圧・埋設条件に応じ複数設定' },
      { k: '選定', v: '現場条件に応じた管種を選定' },
    ]} />
  )),
  ...entry(['ky-koho-239', 'ky-koho-246', 'ky-koho-268'], () => (
    <SpecTable title="管・継手の表示・刻印の確認" rows={[
      { k: '表示内容', v: '製造者名・口径・製造年月等' },
      { k: '確認時期', v: '施工前に確認し適合品であることを確認' },
      { k: '明示テープとの違い', v: '製品自体の表示は埋設後の明示テープとは別' },
    ]} />
  )),
  ...entry(['ky-koho-240'], () => (
    <SpecTable title="継手・弁類の使用圧力区分" rows={[
      { k: '基準', v: '製品ごとに使用可能な圧力区分がある' },
      { k: '確認方法', v: '表示（刻印等）により確認' },
    ]} />
  )),
  ...entry(['ky-koho-251'], () => (
    <SpecTable title="給水栓の吐水量調整機構" rows={[
      { k: '仕組み', v: 'こま・カートリッジ等の絞り機構' },
      { k: '対象', v: '単水栓・混合水栓のいずれにも存在' },
    ]} />
  )),
  ...entry(['ky-koho-252'], () => (
    <SpecTable title="主な工具の役割" rows={[
      { k: 'トルクレンチ', v: '継手ボルトを規定トルクで締付け' },
      { k: '面取り器', v: '切断後の管端を整形' },
      { k: 'EFコントローラ', v: 'EF接合の通電を制御' },
    ]} />
  )),
  ...entry(['ky-koho-253'], () => (
    <SpecTable title="耐寒性能基準の対象" rows={[
      { k: '対象', v: '凍結のおそれのある場所に設置される給水用具' },
    ]} />
  )),
  ...entry(['ky-koho-269', 'ky-koho-270'], () => (
    <SpecTable title="パイプシャフト内配管の維持管理" rows={[
      { k: '点検スペース', v: '作業スペース・点検口を確保' },
      { k: '防露対策', v: '結露による水滴対策' },
      { k: '識別表示', v: '配管系統がわかる表示' },
    ]} />
  )),
  ...entry(['ky-koho-274'], () => (
    <SpecTable title="給水管・給水用具の廃材の取扱い" rows={[
      { k: '区分', v: '産業廃棄物として管理' },
      { k: '処理', v: '材質に応じて分別し適正に処理' },
    ]} />
  )),
};
