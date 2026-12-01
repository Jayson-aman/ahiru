import React from 'react';
import { View } from 'react-native';
import {
  PsychChart, MollierCycle, EquipmentCycle, BranchSystemFlow, DualDuctFlow,
  VentilationMethodTypes, StackEffectSection, ColdDraftSection, DisplacementVentSection,
  ShortCircuitCompare, HoodCompare, CoolingTowerCompare, DoubleSkinCompare, BlindCompare,
  ZoningPlan, MultiCurveChart, FireDamperStates, PressureRoomSection, TwoFourPipeCompare,
  DuctAspectCompare, ScrewRotorSection, ChilledBeamSection, UnderfloorAirSection,
  ThermalResistanceChain,
} from './KenchikuKuchoSvg';
import { FlowSteps, ComparePanel, PressureLossFactors, PumpCurve } from './GasSvg';
import { Steps } from './ZukaiSvg';

/** 同じ図解を複数の設問IDに割り当てる。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

/* ══════════════════════════════════════════════════════════
   湿り空気線図（h-x線図）グループ
   ══════════════════════════════════════════════════════════ */

const T_psych_bf_adp = ['kucho-027', 'kucho-232', 'kucho-233'];
const T_psych_shf = ['kucho-108', 'kucho-005', 'kucho-007', 'kucho-231', 'kucho-234'];
const T_psych_mix = ['kucho-235'];
const T_psych_economizer = ['kucho-077', 'kucho-299', 'kucho-352', 'kucho-170', 'kucho-182', 'kucho-378', 'kucho-383', 'kj-kucho-015'];
const T_psych_dewpoint = ['kucho-084', 'kj-kucho-040', 'kc5-002', 'kc5-089', 'kc5-090', 'kc5-091', 'kc5-092', 'kc5-093', 'kc5-094', 'kc5-095', 'kc5-096', 'kucho-009', 'kucho-048', 'kucho-212', 'kucho-246', 'kucho-265'];
const T_psych_enthalpy = ['kucho-226'];
const T_psych_design_point = ['kucho-031'];
const T_psych_basic = ['kc5-001', 'kc5-003', 'kc5-004', 'kc5-005', 'kc5-006', 'kc5-007', 'kc5-008', 'kucho-004', 'kucho-230'];
const T_psych_humidity = ['kucho-008', 'kucho-017', 'kucho-018', 'kucho-029', 'kucho-044', 'kucho-228', 'kucho-229'];

/* ══════════════════════════════════════════════════════════
   冷凍サイクル・ヒートポンプグループ
   ══════════════════════════════════════════════════════════ */

const T_refrig_absorption = ['kucho-075', 'kucho-308', 'kucho-059'];
const T_refrig_screw = ['kucho-095', 'kucho-063'];
const T_refrig_turbo = ['kucho-074', 'kj-kucho-028', 'kucho-055', 'kucho-262'];
const T_refrig_phcycle = ['kucho-080', 'kc5-025', 'kc5-029', 'kc5-161', 'kc5-162', 'kc5-163', 'kc5-164', 'kc5-165', 'kc5-166', 'kc5-167', 'kc5-168', 'kucho-050'];
const T_refrig_heatpump_cop = ['kucho-073', 'kucho-076', 'kucho-090', 'kucho-106', 'kucho-174', 'kucho-369', 'kucho-375', 'kucho-179', 'kucho-195', 'kj-kucho-016', 'kucho-067', 'kucho-264'];

/* ══════════════════════════════════════════════════════════
   換気方式・換気気流グループ
   ══════════════════════════════════════════════════════════ */

const T_vent_type3 = ['kucho-113', 'kucho-114', 'kucho-115', 'kucho-119', 'kucho-131', 'kucho-314', 'kucho-136', 'kucho-137', 'kucho-138', 'kucho-145', 'kucho-146', 'kucho-338', 'kucho-339', 'kc5-041', 'kc5-042', 'kc5-043', 'kc5-044', 'kc5-045', 'kc5-046', 'kc5-047', 'kc5-048'];
const T_vent_balance = ['kucho-157'];
const T_vent_shortcircuit = ['kucho-313', 'kucho-152', 'kucho-345'];
const T_vent_displacement = ['kucho-315', 'kucho-150', 'kj-kucho-037', 'kucho-065'];
const T_vent_stack = ['kucho-126', 'kucho-133', 'kucho-140', 'kucho-149', 'kucho-153', 'kucho-046'];
const T_vent_colddraft = ['kj-kucho-059', 'kucho-245'];
const T_vent_hood = ['kucho-118', 'kucho-154', 'kucho-336', 'kucho-337', 'kucho-341'];
const T_vent_pressure_room = ['kucho-320'];
const T_vent_co2decay = ['kucho-112', 'kucho-116', 'kucho-117', 'kucho-122', 'kucho-129', 'kucho-130', 'kucho-310', 'kucho-135', 'kucho-139', 'kucho-143', 'kucho-144', 'kucho-350', 'kucho-158', 'kucho-159', 'kucho-366', 'kc5-113', 'kc5-114', 'kc5-115', 'kc5-116', 'kc5-117', 'kc5-118', 'kc5-119', 'kc5-120', 'kucho-043'];

/* ══════════════════════════════════════════════════════════
   空調方式・システム系統図グループ
   ══════════════════════════════════════════════════════════ */

const T_sys_vav = ['kucho-069', 'kucho-290', 'kucho-163', 'kucho-365', 'kucho-176', 'kucho-398', 'kc5-017', 'kc5-018', 'kc5-021', 'kucho-051', 'kucho-052', 'kucho-258'];
const T_sys_cav = ['kucho-068', 'kc5-019', 'kc5-020', 'kc5-022', 'kc5-023', 'kc5-024'];
const T_sys_doubleduct = ['kucho-105', 'kj-kucho-045', 'kucho-064'];
const T_sys_singleduct = ['kucho-098', 'kucho-251'];
const T_sys_fcu_oau = ['kucho-070', 'kucho-071', 'kucho-086', 'kucho-092', 'kj-kucho-018', 'kucho-053', 'kucho-252'];
const T_sys_vrf = ['kucho-072', 'kucho-277', 'kucho-381', 'kucho-382', 'kucho-054'];
const T_sys_district = ['kucho-093', 'kucho-166', 'kucho-177', 'kj-kucho-020', 'kucho-066'];
const T_sys_icestorage = ['kucho-169', 'kucho-397', 'kj-kucho-030', 'kc5-097', 'kc5-101', 'kucho-060'];
const T_sys_cogen = ['kucho-107'];
const T_sys_underfloor = ['kucho-081'];
const T_sys_chilled_beam = ['kucho-104'];
const T_sys_desiccant = ['kucho-300', 'kucho-193', 'kucho-196', 'kj-kucho-019', 'kc5-177', 'kc5-178', 'kc5-179', 'kc5-180', 'kc5-181', 'kc5-182', 'kc5-183', 'kc5-184'];
const T_sys_primary_secondary_pump = ['kucho-297', 'kucho-380'];
const T_sys_2pipe_4pipe = ['kucho-192'];
const T_sys_double_skin = ['kucho-371'];
const T_sys_fire_damper = ['kucho-091', 'kucho-285', 'kj-kucho-024'];
const T_sys_runaround = ['kucho-295'];

/* ══════════════════════════════════════════════════════════
   機器（冷却塔・AHU・熱交換器）グループ
   ══════════════════════════════════════════════════════════ */

const T_equip_cooling_tower = ['kucho-079', 'kucho-101', 'kucho-187', 'kj-kucho-029', 'kucho-056', 'kucho-267'];
const T_equip_ahu = ['kucho-078', 'kucho-100', 'kj-kucho-038', 'kucho-057'];
const T_equip_heat_exchanger = ['kucho-082', 'kucho-292', 'kucho-353', 'kucho-156', 'kucho-172', 'kucho-357', 'kj-kucho-043', 'kc5-065', 'kc5-067', 'kc5-068', 'kc5-069', 'kc5-070', 'kc5-071', 'kc5-072', 'kc5-105', 'kc5-106', 'kc5-107', 'kc5-108', 'kc5-109', 'kc5-110', 'kc5-111', 'kc5-112', 'kucho-045', 'kucho-061', 'kucho-237'];

/* ══════════════════════════════════════════════════════════
   熱環境・熱負荷グループ
   ══════════════════════════════════════════════════════════ */

const T_env_blind = ['kucho-035', 'kucho-218'];
const T_env_degreeday = ['kucho-171', 'kucho-013', 'kucho-205'];
const T_env_groundtemp = ['kucho-026'];
const T_env_sat = ['kucho-202'];
const T_env_solar_bar = ['kucho-184', 'kucho-188', 'kucho-006', 'kucho-019', 'kucho-025', 'kucho-222'];
const T_env_heat_breakdown = ['kucho-020', 'kucho-034', 'kucho-225'];
const T_env_zoning = ['kucho-161', 'kj-kucho-041', 'kc5-129', 'kc5-130', 'kc5-131', 'kc5-132', 'kc5-133', 'kc5-134', 'kc5-135', 'kc5-136'];
const T_env_R_calc = ['kucho-103', 'kc5-153', 'kc5-157', 'kucho-001', 'kucho-002', 'kucho-003', 'kucho-010', 'kucho-011', 'kucho-012', 'kucho-022', 'kucho-040', 'kucho-047', 'kucho-208', 'kucho-220', 'kucho-221', 'kucho-238', 'kucho-240', 'kucho-242'];

/* ══════════════════════════════════════════════════════════
   省エネ・制御・ダクトグループ
   ══════════════════════════════════════════════════════════ */

const T_policy_tab = ['kucho-332', 'kucho-198'];
const T_policy_bei = ['kucho-168', 'kucho-175', 'kucho-180', 'kucho-197', 'kucho-393', 'kucho-028'];
const T_duct_aspect = ['kucho-257'];
const T_duct_friction = ['kucho-083', 'kucho-132', 'kucho-323', 'kj-kucho-011', 'kc5-034', 'kc5-122', 'kucho-256'];
const T_fan_pump_curve = ['kucho-271', 'kj-kucho-057'];

/* ══════════════════════════════════════════════════════════
   図解レンダリング本体
   ══════════════════════════════════════════════════════════ */

export const kenchikuKuchoDiagrams: Record<string, () => React.ReactNode> = {
  // ---- 湿り空気線図 ----
  ...entry(T_psych_bf_adp, () => (
    <PsychChart
      title="コイル処理プロセスとバイパスファクター(BF)"
      points={[
        { t: 28, rh: 60, label: '入口(高温多湿)', color: '#D32F2F' },
        { t: 13, rh: 100, label: 'ADP(装置露点)', color: '#1E5FBE', dy: 12 },
        { t: 16, rh: 92, label: '出口(実際)', color: '#E65100' },
      ]}
      processes={[
        { from: 0, to: 1, color: '#607D8B', dashed: true, label: '入口→ADP' },
        { from: 0, to: 2, color: '#E65100', label: '実際の処理線' },
      ]}
      note="BF＝(出口−ADP)/(入口−ADP)。BFが小さいほどコイルの処理能力が高い（BF=0で完全処理＝出口がADPに一致）"
    />
  )),
  ...entry(T_psych_shf, () => (
    <PsychChart
      title="顕熱比(SHF)と状態変化の方向"
      points={[
        { t: 26, x: 10.5, label: '室内状態点', color: '#1A2A44' },
        { t: 22, x: 10.5, label: 'SHF=1.0(水平)', color: '#1E5FBE' },
        { t: 22, x: 7.5, label: 'SHF=0.5(斜め)', color: '#E65100' },
        { t: 26, x: 7.5, label: 'SHF=0(垂直)', color: '#6A1B9A' },
      ]}
      processes={[
        { from: 0, to: 1, color: '#1E5FBE', label: '顕熱のみ' },
        { from: 0, to: 2, color: '#E65100', label: '顕熱+潜熱' },
        { from: 0, to: 3, color: '#6A1B9A', label: '潜熱のみ(加湿)' },
      ]}
      note="SHF＝顕熱負荷/全熱負荷。SHF=1は水平（乾球温度変化のみ）、SHF=0は垂直（絶対湿度変化のみ）に状態点が動く"
    />
  )),
  ...entry(T_psych_mix, () => (
    <PsychChart
      title="外気と還気の混合状態点"
      points={[
        { t: 33, rh: 55, label: '外気(OA)', color: '#D32F2F' },
        { t: 26, rh: 50, label: '還気(RA)', color: '#1E5FBE' },
        { t: 28.5, rh: 52, label: '混合点(MIX)', color: '#2E7D32', dy: 12 },
      ]}
      processes={[
        { from: 0, to: 1, color: '#607D8B', dashed: true },
        { from: 1, to: 2, color: '#2E7D32' },
      ]}
      note="混合点はOA-RAを結ぶ線分を風量比Go:Grで内分する位置。外気量が多いほどOA側に近づく"
    />
  )),
  ...entry(T_psych_economizer, () => (
    <PsychChart
      title="エコノマイザー（外気冷房）サイクル"
      points={[
        { t: 26, rh: 50, label: '室内(RA)', color: '#D32F2F' },
        { t: 14, rh: 70, label: '外気(OA)：冷房に有利', color: '#1E5FBE' },
      ]}
      processes={[{ from: 0, to: 1, color: '#2E7D32', label: '外気エンタルピ＜室内' }]}
      note="外気エンタルピが室内より低い時期は冷凍機を止めて外気ダンパーを開き、外気そのもので冷房する（外気冷房）"
    />
  )),
  ...entry(T_psych_dewpoint, () => (
    <PsychChart
      title="湿り空気線図上の露点温度の読み取り"
      points={[
        { t: 26, rh: 50, label: '状態点(26℃,50%RH)', color: '#D32F2F' },
        { t: 15, rh: 100, label: '露点温度(約15℃)', color: '#1E5FBE', dy: 12 },
      ]}
      processes={[{ from: 0, to: 1, color: '#607D8B', dashed: true, label: '絶対湿度一定で左へ' }]}
      note="状態点から絶対湿度一定の水平線を左に引き、飽和曲線(100%RH)との交点の温度が露点温度。表面温度が露点温度を下回ると結露する"
    />
  )),
  ...entry(T_psych_enthalpy, () => (
    <PsychChart
      title="外気と室内のエンタルピー差Δh"
      points={[
        { t: 33, rh: 55, label: '外気(OA)', color: '#D32F2F' },
        { t: 26, rh: 50, label: '室内(RA)', color: '#1E5FBE' },
      ]}
      processes={[{ from: 1, to: 0, color: '#E65100', label: 'Δh（全熱負荷に対応）' }]}
      note="外気負荷（全熱）はΔh（エンタルピー差）に比例。顕熱のみならΔt、潜熱のみならΔxを用いる"
    />
  )),
  ...entry(T_psych_design_point, () => (
    <PsychChart
      title="冬季・夏季の室内設計条件"
      points={[
        { t: 22, rh: 45, label: '冬季設計点(22℃,40〜50%)', color: '#1E5FBE' },
        { t: 26, rh: 50, label: '夏季設計点(26℃,50%)', color: '#D32F2F' },
      ]}
      note="冬季は低温・低湿、夏季は高温・やや高湿の側に設計点をとる。両者の絶対湿度差が除湿・加湿計画の基礎になる"
    />
  )),
  ...entry(T_psych_basic, () => (
    <PsychChart
      title="湿り空気線図（h-x線図）の基本構造"
      points={[{ t: 20, rh: 100, label: '飽和曲線上＝乾球=湿球=露点', color: '#1E5FBE', dy: 14 }]}
      note="飽和曲線(100%RH)上では乾球温度・湿球温度・露点温度の3つが一致する。湿球温度一定の線は右下がりの直線で近似できる"
    />
  )),
  ...entry(T_psych_humidity, () => (
    <PsychChart
      title="絶対湿度・相対湿度・湿球温度の関係"
      points={[
        { t: 26, rh: 100, label: '100%RH（飽和）', color: '#1E5FBE' },
        { t: 26, rh: 50, label: '50%RH（同じ乾球温度）', color: '#E65100', dy: 14 },
      ]}
      processes={[{ from: 0, to: 1, color: '#607D8B', dashed: true }]}
      note="同じ乾球温度でも相対湿度が低いほど絶対湿度は小さい。湿球温度は蒸発冷却の限界温度で、乾球温度と露点温度の間にある"
    />
  )),

  // ---- 冷凍サイクル・ヒートポンプ ----
  ...entry(T_refrig_absorption, () => (
    <EquipmentCycle
      title="吸収式冷凍機のサイクル"
      nodes={[
        { label: '蒸発器', sub: '冷水を生成', color: '#1E5FBE' },
        { label: '吸収器', sub: '希LiBr溶液が冷媒蒸気を吸収', color: '#2E7D32' },
        { label: '再生器(発生器)', sub: '加熱源で冷媒を分離', color: '#E65100' },
        { label: '凝縮器', sub: '冷却水で冷媒を凝縮', color: '#D32F2F' },
      ]}
      note="溶液ポンプが希LiBr溶液を再生器へ送り、濃LiBr溶液が吸収器へ戻る。電気を使わず加熱源（蒸気・ガス）で冷房を行う"
    />
  )),
  ...entry(T_refrig_screw, () => <ScrewRotorSection note="オス・メスローターが噛み合いながら回転し、歯間の容積を連続的に減少させて冷媒ガスを圧縮する（容積形圧縮機）" />),
  ...entry(T_refrig_turbo, () => (
    <View>
      <MollierCycle title="ターボ冷凍機の冷凍サイクル（p-h線図）" note="遠心圧縮機（インペラ）で冷媒蒸気を圧縮し、凝縮器・膨張弁・蒸発器を経て循環する" />
      <PumpCurve title="ターボ冷凍機の特性曲線とサージング発生域" />
    </View>
  )),
  ...entry(T_refrig_phcycle, () => <MollierCycle note="①圧縮（圧力・エンタルピ上昇）→②凝縮（高圧一定で放熱）→③膨張（エンタルピ一定で減圧）→④蒸発（低圧一定で吸熱）の順に状態が変化する" />),
  ...entry(T_refrig_heatpump_cop, () => (
    <MollierCycle
      title="ヒートポンプのCOPと冷凍サイクル"
      note="暖房COP＝冷房COP＋1（圧縮機の仕事分だけ暖房側の方が大きい）。COP＝得られる熱量(or冷却量)÷消費電力で表される"
    />
  )),

  // ---- 換気方式・換気気流 ----
  ...entry(T_vent_type3, () => <VentilationMethodTypes />),
  ...entry(T_vent_balance, () => <VentilationMethodTypes title="機械換気の給排気バランスと室内圧力" note="給気量Qsと排気量Qeの大小関係で室内が正圧・負圧・バランスのいずれになるかが決まる" />),
  ...entry(T_vent_shortcircuit, () => <ShortCircuitCompare />),
  ...entry(T_vent_displacement, () => <DisplacementVentSection />),
  ...entry(T_vent_stack, () => <StackEffectSection />),
  ...entry(T_vent_colddraft, () => <ColdDraftSection />),
  ...entry(T_vent_hood, () => <HoodCompare />),
  ...entry(T_vent_pressure_room, () => <PressureRoomSection />),
  ...entry(T_vent_co2decay, () => (
    <MultiCurveChart
      title="換気量とCO₂濃度の時間変化"
      xLabel="時間[h]"
      yLabel="CO₂濃度[ppm]"
      curves={[
        { label: '換気量Q₁（小）', color: '#D32F2F', pts: [{ x: 0, y: 2000 }, { x: 1, y: 1300 }, { x: 2, y: 1050 }, { x: 4, y: 950 }, { x: 8, y: 900 }] },
        { label: '換気量Q₂（大）', color: '#1E5FBE', pts: [{ x: 0, y: 2000 }, { x: 1, y: 900 }, { x: 2, y: 600 }, { x: 4, y: 500 }, { x: 8, y: 480 }] },
      ]}
      note="換気量が大きいほど濃度は速く低下し、より低い定常濃度に収束する（換気回数Nはこの減衰の傾きから求まる）"
    />
  )),

  // ---- 空調方式・システム系統図 ----
  ...entry(T_sys_vav, () => (
    <BranchSystemFlow
      title="VAV（可変風量）方式の系統図"
      source={{ label: 'AHU', sub: '冷却/加熱コイル' }}
      mainLabel="主ダクト"
      branches={[{ label: 'VAV①' }, { label: 'VAV②' }, { label: 'VAV③' }, { label: 'VAV④' }]}
      controller={{ label: 'DDC制御盤：室内温度センサーでダンパー開度を調整・送風機はインバーター制御' }}
      note="負荷に応じて各ゾーンの風量を変化させ、送風機はインバーターで搬送エネルギーを削減する"
    />
  )),
  ...entry(T_sys_cav, () => (
    <BranchSystemFlow
      title="CAV（定風量）方式の系統図"
      source={{ label: 'AHU', sub: '冷却/加熱コイル' }}
      mainLabel="主ダクト"
      branches={[{ label: 'CAV①', sub: '再熱コイル' }, { label: 'CAV②', sub: '再熱コイル' }, { label: 'CAV③', sub: '再熱コイル' }]}
      note="常に一定風量を送り、ゾーンごとの再熱コイルで温度を調整する。VAVに比べ搬送エネルギーが大きい"
    />
  )),
  ...entry(T_sys_doubleduct, () => <DualDuctFlow />),
  ...entry(T_sys_singleduct, () => (
    <BranchSystemFlow
      title="単一ダクント方式の系統図"
      source={{ label: 'AHU', sub: '外気+還気→フィルター→コイル→送風機' }}
      mainLabel="主ダクト・分岐ダクト"
      branches={[{ label: '吹出口①' }, { label: '吹出口②' }, { label: '吹出口③' }]}
      note="1本のダクトで全室へ送風する最も基本的な方式。CAV（定風量）・VAV（可変風量）いずれにも対応できる"
    />
  )),
  ...entry(T_sys_fcu_oau, () => (
    <BranchSystemFlow
      title="FCU＋OAU（外調機）方式の系統図"
      source={{ label: 'OAU', sub: '外気処理（冷温水コイル）' }}
      mainLabel="外気ダクト"
      branches={[{ label: 'FCU①' }, { label: 'FCU②' }, { label: 'FCU③' }]}
      note="外調機OAUが外気を処理して各室に給気し、各室のFCU（ファンコイル）が循環空気を冷温水で処理する"
    />
  )),
  ...entry(T_sys_vrf, () => (
    <BranchSystemFlow
      title="VRF（個別分散）方式の冷媒系統"
      source={{ label: '室外機', sub: '圧縮機・熱源側熱交換器' }}
      mainLabel="冷媒配管"
      branches={[{ label: '室内機①' }, { label: '室内機②' }, { label: '室内機③' }]}
      note="熱回収形では冷房運転中の室内機（蒸発器）と暖房運転中の室内機（凝縮器）の間で冷媒を介して熱を移動できる"
    />
  )),
  ...entry(T_sys_district, () => (
    <BranchSystemFlow
      title="地域冷暖房システムの系統図"
      source={{ label: '地域冷暖房プラント', sub: '熱源機群' }}
      mainLabel="熱導管（地中埋設）"
      branches={[{ label: 'オフィス' }, { label: 'ホテル' }, { label: '商業施設' }]}
      note="建物ごとの負荷ピーク時刻が異なるため、プラントの合計負荷は各建物の単純合計より小さくなる（負荷の平滑化）"
    />
  )),
  ...entry(T_sys_icestorage, () => (
    <MultiCurveChart
      title="氷蓄熱システムによる電力需要の平準化"
      xLabel="時刻[h]"
      yLabel="電力需要[kW]"
      xDomain={[0, 24]}
      curves={[
        { label: '従来方式（昼間ピーク）', color: '#D32F2F', dashed: true, pts: [{ x: 0, y: 20 }, { x: 8, y: 20 }, { x: 10, y: 90 }, { x: 15, y: 95 }, { x: 18, y: 30 }, { x: 24, y: 20 }] },
        { label: '氷蓄熱導入後', color: '#1E5FBE', pts: [{ x: 0, y: 60 }, { x: 6, y: 65 }, { x: 8, y: 20 }, { x: 10, y: 55 }, { x: 15, y: 58 }, { x: 18, y: 25 }, { x: 24, y: 60 }] },
      ]}
      note="夜間（安価な電力帯）に冷凍機で製氷し、昼間はその氷を融かして冷水を供給する。昼間ピーク電力を削減する"
    />
  )),
  ...entry(T_sys_cogen, () => (
    <FlowSteps
      title="コジェネレーションシステムのエネルギーフロー"
      steps={[
        { label: 'ガスエンジン\n(燃料電池)', sub: '燃料を投入' },
        { label: '発電機', sub: '電力を取り出す' },
        { label: '排熱回収', sub: '排気ガス・冷却水' },
        { label: '吸収式冷凍機\n給湯・暖房', sub: '排熱を熱源に活用' },
      ]}
      note="電力と排熱を同時に利用することで総合エネルギー効率を高める"
    />
  )),
  ...entry(T_sys_underfloor, () => <UnderfloorAirSection />),
  ...entry(T_sys_chilled_beam, () => <ChilledBeamSection />),
  ...entry(T_sys_desiccant, () => (
    <FlowSteps
      title="デシカント空調システムの系統"
      steps={[
        { label: '外気', sub: '取入れ' },
        { label: '除湿ロータ\n(供給側)', sub: '水分を吸着' },
        { label: '顕熱ロータ\n(熱交換器)', sub: '温度を回収' },
        { label: '冷却/加熱\nコイル', sub: '温度調整' },
        { label: '給気', sub: '室内へ' },
      ]}
      note="再生側は排気（排熱）で除湿ロータを加熱再生し、潜熱（湿度）と顕熱（温度）を分離して処理する"
    />
  )),
  ...entry(T_sys_primary_secondary_pump, () => (
    <BranchSystemFlow
      title="一次・二次ポンプ方式の系統図"
      source={{ label: '熱源機群(一次側)', sub: '冷凍機・ボイラー' }}
      mainLabel="バイパス管（デカップリングヘッダー）"
      branches={[{ label: '空調機①(二次)' }, { label: 'FCU群(二次)' }]}
      note="一次ポンプと二次ポンプを分離することで、熱源側と負荷側を独立した流量制御にできる"
    />
  )),
  ...entry(T_sys_2pipe_4pipe, () => <TwoFourPipeCompare />),
  ...entry(T_sys_double_skin, () => <DoubleSkinCompare />),
  ...entry(T_sys_fire_damper, () => <FireDamperStates />),
  ...entry(T_sys_runaround, () => (
    <EquipmentCycle
      title="ランナラウンドコイル方式の排熱回収"
      nodes={[
        { label: '排気側コイル', sub: '排気から熱を回収', color: '#D32F2F' },
        { label: '給気側コイル', sub: '外気を予熱/予冷', color: '#1E5FBE' },
      ]}
      note="熱媒（不凍液等）を配管とポンプで循環させ、排気ダクトと給気ダクトのコイル間で熱を受け渡す。給排気が直接混合しないため汚染の心配が少ない"
    />
  )),

  // ---- 機器（冷却塔・AHU・熱交換器） ----
  ...entry(T_equip_cooling_tower, () => <CoolingTowerCompare />),
  ...entry(T_equip_ahu, () => (
    <FlowSteps
      title="AHU（空気調和機）の内部構成"
      steps={[
        { label: '外気+還気', sub: '混合' },
        { label: 'フィルター', sub: '除塵' },
        { label: '冷却/加熱\nコイル', sub: '温度調整' },
        { label: '加湿器', sub: '湿度調整' },
        { label: '送風機', sub: '吹出口へ' },
      ]}
      note="外気取入ダンパーと還気ダンパーの開度比で外気量を調整する"
    />
  )),
  ...entry(T_equip_heat_exchanger, () => (
    <ComparePanel
      left={{ head: '外気側（給気）', items: ['外気(OA)を取り込む', '熱交換素子を通過', '室内に近い温湿度で給気(SA)'] }}
      right={{ head: '室内側（排気）', items: ['還気(RA)を排出', '熱交換素子を通過', '熱・水分を外気側へ回収(全熱交換器)'] }}
      note="全熱交換器は温度と湿度（潜熱+顕熱）を回収、顕熱交換器は温度のみを回収する"
    />
  )),

  // ---- 熱環境・熱負荷 ----
  ...entry(T_env_blind, () => <BlindCompare />),
  ...entry(T_env_degreeday, () => (
    <MultiCurveChart
      title="暖房度時数（DDH）の概念"
      xLabel="月"
      yLabel="外気温度[℃]"
      xDomain={[1, 12]}
      yDomain={[0, 30]}
      thresholdY={18}
      thresholdLabel="基準温度18℃"
      curves={[{ label: '月平均外気温度', color: '#1E5FBE', pts: [{ x: 1, y: 6 }, { x: 2, y: 7 }, { x: 3, y: 11 }, { x: 4, y: 16 }, { x: 5, y: 20 }, { x: 6, y: 23 }, { x: 7, y: 27 }, { x: 8, y: 28 }, { x: 9, y: 24 }, { x: 10, y: 18 }, { x: 11, y: 12 }, { x: 12, y: 8 }] }]}
      note="基準温度18℃より低い期間の温度差×時間を積分した値が暖房度時数（DDH）であり、暖房負荷の指標になる"
    />
  )),
  ...entry(T_env_groundtemp, () => (
    <MultiCurveChart
      title="地中温度分布（深さ別・季節別）"
      xLabel="深さ[m]"
      yLabel="地中温度[℃]"
      xDomain={[0, 15]}
      curves={[
        { label: '夏季', color: '#D32F2F', pts: [{ x: 0, y: 28 }, { x: 2, y: 22 }, { x: 5, y: 18 }, { x: 10, y: 16 }, { x: 15, y: 15.5 }] },
        { label: '冬季', color: '#1E5FBE', pts: [{ x: 0, y: 4 }, { x: 2, y: 9 }, { x: 5, y: 13 }, { x: 10, y: 15 }, { x: 15, y: 15.5 }] },
      ]}
      note="地表付近は季節変動が大きいが、深さが増すほど変動が収束し、約10m以深では年平均気温付近でほぼ一定になる"
    />
  )),
  ...entry(T_env_sat, () => (
    <FlowSteps
      title="相当外気温度（SAT）の求め方"
      steps={[
        { label: '外気温度to', sub: '実測値' },
        { label: '日射吸収分\nΔT=aI/αo', sub: '日射による上昇' },
        { label: 'SAT=to+ΔT', sub: '相当外気温度' },
      ]}
      note="日射を受ける外壁・屋根の負荷計算では、外気温度のかわりにSAT（日射の影響を加味した仮想の外気温度）を用いる"
    />
  )),
  ...entry(T_env_solar_bar, () => <ZoningPlan />),
  ...entry(T_env_heat_breakdown, () => (
    <ComparePanel
      left={{ head: '顕熱負荷', items: ['外壁・窓の貫流熱', '日射による熱取得', '照明・OA機器の発熱', '人体の顕熱(対流+放射)'] }}
      right={{ head: '潜熱負荷', items: ['人体の蒸発・呼気', '外気に含まれる水分(潜熱)', 'すき間風による潜熱'] }}
      note="顕熱比SHF＝顕熱負荷/(顕熱負荷+潜熱負荷)。人体発熱は約100W/人のうち顕熱55W・潜熱45W程度（事務作業時）"
    />
  )),
  ...entry(T_env_zoning, () => <ZoningPlan />),
  ...entry(T_env_R_calc, () => (
    <View>
      <ThermalResistanceChain
        layers={[
          { label: '1/αi', value: '室内側表面抵抗' },
          { label: 'd1/λ1', value: '構造材(コンクリート等)' },
          { label: 'd2/λ2', value: '断熱材' },
          { label: '1/αo', value: '室外側表面抵抗' },
        ]}
      />
      <Steps title="熱貫流率Uの求め方" steps={[
        '各層の熱抵抗を求める：1/αi、d/λ（各材料層）、1/αo',
        '全熱抵抗Rt＝1/αi＋Σ(d/λ)＋1/αo（直列に加算）',
        '熱貫流率U＝1/Rt（抵抗の逆数）',
        'U値が小さいほど断熱性能が高い。熱橋（鉄筋等の貫通部）はこの経路から外れ局所的に熱が逃げる',
      ]} />
    </View>
  )),

  // ---- 省エネ・制御・ダクト ----
  ...entry(T_policy_tab, () => (
    <FlowSteps
      title="TAB（測定調整）の実施手順"
      steps={[
        { label: '風量・水量\n測定', sub: '系統全体' },
        { label: 'バランシング', sub: 'ダンパー・バルブ調整' },
        { label: '自動制御\n確認', sub: 'シーケンス調整' },
        { label: '最終確認\n測定', sub: '各吹出・吸込口' },
      ]}
      note="設計値どおりの風量・水量が各系統に配分されているかを測定・調整し、性能を確認する"
    />
  )),
  ...entry(T_policy_bei, () => (
    <FlowSteps
      title="建築物省エネ法：BEI評価フロー"
      steps={[
        { label: '設計一次\nエネルギー\n消費量', sub: '設計値' },
        { label: '基準一次\nエネルギー\n消費量', sub: '基準値' },
        { label: 'BEI＝\n設計値÷基準値', sub: '算出' },
        { label: 'ZEB水準判定', sub: 'ZEB:≦0 / Nearly ZEB:≦0.5 / 省エネ基準適合:≦1.0' },
      ]}
    />
  )),
  ...entry(T_duct_aspect, () => <DuctAspectCompare />),
  ...entry(T_duct_friction, () => <PressureLossFactors title="ダクト・配管の摩擦損失に影響する要因" />),
  ...entry(T_fan_pump_curve, () => <PumpCurve title="送風機・ポンプの特性曲線と運転点" />),
};
