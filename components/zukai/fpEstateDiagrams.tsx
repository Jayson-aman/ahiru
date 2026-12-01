import React from 'react';
import { View } from 'react-native';
import { ComparePanel, ThreeWayCompare, FlowSteps, SpecTable } from './GasSvg';
import { Steps } from './ZukaiSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const fpEstateDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 手付金・契約不適合責任・危険負担 =====
  ...entry(["fp_estate_03","fp_estate_24","fp_estate_25","fp_estate_52","fp_estate_193","fp_estate_213","fp_estate_214","fp_estate_104","fp_estate_124","fp_estate_141","fp_estate_142","fp_estate_403","fp_estate_417","fp_estate_431","fp_estate_445","fp_estate_459","fp_estate_473","fp_estate_487","fp_estate_501","fp_estate_515","fp_estate_529","fp_estate_543","fp_estate_557","fp_estate_571","fp_estate_585","fp_estate_598","fp_estate_611","fp_estate_624","fp_estate_637","fp_estate_650","fp_estate_663","fp_estate_676","fp_estate_689","fp_estate_702","fp_estate_715"], () => (
    <SpecTable
      title="不動産売買契約の要点"
      head={['項目', '内容']}
      rows={[
        { k: '手付金(解約手付)', v: '買主は放棄で解除、売主は倍額返還で解除可(相手が履行に着手する前まで)' },
        { k: '契約不適合責任', v: '引渡された物件が種類・品質等で契約内容に適合しない場合の売主の責任' },
        { k: '請求できる内容', v: '履行の追完請求・代金減額請求・損害賠償請求・契約解除' },
        { k: '期間制限', v: '買主が不適合を知った時から1年以内に売主へ通知が必要' },
        { k: '危険負担', v: '引渡し前に当事者双方の責めに帰さない事由で物件が滅失した場合、買主は代金支払いを拒める' },
      ]}
      note="⚠ 契約不適合責任は特約で免責・軽減できるが、売主が宅建業者の場合は原則2年以上の期間が必要"
    />
  )),

  // ===== 対抗要件 =====
  ...entry(["fp_estate_23","fp_estate_187","fp_estate_299"], () => (
    <SpecTable
      title="不動産に関する対抗要件"
      head={['権利', '対抗要件']}
      rows={[
        { k: '不動産の所有権', v: '登記(二重譲渡の場合は先に登記した者が優先)' },
        { k: '借地権(建物所有目的)', v: '借地上の建物の登記(土地の賃借権登記がなくても対抗できる)' },
        { k: '借家権(建物賃借権)', v: '建物の引渡し(賃借権の登記がなくても対抗できる)' },
        { k: '動産', v: '引渡し' },
      ]}
      note="⚠ 不動産登記には公信力がないため、登記を信頼しても真の権利者でなければ保護されない"
    />
  )),

  // ===== 不動産登記 =====
  ...entry(["fp_estate_21","fp_estate_22","fp_estate_208","fp_estate_209","fp_estate_210","fp_estate_107"], () => (
    <SpecTable
      title="不動産登記記録の構成"
      head={['区分', '記録内容']}
      rows={[
        { k: '表題部', v: '所在・地番・地目・面積等の物理的な現況(土地・建物の基本情報)' },
        { k: '権利部 甲区', v: '所有権に関する事項(所有権保存・移転・差押え等)' },
        { k: '権利部 乙区', v: '所有権以外の権利に関する事項(抵当権・地上権・賃借権等)' },
        { k: '仮登記', v: '本登記の順位を保全するための登記(対抗力はないが順位保全効がある)' },
      ]}
      note="⚠ 不動産登記に公信力はなく、登記事項証明書は誰でも交付請求できる"
    />
  )),

  // ===== 農地法 =====
  ...entry(["fp_estate_43","fp_estate_165"], () => (
    <SpecTable
      title="農地法の許可・届出"
      head={['条文', '内容']}
      rows={[
        { k: '3条(権利移動)', v: '農地を農地として売買・貸借する場合は農業委員会の許可が必要' },
        { k: '4条(転用)', v: '農地を農地以外(宅地等)に転用する場合は都道府県知事等の許可が必要' },
        { k: '5条(転用目的の権利移動)', v: '転用目的で農地を売買等する場合は都道府県知事等の許可が必要' },
        { k: '市街化区域内の特例', v: '市街化区域内では、あらかじめ農業委員会に届出すれば4条・5条の許可は不要' },
      ]}
    />
  )),

  // ===== 住宅性能(耐震等級・長期優良住宅・ZEH) =====
  ...entry(["fp_estate_85","fp_estate_86","fp_estate_87","fp_estate_88","fp_estate_89","fp_estate_90","fp_estate_230","fp_estate_309","fp_estate_313","fp_estate_314"], () => (
    <SpecTable
      title="住宅性能表示制度の要点"
      head={['項目', '内容']}
      rows={[
        { k: '耐震等級', v: '1~3の3段階。等級3は建築基準法の1.5倍の地震力に耐える性能' },
        { k: '長期優良住宅', v: '耐久性・耐震性等の基準を満たし行政の認定を受けた住宅。税制上の優遇あり' },
        { k: 'ZEH(ゼッチ)', v: '省エネ+創エネで年間一次エネルギー消費量を実質ゼロ以下にする住宅' },
        { k: '住宅性能表示制度', v: '国の指定機関が住宅の性能を評価・表示する任意の制度' },
      ]}
    />
  )),

  // ===== 住宅ローン =====
  ...entry(["fp_estate_48","fp_estate_49","fp_estate_50","fp_estate_229","fp_estate_269","fp_estate_308","fp_estate_323","fp_estate_325","fp_estate_326","fp_estate_327","fp_estate_328"], () => (
    <ThreeWayCompare
      title="住宅ローンの金利タイプ比較"
      panels={[
        { head: '固定金利型', items: ['返済終了まで金利が一定', '将来の返済額が確定', '当初の金利は比較的高め'] },
        { head: '変動金利型', items: ['市場金利に応じ半年毎見直し', '返済額は5年毎に見直し', '当初の金利は最も低め'] },
        { head: '固定金利選択型', items: ['一定期間だけ固定金利', '期間終了後に再選択', '固定終了後に金利上昇リスク'] },
      ]}
      note="フラット35:最長35年固定・住宅金融支援機構と民間金融機関の提携ローン"
    />
  )),

  // ===== 媒介契約 =====
  ...entry(["fp_estate_195","fp_estate_95","fp_estate_105","fp_estate_129","fp_estate_250","fp_estate_252","fp_estate_253","fp_estate_254","fp_estate_402","fp_estate_416","fp_estate_430","fp_estate_444","fp_estate_458","fp_estate_472","fp_estate_486","fp_estate_500","fp_estate_514","fp_estate_528","fp_estate_542","fp_estate_556","fp_estate_570","fp_estate_584","fp_estate_597","fp_estate_610","fp_estate_623","fp_estate_636","fp_estate_649","fp_estate_662","fp_estate_675","fp_estate_688","fp_estate_701","fp_estate_714","fp_estate_16"], () => (
    <ThreeWayCompare
      title="媒介契約の3類型"
      panels={[
        { head: '専属専任媒介', items: ['他業者に依頼不可', '自己発見取引も不可', 'レインズ登録5日以内', '報告義務1週に1回以上', '契約期間3ヵ月以内'] },
        { head: '専任媒介', items: ['他業者に依頼不可', '自己発見取引は可能', 'レインズ登録7日以内', '報告義務2週に1回以上', '契約期間3ヵ月以内'] },
        { head: '一般媒介', items: ['複数業者に依頼可能', '自己発見取引も可能', 'レインズ登録義務なし', '報告義務の規定なし', '契約期間の規制なし'] },
      ]}
      note="⚠ 専属専任・専任媒介の契約期間は3ヵ月を超える特約をしても3ヵ月に短縮される"
    />
  )),

  // ===== 不動産投資指標 =====
  ...entry(["fp_estate_37","fp_estate_38","fp_estate_39","fp_estate_234","fp_estate_235","fp_estate_236","fp_estate_113","fp_estate_132","fp_estate_154","fp_estate_164","fp_estate_539","fp_estate_553","fp_estate_567"], () => (
    <SpecTable
      title="不動産投資の分析指標"
      head={['指標', '計算式・意味']}
      rows={[
        { k: 'NOI(純収益)', v: '潜在総収入(GPI)-空室等損失+その他収入-運営費用' },
        { k: '還元利回り(キャップレート)', v: '収益価格=NOI÷還元利回り。利回りが低いほど収益価格は高い' },
        { k: 'DSCR(借入金償還余裕率)', v: 'NOI÷年間元利返済額。1.0未満だとNOIだけで返済を賄えない' },
        { k: 'IRR(内部収益率)', v: 'キャッシュフローの現在価値合計=初期投資額となる割引率' },
        { k: 'レバレッジ効果', v: '投資利回り>借入金利の場合に借入を活用すると自己資本利回りが上昇' },
      ]}
      note="⚠ 投資利回り<借入金利になると逆レバレッジとなり自己資本利回りは低下する"
    />
  )),

  // ===== 不動産の鑑定評価 =====
  ...entry(["fp_estate_54","fp_estate_55","fp_estate_196","fp_estate_197","fp_estate_73","fp_estate_74","fp_estate_94","fp_estate_101","fp_estate_102","fp_estate_130","fp_estate_139","fp_estate_156","fp_estate_310","fp_estate_400","fp_estate_414","fp_estate_428","fp_estate_442","fp_estate_456","fp_estate_470","fp_estate_484","fp_estate_498","fp_estate_512","fp_estate_526","fp_estate_540","fp_estate_554","fp_estate_568","fp_estate_582","fp_estate_595","fp_estate_608","fp_estate_621","fp_estate_634","fp_estate_647","fp_estate_660","fp_estate_673","fp_estate_686","fp_estate_699","fp_estate_712","fp_estate_09","fp_estate_14","fp_estate_333"], () => (
    <ThreeWayCompare
      title="不動産鑑定評価の3手法"
      panels={[
        { head: '原価法', items: ['再調達原価を算定', '経過年数等で減価補正', '造成地・建物に適する'] },
        { head: '取引事例比較法', items: ['類似の取引事例を収集', '事情補正・時点修正', '住宅地等に広く使われる'] },
        { head: '収益還元法', items: ['将来の純収益から逆算', '直接還元法とDCF法', '賃貸用・事業用地に適する'] },
      ]}
      note="直接還元法:1年分のNOI÷還元利回り。DCF法:各期のCFと将来の売却価格を現在価値に割り引いて合計"
    />
  )),

  // ===== 公的な土地の価格 =====
  ...entry(["fp_estate_56","fp_estate_198","fp_estate_72","fp_estate_103"], () => (
    <SpecTable
      title="公的な土地価格の比較"
      head={['価格', '内容']}
      rows={[
        { k: '公示価格', v: '国土交通省・毎年1/1時点・3月頃公表(土地取引の指標)' },
        { k: '基準地標準価格', v: '都道府県・毎年7/1時点・9月頃公表(公示価格を補完)' },
        { k: '相続税路線価', v: '国税庁・毎年1/1時点・公示価格の80%程度' },
        { k: '固定資産税評価額', v: '市町村・1/1時点・公示価格の70%程度・原則3年ごと評価替え' },
      ]}
    />
  )),

  // ===== 相続税評価(路線価方式・小規模宅地等) =====
  ...entry(["fp_estate_44","fp_estate_45","fp_estate_46","fp_estate_47","fp_estate_237","fp_estate_121","fp_estate_122","fp_estate_123","fp_estate_133","fp_estate_271","fp_estate_272","fp_estate_273","fp_estate_274","fp_estate_275","fp_estate_276","fp_estate_157","fp_estate_166","fp_estate_334"], () => (
    <SpecTable
      title="不動産の相続税評価の要点"
      head={['項目', '内容']}
      rows={[
        { k: '路線価方式', v: '路線価×各種補正率(奥行・側方路線影響加算率等)×地積' },
        { k: '貸家建付地', v: '自用地評価額×(1-借地権割合×借家権割合×賃貸割合)' },
        { k: '貸家(建物)', v: '固定資産税評価額×(1-借家権割合×賃貸割合)' },
        { k: '小規模宅地等の特例(居住用)', v: '特定居住用:330㎡まで評価額を80%減額' },
        { k: '小規模宅地等の特例(事業用)', v: '特定事業用:400㎡まで評価額を80%減額' },
      ]}
    />
  )),

  // ===== 譲渡所得の特例 =====
  ...entry(["fp_estate_05","fp_estate_205","fp_estate_207","fp_estate_81","fp_estate_82","fp_estate_100","fp_estate_225","fp_estate_226","fp_estate_227","fp_estate_239","fp_estate_240","fp_estate_120","fp_estate_138","fp_estate_140","fp_estate_279","fp_estate_151","fp_estate_152","fp_estate_410","fp_estate_424","fp_estate_438","fp_estate_452","fp_estate_466","fp_estate_480","fp_estate_494","fp_estate_508","fp_estate_522","fp_estate_536","fp_estate_550","fp_estate_564","fp_estate_578","fp_estate_581","fp_estate_592","fp_estate_605","fp_estate_618","fp_estate_631","fp_estate_644","fp_estate_657","fp_estate_670","fp_estate_683","fp_estate_696","fp_estate_709"], () => (
    <SpecTable
      title="居住用財産の譲渡の特例"
      head={['特例', '内容']}
      rows={[
        { k: '3,000万円特別控除', v: '居住用財産の譲渡所得から最高3,000万円を控除(所有期間の制限なし)' },
        { k: '長期譲渡の軽減税率', v: '所有期間10年超の居住用財産。6,000万円以下部分は税率が軽減される' },
        { k: '買換え特例', v: '所有期間10年超等の要件で譲渡益への課税を将来に繰延べる' },
        { k: '空き家の3,000万円特別控除', v: '相続した空き家を譲渡した場合、一定要件で最高3,000万円を控除' },
        { k: '併用の可否', v: '3,000万円特別控除と軽減税率は併用可。買換え特例とは併用不可' },
      ]}
    />
  )),

  // ===== 不動産に関する税金 =====
  ...entry(["fp_estate_06","fp_estate_322","fp_estate_60","fp_estate_201","fp_estate_202","fp_estate_204","fp_estate_97","fp_estate_117","fp_estate_118","fp_estate_128","fp_estate_263","fp_estate_149","fp_estate_150","fp_estate_167","fp_estate_10","fp_estate_11"], () => (
    <SpecTable
      title="不動産取得・保有に係る税金"
      head={['税目', '要点']}
      rows={[
        { k: '不動産取得税', v: '都道府県税。課税標準は固定資産税評価額。相続による取得は非課税' },
        { k: '登録免許税', v: '国税。登記を受ける際に課税。所有権移転登記等で軽減措置あり' },
        { k: '印紙税', v: '国税。不動産の売買契約書等の課税文書に課税' },
        { k: '固定資産税', v: '市町村税。毎年1/1時点の所有者に課税。標準税率1.4%' },
        { k: '都市計画税', v: '市町村税。都市計画区域内(原則市街化区域内)の不動産に課税。上限0.3%' },
      ]}
    />
  )),

  // ===== 不動産の有効活用 =====
  ...entry(["fp_estate_40","fp_estate_41","fp_estate_77","fp_estate_78","fp_estate_98","fp_estate_231","fp_estate_134","fp_estate_265","fp_estate_267","fp_estate_268","fp_estate_159"], () => (
    <ComparePanel
      title="土地活用方式の比較"
      left={{ head: '等価交換方式', items: ['土地所有者が土地を提供', 'デベロッパーが建物を建設', '完成した建物の一部を取得', '資金負担が少ない'] }}
      right={{ head: '建設協力金方式', items: ['入居予定テナントが資金提供', '建設協力金を賃料等で返済', '建物所有権は土地所有者', '契約終了時の扱いに注意'] }}
      note="その他:土地信託(信託銀行に運用委託)/事業用定期借地権方式/リースバック(売却後も賃借継続)"
    />
  )),

  // ===== 都市計画法 =====
  ...entry(["fp_estate_180","fp_estate_181","fp_estate_182","fp_estate_63","fp_estate_70","fp_estate_91","fp_estate_217","fp_estate_218","fp_estate_111","fp_estate_255","fp_estate_162","fp_estate_407","fp_estate_421","fp_estate_435","fp_estate_449","fp_estate_463","fp_estate_477","fp_estate_491","fp_estate_505","fp_estate_519","fp_estate_533","fp_estate_547","fp_estate_561","fp_estate_575","fp_estate_589","fp_estate_602","fp_estate_615","fp_estate_628","fp_estate_641","fp_estate_654","fp_estate_667","fp_estate_680","fp_estate_693","fp_estate_706","fp_estate_719"], () => (
    <SpecTable
      title="都市計画法の区域区分と開発許可"
      head={['区域', '内容']}
      rows={[
        { k: '市街化区域', v: '既に市街地を形成、または優先的かつ計画的に市街化を図るべき区域' },
        { k: '市街化調整区域', v: '市街化を抑制すべき区域。原則として開発行為に許可が必要' },
        { k: '非線引き区域', v: '都市計画区域のうち区域区分が定められていない区域' },
        { k: '開発許可の要否', v: '市街化区域:1,000㎡以上/市街化調整区域:原則すべて許可が必要' },
      ]}
      note="⚠ 開発許可の規模要件は自治体の条例で引き下げられる場合がある"
    />
  )),

  // ===== 用途地域と建築制限 =====
  ...entry(["fp_estate_04","fp_estate_58","fp_estate_59","fp_estate_171","fp_estate_172","fp_estate_173","fp_estate_174","fp_estate_175","fp_estate_176","fp_estate_177","fp_estate_178","fp_estate_179","fp_estate_61","fp_estate_64","fp_estate_65","fp_estate_66","fp_estate_67","fp_estate_68","fp_estate_92","fp_estate_215","fp_estate_243","fp_estate_112","fp_estate_131","fp_estate_261","fp_estate_163","fp_estate_413","fp_estate_427","fp_estate_441","fp_estate_455","fp_estate_469","fp_estate_483","fp_estate_497","fp_estate_15"], () => (
    <SpecTable
      title="建築基準法(用途地域・接道義務・制限)"
      head={['項目', '内容']}
      rows={[
        { k: '接道義務', v: '原則、幅4m以上の道路に2m以上接していないと建築不可' },
        { k: '建蔽率', v: '建築面積÷敷地面積。防火地域内の耐火建築物等で緩和あり' },
        { k: '容積率', v: '延べ面積÷敷地面積。前面道路幅員による制限を受ける場合あり' },
        { k: '2つの地域にまたがる場合', v: '建蔽率・容積率は各地域の面積比で加重平均(按分計算)する' },
        { k: '斜線制限', v: '道路斜線・隣地斜線・北側斜線の3種類で建物の高さを制限' },
        { k: '日影規制', v: '中高層建築物が隣地に落とす日影の時間を制限する規制' },
      ]}
      note="⚠ 建蔽率・容積率が異なる地域にまたがる敷地は、各地域の面積比で按分して合計する"
    />
  )),

  // ===== 建蔽率の按分計算(2地域にまたがる敷地) =====
  ...entry(["fp_estate_260"], () => (
    <Steps
      title="2つの用途地域にまたがる敷地の建築面積の限度"
      steps={[
        '敷地面積600㎡が、建蔽率60%・容積率200%の地域に400㎡、建蔽率50%・容積率150%の地域に200㎡またがっている',
        '各地域ごとに建築面積の限度を計算する:400㎡×60%=240㎡',
        '200㎡×50%=100㎡',
        '2つの限度額を合計(加重平均)する:240㎡+100㎡=340㎡',
        '答え:建築面積の最高限度は340㎡',
      ]}
    />
  )),

  // ===== 区分所有法(マンション法) =====
  ...entry(["fp_estate_32","fp_estate_33","fp_estate_188","fp_estate_189","fp_estate_212","fp_estate_135","fp_estate_283","fp_estate_145","fp_estate_146","fp_estate_290","fp_estate_291","fp_estate_293","fp_estate_406","fp_estate_420","fp_estate_434","fp_estate_448","fp_estate_462","fp_estate_476","fp_estate_490","fp_estate_504","fp_estate_518","fp_estate_532","fp_estate_546","fp_estate_560","fp_estate_574","fp_estate_588","fp_estate_601","fp_estate_614","fp_estate_627","fp_estate_640","fp_estate_653","fp_estate_666","fp_estate_679","fp_estate_692","fp_estate_705","fp_estate_718","fp_estate_330"], () => (
    <SpecTable
      title="区分所有法(マンション法)の集会決議"
      head={['決議事項', '必要賛成数']}
      rows={[
        { k: '通常の管理事項(普通決議)', v: '集会で過半数の賛成' },
        { k: '規約の設定・変更・廃止', v: '区分所有者及び議決権の各4分の3以上' },
        { k: '建物の大規模な滅失からの復旧', v: '区分所有者及び議決権の各4分の3以上' },
        { k: '建替え決議', v: '区分所有者及び議決権の各5分の4以上' },
        { k: '共用部分', v: '各区分所有者が共用部分を使用でき、持分は原則専有部分の床面積の割合による' },
      ]}
    />
  )),

  // ===== 借家(普通借家・定期借家) =====
  ...entry(["fp_estate_30","fp_estate_31","fp_estate_199","fp_estate_96","fp_estate_110","fp_estate_285","fp_estate_288","fp_estate_305","fp_estate_405","fp_estate_419","fp_estate_433","fp_estate_447","fp_estate_461","fp_estate_475","fp_estate_489","fp_estate_503","fp_estate_517","fp_estate_531","fp_estate_545","fp_estate_559","fp_estate_573","fp_estate_587","fp_estate_600","fp_estate_613","fp_estate_626","fp_estate_639","fp_estate_652","fp_estate_665","fp_estate_678","fp_estate_691","fp_estate_704","fp_estate_717","fp_estate_17"], () => (
    <ComparePanel
      title="普通借家権と定期借家権の比較"
      left={{ head: '普通借家契約', items: ['更新が原則(正当事由なければ拒絶不可)', '1年未満の期間は期間の定めがないとみなす', '書面での説明は不要'] }}
      right={{ head: '定期借家契約', items: ['期間満了で確定的に終了(更新なし)', '事前に契約が更新されない旨を書面で説明', '公正証書等の書面による契約が必要'] }}
      note="⚠ 定期借家契約は事前説明を欠くと定期借家の効力が認められず普通借家契約となる"
    />
  )),

  // ===== 借地権(普通借地権・定期借地権) =====
  ...entry(["fp_estate_316","fp_estate_28","fp_estate_29","fp_estate_185","fp_estate_99","fp_estate_232","fp_estate_108","fp_estate_109","fp_estate_137","fp_estate_143","fp_estate_144","fp_estate_160","fp_estate_289","fp_estate_311","fp_estate_312","fp_estate_404","fp_estate_418","fp_estate_432","fp_estate_446","fp_estate_460","fp_estate_474","fp_estate_488","fp_estate_502","fp_estate_516","fp_estate_530","fp_estate_544","fp_estate_558","fp_estate_572","fp_estate_586","fp_estate_599","fp_estate_612","fp_estate_625","fp_estate_638","fp_estate_651","fp_estate_664","fp_estate_677","fp_estate_690","fp_estate_703","fp_estate_716","fp_estate_332"], () => (
    <ThreeWayCompare
      title="借地権の種類の比較"
      panels={[
        { head: '普通借地権', items: ['存続期間30年以上', '更新あり(最初20年以上)', '地主に正当事由必要'] },
        { head: '一般定期借地権', items: ['存続期間50年以上', '更新なし・書面(公正証書等)', '用途制限なし'] },
        { head: '事業用定期借地権', items: ['存続期間10年以上50年未満', '公正証書による契約が必要', '事業用建物に限る(居住用不可)'] },
      ]}
      note="⚠ 事業用定期借地権は契約書を公正証書で作成しなければ効力が認められない"
    />
  )),
};
