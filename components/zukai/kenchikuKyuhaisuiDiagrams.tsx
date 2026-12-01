import React from 'react';
import { WaterSupplySystemDiagram, QuadCompareGrid, CrossConnectionDiagram, WaterHammerMechanism, TrapCrossSection, TrapGrid, TrapAnatomyDiagram, DoubleTrapDiagram, VentSystemDiagram, StackFlowSection, StackPressureProfile, OffsetVentDiagram, BranchFittingCompare, BranchFixtureOrderDiagram, SpecialFittingCrossSection, GreaseTrapDiagram, RainwaterDrainSystemDiagram, SumpPitDiagram, DrainageSlopeSection, SayakanHeaderDiagram, HighTankHeadDiagram, ReceivingTankStructure, SolarWaterHeaterCompare, PipeInsulationDiagram, SprinklerWetDryDiagram, DelugeSystemDiagram, C } from './KenchikuKyuhaisuiSvg';
import { ComparePanel, SpecTable, FlowSteps, PumpCurve, VentilationTypes, GasCylinder } from './GasSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

// 給水方式4方式の比較データ（ks-119等の「給水方式の比較」系の問題で使用）
const SUPPLY_METHOD_ITEMS = [{ name: '直結直圧方式', feature: '配水管の圧力で直接給水\n水槽不要・水質面で有利', color: C.green },{ name: '直結増圧方式', feature: '増圧ポンプで直接給水\n中規模建物に採用例が増加', color: C.blue },{ name: '高置水槽方式', feature: '屋上水槽から重力給水\n断水・停電時も給水可', color: C.orange },{ name: 'ポンプ直送方式', feature: '加圧ポンプで直接給水\n高置水槽が不要・停電で停止', color: C.purple }];
// 通気方式4方式の比較データ
const VENT_METHOD_ITEMS = [{ name: '伸頂通気方式', feature: '立て管頂部を大気に開放\n最も簡易・小規模向け', color: C.blue },{ name: 'ループ通気方式', feature: '横枝管の最上流から通気立て管へ\n一般的な事務所建築で採用', color: C.green },{ name: '各個通気方式', feature: '器具ごとに通気管を設置\n最も確実だが配管が増える', color: C.orange },{ name: '特殊継手排水システム', feature: '継手内部の旋回流で空気芯を確保\n通気立て管を省略できる', color: C.purple }];
// 消火剤4種の比較データ
const EXTINGUISH_AGENT_ITEMS = [{ name: '水・泡消火剤', feature: '冷却作用・窒息作用\n油火災には泡消火剤を用いる', color: C.blue },{ name: '粉末消火剤', feature: 'リン酸塩等の粉末で窒息・抑制\n速効性が高く電気火災にも対応', color: C.orange },{ name: '不活性ガス(CO₂等)', feature: '酸素濃度を下げて消火\n汚損が少なく電気・油火災に対応', color: C.green },{ name: 'ハロゲン化物消火剤', feature: '連鎖反応を抑制して消火\nオゾン層保護の観点で代替剤に移行', color: C.purple }];

export const kenchikuKyuhaisuiDiagrams: Record<string, () => React.ReactNode> = {
  ...entry(['kyusui-001'], () => (
    <WaterSupplySystemDiagram method="koichi" title="給水設備の系統(高置水槽方式)" />
  )),
  ...entry(['ks-119', 'ks-125', 'ks-208', 'ks5-001', 'ks5-002', 'ks5-003', 'ks5-004', 'ks5-005', 'ks5-006', 'ks5-007', 'ks5-008', 'kyusui-007'], () => (
    <QuadCompareGrid title="給水方式の比較" items={SUPPLY_METHOD_ITEMS} note="⚠ 規模・水質・停電時対応で方式を選定する" />
  )),
  ...entry(['haisui-003', 'haisui-009', 'haisui-014', 'haisui-020', 'haisui-026', 'kj-eisei-027', 'ks-059', 'ks-075', 'ks-078', 'ks-090', 'ks-095', 'ks-100', 'ks-156', 'ks-163', 'ks-179', 'ks-180', 'ks-183', 'ks-189', 'ks-198', 'ks-200', 'ks5-025', 'ks5-026', 'ks5-027', 'ks5-028', 'ks5-029', 'ks5-030', 'ks5-031', 'ks5-032', 'ks5-081', 'ks5-082', 'ks5-083', 'ks5-084', 'ks5-085', 'ks5-086', 'ks5-087', 'ks5-088'], () => (
    <QuadCompareGrid title="通気方式の比較" items={VENT_METHOD_ITEMS} note="⚠ 器具数・規模に応じて通気方式を選定する" />
  )),
  ...entry(['haisui-006'], () => (
    <StackFlowSection title="排水立て管の流量状態" />
  )),
  ...entry(['kj-eisei-030', 'ks-213', 'kyusui-019'], () => (
    <SayakanHeaderDiagram title="さや管ヘッダー工法" />
  )),
  ...entry(['kyusui-013', 'kyusui-021'], () => (
    <HighTankHeadDiagram title="高置水槽の設置高さと揚水ポンプ全揚程" />
  )),
  ...entry(['haisui-017', 'kj-eisei-018', 'ks5-153', 'ks5-154', 'ks5-155', 'ks5-156', 'ks5-157', 'ks5-158', 'ks5-159', 'ks5-160'], () => (
    <SpecialFittingCrossSection title="特殊継手排水システム" />
  )),
  ...entry(['haisui-021', 'ks-188'], () => (
    <OffsetVentDiagram title="排水立て管のオフセット部の処理" />
  )),
  ...entry(['ks-053'], () => (
    <TrapGrid types={['S','P']} title="SトラップとPトラップの比較" />
  )),
  ...entry(['kj-eisei-046', 'ks-056', 'ks-168'], () => (
    <VentSystemDiagram mode="stack" title="伸頂通気方式" />
  )),
  ...entry(['ks-057'], () => (
    <VentSystemDiagram mode="loop" title="ループ通気方式" />
  )),
  ...entry(['ks-071'], () => (
    <DoubleTrapDiagram title="二重トラップ" />
  )),
  ...entry(['ks-077'], () => (
    <TrapGrid types={['S','P','drum','bowl']} title="各種トラップの形状比較" />
  )),
  ...entry(['ks-082'], () => (
    <VentSystemDiagram mode="combined" title="結合通気管" />
  )),
  ...entry(['ks-083'], () => (
    <StackPressureProfile title="排水立管の満流時における圧力分布" />
  )),
  ...entry(['haisui-023', 'ks-089'], () => (
    <BranchFixtureOrderDiagram title="排水横枝管への器具接続順序" />
  )),
  ...entry(['ks-096'], () => (
    <VentSystemDiagram mode="special" title="特殊継手排水システム(通気立管省略)" />
  )),
  ...entry(['ks-098'], () => (
    <BranchFittingCompare title="排水横枝管の分岐継手" />
  )),
  ...entry(['kj-eisei-014', 'ks-102', 'ks5-065', 'ks5-066', 'ks5-067', 'ks5-068', 'ks5-069', 'ks5-070', 'ks5-071', 'ks5-072'], () => (
    <WaterSupplySystemDiagram method="koichi" title="高置水槽方式の給水システム" />
  )),
  ...entry(['ks-122'], () => (
    <SpecTable title="給水管の局部抵抗(直管換算長の例)" head={['部材', '直管換算長の目安']} rows={[{ k: '90度エルボ', v: '管径の20〜30倍' },{ k: 'チーズ(分流側)', v: '管径の40〜60倍' },{ k: '仕切弁(全開)', v: '管径の数倍程度' },{ k: '逆止弁(スイング式)', v: '管径の80〜100倍程度' }]} note="⚠ 局部抵抗は直管換算長に置き換えて合計する" />
  )),
  ...entry(['kj-eisei-044', 'ks-110', 'ks-124', 'ks5-073', 'ks5-074', 'ks5-075', 'ks5-076', 'ks5-077', 'ks5-078', 'ks5-079', 'ks5-080', 'kyusui-002'], () => (
    <WaterHammerMechanism title="ウォーターハンマーの発生メカニズム" />
  )),
  ...entry(['ks-137'], () => (
    <SprinklerWetDryDiagram title="湿式・乾式スプリンクラー設備の比較" />
  )),
  ...entry(['ks-147'], () => (
    <SolarWaterHeaterCompare title="太陽熱利用給湯設備(自然循環式・強制循環式)" />
  )),
  ...entry(['ks-149'], () => (
    <DelugeSystemDiagram title="一斉開放弁方式(デリュージュ)" />
  )),
  ...entry(['ks-150'], () => (
    <PipeInsulationDiagram title="給湯配管の保温と熱損失" />
  )),
  ...entry(['ks-154'], () => (
    <TrapCrossSection type="bowl" title="わんトラップ(ベルトラップ)" />
  )),
  ...entry(['ks-166'], () => (
    <TrapCrossSection type="drum" title="ドラムトラップ" />
  )),
  ...entry(['haisui-012'], () => (
    <DrainageSlopeSection title="排水勾配と流速" />
  )),
  ...entry(['ks-058'], () => (
    <VentSystemDiagram mode="individual" title="各個通気方式" />
  )),
  ...entry(['haisui-002', 'haisui-019', 'kj-eisei-017', 'kj-eisei-019', 'kj-eisei-035', 'kj-eisei-036', 'ks-052', 'ks-054', 'ks-055', 'ks-093', 'ks-176', 'ks-177', 'ks-190', 'ks5-017', 'ks5-018', 'ks5-019', 'ks5-020', 'ks5-021', 'ks5-022', 'ks5-023', 'ks5-024'], () => (
    <TrapAnatomyDiagram title="トラップの封水と破封" />
  )),
  ...entry(['haisui-004', 'ks-061', 'ks-170', 'ks-196'], () => (
    <GreaseTrapDiagram title="グリース阻集器の構造" />
  )),
  ...entry(['haisui-007', 'kj-eisei-028', 'ks-068', 'ks-069', 'ks-080', 'ks-087'], () => (
    <RainwaterDrainSystemDiagram title="雨水排水の系統" />
  )),
  ...entry(['haisui-010', 'haisui-022', 'kj-eisei-020', 'ks-070'], () => (
    <FlowSteps title="浄化槽の処理フロー" steps={[{ label: '流入' },{ label: '嫌気処理', sub: 'ろ床等' },{ label: '好気処理', sub: '接触ばっき等' },{ label: '沈殿分離' },{ label: '塩素滅菌' },{ label: '放流' }]} />
  )),
  ...entry(['haisui-001', 'haisui-025', 'ks-051', 'ks-086', 'ks-171', 'ks-197', 'ks5-033', 'ks5-034', 'ks5-035', 'ks5-036', 'ks5-037', 'ks5-038', 'ks5-039', 'ks5-040'], () => (
    <DrainageSlopeSection title="排水横管の勾配と流れ" />
  )),
  ...entry(['haisui-005', 'haisui-016', 'kj-eisei-041', 'ks-065', 'ks-079', 'ks-097', 'ks-159', 'ks-167', 'ks-181', 'ks-186', 'ks-191', 'ks-195', 'ks-199', 'ks5-121', 'ks5-122', 'ks5-123', 'ks5-124', 'ks5-125', 'ks5-126', 'ks5-127', 'ks5-128'], () => (
    <SumpPitDiagram title="排水槽(汚水槽・雑排水槽)の構造" />
  )),
  ...entry(['kj-eisei-037', 'kj-eisei-040', 'ks-106', 'ks-107', 'ks-120', 'ks-205', 'ks-210', 'ks5-009', 'ks5-010', 'ks5-011', 'ks5-012', 'ks5-013', 'ks5-014', 'ks5-015', 'ks5-016', 'kyusui-003', 'kyusui-014', 'kyusui-015'], () => (
    <CrossConnectionDiagram title="クロスコネクションと逆流防止" />
  )),
  ...entry(['kj-eisei-015', 'ks-103', 'ks-202', 'ks-209'], () => (
    <WaterSupplySystemDiagram method="pumpDirect" title="ポンプ直送方式" />
  )),
  ...entry(['ks-114'], () => (
    <WaterSupplySystemDiagram method="directBoost" title="直結増圧方式" />
  )),
  ...entry(['ks-101'], () => (
    <WaterSupplySystemDiagram method="directPressure" title="直結直圧方式" />
  )),
  ...entry(['ks-219'], () => (
    <WaterSupplySystemDiagram method="pressureTank" title="圧力タンク方式" />
  )),
  ...entry(['ks-243', 'ks-244', 'kyusui-018'], () => (
    <PumpCurve title="ポンプの性能曲線と運転点" />
  )),
  ...entry(['kj-eisei-047', 'ks-113', 'ks-203', 'ks-221', 'ks5-097', 'ks5-098', 'ks5-099', 'ks5-100', 'ks5-101', 'ks5-102', 'ks5-103', 'ks5-104', 'kyusui-009'], () => (
    <SpecTable title="給水設備の水質管理" head={['項目', '内容']} rows={[{ k: '残留塩素', v: '給水栓末端で遊離残留塩素0.1mg/L以上を確保' },{ k: '貯留時間', v: '水槽は過大にせず滞留時間を短くする' },{ k: '定期検査', v: '簡易専用水道は年1回以上の清掃・水質検査' },{ k: '配管材料', v: '内面の防食・衛生性に配慮した材料を選定' }]} note="⚠ 水槽を過大にすると滞留時間が延び水質が劣化する" />
  )),
  ...entry(['ks-108', 'ks-109', 'ks-118', 'ks-121', 'ks-204', 'ks-216', 'kyusui-006', 'kyusui-016'], () => (
    <ReceivingTankStructure title="受水槽の構造・点検スペース" />
  )),
  ...entry(['kj-eisei-022', 'kj-eisei-053', 'ks-136', 'ks-140', 'ks-246', 'ks5-089', 'ks5-090', 'ks5-091', 'ks5-092', 'ks5-093', 'ks5-094', 'ks5-095', 'ks5-096', 'shouka-001', 'shouka-002', 'shouka-012', 'shouka-024'], () => (
    <SpecTable title="スプリンクラー設備の基準" head={['項目', '内容']} rows={[{ k: 'ヘッドの型式', v: '閉鎖型(標準型・小区画型等)と開放型に区分' },{ k: '水源水量', v: 'ヘッド個数×規定水量(標準型で概ね1.6m³/個程度)で算定' },{ k: '設置間隔', v: '天井高さ・耐火構造等により1個当たりの防護面積が異なる' },{ k: '放水圧力', v: '標準型で0.1MPa以上・80L/min以上を確保' }]} note="⚠ ヘッドの型式と設置条件の組合せを取り違えない" />
  )),
  ...entry(['kj-eisei-023', 'ks-141', 'shouka-004', 'shouka-020'], () => (
    <FlowSteps title="泡消火設備の放射の仕組み" steps={[{ label: '泡消火薬剤' },{ label: '混合器', sub: '水と薬剤を混合' },{ label: '発泡器・ノズル' },{ label: '泡で窒息消火' }]} note="⚠ 油火災に適し、水だけでは消火できない火災に有効" />
  )),
  ...entry(['ks-143', 'shouka-008'], () => (
    <SpecTable title="不活性ガス消火設備" head={['項目', '内容']} rows={[{ k: '主な薬剤', v: '二酸化炭素(CO₂)・窒素・IG-541等' },{ k: '消火原理', v: '酸素濃度を下げる窒息作用(汚損が少ない)' },{ k: '適応火災', v: '電気火災・油火災に適する' },{ k: '人体への配慮', v: '放射前に退避時間を確保し音響警報を鳴らす' }]} note="⚠ CO₂は酸素濃度低下により人体に危険、退避を優先する" />
  )),
  ...entry(['ks-138', 'shouka-003'], () => (
    <ComparePanel title="屋内消火栓の1号・2号" left={{ head: '1号消火栓', items: ['2人操作が基本', '放水量150L/min以上', '大規模・高火災危険度向け'] }} right={{ head: '2号消火栓(易操作性)', items: ['1人で操作可能', '放水量60〜80L/min程度', 'ホースが軽く展張しやすい'] }} note="⚠ 用途規模に応じて号数を選定する" />
  )),
  ...entry(['kj-eisei-055', 'ks-144', 'shouka-013'], () => (
    <SpecTable title="屋外消火栓設備" head={['項目', '内容']} rows={[{ k: '設置目的', v: '建物1階・2階および隣接建物への延焼防止' },{ k: '放水能力', v: '1個当たり350L/min以上、放水圧力0.25MPa以上' },{ k: '水源水量', v: '設置個数(最大2個)×7m³以上' },{ k: '設置位置', v: '建物の各部分から歩行距離40m以内' }]} note="⚠ 屋内消火栓と水量・放水能力の基準を混同しない" />
  )),
  ...entry(['kj-eisei-056', 'ks-145', 'shouka-007'], () => (
    <SpecTable title="連結送水管設備" head={['項目', '内容']} rows={[{ k: '目的', v: '消防隊が消火活動で使用する専用配管' },{ k: '送水口', v: '消防ポンプ車が接続する地上式・壁埋込式の口' },{ k: '放水口', v: '各階に設置し消防隊がホースを接続して放水' },{ k: '中継ポンプ', v: '高層建物では送水圧力を補うため設置' }]} note="⚠ 居住者が使う屋内消火栓とは異なり消防隊専用の設備" />
  )),
  ...entry(['kj-eisei-057', 'ks-146', 'shouka-014'], () => (
    <SpecTable title="消防用水" head={['項目', '内容']} rows={[{ k: '目的', v: '大規模building等での消防隊の水源確保' },{ k: '必要水量', v: '一般に20m³以上(建築物の規模により算定)' },{ k: '形式', v: '防火水槽・プールの代用・井戸等' },{ k: '採水口', v: '消防車が容易に採水できる位置に設置' }]} note="⚠ 屋内消火栓等の水源とは別に確保される大規模建物向けの水源" />
  )),
  ...entry(['kj-eisei-024', 'kj-eisei-025', 'kj-eisei-054', 'ks-139', 'ks-142', 'ks-234', 'ks-235', 'ks-242', 'ks-249', 'ks-250', 'ks5-057', 'ks5-058', 'ks5-059', 'ks5-060', 'ks5-061', 'ks5-062', 'ks5-063', 'ks5-064', 'shouka-006', 'shouka-015', 'shouka-016', 'shouka-019'], () => (
    <QuadCompareGrid title="消火剤の種類と消火原理" items={EXTINGUISH_AGENT_ITEMS} note="⚠ 火災の種類(普通・油・電気)に適した消火剤を選ぶ" />
  )),
  ...entry(['kj-eisei-043', 'ks-229', 'ks-230', 'ks-240', 'ks-248'], () => (
    <VentilationTypes title="ガス機器の給排気方式" />
  )),
  ...entry(['ks-135', 'ks-238', 'ks-245', 'shouka-010'], () => (
    <GasCylinder title="LPG容器の構造と充填率" />
  )),
  ...entry(['ks-134'], () => (
    <SpecTable title="マイコンメーターの機能" head={['機能', '内容']} rows={[{ k: '地震感知', v: '設定値以上の揺れでガスを自動遮断' },{ k: '異常流量', v: '長時間の多量使用や急な流量増加を検知して遮断' },{ k: '圧力低下', v: '供給圧力の異常低下を検知して遮断' },{ k: '復帰', v: '安全確認後に利用者自身が復帰操作を行う' }]} note="⚠ マイコンメーターはガス漏れそのものを検知するものではない" />
  )),
  ...entry(['kj-eisei-042', 'ks-148', 'ks-228', 'ks-236', 'ks-237', 'ks5-049', 'ks5-050', 'ks5-051', 'ks5-052', 'ks5-053', 'ks5-054', 'ks5-055', 'ks5-056', 'shouka-005', 'shouka-021'], () => (
    <SpecTable title="都市ガス・LPGの基本" head={['項目', '内容']} rows={[{ k: '都市ガス(13A等)', v: '空気より軽く、漏れると上方に拡散' },{ k: 'LPG', v: '空気より重く、漏れると下方に滞留' },{ k: 'ガバナ(整圧器)', v: '導管内の圧力を利用先に適した圧力へ調整' },{ k: 'マイコンメーター', v: '地震・異常流量・圧力低下時に自動遮断' }]} note="⚠ 比重の違いにより警報器の設置高さが異なる" />
  )),
  ...entry(['ks-126', 'ks-127'], () => (
    <ComparePanel title="中央式・局所式給湯" left={{ head: '中央式給湯', items: ['機械室等で集中的に加熱', '配管が長く熱損失が増える', '同時に多数の給湯箇所に対応'] }} right={{ head: '局所式給湯', items: ['使用箇所ごとに加熱器を設置', '配管が短く待ち湯が少ない', '住宅や小規模施設に多い'] }} note="⚠ 建物規模・使用箇所数に応じて方式を選定する" />
  )),
  ...entry(['ks-128', 'ks-129', 'ks-232', 'ks-241'], () => (
    <ComparePanel title="貯湯式・瞬間式給湯器" left={{ head: '貯湯式', items: ['タンクに湯を蓄えて供給', '同時使用の変動に強い', '容量に応じた設置スペースが必要'] }} right={{ head: '瞬間式', items: ['使用時にその場で加熱', '貯湯タンクが不要', '大流量同時使用には台数が必要'] }} note="⚠ 使用パターン(同時使用の多さ)で方式を選定する" />
  )),
  ...entry(['kj-eisei-032', 'ks-226'], () => (
    <SpecTable title="ヒートポンプ給湯機" head={['項目', '内容']} rows={[{ k: '原理', v: '空気の熱を圧縮・移動させて湯を作る(COPが高い)' },{ k: '冷媒', v: '自然冷媒(CO₂等)を用いる機種が広く採用' },{ k: '運転', v: '深夜電力を利用し貯湯タンクに蓄える方式が多い' },{ k: '特徴', v: '電気ヒーターに比べ消費電力が少ない' }]} note="⚠ COP(効率)の高さが電気ヒーター式との主な違い" />
  )),
  ...entry(['kj-eisei-013', 'ks-130', 'ks-131', 'ks-132', 'ks-239', 'ks5-041', 'ks5-042', 'ks5-043', 'ks5-044', 'ks5-045', 'ks5-046', 'ks5-047', 'ks5-048', 'ks5-113', 'ks5-114', 'ks5-115', 'ks5-116', 'ks5-117', 'ks5-118', 'ks5-119', 'ks5-120', 'kyusui-011'], () => (
    <SpecTable title="給湯設備の基本事項" head={['項目', '内容']} rows={[{ k: '給湯温度', v: '一般に60℃前後、レジオネラ対策で55℃以上を保つ' },{ k: '膨張対策', v: '加熱による水の膨張に備え膨張管・膨張タンクを設置' },{ k: '安全対策', v: '異常昇圧に備え逃し弁(安全弁)を設置' },{ k: 'スケール対策', v: '硬度成分の析出を抑えるため適正温度で運用' }]} note="⚠ 密閉式の加熱装置には必ず逃し弁が必要" />
  )),
  ...entry(['kj-eisei-038', 'kj-eisei-048', 'ks-067', 'ks-092', 'ks-231', 'kyusui-005', 'kyusui-024'], () => (
    <SpecTable title="衛生器具の必要水圧と水頭換算" head={['器具の必要水圧', '水頭換算']} rows={[{ k: '一般給水栓(30kPa)', v: '約3m相当' },{ k: '洗浄弁・シャワー(70kPa)', v: '約7m相当' },{ k: '必要高さ', v: '必要水頭+管内摩擦損失以上を確保' }]} note="⚠ 器具ごとの必要水圧を水頭に換算して配管計画に用いる" />
  )),
  ...entry(['kj-eisei-039', 'ks-111', 'ks-178', 'kyusui-008'], () => (
    <SpecTable title="給水・給湯配管材料の特徴" head={['材料', '特徴']} rows={[{ k: '硬質ポリ塩化ビニル管(VP)', v: '耐熱性は低く(約60℃)給湯には不向き' },{ k: '架橋ポリエチレン管', v: '可とう性があり継手が少ない。紫外線に弱い' },{ k: 'ステンレス鋼管', v: '耐食性に優れ給水・給湯双方に使用可' },{ k: 'ライニング鋼管', v: '鋼管の内面を樹脂等で防食したもの' }]} note="⚠ 耐熱性のない材料を給湯配管に使わない" />
  )),
  ...entry(['ks-133', 'shouka-023'], () => (
    <ComparePanel title="都市ガスとLPGの比較" left={{ head: '都市ガス(13A等)', items: ['空気より軽く上方に拡散', '導管(ガバナ経由)で供給', '大規模建物・都市部で普及'] }} right={{ head: 'LPG(液化石油ガス)', items: ['空気より重く下方に滞留', '容器(ボンベ)やバルク供給', '郊外・戸建て等で広く使用'] }} note="⚠ 比重の違いにより警報器の設置高さが異なる" />
  )),
};
