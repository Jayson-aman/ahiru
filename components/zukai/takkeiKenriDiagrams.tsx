import React from 'react';
import { ComparePanel, ThreeWayCompare, FlowSteps, SpecTable } from './GasSvg';
import { InheritanceTree, TimelineRace } from './TakkeiKenriSvg';

/** 同じ図解を複数の問題IDに割り当てる */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const takkeiKenriDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 制限行為能力者 =====
  ...entry(['tk-kenri-226', 'tk-kenri-227', 'tk-kenri-228', 'tk-kenri-229', 'tk-kenri-206', 'tk-kenri-207', 'tk-kenri-208', 'tk-kenri-401', 'tk-kenri-402', 'tk-kenri-403', 'tk-kenri-659', 'tk-kenri-660', 'tk-kenri-661', 'tk-kenri-662', 'tk-kenri-663', 'tk-kenri-683', 'tk-kenri-689', 'tk-kenri-694', 'tk-kenri-699', 'tk-kenri-376', 'tk-kenri-404', 'tk-kenri-664'], () => (
    <ThreeWayCompare
      title="制限行為能力者の種類"
      panels={[
        { head: '未成年者', items: ['法定代理人の同意が必要', '単独でした行為は取消し可', '権利のみ得る行為等は単独可'] },
        { head: '成年被後見人', items: ['判断能力を欠く常況', '日用品の購入等以外は取消し可', '成年後見人が代理'] },
        { head: '被保佐人', items: ['判断能力が著しく不十分', '重要な行為(13条列挙)は保佐人の同意必要', '同意なければ取消し可'] },
      ]}
      note="⚠ 被補助人は原則単独で可、家裁が定めた特定の行為のみ補助人の同意が必要"
    />
  )),
  // ===== 意思表示の瑕疵 =====
  ...entry(['tk-kenri-003', 'tk-kenri-004', 'tk-kenri-005', 'tk-kenri-019', 'tk-kenri-027', 'tk-kenri-033', 'tk-kenri-050', 'tk-kenri-082', 'tk-kenri-406', 'tk-kenri-407', 'tk-kenri-408', 'tk-kenri-409', 'tk-kenri-410', 'tk-kenri-642', 'tk-kenri-651', 'tk-kenri-652', 'tk-kenri-653', 'tk-kenri-654', 'tk-kenri-655', 'tk-kenri-656', 'tk-kenri-685', 'tk-kenri-686', 'tk-kenri-688', 'tk-kenri-691', 'tk-kenri-692', 'tk-kenri-697', 'tk-kenri-657', 'tk-kenri-658'], () => (
    <SpecTable
      title="意思表示の瑕疵と効力・第三者保護"
      head={['類型', '効力・第三者']}
      rows={[
        { k: '心裡留保', v: '原則有効。相手方が悪意/有過失なら無効(善意無過失の第三者には対抗不可)' },
        { k: '通謀虚偽表示', v: '当事者間は無効。善意の第三者には対抗できない(94条2項)' },
        { k: '錯誤', v: '重要な錯誤で取消し可(表意者保護)。善意無過失の第三者には対抗不可' },
        { k: '詐欺', v: '取消し可。善意無過失の第三者には対抗不可' },
        { k: '強迫', v: '取消し可。第三者が悪意でも対抗できる(強迫された者の保護が厚い)' },
      ]}
      note="⚠ 強迫による取消しだけは第三者の善意・悪意を問わず対抗できる点が最頻出"
    />
  )),
  // ===== 代理(表見代理の3類型) =====
  ...entry(['tk-kenri-008', 'tk-kenri-203', 'tk-kenri-234', 'tk-kenri-235', 'tk-kenri-675', 'tk-kenri-676', 'tk-kenri-668', 'tk-kenri-669', 'tk-kenri-670'], () => (
    <ThreeWayCompare
      title="表見代理の3類型(民法109・110・112条)"
      panels={[
        { head: '109条', items: ['代理権授与の表示', '実際には代理権なし', '相手方が善意無過失なら成立'] },
        { head: '110条', items: ['代理権の踰越(権限外)', '基本代理権は存在', '正当な理由があれば成立'] },
        { head: '112条', items: ['代理権消滅後', 'かつて代理権あり', '相手方が善意無過失なら成立'] },
      ]}
      note="⚠ いずれも相手方の善意無過失が共通要件"
    />
  )),
  // ===== 無権代理・追認 =====
  ...entry(['tk-kenri-007', 'tk-kenri-028', 'tk-kenri-204', 'tk-kenri-205', 'tk-kenri-371', 'tk-kenri-373', 'tk-kenri-374', 'tk-kenri-375', 'tk-kenri-624', 'tk-kenri-667', 'tk-kenri-671', 'tk-kenri-672', 'tk-kenri-673', 'tk-kenri-674', 'tk-kenri-677', 'tk-kenri-679', 'tk-kenri-680', 'tk-kenri-682', 'tk-kenri-684', 'tk-kenri-690', 'tk-kenri-693', 'tk-kenri-695', 'tk-kenri-698', 'tk-kenri-700', 'tk-kenri-629'], () => (
    <FlowSteps
      title="無権代理の法律関係"
      steps={[
        { label: '無権代理行為', sub: '代理権なしで契約' },
        { label: '本人の追認/拒絶', sub: '追認で有効に確定' },
        { label: '相手方の催告権', sub: '確答なければ拒絶とみなす' },
        { label: '無権代理人の責任', sub: '履行or損害賠償' },
      ]}
      note="⚠ 無権代理人が本人を単独相続→当然に有効。本人が無権代理人を相続→当然には有効にならない"
    />
  )),
  // ===== 時効 =====
  ...entry(['tk-kenri-009', 'tk-kenri-010', 'tk-kenri-011', 'tk-kenri-030', 'tk-kenri-031', 'tk-kenri-042', 'tk-kenri-099', 'tk-kenri-211', 'tk-kenri-212', 'tk-kenri-213', 'tk-kenri-214', 'tk-kenri-215', 'tk-kenri-236', 'tk-kenri-237', 'tk-kenri-238', 'tk-kenri-701', 'tk-kenri-702', 'tk-kenri-703', 'tk-kenri-704', 'tk-kenri-705', 'tk-kenri-706', 'tk-kenri-732', 'tk-kenri-733', 'tk-kenri-740', 'tk-kenri-745', 'tk-kenri-748', 'tk-kenri-643', 'tk-kenri-380', 'tk-kenri-381', 'tk-kenri-382', 'tk-kenri-416', 'tk-kenri-417', 'tk-kenri-549'], () => (
    <SpecTable
      title="消滅時効期間の原則と取得時効の要件"
      head={['内容', 'ポイント']}
      rows={[
        { k: '債権の消滅時効', v: '権利行使できると知った時から5年、行使できる時から10年のいずれか早い方' },
        { k: '不法行為の時効', v: '損害・加害者を知った時から3年(人の生命身体は5年)、不法行為時から20年' },
        { k: '取得時効(所有権)', v: '所有の意思・平穏・公然の占有が、善意無過失なら10年、悪意/有過失なら20年' },
        { k: '完成猶予', v: '裁判上の請求・催告等。時効の進行を一時止める' },
        { k: '更新', v: '承認・確定判決等。それまでの期間がリセットされ再進行' },
      ]}
      note="⚠ 完成猶予(止める)と更新(リセット)の違いが頻出"
    />
  )),
  // ===== 物権変動・対抗要件(民法177条第三者) =====
  ...entry(['tk-kenri-013', 'tk-kenri-022', 'tk-kenri-025', 'tk-kenri-026', 'tk-kenri-100', 'tk-kenri-103', 'tk-kenri-106', 'tk-kenri-112', 'tk-kenri-116', 'tk-kenri-118', 'tk-kenri-119', 'tk-kenri-123', 'tk-kenri-460', 'tk-kenri-461', 'tk-kenri-463', 'tk-kenri-707', 'tk-kenri-708', 'tk-kenri-709', 'tk-kenri-710', 'tk-kenri-712', 'tk-kenri-724', 'tk-kenri-726', 'tk-kenri-737', 'tk-kenri-744', 'tk-kenri-462', 'tk-kenri-332', 'tk-kenri-333'], () => (
    <TimelineRace
      title="二重譲渡と対抗要件(民法177条)"
      events={[
        { label: 'A→B 売却', sub: '登記なし', color: '#1E5FBE' },
        { label: 'A→C 売却(二重)', sub: '背信的悪意者は除外', color: '#D32F2F' },
        { label: '先に登記した方が勝つ', sub: '単純悪意者でもOK', color: '#2E7D32' },
      ]}
      note="⚠ 背信的悪意者は「177条の第三者」から除外され、登記なしでも対抗できる"
    />
  )),
  // ===== 相続と登記 =====
  ...entry(['tk-kenri-114', 'tk-kenri-329', 'tk-kenri-330', 'tk-kenri-464', 'tk-kenri-617', 'tk-kenri-625', 'tk-kenri-711', 'tk-kenri-736'], () => (
    <SpecTable
      title="相続と登記・第三者対抗"
      head={['場面', '登記の要否']}
      rows={[
        { k: '法定相続分どおりの取得', v: '登記なしで第三者に対抗できる' },
        { k: '遺産分割による取得(法定相続分を超える部分)', v: '登記がなければ第三者に対抗できない' },
        { k: '相続放棄', v: '登記なしでも誰に対しても対抗できる' },
        { k: '特定財産承継遺言(相続させる旨の遺言)', v: '法定相続分を超える部分は登記なしでは対抗不可' },
      ]}
      note="⚠ 相続放棄は絶対的、遺産分割・特定財産承継遺言は超過分のみ登記が必要"
    />
  )),
  // ===== 抵当権の性質・効力 =====
  ...entry(['tk-kenri-014', 'tk-kenri-015', 'tk-kenri-016', 'tk-kenri-017', 'tk-kenri-029', 'tk-kenri-047', 'tk-kenri-049', 'tk-kenri-088', 'tk-kenri-245', 'tk-kenri-246', 'tk-kenri-247', 'tk-kenri-248', 'tk-kenri-249', 'tk-kenri-268', 'tk-kenri-337', 'tk-kenri-476', 'tk-kenri-477', 'tk-kenri-478', 'tk-kenri-480', 'tk-kenri-481', 'tk-kenri-482', 'tk-kenri-483', 'tk-kenri-491', 'tk-kenri-492', 'tk-kenri-751', 'tk-kenri-752', 'tk-kenri-753', 'tk-kenri-754', 'tk-kenri-755', 'tk-kenri-757', 'tk-kenri-758', 'tk-kenri-759', 'tk-kenri-790', 'tk-kenri-018', 'tk-kenri-032', 'tk-kenri-631', 'tk-kenri-647', 'tk-kenri-781', 'tk-kenri-782', 'tk-kenri-792'], () => (
    <SpecTable
      title="抵当権の性質"
      head={['性質', '内容']}
      rows={[
        { k: '付従性', v: '被担保債権が成立しなければ抵当権も成立しない(例外: 根抵当権)' },
        { k: '随伴性', v: '被担保債権が譲渡されれば抵当権もそれに伴って移転する' },
        { k: '不可分性', v: '債権の全部の弁済を受けるまで目的物全部に効力が及ぶ' },
        { k: '物上代位性', v: '目的物の売却代金・賃料・保険金等にも効力が及ぶ(差押えが必要)' },
        { k: '非占有担保', v: '設定者は目的物の使用収益を継続できる' },
      ]}
      note="⚠ 物上代位は「払渡し・引渡しの前に差し押さえる」ことが要件"
    />
  )),
  // ===== 法定地上権 =====
  ...entry(['tk-kenri-121', 'tk-kenri-479', 'tk-kenri-756', 'tk-kenri-799'], () => (
    <SpecTable
      title="法定地上権の成立要件(民法388条)"
      head={['要件', '内容']}
      rows={[
        { k: '抵当権設定時に建物が存在', v: '更地に抵当権設定後に建てた建物には原則成立しない' },
        { k: '土地と建物が同一所有者', v: '抵当権設定当時、土地・建物の所有者が同一であること' },
        { k: '土地又は建物の一方に抵当権', v: '双方に抵当権でも可。実行の結果、所有者が別になること' },
        { k: '競売により所有者が別々に', v: 'この時に地上権が法律上当然に発生する' },
      ]}
      note="⚠ 「抵当権設定時」の状態で判断するのが最大のポイント"
    />
  )),
  // ===== 根抵当権 =====
  ...entry(['tk-kenri-156', 'tk-kenri-157', 'tk-kenri-158', 'tk-kenri-356', 'tk-kenri-357', 'tk-kenri-358', 'tk-kenri-370', 'tk-kenri-484', 'tk-kenri-485', 'tk-kenri-760', 'tk-kenri-761'], () => (
    <ComparePanel
      title="抵当権と根抵当権の違い"
      left={{ head: '(普通)抵当権', items: ['特定の1つの債権を担保', '付従性あり(債権消滅で消滅)', '被担保債権は譲渡で随伴'] }}
      right={{ head: '根抵当権', items: ['不特定の債権を極度額まで担保', '元本確定まで付従性が緩和', '元本確定前は随伴しない'] }}
      note="⚠ 根抵当権は「極度額」と「元本確定」がキーワード"
    />
  )),
  // ===== 保証・連帯保証・連帯債務 =====
  ...entry(['tk-kenri-064', 'tk-kenri-065', 'tk-kenri-159', 'tk-kenri-160', 'tk-kenri-161', 'tk-kenri-162', 'tk-kenri-163', 'tk-kenri-164', 'tk-kenri-165', 'tk-kenri-166', 'tk-kenri-259', 'tk-kenri-260', 'tk-kenri-261', 'tk-kenri-262', 'tk-kenri-263', 'tk-kenri-296', 'tk-kenri-297', 'tk-kenri-298', 'tk-kenri-299', 'tk-kenri-359', 'tk-kenri-360', 'tk-kenri-361', 'tk-kenri-362', 'tk-kenri-363', 'tk-kenri-364', 'tk-kenri-365', 'tk-kenri-501', 'tk-kenri-502', 'tk-kenri-503', 'tk-kenri-504', 'tk-kenri-505', 'tk-kenri-506', 'tk-kenri-507', 'tk-kenri-508', 'tk-kenri-509', 'tk-kenri-510', 'tk-kenri-511', 'tk-kenri-512', 'tk-kenri-513', 'tk-kenri-632', 'tk-kenri-767', 'tk-kenri-768', 'tk-kenri-769', 'tk-kenri-770', 'tk-kenri-788', 'tk-kenri-795', 'tk-kenri-796', 'tk-kenri-800', 'tk-kenri-097', 'tk-kenri-369'], () => (
    <ComparePanel
      title="(単純)保証と連帯保証の違い"
      left={{ head: '(単純)保証', items: ['催告の抗弁権あり', '検索の抗弁権あり', '分別の利益あり(共同保証)'] }}
      right={{ head: '連帯保証', items: ['催告の抗弁権なし', '検索の抗弁権なし', '分別の利益なし(全額請求される)'] }}
      note="⚠ 連帯保証人は主たる債務者とほぼ同じ立場に立つ(抗弁権がない)"
    />
  )),
  // ===== 賃貸借・使用貸借 =====
  ...entry(['tk-kenri-519', 'tk-kenri-520', 'tk-kenri-521', 'tk-kenri-522', 'tk-kenri-523', 'tk-kenri-524', 'tk-kenri-525', 'tk-kenri-526', 'tk-kenri-527', 'tk-kenri-528', 'tk-kenri-529', 'tk-kenri-530', 'tk-kenri-593', 'tk-kenri-637', 'tk-kenri-646', 'tk-kenri-046'], () => (
    <ComparePanel
      title="賃貸借と使用貸借の違い"
      left={{ head: '賃貸借', items: ['賃料の支払いあり', '諾成・有償・双務契約', '対抗要件制度あり(借地借家法)'] }}
      right={{ head: '使用貸借', items: ['無償(対価なし)', '借主の死亡で原則終了', '第三者対抗力が弱い'] }}
      note="⚠ 使用貸借は当事者の個人的な信頼関係に基づく無償契約"
    />
  )),
  // ===== 借地借家法(普通vs定期) =====
  ...entry(['tk-kenri-034', 'tk-kenri-035', 'tk-kenri-036', 'tk-kenri-044', 'tk-kenri-069', 'tk-kenri-070', 'tk-kenri-071', 'tk-kenri-072', 'tk-kenri-073', 'tk-kenri-093', 'tk-kenri-250', 'tk-kenri-251', 'tk-kenri-252', 'tk-kenri-253', 'tk-kenri-254', 'tk-kenri-255', 'tk-kenri-256', 'tk-kenri-257', 'tk-kenri-258', 'tk-kenri-306', 'tk-kenri-307', 'tk-kenri-328', 'tk-kenri-348', 'tk-kenri-558', 'tk-kenri-559', 'tk-kenri-560', 'tk-kenri-561', 'tk-kenri-562', 'tk-kenri-563', 'tk-kenri-564', 'tk-kenri-565', 'tk-kenri-566', 'tk-kenri-567', 'tk-kenri-568', 'tk-kenri-569', 'tk-kenri-570', 'tk-kenri-571', 'tk-kenri-572', 'tk-kenri-573', 'tk-kenri-574', 'tk-kenri-575', 'tk-kenri-598', 'tk-kenri-623', 'tk-kenri-636', 'tk-kenri-021'], () => (
    <ThreeWayCompare
      title="普通借地権・定期借地権・普通借家/定期借家"
      panels={[
        { head: '普通借地権', items: ['存続期間30年以上', '更新あり(正当事由必要)', '建物買取請求権あり'] },
        { head: '定期借地権等', items: ['更新なし(確定的に終了)', '事業用は公正証書が必要', '一般定期借地は書面でよい'] },
        { head: '定期建物賃貸借', items: ['更新なし、書面(電磁的記録可)', '事前説明が必要', '正当事由は不要'] },
      ]}
      note="⚠ 定期借地・定期借家は「更新がない」という共通点を軸に理解する"
    />
  )),
  // ===== 区分所有法(決議要件) =====
  ...entry(['tk-kenri-037', 'tk-kenri-038', 'tk-kenri-039', 'tk-kenri-048', 'tk-kenri-074', 'tk-kenri-075', 'tk-kenri-076', 'tk-kenri-091', 'tk-kenri-098', 'tk-kenri-124', 'tk-kenri-308', 'tk-kenri-309', 'tk-kenri-310', 'tk-kenri-576', 'tk-kenri-577', 'tk-kenri-578', 'tk-kenri-579', 'tk-kenri-580', 'tk-kenri-581', 'tk-kenri-582', 'tk-kenri-583', 'tk-kenri-584', 'tk-kenri-595', 'tk-kenri-599', 'tk-kenri-648'], () => (
    <SpecTable
      title="区分所有法:決議要件の一覧"
      head={['決議事項', '必要な賛成数']}
      rows={[
        { k: '規約の設定・変更・廃止', v: '区分所有者・議決権の各4分の3以上' },
        { k: '管理者の選任・解任', v: '規約に別段の定めがなければ集会の普通決議(過半数)' },
        { k: '共用部分の変更(軽微除く)', v: '区分所有者・議決権の各4分の3以上(規約で過半数まで軽減可)' },
        { k: '建替え決議', v: '区分所有者・議決権の各5分の4以上' },
        { k: '大規模滅失(1/2超)の復旧', v: '区分所有者・議決権の各4分の3以上' },
      ]}
      note="⚠ 建替えは5分の4、規約変更・共用部分の変更は4分の3が基本"
    />
  )),
  // ===== 不動産登記法 =====
  ...entry(['tk-kenri-023', 'tk-kenri-024', 'tk-kenri-040', 'tk-kenri-077', 'tk-kenri-078', 'tk-kenri-079', 'tk-kenri-080', 'tk-kenri-092', 'tk-kenri-110', 'tk-kenri-115', 'tk-kenri-117', 'tk-kenri-122', 'tk-kenri-264', 'tk-kenri-265', 'tk-kenri-266', 'tk-kenri-267', 'tk-kenri-311', 'tk-kenri-312', 'tk-kenri-313', 'tk-kenri-338', 'tk-kenri-339', 'tk-kenri-340', 'tk-kenri-341', 'tk-kenri-342', 'tk-kenri-343', 'tk-kenri-344', 'tk-kenri-345', 'tk-kenri-350', 'tk-kenri-585', 'tk-kenri-586', 'tk-kenri-587', 'tk-kenri-588', 'tk-kenri-589', 'tk-kenri-590', 'tk-kenri-591', 'tk-kenri-596', 'tk-kenri-600', 'tk-kenri-713', 'tk-kenri-714', 'tk-kenri-715', 'tk-kenri-716', 'tk-kenri-729', 'tk-kenri-750', 'tk-kenri-108', 'tk-kenri-334'], () => (
    <FlowSteps
      title="仮登記から本登記への流れ"
      steps={[
        { label: '仮登記', sub: '順位を保全' },
        { label: '利害関係人の承諾', sub: '本登記に必要' },
        { label: '本登記', sub: '仮登記の順位で効力発生' },
      ]}
      note="⚠ 仮登記自体には対抗力がない(順位保全効のみ)"
    />
  )),
  // ===== 法定相続分 =====
  ...entry(['tk-kenri-051', 'tk-kenri-601'], () => (
    <InheritanceTree pattern="spouse-children" title="法定相続分:配偶者と子" />
  )),
  ...entry(['tk-kenri-621'], () => (
    <InheritanceTree pattern="spouse-siblings" title="法定相続分:配偶者と兄弟姉妹" />
  )),
  ...entry(['tk-kenri-638'], () => (
    <InheritanceTree pattern="spouse-children" title="法定相続分:配偶者と子(代襲相続あり)" />
  )),
  // ===== 相続全般(遺言・遺留分・配偶者居住権) =====
  ...entry(['tk-kenri-052', 'tk-kenri-053', 'tk-kenri-054', 'tk-kenri-055', 'tk-kenri-084', 'tk-kenri-085', 'tk-kenri-086', 'tk-kenri-276', 'tk-kenri-277', 'tk-kenri-278', 'tk-kenri-279', 'tk-kenri-280', 'tk-kenri-281', 'tk-kenri-282', 'tk-kenri-283', 'tk-kenri-602', 'tk-kenri-603', 'tk-kenri-604', 'tk-kenri-605', 'tk-kenri-606', 'tk-kenri-607', 'tk-kenri-608', 'tk-kenri-609', 'tk-kenri-610', 'tk-kenri-611', 'tk-kenri-612', 'tk-kenri-613', 'tk-kenri-614', 'tk-kenri-615', 'tk-kenri-616', 'tk-kenri-622', 'tk-kenri-639'], () => (
    <SpecTable
      title="相続制度の要点"
      head={['制度', '内容']}
      rows={[
        { k: '遺留分', v: '兄弟姉妹以外の法定相続人に保障される最低限の取り分' },
        { k: '遺留分侵害額請求権', v: '金銭での支払いを請求する権利(現物返還ではない)' },
        { k: '相続放棄', v: '家裁への申述が必要。初めから相続人でなかったことになる' },
        { k: '配偶者居住権', v: '配偶者が終身(又は定めた期間)無償で住み続けられる権利' },
        { k: '配偶者短期居住権', v: '遺産分割確定等まで最低6か月、無償で使用できる権利' },
      ]}
      note="⚠ 遺留分侵害額請求は金銭請求権である点が頻出のひっかけ"
    />
  )),
  // ===== 共有 =====
  ...entry(['tk-kenri-056', 'tk-kenri-057', 'tk-kenri-239', 'tk-kenri-240', 'tk-kenri-465', 'tk-kenri-466', 'tk-kenri-467', 'tk-kenri-468', 'tk-kenri-469', 'tk-kenri-717', 'tk-kenri-718', 'tk-kenri-719', 'tk-kenri-720', 'tk-kenri-739', 'tk-kenri-749', 'tk-kenri-640'], () => (
    <SpecTable
      title="共有物に関する行為と必要な同意"
      head={['行為の種類', '必要な同意']}
      rows={[
        { k: '保存行為(修繕等)', v: '各共有者が単独でできる' },
        { k: '管理行為(短期賃貸借等)', v: '持分の価格の過半数で決定' },
        { k: '変更行為(処分・大規模変更)', v: '共有者全員の同意が必要' },
        { k: '共有物分割', v: '協議が調わなければ裁判所に請求できる' },
      ]}
      note="⚠ 保存＝単独、管理＝過半数、変更・処分＝全員一致"
    />
  )),
  // ===== 制限物権の比較 =====
  ...entry(['tk-kenri-058', 'tk-kenri-059', 'tk-kenri-060', 'tk-kenri-061', 'tk-kenri-062', 'tk-kenri-087', 'tk-kenri-167', 'tk-kenri-168', 'tk-kenri-169', 'tk-kenri-170', 'tk-kenri-284', 'tk-kenri-285', 'tk-kenri-286', 'tk-kenri-287', 'tk-kenri-288', 'tk-kenri-289', 'tk-kenri-290', 'tk-kenri-291', 'tk-kenri-292', 'tk-kenri-474', 'tk-kenri-486', 'tk-kenri-487', 'tk-kenri-488', 'tk-kenri-489', 'tk-kenri-490', 'tk-kenri-494', 'tk-kenri-730', 'tk-kenri-731', 'tk-kenri-762', 'tk-kenri-763', 'tk-kenri-764', 'tk-kenri-794', 'tk-kenri-798'], () => (
    <ThreeWayCompare
      title="担保物権の比較(留置権・先取特権・質権)"
      panels={[
        { head: '留置権', items: ['法定担保物権', '優先弁済権なし', '目的物を留置するだけ'] },
        { head: '先取特権', items: ['法定担保物権', '優先弁済権あり', '登記なしでも成立する種類あり'] },
        { head: '質権', items: ['約定担保物権', '優先弁済権あり', '占有の継続が対抗要件'] },
      ]}
      note="⚠ 留置権だけは優先弁済権がない(とにかく返さない権利)"
    />
  )),
  // ===== 不法行為各論 =====
  ...entry(['tk-kenri-067', 'tk-kenri-068', 'tk-kenri-221', 'tk-kenri-222', 'tk-kenri-223', 'tk-kenri-302', 'tk-kenri-303', 'tk-kenri-304', 'tk-kenri-305', 'tk-kenri-389', 'tk-kenri-390', 'tk-kenri-391', 'tk-kenri-392', 'tk-kenri-393', 'tk-kenri-552', 'tk-kenri-553', 'tk-kenri-554', 'tk-kenri-555', 'tk-kenri-556', 'tk-kenri-557', 'tk-kenri-592', 'tk-kenri-594', 'tk-kenri-597', 'tk-kenri-818', 'tk-kenri-819', 'tk-kenri-820', 'tk-kenri-821', 'tk-kenri-822'], () => (
    <ComparePanel
      title="使用者責任と工作物責任"
      left={{ head: '使用者責任(715条)', items: ['被用者が事業の執行で加害', '使用者は選任監督に無過失なら免責', '使用者は被用者へ求償できる'] }}
      right={{ head: '工作物責任(717条)', items: ['占有者がまず責任(無過失なら所有者)', '所有者の責任は無過失責任', '占有者→所有者の順に責任追及'] }}
      note="⚠ 工作物責任は所有者だけ無過失責任(免責されない)"
    />
  )),
  // ===== 相隣関係 =====
  ...entry(['tk-kenri-241', 'tk-kenri-470', 'tk-kenri-471', 'tk-kenri-472', 'tk-kenri-473', 'tk-kenri-500', 'tk-kenri-721', 'tk-kenri-722', 'tk-kenri-723', 'tk-kenri-742'], () => (
    <SpecTable
      title="相隣関係の要点"
      head={['場面', '扱い']}
      rows={[
        { k: '隣地の竹木の枝', v: '催告しても切除しない場合等は自ら切除できる' },
        { k: '隣地の竹木の根', v: '催告不要で自ら切り取ることができる' },
        { k: '隣地使用権', v: '境界調査・越境した枝の切除等のため必要な範囲で使用できる' },
        { k: '囲繞地通行権', v: '公道に至らない土地の所有者に認められる、償金が原則必要' },
      ]}
      note="⚠ 枝は原則切除してもらう、根は自分で切ってよい、という違いに注意"
    />
  )),
  // ===== 契約各論(委任・請負) =====
  ...entry(['tk-kenri-322', 'tk-kenri-323', 'tk-kenri-324', 'tk-kenri-325', 'tk-kenri-532', 'tk-kenri-533', 'tk-kenri-534', 'tk-kenri-535', 'tk-kenri-536', 'tk-kenri-537', 'tk-kenri-542', 'tk-kenri-645', 'tk-kenri-814', 'tk-kenri-815', 'tk-kenri-816', 'tk-kenri-817'], () => (
    <ComparePanel
      title="請負契約と委任契約の違い"
      left={{ head: '請負', items: ['仕事の完成を目的', '報酬は完成後の後払いが原則', '契約不適合責任あり'] }}
      right={{ head: '委任', items: ['事務処理行為を目的(完成不要)', '原則無報酬(特約で有償)', '各当事者いつでも解除可'] }}
      note="⚠ 請負は「結果」、委任は「行為」に着目する契約"
    />
  )),
  // ===== 債務不履行・解除・危険負担 =====
  ...entry(['tk-kenri-216', 'tk-kenri-217', 'tk-kenri-218', 'tk-kenri-219', 'tk-kenri-273', 'tk-kenri-274', 'tk-kenri-384', 'tk-kenri-385', 'tk-kenri-386', 'tk-kenri-387', 'tk-kenri-388', 'tk-kenri-418', 'tk-kenri-419', 'tk-kenri-420', 'tk-kenri-421', 'tk-kenri-422', 'tk-kenri-423', 'tk-kenri-424', 'tk-kenri-437', 'tk-kenri-438', 'tk-kenri-544', 'tk-kenri-545', 'tk-kenri-546', 'tk-kenri-547', 'tk-kenri-801', 'tk-kenri-802', 'tk-kenri-803', 'tk-kenri-804', 'tk-kenri-805', 'tk-kenri-806', 'tk-kenri-811'], () => (
    <FlowSteps
      title="契約解除の基本的な流れ(催告解除)"
      steps={[
        { label: '債務不履行', sub: '履行遅滞等' },
        { label: '相当期間を定め催告', sub: '履行を促す' },
        { label: '期間内に履行なし', sub: '軽微な不履行は除く' },
        { label: '解除の意思表示', sub: '原状回復義務発生' },
      ]}
      note="⚠ 定期行為や履行不能等、催告なしで直ちに解除できる場合もある"
    />
  )),
  // ===== 債権総論(譲渡・弁済・相殺等) =====
  ...entry(['tk-kenri-063', 'tk-kenri-089', 'tk-kenri-090', 'tk-kenri-269', 'tk-kenri-270', 'tk-kenri-271', 'tk-kenri-272', 'tk-kenri-293', 'tk-kenri-294', 'tk-kenri-295', 'tk-kenri-317', 'tk-kenri-318', 'tk-kenri-319', 'tk-kenri-320', 'tk-kenri-321', 'tk-kenri-447', 'tk-kenri-448', 'tk-kenri-449', 'tk-kenri-450', 'tk-kenri-514', 'tk-kenri-515', 'tk-kenri-516', 'tk-kenri-517', 'tk-kenri-518', 'tk-kenri-633', 'tk-kenri-771', 'tk-kenri-772', 'tk-kenri-773', 'tk-kenri-774', 'tk-kenri-775', 'tk-kenri-776', 'tk-kenri-777', 'tk-kenri-778', 'tk-kenri-779', 'tk-kenri-780', 'tk-kenri-789', 'tk-kenri-791', 'tk-kenri-793', 'tk-kenri-785', 'tk-kenri-786'], () => (
    <SpecTable
      title="債権の消滅・移転の各種制度"
      head={['制度', '内容']}
      rows={[
        { k: '債権譲渡', v: '原則自由。債務者対抗要件は通知又は承諾' },
        { k: '弁済', v: '債務の本旨に従った給付で債権消滅' },
        { k: '相殺', v: '互いに同種の債権を対当額で消滅させる意思表示' },
        { k: '更改', v: '給付内容等を変更し旧債務を消滅、新債務を成立させる' },
        { k: '混同', v: '債権者と債務者が同一人に帰属すると原則消滅' },
      ]}
      note="⚠ 債権譲渡の対抗要件(債務者対抗要件/第三者対抗要件)の区別に注意"
    />
  )),
  // ===== 占有権 =====
  ...entry(['tk-kenri-096', 'tk-kenri-101', 'tk-kenri-102', 'tk-kenri-104', 'tk-kenri-109', 'tk-kenri-113', 'tk-kenri-120', 'tk-kenri-125', 'tk-kenri-314', 'tk-kenri-315', 'tk-kenri-316', 'tk-kenri-383', 'tk-kenri-475', 'tk-kenri-499', 'tk-kenri-728', 'tk-kenri-747', 'tk-kenri-242', 'tk-kenri-243'], () => (
    <SpecTable
      title="占有権の効力"
      head={['制度', '内容']}
      rows={[
        { k: '占有の推定力', v: '占有者は所有の意思をもって善意・平穏・公然に占有するものと推定' },
        { k: '占有訴権', v: '占有回収の訴え・占有保持の訴え・占有保全の訴え' },
        { k: '即時取得', v: '動産を平穏・公然・善意・無過失で占有開始すれば所有権取得' },
        { k: '占有の承継', v: '前の占有者の占有を併せて主張できる(その場合は瑕疵も承継)' },
      ]}
      note="⚠ 占有を併せて主張する場合、前主の占有の瑕疵(悪意等)も引き継ぐ"
    />
  )),
  // ===== 売買契約不適合責任・手付 =====
  ...entry(['tk-kenri-045', 'tk-kenri-083', 'tk-kenri-220', 'tk-kenri-451', 'tk-kenri-452', 'tk-kenri-453', 'tk-kenri-454', 'tk-kenri-455', 'tk-kenri-456', 'tk-kenri-457', 'tk-kenri-458', 'tk-kenri-459', 'tk-kenri-541', 'tk-kenri-543', 'tk-kenri-634', 'tk-kenri-644', 'tk-kenri-807', 'tk-kenri-808', 'tk-kenri-809', 'tk-kenri-810', 'tk-kenri-812'], () => (
    <SpecTable
      title="手付と契約不適合責任"
      head={['制度', '内容']}
      rows={[
        { k: '手付解除', v: '相手方が履行に着手するまで、買主は放棄・売主は倍返しで解除可' },
        { k: '追完請求権', v: '修補・代替物の引渡し・不足分の引渡しを請求できる' },
        { k: '代金減額請求権', v: '相当期間を定めた催告後、履行の追完がなければ請求できる' },
        { k: '期間制限', v: '種類・品質の不適合は、知った時から1年以内に通知が必要' },
      ]}
      note="⚠ 数量不足・権利の一部制限は上記1年の期間制限の対象外(566条の射程外)"
    />
  )),
};
