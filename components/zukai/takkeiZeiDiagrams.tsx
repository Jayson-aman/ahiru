import React from 'react';
import { View } from 'react-native';
import { ComparePanel, ThreeWayCompare, SpecTable } from './GasSvg';
import { Steps } from './ZukaiSvg';

/** 同じ図解を複数の問題IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const takkeiZeiDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 不動産取得税 =====
  ...entry(["tk-zei-001","tk-zei-002","tk-zei-003","tk-zei-004","tk-zei-005","tk-zei-026","tk-zei-031","tk-zei-038","tk-zei-040","tk-zei-042","tk-zei-046","tk-zei-301","tk-zei-302","tk-zei-303","tk-zei-304","tk-zei-305","tk-zei-306","tk-zei-307","tk-zei-308","tk-zei-309","tk-zei-310","tk-zei-350","tk-zei-056","tk-zei-057","tk-zei-058","tk-zei-077","tk-zei-086","tk-zei-361","tk-zei-362","tk-zei-363","tk-zei-364","tk-zei-091","tk-zei-092","tk-zei-093","tk-zei-094","tk-zei-095","tk-zei-096","tk-zei-097","tk-zei-098","tk-zei-111","tk-zei-112","tk-zei-116","tk-zei-118","tk-zei-121","tk-zei-124","tk-zei-125","tk-zei-128","tk-zei-391","tk-zei-392","tk-zei-393","tk-zei-394","tk-zei-395","tk-zei-396","tk-zei-397","tk-zei-398","tk-zei-399","tk-zei-400","tk-zei-401","tk-zei-402","tk-zei-403","tk-zei-404","tk-zei-424","tk-zei-430","tk-zei-214","tk-zei-471","tk-zei-526","tk-zei-527","tk-zei-528","tk-zei-529","tk-zei-530","tk-zei-531","tk-zei-532","tk-zei-533","tk-zei-534","tk-zei-535","tk-zei-536","tk-zei-537","tk-zei-538","tk-zei-539","tk-zei-540","tk-zei-541","tk-zei-542","tk-zei-543","tk-zei-544","tk-zei-545","tk-zei-546","tk-zei-547","tk-zei-548","tk-zei-549","tk-zei-550","tk-zei-551","tk-zei-552","tk-zei-553","tk-zei-554","tk-zei-555","tk-zei-573","tk-zei-609","tk-zei-826"], () => (
    <SpecTable
      title="不動産取得税の要点"
      head={['項目', '内容']}
      rows={[
        { k: '課税主体', v: '不動産が所在する都道府県' },
        { k: '課税対象', v: '不動産の取得(売買・新築・増改築・贈与等。相続は非課税)' },
        { k: '課税標準', v: '固定資産税評価額(実際の取得価格ではない)' },
        { k: '標準税率', v: '本則4%(土地・住宅は軽減特例で3%)' },
        { k: '新築住宅の特例', v: '課税標準から最大1,200万円(認定長期優良住宅は1,300万円)を控除' },
        { k: '住宅用土地の軽減', v: '一定要件の下、税額から一定額を控除(45,000円等の下限あり)' },
      ]}
      note="⚠ 相続による取得は不動産取得税が課されない"
    />
  )),
  // ===== 固定資産税 =====
  ...entry(["tk-zei-006","tk-zei-007","tk-zei-008","tk-zei-009","tk-zei-010","tk-zei-027","tk-zei-028","tk-zei-033","tk-zei-034","tk-zei-045","tk-zei-049","tk-zei-311","tk-zei-312","tk-zei-313","tk-zei-314","tk-zei-315","tk-zei-316","tk-zei-317","tk-zei-318","tk-zei-320","tk-zei-347","tk-zei-053","tk-zei-054","tk-zei-055","tk-zei-076","tk-zei-085","tk-zei-357","tk-zei-358","tk-zei-359","tk-zei-360","tk-zei-422","tk-zei-429","tk-zei-184","tk-zei-200","tk-zei-204","tk-zei-212","tk-zei-217","tk-zei-227","tk-zei-464","tk-zei-465","tk-zei-467","tk-zei-468","tk-zei-469","tk-zei-556","tk-zei-557","tk-zei-558","tk-zei-559","tk-zei-560","tk-zei-561","tk-zei-562","tk-zei-564","tk-zei-566","tk-zei-567","tk-zei-568","tk-zei-569","tk-zei-570","tk-zei-571","tk-zei-572","tk-zei-574","tk-zei-575","tk-zei-576","tk-zei-577","tk-zei-578","tk-zei-579","tk-zei-580","tk-zei-581","tk-zei-582","tk-zei-583","tk-zei-584","tk-zei-585","tk-zei-586","tk-zei-587","tk-zei-588","tk-zei-589","tk-zei-590","tk-zei-827"], () => (
    <SpecTable
      title="固定資産税の要点"
      head={['項目', '内容']}
      rows={[
        { k: '課税主体', v: '不動産が所在する市町村(東京23区は都)' },
        { k: '賦課期日', v: '毎年1月1日時点の所有者に課税' },
        { k: '課税標準', v: '固定資産税評価額(原則3年ごとに評価替え)' },
        { k: '標準税率', v: '1.4%(制限税率なし、市町村が条例で変更可)' },
        { k: '住宅用地の特例', v: '小規模住宅用地(200㎡以下の部分)は評価額の1/6、一般住宅用地は1/3に軽減' },
        { k: '免税点', v: '土地30万円・家屋20万円未満は原則非課税' },
      ]}
      note="⚠ 固定資産税は市町村税、不動産取得税は都道府県税"
    />
  )),
  // ===== 登録免許税 =====
  ...entry(["tk-zei-023","tk-zei-024","tk-zei-025","tk-zei-037","tk-zei-048","tk-zei-344","tk-zei-345","tk-zei-346","tk-zei-348","tk-zei-349","tk-zei-059","tk-zei-060","tk-zei-078","tk-zei-365","tk-zei-366","tk-zei-367","tk-zei-368","tk-zei-106","tk-zei-107","tk-zei-108","tk-zei-109","tk-zei-110","tk-zei-114","tk-zei-117","tk-zei-120","tk-zei-123","tk-zei-127","tk-zei-130","tk-zei-418","tk-zei-419","tk-zei-420","tk-zei-421","tk-zei-423","tk-zei-425","tk-zei-426","tk-zei-427","tk-zei-428","tk-zei-186","tk-zei-187","tk-zei-222","tk-zei-470","tk-zei-472","tk-zei-473","tk-zei-591","tk-zei-592","tk-zei-593","tk-zei-594","tk-zei-595","tk-zei-596","tk-zei-597","tk-zei-599","tk-zei-600","tk-zei-601","tk-zei-602","tk-zei-603","tk-zei-605","tk-zei-606","tk-zei-607","tk-zei-608","tk-zei-610","tk-zei-611","tk-zei-612","tk-zei-613","tk-zei-614","tk-zei-615","tk-zei-829"], () => (
    <SpecTable
      title="登録免許税の要点"
      head={['項目', '内容']}
      rows={[
        { k: '課税主体', v: '国(国税)' },
        { k: '課税対象', v: '不動産の登記(所有権保存・移転、抵当権設定等)' },
        { k: '課税標準', v: '固定資産税評価額(抵当権設定登記は債権金額)' },
        { k: '税率の例', v: '所有権保存0.4%、売買による移転2%、抵当権設定0.4%(本則)' },
        { k: '住宅用家屋の軽減', v: '床面積50㎡以上等の要件を満たすと税率が大幅に軽減される' },
      ]}
      note="⚠ 登録免許税は登記を受ける際に課される国税である点に注意"
    />
  )),
  // ===== 印紙税 =====
  ...entry(["tk-zei-019","tk-zei-020","tk-zei-021","tk-zei-022","tk-zei-030","tk-zei-036","tk-zei-043","tk-zei-336","tk-zei-337","tk-zei-338","tk-zei-339","tk-zei-340","tk-zei-341","tk-zei-342","tk-zei-343","tk-zei-061","tk-zei-062","tk-zei-079","tk-zei-369","tk-zei-370","tk-zei-371","tk-zei-372","tk-zei-099","tk-zei-100","tk-zei-101","tk-zei-102","tk-zei-103","tk-zei-104","tk-zei-105","tk-zei-113","tk-zei-115","tk-zei-119","tk-zei-122","tk-zei-126","tk-zei-129","tk-zei-405","tk-zei-406","tk-zei-407","tk-zei-408","tk-zei-409","tk-zei-410","tk-zei-411","tk-zei-412","tk-zei-413","tk-zei-414","tk-zei-415","tk-zei-416","tk-zei-417","tk-zei-209","tk-zei-505","tk-zei-616","tk-zei-617","tk-zei-618","tk-zei-619","tk-zei-620","tk-zei-621","tk-zei-622","tk-zei-623","tk-zei-624","tk-zei-625","tk-zei-626","tk-zei-627","tk-zei-628","tk-zei-629","tk-zei-630","tk-zei-631","tk-zei-632","tk-zei-633","tk-zei-634","tk-zei-635","tk-zei-636","tk-zei-637","tk-zei-638","tk-zei-639","tk-zei-640","tk-zei-828"], () => (
    <SpecTable
      title="印紙税の要点"
      head={['項目', '内容']}
      rows={[
        { k: '課税対象', v: '不動産売買契約書・請負契約書等、課税文書に該当する文書' },
        { k: '非課税文書の例', v: '委任状、建物賃貸借契約書(土地賃貸借は課税文書)' },
        { k: '記載金額', v: '契約書に記載された契約金額等により税額が決まる' },
        { k: '納付方法', v: '原則として課税文書に印紙を貼り、消印する' },
        { k: '過怠税', v: '貼付を怠ると原則として本来の印紙税額の3倍の過怠税が課される' },
        { k: '契約書を複数作成', v: '各契約書ごとに印紙税の納付義務が生じる(写しで契印のみは原則不課税)' },
      ]}
      note="⚠ 印紙を貼らなくても契約自体は有効。過怠税は別の問題"
    />
  )),
  // ===== 譲渡所得 =====
  ...entry(["tk-zei-011","tk-zei-012","tk-zei-015","tk-zei-017","tk-zei-032","tk-zei-044","tk-zei-321","tk-zei-323","tk-zei-324","tk-zei-326","tk-zei-327","tk-zei-331","tk-zei-332","tk-zei-333","tk-zei-335","tk-zei-051","tk-zei-075","tk-zei-352","tk-zei-353","tk-zei-182","tk-zei-201","tk-zei-211","tk-zei-456","tk-zei-458","tk-zei-460","tk-zei-236","tk-zei-237","tk-zei-641","tk-zei-642","tk-zei-647","tk-zei-650","tk-zei-651","tk-zei-652","tk-zei-653","tk-zei-660","tk-zei-661","tk-zei-662","tk-zei-663","tk-zei-664","tk-zei-666","tk-zei-669","tk-zei-670","tk-zei-674","tk-zei-676","tk-zei-679","tk-zei-682","tk-zei-685"], () => (
    <View>
      <Steps title="譲渡所得の基本計算" steps={[
        '譲渡所得＝譲渡価額－(取得費＋譲渡費用)',
        '取得費が不明な場合は譲渡価額の5%を概算取得費にできる',
        '所有期間が譲渡年の1月1日時点で5年超なら長期譲渡所得、5年以下なら短期譲渡所得',
        '長期譲渡所得は税率が軽減される(短期譲渡所得より低い税率)',
        '居住用財産の譲渡には3,000万円特別控除等の特例がある(要件を満たす場合)',
      ]} />
    </View>
  )),
  // ===== 贈与税 =====
  ...entry(["tk-zei-188","tk-zei-202","tk-zei-207","tk-zei-220","tk-zei-474","tk-zei-476","tk-zei-477","tk-zei-478","tk-zei-479","tk-zei-686","tk-zei-687","tk-zei-688","tk-zei-689","tk-zei-690","tk-zei-691","tk-zei-692","tk-zei-693","tk-zei-694","tk-zei-695","tk-zei-696","tk-zei-698","tk-zei-699","tk-zei-700","tk-zei-701","tk-zei-702","tk-zei-703","tk-zei-704","tk-zei-705"], () => (
    <ComparePanel
      title="暦年課税と相続時精算課税"
      left={{ head: '暦年課税', items: ['毎年110万円の基礎控除', '控除後の金額に超過累進税率', '相続開始前一定期間の贈与は相続財産に加算'] }}
      right={{ head: '相続時精算課税', items: ['2,500万円の特別控除(一定の贈与者・受贈者要件)', '超過分は一律の税率', '相続時に贈与財産を相続財産に合算して精算'] }}
      note="⚠ 住宅取得等資金の贈与には別途非課税限度額の特例がある"
    />
  )),
  // ===== 相続税 =====
  ...entry(["tk-zei-047","tk-zei-328","tk-zei-190","tk-zei-191","tk-zei-205","tk-zei-218","tk-zei-225","tk-zei-230","tk-zei-463","tk-zei-480","tk-zei-481","tk-zei-482","tk-zei-483","tk-zei-484","tk-zei-485","tk-zei-672"], () => (
    <SpecTable
      title="相続税の要点"
      head={['項目', '内容']}
      rows={[
        { k: '基礎控除額', v: '3,000万円＋600万円×法定相続人の数' },
        { k: '小規模宅地等の特例', v: '居住用宅地等は要件を満たせば評価額を最大80%減額' },
        { k: '申告期限', v: '相続の開始を知った日の翌日から10か月以内' },
      ]}
      note="⚠ 基礎控除額を下回れば申告不要(特例適用のため申告が必要な場合もある)"
    />
  )),
  // ===== 不動産鑑定評価(3手法) =====
  ...entry(["tk-zei-066","tk-zei-067","tk-zei-087","tk-zei-373","tk-zei-377","tk-zei-378","tk-zei-379","tk-zei-380","tk-zei-150","tk-zei-453","tk-zei-194","tk-zei-195","tk-zei-196","tk-zei-203","tk-zei-206","tk-zei-213","tk-zei-219","tk-zei-226","tk-zei-229","tk-zei-490","tk-zei-491","tk-zei-492","tk-zei-493","tk-zei-494","tk-zei-495","tk-zei-496","tk-zei-497","tk-zei-241","tk-zei-242","tk-zei-243","tk-zei-244","tk-zei-245","tk-zei-246","tk-zei-247","tk-zei-248","tk-zei-249","tk-zei-250","tk-zei-512","tk-zei-513","tk-zei-514","tk-zei-515","tk-zei-516","tk-zei-517","tk-zei-518","tk-zei-519","tk-zei-716","tk-zei-726","tk-zei-727","tk-zei-728","tk-zei-729","tk-zei-730","tk-zei-731","tk-zei-732","tk-zei-733","tk-zei-734","tk-zei-735","tk-zei-736","tk-zei-737","tk-zei-738","tk-zei-739","tk-zei-740","tk-zei-741","tk-zei-742","tk-zei-743","tk-zei-744","tk-zei-745","tk-zei-746","tk-zei-747","tk-zei-748","tk-zei-749","tk-zei-750","tk-zei-831"], () => (
    <ThreeWayCompare
      title="不動産鑑定評価の3手法"
      panels={[
        { head: '原価法', items: ['再調達原価を求める', '減価修正を行う', '積算価格を求める'] },
        { head: '取引事例比較法', items: ['多数の取引事例を収集', '事情補正・時点修正', '比準価格を求める'] },
        { head: '収益還元法', items: ['純収益を還元利回りで還元', '直接還元法とDCF法', '収益価格を求める'] },
      ]}
      note="⚠ 原則として複数の手法を併用し、相互に検証する"
    />
  )),
  // ===== 地価公示法 =====
  ...entry(["tk-zei-063","tk-zei-064","tk-zei-065","tk-zei-080","tk-zei-374","tk-zei-375","tk-zei-376","tk-zei-389","tk-zei-146","tk-zei-147","tk-zei-148","tk-zei-149","tk-zei-151","tk-zei-153","tk-zei-154","tk-zei-446","tk-zei-447","tk-zei-448","tk-zei-449","tk-zei-450","tk-zei-451","tk-zei-452","tk-zei-454","tk-zei-455","tk-zei-192","tk-zei-193","tk-zei-208","tk-zei-486","tk-zei-487","tk-zei-488","tk-zei-489","tk-zei-503","tk-zei-706","tk-zei-707","tk-zei-708","tk-zei-709","tk-zei-710","tk-zei-711","tk-zei-712","tk-zei-713","tk-zei-714","tk-zei-715","tk-zei-717","tk-zei-718","tk-zei-719","tk-zei-720","tk-zei-721","tk-zei-722","tk-zei-723","tk-zei-724","tk-zei-725","tk-zei-832"], () => (
    <SpecTable
      title="地価公示法の要点"
      head={['項目', '内容']}
      rows={[
        { k: '実施主体', v: '国土交通省の土地鑑定委員会' },
        { k: '標準地の選定', v: '都市計画区域内等から自然的・社会的条件で類似の地域ごとに選定' },
        { k: '公示価格の算定', v: '2名以上の不動産鑑定士の鑑定評価を基に鑑定委員会が決定・公示' },
        { k: '公示価格の効力', v: '一般の土地取引の指標となるが、取引価格を直接拘束するものではない' },
        { k: '公表時期', v: '毎年1回、3月下旬ごろに公示される' },
      ]}
      note="⚠ 地価公示価格は『目安』であり、取引価格そのものを強制するものではない"
    />
  )),
  // ===== 不動産関連統計 =====
  ...entry(["tk-zei-083","tk-zei-090","tk-zei-388","tk-zei-390","tk-zei-199","tk-zei-221","tk-zei-228","tk-zei-502","tk-zei-504","tk-zei-524","tk-zei-525","tk-zei-806","tk-zei-807","tk-zei-809","tk-zei-810","tk-zei-811","tk-zei-812","tk-zei-814","tk-zei-816","tk-zei-818","tk-zei-820","tk-zei-821","tk-zei-822","tk-zei-823","tk-zei-825","tk-toukei-01","tk-toukei-02","tk-toukei-03","tk-toukei-04","tk-toukei-05","tk-toukei-06","tk-toukei-07","tk-toukei-08","tk-toukei-09","tk-toukei-10","tk-toukei2-001","tk-toukei2-002","tk-toukei2-003","tk-toukei2-004","tk-toukei2-005","tk-toukei2-006","tk-toukei2-007","tk-toukei2-008","tk-toukei2-009","tk-toukei2-010","tk-toukei2-011","tk-toukei2-012","tk-toukei2-013","tk-toukei2-014","tk-toukei2-015","tk-toukei2-016","tk-toukei2-017","tk-toukei2-018","tk-toukei2-019","tk-toukei2-020"], () => (
    <SpecTable
      title="主な不動産関連統計・地価の仕組み"
      head={['制度・統計', '実施主体・頻度']}
      rows={[
        { k: '地価公示', v: '国土交通省 土地鑑定委員会・毎年3月(1/1時点)' },
        { k: '都道府県地価調査', v: '都道府県・毎年9月ごろ公表(7/1時点)' },
        { k: '相続税路線価', v: '国税庁・毎年7月ごろ公表(1/1時点、公示価格の8割目安)' },
        { k: '固定資産税評価額', v: '市町村・3年ごとに評価替え(公示価格の7割目安)' },
        { k: '住宅着工統計等', v: '国土交通省が毎月公表。試験では直近の増減傾向が出題されやすい' },
      ]}
      note="⚠ 相続税路線価は公示価格の8割程度、固定資産税評価額は7割程度が目安"
    />
  )),
};
