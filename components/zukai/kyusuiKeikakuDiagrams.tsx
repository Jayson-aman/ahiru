import React from 'react';
import { View } from 'react-native';
import { Steps } from './ZukaiSvg';
import { ComparePanel, ThreeWayCompare, SpecTable, FlowSteps } from './GasSvg';
import { WaterSupplySystemDiagram } from './KenchikuKyuhaisuiSvg';
import {
  C,
  TankRatioDiagram,
  HeadCompareDiagram,
  PumpLiftDiagram,
  PipeFrictionDiagram,
  EquivalentLengthDiagram,
  VelocityAreaDiagram,
  SimultaneousFixtureGrid,
} from './KyusuiKeikakuSvg';

/**
 * 給水装置工事主任技術者「給水装置計画論」(subject: 'keikaku') の
 * 問題ID → SVG図解レジストリ。
 * diagramRegistry.tsx 側でこのオブジェクトを REGISTRY にマージして使う。
 * （このファイル自身は diagramRegistry.tsx を変更しない）
 */

export const kyusuiKeikakuDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 給水方式の選定（001〜004, 051, 081〜086） =====
  'ky-keikaku-001': () => (
    <ThreeWayCompare
      title="給水方式の決定要因"
      panels={[
        { head: '直結直圧式', items: ['配水管の水圧のみ', '低層・水圧十分向け', '設備費が最小'], color: C.blue },
        { head: '直結増圧式', items: ['増圧ポンプで加圧', '中高層向け', '逆流防止が必須'], color: C.orange },
        { head: '受水槽式', items: ['受水槽に貯留', '一時多量・断水対応', '維持管理が必要'], color: C.purple },
      ]}
      note="⚠ 水頭・使用水量・用途・事業者の供給規程の4点で選ぶ（階数や施主の希望だけでは決まらない）"
    />
  ),
  'ky-keikaku-002': () => (
    <View>
      <WaterSupplySystemDiagram method="directPressure" title="直結直圧式の系統" />
      <ComparePanel
        title="直結直圧式の長所・短所"
        left={{ head: '長所', items: ['水質汚染のおそれが小さい', '設備費が少ない', '維持管理費が少ない'] }}
        right={{ head: '短所', items: ['配水管の水圧不足で給水不能', '水圧変動の影響を直接受ける'] }}
        note="⚠ 受水槽がないため中間貯留による水質劣化がない"
      />
    </View>
  ),
  'ky-keikaku-003': () => (
    <View>
      <WaterSupplySystemDiagram method="koichi" title="受水槽式（高置水槽方式）の系統" />
      <SpecTable
        title="受水槽式を選ぶ条件"
        head={['条件', '内容']}
        rows={[
          { k: '一時多量使用', v: '配水管への影響を回避' },
          { k: '断水時の確保', v: '病院等の重要施設' },
          { k: '逆流汚染防止', v: '薬品を扱う工場等' },
          { k: '水量・水圧の安定', v: '常に一定が必要な用途' },
        ]}
        note="⚠ 受水槽で配水管と縁を切ることが本質。水圧が高い地区限定ではない"
      />
    </View>
  ),
  'ky-keikaku-004': () => (
    <View>
      <WaterSupplySystemDiagram method="directBoost" title="直結増圧式の系統" />
      <FlowSteps
        title="直結増圧式の構成"
        steps={[
          { label: '配水管', sub: '水圧源' },
          { label: '分岐', sub: '給水管分岐' },
          { label: '逆流防止装置', sub: '必須' },
          { label: '増圧ポンプ', sub: '圧力を追加' },
          { label: '給水用具', sub: '中高層へ給水' },
        ]}
        note="⚠ 吸込側の圧力低下を検知して自動停止させる制御が必須"
      />
    </View>
  ),
  'ky-keikaku-051': () => (
    <SpecTable
      title="直結給水方式の適用の目安"
      head={['方式', '圧力源／適用の目安']}
      rows={[
        { k: '直結直圧式', v: '配水管の水圧／低層・水圧余裕あり' },
        { k: '直結増圧式', v: '直結加圧形ポンプユニット／中高層・事業者条件に適合' },
        { k: '受水槽式', v: '受水槽＋揚水ポンプ／断水時の確保・一時多量使用' },
      ]}
      note="⚠ 採用の可否は最終的に水道事業者との協議で決まる"
    />
  ),
  'ky-keikaku-081': () => (
    <ComparePanel
      title="直結直圧式の適否"
      left={{ head: '適する条件', items: ['建物が低層', '配水管の水圧に余裕', '一般住宅・小規模店舗'] }}
      right={{ head: '適さない条件', items: ['建物が中高層', '配水管の水圧が不足', '断水時も給水が必要な施設'] }}
      note="⚠ 直結直圧式は断水時には直ちに給水が止まる"
    />
  ),
  'ky-keikaku-082': () => (
    <SpecTable
      title="受水槽式が適する施設"
      head={['施設', '採用理由']}
      rows={[
        { k: '病院・災害時給水拠点', v: '断水時も給水を確保' },
        { k: '工場・大規模施設', v: '一時多量使用の影響を回避' },
        { k: '薬品を扱う施設', v: '配水管への逆流汚染を防止' },
      ]}
      note="⚠ 受水槽式でも清掃・点検による水質管理は必要"
    />
  ),
  'ky-keikaku-083': () => (
    <ComparePanel
      title="直結増圧式と受水槽式の経済性"
      left={{ head: '直結増圧式', items: ['受水槽・高置水槽が不要', '増圧設備の保守点検費が必要', '事業者の適用条件による制約'] }}
      right={{ head: '受水槽式', items: ['受水槽・高置水槽の設置スペースが必要', '槽の清掃・水質検査費が必要', '設置スペースの確保が制約'] }}
      note="⚠ いずれの方式にも維持管理費が生じる"
    />
  ),
  'ky-keikaku-084': () => (
    <ComparePanel
      title="計画使用水量と計画1日使用水量の使い分け"
      left={{ head: '計画使用水量', items: ['瞬時流量（L／min）', '給水管の口径決定に使用', '同時使用の実態を反映'] }}
      right={{ head: '計画1日使用水量', items: ['1日の総量（立方メートル／日）', '受水槽・高置水槽の容量に使用'] }}
      note="⚠ 両者を混同すると口径や容量が大きく外れる"
    />
  ),
  'ky-keikaku-085': () => (
    <View>
      <WaterSupplySystemDiagram method="pumpDirect" title="ポンプ直送式の系統" />
      <SpecTable
        title="受水槽より下流側の方式"
        head={['方式', '圧力の作り方／高置水槽']}
        rows={[
          { k: '高置水槽方式', v: '位置水頭による重力／必要' },
          { k: 'ポンプ直送式', v: 'ポンプで直接圧送／不要' },
        ]}
        note="⚠ ポンプ直送式は制御（インバータ等）で圧力を一定に保つ"
      />
    </View>
  ),
  'ky-keikaku-086': () => (
    <View>
      <WaterSupplySystemDiagram method="pressureTank" title="圧力水槽式の系統" />
      <SpecTable
        title="圧力水槽式の特徴"
        head={['方式', '特徴']}
        rows={[
          { k: '高置水槽方式', v: '給水圧力が安定、高所に水槽が必要' },
          { k: '圧力水槽式', v: '槽内の圧縮空気で加圧、高置水槽は不要だが圧力変動は大きい' },
        ]}
        note="⚠ 高所に水槽を設けなくてよい点が最大の特徴"
      />
    </View>
  ),

  // ===== 計画1日使用水量の算定（005, 024, 033, 052〜054） =====
  'ky-keikaku-005': () => (
    <Steps title="計画1日使用水量の計算" steps={[
      '式：計画1日使用水量＝1人1日当たり使用水量×居住人数',
      '代入：240L／人・日×5人',
      '計算：1200L／日＝1.2立方メートル／日 ✓',
    ]} />
  ),
  'ky-keikaku-024': () => (
    <View>
      <Steps title="事務所ビルの計画1日使用水量" steps={[
        '式：計画1日使用水量＝在勤者数×1人1日当たり使用水量',
        '代入：200人×100L',
        '計算：20000L／日＝20立方メートル／日 ✓',
      ]} />
      <SpecTable
        title="用途別の1人1日当たり使用水量の目安"
        head={['用途', '目安']}
        rows={[
          { k: '住宅', v: '200〜250L' },
          { k: '事務所', v: '60〜100L' },
          { k: '店舗', v: '80L程度' },
        ]}
        note="⚠ 用途に応じた原単位を使う（住宅の値を事務所に使わない）"
      />
    </View>
  ),
  'ky-keikaku-033': () => (
    <Steps title="集合住宅の計画1日使用水量" steps={[
      '式：計画1日使用水量＝戸数×1戸当たり居住人数×1人1日当たり使用水量',
      '代入：50戸×3.5人＝175人',
      '175人×250L＝43750L／日＝43.75立方メートル／日 ✓',
    ]} />
  ),
  'ky-keikaku-052': () => (
    <Steps title="事務所ビルの計画1日使用水量" steps={[
      '式：計画1日使用水量＝在勤者数×1人1日当たり使用水量',
      '代入：380人×90L',
      '計算：34200L／日＝34.2立方メートル／日 ✓',
    ]} />
  ),
  'ky-keikaku-053': () => (
    <Steps title="集合住宅の計画1日使用水量" steps={[
      '式：計画1日使用水量＝戸数×1戸当たり居住人数×1人1日当たり使用水量',
      '代入：25戸×3.2人＝80人',
      '80人×220L＝17600L／日＝17.6立方メートル／日 ✓',
    ]} />
  ),
  'ky-keikaku-054': () => (
    <View>
      <Steps title="複合用途建物の計画1日使用水量" steps={[
        '用途ごとに計算してから合算する',
        '店舗部分：20人×80L＝1600L／日',
        '住宅部分：20戸×3人×240L＝14400L／日',
        '建物全体：1600＋14400＝16000L／日＝16.0立方メートル／日 ✓',
      ]} />
      <SpecTable
        title="用途別の集計"
        head={['用途', '使用水量']}
        rows={[
          { k: '店舗部分', v: '20人×80L＝1600L' },
          { k: '住宅部分', v: '20戸×3人×240L＝14400L' },
          { k: '合計', v: '16000L（16.0立方メートル）' },
        ]}
      />
    </View>
  ),

  // ===== 受水槽・高置水槽の容量（006,007,025〜027,034,048,049,055〜058,077,078,098） =====
  'ky-keikaku-006': () => (
    <View>
      <Steps title="受水槽容量の計算" steps={[
        '式：受水槽有効容量＝計画1日使用水量×（4／10〜6／10）',
        '代入：24立方メートル／日×0.4',
        '計算：9.6立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽容量の割合" dailyValue={24} tanks={[{ label: '受水槽', ratioText: '4/10', value: 9.6, color: C.blue }]} />
    </View>
  ),
  'ky-keikaku-007': () => (
    <View>
      <Steps title="集合住宅の受水槽容量" steps={[
        '式（1）：計画1日使用水量＝戸数×1戸当たり人数×1人1日使用水量',
        '代入：20戸×3人×250L＝15000L／日＝15.0立方メートル／日',
        '式（2）：受水槽有効容量＝15.0×0.5＝7.5立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽容量の割合" dailyValue={15.0} tanks={[{ label: '受水槽', ratioText: '5/10', value: 7.5, color: C.blue }]} />
    </View>
  ),
  'ky-keikaku-025': () => (
    <View>
      <Steps title="高置水槽容量の計算" steps={[
        '式：高置水槽有効容量＝計画1日使用水量×1／10',
        '代入：30×0.1',
        '計算：3.0立方メートル ✓',
      ]} />
      <TankRatioDiagram title="高置水槽容量の割合" dailyValue={30} tanks={[{ label: '高置水槽', ratioText: '1/10', value: 3.0, color: C.orange }]} />
    </View>
  ),
  'ky-keikaku-026': () => (
    <View>
      <Steps title="受水槽＋高置水槽の合計容量" steps={[
        '式：合計＝計画1日使用水量×（4／10＋1／10）',
        '代入：40×0.4＝16、40×0.1＝4',
        '合計：16＋4＝20立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽・高置水槽の容量割合" dailyValue={40} tanks={[
        { label: '受水槽', ratioText: '4/10', value: 16, color: C.blue },
        { label: '高置水槽', ratioText: '1/10', value: 4, color: C.orange },
      ]} />
    </View>
  ),
  'ky-keikaku-027': () => (
    <View>
      <Steps title="受水槽容量からの逆算" steps={[
        '式：計画1日使用水量＝受水槽有効容量÷割合',
        '代入：12÷0.4',
        '計算：30立方メートル／日 ✓（検算：30×0.4＝12）',
      ]} />
      <TankRatioDiagram title="逆算した日量に対する受水槽容量" dailyValue={30} tanks={[{ label: '受水槽', ratioText: '4/10', value: 12, color: C.blue }]} />
    </View>
  ),
  'ky-keikaku-034': () => (
    <View>
      <Steps title="集合住宅の受水槽容量" steps={[
        '式：受水槽有効容量＝計画1日使用水量×0.4',
        '代入：43.75×0.4',
        '計算：17.5立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽容量の割合" dailyValue={43.75} tanks={[{ label: '受水槽', ratioText: '4/10', value: 17.5, color: C.blue }]} />
    </View>
  ),
  'ky-keikaku-048': () => (
    <SpecTable
      title="受水槽容量の過大・過小の影響"
      head={['容量', '影響']}
      rows={[
        { k: '過大', v: '滞留時間増大→残留塩素減少→水質劣化' },
        { k: '過小', v: '一時多量使用や断水時に水量不足' },
        { k: '標準', v: '計画1日使用水量の4／10〜6／10' },
      ]}
      note="⚠ 大きすぎても小さすぎても不適。適正容量＋清掃・点検で維持する"
    />
  ),
  'ky-keikaku-049': () => (
    <View>
      <Steps title="受水槽容量の適正範囲" steps={[
        '式：下限＝日量×0.4、上限＝日量×0.6',
        '代入：50×0.4＝20、50×0.6＝30',
        '適正範囲：20〜30立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽容量の範囲（下限・上限）" dailyValue={50} tanks={[
        { label: '受水槽(下限)', ratioText: '4/10', value: 20, color: C.blue },
        { label: '受水槽(上限)', ratioText: '6/10', value: 30, color: C.purple },
      ]} />
    </View>
  ),
  'ky-keikaku-055': () => (
    <View>
      <SpecTable
        title="水槽容量の目安と理由"
        head={['水槽', '容量の目安／理由']}
        rows={[
          { k: '受水槽', v: '日量の4／10〜6／10（配水管から随時補給される）' },
          { k: '高置水槽', v: '日量の1／10程度（時間変動の吸収が目的）' },
        ]}
        note="⚠ 過大な容量は滞留と残留塩素の減少を招き水質が劣化する"
      />
    </View>
  ),
  'ky-keikaku-056': () => (
    <View>
      <Steps title="受水槽容量の計算" steps={[
        '式：受水槽有効容量＝計画1日使用水量×0.5',
        '代入：55×0.5',
        '計算：27.5立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽容量の割合" dailyValue={55} tanks={[{ label: '受水槽', ratioText: '5/10', value: 27.5, color: C.blue }]} />
    </View>
  ),
  'ky-keikaku-057': () => (
    <View>
      <Steps title="受水槽・高置水槽・揚水ポンプ吐出量" steps={[
        '受水槽の有効容量：48×0.4＝19.2立方メートル',
        '高置水槽の有効容量：48×0.1＝4.8立方メートル',
        '揚水ポンプ吐出量：48000L÷3h÷60＝約267L／min ✓（24時間ではなく有効揚水時間で割る）',
      ]} />
      <TankRatioDiagram title="受水槽・高置水槽の容量割合" dailyValue={48} tanks={[
        { label: '受水槽', ratioText: '4/10', value: 19.2, color: C.blue },
        { label: '高置水槽', ratioText: '1/10', value: 4.8, color: C.orange },
      ]} />
    </View>
  ),
  'ky-keikaku-058': () => (
    <View>
      <Steps title="高置水槽容量からの逆算" steps={[
        '式：計画1日使用水量＝高置水槽有効容量÷割合',
        '代入：6.0÷0.1',
        '計算：60立方メートル／日 ✓（高置水槽の目安は1／10）',
      ]} />
      <TankRatioDiagram title="逆算した日量に対する高置水槽容量" dailyValue={60} tanks={[{ label: '高置水槽', ratioText: '1/10', value: 6.0, color: C.orange }]} />
    </View>
  ),
  'ky-keikaku-077': () => (
    <View>
      <Steps title="受水槽容量からの逆算" steps={[
        '式：計画1日使用水量＝受水槽有効容量÷割合',
        '代入：21.0÷0.6',
        '計算：35.0立方メートル／日 ✓',
      ]} />
      <TankRatioDiagram title="逆算した日量に対する受水槽容量" dailyValue={35.0} tanks={[{ label: '受水槽', ratioText: '6/10', value: 21.0, color: C.purple }]} />
    </View>
  ),
  'ky-keikaku-078': () => (
    <View>
      <Steps title="集合住宅の各容量の計算" steps={[
        '計画1日使用水量：30戸×3人×250L＝22500L＝22.5立方メートル／日',
        '受水槽の有効容量：22.5×0.4＝9.0立方メートル',
        '高置水槽の有効容量：22.5×0.1＝2.25立方メートル ✓',
      ]} />
      <TankRatioDiagram title="受水槽・高置水槽の容量割合" dailyValue={22.5} tanks={[
        { label: '受水槽', ratioText: '4/10', value: 9.0, color: C.blue },
        { label: '高置水槽', ratioText: '1/10', value: 2.25, color: C.orange },
      ]} />
    </View>
  ),
  'ky-keikaku-098': () => (
    <View>
      <Steps title="三つの数量の独立した計算" steps={[
        '計画1日使用水量：40戸×3人×230L＝27600L＝27.6立方メートル／日',
        '受水槽の有効容量：27.6×0.4＝11.04立方メートル',
        '同時使用水量：40戸×0.35×45L／min＝630L／min ✓（日量系と瞬時流量系は別計算）',
      ]} />
      <TankRatioDiagram title="受水槽容量の割合" dailyValue={27.6} tanks={[{ label: '受水槽', ratioText: '4/10', value: 11.04, color: C.blue }]} />
    </View>
  ),

  // ===== 同時使用水量（008,009,011,023,035,036,059〜062,087,095,096） =====
  'ky-keikaku-008': () => (
    <View>
      <Steps title="同時使用水量の計算" steps={[
        '式：同時使用水量＝総栓数×同時使用率×1栓当たり使用水量',
        '代入：10栓×0.4＝4栓 → 4栓×20L／min',
        '計算：80L／min ✓',
      ]} />
      <SimultaneousFixtureGrid total={10} selected={4} flowLabel="同時使用水量＝80L／min" />
    </View>
  ),
  'ky-keikaku-009': () => (
    <View>
      <Steps title="同時使用水量（内訳合算）" steps={[
        '式：同時使用水量＝同時使用と定めた各給水用具の使用水量の合計',
        '代入：台所流し17＋洗面器12＋浴槽30',
        '計算：59L／min ✓',
      ]} />
      <SimultaneousFixtureGrid total={9} selected={3} flowLabel="同時使用水量＝59L／min" />
    </View>
  ),
  'ky-keikaku-010': () => (
    <Steps title="給水用具給水負荷単位の合計" steps={[
      '式：総負荷単位＝Σ（給水用具1個当たり負荷単位×個数）',
      '代入：大便器10×2＝20、洗面器2×4＝8、台所流し3×2＝6、掃除流し4×1＝4',
      '合計：20＋8＋6＋4＝38単位 ✓',
    ]} />
  ),
  'ky-keikaku-011': () => (
    <View>
      <Steps title="集合住宅全体の同時使用水量" steps={[
        '式：同時使用水量＝総戸数×同時使用戸数率×1戸当たり同時使用水量',
        '代入：30戸×0.4＝12戸 → 12戸×60L／min',
        '計算：720L／min ✓',
      ]} />
      <SimultaneousFixtureGrid total={30} selected={12} totalLabel="総戸数" selectedLabel="同時使用戸数" flowLabel="同時使用水量＝720L／min" />
    </View>
  ),
  'ky-keikaku-023': () => (
    <View>
      <Steps title="同時使用水量の計算" steps={[
        '式：同時使用水量＝同時使用給水用具数×1栓当たり平均使用水量',
        '代入：4栓×17L／min',
        '計算：68L／min ✓（総栓数15はそのまま掛けない）',
      ]} />
      <SimultaneousFixtureGrid total={15} selected={4} flowLabel="同時使用水量＝68L／min" />
    </View>
  ),
  'ky-keikaku-035': () => (
    <View>
      <Steps title="集合住宅全体の同時使用水量" steps={[
        '式：同時使用水量＝総戸数×同時使用戸数率×1戸当たり同時使用水量',
        '代入：40戸×0.35＝14戸 → 14戸×55L／min',
        '計算：770L／min ✓',
      ]} />
      <SimultaneousFixtureGrid total={40} selected={14} totalLabel="総戸数" selectedLabel="同時使用戸数" flowLabel="同時使用水量＝770L／min" />
    </View>
  ),
  'ky-keikaku-036': () => (
    <SpecTable
      title="給水負荷単位法による同時使用水量"
      head={['項目', '値']}
      rows={[
        { k: '給水用具給水負荷単位の合計', v: '200単位' },
        { k: '1単位当たり換算流量（洗浄弁あり）', v: '1.4L／min' },
        { k: '同時使用水量', v: '200×1.4＝280L／min' },
      ]}
      note="⚠ 負荷単位は流量そのものではなく、図表で流量に換算する指標"
    />
  ),
  'ky-keikaku-059': () => (
    <SpecTable
      title="種類別の同時使用水量"
      head={['種類', '同時使用栓数／水量']}
      rows={[
        { k: '一般給水栓', v: '20×0.3＝6栓 → 6×15＝90L／min' },
        { k: '大便器（洗浄弁）', v: '5×0.4＝2栓 → 2×100＝200L／min' },
        { k: '合計', v: '90＋200＝290L／min' },
      ]}
      note="⚠ 種類ごとに同時使用率を適用してから合算する"
    />
  ),
  'ky-keikaku-060': () => (
    <View>
      <Steps title="集合住宅全体の同時使用水量" steps={[
        '式：同時使用水量＝総戸数×同時使用戸数率×1戸当たり同時使用水量',
        '代入：45戸×0.4＝18戸 → 18戸×50L／min',
        '計算：900L／min ✓',
      ]} />
      <SimultaneousFixtureGrid total={45} selected={18} totalLabel="総戸数" selectedLabel="同時使用戸数" flowLabel="同時使用水量＝900L／min" />
    </View>
  ),
  'ky-keikaku-061': () => (
    <SpecTable
      title="給水負荷単位法の図表選択"
      head={['条件', '1単位当たり流量／結果']}
      rows={[
        { k: '大便器洗浄弁を含む', v: '1.2L／min → 250×1.2＝300L／min' },
        { k: '洗浄タンクのみ', v: '0.9L／min → 250×0.9＝225L／min' },
      ]}
      note="⚠ どちらの換算図表を用いるかで答えが変わる"
    />
  ),
  'ky-keikaku-062': () => (
    <View>
      <Steps title="同時使用水量（内訳合算）" steps={[
        '式：同時使用水量＝同時使用と定めた各給水用具の使用水量の合計',
        '代入：台所流し20＋洗面器10＋浴槽40＋洗濯機15',
        '計算：85L／min ✓（11栓すべてではなく同時使用栓数分のみ足す）',
      ]} />
      <SimultaneousFixtureGrid total={11} selected={4} flowLabel="同時使用水量＝85L／min" />
    </View>
  ),
  'ky-keikaku-087': () => (
    <SpecTable
      title="系統別の同時使用水量"
      head={['系統', '計算／水量']}
      rows={[
        { k: '住宅部分', v: '20戸×0.4×50L／min＝400L／min' },
        { k: '共用部分', v: '一律80L／min' },
        { k: '建物全体', v: '400＋80＝480L／min' },
      ]}
      note="⚠ 共用部分には同時使用戸数率を掛けず、別に見込む"
    />
  ),
  'ky-keikaku-095': () => (
    <SpecTable
      title="給水用具の総数と同時使用率"
      head={['給水用具の総数', '同時使用率']}
      rows={[
        { k: '少ない', v: '大きい（総数に近い数を見込む）' },
        { k: '多い', v: '小さい（総数より大幅に少なく見込む）' },
        { k: '極端に多い', v: 'さらに小さい（統計的手法で算定）' },
      ]}
      note="⚠ 総数が増えるほど同時使用率は下がる"
    />
  ),
  'ky-keikaku-096': () => (
    <ThreeWayCompare
      title="大規模集合住宅の算定方法"
      panels={[
        { head: '同時使用戸数率法', items: ['総戸数と同時使用戸数率', '建物全体の同時使用水量'], color: C.blue },
        { head: '給水負荷単位法', items: ['器具の種類・個数', '換算図表から流量を読む'], color: C.orange },
        { head: '標準化した同時使用水量', items: ['同時使用する器具の水量', '小規模住宅向け'], color: C.purple },
      ]}
      note="⚠ 規模と用途に応じて算定方法を選ぶ。全戸同時使用は実態に合わない"
    />
  ),

  // ===== 摩擦損失水頭・動水勾配（012,016,044,063,064,066,080） =====
  'ky-keikaku-012': () => (
    <View>
      <Steps title="直管部分の摩擦損失水頭" steps={[
        '式：損失水頭 h＝動水勾配 I×管長 L÷1000',
        '代入：200‰×25m',
        '計算：200×25÷1000＝5.0m ✓',
      ]} />
      <PipeFrictionDiagram segments={[{ label: '口径20mm・実長25m', length: 25, gradient: 200, loss: 5.0 }]} />
    </View>
  ),
  'ky-keikaku-016': () => (
    <View>
      <Steps title="管路全体の摩擦損失水頭（換算長を含む）" steps={[
        '式：h＝（実長＋直管換算長の合計）×動水勾配÷1000',
        '代入：（18＋12）＝30m、30×180÷1000',
        '計算：5.4m ✓',
      ]} />
      <PipeFrictionDiagram segments={[{ label: '総延長30m（実長18m＋換算長12m）', length: 30, gradient: 180, loss: 5.4 }]} />
    </View>
  ),
  'ky-keikaku-044': () => (
    <View>
      <Steps title="管路全体の摩擦損失水頭（換算長を含む）" steps={[
        '式：h＝（実長＋直管換算長）×動水勾配÷1000',
        '代入：22＋15＝37m、37×220÷1000',
        '計算：8.14m ✓',
      ]} />
      <PipeFrictionDiagram segments={[{ label: '総延長37m（実長22m＋換算長15m）', length: 37, gradient: 220, loss: 8.14 }]} />
    </View>
  ),
  'ky-keikaku-063': () => (
    <View>
      <Steps title="動水勾配‰（パーミル）の意味" steps={[
        '定義：管長1000m当たりの損失水頭を表す単位',
        '式：h＝I×L÷1000（必ず1000で除す）',
        '例：I＝140‰、L＝35mなら h＝140×35÷1000＝4.9m ✓',
      ]} />
      <PipeFrictionDiagram segments={[{ label: '例：I＝140‰ L＝35m', length: 35, gradient: 140, loss: 4.9 }]} />
    </View>
  ),
  'ky-keikaku-064': () => (
    <View>
      <Steps title="直管部分の摩擦損失水頭" steps={[
        '式：h＝動水勾配 I×管の実長 L÷1000',
        '代入：140‰×35m',
        '計算：140×35÷1000＝4.9m ✓',
      ]} />
      <PipeFrictionDiagram segments={[{ label: '口径25mm・実長35m', length: 35, gradient: 140, loss: 4.9 }]} />
    </View>
  ),
  'ky-keikaku-066': () => (
    <View>
      <Steps title="口径が変わる管路の摩擦損失水頭" steps={[
        '口径25mm区間：110‰×20m÷1000＝2.2m',
        '口径20mm区間：260‰×10m÷1000＝2.6m',
        '管路全体：2.2＋2.6＝4.8m ✓（区間ごとに区切って計算する）',
      ]} />
      <PipeFrictionDiagram segments={[
        { label: '口径25mm区間', length: 20, gradient: 110, loss: 2.2 },
        { label: '口径20mm区間', length: 10, gradient: 260, loss: 2.6 },
      ]} />
    </View>
  ),
  'ky-keikaku-080': () => (
    <ComparePanel
      title="口径と動水勾配の関係（同一流量）"
      left={{ head: '口径が小さい', items: ['管内流速が大きい', '動水勾配が非常に大きい'] }}
      right={{ head: '口径を1段上げる', items: ['管内流速が小さくなる', '動水勾配は急激に小さくなる'] }}
      note="⚠ 損失は流速の2乗に比例するため、口径を上げる効果は大きい"
    />
  ),

  // ===== 直管換算長（015,043,065） =====
  'ky-keikaku-015': () => (
    <View>
      <Steps title="水道メーターの直管換算長" steps={[
        '式：直管換算長 L＝損失水頭 h×1000÷動水勾配 I',
        '代入：2.0m×1000÷250‰',
        '計算：8.0m ✓',
      ]} />
      <EquivalentLengthDiagram itemLabel="水道メーター（口径20mm）" loss={2.0} gradient={250} length={8.0} />
    </View>
  ),
  'ky-keikaku-043': () => (
    <View>
      <Steps title="給水用具の直管換算長の合計" steps={[
        '式：直管換算長 L＝損失水頭 h×1000÷動水勾配 I',
        '代入：3.3m×1000÷220‰',
        '計算：15.0m ✓',
      ]} />
      <EquivalentLengthDiagram itemLabel="給水用具等（口径20mm）" loss={3.3} gradient={220} length={15.0} />
    </View>
  ),
  'ky-keikaku-065': () => (
    <View>
      <Steps title="水道メーターの直管換算長" steps={[
        '式：直管換算長 L＝損失水頭 h×1000÷動水勾配 I',
        '代入：1.8m×1000÷120‰',
        '計算：15.0m ✓',
      ]} />
      <EquivalentLengthDiagram itemLabel="水道メーター（口径25mm）" loss={1.8} gradient={120} length={15.0} />
    </View>
  ),

  // ===== 所要水頭（013,014,017〜019,030〜032,041,042,050,067〜070,094,099） =====
  'ky-keikaku-013': () => (
    <View>
      <Steps title="所要水頭の計算" steps={[
        '式：所要水頭＝直管損失＋給水用具損失＋立上り高さ＋末端必要水頭',
        '代入：4.0＋3.0＋5.0＋5.0',
        '計算：17.0m ✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '直管損失', value: 4.0, color: C.blue },
        { label: '給水用具損失', value: 3.0, color: C.orange },
        { label: '立上り高さ', value: 5.0, color: C.green },
        { label: '末端必要水頭', value: 5.0, color: C.purple },
      ]} />
    </View>
  ),
  'ky-keikaku-014': () => (
    <View>
      <Steps title="余裕水頭と給水可否" steps={[
        '式：余裕水頭＝配水管の水圧（水頭換算）－所要水頭',
        '代入：0.3MPa→30m、30－21.5',
        '計算：8.5m（正の値 → 給水可能）✓',
      ]} />
      <HeadCompareDiagram segments={[{ label: '所要水頭', value: 21.5 }]} available={30} availableLabel="配水管水頭(0.3MPa)" />
    </View>
  ),
  'ky-keikaku-017': () => (
    <View>
      <Steps title="所要水頭の計算（2階建て住宅）" steps={[
        '式：所要水頭＝高低差＋管路摩擦損失＋メーター等損失＋末端必要水頭',
        '代入：4.5＋3.2＋1.3＋5.0',
        '計算：14.0m ✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '高低差', value: 4.5, color: C.blue },
        { label: '管路摩擦損失', value: 3.2, color: C.orange },
        { label: 'メーター等損失', value: 1.3, color: C.green },
        { label: '末端必要水頭', value: 5.0, color: C.purple },
      ]} />
    </View>
  ),
  'ky-keikaku-018': () => (
    <View>
      <Steps title="直結増圧式の増圧ポンプ揚程" steps={[
        '式：ポンプ揚程＝（立上り高さ＋総損失水頭＋末端必要水頭）－吸込側水頭',
        '代入：（30＋8＋5）＝43m、43－15',
        '計算：28m ✓',
      ]} />
      <PumpLiftDiagram
        segments={[
          { label: '立上り高さ', value: 30, color: C.blue },
          { label: '総損失水頭', value: 8, color: C.orange },
          { label: '末端必要水頭', value: 5, color: C.green },
        ]}
        suction={15}
      />
    </View>
  ),
  'ky-keikaku-019': () => (
    <View>
      <Steps title="配水管水圧と所要水頭の比較による口径決定" steps={[
        '判定式：所要水頭 ＜ 配水管の水頭（20m）なら給水可能',
        '口径20mm：所要水頭26m ＞ 20m → 不可',
        '口径25mm：所要水頭16m ＜ 20m → 可（余裕4m） ✓',
      ]} />
      <SpecTable title="口径ごとの判定" head={['口径', '所要水頭／判定']} rows={[
        { k: '20mm', v: '26m（配水管水頭20mを超過・不可）' },
        { k: '25mm', v: '16m（余裕4m・採用可）' },
      ]} note="⚠ 条件を満たす最小口径を選ぶのが経済的" />
    </View>
  ),
  'ky-keikaku-030': () => (
    <View>
      <Steps title="所要水頭の計算（直管損失を含む）" steps={[
        '直管損失：150‰×30m÷1000＝4.5m',
        '所要水頭＝直管損失＋給水用具損失＋立上り高さ＋末端必要水頭',
        '代入：4.5＋3.5＋6.0＋5.0＝19.0m ✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '直管損失', value: 4.5, color: C.blue },
        { label: '給水用具損失', value: 3.5, color: C.orange },
        { label: '立上り高さ', value: 6.0, color: C.green },
        { label: '末端必要水頭', value: 5.0, color: C.purple },
      ]} />
    </View>
  ),
  'ky-keikaku-031': () => (
    <View>
      <Steps title="余裕水頭の計算" steps={[
        '式：余裕水頭＝配水管の水圧（水頭換算）－所要水頭',
        '代入：0.25MPa→25.0m、25.0－19.0',
        '計算：6.0m ✓',
      ]} />
      <HeadCompareDiagram segments={[{ label: '所要水頭', value: 19.0 }]} available={25.0} availableLabel="配水管水頭(0.25MPa)" />
    </View>
  ),
  'ky-keikaku-032': () => (
    <Steps title="水圧から水頭への換算" steps={[
      '式：水頭（m）＝圧力（MPa）×100',
      '代入：0.35×100',
      '計算：35m ✓（0.1MPa≒10m、0.5MPa≒50mと覚えると速い）',
    ]} />
  ),
  'ky-keikaku-041': () => (
    <View>
      <Steps title="3階建て住宅の給水方式の判定" steps={[
        '式：所要水頭＝立上り高さ＋損失水頭＋末端必要水頭',
        '代入：9.0＋6.5＋5.0＝20.5m',
        '余裕水頭：0.3MPa→30m、30－20.5＝9.5m（正 → 給水可能）✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '立上り高さ', value: 9.0, color: C.blue },
        { label: '損失水頭', value: 6.5, color: C.orange },
        { label: '末端必要水頭', value: 5.0, color: C.purple },
      ]} available={30} availableLabel="配水管水頭(0.3MPa)" />
    </View>
  ),
  'ky-keikaku-042': () => (
    <View>
      <Steps title="水頭の過不足の判定" steps={[
        '式：余裕（不足）水頭＝配水管の水頭－所要水頭',
        '代入：25－32',
        '計算：－7m（負の値 → 7mの不足）✓',
      ]} />
      <HeadCompareDiagram segments={[{ label: '所要水頭', value: 32 }]} available={25} availableLabel="配水管水頭(0.25MPa)" />
    </View>
  ),
  'ky-keikaku-050': () => (
    <View>
      <Steps title="口径20mmの判定" steps={[
        '摩擦損失水頭：250‰×40m÷1000＝10m',
        '所要水頭：10＋8＋5＝23m',
        '余裕水頭：0.3MPa→30m、30－23＝7m（正 → 口径20mmで対応可）✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '摩擦損失(総延長40m)', value: 10, color: C.blue },
        { label: '立上り高さ', value: 8, color: C.orange },
        { label: '末端必要水頭', value: 5, color: C.purple },
      ]} available={30} availableLabel="配水管水頭(0.3MPa)" />
    </View>
  ),
  'ky-keikaku-067': () => (
    <View>
      <Steps title="所要水頭の計算（2区間の摩擦損失を含む）" steps={[
        '摩擦損失水頭：口径25mm区間1.8m＋口径20mm区間1.6m＝3.4m',
        '所要水頭＝管摩擦損失＋給水用具損失＋立上り高さ＋末端必要水頭',
        '代入：3.4＋3.6＋7.5＋5.0＝19.5m ✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '管摩擦損失(2区間)', value: 3.4, color: C.blue },
        { label: '給水用具損失', value: 3.6, color: C.orange },
        { label: '立上り高さ', value: 7.5, color: C.green },
        { label: '末端必要水頭', value: 5.0, color: C.purple },
      ]} />
    </View>
  ),
  'ky-keikaku-068': () => (
    <View>
      <Steps title="余裕水頭の計算" steps={[
        '式：余裕水頭＝配水管の水頭－所要水頭',
        '代入：0.24MPa→24.0m、24.0－18.4',
        '計算：5.6m ✓',
      ]} />
      <HeadCompareDiagram segments={[{ label: '所要水頭', value: 18.4 }]} available={24.0} availableLabel="配水管水頭(0.24MPa)" />
    </View>
  ),
  'ky-keikaku-069': () => (
    <SpecTable title="口径ごとの所要水頭と判定" head={['口径', '所要水頭／判定']} rows={[
      { k: '20mm', v: '29m（18mを大きく超過・不可）' },
      { k: '25mm', v: '19m（わずかに超過・不可）' },
      { k: '30mm', v: '14m（余裕水頭4m・採用可）' },
    ]} note="⚠ 配水管水頭18mを下回る最小口径（30mm）を選ぶ" />
  ),
  'ky-keikaku-070': () => (
    <Steps title="水圧から水頭への換算" steps={[
      '式：水頭（m）＝圧力（MPa）×100',
      '代入：0.42×100',
      '計算：42m ✓（桁を間違えて4.2mとしないこと）',
    ]} />
  ),
  'ky-keikaku-094': () => (
    <View>
      <Steps title="4階建て集合住宅の可否判定" steps={[
        '式：所要水頭＝立上り高さ＋損失水頭＋末端必要水頭',
        '代入：13.0＋7.5＋5.0＝25.5m',
        '配水管水頭：0.35MPa→35m、35－25.5＝9.5m（正 → 口径25mmで給水可能）✓',
      ]} />
      <HeadCompareDiagram segments={[
        { label: '立上り高さ', value: 13.0, color: C.blue },
        { label: '損失水頭(口径25mm)', value: 7.5, color: C.orange },
        { label: '末端必要水頭', value: 5.0, color: C.purple },
      ]} available={35} availableLabel="配水管水頭(0.35MPa)" />
    </View>
  ),
  'ky-keikaku-099': () => (
    <SpecTable title="配水管水圧の変動と計画上の対応" head={['条件', '水圧の傾向／対応']} rows={[
      { k: '需要が集中する時間帯', v: '低下する → 低水圧を前提に検討' },
      { k: '配水区域の末端', v: '低くなりやすい → 事業者に情報を確認' },
      { k: '夜間・需要の少ない時期', v: '高くなる → 過大に期待しない' },
    ]} note="⚠ 最低水圧を基準に余裕水頭を確保する" />
  ),

  // ===== 増圧ポンプ揚程（039,071,089） =====
  'ky-keikaku-039': () => (
    <View>
      <Steps title="直結増圧式の増圧ポンプ揚程" steps={[
        '式：ポンプ揚程＝（高さ＋総損失＋末端必要水頭）－吸込側水頭',
        '代入：（25＋6＋5）＝36m、36－18',
        '計算：18m ✓',
      ]} />
      <PumpLiftDiagram
        segments={[
          { label: '立上り高さ', value: 25, color: C.blue },
          { label: '総損失水頭', value: 6, color: C.orange },
          { label: '末端必要水頭', value: 5, color: C.green },
        ]}
        suction={18}
      />
    </View>
  ),
  'ky-keikaku-071': () => (
    <View>
      <Steps title="増圧ポンプ揚程の内訳" steps={[
        '必要な水頭の合計：22＋5＋5＝32m',
        '吸込側で得られる水頭：12m（配水管の水圧による分）',
        'ポンプに必要な揚程：32－12＝20m ✓',
      ]} />
      <PumpLiftDiagram
        segments={[
          { label: '立上り高さ', value: 22, color: C.blue },
          { label: '総損失水頭', value: 5, color: C.orange },
          { label: '末端必要水頭', value: 5, color: C.green },
        ]}
        suction={12}
      />
    </View>
  ),
  'ky-keikaku-089': () => (
    <SpecTable title="増圧ポンプ揚程の考え方" head={['項目', '計算での扱い']} rows={[
      { k: '立上り高さ', v: '加える' },
      { k: '総損失水頭', v: '加える' },
      { k: '吸込側の水頭', v: '差し引く' },
    ]} note="⚠ 吸込側の水頭が大きいほど必要な揚程は小さくなる" />
  ),

  // ===== 揚水ポンプ吐出量（040,057,090） =====
  'ky-keikaku-040': () => (
    <FlowSteps
      title="揚水ポンプ吐出量の計算"
      steps={[
        { label: '計画1日使用水量', sub: '36m³／日' },
        { label: '有効揚水時間', sub: '2時間' },
        { label: '時間当たり吐出量', sub: '18m³／h' },
        { label: '毎分吐出量', sub: '300L／min' },
      ]}
      note="⚠ 24時間ではなく有効揚水時間で割る"
    />
  ),
  'ky-keikaku-090': () => (
    <FlowSteps
      title="揚水ポンプ吐出量の計算"
      steps={[
        { label: '計画1日使用水量', sub: '28m³／日' },
        { label: '有効揚水時間', sub: '4時間' },
        { label: '毎分吐出量', sub: '約117L／min' },
      ]}
      note="⚠ 24時間で割るのは誤り。有効揚水時間で割る"
    />
  ),

  // ===== 流速・断面積・流量（021,022,037,038,072〜075,088） =====
  'ky-keikaku-020': () => (
    <ComparePanel
      title="口径変更による摩擦損失水頭の減少量"
      left={{ head: '口径20mm', items: ['動水勾配300‰', '損失水頭：300×20÷1000＝6.0m'] }}
      right={{ head: '口径25mm', items: ['動水勾配100‰', '損失水頭：100×20÷1000＝2.0m'] }}
      note="⚠ 減少量＝6.0－2.0＝4.0m（口径を1段上げる効果は大きい）"
    />
  ),
  'ky-keikaku-021': () => (
    <View>
      <Steps title="必要な管の内断面積" steps={[
        '式：Q＝A×v よって A＝Q÷v',
        '代入：0.6m³／min÷60＝0.01m³／s、0.01÷2.0',
        '計算：0.005m²＝50cm² ✓',
      ]} />
      <VelocityAreaDiagram areaLabel="A＝0.005m²(50cm²)" velocityLabel="v＝2.0m/s" flowLabel="Q＝0.6m³/min" />
    </View>
  ),
  'ky-keikaku-022': () => (
    <View>
      <Steps title="断面積からの内径の逆算" steps={[
        '式：A＝π×d×d÷4 よって d＝√(4A÷π)',
        '代入：4×3.14÷3.14＝4',
        '計算：d＝√4＝2cm＝20mm ✓',
      ]} />
      <VelocityAreaDiagram diameterLabel="内径 d＝20mm(2cm)" areaLabel="A＝3.14cm²" />
    </View>
  ),
  'ky-keikaku-037': () => (
    <View>
      <Steps title="管内流速の計算" steps={[
        '式：v＝Q÷A、A＝π×d×d÷4',
        '代入：A≈0.00049m²、Q＝60L／min÷60000＝0.001m³／s',
        '計算：v≈2.0m／s ✓',
      ]} />
      <VelocityAreaDiagram diameterLabel="内径25mm" flowLabel="Q＝60L/min" velocityLabel="v≈2.0m/s" />
    </View>
  ),
  'ky-keikaku-038': () => (
    <View>
      <Steps title="流し得る最大流量の計算" steps={[
        '式：Q＝A×v、A＝π×d×d÷4',
        '代入：A＝0.000314m²、Q＝0.000314×2.0＝0.000628m³／s',
        '計算：約37.7L／min ✓',
      ]} />
      <VelocityAreaDiagram diameterLabel="内径20mm" velocityLabel="許容v＝2.0m/s" flowLabel="最大Q≈37.7L/min" />
    </View>
  ),
  'ky-keikaku-072': () => (
    <View>
      <Steps title="内断面積からの内径の逆算" steps={[
        '式：d＝√(4A÷π)',
        '代入：4×7.065÷3.14＝9.0',
        '計算：d＝√9.0＝3.0cm＝30mm ✓',
      ]} />
      <VelocityAreaDiagram areaLabel="A＝7.065cm²" diameterLabel="内径 d＝30mm" />
    </View>
  ),
  'ky-keikaku-073': () => (
    <View>
      <Steps title="管内流速の計算" steps={[
        '断面積：3.14×0.03²÷4≈0.000707m²',
        '流量の換算：90L／min÷60000＝0.0015m³／s',
        '流速：0.0015÷0.000707≈2.1m／s ✓',
      ]} />
      <VelocityAreaDiagram diameterLabel="内径30mm" flowLabel="Q＝90L/min" velocityLabel="v≈2.1m/s" />
    </View>
  ),
  'ky-keikaku-074': () => (
    <View>
      <Steps title="口径25mmの通水能力の判定" steps={[
        '断面積：3.14×0.025²÷4＝0.00049m²',
        '最大流量：0.00049×2.0m／s≈58.9L／min',
        '判定：計画使用水量55L／min＜58.9L／min → 対応可 ✓',
      ]} />
      <VelocityAreaDiagram diameterLabel="内径25mm" velocityLabel="許容v＝2.0m/s" flowLabel="最大Q≈58.9L/min" note="⚠ 計画使用水量55L/minに対応可" />
    </View>
  ),
  'ky-keikaku-075': () => (
    <SpecTable title="管内流速と設計上の影響" head={['流速', '生じる問題／対応']} rows={[
      { k: '過大', v: '水撃作用・騒音・管の摩耗 → 口径を大きくする' },
      { k: '適正', v: '概ね2m／s以下が標準的な設計' },
      { k: '過小', v: '滞留による水質の悪化 → 口径を絞る' },
    ]} note="⚠ 流速が速いほど効率がよいわけではない" />
  ),
  'ky-keikaku-088': () => (
    <SpecTable title="口径選定の考え方" head={['口径', '流速・損失水頭／評価']} rows={[
      { k: '小さすぎる', v: '流速・損失ともに大 → 所要水頭が不足する' },
      { k: '適正', v: '所要水頭が水圧以下となる最小口径' },
      { k: '大きすぎる', v: '流速・損失ともに小 → 不経済で滞留のおそれ' },
    ]} note="⚠ 口径は大きいほどよいわけではない" />
  ),

  // ===== 口径決定の手順・計画の流れ（045,100） =====
  'ky-keikaku-045': () => (
    <FlowSteps
      title="給水管の口径決定の手順"
      steps={[
        { label: '使用水量決定', sub: '同時使用水量など' },
        { label: '口径を仮定', sub: '' },
        { label: '所要水頭を計算', sub: '' },
        { label: '水圧と比較', sub: '不足なら口径UP' },
      ]}
      note="⚠ 条件を満たす最小口径を採用するのが経済的"
    />
  ),
  'ky-keikaku-100': () => (
    <FlowSteps
      title="給水装置計画論における検討の流れ"
      steps={[
        { label: '事前調査・方式選定', sub: '水圧・用途・事業者条件' },
        { label: '使用水量の算定', sub: '計画使用水量・計画1日使用水量' },
        { label: '口径の仮定と検証', sub: '所要水頭と水圧の比較' },
      ]}
      note="⚠ 不足なら口径を上げて再検証する（最初に決めたら変えないのは誤り）"
    />
  ),

  // ===== 図面・概念整理（046,047,091,092） =====
  'ky-keikaku-046': () => (
    <SpecTable title="給水装置工事の図面の役割分担" head={['図面', '示す内容']} rows={[
      { k: '平面図', v: 'どこを通るか（分岐位置・経路・用具の位置）' },
      { k: '立面図', v: 'どの高さを通るか（立上り・階高・器具高さ）' },
    ]} note="⚠ 縮尺・方位・凡例・統一記号を必ず記入する" />
  ),
  'ky-keikaku-047': () => (
    <ComparePanel
      title="計画使用水量と計画1日使用水量の使い分け"
      left={{ head: '計画使用水量（同時使用水量）', items: ['瞬時流量', '口径決定に使う'] }}
      right={{ head: '計画1日使用水量', items: ['1日の総量', '受水槽・高置水槽容量に使う'] }}
      note="⚠ 両者を混同すると口径や容量が大きく外れる"
    />
  ),
  'ky-keikaku-091': () => (
    <SpecTable title="使用水量の考え方の違い" head={['水量', '性質／用途']} rows={[
      { k: '1日平均使用水量', v: 'ならした量（口径決定には使えない）' },
      { k: '計画使用水量', v: '使用集中時の同時使用水量（口径決定に使用）' },
      { k: '計画1日使用水量', v: '1日の総量（受水槽・高置水槽の容量）' },
    ]} note="⚠ 口径は使用が集中する時間帯を想定して決める" />
  ),
  'ky-keikaku-092': () => (
    <SpecTable title="給水装置図面の記載事項" head={['図面', '必須の記載']} rows={[
      { k: '平面図', v: '配管の経路と位置関係・方位・縮尺・凡例' },
      { k: '立面図', v: '高さ方向の配管・階高・立上り' },
      { k: '共通事項', v: '管種・口径・延長・統一された記号' },
    ]} note="⚠ 平面図があれば立面図は不要、というのは誤り" />
  ),

  // ===== その他の損失水頭・負荷単位・直結増圧式の留意点（028,029,076,079,093,097） =====
  'ky-keikaku-028': () => (
    <SpecTable title="水道メーター口径の判定" head={['口径', '使用流量範囲上限／判定']} rows={[
      { k: '20mm', v: '100L／min（120L／min＞100で不可）' },
      { k: '25mm', v: '160L／min（120L／min＜160で可）' },
    ]} note="⚠ 流量範囲内に収まる最小口径を選ぶ（大きいほど良いわけではない）" />
  ),
  'ky-keikaku-029': () => (
    <SpecTable title="給水用具等の損失水頭の内訳" head={['給水用具等', '損失水頭']} rows={[
      { k: '分水栓', v: '0.8m' },
      { k: '止水栓', v: '1.2m' },
      { k: '水道メーター', v: '1.5m' },
      { k: '給水栓', v: '1.0m' },
      { k: '曲がり等', v: '0.5m' },
    ]} note="⚠ 合計5.0m。水道メーターの損失は比較的大きく必ず計上する" />
  ),
  'ky-keikaku-076': () => (
    <SpecTable title="直結加圧形ポンプユニットの計画上の配慮" head={['項目', '内容']} rows={[
      { k: '吸込側の圧力低下時', v: '自動的に停止させる' },
      { k: '吸込側の逆流防止器', v: '必ず設置する' },
      { k: '適用条件', v: '水道事業者の供給規程による' },
    ]} note="⚠ 配水管を直接吸い込む方式ゆえの制約がある" />
  ),
  'ky-keikaku-079': () => (
    <SpecTable title="給水用具給水負荷単位の合計" head={['給水用具', '単位×個数']} rows={[
      { k: '大便器（洗浄弁）', v: '10×3＝30単位' },
      { k: '洗面器', v: '2×6＝12単位' },
      { k: '台所流し', v: '3×3＝9単位' },
      { k: '浴槽', v: '4×2＝8単位' },
    ]} note="⚠ 合計59単位。負荷単位は図表で流量に換算して用いる" />
  ),
  'ky-keikaku-093': () => (
    <SpecTable title="損失水頭の内訳と合計" head={['区分', '値']} rows={[
      { k: '分水栓', v: '0.6m' },
      { k: '止水栓', v: '1.0m' },
      { k: '水道メーター', v: '1.8m' },
      { k: '給水栓', v: '0.8m' },
      { k: '管路摩擦損失', v: '4.5m' },
    ]} note="⚠ 合計8.7m。メーターの損失を無視しない" />
  ),
  'ky-keikaku-097': () => (
    <SpecTable title="高置水槽容量とポンプ運転" head={['容量', '生じる問題']} rows={[
      { k: '過小', v: '水位の変動が速く、ポンプの発停が頻繁になる' },
      { k: '適正（1／10程度）', v: '安定した運転' },
      { k: '過大', v: '滞留時間が長くなり残留塩素が減少・水質劣化' },
    ]} note="⚠ 高置水槽は大きいほど安心、ではない" />
  ),
};
