import React from 'react';
import { View } from 'react-native';
import { ComparePanel, ThreeWayCompare, FlowSteps, SpecTable } from './GasSvg';
import { Steps } from './ZukaiSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

// ===== FP リスク管理：18種の基本論点テンプレート（risk6/7の周期的トピック構成に対応） =====
const topicRenders: Array<() => React.ReactNode> = [
  // 0: 申込み・告知・責任開始
  () => (
    <FlowSteps
      title="生命保険契約の成立プロセス"
      steps={[
        { label: '申込み', sub: '申込書提出' },
        { label: '告知', sub: '健康状態等を正確に' },
        { label: '診査', sub: '必要な場合のみ' },
        { label: '第1回保険料', sub: '払込み' },
        { label: '承諾', sub: '保険会社の引受判断' },
        { label: '責任開始', sub: '原則3要件完了時' },
      ]}
      note="⚠ 告知義務違反（故意・重過失）があると保険会社は契約を解除できる／クーリング・オフは申込日と書面受領日の遅い方から8日以内"
    />
  ),
  // 1: 保険業法・保険法・少額短期保険業者
  () => (
    <SpecTable
      title="保険業法・保険法・少額短期保険業者"
      head={['項目', '内容']}
      rows={[
        { k: '保険業法', v: '保険会社の業務規制。意向把握義務・情報提供義務を課す' },
        { k: '保険法', v: '契約当事者間のルール（片面的強行規定で契約者に不利な特約は無効）' },
        { k: '少額短期保険業者', v: '登録制。1人当たり保険金額の上限は原則1,000万円（生命保険は300万円）、保険期間は生保・医療1年、損保2年以内' },
      ]}
      note="⚠ 少額短期保険業者は保険契約者保護機構の対象外"
    />
  ),
  // 2: 保護機構・ソルベンシーマージン比率
  () => (
    <ComparePanel
      title="保険契約者保護機構"
      left={{ head: '生命保険契約者保護機構', items: ['生保会社破綻時に対応', '高予定利率契約は補償率低下あり', '原則90%まで補償', '少短業者は対象外'] }}
      right={{ head: '損害保険契約者保護機構', items: ['損保会社破綻時に対応', '自賠責・地震保険は100%補償', '火災保険等は破綻後3ヵ月は100%、以降80%', '少短業者は対象外'] }}
      note="⚠ ソルベンシー・マージン比率が200%未満になると早期是正措置の対象となる"
    />
  ),
  // 3: 死亡保障商品（定期・終身・養老）
  () => (
    <ThreeWayCompare
      title="死亡保障の基本3タイプ"
      panels={[
        { head: '定期保険', items: ['一定期間のみ保障', '満期保険金なし', '保険料は割安'] },
        { head: '終身保険', items: ['保障が一生涯続く', '解約返戻金あり', '保険料は高め'] },
        { head: '養老保険', items: ['死亡・満期で同額', '貯蓄性が高い', '保険料は最も高い'] },
      ]}
      note="⚠ 収入保障保険は死亡時期が遅いほど受取総額が少なくなる（定額型の定期保険とは異なる）"
    />
  ),
  // 4: こども保険・変額保険・団体保険
  () => (
    <ThreeWayCompare
      title="こども保険・変額保険・団体保険"
      panels={[
        { head: 'こども保険（学資保険）', items: ['祝金・満期学資金', '契約者死亡時は保険料免除', '返戻率は商品差が大きい'] },
        { head: '変額保険', items: ['運用成果で保険金額が変動', '死亡保険金は最低保証あり', '満期・年金は保証なし'] },
        { head: '団体保険', items: ['企業等が契約者', '個人より低コスト', '退職等で資格を失う'] },
      ]}
    />
  ),
  // 5: 個人年金保険
  () => (
    <ThreeWayCompare
      title="個人年金保険の受取方式"
      panels={[
        { head: '確定年金', items: ['生死問わず一定期間受取', '早期死亡でも残り期間分を遺族が受取'] },
        { head: '有期年金', items: ['生存中かつ一定期間のみ', '死亡で支払終了（保証期間付が一般的）'] },
        { head: '終身年金', items: ['生存中は一生涯受取', '長生きリスクに対応'] },
      ]}
      note="⚠ 税制適格特約付き個人年金は個人年金保険料控除の対象"
    />
  ),
  // 6: 保険料の仕組み・剰余金・配当
  () => (
    <SpecTable
      title="保険料の仕組みと剰余金"
      head={['要素', '内容']}
      rows={[
        { k: '大数の法則', v: '対象数が多いほど事故発生確率の予測精度が上がる' },
        { k: '予定死亡率', v: '死亡率が予定より低いと「死差益」が生じる' },
        { k: '予定利率', v: '運用実績が予定より良いと「利差益」が生じる' },
        { k: '予定事業費率', v: '実際の費用が予定より少ないと「費差益」が生じる' },
        { k: '剰余金・配当', v: '三利源（死差・利差・費差）の合計を契約者に配当' },
      ]}
    />
  ),
  // 7: 契約の継続・見直し制度
  () => (
    <ComparePanel
      title="契約の継続・見直し制度"
      left={{ head: '払済保険', items: ['以後の保険料payment停止', '保険金額は減少', '元の保障種類のまま継続（特約消滅）'] }}
      right={{ head: '延長保険', items: ['解約返戻金を保険料に充当', '保険金額は変えず保険期間を短縮', '一定期間後に消滅'] }}
      note="⚠ 契約者貸付は解約返戻金の一定範囲内で利用可／自動振替貸付は保険料払込猶予期間満了時に自動適用／失効後も所定期間内なら復活可（告知・健康状態の確認が必要）"
    />
  ),
  // 8: 生命保険料控除
  () => (
    <SpecTable
      title="生命保険料控除（新制度・2012年以後契約）"
      head={['区分', '控除額（所得税）']}
      rows={[
        { k: '一般生命保険料', v: '最高4万円' },
        { k: '介護医療保険料', v: '最高4万円' },
        { k: '個人年金保険料（税制適格）', v: '最高4万円' },
        { k: '合計上限', v: '最高12万円' },
      ]}
      note="⚠ 旧制度は一般・個人年金の2区分で各最高5万円、合計上限10万円"
    />
  ),
  // 9: 死亡保険金の課税関係
  () => (
    <SpecTable
      title="死亡保険金の課税関係（契約者・被保険者・受取人の組合せ）"
      head={['契約者/被保険者/受取人', '課される税']}
      rows={[
        { k: '夫/夫/妻（契約者＝被保険者）', v: '相続税（受取人が法定相続人なら非課税枠あり）' },
        { k: '夫/妻/夫（契約者＝受取人）', v: '所得税・住民税（一時所得）' },
        { k: '夫/妻/子（契約者・被保険者・受取人が全員異なる）', v: '贈与税' },
      ]}
      note="⚠ 相続税の非課税限度額＝500万円×法定相続人の数"
    />
  ),
  // 10: 法人契約の経理処理
  () => (
    <SpecTable
      title="法人契約定期保険の保険料処理（最高解約返戻率による区分）"
      head={['最高解約返戻率', '前半期間の取扱い']}
      rows={[
        { k: '50%以下', v: '全額を損金算入' },
        { k: '50%超70%以下', v: '前半4割：60%損金・40%資産計上' },
        { k: '70%超85%以下', v: '前半4割：40%損金・60%資産計上' },
        { k: '85%超', v: '当初10年：10%損金・90%資産計上（以降段階的に変化）' },
      ]}
      note="⚠ 養老保険（福利厚生プラン）はハーフタックス（1/2資産・1/2福利厚生費）が原則"
    />
  ),
  // 11: 損害保険の基礎
  () => (
    <SpecTable
      title="損害保険の基礎用語"
      head={['用語', '内容']}
      rows={[
        { k: '保険価額', v: '保険の対象の評価額（損害保険金の限度の基準）' },
        { k: '保険金額', v: '契約上設定した補償の上限額' },
        { k: '比例てん補（一部保険）', v: '保険金額が保険価額より低い場合、比率に応じて減額支払い' },
        { k: '被保険利益', v: '保険の対象について契約者等が有する経済的利益' },
        { k: '重複保険', v: '同一の被保険利益に複数契約。各社で分担して支払う' },
        { k: '保険代位', v: '保険金支払後、保険会社が被保険者の権利を取得すること' },
      ]}
    />
  ),
  // 12: 火災保険と地震保険
  () => (
    <ComparePanel
      title="火災保険と地震保険"
      left={{ head: '火災保険', items: ['火災・落雷・風水災等', '地震・噴火・津波による損害は対象外', '新価（再調達価額）で契約するのが一般的'] }}
      right={{ head: '地震保険', items: ['火災保険に付帯して契約', '保険金額は火災保険の30〜50%の範囲', '損害区分は全損・大半損・小半損・一部損の4区分'] }}
      note="⚠ 地震を原因とする火災は火災保険単独では補償されない"
    />
  ),
  // 13: 自動車保険
  () => (
    <ComparePanel
      title="自賠責保険と任意保険"
      left={{ head: '自賠責保険（強制）', items: ['対人賠償のみ（対物・自損は対象外）', '死亡3,000万円・後遺障害最高4,000万円等', '全車両に加入義務'] }}
      right={{ head: '任意保険', items: ['対人・対物・車両・人身傷害等を任意選択', '自賠責の上乗せ補償として機能', 'ノンフリート等級で保険料が変動'] }}
    />
  ),
  // 14: 傷害保険
  () => (
    <SpecTable
      title="傷害保険の補償範囲"
      head={['種類', '補償範囲']}
      rows={[
        { k: '普通傷害保険', v: '国内外问わず日常生活の急激・偶然・外来の事故' },
        { k: '家族傷害保険', v: '本人＋家族をまとめて1契約で補償' },
        { k: '国内旅行傷害保険', v: '国内旅行中の事故（食中毒も対象）' },
        { k: '海外旅行傷害保険', v: '海外旅行中の事故・疾病・救援者費用も対象' },
      ]}
      note="⚠ 普通傷害保険は国内旅行傷害保険と異なり、細菌性食中毒は原則対象外"
    />
  ),
  // 15: 賠償責任保険
  () => (
    <ThreeWayCompare
      title="主な賠償責任保険の使い分け"
      panels={[
        { head: '個人賠償責任保険', items: ['日常生活上の事故', '自転車事故も対象', '業務上の事故は対象外'] },
        { head: '施設所有（管理）者賠償責任保険', items: ['施設の欠陥・管理不備', '業務遂行中の事故'] },
        { head: '生産物賠償責任保険（PL保険）', items: ['製造・販売した製品の欠陥', '引渡し後の事故が対象'] },
      ]}
      note="⚠ 請負業者賠償・受託者賠償・D&O保険・サイバー保険等は対象リスクに応じて個別に契約する"
    />
  ),
  // 16: 医療保険・がん保険等第三分野
  () => (
    <ComparePanel
      title="医療保険とがん保険"
      left={{ head: '医療保険', items: ['入院・手術給付金が中心', '支払限度日数の制限あり', '引受基準緩和型・無選択型もある'] }}
      right={{ head: 'がん保険', items: ['契約から90日程度の不担保期間あり', '上皮内新生物は上皮内がんとして一定の給付あり（商品差あり）', '入院給付金に支払限度日数なし（無制限）'] }}
      note="⚠ 特定疾病保障保険は三大疾病（がん・急性心筋梗塞・脳卒中）で生前給付、給付後契約は消滅（複数回給付型もある）"
    />
  ),
  // 17: リスクマネジメント
  () => (
    <SpecTable
      title="リスクマネジメントの基本"
      head={['区分', '内容']}
      rows={[
        { k: '純粋リスク', v: '損失のみが発生（火災・事故等）＝保険の対象' },
        { k: '投機的リスク', v: '損失と利益の両方の可能性（株式投資等）＝保険の対象外' },
        { k: 'リスクコントロール', v: 'リスクの回避・損失防止・損失低減など' },
        { k: 'リスクファイナンシング', v: 'リスク移転（保険）・リスク保有（自己負担）' },
      ]}
    />
  ),
];

// ===== 追加トピック（周期構成に含まれないが頻出する論点） =====
const kyosaiRender = () => (
  <ComparePanel
    title="共済と民間保険会社の保険"
    left={{ head: '共済（JA共済・こくみん共済coop等）', items: ['組合員・利用者が対象（根拠法は各共済ごとに異なる）', '保険業法の直接適用は受けない', '相互扶助の考え方が基本'] }}
    right={{ head: '民間保険会社', items: ['保険業法の規制を受ける', '保険契約者保護機構の対象', '不特定多数と契約可能'] }}
  />
);
const danshinRender = () => (
  <FlowSteps
    title="団体信用生命保険（団信）の仕組み"
    steps={[
      { label: '住宅ローン契約', sub: '金融機関と契約' },
      { label: '団信に加入', sub: '保険料は金融機関負担が多い' },
      { label: '被保険者が死亡等', sub: '高度障害も対象の場合あり' },
      { label: '保険金支払い', sub: '受取人は金融機関' },
      { label: '残債を完済', sub: '遺族の住宅ローン負担が消滅' },
    ]}
    note="⚠ 保険金は金融機関が受け取り直接ローンに充当されるため、遺族への税負担は生じない"
  />
);
const halftaxRender = () => (
  <SpecTable
    title="ハーフタックスプラン（養老保険の福利厚生プラン）"
    head={['要件/処理', '内容']}
    rows={[
      { k: '契約形態', v: '契約者＝法人、被保険者＝役員・従業員全員、死亡保険金受取人＝被保険者の遺族、満期保険金受取人＝法人' },
      { k: '保険料処理', v: '1/2を資産計上（保険料積立金）、1/2を福利厚生費として損金算入' },
      { k: '加入要件', v: '普遍的加入（全員加入）が原則。恣意的な加入は福利厚生プランとして認められない場合がある' },
    ]}
  />
);

const calcCoinsuranceRender = () => (
  <Steps
    title="比例てん補（コインシュアランス条項）の計算"
    steps={[
      '保険価額・保険金額・コインシュアランス率を確認する',
      '必要な保険金額＝保険価額×コインシュアランス率（例：80%）を求める',
      '保険金額が必要額に足りない比率を求める：保険金額÷必要保険金額',
      '支払保険金＝損害額×（保険金額÷必要保険金額）で計算する',
    ]}
  />
);
const calcJishinKojoRender = () => (
  <Steps
    title="地震保険料控除額の計算（所得税）"
    steps={[
      '年間に支払った地震保険の保険料を確認する',
      '支払保険料が5万円以下なら、その全額が控除額となる',
      '支払保険料が5万円を超える場合は、控除額は一律5万円となる',
      '住民税は別途、支払保険料の1/2（上限2.5万円）で計算する',
    ]}
  />
);
const calcSeimeiKojoRender = () => (
  <Steps
    title="生命保険料控除額の計算（新制度・所得税）"
    steps={[
      '一般・介護医療・個人年金の各区分ごとに年間支払保険料を確認する',
      '各区分とも、控除額は最高4万円（支払保険料が8万円を超えると一律4万円）',
      '各区分の控除額を合計する（3区分合計の上限は12万円）',
      '住民税は各区分最高2.8万円・合計上限7万円で別途計算する',
    ]}
  />
);
const calcIzokuShikinRender = () => (
  <Steps
    title="必要保障額（遺族に必要な生活資金）の計算"
    steps={[
      '遺族の支出見込総額（生活費・住居費・教育費等）を合計する',
      '遺族の収入見込総額（遺族年金・金融資産・配偶者の収入等）を合計する',
      '必要保障額＝支出見込総額－収入見込総額 で算出する',
      '必要保障額を目安に、死亡保障の不足分を保険で準備する',
    ]}
  />
);

export const fpRiskDiagrams: Record<string, () => React.ReactNode> = {
  // ===== risk6・risk7：18トピック＋計算問題が周期的に出現する構成（fp_risk_400〜721） =====
  ...(() => {
    const map: Record<string, () => React.ReactNode> = {};
    const base = 400;
    for (let cycle = 0; cycle <= 16; cycle++) {
      const slots = cycle < 16 ? 19 : 18;
      for (let slot = 0; slot < slots; slot++) {
        const num = base + cycle * 19 + slot;
        const id = `fp_risk_${num}`;
        if (slot < 18) {
          map[id] = topicRenders[slot];
        } else if (cycle <= 3) {
          map[id] = calcCoinsuranceRender;
        } else if (cycle <= 6) {
          map[id] = calcJishinKojoRender;
        } else if (cycle <= 9) {
          map[id] = calcSeimeiKojoRender;
        } else if (cycle <= 12) {
          map[id] = calcIzokuShikinRender;
        } else {
          map[id] = topicRenders[9];
        }
      }
    }
    return map;
  })(),

  // ===== 個別問題（risk.ts, risk3〜risk5.ts）：トピック別に割当 =====
  ...entry(['fp_risk_02', 'fp_risk_68', 'fp_risk_69', 'fp_risk_130', 'fp_risk_270', 'fp_risk_275', 'fp_risk_290', 'fp_risk_296', 'fp_risk_318'], topicRenders[0]),
  ...entry(['fp_risk_66', 'fp_risk_92', 'fp_risk_93', 'fp_risk_94', 'fp_risk_100', 'fp_risk_155', 'fp_risk_156', 'fp_risk_231', 'fp_risk_232', 'fp_risk_251'], topicRenders[1]),
  ...entry(['fp_risk_70', 'fp_risk_71', 'fp_risk_99', 'fp_risk_316', 'fp_risk_317'], topicRenders[2]),
  ...entry(['fp_risk_122', 'fp_risk_124', 'fp_risk_141', 'fp_risk_227', 'fp_risk_269', 'fp_risk_286', 'fp_risk_298'], topicRenders[3]),
  ...entry(['fp_risk_123', 'fp_risk_147', 'fp_risk_148', 'fp_risk_300'], topicRenders[4]),
  ...entry(['fp_risk_04', 'fp_risk_107', 'fp_risk_161'], topicRenders[5]),
  ...entry(['fp_risk_01', 'fp_risk_03', 'fp_risk_294'], topicRenders[6]),
  ...entry(['fp_risk_97', 'fp_risk_146', 'fp_risk_157', 'fp_risk_158', 'fp_risk_162', 'fp_risk_163', 'fp_risk_167', 'fp_risk_228', 'fp_risk_229', 'fp_risk_230', 'fp_risk_308', 'fp_risk_309', 'fp_risk_319'], topicRenders[7]),
  ...entry(['fp_risk_09', 'fp_risk_135', 'fp_risk_139', 'fp_risk_159', 'fp_risk_166', 'fp_risk_284', 'fp_risk_312'], topicRenders[8]),
  ...entry(['fp_risk_10', 'fp_risk_131', 'fp_risk_142', 'fp_risk_276', 'fp_risk_287', 'fp_risk_313'], topicRenders[9]),
  ...entry(['fp_risk_12', 'fp_risk_13', 'fp_risk_87', 'fp_risk_88', 'fp_risk_90', 'fp_risk_91', 'fp_risk_95', 'fp_risk_96', 'fp_risk_103', 'fp_risk_106', 'fp_risk_109', 'fp_risk_110', 'fp_risk_111', 'fp_risk_132', 'fp_risk_138', 'fp_risk_153', 'fp_risk_165', 'fp_risk_246', 'fp_risk_247', 'fp_risk_248', 'fp_risk_249', 'fp_risk_277', 'fp_risk_283', 'fp_risk_297', 'fp_risk_311'], topicRenders[10]),
  ...entry(['fp_risk_127', 'fp_risk_128', 'fp_risk_133', 'fp_risk_134', 'fp_risk_140', 'fp_risk_143', 'fp_risk_149', 'fp_risk_154', 'fp_risk_164', 'fp_risk_278', 'fp_risk_279', 'fp_risk_285', 'fp_risk_288', 'fp_risk_291', 'fp_risk_302'], topicRenders[11]),
  ...entry(['fp_risk_06', 'fp_risk_11', 'fp_risk_78', 'fp_risk_112', 'fp_risk_113', 'fp_risk_220', 'fp_risk_234', 'fp_risk_235', 'fp_risk_253', 'fp_risk_254', 'fp_risk_273', 'fp_risk_295', 'fp_risk_303', 'fp_risk_315'], topicRenders[12]),
  ...entry(['fp_risk_07', 'fp_risk_114', 'fp_risk_115', 'fp_risk_129', 'fp_risk_136', 'fp_risk_256', 'fp_risk_260', 'fp_risk_261', 'fp_risk_274', 'fp_risk_281', 'fp_risk_301', 'fp_risk_314'], topicRenders[13]),
  ...entry(['fp_risk_08', 'fp_risk_79', 'fp_risk_84', 'fp_risk_85', 'fp_risk_101', 'fp_risk_116', 'fp_risk_222', 'fp_risk_259', 'fp_risk_262', 'fp_risk_263', 'fp_risk_292'], topicRenders[14]),
  ...entry(['fp_risk_80', 'fp_risk_81', 'fp_risk_82', 'fp_risk_83', 'fp_risk_105', 'fp_risk_117', 'fp_risk_118', 'fp_risk_119', 'fp_risk_145', 'fp_risk_150', 'fp_risk_151', 'fp_risk_221', 'fp_risk_236', 'fp_risk_237', 'fp_risk_238', 'fp_risk_239', 'fp_risk_240', 'fp_risk_241', 'fp_risk_242', 'fp_risk_243', 'fp_risk_244', 'fp_risk_255', 'fp_risk_264', 'fp_risk_265', 'fp_risk_289', 'fp_risk_304'], topicRenders[15]),
  ...entry(['fp_risk_05', 'fp_risk_72', 'fp_risk_73', 'fp_risk_74', 'fp_risk_125', 'fp_risk_126', 'fp_risk_144', 'fp_risk_223', 'fp_risk_224', 'fp_risk_225', 'fp_risk_226', 'fp_risk_245', 'fp_risk_257', 'fp_risk_271', 'fp_risk_272', 'fp_risk_293', 'fp_risk_299', 'fp_risk_305', 'fp_risk_306', 'fp_risk_307'], topicRenders[16]),
  ...entry(['fp_risk_120', 'fp_risk_121', 'fp_risk_266', 'fp_risk_267', 'fp_risk_268'], topicRenders[17]),

  ...entry(['fp_risk_67', 'fp_risk_98', 'fp_risk_104', 'fp_risk_218', 'fp_risk_219', 'fp_risk_233', 'fp_risk_252'], kyosaiRender),
  ...entry(['fp_risk_75', 'fp_risk_76', 'fp_risk_77', 'fp_risk_108', 'fp_risk_137', 'fp_risk_282'], danshinRender),
  ...entry(['fp_risk_89', 'fp_risk_152', 'fp_risk_250', 'fp_risk_310'], halftaxRender),

  ...entry(['fp_risk_258'], calcCoinsuranceRender),
  ...entry(['fp_risk_280'], calcJishinKojoRender),
  ...entry(['fp_risk_160'], calcSeimeiKojoRender),
};
