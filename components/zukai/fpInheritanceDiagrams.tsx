import React from 'react';
import { ComparePanel, ThreeWayCompare, FlowSteps, SpecTable } from './GasSvg';
import { Steps } from './ZukaiSvg';
import { InheritanceTree } from './TakkeiKenriSvg';

/** FP(相続・事業承継)のクイズ図解マッピング */

function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

// 1. 相続人と法定相続分
const houteiSouzokubun = entry(
  ['fp_inh_404', 'fp_inh_421', 'fp_inh_438', 'fp_inh_455', 'fp_inh_472', 'fp_inh_489', 'fp_inh_506', 'fp_inh_523',
   'fp_inh_540', 'fp_inh_557', 'fp_inh_574', 'fp_inh_591', 'fp_inh_608', 'fp_inh_625', 'fp_inh_642', 'fp_inh_659',
   'fp_inh_676', 'fp_inh_693', 'fp_inh_710'],
  () => <InheritanceTree pattern="spouse-children" title="法定相続分(配偶者+子の場合)" />
);

// 2. 遺留分
const iryuubun = entry(
  ['fp_inh_08', 'fp_inh_315', 'fp_inh_28', 'fp_inh_29', 'fp_inh_48', 'fp_inh_187', 'fp_inh_95', 'fp_inh_105',
   'fp_inh_106', 'fp_inh_146', 'fp_inh_147', 'fp_inh_306', 'fp_inh_307', 'fp_inh_308', 'fp_inh_408', 'fp_inh_425',
   'fp_inh_442', 'fp_inh_459', 'fp_inh_476', 'fp_inh_493', 'fp_inh_510', 'fp_inh_527', 'fp_inh_544', 'fp_inh_561',
   'fp_inh_578', 'fp_inh_595', 'fp_inh_612', 'fp_inh_629', 'fp_inh_646', 'fp_inh_663', 'fp_inh_680', 'fp_inh_697',
   'fp_inh_714'],
  () => (
    <SpecTable
      title="遺留分の割合"
      head={['相続人の構成', '遺留分の割合']}
      rows={[
        { k: '直系尊属のみが相続人', v: '相続財産の1/3', color: '#E65100' },
        { k: 'それ以外(配偶者・子を含む)', v: '相続財産の1/2', color: '#1E5FBE' },
        { k: '兄弟姉妹', v: '遺留分なし', color: '#607D8B' },
      ]}
      note="個別の遺留分=全体の遺留分×各自の法定相続分"
    />
  )
);

// 3. 相続の承認と放棄
const shouninHouki = entry(
  ['fp_inh_406', 'fp_inh_423', 'fp_inh_440', 'fp_inh_457', 'fp_inh_474', 'fp_inh_491', 'fp_inh_508', 'fp_inh_525',
   'fp_inh_542', 'fp_inh_559', 'fp_inh_576', 'fp_inh_593', 'fp_inh_610', 'fp_inh_627', 'fp_inh_644', 'fp_inh_661',
   'fp_inh_678', 'fp_inh_695', 'fp_inh_712'],
  () => (
    <ThreeWayCompare
      title="相続の3つの選択肢"
      panels={[
        { head: '単純承認', items: ['資産・負債を全て承継', '特別な手続き不要', '3ヶ月経過で自動的に成立'], color: '#1E5FBE' },
        { head: '限定承認', items: ['資産の範囲内で負債を承継', '家庭裁判所に申述', '3ヶ月以内に手続き'], color: '#2E7D32' },
        { head: '相続放棄', items: ['資産・負債とも一切承継しない', '家庭裁判所に申述', '3ヶ月以内に手続き'], color: '#E65100' },
      ]}
      note="限定承認・相続放棄は相続開始を知った時から3ヶ月以内"
    />
  )
);

// 4. 代襲相続と養子・相続放棄
const daishuuYoushi = entry(
  ['fp_inh_405', 'fp_inh_422', 'fp_inh_439', 'fp_inh_456', 'fp_inh_473', 'fp_inh_490', 'fp_inh_507', 'fp_inh_524',
   'fp_inh_541', 'fp_inh_558', 'fp_inh_575', 'fp_inh_592', 'fp_inh_609', 'fp_inh_626', 'fp_inh_643', 'fp_inh_660',
   'fp_inh_677', 'fp_inh_694', 'fp_inh_711'],
  () => (
    <ComparePanel
      title="代襲相続が発生するか"
      left={{ head: '代襲相続が発生する', items: ['相続人の死亡', '相続人の欠格', '相続人の廃除'] }}
      right={{ head: '代襲相続は発生しない', items: ['相続人の相続放棄', '養子の子(縁組前に生まれた子)'] }}
      note="代襲相続人は子の代わりにその子(孫)や兄弟姉妹の子(甥姪)まで"
    />
  )
);

// 5. 贈与税の基本(暦年課税) vs 相続時精算課税制度
const souzokuSeisanVsZouyoKihon = entry(
  ['fp_inh_07', 'fp_inh_63', 'fp_inh_118', 'fp_inh_286', 'fp_inh_403', 'fp_inh_420', 'fp_inh_437', 'fp_inh_454',
   'fp_inh_471', 'fp_inh_488', 'fp_inh_505', 'fp_inh_522', 'fp_inh_539', 'fp_inh_556', 'fp_inh_573', 'fp_inh_590',
   'fp_inh_607', 'fp_inh_624', 'fp_inh_641', 'fp_inh_658', 'fp_inh_675', 'fp_inh_692', 'fp_inh_709', 'fp_inh_13',
   'fp_inh_401', 'fp_inh_418', 'fp_inh_435', 'fp_inh_452', 'fp_inh_469', 'fp_inh_486', 'fp_inh_503', 'fp_inh_520',
   'fp_inh_537', 'fp_inh_554', 'fp_inh_571', 'fp_inh_588', 'fp_inh_605', 'fp_inh_622', 'fp_inh_639', 'fp_inh_656',
   'fp_inh_673', 'fp_inh_690', 'fp_inh_707'],
  () => (
    <ComparePanel
      title="暦年課税 と 相続時精算課税"
      left={{ head: '暦年課税(原則)', items: ['年間110万円まで非課税', '超過分は10~55%の累進税率', '相続開始前7年分は相続財産に加算(原則)'] }}
      right={{ head: '相続時精算課税(選択制)', items: ['特別控除2,500万円まで非課税', '超過分は一律20%', '選択後は暦年課税に戻れない', '贈与財産は全て相続時に加算'] }}
      note="相続時精算課税は60歳以上の父母等から18歳以上の子・孫への贈与に適用"
    />
  )
);

// 6. 贈与契約の基本
const zouyoKeiyaku = entry(
  ['fp_inh_400', 'fp_inh_417', 'fp_inh_434', 'fp_inh_451', 'fp_inh_468', 'fp_inh_485', 'fp_inh_502', 'fp_inh_519',
   'fp_inh_536', 'fp_inh_553', 'fp_inh_570', 'fp_inh_587', 'fp_inh_604', 'fp_inh_621', 'fp_inh_638', 'fp_inh_655',
   'fp_inh_672', 'fp_inh_689', 'fp_inh_706'],
  () => (
    <SpecTable
      title="贈与契約の基本"
      head={['契約形態', '取り消しの可否']}
      rows={[
        { k: '口頭による贈与', v: '未履行部分は各当事者が解除可能', color: '#E65100' },
        { k: '書面による贈与', v: '原則として解除不可', color: '#1E5FBE' },
        { k: '死因贈与', v: '贈与者の死亡で効力発生(遺贈と同様の扱い)', color: '#2E7D32' },
      ]}
      note="贈与は当事者双方の合意(諾成契約)で成立する"
    />
  )
);

// 7. 相続税・贈与税の申告と納付(スケジュール)
const shinkokuNoufu = entry(
  ['fp_inh_411', 'fp_inh_428', 'fp_inh_445', 'fp_inh_462', 'fp_inh_479', 'fp_inh_496', 'fp_inh_513', 'fp_inh_530',
   'fp_inh_547', 'fp_inh_564', 'fp_inh_581', 'fp_inh_598', 'fp_inh_615', 'fp_inh_632', 'fp_inh_649', 'fp_inh_666',
   'fp_inh_683', 'fp_inh_700', 'fp_inh_717'],
  () => (
    <FlowSteps
      title="相続開始後の手続きスケジュール"
      steps={[
        { label: '相続開始', sub: '死亡日' },
        { label: '3ヶ月', sub: '限定承認・放棄' },
        { label: '4ヶ月', sub: '準確定申告' },
        { label: '10ヶ月', sub: '相続税申告・納付' },
      ]}
      note="贈与税の申告・納付期限は翌年2/1〜3/15"
    />
  )
);

// 8. 相続税の課税財産と非課税財産
const kazeiHikazei = entry(
  ['fp_inh_409', 'fp_inh_426', 'fp_inh_443', 'fp_inh_460', 'fp_inh_477', 'fp_inh_494', 'fp_inh_511', 'fp_inh_528',
   'fp_inh_545', 'fp_inh_562', 'fp_inh_579', 'fp_inh_596', 'fp_inh_613', 'fp_inh_630', 'fp_inh_647', 'fp_inh_664',
   'fp_inh_681', 'fp_inh_698', 'fp_inh_715'],
  () => (
    <ComparePanel
      title="相続税の課税財産・非課税財産"
      left={{ head: '課税財産', items: ['本来の相続財産(現金・不動産等)', '死亡保険金(非課税枠超過分)', '死亡退職金(非課税枠超過分)', '生前7年以内の贈与財産(原則)'] }}
      right={{ head: '非課税財産', items: ['死亡保険金500万円×法定相続人数', '死亡退職金500万円×法定相続人数', '墓地・仏壇・祭具', '弔慰金(社会通念上相当な範囲)'] }}
    />
  )
);

// 9. 相続税の計算(基礎控除・2割加算・配偶者の税額軽減)
const souzokuzeiKeisan = entry(
  ['fp_inh_410', 'fp_inh_427', 'fp_inh_444', 'fp_inh_461', 'fp_inh_478', 'fp_inh_495', 'fp_inh_512', 'fp_inh_529',
   'fp_inh_546', 'fp_inh_563', 'fp_inh_580', 'fp_inh_597', 'fp_inh_614', 'fp_inh_631', 'fp_inh_648', 'fp_inh_665',
   'fp_inh_682', 'fp_inh_699', 'fp_inh_716'],
  () => (
    <Steps
      title="相続税額の算出ステップ"
      steps={[
        '① 基礎控除額 = 3,000万円 + 600万円×法定相続人数',
        '② 課税遺産総額 = 遺産総額 − 基礎控除額',
        '③ 各人の取得金額に応じ超過累進税率を適用',
        '④ 配偶者・子以外(兄弟姉妹・孫養子等)は2割加算',
        '⑤ 配偶者は「配偶者の税額軽減」で1.6億円or法定相続分まで非課税',
      ]}
    />
  )
);

// 10. 金融資産・取引相場のない株式等の相続税評価
const kabushikiHyouka = entry(
  ['fp_inh_414', 'fp_inh_431', 'fp_inh_448', 'fp_inh_465', 'fp_inh_482', 'fp_inh_499', 'fp_inh_516', 'fp_inh_533',
   'fp_inh_550', 'fp_inh_567', 'fp_inh_584', 'fp_inh_601', 'fp_inh_618', 'fp_inh_635', 'fp_inh_652', 'fp_inh_669',
   'fp_inh_686', 'fp_inh_703'],
  () => (
    <ThreeWayCompare
      title="取引相場のない株式の評価方式"
      panels={[
        { head: '類似業種比準方式', items: ['同業上場企業と比較', '大会社向け'], color: '#1E5FBE' },
        { head: '純資産価額方式', items: ['相続税評価額の純資産で評価', '小会社向け'], color: '#2E7D32' },
        { head: '配当還元方式', items: ['少数株主向けの簡便方式', '直前2年の配当金額で評価'], color: '#E65100' },
      ]}
      note="会社規模(大・中・小)により方式や併用割合が異なる"
    />
  )
);

// 11. 成年後見制度と事業承継対策
const seinenkouken = entry(
  ['fp_inh_415', 'fp_inh_432', 'fp_inh_449', 'fp_inh_466', 'fp_inh_483', 'fp_inh_500', 'fp_inh_517', 'fp_inh_534',
   'fp_inh_551', 'fp_inh_568', 'fp_inh_585', 'fp_inh_602', 'fp_inh_619', 'fp_inh_636', 'fp_inh_653', 'fp_inh_670',
   'fp_inh_687', 'fp_inh_704'],
  () => (
    <ComparePanel
      title="成年後見制度の2つの類型"
      left={{ head: '法定後見', items: ['本人の判断能力低下後に利用', '後見・保佐・補助の3段階', '家庭裁判所が後見人等を選任'] }}
      right={{ head: '任意後見', items: ['判断能力がある間に事前契約', '本人が後見人を自ら選べる', '公正証書で契約を締結'] }}
    />
  )
);

// 12. 小規模宅地等についての相続税の課税価格の計算の特例
const shoukiboTakuchi = entry(
  ['fp_inh_413', 'fp_inh_430', 'fp_inh_447', 'fp_inh_464', 'fp_inh_481', 'fp_inh_498', 'fp_inh_515', 'fp_inh_532',
   'fp_inh_549', 'fp_inh_566', 'fp_inh_583', 'fp_inh_600', 'fp_inh_617', 'fp_inh_634', 'fp_inh_651', 'fp_inh_668',
   'fp_inh_685', 'fp_inh_702'],
  () => (
    <SpecTable
      title="小規模宅地等の特例"
      head={['区分', '限度面積・減額割合']}
      rows={[
        { k: '特定居住用宅地等', v: '330㎡まで80%減額', color: '#1E5FBE' },
        { k: '特定事業用宅地等', v: '400㎡まで80%減額', color: '#2E7D32' },
        { k: '貸付事業用宅地等', v: '200㎡まで50%減額', color: '#E65100' },
      ]}
      note="相続税の申告期限までの保有・居住(事業)継続等が要件"
    />
  )
);

// 13. 宅地の相続税評価(路線価方式・貸宅地・貸家建付地)
const takuchiHyouka = entry(
  ['fp_inh_162', 'fp_inh_412', 'fp_inh_429', 'fp_inh_446', 'fp_inh_463', 'fp_inh_480', 'fp_inh_497', 'fp_inh_514',
   'fp_inh_531', 'fp_inh_548', 'fp_inh_565', 'fp_inh_582', 'fp_inh_599', 'fp_inh_616', 'fp_inh_633', 'fp_inh_650',
   'fp_inh_667', 'fp_inh_684', 'fp_inh_701'],
  () => (
    <SpecTable
      title="宅地の相続税評価方法"
      head={['宅地の種類', '評価方法']}
      rows={[
        { k: '自用地', v: '路線価×各種補正率×地積(路線価方式)', color: '#1E5FBE' },
        { k: '借地権', v: '自用地評価額×借地権割合', color: '#2E7D32' },
        { k: '貸宅地', v: '自用地評価額×(1−借地権割合)', color: '#E65100' },
        { k: '貸家建付地', v: '自用地評価額×(1−借地権割合×借家権割合×賃貸割合)', color: '#6A1B9A' },
      ]}
    />
  )
);

// 14. 贈与税の配偶者控除(おしどり贈与)
const zouyoHaigusha = entry(
  ['fp_inh_52', 'fp_inh_98', 'fp_inh_139', 'fp_inh_163', 'fp_inh_402', 'fp_inh_419', 'fp_inh_436', 'fp_inh_453',
   'fp_inh_470', 'fp_inh_487', 'fp_inh_504', 'fp_inh_521', 'fp_inh_538', 'fp_inh_555', 'fp_inh_572', 'fp_inh_589',
   'fp_inh_606', 'fp_inh_623', 'fp_inh_640', 'fp_inh_657', 'fp_inh_674', 'fp_inh_691', 'fp_inh_708'],
  () => (
    <SpecTable
      title="贈与税の配偶者控除(おしどり贈与)"
      head={['要件', '内容']}
      rows={[
        { k: '婚姻期間', v: '20年以上(内縁関係は不可)', color: '#1E5FBE' },
        { k: '贈与対象', v: '居住用不動産 または その購入資金', color: '#2E7D32' },
        { k: '控除額', v: '基礎控除110万円 + 特別控除2,000万円 = 最大2,110万円', color: '#E65100' },
        { k: '適用回数', v: '同一配偶者から一生に一度のみ', color: '#607D8B' },
      ]}
    />
  )
);

// 15. 遺言の方式と効力
const yuigonHoshiki = entry(
  ['fp_inh_407', 'fp_inh_424', 'fp_inh_441', 'fp_inh_458', 'fp_inh_475', 'fp_inh_492', 'fp_inh_509', 'fp_inh_526',
   'fp_inh_543', 'fp_inh_560', 'fp_inh_577', 'fp_inh_594', 'fp_inh_611', 'fp_inh_628', 'fp_inh_645', 'fp_inh_662',
   'fp_inh_679', 'fp_inh_696', 'fp_inh_713'],
  () => (
    <ThreeWayCompare
      title="遺言の3つの方式"
      panels={[
        { head: '自筆証書遺言', items: ['全文自筆(財産目録は印字可)', '家庭裁判所の検認が原則必要', '法務局保管制度は検認不要'], color: '#1E5FBE' },
        { head: '公正証書遺言', items: ['公証人が作成・証人2人必要', '原本は公証役場で保管', '検認は不要'], color: '#2E7D32' },
        { head: '秘密証書遺言', items: ['内容を秘密にして公証人が証明', '家庭裁判所の検認が必要'], color: '#E65100' },
      ]}
    />
  )
);

// 16. 死亡保険金の非課税限度額の計算(具体例)
const hokenNonzeiKeisan = entry(
  ['fp_inh_603', 'fp_inh_569', 'fp_inh_586'],
  () => (
    <Steps
      title="死亡保険金の非課税限度額の計算"
      steps={[
        '① 非課税限度額 = 500万円 × 法定相続人の数',
        '② 法定相続人の数には相続放棄した人も含めて数える',
        '③ 受取保険金の合計額のうち非課税限度額を超える部分が課税対象',
        '④ 各相続人の非課税額は「限度額×その相続人の受取保険金/全相続人の受取保険金総額」',
      ]}
    />
  )
);

export const fpInheritanceDiagrams: Record<string, () => React.ReactNode> = {
  ...houteiSouzokubun,
  ...iryuubun,
  ...shouninHouki,
  ...daishuuYoushi,
  ...souzokuSeisanVsZouyoKihon,
  ...zouyoKeiyaku,
  ...shinkokuNoufu,
  ...kazeiHikazei,
  ...souzokuzeiKeisan,
  ...kabushikiHyouka,
  ...seinenkouken,
  ...shoukiboTakuchi,
  ...takuchiHyouka,
  ...zouyoHaigusha,
  ...yuigonHoshiki,
  ...hokenNonzeiKeisan,
};
