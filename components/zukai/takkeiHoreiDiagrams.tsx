import React from 'react';
import { View } from 'react-native';
import { ComparePanel, SpecTable, ThreeWayCompare, FlowSteps, LegalHierarchy } from './GasSvg';
import { SlantLineSection } from './Ikkyu1HokiSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const takkeiHoreiDiagrams: Record<string, () => React.ReactNode> = {
  ...entry(["tk-horei-015","tk-horei-261","tk-horei-063","tk-horei-064","tk-horei-081","tk-horei-316","tk-horei-331","tk-horei-179","tk-horei-428","tk-horei-194","tk-horei-233","tk-horei-238","tk-horei-444","tk-horei-482"], () => (
    <View>
      <SlantLineSection type="adjacent" title="隣地斜線制限" />
      <SpecTable
        title="絶対高さ制限"
        head={['用途地域', '限度']}
        rows={[
          { k: '第一種・第二種低層住居専用地域', v: '10mまたは12m' },
          { k: '田園住居地域', v: '10mまたは12m(同上)' },
          { k: 'その他の用途地域', v: '絶対高さ制限なし' },
        ]}
        note="⚠ 絶対高さ制限があるのは低層住居専用地域と田園住居地域だけ"
      />
    </View>
  )),
  ...entry(["tk-horei-018","tk-horei-052","tk-horei-302","tk-horei-208","tk-horei-232","tk-horei-458","tk-horei-481"], () => (
    <SpecTable
      title="日影規制の枠組み"
      head={['項目', '内容']}
      rows={[
        { k: '測定日', v: '冬至日(真太陽時)' },
        { k: '測定時間', v: '午前8時〜午後4時(北海道は午前9時〜午後3時)' },
        { k: '測定面', v: '平均地盤面から1.5m・4m・6.5m(地域の条例で指定)' },
        { k: '対象区域', v: '地方公共団体の条例で指定' },
      ]}
      note="⚠ 商業地域・工業地域・工業専用地域には日影規制が適用されない"
    />
  )),
  ...entry(["tk-horei-016","tk-horei-260","tk-horei-065","tk-horei-082","tk-horei-313","tk-horei-333","tk-horei-196","tk-horei-197","tk-horei-213","tk-horei-446","tk-horei-447","tk-horei-463","tk-horei-497","tk-horei-627","tk-horei-628","tk-horei-629","tk-horei-630","tk-horei-631","tk-horei-632","tk-horei-633","tk-horei-634","tk-horei-635","tk-horei-636","tk-horei-904"], () => (
    <SpecTable
      title="防火地域と準防火地域"
      head={['地域・規模', '要求される構造']}
      rows={[
        { k: '防火地域: 階数3以上または延べ面積100㎡超', v: '耐火建築物等' },
        { k: '防火地域: 上記以外', v: '耐火建築物等または準耐火建築物等' },
        { k: '準防火地域: 階数4以上または延べ面積1,500㎡超', v: '耐火建築物等' },
        { k: '準防火地域: 階数3以下・500㎡超1,500㎡以下', v: '耐火建築物等または準耐火建築物等' },
      ]}
      note="⚠ 2つの地域にまたがるときは、原則として厳しい方の規制が適用される"
    />
  )),
  ...entry(["tk-horei-013","tk-horei-019","tk-horei-039","tk-horei-258","tk-horei-073","tk-horei-306","tk-horei-325","tk-horei-336","tk-horei-133","tk-horei-175","tk-horei-424","tk-horei-205","tk-horei-455","tk-horei-461","tk-horei-491","tk-horei-599","tk-horei-600","tk-horei-601","tk-horei-602","tk-horei-603","tk-horei-604","tk-horei-605","tk-horei-606","tk-horei-607","tk-horei-608","tk-horei-609","tk-horei-610","tk-horei-611","tk-horei-612","tk-horei-613","tk-horei-614","tk-horei-615","tk-horei-616"], () => (
    <SpecTable
      title="前面道路による容積率の制限"
      head={['用途地域', '乗数・幅員6mの場合']}
      rows={[
        { k: '住居系', v: '10分の4 → 240%' },
        { k: 'その他(商業・工業等)', v: '10分の6 → 360%' },
      ]}
      note="⚠ 指定容積率と計算値を比べ、低い方が限度。幅員12m以上ならこの制限なし"
    />
  )),
  ...entry(["tk-horei-012","tk-horei-257","tk-horei-071","tk-horei-323","tk-horei-423","tk-horei-206","tk-horei-456"], () => (
    <SpecTable
      title="建蔽率の緩和"
      head={['要件', '加算']}
      rows={[
        { k: '防火地域内で耐火建築物等', v: '10分の1(指定建蔽率8割の地域では制限なし)' },
        { k: '準防火地域内で耐火・準耐火建築物等', v: '10分の1' },
        { k: '特定行政庁が指定する角地', v: '10分の1' },
      ]}
      note="⚠ 両方満たせば合計10分の2加算。建蔽率8割+防火地域+耐火建築物なら制限自体がなくなる"
    />
  )),
  ...entry(["tk-horei-002","tk-horei-045","tk-horei-380","tk-horei-143","tk-horei-392","tk-horei-496","tk-horei-555","tk-horei-556","tk-horei-557","tk-horei-558","tk-horei-559","tk-horei-560","tk-horei-561","tk-horei-562","tk-horei-563","tk-horei-564","tk-horei-565","tk-horei-566","tk-horei-567","tk-horei-568","tk-horei-581","tk-horei-582","tk-horei-583","tk-horei-584","tk-horei-585","tk-horei-586","tk-horei-587","tk-horei-588","tk-horei-589","tk-horei-590","tk-horei-591","tk-horei-592","tk-horei-593","tk-horei-594","tk-horei-595","tk-horei-596","tk-horei-597","tk-horei-598"], () => (
    <SpecTable
      title="区域区分と用途地域"
      head={['区域', '用途地域の扱い']}
      rows={[
        { k: '市街化区域', v: '少なくとも用途地域を定める(必須)' },
        { k: '市街化調整区域', v: '原則として定めない' },
        { k: '非線引き都市計画区域', v: '定めることができる(任意)' },
      ]}
      note="⚠ 用途地域は全13種類。市街化区域に用途地域の定めがないことはない"
    />
  )),
  ...entry(["tk-horei-011","tk-horei-020","tk-horei-256","tk-horei-077","tk-horei-308","tk-horei-100","tk-horei-388","tk-horei-185","tk-horei-434","tk-horei-207","tk-horei-211"], () => (
    <SpecTable
      title="学校・病院の用途制限"
      head={['建築物', '第一種低層／第一種中高層']}
      rows={[
        { k: '幼稚園・小中高校', v: 'どちらも建てられる' },
        { k: '大学・高専・専修学校', v: 'どちらも建てられない(第二種中高層から可)' },
        { k: '病院', v: '低層は不可／中高層は可' },
        { k: '診療所・保育所', v: 'どちらも建てられる' },
      ]}
      note="⚠ 同じ「学校」でも小中高と大学で扱いが違う。病院と診療所の違いも頻出"
    />
  )),
  ...entry(["tk-horei-014","tk-horei-259","tk-horei-284","tk-horei-087","tk-horei-329","tk-horei-093","tk-horei-104","tk-horei-173","tk-horei-422","tk-horei-193","tk-horei-443","tk-horei-617","tk-horei-618","tk-horei-619","tk-horei-620","tk-horei-621","tk-horei-622","tk-horei-623","tk-horei-624","tk-horei-625","tk-horei-626","tk-horei-903"], () => (
    <SpecTable
      title="接道義務・道路のポイント"
      head={['項目', '内容']}
      rows={[
        { k: '適用区域', v: '都市計画区域・準都市計画区域内' },
        { k: '必要な接道長', v: '2m以上' },
        { k: '対象道路の幅員', v: '原則4m以上' },
        { k: '2項道路のセットバック', v: '道路中心線から2m後退(敷地面積に不算入)' },
      ]}
      note="⚠ 「1m後退」という数字のすり替えが頻出のひっかけ。条例の付加は可だが緩和は不可"
    />
  )),
  ...entry(["tk-horei-017","tk-horei-040","tk-horei-041","tk-horei-042","tk-horei-043","tk-horei-047","tk-horei-049","tk-horei-262","tk-horei-263","tk-horei-264","tk-horei-283","tk-horei-285","tk-horei-286","tk-horei-291","tk-horei-292","tk-horei-297","tk-horei-075","tk-horei-079","tk-horei-085","tk-horei-320","tk-horei-327","tk-horei-096","tk-horei-107","tk-horei-110","tk-horei-113","tk-horei-117","tk-horei-122","tk-horei-125","tk-horei-129","tk-horei-131","tk-horei-137","tk-horei-342","tk-horei-346","tk-horei-349","tk-horei-351","tk-horei-354","tk-horei-360","tk-horei-362","tk-horei-367","tk-horei-373","tk-horei-375","tk-horei-377","tk-horei-382","tk-horei-385","tk-horei-147","tk-horei-148","tk-horei-149","tk-horei-169","tk-horei-170","tk-horei-174","tk-horei-187","tk-horei-190","tk-horei-396","tk-horei-397","tk-horei-398","tk-horei-418","tk-horei-419","tk-horei-436","tk-horei-439","tk-horei-191","tk-horei-192","tk-horei-195","tk-horei-204","tk-horei-209","tk-horei-215","tk-horei-229","tk-horei-230","tk-horei-231","tk-horei-459","tk-horei-465","tk-horei-478","tk-horei-479","tk-horei-480","tk-horei-487","tk-horei-637","tk-horei-638","tk-horei-639","tk-horei-640","tk-horei-641","tk-horei-642","tk-horei-643","tk-horei-644","tk-horei-645","tk-horei-646","tk-horei-647","tk-horei-648","tk-horei-649","tk-horei-650","tk-horei-651","tk-horei-652","tk-horei-653","tk-horei-654","tk-horei-655","tk-horei-656","tk-horei-657","tk-horei-658","tk-horei-659","tk-horei-660","tk-horei-661","tk-horei-662","tk-horei-663","tk-horei-664","tk-horei-665","tk-horei-666","tk-horei-667","tk-horei-668","tk-horei-669","tk-horei-670"], () => (
    <SpecTable
      title="建築基準法(単体規定等)の要点"
      head={['項目', '内容']}
      rows={[
        { k: '居室の採光', v: '住宅は床面積の1/7以上(一定条件で1/10まで緩和)' },
        { k: '居室の換気', v: '床面積の1/20以上の開口部、または換気設備' },
        { k: '天井の高さ', v: '居室は2.1m以上(室の床面から測る)' },
        { k: '確認・検査', v: '確認済証交付後に着工、完了検査で検査済証交付' },
      ]}
      note="⚠ 数値基準は条文ごとに異なるため、どの規定の数値かを取り違えないこと"
    />
  )),
  ...entry(["tk-horei-003","tk-horei-007","tk-horei-009","tk-horei-044","tk-horei-050","tk-horei-254","tk-horei-300","tk-horei-072","tk-horei-084","tk-horei-086","tk-horei-324","tk-horei-103","tk-horei-114","tk-horei-130","tk-horei-135","tk-horei-341","tk-horei-348","tk-horei-355","tk-horei-361","tk-horei-366","tk-horei-384","tk-horei-145","tk-horei-146","tk-horei-171","tk-horei-172","tk-horei-394","tk-horei-395","tk-horei-420","tk-horei-421","tk-horei-437","tk-horei-241","tk-horei-242","tk-horei-243","tk-horei-244","tk-horei-245","tk-horei-250","tk-horei-500","tk-horei-501","tk-horei-502","tk-horei-503","tk-horei-504","tk-horei-505","tk-horei-506","tk-horei-507","tk-horei-508","tk-horei-509","tk-horei-510","tk-horei-511","tk-horei-512","tk-horei-513","tk-horei-514","tk-horei-515","tk-horei-516","tk-horei-517","tk-horei-518","tk-horei-519","tk-horei-520","tk-horei-521","tk-horei-522","tk-horei-523","tk-horei-524","tk-horei-525","tk-horei-526","tk-horei-527","tk-horei-528","tk-horei-529","tk-horei-530","tk-horei-531","tk-horei-532","tk-horei-533","tk-horei-534","tk-horei-535","tk-horei-536","tk-horei-537","tk-horei-538","tk-horei-539","tk-horei-540","tk-horei-541","tk-horei-542","tk-horei-543","tk-horei-544","tk-horei-545","tk-horei-546","tk-horei-547","tk-horei-548","tk-horei-549","tk-horei-550","tk-horei-551","tk-horei-552","tk-horei-553","tk-horei-554","tk-horei-902"], () => (
    <View>
      <SpecTable
        title="区域別の開発許可が必要な規模"
        head={['区域', '許可が必要な面積']}
        rows={[
          { k: '市街化区域', v: '1,000㎡以上(条例で300㎡まで引下げ可)' },
          { k: '市街化調整区域', v: '規模を問わず必要(面積の下限なし)' },
          { k: '非線引き・準都市計画区域', v: '3,000㎡以上' },
          { k: '都市計画区域および準都市計画区域外', v: '1万㎡以上' },
        ]}
        note="⚠ 市街化調整区域だけは「小さければ不要」が通用しない"
      />
      <SpecTable
        title="開発許可が不要となる主な場合"
        head={['類型', '内容']}
        rows={[
          { k: '公益的建築物', v: '駅舎・図書館・公民館・変電所等(すべての区域)' },
          { k: '都市計画事業等の施行', v: '土地区画整理事業なども含む' },
          { k: '非常災害の応急措置・通常の管理行為', v: 'すべての区域' },
          { k: '農林漁業用建築物', v: '市街化区域以外では許可不要' },
        ]}
        note="⚠ 学校・病院・社会福祉施設は公益的建築物に含まれず、許可が必要"
      />
    </View>
  )),
  ...entry(["tk-horei-056","tk-horei-305","tk-horei-201","tk-horei-214","tk-horei-451","tk-horei-464","tk-horei-841","tk-horei-842","tk-horei-843","tk-horei-844","tk-horei-845","tk-horei-846","tk-horei-847","tk-horei-848"], () => (
    <SpecTable
      title="森林法の主な規制"
      head={['対象・行為', '手続']}
      rows={[
        { k: '保安林: 立木の伐採・土地の形質変更', v: '都道府県知事の許可' },
        { k: '地域森林計画対象民有林: 1ha超の開発行為', v: '都道府県知事の許可' },
        { k: '地域森林計画対象民有林: 立木の伐採', v: '市町村長への届出' },
      ]}
      note="⚠ 保安林は許可、それ以外の民有林の伐採は届出。手続の種類が異なる"
    />
  )),
  ...entry(["tk-horei-058","tk-horei-311","tk-horei-121","tk-horei-372","tk-horei-166","tk-horei-167","tk-horei-415","tk-horei-416","tk-horei-247","tk-horei-857","tk-horei-858","tk-horei-859","tk-horei-860","tk-horei-861","tk-horei-862","tk-horei-863","tk-horei-864"], () => (
    <SpecTable
      title="河川法の区域と規制"
      head={['区域', '主な規制行為・手続']}
      rows={[
        { k: '河川区域', v: '土地の占用・土石等の採取・工作物の新築等 → 河川管理者の許可' },
        { k: '河川保全区域', v: '土地の掘削・盛土・切土等、工作物の新築等 → 河川管理者の許可' },
      ]}
      note="⚠ 河川保全区域でも「届出」ではなく「許可」"
    />
  )),
  ...entry(["tk-horei-057","tk-horei-310","tk-horei-120","tk-horei-371","tk-horei-164","tk-horei-165","tk-horei-413","tk-horei-414","tk-horei-246","tk-horei-865","tk-horei-866","tk-horei-867","tk-horei-868","tk-horei-869","tk-horei-870","tk-horei-871","tk-horei-872"], () => (
    <SpecTable
      title="道路法の主な規制"
      head={['条文・行為', '手続']}
      rows={[
        { k: '32条: 道路占用(工作物・物件・施設の設置)', v: '道路管理者の許可' },
        { k: '43条: 道路の構造・交通に支障を及ぼす行為', v: '禁止' },
      ]}
      note="⚠ 占用は「許可」であって届出ではない"
    />
  )),
  ...entry(["tk-horei-282","tk-horei-069","tk-horei-088","tk-horei-321","tk-horei-338","tk-horei-873","tk-horei-874","tk-horei-875","tk-horei-876","tk-horei-877","tk-horei-878","tk-horei-879","tk-horei-880","tk-horei-881","tk-horei-882"], () => (
    <SpecTable
      title="生産緑地地区の要点"
      head={['項目', '内容']}
      rows={[
        { k: '指定対象', v: '市街化区域内の一団の農地等' },
        { k: '面積要件', v: '原則500㎡(条例で300㎡まで引下げ可)' },
        { k: '行為制限', v: '建築・造成等は市町村長の許可制' },
        { k: '買取り申出', v: '指定から30年経過、または主たる従事者の死亡等が必要' },
      ]}
    />
  )),
  ...entry(["tk-horei-055","tk-horei-307","tk-horei-160","tk-horei-409","tk-horei-849","tk-horei-850","tk-horei-851","tk-horei-852","tk-horei-853","tk-horei-854","tk-horei-855","tk-horei-856"], () => (
    <SpecTable
      title="自然公園法の区分"
      head={['公園', '指定・管理']}
      rows={[
        { k: '国立公園', v: '指定: 環境大臣／管理: 国(環境大臣)' },
        { k: '国定公園', v: '指定: 環境大臣／管理: 都道府県' },
        { k: '都道府県立自然公園', v: '指定・管理: 都道府県' },
      ]}
      note="⚠ 特別地域でも「一切禁止」ではなく許可制。普通地域は届出制"
    />
  )),
  ...entry(["tk-horei-054","tk-horei-089","tk-horei-304","tk-horei-220","tk-horei-236","tk-horei-469","tk-horei-485"], () => (
    <SpecTable
      title="景観法の仕組み"
      head={['制度', '区域・規制']}
      rows={[
        { k: '景観計画区域', v: '都市計画区域の内外を問わない／行為の届出と勧告' },
        { k: '景観地区', v: '都市計画区域・準都市計画区域内／建築物の形態意匠は認定制' },
        { k: '準景観地区', v: '都市計画区域外／市町村が指定' },
      ]}
      note="⚠ 景観地区は都市計画区域外には定められない"
    />
  )),
  ...entry(["tk-horei-026","tk-horei-027","tk-horei-028","tk-horei-029","tk-horei-030","tk-horei-031","tk-horei-032","tk-horei-278","tk-horei-279","tk-horei-280","tk-horei-294","tk-horei-295","tk-horei-296","tk-horei-094","tk-horei-101","tk-horei-109","tk-horei-124","tk-horei-138","tk-horei-368","tk-horei-390","tk-horei-162","tk-horei-163","tk-horei-183","tk-horei-411","tk-horei-412","tk-horei-432","tk-horei-490","tk-horei-495"], () => (
    <View>
      <SpecTable
        title="許可が必要となる規模(宅地造成等)"
        head={['工事の態様', '規模・許可']}
        rows={[
          { k: '盛土', v: '高さ1m超の崖を生ずる → 許可必要' },
          { k: '切土', v: '高さ2m超の崖を生ずる → 許可必要' },
          { k: '盛土・切土同時', v: '高さ2m超の崖を生ずる → 許可必要' },
          { k: '崖を生じない盛土・切土', v: '造成面積500㎡超 → 許可必要' },
        ]}
        note="⚠ 「規模を問わずすべて許可」は誤り。基準未満の小規模工事は許可不要"
      />
      <SpecTable
        title="盛土規制法の区域と権限"
        head={['項目', '内容・主体']}
        rows={[
          { k: '区域の指定', v: '宅地造成等工事規制区域・特定盛土等規制区域(都道府県知事等)' },
          { k: '工事の許可', v: '規模基準を超える工事(都道府県知事等)' },
          { k: '完了検査', v: '工事完了後の検査と検査済証の交付' },
        ]}
        note="⚠ 指定都市・中核市では市長が知事の権限を行う"
      />
    </View>
  )),
  ...entry(["tk-horei-218","tk-horei-219","tk-horei-240","tk-horei-468","tk-horei-489","tk-horei-801","tk-horei-802","tk-horei-803","tk-horei-804","tk-horei-805","tk-horei-806","tk-horei-807","tk-horei-808","tk-horei-809","tk-horei-810","tk-horei-811","tk-horei-812","tk-horei-813","tk-horei-814","tk-horei-815","tk-horei-816","tk-horei-817","tk-horei-818","tk-horei-819","tk-horei-820","tk-horei-821","tk-horei-822","tk-horei-823","tk-horei-824","tk-horei-825","tk-horei-826","tk-horei-827","tk-horei-828","tk-horei-829","tk-horei-830","tk-horei-831","tk-horei-832","tk-horei-833","tk-horei-834","tk-horei-835","tk-horei-836","tk-horei-837","tk-horei-838","tk-horei-839","tk-horei-840","tk-horei-907"], () => (
    <SpecTable
      title="盛土規制法の区域と権限"
      head={['項目', '内容・主体']}
      rows={[
        { k: '区域の指定', v: '宅地造成等工事規制区域・特定盛土等規制区域(都道府県知事等)' },
        { k: '工事の許可', v: '規模基準を超える工事(都道府県知事等)' },
        { k: '完了検査', v: '工事完了後の検査と検査済証の交付' },
      ]}
      note="⚠ 指定権者は都道府県知事等。農林水産大臣や国土交通大臣ではない"
    />
  )),
  ...entry(["tk-horei-270","tk-horei-271","tk-horei-272","tk-horei-273","tk-horei-288","tk-horei-340","tk-horei-092","tk-horei-098","tk-horei-105","tk-horei-123","tk-horei-132","tk-horei-140","tk-horei-343","tk-horei-350","tk-horei-363","tk-horei-370","tk-horei-376","tk-horei-381","tk-horei-387","tk-horei-154","tk-horei-155","tk-horei-156","tk-horei-178","tk-horei-403","tk-horei-404","tk-horei-405","tk-horei-427","tk-horei-440","tk-horei-493","tk-horei-498","tk-horei-671","tk-horei-672","tk-horei-673","tk-horei-674","tk-horei-675","tk-horei-676","tk-horei-677","tk-horei-678","tk-horei-679","tk-horei-680","tk-horei-681","tk-horei-682","tk-horei-683","tk-horei-684","tk-horei-685","tk-horei-686","tk-horei-687","tk-horei-688","tk-horei-689","tk-horei-690","tk-horei-691","tk-horei-692","tk-horei-693","tk-horei-694","tk-horei-695","tk-horei-696","tk-horei-697","tk-horei-698","tk-horei-699","tk-horei-700","tk-horei-701","tk-horei-702","tk-horei-703","tk-horei-704","tk-horei-705","tk-horei-706","tk-horei-707","tk-horei-708","tk-horei-709","tk-horei-710","tk-horei-905"], () => (
    <View>
      <SpecTable
        title="事後届出制の要点"
        head={['項目', '内容']}
        rows={[
          { k: '面積要件', v: '市街化区域2,000㎡／市街化調整区域・非線引き5,000㎡／区域外10,000㎡' },
          { k: '届出期限', v: '契約締結日から2週間以内' },
          { k: '届出義務者', v: '権利取得者(買主等)のみ' },
          { k: '無届出の効果', v: '罰則あり。契約の私法上の効力には影響しない' },
        ]}
      />
      <ComparePanel
        title="届出義務者の比較(事後届出 vs 事前届出)"
        left={{ head: '事後届出', items: ['権利取得者(買主)のみ', '面積基準を超えたら必須'] }}
        right={{ head: '事前届出(注視・監視区域)', items: ['契約当事者双方(売主・買主)', '勧告があるまで契約締結不可(原則6週間)'] }}
        note="⚠ 事後届出は買主のみ、事前届出は双方という違いが最頻出"
      />
    </View>
  )),
  ...entry(["tk-horei-033","tk-horei-034","tk-horei-035","tk-horei-036","tk-horei-037","tk-horei-038","tk-horei-274","tk-horei-275","tk-horei-276","tk-horei-277","tk-horei-289","tk-horei-290","tk-horei-053","tk-horei-066","tk-horei-067","tk-horei-083","tk-horei-090","tk-horei-303","tk-horei-317","tk-horei-332","tk-horei-334","tk-horei-337","tk-horei-339","tk-horei-102","tk-horei-111","tk-horei-115","tk-horei-128","tk-horei-134","tk-horei-136","tk-horei-352","tk-horei-359","tk-horei-365","tk-horei-379","tk-horei-386","tk-horei-157","tk-horei-158","tk-horei-159","tk-horei-177","tk-horei-186","tk-horei-406","tk-horei-407","tk-horei-408","tk-horei-426","tk-horei-435","tk-horei-494","tk-horei-499","tk-horei-771","tk-horei-772","tk-horei-773","tk-horei-774","tk-horei-775","tk-horei-776","tk-horei-777","tk-horei-778","tk-horei-779","tk-horei-780","tk-horei-781","tk-horei-782","tk-horei-783","tk-horei-784","tk-horei-785","tk-horei-786","tk-horei-787","tk-horei-788","tk-horei-789","tk-horei-790","tk-horei-791","tk-horei-792","tk-horei-793","tk-horei-794","tk-horei-795","tk-horei-796","tk-horei-797","tk-horei-798","tk-horei-799","tk-horei-800","tk-horei-908"], () => (
    <View>
      <SpecTable
        title="土地区画整理事業の施行者"
        head={['施行者', '要件・認可']}
        rows={[
          { k: '個人施行者', v: '1人または数人が共同で、知事の認可' },
          { k: '土地区画整理組合', v: '7人以上が共同して設立、知事の認可' },
          { k: '区画整理会社', v: '株式会社であること等、知事の認可' },
          { k: '地方公共団体・国土交通大臣等', v: '施行規程・事業計画の決定' },
        ]}
        note="⚠ 組合設立には所有者・借地権者それぞれの3分の2以上の同意が必要"
      />
      <ComparePanel
        title="仮換地指定の効果"
        left={{ head: '仮換地', items: ['従前の宅地の権利者が使用収益できる', '所有権は移転しない'] }}
        right={{ head: '従前の宅地', items: ['使用収益できなくなる', '所有権は従前の権利者に残る(売却も可能)'] }}
        note="⚠ 仮換地の指定で移るのは使用収益権能だけ"
      />
    </View>
  )),
  ...entry(["tk-horei-021","tk-horei-022","tk-horei-023","tk-horei-024","tk-horei-025","tk-horei-048","tk-horei-265","tk-horei-266","tk-horei-267","tk-horei-268","tk-horei-269","tk-horei-287","tk-horei-298","tk-horei-319","tk-horei-335","tk-horei-091","tk-horei-095","tk-horei-099","tk-horei-106","tk-horei-119","tk-horei-127","tk-horei-347","tk-horei-358","tk-horei-383","tk-horei-150","tk-horei-151","tk-horei-152","tk-horei-153","tk-horei-180","tk-horei-189","tk-horei-399","tk-horei-400","tk-horei-401","tk-horei-402","tk-horei-429","tk-horei-438","tk-horei-198","tk-horei-199","tk-horei-200","tk-horei-210","tk-horei-448","tk-horei-449","tk-horei-460","tk-horei-492","tk-horei-711","tk-horei-712","tk-horei-713","tk-horei-714","tk-horei-715","tk-horei-716","tk-horei-717","tk-horei-718","tk-horei-719","tk-horei-720","tk-horei-721","tk-horei-722","tk-horei-723","tk-horei-724","tk-horei-725","tk-horei-726","tk-horei-727","tk-horei-728","tk-horei-729","tk-horei-730","tk-horei-731","tk-horei-732","tk-horei-733","tk-horei-734","tk-horei-735","tk-horei-736","tk-horei-737","tk-horei-738","tk-horei-739","tk-horei-740","tk-horei-741","tk-horei-742","tk-horei-743","tk-horei-744","tk-horei-745","tk-horei-746","tk-horei-747","tk-horei-748","tk-horei-749","tk-horei-750","tk-horei-751","tk-horei-752","tk-horei-753","tk-horei-754","tk-horei-755","tk-horei-756","tk-horei-757","tk-horei-758","tk-horei-759","tk-horei-760","tk-horei-906"], () => (
    <SpecTable
      title="農地法の3つの条文"
      head={['条文', '場面・許可権者']}
      rows={[
        { k: '3条', v: '農地を農地のまま権利移動 → 農業委員会の許可' },
        { k: '4条', v: '自分の農地を転用 → 都道府県知事等の許可(市街化区域は届出)' },
        { k: '5条', v: '転用目的で権利移動 → 都道府県知事等の許可(市街化区域は届出)' },
      ]}
      note="⚠ 3条には市街化区域の届出の特例がない。相続・遺産分割は許可不要だが届出は必要"
    />
  )),
  ...entry(["tk-horei-001","tk-horei-004","tk-horei-005","tk-horei-006","tk-horei-008","tk-horei-010","tk-horei-046","tk-horei-251","tk-horei-252","tk-horei-253","tk-horei-255","tk-horei-281","tk-horei-293","tk-horei-299","tk-horei-051","tk-horei-061","tk-horei-062","tk-horei-074","tk-horei-076","tk-horei-078","tk-horei-301","tk-horei-315","tk-horei-318","tk-horei-326","tk-horei-328","tk-horei-097","tk-horei-108","tk-horei-118","tk-horei-126","tk-horei-139","tk-horei-357","tk-horei-369","tk-horei-374","tk-horei-378","tk-horei-389","tk-horei-168","tk-horei-176","tk-horei-181","tk-horei-184","tk-horei-188","tk-horei-391","tk-horei-393","tk-horei-417","tk-horei-425","tk-horei-430","tk-horei-433","tk-horei-224","tk-horei-225","tk-horei-226","tk-horei-237","tk-horei-473","tk-horei-474","tk-horei-475","tk-horei-486","tk-horei-569","tk-horei-570","tk-horei-571","tk-horei-572","tk-horei-573","tk-horei-574","tk-horei-575","tk-horei-576","tk-horei-577","tk-horei-578","tk-horei-579","tk-horei-580","tk-horei-901"], () => (
    <SpecTable
      title="都市計画法(区域区分・用途地域・決定手続)の要点"
      head={['項目', '内容']}
      rows={[
        { k: '区域区分', v: '都道府県が決定。必須ではない区域もある' },
        { k: '用途地域', v: '市町村が決定(決定権者の違いに注意)' },
        { k: '市街化区域', v: '少なくとも用途地域を定める' },
        { k: '市街化調整区域', v: '原則として用途地域を定めない' },
        { k: '決定手続', v: '案の公告+2週間の縦覧+意見書提出の機会' },
      ]}
    />
  )),
};
