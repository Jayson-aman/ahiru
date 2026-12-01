import React from 'react';
import { View } from 'react-native';
import { SpecTable, ComparePanel, FlowSteps } from './GasSvg';
import { RoadSlantSection, SetbackDiagram, CoverageRatioDiagram } from './Nikkyu1HokiSvg';
import { SlantLineSection } from './Ikkyu1HokiSvg';
import {
  AreaDivisionDiagram, FloorRangeHighlight, CorridorWidthDiagram,
  SkyFactorDiagram, DualRoadSlantPlan, ParkAdjacentSiteDiagram, CoverageRadiusDiagram,
  SprinklerGridDiagram, WheelchairToiletPlan, SlopeDiagram, ElevatorCarPlan,
} from './KenchikuHokiSvg';
import { kenchikuHokiDiagramsGenerated } from './kenchikuHokiDiagramsGenerated';

/**
 * 建築設備士「建築法規」(subject: 'hoki', 770問) の問題ID→SVG図解レジストリ。
 *
 * 1) hasDiagram:true が付与された33問は diagramDescription を忠実に反映した
 *    専用の図解(既存プリミティブを最大限再利用、表現できないものは KenchikuHokiSvg.tsx に新規追加)。
 * 2) それ以外は、各問題の explanation 末尾に含まれる「【図解】タイトル＋3列表＋⇒/⚠」形式の
 *    構造化テキストを MultiColTable として再構成した自動生成バッチ(generated.ts から展開)。
 *
 * diagramRegistry.tsx は直接編集しない。登録は呼び出し側(diagramRegistry.tsx)が行う。
 */

function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

const handCrafted: Record<string, () => React.ReactNode> = {
  // ===== hasDiagram:true 33問(diagramDescriptionを忠実に反映) =====

  // hoki-007: 荷重・外力の種類と、数値を定める主体
  ...entry(['hoki-007'], () => (
    <SpecTable
      title="建築物に作用する荷重・外力(令83条)"
      head={['荷重・外力', '定める主体']}
      rows={[
        { k: '固定荷重(G)', v: '建築物各部の自重(令84条)' },
        { k: '積載荷重(P)', v: '室の種類ごとに令85条の数値以上' },
        { k: '積雪荷重(S)', v: '垂直積雪量は特定行政庁が規則で指定(令86条)' },
        { k: '風圧力(W)', v: '基準風速は国土交通大臣が定める(令87条)' },
        { k: '地震力(K)', v: '地域係数Zは国土交通大臣が定める(令88条)' },
      ]}
      note="⚠ 積雪量を国土交通大臣が定めるとするのは誤り(特定行政庁が指定)"
    />
  )),

  // hoki-009: 廊下幅(両側居室1.6m以上・片側居室1.2m以上)
  ...entry(['hoki-009'], () => (
    <CorridorWidthDiagram title="廊下の幅(令119条)" />
  )),

  // hoki-014: 防火壁による1,000㎡以内ごとの面積区画
  ...entry(['hoki-014'], () => (
    <AreaDivisionDiagram
      title="防火壁による面積区画(法26条)"
      zoneSize={1000}
      zoneCount={3}
      dividerLabel="防火壁(屋根面より突出)"
      totalLabel="延べ面積1,000㎡超の建築物は防火壁で1,000㎡以内ごとに区画"
      note="⚠ 開口部の防火設備・防火壁の屋根面突出が必要"
    />
  )),

  // hoki-018: 法27条・特殊建築物の耐火建築物義務
  ...entry(['hoki-018'], () => (
    <SpecTable
      title="特殊建築物と耐火建築物等の義務(法27条・別表第1)"
      head={['用途', '義務が生じる規模']}
      rows={[
        { k: '劇場・映画館等', v: '3階以上の階に居室があるもの等' },
        { k: '病院・児童福祉施設等(就寝)', v: '2階の居室面積等が一定以上' },
        { k: '飲食店・物販店舗等', v: '3階以上かつ床面積の合計により区分' },
        { k: '倉庫・自動車車庫等', v: '階数・床面積により準耐火建築物等も可' },
      ]}
      note="⚠ 用途ごとに階数・床面積の基準が異なる(別表第1を要確認)"
    />
  )),

  // hoki-029: 耐火構造の面積区画(1,500㎡、スプリンクラーで3,000㎡に緩和)
  ...entry(['hoki-029'], () => (
    <AreaDivisionDiagram
      title="耐火構造建築物の面積区画(令112条)"
      zoneSize={1500}
      zoneCount={3}
      dividerLabel="耐火構造の壁・床＋特定防火設備"
      totalLabel="原則1,500㎡以内ごとに区画(SP設置で3,000㎡に緩和)"
      note="⚠ 区画貫通部の特定防火設備(防火戸)の設置が必要"
    />
  )),

  // hoki-036: 避難階段(5階以上・地下2階以下)の設置範囲
  ...entry(['hoki-036'], () => (
    <FloorRangeHighlight
      title="避難階段・特別避難階段の設置範囲(令122条)"
      totalFloors={7}
      highlightFromAbove={5}
      basementFloors={3}
      highlightFromBelow={-2}
      highlightLabel="避難階段又は特別避難階段が必要"
      note="⚠ 地上4階以下・地下1階は通常の直通階段でよい"
    />
  )),

  // hoki-040: 非常用昇降機の乗降ロビー
  ...entry(['hoki-040'], () => (
    <SpecTable
      title="非常用昇降機の乗降ロビー(令129条の13の3)"
      head={['項目', '基準']}
      rows={[
        { k: '対象建築物', v: '高さ31mを超える建築物' },
        { k: '乗降ロビーの床面積', v: '10㎡以上(各階ごと)' },
        { k: '乗降ロビーの構造', v: '耐火構造の壁・床で区画、特定防火設備' },
        { k: '排煙設備', v: '乗降ロビーに設置が必要' },
      ]}
      note="⚠ 31mは「高さ」の基準。階数ではない点に注意"
    />
  )),

  // hoki-044: 工作物の確認申請が必要となる高さ
  ...entry(['hoki-044'], () => (
    <SpecTable
      title="工作物の確認申請(法88条・令138条)"
      head={['工作物', '確認申請が必要な規模']}
      rows={[
        { k: '煙突', v: '高さ6mを超えるもの' },
        { k: '広告塔・高架水槽等', v: '高さ4mを超えるもの' },
        { k: '高架水槽・サイロ等(別区分)', v: '高さ8mを超えるもの' },
        { k: '擁壁', v: '高さ2mを超えるもの' },
      ]}
      note="⚠ 工作物の種類ごとに確認申請が必要な高さの基準が異なる"
    />
  )),

  // hoki-064: 建蔽率の角地緩和(+1/10)
  ...entry(['hoki-064'], () => (
    <SpecTable
      title="建蔽率の角地緩和(法53条3項2号)"
      head={['項目', '内容']}
      rows={[
        { k: '緩和の対象', v: '街区の角にある敷地等(特定行政庁が指定)' },
        { k: '緩和量', v: '指定建蔽率に1/10を加算' },
        { k: '防火地域内の耐火建築物緩和との関係', v: '両方満たせば合計で緩和(+1/10+1/10)' },
      ]}
      note="⚠ 角地緩和と防火地域の緩和は重複して適用できる"
    />
  )),

  // hoki-065: 道路斜線制限
  ...entry(['hoki-065'], () => (
    <RoadSlantSection category="residential" title="道路斜線制限(法56条1項1号)" note="⚠ 住居系1.25・その他の地域等1.5。起点は前面道路の反対側境界線" />
  )),

  // hoki-066: 隣地斜線制限
  ...entry(['hoki-066'], () => (
    <SlantLineSection type="adjacent" title="隣地斜線制限(法56条1項2号)" />
  )),

  // hoki-075: 道路斜線の後退距離による緩和
  ...entry(['hoki-075'], () => (
    <RoadSlantSection withSetback category="residential" title="道路斜線の後退距離緩和(法56条2項)" note="⚠ 後退距離dを前面道路の反対側境界線からさらにdだけ外側(W+d)に加算" />
  )),

  // hoki-084: 天空率による斜線制限の緩和
  ...entry(['hoki-084'], () => (
    <SkyFactorDiagram title="天空率による制限の緩和(法56条7項)" note="⚠ 計画建築物の天空率が適合建築物以上であれば斜線制限は適用されない" />
  )),

  // hoki-086: 幅員の異なる2つの道路に接する敷地の道路斜線
  ...entry(['hoki-086'], () => (
    <DualRoadSlantPlan title="2以上の前面道路がある場合の道路斜線(令132条)" note="⚠ 広い道路の反対側境界線から2W1以内かつ35m以内は広い道路の斜線を適用" />
  )),

  // hoki-093: 用途地域の異なる区域にわたる場合の道路斜線
  ...entry(['hoki-093'], () => (
    <ComparePanel
      title="用途地域が異なる区域にわたる場合の道路斜線(令132条2項)"
      left={{ head: '第二種住居地域側', items: ['容積率等は当該地域の規定', '道路斜線の勾配は1.25又は1.5', '適用距離も当該地域の数値'] }}
      right={{ head: '商業地域側', items: ['容積率等は当該地域の規定', '道路斜線の勾配は1.5', '適用距離も当該地域の数値'] }}
      note="⚠ 建築物の各部分ごとに、その部分がある地域の制限を適用する"
    />
  )),

  // hoki-098: 建蔽率の緩和(公園・広場・水面に接する敷地)
  ...entry(['hoki-098'], () => (
    <ParkAdjacentSiteDiagram title="公園等に接する敷地の建蔽率特例(法53条6項)" note="⚠ 公園等の幅の1/2だけ敷地境界線が外側にあるものとみなして算定" />
  )),

  // hoki-103: 屋内消火栓(1号25m・2号15m)の有効範囲
  ...entry(['hoki-103'], () => (
    <CoverageRadiusDiagram
      title="屋内消火栓の有効範囲(令11条)"
      radii={[
        { label: '1号消火栓', r: 25, color: '#1E5FBE' },
        { label: '2号消火栓', r: 15, color: '#D32F2F' },
      ]}
      note="⚠ 各消火栓の設置位置から半径内に建築物の各部分が包含されるように設ける"
    />
  )),

  // hoki-104: スプリンクラーヘッドの配置(防護面積約9㎡)
  ...entry(['hoki-104'], () => (
    <SprinklerGridDiagram title="スプリンクラーヘッドの配置(令12条)" />
  )),

  // hoki-110: 自動火災報知設備の系統図
  ...entry(['hoki-110'], () => (
    <FlowSteps
      title="自動火災報知設備の系統(令21条)"
      steps={[
        { label: '感知器', sub: '差動式/定温式/煙' },
        { label: '発信機', sub: '手動起動' },
        { label: '受信機', sub: '中継器経由' },
        { label: '音響装置', sub: '一斉鳴動' },
      ]}
      note="⚠ 感知器の種別・設置場所は熱・煙の発生特性に応じて選定する"
    />
  )),

  // hoki-118: 連結送水管の系統図
  ...entry(['hoki-118'], () => (
    <FlowSteps
      title="連結送水管の系統(令29条の2)"
      steps={[
        { label: '送水口', sub: '地上・双口型' },
        { label: '立管', sub: '各階へ分岐' },
        { label: '放水口', sub: '65A双口型' },
        { label: '放水', sub: '消防隊が活動' },
      ]}
      note="⚠ 放水口は各階の階段付近等、消防隊が有効に活動できる位置に設ける"
    />
  )),

  // hoki-130: 11階建て建築物のスプリンクラー(11階以上)
  ...entry(['hoki-130'], () => (
    <FloorRangeHighlight
      title="11階以上の階に適用されるスプリンクラー基準(令12条1項)"
      totalFloors={11}
      highlightFromAbove={11}
      highlightLabel="用途・床面積に関わらず原則設置義務"
      note="⚠ 10階以下は用途・床面積により設置義務の有無が異なる"
    />
  )),

  // hoki-135: 屋内消火栓(1号)のホース接続口の高さ
  ...entry(['hoki-135'], () => (
    <FlowSteps
      title="屋内消火栓設備の構成(規則12条)"
      steps={[
        { label: '水源', sub: '水量を確保' },
        { label: '加圧送水装置', sub: 'ポンプ' },
        { label: '配管', sub: '立管・横管' },
        { label: '消火栓箱', sub: 'GL+1.5m以下' },
      ]}
      note="⚠ ホース接続口は床面から1.5m以下の高さに設ける(1号消火栓)"
    />
  )),

  // hoki-139: 高層建築物(11階以上)の連結送水管
  ...entry(['hoki-139'], () => (
    <FloorRangeHighlight
      title="高層建築物の連結送水管(令29条の2)"
      totalFloors={11}
      highlightFromAbove={11}
      highlightLabel="放水用器具格納箱の設置が必要"
      note="⚠ 非常用エレベーターの乗降ロビーにも放水口を設ける"
    />
  )),

  // hoki-145: 既存防火対象物の消防用設備等(既存不適格)の遡及適用
  ...entry(['hoki-145'], () => (
    <ComparePanel
      title="既存防火対象物の遡及適用(令9条・消防法17条の2の5)"
      left={{ head: '増築・改築が小規模', items: ['延べ面積1/2未満の増築等', '原則、既存部分は従前の基準でよい', '一部設備は遡及適用の対象外'] }}
      right={{ head: '増築・改築が大規模', items: ['延べ面積1/2以上の増築等', '原則、全体が現行基準に適合必要', 'スプリンクラー等一部設備は常に遡及'] }}
      note="⚠ 消防法は建築基準法と異なり遡及適用される設備の範囲が広い"
    />
  )),

  // hoki-148: 動力消防ポンプ設備の系統図
  ...entry(['hoki-148'], () => (
    <FlowSteps
      title="動力消防ポンプ設備の構成(令20条)"
      steps={[
        { label: '防火水槽等', sub: '水源' },
        { label: 'ポンプ', sub: 'エンジン駆動' },
        { label: '消火栓箱', sub: 'ホース収納' },
        { label: 'ノズル', sub: '放水' },
      ]}
      note="⚠ 屋外消火栓設備に比べ可搬性が高いが、操作に人員を要する"
    />
  )),

  // hoki-165: 車椅子使用者用便房
  ...entry(['hoki-165'], () => (
    <WheelchairToiletPlan title="車椅子使用者用便房(バリアフリー法施行令18条)" />
  )),

  // hoki-166: スロープの勾配(1/12)
  ...entry(['hoki-166'], () => (
    <SlopeDiagram title="傾斜路(スロープ)の構造(バリアフリー法施行令11条)" />
  )),

  // hoki-168: バリアフリー対応エレベーターの構造
  ...entry(['hoki-168'], () => (
    <ElevatorCarPlan title="エレベーターのかごの構造(バリアフリー法施行令20条)" />
  )),

  // hoki-175: 建設リサイクル法の発注者への書面交付等の手続きフロー
  ...entry(['hoki-175'], () => (
    <FlowSteps
      title="建設リサイクル法の手続きフロー"
      steps={[
        { label: '事前届出', sub: '法7条' },
        { label: '事前説明', sub: '法10条' },
        { label: '書面交付', sub: '法11条' },
        { label: '分別解体', sub: '法9条' },
        { label: '再資源化', sub: '法16条' },
      ]}
      note="⚠ 発注者への説明(第10条)と書面交付(第11条)は別の手続き"
    />
  )),

  // hoki-192: 建築物衛生法の空気環境測定基準
  ...entry(['hoki-192'], () => (
    <SpecTable
      title="空気環境の調整に関する基準(建築物衛生法施行規則3条の2)"
      head={['項目', '基準値']}
      rows={[
        { k: '浮遊粉じんの量', v: '0.15mg/m³以下' },
        { k: '一酸化炭素の含有率', v: '6ppm以下(特例あり)' },
        { k: '二酸化炭素の含有率', v: '1,000ppm以下' },
        { k: '温度', v: '18℃以上28℃以下' },
        { k: '相対湿度', v: '40%以上70%以下' },
        { k: '気流', v: '0.5m/s以下' },
        { k: 'ホルムアルデヒドの量', v: '0.1mg/m³以下' },
      ]}
      note="⚠ 二酸化炭素は1,000ppm以下(0.1%以下)が基準"
    />
  )),

  // hoki-195: バリアフリー法のエレベーターの構造(hoki-168と同一論点)
  ...entry(['hoki-195'], () => (
    <ElevatorCarPlan title="バリアフリー対応エレベーターのかごの構造" />
  )),

  // hoki-198: 建築基準法施行令の給排水衛生設備関連規定の系統図
  ...entry(['hoki-198'], () => (
    <FlowSteps
      title="給排水衛生設備の系統(令129条の2の5)"
      steps={[
        { label: '給水本管', sub: '水道等' },
        { label: '給水管', sub: '各所へ分岐' },
        { label: '給水栓', sub: '使用箇所' },
        { label: '排水横枝管', sub: '器具排水' },
        { label: '排水竪管', sub: '各階集合' },
        { label: '公共下水道', sub: '放流' },
      ]}
      note="⚠ 建築基準法は給排水設備の構造・材料等の技術的基準を規定する"
    />
  )),

  // hoki-200: 建築物省エネ法のPAL*・BEI判定フロー
  ...entry(['hoki-200'], () => (
    <FlowSteps
      title="建築物エネルギー消費性能基準の判定(省エネ法9条)"
      steps={[
        { label: '外皮性能', sub: 'PAL*算定' },
        { label: '設備性能', sub: '一次エネ算定' },
        { label: 'BEI算定', sub: '設計値/基準値' },
        { label: '判定', sub: 'BEI≦1.0等' },
      ]}
      note="⚠ 非住宅はPAL*(外皮)とBEI(一次エネルギー消費量比)の両方で判定する"
    />
  )),
};

export const kenchikuHokiDiagrams: Record<string, () => React.ReactNode> = {
  ...handCrafted,
  ...kenchikuHokiDiagramsGenerated,
};
