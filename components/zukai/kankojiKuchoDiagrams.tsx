import React from 'react';
import {
  PsychChart, MollierCycle, EquipmentCycle, BranchSystemFlow, DualDuctFlow,
  VentilationMethodTypes, StackEffectSection, ColdDraftSection, DisplacementVentSection,
  FireDamperStates, PressureRoomSection, DuctAspectCompare, ScrewRotorSection,
  ChilledBeamSection, UnderfloorAirSection, ThresholdCompare, MultiCurveChart,
} from './KenchikuKuchoSvg';
import {
  SpecTable, ComparePanel, FlowSteps, PumpCurve, SurgingCurve, PDCACycle,
} from './GasSvg';
import {
  PMVCurve, AffinityLawChart, ReverseReturnSection, ColdHotAisleSection, ValveTypeCompare,
  PipeSystemThreeWay, CleanroomFlowCompare, InductionUnitSection, PumpSeriesParallelCompare,
} from './KankojiKuchoSvg';

/** 同じ図解を複数の設問IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

/* ══════════════════════════════════════════════════════════
   冷凍機・熱源機器グループ
   ══════════════════════════════════════════════════════════ */

const T_refrig_cycle_basic = ['kj-kucho-061'];
const T_cop_factors = ['kj-kucho-062'];
const T_compressor_types = ['kj-kucho-063', 'kj-kucho-102'];
const T_surging = ['kj-kucho-064', 'kj-kucho-224'];
const T_absorption = ['kj-kucho-065'];
const T_refrigerant_env = ['kj-kucho-066'];
const T_cooling_tower_std = ['kj-kucho-067'];
const T_boiler_pressure_class = ['kj-kucho-068'];
const T_storage_water_ice = ['kj-kucho-069'];
const T_storage_pcm = ['kj-kucho-124'];
const T_screw_refrig = ['kj-kucho-121'];
const T_ghp = ['kj-kucho-122'];
const T_ice_storage_ops = ['kj-kucho-123'];
const T_ground_source_hp = ['kj-kucho-132'];
const T_solar_cooling = ['kj-kucho-133'];
const T_fuel_cell = ['kj-kucho-134'];
const T_micro_gasturbine = ['kj-kucho-135'];
const T_multi_unit_staging = ['kj-kucho-136'];
const T_hp_water_heater = ['kj-kucho-111'];
const T_ph_diagram_basic = ['kj-kucho-207'];
const T_ph_diagram_diagnosis = ['kj-kucho-208'];

/* ══════════════════════════════════════════════════════════
   空調方式・システムグループ
   ══════════════════════════════════════════════════════════ */

const T_cav_vav = ['kj-kucho-070'];
const T_system_compare_air_water = ['kj-kucho-071'];
const T_total_heat_exchanger_season = ['kj-kucho-072'];
const T_total_heat_exchanger_types = ['kj-kucho-170'];
const T_total_heat_exchanger_bypass = ['kj-kucho-196'];
const T_total_heat_exchanger_efficiency = ['kj-kucho-231'];
const T_humidify_psychart = ['kj-kucho-073', 'kj-kucho-173', 'kj-kucho-174', 'kj-kucho-175'];
const T_dehumid_methods = ['kj-kucho-088'];
const T_load_breakdown = ['kj-kucho-081'];
const T_energy_saving_source = ['kj-kucho-085'];
const T_cogen_mode = ['kj-kucho-086'];
const T_defrost = ['kj-kucho-087', 'kj-kucho-131'];
const T_airflow_control_energy = ['kj-kucho-089', 'kj-kucho-227'];
const T_coil_design = ['kj-kucho-090'];
const T_air_cleaner_types = ['kj-kucho-091'];
const T_radiant_hvac_points = ['kj-kucho-092'];
const T_fan_types = ['kj-kucho-093', 'kj-kucho-225'];
const T_vav_unit_issues = ['kj-kucho-094'];
const T_dhc_receiving = ['kj-kucho-095'];
const T_tab_procedure = ['kj-kucho-097', 'kj-kucho-205'];
const T_economizer_psychart = ['kj-kucho-099', 'kj-kucho-195'];
const T_maintenance_cycle = ['kj-kucho-100'];
const T_boiler_safety_devices = ['kj-kucho-101'];
const T_multipackage_leak = ['kj-kucho-103'];
const T_single_vs_double_duct = ['kj-kucho-104'];
const T_oau_load_split = ['kj-kucho-105'];
const T_heat_source_capacity = ['kj-kucho-106'];
const T_cooling_water_quality = ['kj-kucho-107'];
const T_noise_control = ['kj-kucho-108'];
const T_valve_2way_3way = ['kj-kucho-109', 'kj-kucho-188'];
const T_load_thermal_mass = ['kj-kucho-110'];
const T_reheat_vs_vav = ['kj-kucho-141'];
const T_vav_min_flow = ['kj-kucho-142'];
const T_double_duct = ['kj-kucho-143'];
const T_floor_unit_ac = ['kj-kucho-144'];
const T_induction_unit = ['kj-kucho-145'];
const T_underfloor_supply = ['kj-kucho-146'];
const T_task_ambient = ['kj-kucho-147'];
const T_pmv_ppd = ['kj-kucho-148'];
const T_cold_draft = ['kj-kucho-149'];
const T_stratified_ac = ['kj-kucho-150'];

/* ══════════════════════════════════════════════════════════
   ダクト・ダンパー・気流グループ
   ══════════════════════════════════════════════════════════ */

const T_duct_design_method = ['kj-kucho-074'];
const T_damper_types_fuse = ['kj-kucho-075'];
const T_airflow_terms = ['kj-kucho-076'];
const T_vent_calc_elements = ['kj-kucho-077'];
const T_smoke_exhaust_spec = ['kj-kucho-078'];
const T_pressure_room = ['kj-kucho-079', 'kj-kucho-235'];
const T_auto_control_action = ['kj-kucho-080', 'kj-kucho-191'];
const T_duct_speed_class = ['kj-kucho-151'];
const T_duct_aspect = ['kj-kucho-152'];
const T_duct_local_loss = ['kj-kucho-153'];
const T_spiral_duct = ['kj-kucho-154'];
const T_flex_duct = ['kj-kucho-155'];
const T_fire_damper_op = ['kj-kucho-156'];
const T_vd_types = ['kj-kucho-157'];
const T_flex_joint = ['kj-kucho-158'];
const T_duct_silencer = ['kj-kucho-159'];
const T_fire_partition_duct = ['kj-kucho-160'];
const T_ventilation_types_123 = ['kj-kucho-161'];
const T_vent_requirement_concept = ['kj-kucho-162'];
const T_co2_concentration = ['kj-kucho-163'];
const T_sickhouse_vent = ['kj-kucho-164'];
const T_parking_vent = ['kj-kucho-165'];
const T_kitchen_exhaust = ['kj-kucho-166'];
const T_pressurization_smoke = ['kj-kucho-167'];
const T_smoke_opening_spec = ['kj-kucho-168'];
const T_stack_effect = ['kj-kucho-169'];
const T_duct_insulation_necessity = ['kj-kucho-098'];

/* ══════════════════════════════════════════════════════════
   空調機・フィルタ・加湿器グループ
   ══════════════════════════════════════════════════════════ */

const T_ahu_arrangement = ['kj-kucho-171'];
const T_coil_heat_transfer = ['kj-kucho-172'];
const T_filter_test_methods = ['kj-kucho-176'];
const T_hepa_filter = ['kj-kucho-177'];
const T_eliminator = ['kj-kucho-178'];
const T_drain_pan_piping = ['kj-kucho-112', 'kj-kucho-179'];
const T_dew_proofing = ['kj-kucho-180'];
const T_desiccant_system = ['kj-kucho-113', 'kj-kucho-232'];

/* ══════════════════════════════════════════════════════════
   配管・保温・バルブグループ
   ══════════════════════════════════════════════════════════ */

const T_expansion_tank = ['kj-kucho-084'];
const T_pump_series_parallel = ['kj-kucho-082'];
const T_pipe_system_3way = ['kj-kucho-083'];
const T_pipe_material_sgp = ['kj-kucho-181'];
const T_pipe_material_cu_ss = ['kj-kucho-182'];
const T_insulation_material = ['kj-kucho-183'];
const T_expansion_joint = ['kj-kucho-184'];
const T_vibration_joint = ['kj-kucho-185'];
const T_balance_valve = ['kj-kucho-186'];
const T_diff_pressure_valve = ['kj-kucho-187'];
const T_diff_pressure_bypass = ['kj-kucho-219'];
const T_pipe_slope = ['kj-kucho-189'];
const T_seismic_support = ['kj-kucho-190'];
const T_vapor_barrier_insulation = ['kj-kucho-096'];
const T_water_quality_open_closed = ['kj-kucho-114', 'kj-kucho-221'];
const T_brine_usage = ['kj-kucho-115', 'kj-kucho-222'];
const T_legionella = ['kj-kucho-129'];
const T_blow_down = ['kj-kucho-130'];
const T_slime_control = ['kj-kucho-223'];
const T_outdoor_pipe_freeze = ['kj-kucho-228'];
const T_coil_freeze_protection = ['kj-kucho-117'];
const T_primary_secondary_pump = ['kj-kucho-216'];
const T_header_system = ['kj-kucho-217'];
const T_reverse_return = ['kj-kucho-218'];
const T_pump_curve = ['kj-kucho-220'];
const T_affinity_law = ['kj-kucho-137', 'kj-kucho-226'];
const T_refrig_pipe_construction = ['kj-kucho-209'];
const T_refrig_pipe_insulation = ['kj-kucho-210'];
const T_coil_velocity_carryover = ['kj-kucho-215'];

/* ══════════════════════════════════════════════════════════
   自動制御・運用・測定グループ
   ══════════════════════════════════════════════════════════ */

const T_bems_cycle = ['kj-kucho-118'];
const T_fan_vibration_causes = ['kj-kucho-119'];
const T_system_selection = ['kj-kucho-120'];
const T_freon_law = ['kj-kucho-125'];
const T_boiler_safety_valve = ['kj-kucho-126'];
const T_steam_trap = ['kj-kucho-127'];
const T_pressure_reducing_valve = ['kj-kucho-128'];
const T_economizer_acid_dewpoint = ['kj-kucho-138'];
const T_combustion_safety = ['kj-kucho-139'];
const T_hotwater_boiler_safety = ['kj-kucho-140'];
const T_ddc_features = ['kj-kucho-192'];
const T_bacnet = ['kj-kucho-193'];
const T_dcv = ['kj-kucho-194'];
const T_secondary_pump_staging = ['kj-kucho-197'];
const T_night_purge = ['kj-kucho-198'];
const T_preheat_precool = ['kj-kucho-199'];
const T_zeb = ['kj-kucho-200'];
const T_pitot_tube = ['kj-kucho-116', 'kj-kucho-201'];
const T_thermal_anemometer = ['kj-kucho-202'];
const T_assmann = ['kj-kucho-203'];
const T_nc_curve = ['kj-kucho-204'];
const T_report_role = ['kj-kucho-206'];
const T_shf = ['kj-kucho-211'];
const T_bf_adp = ['kj-kucho-212'];
const T_dewpoint_control = ['kj-kucho-213'];
const T_reheat_dehumid = ['kj-kucho-214'];
const T_equipment_seismic = ['kj-kucho-229'];
const T_energy_diagnosis = ['kj-kucho-230'];
const T_cleanroom_flow = ['kj-kucho-233'];
const T_cleanroom_class = ['kj-kucho-234'];
const T_surgery_room = ['kj-kucho-236'];
const T_data_center = ['kj-kucho-237'];
const T_radiant_condensation = ['kj-kucho-238'];
const T_radiant_floor = ['kj-kucho-239'];
const T_bpi_eval = ['kj-kucho-240'];

/* ══════════════════════════════════════════════════════════
   図解レンダリング本体
   ══════════════════════════════════════════════════════════ */

export const kankojiKuchoDiagrams: Record<string, () => React.ReactNode> = {
  // ---- 冷凍機・熱源機器 ----
  ...entry(T_refrig_cycle_basic, () => (
    <MollierCycle
      title="蒸気圧縮冷凍サイクルの4過程"
      note="圧縮機：低温低圧ガス→高温高圧ガス（仕事を投入）／凝縮器：放熱して液化／膨張弁：減圧とともに温度は低下／蒸発器：吸熱して蒸発＝冷房効果。膨張弁で温度が上昇するという記述は誤り"
    />
  )),
  ...entry(T_cop_factors, () => (
    <SpecTable
      title="COPを高める条件"
      head={['操作', 'COPへの影響']}
      rows={[
        { k: '蒸発温度を上げる', v: 'COP向上（冷水温度を上げすぎない範囲で）', color: '#1E5FBE' },
        { k: '凝縮温度を下げる', v: 'COP向上（冷却水温度を下げる）', color: '#2E7D32' },
        { k: '蒸発・凝縮の温度差', v: '差が小さいほどCOPは高い', color: '#E65100' },
      ]}
      note="⚠「凝縮温度が高いほどCOP向上」は逆。蒸発・凝縮の温度差が小さいほど圧縮機の仕事が減りCOPが上がる"
    />
  )),
  ...entry(T_compressor_types, () => (
    <SpecTable
      title="圧縮機形式の比較"
      head={['形式', '特徴']}
      rows={[
        { k: '往復動式（レシプロ）', v: '容積形。可動部品が多く保守の手間が大きい。容量制御はアンローダで段階的', color: '#D32F2F' },
        { k: '遠心式（ターボ）', v: '速度形。大容量向き。低負荷でサージングに注意、ベーン制御で連続的', color: '#1E5FBE' },
        { k: 'スクリュー式', v: '容積形。中容量で、スライド弁により無段階の容量制御が可能', color: '#2E7D32' },
      ]}
      note="⚠「往復動式のほうが可動部品が少ない」は逆。形式ごとの容量制御方式の違いも整理しておく"
    />
  )),
  ...entry(T_surging, () => <SurgingCurve title="遠心機・送風機のサージング現象" />),
  ...entry(T_absorption, () => (
    <EquipmentCycle
      title="吸収冷凍機のサイクルと電力消費"
      nodes={[
        { label: '蒸発器', sub: '水を冷媒として冷水を生成', color: '#1E5FBE' },
        { label: '吸収器', sub: '希LiBr溶液が冷媒蒸気を吸収', color: '#2E7D32' },
        { label: '再生器(発生器)', sub: '蒸気・ガス等の熱で冷媒を分離', color: '#E65100' },
        { label: '凝縮器', sub: '冷却水で冷媒を凝縮', color: '#D32F2F' },
      ]}
      note="駆動源は熱エネルギー（蒸気・温水・ガス）で、電力消費は溶液ポンプ程度と少ない。二重効用はCOP約1.2、単効用は約0.7"
    />
  )),
  ...entry(T_refrigerant_env, () => (
    <SpecTable
      title="冷媒の環境指標：ODPとGWP"
      head={['冷媒', 'ODP／GWPの目安']}
      rows={[
        { k: 'CFC-11（基準）', v: 'ODP＝1（基準値）／GWP約4750', color: '#D32F2F' },
        { k: 'HCFC-22', v: 'ODP約0.055／GWP約1810', color: '#E65100' },
        { k: 'HFC-32', v: 'ODP＝0／GWP＝675（ODPゼロでもGWPは高い）', color: '#2E7D32' },
      ]}
      note="⚠ ODP・GWPとも値が大きいほど環境影響が大きい。「ODPが大きいほど影響が小さい」は逆"
    />
  )),
  ...entry(T_cooling_tower_std, () => (
    <SpecTable
      title="冷却塔の標準条件（JIS標準）"
      head={['項目', '標準値・定義']}
      rows={[
        { k: '入口水温／出口水温', v: '37℃→32℃（レンジ＝5℃）', color: '#1E5FBE' },
        { k: '入口空気湿球温度', v: '27℃（乾球温度ではなく湿球温度が基準）', color: '#2E7D32' },
        { k: 'アプローチ', v: '出口水温−入口空気湿球温度＝5℃。小さいほど高性能', color: '#E65100' },
      ]}
      note="⚠「アプローチが大きいほど高性能」は逆。小さいほど冷却塔の性能が良い"
    />
  )),
  ...entry(T_boiler_pressure_class, () => (
    <SpecTable
      title="温水発生機とボイラーの圧力区分"
      head={['機器', '缶体内圧力／資格']}
      rows={[
        { k: '真空式温水発生機', v: '大気圧より低い→ボイラー技士不要', color: '#1E5FBE' },
        { k: '無圧式温水発生機', v: '大気圧（開放）→ボイラー技士不要', color: '#2E7D32' },
        { k: '温水ボイラー', v: '大気圧より高い→規模に応じ資格が必要', color: '#D32F2F' },
      ]}
      note="⚠ 缶体内を大気圧以下に保つことが資格不要の根拠。真空式と無圧式を混同しないこと"
    />
  )),
  ...entry(T_storage_water_ice, () => (
    <SpecTable
      title="水蓄熱と氷蓄熱の比較"
      head={['項目', '水蓄熱／氷蓄熱']}
      rows={[
        { k: '利用する熱', v: '顕熱（温度差）／潜熱（334kJ/kg、大きい）', color: '#1E5FBE' },
        { k: '冷凍機の蒸発温度', v: '通常どおり／製氷のため氷点下まで下げる', color: '#E65100' },
        { k: '蓄熱槽容積・COP', v: '槽は大きいが効率は高い／槽は小さいがCOPは低下', color: '#D32F2F' },
      ]}
      note="⚠「蒸発温度を高く設定する」は誤り。製氷には蒸発温度を下げる必要があり、COP低下は避けられないトレードオフ"
    />
  )),
  ...entry(T_storage_pcm, () => (
    <SpecTable
      title="潜熱蓄熱材（PCM）を用いた蓄熱"
      head={['蓄熱方式', '特徴']}
      rows={[
        { k: '顕熱蓄熱（水蓄熱）', v: '温度変化によって熱を蓄える。蓄熱密度は小さい', color: '#1E5FBE' },
        { k: '潜熱蓄熱（PCM・氷蓄熱）', v: '一定温度の相変化で熱を蓄える。蓄熱密度が大きい', color: '#E65100' },
        { k: 'PCM材料', v: '水和塩・パラフィン等。融点は用途に応じ選定', color: '#2E7D32' },
      ]}
      note="⚠「温度が大きく変化する」は顕熱蓄熱の説明であり誤り。PCMは相変化（潜熱）が特徴"
    />
  )),
  ...entry(T_screw_refrig, () => (
    <ScrewRotorSection
      title="スクリュー冷凍機の要点"
      note="雌雄ロータの噛み合いで容積を減らし圧縮。容量制御はスライド弁で無段階。給油式はロータのシール・潤滑・冷却に油を使うため圧縮機出口に油分離器（オイルセパレータ）が必須"
    />
  )),
  ...entry(T_ghp, () => (
    <SpecTable
      title="ガスヒートポンプ（GHP）の特徴"
      head={['項目', '内容']}
      rows={[
        { k: '駆動源', v: 'ガスエンジン（電動機を使用しない）', color: '#E65100' },
        { k: '排熱利用', v: '冷却水・排ガスの熱を暖房の補助熱源に活用', color: '#2E7D32' },
        { k: '低外気温時', v: '排熱利用により暖房能力低下が小さい', color: '#1E5FBE' },
        { k: 'デフロスト', v: '着霜は生じ、除霜運転は必要（不要ではない）', color: '#D32F2F' },
      ]}
      note="⚠「デフロスト不要」は誤り。GHPも室外機の熱交換器に着霜すれば除霜運転を行う"
    />
  )),
  ...entry(T_ice_storage_ops, () => (
    <SpecTable
      title="氷蓄熱システムの運転パターン"
      head={['運転方式', '内容']}
      rows={[
        { k: '優先蓄熱槽運転', v: '槽の冷水を使い切ってから冷凍機を起動', color: '#1E5FBE' },
        { k: '優先冷凍機運転', v: '冷凍機を基本負荷とし、変動分を槽で吸収', color: '#2E7D32' },
        { k: '追掛け運転', v: 'ピーク時に蓄熱不足分を冷凍機で補う', color: '#E65100' },
      ]}
      note="⚠「常に冷凍機停止・放熱のみ」は誤り。蓄熱量には上限があり追掛け運転が必要になる"
    />
  )),
  ...entry(T_ground_source_hp, () => (
    <SpecTable
      title="地中熱利用ヒートポンプの特徴"
      head={['項目', '内容']}
      rows={[
        { k: '地中温度', v: '年間を通じほぼ一定（夏は外気より低・冬は外気より高）', color: '#1E5FBE' },
        { k: '採熱方式', v: 'クローズドループ：U字管＋不凍液で熱交換', color: '#2E7D32' },
        { k: 'COP・除霜', v: '外気温の影響を受けにくく安定。地中熱源側は除霜運転が不要', color: '#E65100' },
      ]}
      note="⚠「デフロストが必要で効率が劣る」は誤り。外気のような着霜がないため除霜運転を要しない"
    />
  )),
  ...entry(T_solar_cooling, () => (
    <FlowSteps
      title="太陽熱利用吸収冷凍機（ソーラークーリング）"
      steps={[
        { label: '太陽熱集熱器', sub: '太陽熱温水をつくる' },
        { label: '蓄熱槽', sub: '日射変動を吸収' },
        { label: '吸収冷凍機\n再生器', sub: '温水を加熱源に利用' },
        { label: '冷水供給', sub: '空調へ' },
      ]}
      note="再生器温度が高いほど濃縮が進みCOPは向上するが、太陽熱の集熱温度は一般に低めでCOPが伸び悩みやすい"
    />
  )),
  ...entry(T_fuel_cell, () => (
    <SpecTable
      title="燃料電池コージェネレーションの特徴"
      head={['項目', '内容']}
      rows={[
        { k: '発電原理', v: '水素＋酸素の電気化学反応で直接発電（燃焼を伴わない）', color: '#2E7D32' },
        { k: '排出物', v: '燃焼工程がないためNOx等が少ない', color: '#1E5FBE' },
        { k: '排熱利用', v: '給湯・暖房に活用（コージェネレーション）', color: '#E65100' },
      ]}
      note="⚠「燃焼を伴い発電効率はエンジンと同一」は誤り。燃料電池は電気化学反応で直接発電する"
    />
  )),
  ...entry(T_micro_gasturbine, () => (
    <SpecTable
      title="マイクロガスタービンコージェネレーション"
      head={['項目', '内容']}
      rows={[
        { k: '駆動方式', v: '小容量・高速回転で発電機を駆動', color: '#1E5FBE' },
        { k: '振動・保守', v: '往復動エンジンより振動・潤滑油消費が少ない', color: '#2E7D32' },
        { k: '排熱回収', v: '排ガス熱を蒸気・温水として空調・給湯に利用', color: '#E65100' },
        { k: '効率特性', v: '定格負荷付近で高効率（部分負荷で大幅向上はしない）', color: '#D32F2F' },
      ]}
      note="⚠「部分負荷で効率が大幅向上」は誤り。定格負荷付近が最も高効率である"
    />
  )),
  ...entry(T_multi_unit_staging, () => (
    <SpecTable
      title="冷凍機の台数制御のポイント"
      head={['項目', '内容']}
      rows={[
        { k: '増段', v: '合計負荷率が高負荷側の設定値を超えたら追加起動', color: '#D32F2F' },
        { k: '減段', v: '負荷率低下＋時間遅延（ハンチング防止）で停止', color: '#1E5FBE' },
        { k: '発停順位', v: '機器特性・部分負荷効率を考慮して決める', color: '#2E7D32' },
      ]}
      note="⚠ 単純な均等ローテーションのみが最適とは限らない。部分負荷効率を考慮した順位づけが重要"
    />
  )),
  ...entry(T_hp_water_heater, () => (
    <MultiCurveChart
      title="ヒートポンプ給湯機のCOPと外気温度"
      xLabel="外気温度[℃]"
      yLabel="COP"
      xDomain={[-10, 25]}
      curves={[{ label: 'COP', color: '#1E5FBE', pts: [{ x: -10, y: 1.8 }, { x: 0, y: 2.5 }, { x: 10, y: 3.4 }, { x: 25, y: 4.2 }] }]}
      note="空気熱源である以上、外気温度が低いほどCOPは不利になる。CO2冷媒機は入水温度が低いほどガスクーラ出口温度が下がり有利になる点に注意"
    />
  )),
  ...entry(T_ph_diagram_basic, () => (
    <MollierCycle
      title="冷凍サイクルのP-h線図（圧力-エンタルピー線図）"
      note="蒸発器：等圧のまま右へ（吸熱）→圧縮機：断熱圧縮で圧力上昇→凝縮器：等圧のまま左へ（放熱）→膨張弁：等エンタルピーで圧力降下。凝縮器で圧力が徐々に上昇するという記述は誤り"
    />
  )),
  ...entry(T_ph_diagram_diagnosis, () => (
    <MollierCycle
      title="P-h線図を用いた冷凍機の運転診断"
      note="過冷却度が大きいほど冷凍効果は増加（乾き度が小さくなる）。過熱度過大は圧縮機吸込みガス温度上昇→焼損リスク。蒸発圧力低下は圧力比増加でCOPは低下する（常に向上するという記述は誤り）"
    />
  )),

  // ---- 空調方式・システム ----
  ...entry(T_cav_vav, () => (
    <SpecTable
      title="CAV方式とVAV方式"
      head={['項目', 'CAV／VAV']}
      rows={[
        { k: '送風量', v: '常に一定／負荷に応じて変化', color: '#1E5FBE' },
        { k: '年間搬送動力', v: '大きい／小さい（軸動力は回転数の3乗に比例）', color: '#2E7D32' },
        { k: '留意点', v: '部分負荷で無駄が出る／最小風量時の外気量確保が必要', color: '#E65100' },
      ]}
      note="⚠「CAVのほうが搬送動力が小さい」は逆。VAVは最小風量時の換気量確保に注意"
    />
  )),
  ...entry(T_system_compare_air_water, () => (
    <SpecTable
      title="空気調和方式の比較"
      head={['方式', '個別制御性／外気処理と湿度制御']}
      rows={[
        { k: '全空気方式（単一ダクト）', v: '劣る／外気処理・湿度制御がしやすい', color: '#1E5FBE' },
        { k: '水方式（ファンコイルのみ）', v: '優れる／外気処理・湿度制御はできない', color: '#D32F2F' },
        { k: '空気水方式（外調機併用）', v: '優れる／外調機で外気を処理する', color: '#2E7D32' },
      ]}
      note="⚠「水方式は外気処理が得意で個別制御に劣る」は長所と短所が正反対"
    />
  )),
  ...entry(T_total_heat_exchanger_season, () => (
    <SpecTable
      title="全熱交換器の季節ごとの効果"
      head={['季節', '得られる効果']}
      rows={[
        { k: '夏期', v: '高温多湿の外気を排気で冷却・減湿する', color: '#D32F2F' },
        { k: '冬期', v: '低温乾燥の外気を排気で加熱・加湿する', color: '#1E5FBE' },
        { k: '中間期', v: '外気エンタルピーが低い時はバイパスし外気冷房', color: '#2E7D32' },
      ]}
      note="⚠「省エネ効果は期待できない」は誤り。中間期はバイパス運転が有利になる"
    />
  )),
  ...entry(T_total_heat_exchanger_types, () => (
    <SpecTable
      title="全熱交換器の2方式"
      head={['方式', '特徴']}
      rows={[
        { k: '静止形（プレート形）', v: '伝熱板で仕切り、気流の混合はない', color: '#1E5FBE' },
        { k: '回転形（ロータ形）', v: 'ロータの回転で熱・水分を移動。わずかな漏れ（キャリーオーバー）の可能性あり', color: '#E65100' },
      ]}
      note="⚠「混入は原理上あり得ない」は誤り。汚染度の高い排気を扱う場合は方式選定に注意が必要"
    />
  )),
  ...entry(T_total_heat_exchanger_bypass, () => (
    <FlowSteps
      title="全熱交換器のバイパス制御"
      steps={[
        { label: '通常時', sub: '全熱交換器を通過' },
        { label: '外気負荷低減', sub: '熱・水分を回収' },
        { label: '外気冷房有利時', sub: '中間期等' },
        { label: 'バイパス運転', sub: '外気を直接導入' },
      ]}
      note="バイパスしない場合、外気の冷熱を排気との交換で失い省エネ上不利になる。冬季暖房時のみ使用という記述は誤り"
    />
  )),
  ...entry(T_total_heat_exchanger_efficiency, () => (
    <SpecTable
      title="全熱交換器の交換効率評価"
      head={['項目', '内容']}
      rows={[
        { k: '効率の種類', v: '顕熱交換効率と潜熱交換効率がある', color: '#1E5FBE' },
        { k: '算出方法', v: '給排気・外気還気の温度（湿度）差から求める', color: '#2E7D32' },
        { k: '処理風量と効率', v: '風量が小さく接触時間が長いほど効率は向上する傾向', color: '#E65100' },
      ]}
      note="⚠「外気条件にかかわらず常に一定」は誤り。効率は運転条件によって変化する"
    />
  )),
  ...entry(T_humidify_psychart, () => (
    <PsychChart
      title="加湿方式と湿り空気線図上の状態変化"
      points={[
        { t: 18, rh: 30, label: '処理前', color: '#1A2A44' },
        { t: 18, rh: 68, label: '蒸気加湿後（温度変化なし）', color: '#E65100', dy: 12 },
        { t: 13, rh: 85, label: '気化式・水噴霧加湿後（温度低下）', color: '#1E5FBE' },
      ]}
      processes={[
        { from: 0, to: 1, color: '#E65100', label: '蒸気：外部熱で加湿' },
        { from: 0, to: 2, color: '#1E5FBE', label: '気化式・水噴霧：空気自身の顕熱で加湿' },
      ]}
      note="気化式・水噴霧式は空気自身の気化潜熱を使うため乾球温度が下がる。蒸気加湿は外部の熱で既に気化した蒸気を噴霧するため温度変化がほぼない"
    />
  )),
  ...entry(T_dehumid_methods, () => (
    <SpecTable
      title="除湿方式の比較"
      head={['方式', '原理と温度変化']}
      rows={[
        { k: '冷却除湿', v: '露点以下に冷却して結露させる。空気温度は低下する', color: '#1E5FBE' },
        { k: 'デシカント除湿', v: '吸着剤に水分を吸着させる。吸着熱で空気温度は上昇する', color: '#E65100' },
        { k: '冷却除湿＋再熱', v: '冷却後に加熱して任意の温度に調整', color: '#2E7D32' },
      ]}
      note="⚠「再熱は一切不要」は誤り。冷却除湿は温度も下がるため必要に応じ再熱を組み合わせる"
    />
  )),
  ...entry(T_load_breakdown, () => (
    <SpecTable
      title="空調負荷の区分（外部負荷・内部負荷）"
      head={['負荷要素', '区分と顕熱・潜熱']}
      rows={[
        { k: '外壁・窓からの貫流熱と日射', v: '外部負荷、顕熱のみ', color: '#1E5FBE' },
        { k: '人体からの発熱', v: '内部負荷、顕熱と潜熱の両方', color: '#D32F2F' },
        { k: '照明・OA機器', v: '内部負荷、顕熱のみ', color: '#E65100' },
      ]}
      note="⚠「内部発熱は計算不要」は誤り。内部発熱は冷房負荷の主要な構成要素である"
    />
  )),
  ...entry(T_energy_saving_source, () => (
    <SpecTable
      title="熱源まわりの省エネルギー手法"
      head={['手法', '内容と効果']}
      rows={[
        { k: '冷水温度リセット', v: '負荷に応じて冷水温度を上げる→COPが向上する', color: '#1E5FBE' },
        { k: '冷却水温度の低減', v: '冷却塔の運転を最適化し凝縮温度を下げCOP向上', color: '#2E7D32' },
        { k: '変流量制御', v: '二次ポンプをインバータ制御し搬送動力を大幅削減', color: '#E65100' },
      ]}
      note="⚠「冷水温度を低くするほど省エネ」は誤り。蒸発温度は高く、凝縮温度は低くするのが省エネの原則"
    />
  )),
  ...entry(T_cogen_mode, () => (
    <SpecTable
      title="コージェネレーションの運転方式"
      head={['運転方式', '特徴']}
      rows={[
        { k: '熱主電従運転', v: '熱需要に合わせて発電。排熱を無駄なく使える', color: '#1E5FBE' },
        { k: '電主熱従運転', v: '電力需要に合わせて発電。余剰排熱が生じやすい', color: '#E65100' },
        { k: '容量計画', v: '年間の熱需要曲線をもとにベースで決める', color: '#2E7D32' },
      ]}
      note="⚠「熱需要と無関係に発電を最大化」は誤り。排熱を使い切れる範囲で運転してこそ省エネになる"
    />
  )),
  ...entry(T_defrost, () => (
    <FlowSteps
      title="空気熱源ヒートポンプの着霜と除霜（デフロスト）"
      steps={[
        { label: '低温多湿', sub: '外気条件' },
        { label: '室外機に着霜', sub: '通風抵抗↑・効率↓' },
        { label: '除霜運転', sub: '四方弁でサイクル逆転' },
        { label: '暖房一時停止', sub: '霜を融解後に復帰' },
      ]}
      note="低温多湿の条件ほど着霜しやすい。「着霜は生じず除霜は不要」は誤り。除霜中は一時的に暖房能力が低下する"
    />
  )),
  ...entry(T_airflow_control_energy, () => (
    <SpecTable
      title="送風機の風量制御方式と省エネ性"
      head={['制御方式', '動力低減効果']}
      rows={[
        { k: 'ダンパ制御', v: '小さい（抵抗を増やすだけで無駄が多い）', color: '#D32F2F' },
        { k: '吸込みベーン制御', v: '中程度（ダンパよりは有利）', color: '#E65100' },
        { k: 'インバータ回転数制御', v: '大きい（軸動力は回転数の3乗に比例）', color: '#2E7D32' },
      ]}
      note="⚠「ダンパ制御が最も省エネ」は正反対。絞るより回転数を下げる方が圧倒的に省エネ"
    />
  )),
  ...entry(T_coil_design, () => (
    <SpecTable
      title="空気調和機コイル設計の目安"
      head={['項目', '標準的な範囲と弊害']}
      rows={[
        { k: '空気の前面風速', v: '2.0〜3.0m/s。大きすぎると効率低下と結露水の飛散', color: '#1E5FBE' },
        { k: '冷温水の管内流速', v: '1.0〜1.5m/s。大きすぎるとエロージョンと圧力損失増', color: '#2E7D32' },
        { k: 'コイル列数', v: '4〜8列程度。多すぎると圧力損失が増大', color: '#E65100' },
      ]}
      note="⚠「風速を大きくするほど効率が向上」は誤り。適正範囲に収めることが要点"
    />
  )),
  ...entry(T_air_cleaner_types, () => (
    <SpecTable
      title="空気清浄装置の分類"
      head={['種類', '除去の原理と対象']}
      rows={[
        { k: '粒子捕集フィルタ', v: '繊維による物理的な捕集。粉じん等の粒子状物質', color: '#1E5FBE' },
        { k: '活性炭フィルタ', v: '多孔質表面への吸着。臭気等のガス状物質', color: '#2E7D32' },
        { k: '電気集じん機', v: '荷電させ集じん極に捕集。微細な粒子状物質', color: '#E65100' },
      ]}
      note="⚠「粒子フィルタもガス吸着で浄化」は誤り。粒子は物理捕集、ガスは吸着という原理の違いに注意"
    />
  )),
  ...entry(T_radiant_hvac_points, () => (
    <SpecTable
      title="放射冷暖房（輻射冷暖房）の計画上の要点"
      head={['項目', '内容と対応']}
      rows={[
        { k: '換気', v: 'パネル自体に換気機能はない。外調機や換気設備を併用', color: '#1E5FBE' },
        { k: '結露', v: '表面温度が露点を下回ると発生。外気の除湿と露点制御が必要', color: '#D32F2F' },
        { k: '快適性', v: '気流感が少なく静か。放射温度による快適性が高い', color: '#2E7D32' },
      ]}
      note="⚠「換気が一切できない」は誤り。冷房時の結露対策が最大の設計課題"
    />
  )),
  ...entry(T_fan_types, () => (
    <SpecTable
      title="送風機の種類と用途"
      head={['形式', '静圧と用途']}
      rows={[
        { k: 'プロペラファン（軸流）', v: '静圧が低い。壁付け換気扇等の短い経路', color: '#1E5FBE' },
        { k: 'シロッコファン（多翼形）', v: '静圧が高い。長いダクト系統や厨房排気', color: '#2E7D32' },
        { k: 'ターボファン（後向き羽根）', v: '高静圧・高効率。大風量・高静圧の空調系統', color: '#E65100' },
      ]}
      note="⚠「プロペラファンは高静圧」は誤り。ダクト系統が長いほど高静圧の遠心送風機が必要"
    />
  )),
  ...entry(T_vav_unit_issues, () => (
    <SpecTable
      title="VAVユニットを絞りすぎたときの留意点"
      head={['項目', '問題と対策']}
      rows={[
        { k: '換気量', v: '必要外気量を下回る→最小風量の設定と外調機の併用', color: '#D32F2F' },
        { k: '気流分布', v: '到達距離が不足する→吹出口の選定と最小風速の確保', color: '#E65100' },
        { k: '室内圧', v: '給排気バランスが崩れる→排気側も連動して制御', color: '#1E5FBE' },
      ]}
      note="⚠「絞りすぎても問題は生じない」は誤り。VAVは最小風量の設定があってはじめて成立する"
    />
  )),
  ...entry(T_dhc_receiving, () => (
    <FlowSteps
      title="地域冷暖房（地域熱供給）の受入設備"
      steps={[
        { label: '熱導管', sub: '一次側から受入' },
        { label: '熱交換器', sub: '一次・二次を分離' },
        { label: '熱量計・流量計', sub: '供給熱量を計量' },
        { label: '二次ポンプ', sub: '建物側の流量を制御' },
      ]}
      note="一次側と二次側を分離することが受入設備の基本的な役割。「直接送水すればよい」は誤り（熱量計量ができなくなる）"
    />
  )),
  ...entry(T_tab_procedure, () => (
    <FlowSteps
      title="試運転調整（TAB・バランシング）の実施手順"
      steps={[
        { label: '風量・水量\n測定', sub: '幹線側から順に' },
        { label: 'バランシング', sub: 'ダンパー・バルブ調整' },
        { label: '最終確認', sub: '各吹出・吸込口' },
        { label: '記録・提出', sub: '試運転調整報告書' },
      ]}
      note="基準は常に設計図書の設計風量・設計水量（許容範囲は概ね±10%）。改修・用途変更時は再調整が必要"
    />
  )),
  ...entry(T_economizer_psychart, () => (
    <PsychChart
      title="外気冷房（エコノマイザ）の判断基準"
      points={[
        { t: 26, rh: 50, label: '室内(RA)', color: '#D32F2F' },
        { t: 14, rh: 70, label: '外気(OA)：エンタルピーが低く有利', color: '#1E5FBE' },
      ]}
      processes={[{ from: 0, to: 1, color: '#2E7D32', label: '外気エンタルピ＜室内エンタルピ' }]}
      note="判定は乾球温度だけでなく比エンタルピー（温度＋湿度）で行う。「湿度は考慮不要」「外気温度が高い場合に有効」はいずれも誤り"
    />
  )),
  ...entry(T_maintenance_cycle, () => (
    <SpecTable
      title="空調設備の主な法定点検周期"
      head={['項目', '周期']}
      rows={[
        { k: '空気環境の測定', v: '2か月以内ごとに1回（建築物衛生法）', color: '#1E5FBE' },
        { k: '冷却塔・加湿装置の点検', v: '使用期間中、1か月以内ごとに1回', color: '#2E7D32' },
        { k: '冷却塔・加湿装置の清掃', v: '1年以内ごとに1回（建築物衛生法）', color: '#E65100' },
      ]}
      note="⚠「保守点検計画は不要」は誤り。性能劣化を前提に計画的な保守点検を組み立てる"
    />
  )),
  ...entry(T_boiler_safety_devices, () => (
    <SpecTable
      title="ボイラーの主な安全装置"
      head={['装置', '役割']}
      rows={[
        { k: '水面測定装置', v: '缶水位を目視で確認。ガラス水面計は原則2個以上', color: '#1E5FBE' },
        { k: '低水位燃焼遮断装置', v: '低水位で燃焼を自動停止、警報も発する', color: '#D32F2F' },
        { k: '安全弁', v: '異常昇圧時に蒸気を逃がす。最高使用圧力以下で作動', color: '#2E7D32' },
      ]}
      note="⚠ 低水位は伝熱面の過熱・破裂に直結する最も危険な異常。水面計の機能試験は1日1回以上行う"
    />
  )),
  ...entry(T_multipackage_leak, () => (
    <SpecTable
      title="マルチパッケージ形空調機の漏えいリスク"
      head={['系統', '漏えい時の主な被害と対策']}
      rows={[
        { k: '冷媒配管', v: '能力低下・温暖化影響・小部屋での酸欠。濃度限界の確認と検知警報', color: '#D32F2F' },
        { k: '冷温水配管', v: '内装や什器の水損。漏水検知と受け皿の設置', color: '#1E5FBE' },
        { k: '共通事項', v: '早期発見が被害を小さくする。定期点検と検知装置が重要', color: '#2E7D32' },
      ]}
      note="⚠「必ず被害が大きい」は誤り。リスクの性質（ガスか水か）が異なる点を理解する"
    />
  )),
  ...entry(T_single_vs_double_duct, () => (
    <SpecTable
      title="単一ダクト方式と二重ダクト方式の比較"
      head={['項目', '単一ダクト／二重ダクト']}
      rows={[
        { k: 'ダクトスペース', v: '小さい／大きい（2系統必要）', color: '#1E5FBE' },
        { k: '個別制御性', v: '劣る（VAVで改善）／優れる', color: '#2E7D32' },
        { k: 'エネルギー効率', v: '比較的よい／混合損失により低い', color: '#D32F2F' },
      ]}
      note="⚠「省スペースで新設が推奨」は誤り。混合損失が二重ダクト方式が現在敬遠される最大の理由"
    />
  )),
  ...entry(T_oau_load_split, () => (
    <FlowSteps
      title="外調機（OAU）導入による負荷分担"
      steps={[
        { label: '外調機', sub: '外気の顕熱・潜熱を処理' },
        { label: '各階ユニット', sub: '室内の顕熱負荷が主体' },
        { label: '熱源', sub: '冷水温度を高めに設定可能' },
        { label: 'COP向上', sub: '熱源効率が上がる' },
      ]}
      note="外気負荷を分離するので各階ユニットの容量は小さくなる。「コイル容量を大きくする必要がある」は逆"
    />
  )),
  ...entry(T_heat_source_capacity, () => (
    <SpecTable
      title="熱源容量計画の考え方"
      head={['項目', '適切な扱い']}
      rows={[
        { k: '容量の基礎', v: '設計ピーク負荷を基本とする', color: '#1E5FBE' },
        { k: '余裕率', v: 'おおむね10%程度（過大だと設備費・スペースが増大）', color: '#E65100' },
        { k: '台数分割', v: '複数台で台数制御し、部分負荷効率を確保', color: '#2E7D32' },
      ]}
      note="⚠「3倍以上を見込む」は誤り。過大容量は省エネにも経済性にも反する"
    />
  )),
  ...entry(T_cooling_water_quality, () => (
    <SpecTable
      title="冷却水系統の水質管理"
      head={['問題', '原因と対策']}
      rows={[
        { k: 'スケールの付着', v: '蒸発による塩類の濃縮→ブローによる濃縮倍率の管理', color: '#E65100' },
        { k: 'スライムと藻類', v: '大気からの汚れと日射→殺菌剤の注入と定期清掃', color: '#2E7D32' },
        { k: 'レジオネラ属菌', v: '温水と生物膜の存在→1年以内ごとの冷却塔清掃', color: '#D32F2F' },
      ]}
      note="⚠「水質管理を省略してよい」は誤り。冷却水の汚れは直接COP低下と消費電力増加につながる"
    />
  )),
  ...entry(T_noise_control, () => (
    <SpecTable
      title="空気調和設備の騒音対策"
      head={['対策', '内容と効果']}
      rows={[
        { k: '風速を下げる', v: 'ダクト断面を大きくする（騒音は風速の5〜6乗に比例）', color: '#1E5FBE' },
        { k: '消音装置', v: '消音チャンバや消音エルボでダクト系の伝搬音を低減', color: '#2E7D32' },
        { k: '振動絶縁', v: 'たわみ継手と防振支持で固体伝搬音を遮断', color: '#E65100' },
      ]}
      note="⚠「風速を上げれば騒音が減る」は正反対。ダンパの絞りすぎも騒音源になる"
    />
  )),
  ...entry(T_valve_2way_3way, () => <ValveTypeCompare />),
  ...entry(T_load_thermal_mass, () => (
    <SpecTable
      title="熱負荷計算における蓄熱の影響"
      head={['要素', '蓄熱の影響と計算上の扱い']}
      rows={[
        { k: '外壁・屋根の貫流熱', v: '時間遅れと振幅の減衰→実効温度差(ETD)を用いる', color: '#1E5FBE' },
        { k: '窓からの日射熱', v: '躯体に蓄えられ遅れて現れる→蓄熱応答係数を乗じる', color: '#E65100' },
        { k: '内部発熱', v: '照明等の熱も一部が蓄熱→負荷係数で時間分布を考慮', color: '#2E7D32' },
      ]}
      note="⚠「蓄熱の考慮は不要」は誤り。日射負荷のピークは日射そのもののピークより遅れて現れる"
    />
  )),
  ...entry(T_reheat_vs_vav, () => (
    <SpecTable
      title="CAV再熱方式とVAV方式の違い"
      head={['方式', '特徴']}
      rows={[
        { k: '再熱方式（CAV）', v: '風量一定＋再熱でゾーン温度調整。搬送動力は削減されない', color: '#D32F2F' },
        { k: 'VAV方式', v: '負荷に応じて風量を絞る。搬送動力を削減できる', color: '#1E5FBE' },
        { k: '再熱の欠点', v: '冷却・再加熱の同時発生による熱損失がある', color: '#E65100' },
      ]}
      note="⚠「再熱方式がVAVより搬送動力削減に優れる」は誤り"
    />
  )),
  ...entry(T_vav_min_flow, () => (
    <SpecTable
      title="VAV方式の最小風量設定の考え方"
      head={['要素', '内容']}
      rows={[
        { k: '設定要素', v: '必要換気量・コールドドラフト防止・気流分布を考慮', color: '#1E5FBE' },
        { k: '過小設定の弊害', v: '温度むら・気流分布の悪化のリスク', color: '#D32F2F' },
      ]}
      note="⚠「常にゼロが最も省エネ」は誤り。換気・気流の確保が優先される"
    />
  )),
  ...entry(T_double_duct, () => <DualDuctFlow />),
  ...entry(T_floor_unit_ac, () => (
    <SpecTable
      title="各階ユニット方式（各階空調機方式）の要点"
      head={['項目', '内容']}
      rows={[
        { k: '構成', v: '各階に小型AHU等を分散配置する', color: '#1E5FBE' },
        { k: '利点', v: '階ごとの個別運転が容易', color: '#2E7D32' },
        { k: '欠点', v: '各階に機械室スペースが必要→貸室面積が減少', color: '#E65100' },
      ]}
      note="⚠「中央機械室にまとめる」はセントラル方式の説明であり誤り"
    />
  )),
  ...entry(T_induction_unit, () => <InductionUnitSection />),
  ...entry(T_underfloor_supply, () => <UnderfloorAirSection />),
  ...entry(T_task_ambient, () => (
    <ComparePanel
      left={{ head: 'メリット', items: ['個別の快適性が向上する', 'アンビエント条件を緩和できる', '緩和分だけ省エネになりやすい'] }}
      right={{ head: 'デメリット', items: ['個別制御機器が増える', '初期コストが増加しやすい', '必ず設備費が低くなるとは限らない'] }}
      note="⚠「必ず設備コストが低くなる」は誤り"
    />
  )),
  ...entry(T_pmv_ppd, () => <PMVCurve />),
  ...entry(T_cold_draft, () => <ColdDraftSection />),
  ...entry(T_stratified_ac, () => (
    <DisplacementVentSection
      title="大空間の成層空調（温度成層方式）"
      note="居住域のみを効率的に空調し、上部空間との温度差を許容する。暖房では低所吹出しで暖気の上昇を抑え、空間全体を空調する方式より省エネに有利"
    />
  )),

  // ---- ダクト・ダンパー・気流 ----
  ...entry(T_duct_design_method, () => (
    <SpecTable
      title="ダクト設計法の比較"
      head={['設計法', '考え方と特徴']}
      rows={[
        { k: '等摩擦損失法', v: '単位長さ当たりの損失を一定にする。簡便で最も一般的', color: '#1E5FBE' },
        { k: '等速法', v: 'ダクト内風速を一定にする。工場の排気ダクト等', color: '#2E7D32' },
        { k: '静圧再取得法', v: '分岐後の静圧を揃える。大規模系統でバランスが良い', color: '#E65100' },
      ]}
      note="⚠「上流ほど風速が小さい」は逆。等摩擦損失法では上流ほど風速が高く末端ほど低くなる"
    />
  )),
  ...entry(T_damper_types_fuse, () => (
    <SpecTable
      title="ダンパの種類と作動温度"
      head={['種類', '作動の要因']}
      rows={[
        { k: '防火ダンパ（FD・一般空調）', v: '温度ヒューズの溶断（72℃）', color: '#D32F2F' },
        { k: '防火ダンパ（厨房排気）', v: '温度ヒューズの溶断（120℃）', color: '#E65100' },
        { k: '防煙ダンパ（SD）', v: '煙感知器との連動（温度ヒューズによらない）', color: '#1E5FBE' },
      ]}
      note="⚠「流れを維持する装置」は誤り。火災時にダクトを遮断することが防火ダンパの役割"
    />
  )),
  ...entry(T_airflow_terms, () => (
    <SpecTable
      title="気流に関する用語の整理"
      head={['用語', '内容']}
      rows={[
        { k: '誘引作用', v: '一次空気が周囲空気を巻き込む。誘引比の大きい吹出口が有利', color: '#1E5FBE' },
        { k: '到達距離（拡散半径）', v: '吹出気流が届く距離。吹出口の配置間隔に関わる', color: '#2E7D32' },
        { k: 'コールドドラフト', v: '冷えた空気が下降する現象。窓下の放熱器設置等で対策', color: '#D32F2F' },
      ]}
      note="⚠ 巻き込み拡散は誘引作用であってコールドドラフトではない。居住域の気流速度は0.5m/s以下が目安"
    />
  )),
  ...entry(T_vent_calc_elements, () => (
    <SpecTable
      title="必要換気量の算定要素"
      head={['記号', '意味・代表値']}
      rows={[
        { k: 'Ci（室内許容濃度）', v: 'CO2で1000ppm', color: '#D32F2F' },
        { k: 'Co（外気中の濃度）', v: 'CO2で400ppm程度（ゼロとはしない）', color: '#1E5FBE' },
        { k: 'M（1人当たり発生量）', v: 'CO2で約0.02m3/h。1人当たり約30m3/hが導かれる', color: '#2E7D32' },
      ]}
      note="⚠「外気濃度をゼロとする」は誤り"
    />
  )),
  ...entry(T_smoke_exhaust_spec, () => (
    <SpecTable
      title="排煙設備の主な要求性能"
      head={['項目', '基準']}
      rows={[
        { k: '排煙機の耐熱性能', v: '280℃で30分間の運転（告示による性能規定）', color: '#D32F2F' },
        { k: '排煙風量', v: '防煙区画1m2当たり毎分1m3以上（毎分120m3以上）', color: '#E65100' },
        { k: '電源', v: '予備電源（非常電源）で停電時も運転継続', color: '#1E5FBE' },
      ]}
      note="⚠「一般空調用と同等でよい」は誤り。高温の煙を扱うため耐熱と非常電源が必須"
    />
  )),
  ...entry(T_pressure_room, () => <PressureRoomSection />),
  ...entry(T_auto_control_action, () => (
    <SpecTable
      title="自動制御動作（オンオフ・P・PID）の比較"
      head={['動作', '特徴と課題']}
      rows={[
        { k: 'オンオフ動作', v: '構成が単純で安価。ハンチングと機器の摩耗が課題', color: '#D32F2F' },
        { k: '比例動作（P）', v: '偏差に比例した操作量。定常偏差(オフセット)が残る', color: '#E65100' },
        { k: 'PID動作', v: '積分(I)でオフセットを除去、微分(D)で応答性向上', color: '#2E7D32' },
      ]}
      note="⚠「オンオフ動作は精度が高い」「P動作のみでオフセットが生じない」はいずれも誤り。精密制御にはPI/PIDを用いる"
    />
  )),
  ...entry(T_duct_speed_class, () => (
    <ThresholdCompare labelA="低速ダクト" valueA={15} labelB="高速ダクト" valueB={15} unit="m/s"
      title="低速ダクトと高速ダクトの区分"
      note="低速ダクトは概ね15m/s未満、高速ダクトは概ね15m/s以上（断面縮小できるが動力・騒音は増加）。「低速ダクトが15m/s以上」は誤り"
    />
  )),
  ...entry(T_duct_aspect, () => <DuctAspectCompare />),
  ...entry(T_duct_local_loss, () => (
    <SpecTable
      title="ダクトの局部抵抗の要点"
      head={['項目', '内容']}
      rows={[
        { k: '局部抵抗の算定', v: '局部抵抗＝ζ（局部抵抗係数）×動圧', color: '#1E5FBE' },
        { k: '急拡大部', v: '損失が大きい（緩やかなテーパーで低減できる）', color: '#D32F2F' },
        { k: 'ガイドベーン', v: 'エルボの乱れを抑制し損失を低減する', color: '#2E7D32' },
      ]}
      note="⚠「拡大部は配慮不要」は誤り。急拡大部は急縮小部より損失が大きい"
    />
  )),
  ...entry(T_spiral_duct, () => (
    <SpecTable
      title="スパイラルダクト（丸ダクト）の特徴"
      head={['項目', '内容']}
      rows={[
        { k: '表面積', v: '同一断面積で矩形より小さい→材料費・保温材を削減', color: '#2E7D32' },
        { k: '強度', v: 'はぜによる補強効果がある', color: '#1E5FBE' },
        { k: '占有スペース', v: '天井懐が浅い場合は矩形の方が有利なこともある', color: '#E65100' },
      ]}
      note="⚠「常に矩形より小さくできる」は誤り"
    />
  )),
  ...entry(T_flex_duct, () => (
    <SpecTable
      title="フレキシブルダクトの使用上の留意点"
      head={['項目', '内容']}
      rows={[
        { k: '構造', v: '可とう性あり（アルミ箔＋らせん心線）', color: '#1E5FBE' },
        { k: '用途', v: '局所的な取合い（短区間）に限定する', color: '#2E7D32' },
        { k: '欠点', v: '長すぎ・曲げすぎで圧力損失が増大する', color: '#D32F2F' },
      ]}
      note="⚠「主ダクト全区間に使用が標準」は誤り"
    />
  )),
  ...entry(T_fire_damper_op, () => <FireDamperStates />),
  ...entry(T_vd_types, () => (
    <SpecTable
      title="風量調整ダンパー（VD）の種類と留意点"
      head={['項目', '内容']}
      rows={[
        { k: '単葉', v: '小断面向け', color: '#1E5FBE' },
        { k: '多翼（対向翼・平行翼）', v: '大断面向け。対向翼型は線形性に優れ風量制御に適する', color: '#2E7D32' },
        { k: '調整後', v: '角度をロック機構で固定しずれを防ぐ', color: '#E65100' },
      ]}
      note="⚠「固定不要・ずれても問題ない」は誤り"
    />
  )),
  ...entry(T_flex_joint, () => (
    <SpecTable
      title="たわみ継手（キャンバス継手）の要点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '送風機振動の遮断（振動絶縁）', color: '#1E5FBE' },
        { k: '材質', v: '難燃・不燃布（グラスクロス等）', color: '#2E7D32' },
        { k: '施工', v: '適度なたるみを持たせる（張った状態は不可）', color: '#E65100' },
      ]}
      note="⚠「防火区画貫通部で防火ダンパーの代替に使用可」は誤り"
    />
  )),
  ...entry(T_duct_silencer, () => (
    <SpecTable
      title="ダクト系の消音（騒音対策）"
      head={['対策', '内容']}
      rows={[
        { k: '消音エルボ・消音ボックス', v: '吸音材で気流音を減衰させる', color: '#1E5FBE' },
        { k: '多孔質吸音材', v: '高周波音に有効。低周波音は減衰しにくい', color: '#E65100' },
        { k: '発生源対策', v: '低騒音形送風機の選定も有効', color: '#2E7D32' },
      ]}
      note="⚠「低周波音に特に高い効果」は誤り。多孔質吸音材は高周波音向き"
    />
  )),
  ...entry(T_fire_partition_duct, () => (
    <SpecTable
      title="ダクトが防火区画を貫通する部分の処理"
      head={['項目', '内容']}
      rows={[
        { k: '防火ダンパー', v: '区画面に近接して設置する', color: '#D32F2F' },
        { k: 'すき間', v: '不燃材料（モルタル等）で充填する', color: '#1E5FBE' },
        { k: '点検口', v: 'ダンパー近傍の点検可能な位置に設置する', color: '#2E7D32' },
      ]}
      note="⚠「点検口位置に制約はない」は誤り"
    />
  )),
  ...entry(T_ventilation_types_123, () => <VentilationMethodTypes />),
  ...entry(T_vent_requirement_concept, () => (
    <SpecTable
      title="必要換気量の考え方（用途別）"
      head={['用途', '算定方法']}
      rows={[
        { k: 'シックハウス対策', v: '居室0.5回/h以上', color: '#1E5FBE' },
        { k: '一般居室', v: 'CO2濃度基準による算定', color: '#2E7D32' },
        { k: '火気使用室', v: '理論排ガス量等による専用算定', color: '#D32F2F' },
      ]}
      note="⚠「用途にかかわらず一律」は誤り"
    />
  )),
  ...entry(T_co2_concentration, () => (
    <ThresholdCompare labelA="室内基準値" valueA={1000} labelB="外気濃度" valueB={400} unit="ppm"
      title="室内CO2濃度の基準と外気濃度"
      note="室内基準値は1,000ppm以下（建築物衛生法）、外気濃度は概ね400〜450ppmで室内基準値より低い。「外気の方が高い」は誤り"
    />
  )),
  ...entry(T_sickhouse_vent, () => (
    <SpecTable
      title="シックハウス対策に係る換気設備"
      head={['項目', '内容']}
      rows={[
        { k: '法定基準', v: '居室に常時換気（24時間換気）の設置義務', color: '#D32F2F' },
        { k: '目的', v: 'ホルムアルデヒド等の継続的な排出・希釈', color: '#1E5FBE' },
        { k: '算定要素', v: '床面積・気積（天井高さ）', color: '#2E7D32' },
      ]}
      note="⚠「特別な時間帯のみ稼働」は誤り。常時稼働が原則"
    />
  )),
  ...entry(T_parking_vent, () => (
    <SpecTable
      title="屋内駐車場の換気設備"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: 'CO濃度を基準以下に維持する', color: '#D32F2F' },
        { k: '制御', v: 'CO検知器連動の台数・回転数制御', color: '#1E5FBE' },
        { k: '計画', v: '車路形状・気流の死角に配慮（誘引誘導気流方式等）', color: '#2E7D32' },
      ]}
      note="⚠「床面積のみで一律算定、気流の偏りは考慮不要」は誤り"
    />
  )),
  ...entry(T_kitchen_exhaust, () => (
    <SpecTable
      title="厨房排気設備の要点"
      head={['項目', '内容']}
      rows={[
        { k: 'グリスフィルタ', v: '油分を捕集。定期清掃・交換が必須', color: '#E65100' },
        { k: '排気ダクト', v: '油分蓄積による火災リスクがあり定期清掃が重要', color: '#D32F2F' },
        { k: '防火配慮', v: '一般排気ダクトより厳しい基準が求められることが多い', color: '#1E5FBE' },
      ]}
      note="⚠「清掃・交換は不要」は誤り"
    />
  )),
  ...entry(T_pressurization_smoke, () => (
    <SpecTable
      title="特別避難階段附室の加圧防煙システム"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '附室・階段室を廊下側より高圧に保ち煙の侵入を防止', color: '#1E5FBE' },
        { k: '給気量', v: '漏気バランス＋扉開放時の通過風速を考慮', color: '#2E7D32' },
        { k: '圧力差の上限', v: '扉の開放操作力に配慮が必要', color: '#E65100' },
      ]}
      note="⚠「圧力差は大きいほど良い」は誤り。避難障害のリスクがある"
    />
  )),
  ...entry(T_smoke_opening_spec, () => (
    <SpecTable
      title="排煙口の基本仕様"
      head={['項目', '内容']}
      rows={[
        { k: '設置高さ', v: '手動開放装置は床上0.8〜1.5m程度', color: '#1E5FBE' },
        { k: '配置', v: '防煙区画各部から水平距離概ね30m以下', color: '#2E7D32' },
        { k: '開閉', v: '平常時は閉鎖、火災時は感知器連動または手動で開放', color: '#D32F2F' },
      ]}
      note="⚠「常時開放・火災時閉鎖」は誤り（逆）"
    />
  )),
  ...entry(T_stack_effect, () => <StackEffectSection />),
  ...entry(T_duct_insulation_necessity, () => (
    <SpecTable
      title="ダクトの断熱（保温）工事の要否"
      head={['区間', '保温の要否と理由']}
      rows={[
        { k: '非空調の天井裏を通る還気ダクト', v: '必要（結露と熱損失のおそれ）', color: '#D32F2F' },
        { k: '空調された天井チャンバ内', v: '省略できる場合がある（周囲との温度差が小さい）', color: '#2E7D32' },
        { k: '屋外に露出する部分', v: '必要（温度差と雨水の影響のため防水も）', color: '#1E5FBE' },
      ]}
      note="⚠「還気ダクトは一切不要」は誤り。周囲との温度差があれば保温と防湿が必要（冷房時の結露が最大の懸念）"
    />
  )),

  // ---- 空調機・フィルタ・加湿器 ----
  ...entry(T_ahu_arrangement, () => (
    <SpecTable
      title="AHUの機器配置（ブローズルー・ドローズルー）"
      head={['方式', '構成']}
      rows={[
        { k: 'ブローズルー方式', v: '送風機→コイルの順（送風機がコイル上流）', color: '#1E5FBE' },
        { k: 'ドローズルー方式', v: 'コイル→送風機の順（送風機がコイル下流）どちらも一般的', color: '#2E7D32' },
        { k: '送風機発熱', v: '負荷計算上考慮すべき要素の一つ', color: '#E65100' },
      ]}
      note="⚠「必ず上流配置」は誤り。両方式とも実務で採用される"
    />
  )),
  ...entry(T_coil_heat_transfer, () => (
    <SpecTable
      title="空気調和機の冷温水コイルの伝熱性能"
      head={['項目', '内容']}
      rows={[
        { k: '列数↑・フィンピッチ↓', v: '伝熱面積は増すが通風抵抗も増える', color: '#1E5FBE' },
        { k: '通過風速過大', v: 'キャリーオーバー（水滴飛散）のリスク', color: '#D32F2F' },
        { k: '対向流', v: '並行流より平均温度差が大きく伝熱性能で有利', color: '#2E7D32' },
      ]}
      note="⚠「並行流の方が有利」は誤り"
    />
  )),
  ...entry(T_filter_test_methods, () => (
    <SpecTable
      title="エアフィルタの性能評価法の使い分け"
      head={['評価法', '対象']}
      rows={[
        { k: '質量法', v: '粗じん用フィルタ向け（大粒径）', color: '#1E5FBE' },
        { k: '比色法', v: '中性能フィルタ向け（大気じん）', color: '#2E7D32' },
        { k: '計数法（DOP法）', v: '高性能フィルタ（HEPA等）向け（微小粒径）', color: '#E65100' },
      ]}
      note="⚠「試験方法にかかわらず同一の数値」は誤り"
    />
  )),
  ...entry(T_hepa_filter, () => (
    <FlowSteps
      title="HEPAフィルタの運用（多段ろ過）"
      steps={[
        { label: '粗じん用\nフィルタ', sub: '大粒径を除去' },
        { label: '中性能\nフィルタ', sub: '大気じんを除去' },
        { label: 'HEPA\nフィルタ', sub: '0.3μmで99.97%以上' },
      ]}
      note="プレフィルタでHEPAの目詰まりを抑制し長寿命化する。「単独使用が最も経済的」は誤り"
    />
  )),
  ...entry(T_eliminator, () => (
    <SpecTable
      title="空気調和機のエリミネータ（気水分離器）"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '水滴の同伴（キャリーオーバー）を防止する', color: '#1E5FBE' },
        { k: '構造', v: '屈曲板（ルーバー状）で気流を蛇行させ水滴を分離', color: '#2E7D32' },
        { k: '限界', v: '過大風速になると分離性能が低下する', color: '#E65100' },
      ]}
      note="⚠「粉じん・ウイルスも捕集しエアフィルタの代替可」は誤り"
    />
  )),
  ...entry(T_drain_pan_piping, () => (
    <SpecTable
      title="冷却コイルのドレン（結露水）配管"
      head={['項目', '要求']}
      rows={[
        { k: 'トラップ', v: '必ず設ける（臭気と害虫の侵入防止）', color: '#D32F2F' },
        { k: '封水深', v: '機外静圧に応じた深さ（負圧による破封を防ぐ）', color: '#1E5FBE' },
        { k: '勾配', v: '1/100以上の下り勾配（滞留と逆流を防ぐ）', color: '#2E7D32' },
        { k: 'ドレンパン位置', v: '冷却コイルの直下に設置する', color: '#E65100' },
      ]}
      note="⚠「トラップ不要で直接接続してよい」「コイルから離して設置」はいずれも誤り"
    />
  )),
  ...entry(T_dew_proofing, () => (
    <SpecTable
      title="空気調和機・ダクトの防露（結露防止）対策"
      head={['項目', '内容']}
      rows={[
        { k: '基本', v: '冷風ダクト・AHU外表面に断熱（保温）を施す', color: '#1E5FBE' },
        { k: '熱橋部', v: '吊り金物・フランジ等は局部結露のリスクがあり配慮が必要', color: '#D32F2F' },
        { k: '保温厚さ', v: '周囲の温湿度条件（露点温度）に応じて設計する', color: '#2E7D32' },
      ]}
      note="⚠「厚さは一律でよい」は誤り"
    />
  )),
  ...entry(T_desiccant_system, () => (
    <FlowSteps
      title="デシカント（除湿）空調システムの仕組み"
      steps={[
        { label: '外気', sub: '取入れ' },
        { label: '除湿ロータ\n(処理側)', sub: '吸着剤が水分を吸着' },
        { label: '再生側', sub: '60〜80℃の温風で加熱再生' },
        { label: '給気', sub: '冷却して室内へ' },
      ]}
      note="吸着剤単独で潜熱処理が可能（必ず冷却コイルによる除湿が必要という記述は誤り）。再生熱源は未利用熱の活用に適する"
    />
  )),

  // ---- 配管・保温・バルブ ----
  ...entry(T_expansion_tank, () => (
    <SpecTable
      title="膨張タンクの比較"
      head={['方式', '特徴']}
      rows={[
        { k: '開放式', v: '系統の最高位置より上に設置。空気混入による腐食のおそれ', color: '#1E5FBE' },
        { k: '密閉式', v: '機械室等任意の位置に設置可。窒素ガス室で膨張水を吸収', color: '#2E7D32' },
        { k: '共通事項', v: '安全弁を設け異常圧力の逃がし経路を確保する', color: '#E65100' },
      ]}
      note="⚠「密閉式は必ず最上部」は誤り。空気混入による腐食は開放式の欠点"
    />
  )),
  ...entry(T_pump_series_parallel, () => <PumpSeriesParallelCompare />),
  ...entry(T_pipe_system_3way, () => <PipeSystemThreeWay />),
  ...entry(T_pipe_material_sgp, () => (
    <SpecTable
      title="空調配管材料の使い分け（SGP）"
      head={['材料', '用途']}
      rows={[
        { k: 'SGP（黒管）', v: '一般配管用（比較的低圧の蒸気・水・空気）', color: '#1E5FBE' },
        { k: 'SGP（白管・亜鉛めっき）', v: '給水・給湯等の防食用途', color: '#2E7D32' },
        { k: '高圧蒸気', v: 'SGPでは不足→STPG等の高強度規格が必要', color: '#D32F2F' },
      ]}
      note="⚠「あらゆる高圧蒸気に使用できる」は誤り"
    />
  )),
  ...entry(T_pipe_material_cu_ss, () => (
    <SpecTable
      title="銅管・ステンレス鋼管の適用上の注意点"
      head={['項目', '内容']}
      rows={[
        { k: '銅管', v: '加工性・耐食性に優れる（冷媒配管・給湯配管）', color: '#E65100' },
        { k: '異種金属接触腐食', v: '銅と鋼の接続部には絶縁継手が必要', color: '#D32F2F' },
        { k: 'ステンレス鋼管', v: '塩化物イオンでSCCのリスク。保温材選定に留意', color: '#1E5FBE' },
      ]}
      note="⚠「アンモニア冷媒に銅管を優先使用」は誤り。銅はアンモニアと反応し腐食する"
    />
  )),
  ...entry(T_insulation_material, () => (
    <SpecTable
      title="空調配管・ダクトの保温材の種類と特性"
      head={['材料', '特性']}
      rows={[
        { k: 'グラスウール', v: '安価で広く使用される', color: '#1E5FBE' },
        { k: 'ロックウール', v: '耐熱温度が高い', color: '#2E7D32' },
        { k: '発泡プラスチック系', v: '透湿性が低く防露性は良いが耐熱温度は低め', color: '#E65100' },
        { k: '含水時', v: '熱伝導率が上昇し断熱性能が低下する', color: '#D32F2F' },
      ]}
      note="⚠「湿っても性能は変化しない」は誤り。防湿層の重要性の根拠になる"
    />
  )),
  ...entry(T_expansion_joint, () => (
    <SpecTable
      title="配管の伸縮継手の施工要点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '熱膨張・収縮による変位を吸収する', color: '#1E5FBE' },
        { k: '方式例', v: 'ベローズ形（蛇腹状金属薄板）等', color: '#2E7D32' },
        { k: '必須条件', v: '両側に固定点（アンカー）とガイドを設置する', color: '#D32F2F' },
      ]}
      note="⚠「固定点・ガイドは不要」は誤り。設けないと変位が継手部に集中せず破損の原因となる"
    />
  )),
  ...entry(T_vibration_joint, () => (
    <SpecTable
      title="配管の防振継手（フレキシブルジョイント）"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '機器の運転振動が配管に伝わることを抑制する', color: '#1E5FBE' },
        { k: '材質', v: 'ゴム製・ステンレスベローズ製等', color: '#2E7D32' },
        { k: '支持', v: '継手のみに配管自重を負担させない', color: '#E65100' },
      ]}
      note="⚠「耐震継手と同等の性能」は誤り。地震時の耐震措置は別途検討が必要"
    />
  )),
  ...entry(T_balance_valve, () => (
    <SpecTable
      title="空調配管のバランス弁の基本"
      head={['弁', '内容']}
      rows={[
        { k: '手動バランス弁', v: '各系統の流量配分を調整する', color: '#1E5FBE' },
        { k: '定流量弁', v: '差圧変動があっても設定流量を維持する', color: '#2E7D32' },
        { k: '開度と流量', v: '絞ると流量は減少、開くと流量は増加する', color: '#E65100' },
      ]}
      note="⚠「絞るほど流量増加」は誤り（逆の関係）"
    />
  )),
  ...entry(T_diff_pressure_valve, () => (
    <SpecTable
      title="空調配管系の差圧制御弁の役割"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '往き・還り管間の差圧を一定に維持する', color: '#1E5FBE' },
        { k: '変流量系統', v: '二方弁閉止時の差圧上昇をバイパスで吸収する', color: '#2E7D32' },
        { k: '効果', v: '末端機器の過大差圧・キャビテーションを防止する', color: '#E65100' },
      ]}
      note="⚠「変流量制御には適用できない」は誤り。むしろ必須の機器"
    />
  )),
  ...entry(T_diff_pressure_bypass, () => (
    <SpecTable
      title="変流量配管系の差圧バイパス弁の動作"
      head={['状態', '動作']}
      rows={[
        { k: '通常時', v: '差圧が設定値以下のため閉止又は絞り', color: '#1E5FBE' },
        { k: '差圧過大時', v: '負荷側弁閉止等で開いてバイパス流量を確保', color: '#D32F2F' },
        { k: '効果', v: 'ポンプの過熱運転・締切運転を防止する', color: '#2E7D32' },
      ]}
      note="⚠「通常時も常時全開」は誤り"
    />
  )),
  ...entry(T_pipe_slope, () => (
    <SpecTable
      title="空調用冷温水配管の勾配の考え方"
      head={['項目', '内容']}
      rows={[
        { k: '空気滞留の弊害', v: '循環不良・騒音・局部腐食の原因になる', color: '#D32F2F' },
        { k: '対策', v: '適切な勾配＋高所にエア抜き弁、低所にドレン弁', color: '#1E5FBE' },
      ]}
      note="⚠「水平配管が原則で勾配は不可」は誤り"
    />
  )),
  ...entry(T_seismic_support, () => (
    <SpecTable
      title="空調配管・ダクトの耐震支持"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '地震時の振れ・破損・脱落を防止する', color: '#1E5FBE' },
        { k: '区分基準', v: '重量・口径・設置階等に応じて設計する', color: '#2E7D32' },
        { k: '可とう性継手部', v: '変位が大きくなりやすく配慮が必要', color: '#D32F2F' },
      ]}
      note="⚠「可とう性継手箇所は耐震上配慮不要」は誤り"
    />
  )),
  ...entry(T_vapor_barrier_insulation, () => (
    <SpecTable
      title="空調配管の保温施工における防湿層"
      head={['配管の種類', '防湿層の位置と理由']}
      rows={[
        { k: '冷水・冷媒の配管', v: '保温材の外側（外気側から水蒸気が侵入するため）', color: '#1E5FBE' },
        { k: '温水・蒸気の配管', v: '原則として不要（管側が高温で結露しない）', color: '#E65100' },
        { k: '共通の要点', v: '継目と貫通部を連続させ局部的な結露を防ぐ', color: '#2E7D32' },
      ]}
      note="⚠「防湿層を保温材の内側に」は誤り。保温材が濡れれば断熱性能は失われる"
    />
  )),
  ...entry(T_water_quality_open_closed, () => (
    <SpecTable
      title="開放式・密閉式配管の水質管理"
      head={['方式', '大気接触と腐食リスク']}
      rows={[
        { k: '開放式', v: '常に大気と接触し、溶存酸素腐食が進行しやすい', color: '#D32F2F' },
        { k: '密閉式', v: '補給水を除きほぼ接触なし。腐食は緩やか', color: '#1E5FBE' },
        { k: '管理の要点', v: '大気に触れる系統ほど水質管理の頻度を高める', color: '#2E7D32' },
      ]}
      note="⚠「開放式は管理の必要性が低い」は正反対。密閉式でも補給水量の監視は必要"
    />
  )),
  ...entry(T_brine_usage, () => (
    <SpecTable
      title="不凍液（ブライン）使用時の留意点"
      head={['物性', '水との比較と設備への影響']}
      rows={[
        { k: '粘度', v: '水より高い→摩擦損失と搬送動力が増える', color: '#D32F2F' },
        { k: '比熱', v: '水より小さい→同じ熱量を運ぶのに流量が増える', color: '#E65100' },
        { k: '凍結温度・濃度', v: '濃度により変化→濃度管理と定期測定が必要', color: '#1E5FBE' },
      ]}
      note="⚠「搬送動力が小さくなる」は誤り。比熱低下による流量増加も見落としやすい"
    />
  )),
  ...entry(T_legionella, () => (
    <SpecTable
      title="冷却塔のレジオネラ症対策"
      head={['項目', '内容']}
      rows={[
        { k: '循環水温', v: '概ね25〜37℃でレジオネラ属菌の繁殖至適温度域に該当', color: '#D32F2F' },
        { k: '対策', v: '定期清掃（法定：年1回以上）・水質検査・薬剤処理', color: '#2E7D32' },
        { k: 'ドリフト（飛散水）', v: '周辺環境への感染リスクに注意する', color: '#E65100' },
      ]}
      note="⚠「特段の管理不要」は誤り"
    />
  )),
  ...entry(T_blow_down, () => (
    <SpecTable
      title="冷却水系統のブローダウンと水質管理"
      head={['項目', '内容']}
      rows={[
        { k: '補給水量', v: '蒸発分＋飛散分＋ブローダウン分の合計', color: '#1E5FBE' },
        { k: '濃縮倍率↑', v: '補給水・ブローダウン量↓、スケール・腐食リスク↑', color: '#D32F2F' },
        { k: '薬剤処理', v: 'スライム・腐食抑制の補助であり塩類除去はできない', color: '#2E7D32' },
      ]}
      note="⚠ ブローダウンと薬剤処理の併用が基本。薬剤のみで塩類濃縮に対応できるとするのは誤り"
    />
  )),
  ...entry(T_slime_control, () => (
    <SpecTable
      title="冷却水のスライムコントロール（薬品注入）"
      head={['項目', '内容']}
      rows={[
        { k: 'スライム', v: '微生物繁殖による付着物。伝熱低下・閉塞のおそれ', color: '#D32F2F' },
        { k: '薬剤', v: '酸化系・非酸化系を使い分ける', color: '#1E5FBE' },
        { k: '物理的対策', v: '充填材・水槽の定期清掃も有効', color: '#2E7D32' },
      ]}
      note="⚠「一度注入すれば半永久的に持続」は誤り。定期補充・濃度管理が必要"
    />
  )),
  ...entry(T_outdoor_pipe_freeze, () => (
    <SpecTable
      title="屋外配管等の凍結防止対策"
      head={['項目', '内容']}
      rows={[
        { k: '基本対策', v: '保温（断熱）＋凍結防止ヒーターの併用', color: '#1E5FBE' },
        { k: '制御', v: 'サーモスタットで外気温度と連動させる', color: '#2E7D32' },
        { k: '長期休止時', v: '水抜き等の追加対策を検討する', color: '#E65100' },
      ]}
      note="⚠「ヒーターがあれば保温は不要」は誤り。両者の併用が前提"
    />
  )),
  ...entry(T_coil_freeze_protection, () => (
    <SpecTable
      title="空調機コイルの凍結防止対策"
      head={['対策', '内容']}
      rows={[
        { k: '外気ダンパ全閉インタロック', v: '停止時に自動で全閉し送風機停止と連動', color: '#1E5FBE' },
        { k: '凍結防止サーモスタット', v: '概ね3〜5℃の低温を検知して停止させる', color: '#2E7D32' },
        { k: '通水継続または水抜き', v: 'ポンプ運転継続か配管内の排水で対応', color: '#E65100' },
      ]}
      note="⚠「外気ダンパ全開固定が有効」は正反対。停止中こそ凍結リスクが高い"
    />
  )),
  ...entry(T_primary_secondary_pump, () => (
    <BranchSystemFlow
      title="一次・二次ポンプ方式の系統図"
      source={{ label: '熱源機群(一次側)', sub: '定流量運転' }}
      mainLabel="バイパス管（デカップリングヘッダー）"
      branches={[{ label: '空調機①(二次)' }, { label: 'FCU群(二次)' }]}
      note="一次ポンプは定流量、二次ポンプは変流量制御（インバーター等）。「一次と二次は常に同一流量」は方式の趣旨に反し誤り"
    />
  )),
  ...entry(T_header_system, () => (
    <SpecTable
      title="熱源機器のヘッダー方式配管"
      head={['項目', '内容']}
      rows={[
        { k: '構成', v: '複数機器を共通ヘッダーに接続する', color: '#1E5FBE' },
        { k: '利点', v: '任意の組合せで運転可能。保守点検時も他系統を継続', color: '#2E7D32' },
        { k: '欠点', v: '配管構成が複雑になりやすい', color: '#E65100' },
      ]}
      note="⚠「すべて常に同時運転が必須」は誤り。方式の趣旨に反する"
    />
  )),
  ...entry(T_reverse_return, () => <ReverseReturnSection />),
  ...entry(T_pump_curve, () => <PumpCurve title="空調用冷温水ポンプの特性曲線（揚程-流量曲線）" />),
  ...entry(T_affinity_law, () => <AffinityLawChart />),
  ...entry(T_refrig_pipe_construction, () => (
    <SpecTable
      title="冷媒配管の施工要点"
      head={['項目', '内容']}
      rows={[
        { k: '吸込み配管', v: '圧縮機へ向かう勾配で油戻りを確保する', color: '#1E5FBE' },
        { k: '長い立ち上がり', v: 'Uトラップ（オイルトラップ）を設置する', color: '#2E7D32' },
        { k: '液配管', v: 'フラッシュガス発生を避ける施工配慮をする', color: '#E65100' },
      ]}
      note="⚠「油戻りはガス流速のみで決まる」は誤り。勾配・トラップも重要"
    />
  )),
  ...entry(T_refrig_pipe_insulation, () => (
    <SpecTable
      title="冷媒配管の断熱・防露施工"
      head={['配管', '保温の目的']}
      rows={[
        { k: '吸込み配管（低温側）', v: '防露目的の保温が必要', color: '#1E5FBE' },
        { k: '吐出しガス配管（高温側）', v: '周囲より高温のため防露保温は通常不要', color: '#E65100' },
        { k: '熱橋部・多湿環境', v: '局部結露対策として防湿層等が重要', color: '#2E7D32' },
      ]}
      note="⚠「吐出し配管も低温配管同様に防露保温が不可欠」は誤り"
    />
  )),
  ...entry(T_coil_velocity_carryover, () => (
    <SpecTable
      title="冷水コイルの通過風速と結露"
      head={['項目', '内容']}
      rows={[
        { k: '過大風速', v: '水滴飛散（キャリーオーバー）のリスクが生じる', color: '#D32F2F' },
        { k: '対策', v: '許容最大風速の遵守、下流側にエリミネータ設置', color: '#2E7D32' },
      ]}
      note="⚠「風速は結露・ドレンと無関係」は誤り"
    />
  )),

  // ---- 自動制御・運用・測定 ----
  ...entry(T_bems_cycle, () => (
    <PDCACycle
      title="BEMS運用のサイクル"
      labels={['計測\n可視化', '分析\n評価', '改善', '(継続)']}
    />
  )),
  ...entry(T_fan_vibration_causes, () => (
    <SpecTable
      title="送風機の軸受・駆動系の異常振動"
      head={['原因', '主な症状と対応']}
      rows={[
        { k: '軸受の劣化', v: '金属的な異音と軸受温度上昇→グリース補給または交換', color: '#D32F2F' },
        { k: '羽根車の不釣合い', v: '回転数に同期した振動→清掃と釣合い修正', color: '#E65100' },
        { k: '軸心のずれ・ゆるみ', v: '低周波の振動と共振音→軸心調整とボルト増締め', color: '#1E5FBE' },
      ]}
      note="⚠「支障がなければ先送りしてよい」は誤り。振動の傾向管理が予防保全の基本"
    />
  )),
  ...entry(T_system_selection, () => (
    <SpecTable
      title="空気調和方式の選定における留意事項"
      head={['観点', '内容']}
      rows={[
        { k: '初期の適合性', v: '用途と負荷特性に適合させる（ゾーニング・制御方式）', color: '#1E5FBE' },
        { k: '将来の変更対応', v: '間仕切り変更や用途変更に備え、系統分けに余裕を持たせる', color: '#2E7D32' },
        { k: '更新性', v: '機器の耐用年数（15〜20年）と搬出入経路を考慮する', color: '#E65100' },
      ]}
      note="⚠「将来の変更は一切生じない」は誤り"
    />
  )),
  ...entry(T_freon_law, () => (
    <FlowSteps
      title="フロン排出抑制法：管理者の義務"
      steps={[
        { label: '簡易点検', sub: '3か月に1回以上、目視確認' },
        { label: '定期点検', sub: '一定出力以上は有資格者が実施' },
        { label: '充填・回収記録', sub: '機器ごとに作成・保存' },
      ]}
      note="点検結果の有無を問わず記録義務がある。「異常なければ記録義務なし」は誤り"
    />
  )),
  ...entry(T_boiler_safety_valve, () => (
    <FlowSteps
      title="ボイラーの安全弁の作動"
      steps={[
        { label: '最高使用圧力\n超過', sub: '' },
        { label: '自動的に開放', sub: '蒸気を放出' },
        { label: '吹止り圧力まで\n低下', sub: '' },
        { label: '自動的に閉止', sub: '手動復旧が前提ではない' },
      ]}
      note="伝熱面積等により安全弁が2個以上の場合もある。吹出し圧力は最高使用圧力以下に設定する"
    />
  )),
  ...entry(T_steam_trap, () => (
    <SpecTable
      title="蒸気トラップの役割"
      head={['機能', '内容']}
      rows={[
        { k: 'ドレン排出', v: '速やかに排出する（滞留はウォーターハンマーの原因）', color: '#1E5FBE' },
        { k: '蒸気の漏出防止', v: '蒸気は通さずドレンのみ排出する', color: '#2E7D32' },
        { k: '種類', v: '機械式（バケット・フロート）、温度式、熱力学式等', color: '#E65100' },
      ]}
    />
  )),
  ...entry(T_pressure_reducing_valve, () => (
    <FlowSteps
      title="蒸気配管の減圧弁廻りの標準構成"
      steps={[
        { label: '仕切弁', sub: '一次側' },
        { label: 'ストレーナ', sub: '異物除去' },
        { label: '減圧弁', sub: '圧力を下げる' },
        { label: '圧力計＋安全弁', sub: '二次側：過圧防止' },
      ]}
      note="バイパス弁を併設し点検時の代替経路とする。安全弁（逃がし弁）は減圧弁故障時の二次側過圧防止に必須"
    />
  )),
  ...entry(T_economizer_acid_dewpoint, () => (
    <SpecTable
      title="ボイラーのエコノマイザ（給水予熱器）の留意点"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '排ガス熱で給水を予熱しボイラー効率を向上させる', color: '#1E5FBE' },
        { k: '排ガス温度低下', v: '省エネに有効だが下げすぎに注意する', color: '#E65100' },
        { k: '酸露点以下まで低下', v: '凝縮酸性水分による低温腐食のリスクが生じる', color: '#D32F2F' },
      ]}
      note="⚠「露点以下まで下げるのが目的」は誤り"
    />
  )),
  ...entry(T_combustion_safety, () => (
    <FlowSteps
      title="ボイラーの燃焼安全装置の基本動作"
      steps={[
        { label: '点火前', sub: 'プレパージで未燃ガス排出' },
        { label: '燃焼中', sub: 'フレームアイで火炎監視' },
        { label: '失火検知', sub: '燃料供給を直ちに遮断' },
      ]}
      note="失火時も燃料供給を継続すると爆発的再点火の危険がある。「失火しても燃料供給継続」は誤り"
    />
  )),
  ...entry(T_hotwater_boiler_safety, () => (
    <SpecTable
      title="温水ボイラー・温水発生機の安全装置"
      head={['方式', '内容']}
      rows={[
        { k: '開放形膨張タンク方式', v: '逃し管に弁を設けてはならない', color: '#D32F2F' },
        { k: '密閉形膨張タンク方式', v: '逃し弁（安全弁）を設置する', color: '#1E5FBE' },
        { k: '逃し管', v: '膨張分の吸収＋安全装置の機能を兼ねる', color: '#2E7D32' },
      ]}
      note="⚠「逃し弁出口側を常時閉止」は重大事故のリスクがあり誤り"
    />
  )),
  ...entry(T_ddc_features, () => (
    <SpecTable
      title="DDC（デジタル直接制御）方式の特徴"
      head={['項目', '内容']}
      rows={[
        { k: '仕組み', v: 'マイクロプロセッサでデジタル演算処理する', color: '#1E5FBE' },
        { k: '利点', v: 'プログラム変更が容易でBEMSとの連携がしやすい', color: '#2E7D32' },
        { k: '注意点', v: 'センサー等の経年劣化・ドリフトは避けられない', color: '#E65100' },
      ]}
      note="⚠「再調整は永久に不要」は誤り"
    />
  )),
  ...entry(T_bacnet, () => (
    <FlowSteps
      title="BACnet等オープンプロトコルの意義"
      steps={[
        { label: '異メーカー間', sub: '機器・システムの相互接続' },
        { label: 'ネットワーク連携', sub: '中央監視とDDC等' },
        { label: '遠隔監視', sub: 'トレンド収集' },
      ]}
      note="「単一メーカーのみで構成」はオープン化の趣旨に反し誤り"
    />
  )),
  ...entry(T_dcv, () => (
    <SpecTable
      title="CO2濃度によるデマンド制御換気（DCV）"
      head={['条件', '制御']}
      rows={[
        { k: '人員が多い', v: 'CO2濃度上昇→外気導入量を増加', color: '#D32F2F' },
        { k: '人員が少ない', v: 'CO2濃度低下→外気導入量を削減（省エネ）', color: '#2E7D32' },
        { k: '最小換気量', v: '人員ゼロでも建材対策等で確保する', color: '#1E5FBE' },
      ]}
      note="⚠「人員が多いほど外気量を減らす」は逆"
    />
  )),
  ...entry(T_secondary_pump_staging, () => (
    <SpecTable
      title="二次ポンプ（冷温水搬送ポンプ）の台数制御"
      head={['項目', '内容']}
      rows={[
        { k: '目的', v: '負荷に応じ運転台数を増減し搬送動力を低減する', color: '#1E5FBE' },
        { k: '増段・減段', v: '時間的余裕（インターロック）でハンチングを防止', color: '#2E7D32' },
        { k: 'インバーター併用', v: '台数制御と組み合わせ高効率域で運転する', color: '#E65100' },
      ]}
      note="⚠「常に全台数運転が最も省エネ」は誤り"
    />
  )),
  ...entry(T_night_purge, () => (
    <SpecTable
      title="ナイトパージ運転の仕組み"
      head={['項目', '内容']}
      rows={[
        { k: '実施時期', v: '主に夏季の夜間〜早朝', color: '#1E5FBE' },
        { k: '効果', v: '躯体・室内の蓄熱を外気で放出し翌日の立上り負荷を軽減', color: '#2E7D32' },
        { k: '影響要因', v: '建物の熱容量、夜間外気温度と室内温度の差', color: '#E65100' },
      ]}
      note="⚠「冬季暖房負荷軽減のための運転」は誤り"
    />
  )),
  ...entry(T_preheat_precool, () => (
    <FlowSteps
      title="予冷・予熱運転の考え方"
      steps={[
        { label: '始業前', sub: '在室者がいない時間帯' },
        { label: '予冷・予熱運転', sub: '目標温度に近づける' },
        { label: '最適起動制御', sub: 'オプティマムスタート' },
      ]}
      note="立上り時は外気を絞り還気主体で早める工夫をする。「常に在室者がいる状態で実施」は誤り"
    />
  )),
  ...entry(T_zeb, () => (
    <FlowSteps
      title="ZEB化における省エネルギー技術"
      steps={[
        { label: 'パッシブ技術', sub: '断熱・気密性能の向上' },
        { label: 'アクティブ技術', sub: '高効率熱源・変流量制御等' },
        { label: '創エネルギー', sub: '太陽光発電等' },
        { label: 'ネット・ゼロ', sub: '省エネ＋創エネの組合せ' },
      ]}
      note="「創エネのみで達成可能」は誤り。省エネが前提にあってこそのネット・ゼロである"
    />
  )),
  ...entry(T_pitot_tube, () => (
    <FlowSteps
      title="ピトー管による風量測定の手順"
      steps={[
        { label: '測定点の設定', sub: '断面を等面積に分割' },
        { label: '動圧の測定', sub: '曲がりから離れた直管部で' },
        { label: '風速の算出', sub: '各点で開平後に平均' },
      ]}
      note="風速は動圧の平方根に比例する。「動圧がそのまま風速」「平均後に開平」はいずれも誤り"
    />
  )),
  ...entry(T_thermal_anemometer, () => (
    <SpecTable
      title="熱線風速計の特徴"
      head={['項目', '内容']}
      rows={[
        { k: '原理', v: '加熱線の冷却度合いから風速（大きさのみ）を検出', color: '#1E5FBE' },
        { k: '利点', v: '微風速域の測定に適する（ピトー管より高感度）', color: '#2E7D32' },
        { k: '用途', v: '吹出し口近傍、クリーンルーム等の低風速測定', color: '#E65100' },
      ]}
      note="⚠「気流の向きを標準的に判別」は誤り。多くは向きを判別できない"
    />
  )),
  ...entry(T_assmann, () => (
    <SpecTable
      title="アスマン通風乾湿計の原理"
      head={['項目', '内容']}
      rows={[
        { k: '原理', v: '乾球・湿球の指示差から相対湿度を算出する', color: '#1E5FBE' },
        { k: '湿球', v: '水分蒸発による温度低下を利用する', color: '#2E7D32' },
        { k: '通風', v: '規定速度（概ね2.5m/s以上）を与えて精度を確保する', color: '#E65100' },
      ]}
      note="⚠「通風速度にかかわらず精度は一定」は誤り。ファン故障で誤差が生じる"
    />
  )),
  ...entry(T_nc_curve, () => (
    <SpecTable
      title="NC値（NC曲線）による騒音評価"
      head={['項目', '内容']}
      rows={[
        { k: '評価法', v: 'オクターブバンド分析でNC曲線群と比較する', color: '#1E5FBE' },
        { k: '目標値例', v: '一般事務室は概ねNC-35〜40', color: '#2E7D32' },
        { k: '周波数特性', v: 'NC曲線は低周波ほど許容値が高い（帯域ごとに異なる）', color: '#E65100' },
      ]}
      note="⚠「高音域と同様の基準がそのまま適用」は誤り"
    />
  )),
  ...entry(T_report_role, () => (
    <SpecTable
      title="試運転調整報告書の役割"
      head={['項目', '内容']}
      rows={[
        { k: '記載内容', v: '風量・水量・温度・圧力等の測定結果', color: '#1E5FBE' },
        { k: '活用', v: '設計値と実測値の比較、発注者への説明資料', color: '#2E7D32' },
        { k: '位置づけ', v: '竣工検査・引渡しの根拠資料、維持管理の基準データ', color: '#E65100' },
      ]}
      note="⚠「発注者・設計監理者への提出は不要」は誤り"
    />
  )),
  ...entry(T_shf, () => (
    <PsychChart
      title="湿り空気線図における顕熱比（SHF）"
      points={[
        { t: 26, x: 10.5, label: '室内状態点', color: '#1A2A44' },
        { t: 22, x: 10.5, label: 'SHF=1.0(水平)', color: '#1E5FBE' },
        { t: 22, x: 7.5, label: 'SHF=0.5(斜め)', color: '#E65100' },
      ]}
      processes={[
        { from: 0, to: 1, color: '#1E5FBE', label: '顕熱のみ' },
        { from: 0, to: 2, color: '#E65100', label: '顕熱+潜熱' },
      ]}
      note="SHF＝顕熱負荷／全熱負荷。人員密度の高い会議室等は潜熱割合が大きくSHFは小さくなる。「常に0.5で一定」は誤り"
    />
  )),
  ...entry(T_bf_adp, () => (
    <PsychChart
      title="冷却コイルのバイパスファクター（BF）"
      points={[
        { t: 28, rh: 60, label: '入口', color: '#D32F2F' },
        { t: 13, rh: 100, label: 'ADP(装置露点)', color: '#1E5FBE', dy: 12 },
        { t: 16, rh: 92, label: '出口(実際)', color: '#E65100' },
      ]}
      processes={[
        { from: 0, to: 1, color: '#607D8B', dashed: true },
        { from: 0, to: 2, color: '#E65100', label: '実際の処理線' },
      ]}
      note="列数が多くフィンピッチが密なほどBFは小さく除湿性能に優れる。通過風速が大きいとBFは大きくなる。「BFが大きいほど除湿性能に優れる」は逆"
    />
  )),
  ...entry(T_dewpoint_control, () => (
    <PsychChart
      title="露点温度制御方式の仕組み"
      points={[
        { t: 26, rh: 50, label: '室内状態点', color: '#D32F2F' },
        { t: 15, rh: 100, label: 'コイル出口(装置露点相当)', color: '#1E5FBE', dy: 12 },
      ]}
      processes={[{ from: 0, to: 1, color: '#607D8B', dashed: true, label: '除湿量(潜熱処理量)を管理' }]}
      note="制御対象はコイル出口空気温度（装置露点相当）。再熱併用で室温・湿度を独立に近い形で制御できる。「室内乾球温度のみを直接検出」は誤り"
    />
  )),
  ...entry(T_reheat_dehumid, () => (
    <FlowSteps
      title="再熱除湿方式の仕組み"
      steps={[
        { label: '冷却除湿', sub: '露点以下に冷却' },
        { label: '再熱', sub: '吹出し温度を調整' },
        { label: '室内へ', sub: '湿度優先制御' },
      ]}
      note="凝縮熱（ホットガス再熱）を再熱源に活用できる。「凝縮熱は利用できない」は誤り。冷却・加熱の同時実施によるエネルギー損失には留意"
    />
  )),
  ...entry(T_equipment_seismic, () => (
    <SpecTable
      title="空調用機器の耐震設計"
      head={['項目', '内容']}
      rows={[
        { k: '重量機器', v: '基礎へのアンカーボルト緊結が必要', color: '#1E5FBE' },
        { k: '設計用地震力', v: '設置階・機器の重要度で異なる', color: '#2E7D32' },
        { k: '防振基礎機器', v: '防振材のみでは地震時の変位を抑えられない→耐震ストッパー併用', color: '#D32F2F' },
      ]}
      note="⚠「防振材のみで耐震措置は不要」は誤り"
    />
  )),
  ...entry(T_energy_diagnosis, () => (
    <SpecTable
      title="既存建物の空調設備の省エネルギー診断"
      head={['視点', '内容']}
      rows={[
        { k: '評価項目', v: '熱源効率・搬送動力・制御方式の適否', color: '#1E5FBE' },
        { k: 'データ活用', v: 'BEMS等で運転実態を把握し優先順位付けを行う', color: '#2E7D32' },
        { k: '容量の見直し', v: '用途変更等による負荷低下→過大容量の可能性を検討', color: '#E65100' },
      ]}
      note="⚠「常に竣工時と同一容量・運転方法を維持が最適」は誤り"
    />
  )),
  ...entry(T_cleanroom_flow, () => <CleanroomFlowCompare />),
  ...entry(T_cleanroom_class, () => (
    <SpecTable
      title="クリーンルームの清浄度クラス（ISO 14644-1）"
      head={['項目', '内容']}
      rows={[
        { k: '評価基準', v: '規定粒径以上の粒子の個数濃度', color: '#1E5FBE' },
        { k: 'クラス番号', v: '小さいほど高清浄度（ISOクラス1〜9）', color: '#2E7D32' },
        { k: '半導体工場等', v: 'ISOクラス1〜5程度の高清浄度が適用されることも', color: '#E65100' },
      ]}
      note="⚠「温湿度条件のみで決まる」は誤り。浮遊粒子数の実測が必須"
    />
  )),
  ...entry(T_surgery_room, () => (
    <SpecTable
      title="手術室の空気調和設備"
      head={['項目', '内容']}
      rows={[
        { k: '圧力管理', v: '廊下等に対し陽圧（術野への感染防止）', color: '#1E5FBE' },
        { k: 'フィルタ', v: 'HEPAフィルタ等の高性能フィルタを使用', color: '#2E7D32' },
        { k: '換気回数', v: '比較的高く設定（麻酔ガス滞留防止）', color: '#E65100' },
      ]}
      note="⚠「外気を導入しない全還気方式が標準」は衛生上不適切で誤り"
    />
  )),
  ...entry(T_data_center, () => <ColdHotAisleSection />),
  ...entry(T_radiant_condensation, () => (
    <ChilledBeamSection
      title="放射冷房（輻射冷房）パネルの結露対策"
      note="パネル表面温度が室内空気の露点温度を下回ると結露する。露点温度の監視と除湿換気系統との併用が対策となる。「結露しても管理は不要」は誤り"
    />
  )),
  ...entry(T_radiant_floor, () => (
    <SpecTable
      title="温水式床輻射暖房（床暖房）の特性"
      head={['項目', '内容']}
      rows={[
        { k: '原理', v: '床内配管の温水により放射＋対流で暖房する', color: '#E65100' },
        { k: '快適性', v: '頭寒足熱の温度分布が得やすい', color: '#2E7D32' },
        { k: '応答性', v: '熱容量が大きく立上りが遅い（対流式より遅い）', color: '#D32F2F' },
      ]}
      note="⚠「応答性に優れ間欠運転向き」は誤り。連続運転や早めの予熱運転が適する"
    />
  )),
  ...entry(T_bpi_eval, () => (
    <SpecTable
      title="建築物省エネ法に基づく空調設備の省エネ性能評価"
      head={['項目', '内容']}
      rows={[
        { k: '評価対象', v: '熱源効率＋搬送動力（ポンプ・送風機）＋制御方式', color: '#1E5FBE' },
        { k: '指標', v: 'BPI等＝設計一次エネルギー消費量／基準一次エネルギー消費量', color: '#2E7D32' },
        { k: '改修効果', v: '高効率熱源・変流量制御・全熱交換の導入で評価が向上', color: '#E65100' },
      ]}
      note="⚠「熱源機器の定格効率のみで決定」は誤り。搬送動力等も評価対象"
    />
  )),
};
