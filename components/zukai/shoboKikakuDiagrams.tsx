import React from 'react';
import { View } from 'react-native';
import { Steps } from './ZukaiSvg';
import {
  SpecTable, ComparePanel, ThreeWayCompare, FlowSteps,
} from './GasSvg';
import {
  SpecBarChart, CeilingHeightChart, ZoneRingFloors, GasDetectorPlacement, WiringTopologyCompare,
} from './KenchikuBousaiSvg';
import {
  SpecTable3, RangeScale, TwoAxisMatrix, CardGrid, BeamClearanceDiagram, AirDuctLayout,
} from './ShoboKikakuSvg';

/**
 * 消防設備士 甲種「構造・機能（規格）」(sb-kikaku-001〜120) 専用の
 * 「設問ID → 図解コンポーネント」マップ。
 * MCQQuiz / MogiExam から getDiagram() 経由で参照される。
 * diagramRegistry.tsx は直接編集しない。
 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}

export const shoboKikakuDiagrams: Record<string, () => React.ReactNode> = {
  // ===== 001〜020：感知器の定義・規格値 =====
  ...entry(['sb-kikaku-001'], () => (
    <TwoAxisMatrix
      title="熱感知器の定義マトリクス"
      rowHead="温度条件" colHead="感知範囲"
      rowLabels={['温度上昇率', '一定温度']}
      colLabels={['一局所', '広範囲(累積)']}
      cells={[['差動式スポット型', '差動式分布型'], ['定温式スポット型等', '―']]}
      note="煙の濃度で作動するものは熱感知器ではない"
    />
  )),
  ...entry(['sb-kikaku-002'], () => (
    <RangeScale
      title="定温式の公称作動温度"
      min={60} max={150} unit="度"
      segments={[
        { from: 60, to: 80, label: '5度刻み', color: '#1E5FBE' },
        { from: 80, to: 150, label: '10度刻み', color: '#E65100' },
      ]}
      ticks={[60, 80, 150]}
      note="下限60度・上限150度、境目80度で刻みが変わる"
    />
  )),
  ...entry(['sb-kikaku-003'], () => (
    <ComparePanel
      title="補償式スポット型と熱複合式スポット型"
      left={{ head: '補償式スポット型', items: ['差動式+定温式の性能', '発信する信号は一つ'] }}
      right={{ head: '熱複合式スポット型', items: ['差動式+定温式の性能', '発信する信号は二以上'] }}
      note="熱煙複合式＝熱感知器＋煙感知器の性能"
    />
  )),
  ...entry(['sb-kikaku-004'], () => (
    <SpecTable
      title="煙感知器の区分"
      rows={[
        { k: 'イオン化式Spot型', v: '一局所のイオン電流の変化' },
        { k: '光電式Spot型', v: '一局所の受光量の変化' },
        { k: '光電式分離型', v: '広範囲(光軸上)の受光量の変化' },
        { k: 'アナログ式', v: '火災情報信号(濃度に対応)' },
      ]}
      note="分離型だけは「一局所」ではなく「広範囲」"
    />
  )),
  ...entry(['sb-kikaku-005'], () => (
    <RangeScale
      title="光電式分離型の公称監視距離"
      min={0} max={100} unit="m"
      segments={[{ from: 5, to: 100, label: '5m刻み', color: '#1E5FBE' }]}
      ticks={[5, 100]}
      note="分離型は5m以上100m以下・5m刻みで表示が必要"
    />
  )),
  ...entry(['sb-kikaku-006'], () => (
    <CardGrid
      title="炎感知器の4区分"
      cards={[
        { label: '紫外線式スポット型', desc: 'UVの変化を検出', color: '#1E5FBE' },
        { label: '赤外線式スポット型', desc: 'IRの変化を検出', color: '#2E7D32' },
        { label: '紫外線赤外線併用式', desc: '両方の変化を検出', color: '#E65100' },
        { label: '炎複合式スポット型', desc: 'UV式とIR式の性能を併有', color: '#6A1B9A' },
      ]}
      note="炎感知器は「光(UV・IR)」を見る感知器。いずれもスポット型"
    />
  )),
  ...entry(['sb-kikaku-007'], () => (
    <SpecTable
      title="感知器の表示事項"
      rows={[
        { k: '製造者名/商標', v: '誰が作ったか' },
        { k: '製造年', v: 'いつ作ったか' },
        { k: '型式・型式番号', v: '検定合格した型式' },
        { k: '種別・性能', v: '公称作動温度等' },
      ]}
      note="× 設置年月日は規格省令上の表示事項ではない"
    />
  )),
  ...entry(['sb-kikaku-008'], () => (
    <RangeScale
      title="蓄積型感知器の公称蓄積時間"
      min={0} max={60} unit="秒"
      segments={[{ from: 5, to: 60, label: '5秒刻み', color: '#1E5FBE' }]}
      ticks={[5, 60]}
      note="一瞬の煙では鳴らさず、続いたら鳴らす仕組み"
    />
  )),
  ...entry(['sb-kikaku-009'], () => (
    <SpecTable3
      title="感知器の感度種別"
      head={['感知器', '種別', '備考']}
      rows={[
        { item: '差動式Spot型', value: '1種・2種' },
        { item: '定温式Spot型', value: '特種・1種・2種' },
        { item: 'イオン化/光電Spot型', value: '1種・2種・3種' },
        { item: '光電式分離型', value: '1種・2種', note: '3種はない' },
      ]}
      note="番号が小さいほど感度が高い"
    />
  )),
  ...entry(['sb-kikaku-010'], () => (
    <SpecTable3
      title="空気管の規格値"
      head={['項目', '基準値', '備考']}
      rows={[
        { item: '肉厚', value: '0.3mm以上' },
        { item: '外径', value: '1.94mm以上' },
        { item: '継ぎ目なしの長さ', value: '20m以上', note: '1本あたり' },
      ]}
      note="細いが漏れない管であることが規格の要点"
    />
  )),
  ...entry(['sb-kikaku-011'], () => (
    <ComparePanel
      title="定温式の2形態"
      left={{ head: '定温式スポット型', items: ['外観が電線状以外', '一局所の温度で作動'] }}
      right={{ head: '定温式感知線型', items: ['外観が電線状', '線上のどこかで作動'] }}
      note="見た目が電線なら感知線型"
    />
  )),
  ...entry(['sb-kikaku-012'], () => (
    <SpecTable
      title="感知器の一般構造基準"
      rows={[
        { k: '防水性', v: '水滴が浸入しにくいこと' },
        { k: '耐腐食性', v: '腐食で機能異常を生じない' },
        { k: '充電部', v: '外部から容易に触れない' },
        { k: '保守性', v: '点検に必要な部分は容易に点検可' },
      ]}
      note="長期間・無人でも働き続けられる構造"
    />
  )),
  ...entry(['sb-kikaku-013'], () => (
    <SpecTable
      title="アナログ式感知器の考え方"
      rows={[
        { k: '熱アナログ式', v: '温度に対応する火災情報信号' },
        { k: 'イオン化/光電アナログ式', v: '煙濃度に対応する火災情報信号' },
        { k: '組み合わせる受信機', v: 'R型系(火災情報信号対応)' },
      ]}
      note="アナログ式は「値」を送り、判断は受信機が行う"
    />
  )),
  ...entry(['sb-kikaku-014'], () => (
    <RangeScale
      title="炎感知器の公称監視距離"
      min={0} max={60} unit="m"
      segments={[
        { from: 0, to: 20, label: '1m刻み', color: '#1E5FBE' },
        { from: 20, to: 60, label: '5m刻み', color: '#E65100' },
      ]}
      ticks={[20]}
      note="20mを境に刻みが粗くなる"
    />
  )),
  ...entry(['sb-kikaku-015'], () => (
    <FlowSteps
      title="光電式分離型感知器の構造"
      steps={[
        { label: '送光部', sub: '光を発信' },
        { label: '光軸', sub: '煙で受光量が減少' },
        { label: '受光部', sub: '受光量を監視' },
      ]}
      note="高天井・大空間を「線」で見張る"
    />
  )),
  ...entry(['sb-kikaku-016'], () => (
    <CardGrid
      title="差動式分布型感知器の3方式"
      cols={1}
      cards={[
        { label: '空気管式', desc: '空気の膨張をダイヤフラムで検出', color: '#1E5FBE' },
        { label: '熱電対式', desc: '熱起電力をメーターリレーで検出', color: '#2E7D32' },
        { label: '熱半導体式', desc: '半導体素子の抵抗変化を検出', color: '#E65100' },
      ]}
      note="いずれも広範囲の熱効果の累積で作動する"
    />
  )),
  ...entry(['sb-kikaku-017'], () => (
    <SpecTable3
      title="感知器の試験器具"
      head={['感知器', '試験器具', '備考']}
      rows={[
        { item: '熱感知器(Spot型)', value: '加熱試験器' },
        { item: '煙感知器(Spot型)', value: '加煙試験器' },
        { item: '光電式分離型', value: '減光フィルタ', note: '作動/不作動を確認' },
        { item: '差動式分布型(空気管)', value: 'テストポンプ等' },
      ]}
      note="感知の原理に合った刺激を与えるのが試験の原則"
    />
  )),
  ...entry(['sb-kikaku-018'], () => (
    <SpecTable
      title="信号の出し方による分類"
      rows={[
        { k: '通常の感知器', v: '一の火災信号' },
        { k: '多信号感知器', v: '条件ごとに二以上の火災信号' },
        { k: 'アナログ式感知器', v: '値に対応する火災情報信号' },
        { k: '補償式スポット型', v: '二性能でも信号は一つ' },
      ]}
      note="「何種類の信号を出すか」で分類する"
    />
  )),
  ...entry(['sb-kikaku-019'], () => (
    <SpecTable3
      title="設置環境別の感知器選定"
      head={['環境', '適応する感知器', '理由']}
      rows={[
        { item: '多量の水蒸気(厨房等)', value: '定温式(防水型)', note: '煙式は誤報しやすい' },
        { item: '著しく高温', value: '定温式' },
        { item: '排気ガス滞留(駐車場)', value: '差動式' },
        { item: '腐食性ガス', value: '耐酸/耐アルカリ型' },
      ]}
    />
  )),
  ...entry(['sb-kikaku-020'], () => (
    <ComparePanel
      title="絶縁抵抗の数値の区別"
      left={{ head: '感知器(機器の規格)', items: ['直流500Vの絶縁抵抗計', '50MΩ以上'] }}
      right={{ head: '配線(電気設備側)', items: ['対地150V以下は0.1MΩ以上', '桁も意味も異なる'] }}
      note="機器の規格値と現場配線の基準値を混同しない"
    />
  )),

  // ===== 021〜040：受信機・発信機・中継器 =====
  ...entry(['sb-kikaku-021', 'sb-kikaku-022'], () => (
    <WiringTopologyCompare
      title="P型受信機とR型受信機"
      left={{ label: 'P型', desc: '火災信号を共通の信号として受信', note: '回線ごとに配線' }}
      right={{ label: 'R型', desc: '固有の信号(アドレス)として受信', note: '多重伝送で配線が少ない' }}
      note="共通の信号ならP型、固有の信号ならR型"
    />
  )),
  ...entry(['sb-kikaku-023'], () => (
    <SpecTable
      title="受信機の型式記号"
      rows={[
        { k: 'P型', v: '共通の信号で火災を受信' },
        { k: 'R型', v: '固有の信号で火災を受信' },
        { k: 'GP型', v: 'P型＋ガス漏れ受信機能' },
        { k: 'GR型', v: 'R型＋ガス漏れ受信機能' },
      ]}
      note="先頭のGは「ガス漏れも見る」という意味"
    />
  )),
  ...entry(['sb-kikaku-024'], () => (
    <SpecTable
      title="火災表示の保持機能"
      rows={[
        { k: '火災灯(赤色)', v: '点灯を保持' },
        { k: '地区表示装置', v: '警戒区域の表示を保持' },
        { k: '主音響装置', v: '鳴動を保持(手動停止まで)' },
      ]}
      note="誰かが確認して操作するまで状態を消さない"
    />
  )),
  ...entry(['sb-kikaku-025'], () => (
    <SpecTable3
      title="P型受信機の級と回線数"
      head={['級', '回線数', '備考']}
      rows={[
        { item: 'P型1級', value: '制限なし', note: '大規模向け' },
        { item: 'P型2級', value: '5回線以下' },
        { item: 'P型3級', value: '1回線のみ', note: '予備電源も不要' },
      ]}
      note="級が上がるほど機能も回線数も大きい"
    />
  )),
  ...entry(['sb-kikaku-026'], () => (
    <SpecTable3
      title="P型受信機に必要な装置"
      head={['装置', '必要な級', '備考']}
      rows={[
        { item: '火災表示試験装置', value: '1級・2級・3級すべて' },
        { item: '火災灯・導通試験装置', value: 'P型1級多回線のみ' },
        { item: '電話連絡装置', value: 'P型1級のみ' },
      ]}
      note="級が下がるほど省略できる装置が増える"
    />
  )),
  ...entry(['sb-kikaku-027'], () => (
    <RangeScale
      title="受信機の表示までの所要時間"
      min={0} max={60} unit="秒"
      segments={[
        { from: 0, to: 5, label: '火災', color: '#D32F2F' },
        { from: 5, to: 60, label: 'ガス漏れ', color: '#E65100' },
      ]}
      ticks={[0, 5, 60]}
      note="火災は5秒、ガス漏れは60秒"
    />
  )),
  ...entry(['sb-kikaku-028'], () => (
    <SpecBarChart
      title="主音響装置の音圧基準"
      unit="dB以上"
      rows={[
        { label: '一般の受信機', value: 85, color: '#1E5FBE' },
        { label: 'P型3級等', value: 70, color: '#607D8B' },
      ]}
      note="測定は無響室・前方1m・定格電圧の90%"
    />
  )),
  ...entry(['sb-kikaku-029'], () => (
    <SpecTable3
      title="受信機の予備電源の容量"
      head={['段階', '内容', '時間']}
      rows={[
        { item: '監視状態', value: '継続する', note: '60分間' },
        { item: '火災表示', value: '2回線分+全地区音響', note: '10分間' },
      ]}
      note="「見張り60分＋鳴らし10分」と覚える"
    />
  )),
  ...entry(['sb-kikaku-030'], () => (
    <SpecTable
      title="蓄積式受信機のルール"
      rows={[
        { k: '蓄積時間', v: '5秒を超え60秒以内' },
        { k: '発信機の信号', v: '蓄積機能を自動解除' },
        { k: '目的', v: '非火災報(誤報)の抑制' },
      ]}
      note="機械の信号は待つが、人が押した信号は待たない"
    />
  )),
  ...entry(['sb-kikaku-031'], () => (
    <SpecBarChart
      title="地区音響装置の音圧基準"
      unit="dB以上"
      rows={[
        { label: '音声によるもの', value: 92, color: '#D32F2F' },
        { label: '音響によるもの', value: 90, color: '#1E5FBE' },
      ]}
      note="避難のための音は、受信機の音(85dB)より大きい"
    />
  )),
  ...entry(['sb-kikaku-032'], () => (
    <FlowSteps
      title="音声警報装置の構成"
      steps={[
        { label: 'シグナル', sub: '注意喚起音' },
        { label: '感知器作動警報', sub: '確認中の段階' },
        { label: '火災警報', sub: '避難を促す段階' },
      ]}
      note="段階を踏んでパニックと無用な避難を防ぐ"
    />
  )),
  ...entry(['sb-kikaku-033'], () => (
    <ComparePanel
      title="P型発信機の1級と2級"
      left={{ head: 'P型1級発信機', items: ['押しボタン＋確認灯', '電話ジャックあり'] }}
      right={{ head: 'P型2級発信機', items: ['押しボタンのみ', '確認灯・電話ジャックなし'] }}
      note="外箱の色はいずれも赤色"
    />
  )),
  ...entry(['sb-kikaku-034'], () => (
    <ComparePanel
      title="発信機の保護板の強度"
      left={{ head: '破壊式', items: ['20Nで壊れない', '80Nで確実に壊れる'] }}
      right={{ head: '押し外し式', items: ['15Nで外れない', '50Nで確実に外れる'] }}
      note="軽く触れて壊れず、本気で押せば必ず壊れる"
    />
  )),
  ...entry(['sb-kikaku-035'], () => (
    <SpecTable
      title="発信機の外箱と表示事項"
      rows={[
        { k: '外箱の色', v: '赤色' },
        { k: '表示事項', v: '発信機である旨' },
        { k: '表示事項', v: '型式・型式番号' },
        { k: '表示事項', v: '製造年・製造者名' },
      ]}
      note="赤い箱に「誰が・いつ作った何か」を書く"
    />
  )),
  ...entry(['sb-kikaku-036'], () => (
    <SpecTable3
      title="各段階の所要時間"
      head={['段階', '所要時間', '備考']}
      rows={[
        { item: '中継器(受信→発信)', value: '5秒以内' },
        { item: '受信機(受信→火災表示)', value: '5秒以内' },
        { item: 'ガス漏れ表示', value: '60秒以内', note: '別基準' },
      ]}
      note="火災に関する伝達は各段階5秒以内"
    />
  )),
  ...entry(['sb-kikaku-037'], () => (
    <ComparePanel
      title="中継器の電源方式"
      left={{ head: '受信機から電力供給', items: ['受信機側の予備電源で保護', '予備電源は不要'] }}
      right={{ head: '外部電源から電力供給', items: ['原則 予備電源が必要', '自前の電源が停電すると失う'] }}
      note="自前の電源で動くものは自前のバックアップを持つ"
    />
  )),
  ...entry(['sb-kikaku-038'], () => (
    <SpecTable
      title="受信機の予備電源の要件"
      rows={[
        { k: '電池の種類', v: '密閉型蓄電池' },
        { k: '主電源停止時', v: '自動的に予備電源へ切替' },
        { k: '主電源復旧時', v: '自動的に主電源へ切替' },
      ]}
      note="無人でも切り替わり、無人でも充電される"
    />
  )),
  ...entry(['sb-kikaku-039'], () => (
    <SpecTable
      title="受信機の表示事項"
      rows={[
        { k: '型式・型式番号', v: '性能を特定' },
        { k: '製造年/製造者名', v: '素性を明らかに' },
        { k: '種別・回線数', v: 'P型1級など' },
      ]}
      note="× 設置する防火対象物の名称は表示事項ではない"
    />
  )),
  ...entry(['sb-kikaku-040'], () => (
    <FlowSteps
      title="アナログ式感知器の段階表示"
      steps={[
        { label: '火災情報信号', sub: '温度/煙濃度' },
        { label: '注意表示', sub: 'しきい値1' },
        { label: '火災表示', sub: 'しきい値2' },
      ]}
      note="値が上がるにつれて警報の段階も上がる"
    />
  )),

  // ===== 041〜060：消防用ホース・消火器・SPヘッド等 =====
  ...entry(['sb-kikaku-041'], () => (
    <CardGrid
      title="消防用ホースの4種類"
      cards={[
        { label: '平ホース', desc: '使用しないとき扁平になる', color: '#1E5FBE' },
        { label: '保形ホース', desc: '常時断面が円形を保つ', color: '#2E7D32' },
        { label: '濡れホース', desc: '外面が水で濡れ耐火炎性が高い', color: '#E65100' },
        { label: '大容量泡放水砲用', desc: '大容量泡放水砲専用', color: '#6A1B9A' },
      ]}
      note="消防用ホースは自主表示対象機械器具等"
    />
  )),
  ...entry(['sb-kikaku-042'], () => (
    <SpecTable
      title="消防用ホースの呼称と表示"
      rows={[
        { k: '呼称', v: '内径に対応する区分(長さではない)' },
        { k: '表示事項', v: '製造者名/製造年/呼称/長さ' },
        { k: '1号消火栓', v: '呼称40・50が一般的' },
        { k: '屋外消火栓', v: '呼称65が一般的' },
      ]}
      note="呼称は太さ、長さは別表示"
    />
  )),
  ...entry(['sb-kikaku-043'], () => (
    <ComparePanel
      title="消防用ホースの結合金具"
      left={{ head: '差込式', items: ['差し金具(オス側)', '受け金具(メス側)'] }}
      right={{ head: 'ねじ式', items: ['おす金具', 'めす金具'] }}
      note="結合方式は2つ、いずれも自主表示対象"
    />
  )),
  ...entry(['sb-kikaku-044'], () => (
    <SpecTable3
      title="消火器の能力単位と大型消火器"
      head={['火災区分', '能力単位', '備考']}
      rows={[
        { item: 'A火災(普通)', value: '数値で表示' },
        { item: 'B火災(油)', value: '数値で表示' },
        { item: 'C火災(電気)', value: '数値なし', note: '適応する旨のみ' },
        { item: '大型消火器', value: 'A10以上orB20以上', note: '＋薬剤量条件' },
      ]}
      note="数値が付くのはAとBだけ"
    />
  )),
  ...entry(['sb-kikaku-045'], () => (
    <ComparePanel
      title="消火器の使用温度範囲"
      left={{ head: 'その他の消火器', items: ['0度以上40度以下'] }}
      right={{ head: '化学泡消火器', items: ['5度以上40度以下', '化学反応のため下限が高い'] }}
      note="化学反応を使う化学泡だけ下限が高い"
    />
  )),
  ...entry(['sb-kikaku-046'], () => (
    <SpecTable
      title="消火器の安全栓の要件"
      rows={[
        { k: '引き抜く方向', v: '上方向(レバー操作と別方向)' },
        { k: '動作数', v: '一動作で容易に引き抜ける' },
        { k: 'リング内径', v: '2cm以上(手袋でも掛かる)' },
      ]}
      note="普段は外れず、いざというときは一発で抜ける"
    />
  )),
  ...entry(['sb-kikaku-047'], () => (
    <SpecTable3
      title="消火器の動作数"
      head={['消火器', '動作数', '備考']}
      rows={[
        { item: '手さげ式(化学泡除く)', value: '一動作' },
        { item: '化学泡/据置式/背負式', value: '二動作以内' },
        { item: '車載式', value: '三動作以内' },
      ]}
      note="安全栓を外す等の動作は数えない"
    />
  )),
  ...entry(['sb-kikaku-048'], () => (
    <SpecTable3
      title="消火器の放射性能(摂氏20度)"
      head={['項目', '基準', '備考']}
      rows={[
        { item: '放射時間', value: '10秒以上' },
        { item: '放射量(一般)', value: '90%以上' },
        { item: '放射量(化学泡)', value: '85%以上' },
      ]}
      note="「10秒以上・9割以上」(化学泡は8割5分以上)"
    />
  )),
  ...entry(['sb-kikaku-049'], () => (
    <SpecTable
      title="消火器の表示事項"
      rows={[
        { k: '種別・使用方法', v: '使用温度範囲とともに' },
        { k: '能力単位', v: 'A火災/B火災の数値' },
        { k: '放射時間・放射距離', v: '性能を示す' },
        { k: '製造番号・製造年', v: '製造者名とともに' },
      ]}
      note="× 設置場所の階数・室名は表示事項ではない"
    />
  )),
  ...entry(['sb-kikaku-050'], () => (
    <SpecBarChart
      title="消火器の外面の塗色"
      unit="%以上"
      rows={[
        { label: 'CO2消火器(緑)', value: 50, color: '#2E7D32' },
        { label: '一般消火器(赤)', value: 25, color: '#D32F2F' },
      ]}
      note="CO2消火器は高圧ガス容器として緑が半分以上"
    />
  )),
  ...entry(['sb-kikaku-051'], () => (
    <SpecTable3
      title="SPヘッドの表示温度とフレーム色"
      head={['表示温度', '色', '']}
      rows={[
        { item: '60度未満', value: '黒', color: '#222222' },
        { item: '60以上75未満', value: '無色(色別なし)', color: '#9E9E9E' },
        { item: '75以上121未満', value: '白', color: '#BDBDBD' },
        { item: '121以上162未満', value: '青', color: '#1E5FBE' },
        { item: '162以上200未満', value: '赤', color: '#D32F2F' },
        { item: '200以上260未満', value: '緑', color: '#2E7D32' },
        { item: '260以上', value: '黄', color: '#F9A825' },
      ]}
      note="黒→無→白→青→赤→緑→黄の順で高温になる"
    />
  )),
  ...entry(['sb-kikaku-052'], () => (
    <SpecTable3
      title="閉鎖型スプリンクラーヘッドの区分"
      head={['区分', '内容', '備考']}
      rows={[
        { item: '種類', value: '標準型/小区画型/側壁型/水平型' },
        { item: '感度種別', value: '1種(速動型)・2種', note: '番号小=感度高' },
      ]}
      note="種類は散水形態、種別は感熱の速さで分ける"
    />
  )),
  ...entry(['sb-kikaku-053'], () => (
    <Steps
      title="放水量と放水圧力の関係"
      steps={[
        '放水量は放水圧力の平方根に比例する(正比例ではない)',
        '標準型ヘッド：0.1MPaで毎分80L以上',
        '圧力を4倍にしても放水量は2倍にしかならない',
      ]}
    />
  )),
  ...entry(['sb-kikaku-054'], () => (
    <ThreeWayCompare
      title="流水検知装置の3方式"
      panels={[
        { head: '湿式', items: ['二次側に常時充水', '一般的な建物向け'], color: '#1E5FBE' },
        { head: '乾式', items: ['二次側に圧縮空気', '凍結のおそれがある場所'], color: '#2E7D32' },
        { head: '予作動式', items: ['感知器と連動', '水損を嫌う場所'], color: '#E65100' },
      ]}
      note="流水を検知して信号または警報を発する"
    />
  )),
  ...entry(['sb-kikaku-055'], () => (
    <FlowSteps
      title="一斉開放弁のしくみ"
      steps={[
        { label: '起動装置', sub: '感知器/手動' },
        { label: '弁が開く', sub: '一斉開放弁' },
        { label: '一斉放水', sub: '二次側の全ヘッド' },
      ]}
      note="停止には制御弁の操作が必要"
    />
  )),
  ...entry(['sb-kikaku-056'], () => (
    <SpecTable3
      title="金属製避難はしごの寸法"
      head={['部位', '間隔', '備考']}
      rows={[
        { item: '縦棒の間隔', value: '30〜50cm', note: '内法寸法' },
        { item: '横桟の間隔', value: '25〜35cm', note: '等間隔' },
      ]}
      note="「縦は30〜50、横は25〜35」と数字で覚える"
    />
  )),
  ...entry(['sb-kikaku-057'], () => (
    <SpecTable3
      title="緩降機の構成と性能"
      head={['項目', '内容', '']}
      rows={[
        { item: '構成', value: '調速器/連結部/ロープ/着用具/緊結金具' },
        { item: '降下速度', value: '毎秒16〜150cm' },
      ]}
      note="調速器が速度を決め、人はぶら下がるだけ"
    />
  )),
  ...entry(['sb-kikaku-058'], () => (
    <ComparePanel
      title="救助袋の2種類"
      left={{ head: '斜降式', items: ['平均降下速度 毎秒7m以下', '下部支持装置で地上に固定'] }}
      right={{ head: '垂直式', items: ['平均降下速度 毎秒4m以下', '袋内の摩擦で減速'] }}
      note="斜めは速く(7m)、垂直は遅く(4m)抑える"
    />
  )),
  ...entry(['sb-kikaku-059'], () => (
    <SpecTable3
      title="泡消火薬剤の要点"
      head={['項目', '内容', '備考']}
      rows={[
        { item: '種類', value: 'たん白/界面活性剤/水成膜' },
        { item: '低発泡', value: '膨張率20倍以下' },
        { item: '高発泡', value: '膨張率80倍以上' },
      ]}
      note="25%還元時間は長いほど泡が持続する"
    />
  )),
  ...entry(['sb-kikaku-060'], () => (
    <FlowSteps
      title="消防用機械器具等の検定制度"
      steps={[
        { label: '型式承認', sub: '総務大臣' },
        { label: '型式適合検定', sub: '検定協会・登録機関' },
        { label: '合格の表示', sub: '販売・設置が可能' },
      ]}
      note="大臣が型式を承認し、協会が個々の製品を検定する"
    />
  )),

  // ===== 061〜075：ガス漏れ検知器・漏電火災警報器・非常警報設備・誘導灯 =====
  ...entry(['sb-kikaku-061'], () => (
    <CardGrid
      title="ガス漏れ検知器の3方式"
      cols={1}
      cards={[
        { label: '半導体式', desc: 'ガス接触による抵抗変化を検出', color: '#1E5FBE' },
        { label: '接触燃焼式', desc: 'ガスの燃焼熱による抵抗変化を検出', color: '#2E7D32' },
        { label: '気体熱伝導度式', desc: 'ガスによる熱伝導率の変化を検出', color: '#E65100' },
      ]}
      note="検知するのは「熱・煙・炎」ではなく「ガス」"
    />
  )),
  ...entry(['sb-kikaku-062'], () => (
    <GasDetectorPlacement
      heavierThanAir={false}
      gasName="都市ガス等"
      title="ガスの比重と検知器の設置高さ"
      note="軽ければ上、重ければ下に検知器を置く"
    />
  )),
  ...entry(['sb-kikaku-063'], () => (
    <RangeScale
      title="ガス漏れ表示までの時間"
      min={0} max={60} unit="秒"
      segments={[
        { from: 0, to: 40, label: '検知器の遅延', color: '#1E5FBE' },
        { from: 40, to: 60, label: '受信機表示まで', color: '#E65100' },
      ]}
      ticks={[0, 40, 60]}
      note="火災は5秒、ガス漏れは60秒と対比して覚える"
    />
  )),
  ...entry(['sb-kikaku-064'], () => (
    <SpecTable
      title="検知区域警報装置の役割"
      rows={[
        { k: '設置場所', v: '検知器が作動した現場付近' },
        { k: '鳴動', v: '検知器の作動と連動して自動' },
        { k: '目的', v: 'その場の人にガス漏れを知らせる' },
      ]}
      note="× 消火設備を起動する機能はない"
    />
  )),
  ...entry(['sb-kikaku-065'], () => (
    <SpecTable3
      title="漏電火災警報器の変流器の設置位置"
      head={['方式', '設置場所', '備考']}
      rows={[
        { item: '屋外型', value: '引込線の屋外部分', note: '雨水に耐える' },
        { item: '屋内型', value: '引込口に近接した屋内', note: '点検が容易な位置' },
        { item: 'B種接地線方式', value: '接地線の途中' },
      ]}
      note="定格電流は電路の定格電流以上を選ぶ"
    />
  )),
  ...entry(['sb-kikaku-066'], () => (
    <RangeScale
      title="漏電火災警報器の公称作動電流"
      min={0} max={500} unit="mA"
      segments={[{ from: 100, to: 400, label: '設定範囲', color: '#1E5FBE' }]}
      ticks={[100, 400]}
      note="漏電火災警報器は「火災を防ぐ」ための機器で桁が大きい"
    />
  )),
  ...entry(['sb-kikaku-067'], () => (
    <SpecTable3
      title="漏電火災警報器の構成"
      head={['機器', '役割', '数値']}
      rows={[
        { item: '変流器', value: '漏えい電流を検出', note: '引込線側の電路' },
        { item: '受信機', value: '信号を受けて報知', note: '200mA以下' },
        { item: '感度調整装置', value: '作動電流を調整', note: '最大1A以下' },
      ]}
      note="検出は変流器、報知は受信機が担う"
    />
  )),
  ...entry(['sb-kikaku-068'], () => (
    <SpecBarChart
      title="非常警報設備の音圧基準"
      unit="dB以上"
      rows={[
        { label: '音声警報', value: 92, color: '#D32F2F' },
        { label: '非常ベル/自動式サイレン', value: 90, color: '#1E5FBE' },
      ]}
      note="測定位置はいずれも中心から前方1メートル"
    />
  )),
  ...entry(['sb-kikaku-069'], () => (
    <SpecTable3
      title="非常警報設備の起動装置"
      head={['項目', '基準', '備考']}
      rows={[
        { item: '配置', value: '歩行距離50m以下', note: '各階ごと' },
        { item: '高さ', value: '0.8〜1.5m', note: '操作しやすい高さ' },
        { item: '表示灯', value: '15度・10mで識別', note: '赤色の灯火' },
      ]}
      note="数値は自動火災報知設備の発信機と共通"
    />
  )),
  ...entry(['sb-kikaku-070'], () => (
    <SpecTable3
      title="放送区域の面積とスピーカーの級"
      head={['放送区域', '使用できる級', '']}
      rows={[
        { item: '100㎡超', value: 'L級' },
        { item: '50〜100㎡', value: 'L級またはM級' },
        { item: '50㎡以下', value: 'L・M・S級' },
      ]}
      note="各部分から水平距離10m以下にスピーカーを配置"
    />
  )),
  ...entry(['sb-kikaku-071'], () => (
    <SpecTable3
      title="放送設備に求められる要件"
      head={['項目', '要件', '備考']}
      rows={[
        { item: '非常電源', value: '10分間以上作動' },
        { item: '操作装置', value: '防災センター等', note: '常時人がいる場所' },
        { item: '起動', value: '感知器と連動', note: '出火階へ優先放送' },
      ]}
      note="停電時にも確実に放送できることが要件"
    />
  )),
  ...entry(['sb-kikaku-072'], () => (
    <CardGrid
      title="誘導灯の3種類"
      cols={1}
      cards={[
        { label: '避難口誘導灯', desc: '緑地に白の図記号・避難口の位置', color: '#2E7D32' },
        { label: '通路誘導灯', desc: '白地に緑の図記号・避難の方向', color: '#1E5FBE' },
        { label: '客席誘導灯', desc: '床面0.2ルクス以上・客席の足元', color: '#E65100' },
      ]}
      note="誘導灯と非常用照明装置は別の設備"
    />
  )),
  ...entry(['sb-kikaku-073'], () => (
    <SpecTable3
      title="誘導灯の級と表示面の縦寸法"
      head={['級', '表示面の縦寸法', '視認距離']}
      rows={[
        { item: 'A級', value: '0.4m以上', note: '最も長い' },
        { item: 'B級', value: '0.2〜0.4m未満', note: '中程度' },
        { item: 'C級', value: '0.1〜0.2m未満', note: '短い' },
      ]}
      note="表示面が大きい級ほど有効範囲も広い"
    />
  )),
  ...entry(['sb-kikaku-074'], () => (
    <RangeScale
      title="誘導灯の非常電源の容量"
      min={0} max={60} unit="分"
      segments={[
        { from: 0, to: 20, label: '原則', color: '#1E5FBE' },
        { from: 20, to: 60, label: '地下街・大規模等', color: '#E65100' },
      ]}
      ticks={[20, 60]}
      note="避難に時間を要するほど長い容量が必要"
    />
  )),
  ...entry(['sb-kikaku-075'], () => (
    <FlowSteps
      title="誘導灯の点滅・音声誘導機能"
      steps={[
        { label: '感知器作動', sub: '自動火災報知設備と連動' },
        { label: '避難口誘導灯', sub: '点滅・音声で強調' },
        { label: '防火戸閉鎖等', sub: '自動的に停止' },
      ]}
      note="点滅・音声機能は避難口誘導灯のみに設ける"
    />
  )),

  // ===== 076〜080：スプリンクラーヘッド詳細・補助散水栓等 =====
  ...entry(['sb-kikaku-076', 'sb-kikaku-077'], () => (
    <SpecTable3
      title="SPヘッドの配置基準と散水性能"
      head={['種別', '水平距離', '放水量']}
      rows={[
        { item: '標準型', value: '2.1/2.3m以下', note: '80L/分以上' },
        { item: '小区画型', value: '2.6m以下', note: '50L/分以上(客室等)' },
        { item: '側壁型', value: '前方3.6m左右1.8m', note: '80L/分以上(壁面)' },
      ]}
      note="天井中央に設けにくい廊下等では側壁型を用いる"
    />
  )),
  ...entry(['sb-kikaku-078'], () => (
    <SpecTable3
      title="補助散水栓の基準"
      head={['項目', '基準値', '比較']}
      rows={[
        { item: '水平距離', value: '15m以下', note: '2号消火栓は25m以下' },
        { item: '放水圧力', value: '0.25MPa以上', note: '2号消火栓と同じ' },
        { item: '放水量', value: '60L/分以上', note: '2号消火栓と同じ' },
      ]}
      note="SPヘッドを設置できない部分(パイプダクト等)を補う"
    />
  )),
  ...entry(['sb-kikaku-079'], () => (
    <SpecTable3
      title="流水検知装置に求められる性能"
      head={['項目', '基準', '理由']}
      rows={[
        { item: '圧力損失', value: '0.05MPa以下', note: 'ポンプ揚程への影響を抑える' },
        { item: '耐圧', value: '最高使用圧力の1.5倍', note: '漏水と変形がないこと' },
        { item: '作動', value: '規定流量で確実に信号' },
      ]}
      note="配管の途中に設けるため損失に制限がある"
    />
  )),
  ...entry(['sb-kikaku-080'], () => (
    <SpecTable3
      title="一斉開放弁に求められる要件"
      head={['項目', '内容', '備考']}
      rows={[
        { item: '耐圧', value: '最高使用圧力の1.5倍', note: '漏水と変形がないこと' },
        { item: '開放性能', value: '起動後すみやかに全開', note: '自動では閉じない' },
        { item: '制度上の位置づけ', value: '検定対象機械器具等' },
      ]}
      note="放水の起点となるため高い信頼性が求められる"
    />
  )),

  // ===== 081〜092：検定制度・消防設備士免状・点検・報告 =====
  ...entry(['sb-kikaku-081', 'sb-kikaku-082'], () => (
    <ComparePanel
      title="検定対象と自主表示対象の区分"
      left={{ head: '検定対象機械器具等', items: ['消火器・感知器・受信機', '緩降機・SPヘッド等', '協会等が個々に検定'] }}
      right={{ head: '自主表示対象機械器具等', items: ['消防用ホース・結合金具', '動力消防ポンプ・漏電警報器', '製造者が自ら規格適合を確認'] }}
      note="表示のないものは販売できない点は共通"
    />
  )),
  ...entry(['sb-kikaku-083'], () => (
    <FlowSteps
      title="型式失効の流れ"
      steps={[
        { label: '規格改正', sub: '技術基準の変更' },
        { label: '型式承認の失効', sub: '総務大臣が効力を失わせる' },
        { label: '新規検定は不可', sub: '既設は経過措置あり' },
      ]}
      note="失効後は新たな型式適合検定ができなくなる"
    />
  )),
  ...entry(['sb-kikaku-084'], () => (
    <SpecTable3
      title="消防設備士免状の区分"
      head={['区分', '類', '業務']}
      rows={[
        { item: '甲種', value: '特類+第1〜5類', note: '工事・整備・点検' },
        { item: '乙種', value: '第1〜7類', note: '整備・点検のみ' },
        { item: '乙種のみ', value: '第6類(消火器)・第7類(漏電)' },
      ]}
      note="甲種に第6類と第7類は存在しない"
    />
  )),
  ...entry(['sb-kikaku-085'], () => (
    <SpecTable3
      title="甲種消防設備士の指定区分"
      head={['類', '対象設備', '系統']}
      rows={[
        { item: '第1類', value: '屋内消火栓・SP・水噴霧等', note: '水系' },
        { item: '第2類', value: '泡消火設備', note: '泡系' },
        { item: '第3類', value: '不活性ガス等の消火設備', note: 'ガス系' },
        { item: '第4類', value: '自火報・ガス漏れ警報設備', note: '警報系' },
        { item: '第5類', value: '避難器具' },
      ]}
      note="自動火災報知設備とガス漏れ警報設備は第4類"
    />
  )),
  ...entry(['sb-kikaku-086'], () => (
    <ComparePanel
      title="免状の書換えと再交付"
      left={{ head: '書換え', items: ['記載事項(氏名等)の変更', '交付or居住地/勤務地の知事へ'] }}
      right={{ head: '再交付', items: ['亡失・滅失・汚損・破損', '交付or書換えをした知事へ'] }}
      note="亡失した免状を発見→10日以内に提出"
    />
  )),
  ...entry(['sb-kikaku-087'], () => (
    <FlowSteps
      title="消防設備士講習の受講時期"
      steps={[
        { label: '免状交付', sub: '業務に従事' },
        { label: '最初の講習', sub: '2年以内' },
        { label: '以後の講習', sub: '5年以内ごと' },
      ]}
      note="違反すると免状の返納を命じられることがある"
    />
  )),
  ...entry(['sb-kikaku-088', 'sb-kikaku-120'], () => (
    <ComparePanel
      title="着工届と設置届の違い"
      left={{ head: '着工届', items: ['甲種消防設備士が届出', '着手の10日前まで'] }}
      right={{ head: '設置届', items: ['防火対象物の関係者が届出', '完了後4日以内+検査を受ける'] }}
      note="届出者も時期も異なる点が出題の急所"
    />
  )),
  ...entry(['sb-kikaku-089'], () => (
    <SpecTable3
      title="消防用設備等の点検の種類"
      head={['点検', '内容', '周期']}
      rows={[
        { item: '機器点検', value: '外観と機能の確認', note: '6か月に1回' },
        { item: '総合点検', value: '作動させて総合的に確認', note: '1年に1回' },
      ]}
      note="6か月と1年の二本立てで点検を行う"
    />
  )),
  ...entry(['sb-kikaku-090'], () => (
    <SpecTable3
      title="点検結果の報告周期"
      head={['区分', '例', '周期']}
      rows={[
        { item: '特定防火対象物', value: '劇場・ホテル・病院等', note: '1年に1回' },
        { item: '非特定防火対象物', value: '共同住宅・事務所等', note: '3年に1回' },
      ]}
      note="人命危険が大きい特定防火対象物ほど周期が短い"
    />
  )),
  ...entry(['sb-kikaku-091'], () => (
    <ComparePanel
      title="消防用設備等の設置単位"
      left={{ head: '原則', items: ['防火対象物1棟を1単位'] }}
      right={{ head: '例外', items: ['耐火構造の床・壁で完全区画→別棟扱い', '複合用途は原則用途ごと(施行令9条)'] }}
      note="完全に区画されていれば別棟として扱える"
    />
  )),
  ...entry(['sb-kikaku-092'], () => (
    <SpecTable3
      title="既存不適格と適用除外"
      head={['区分', '扱い', '例']}
      rows={[
        { item: '原則', value: '従前の基準が適用', note: '既存不適格' },
        { item: '常に新基準', value: '施行令34条に列挙', note: '消火器・避難器具・誘導灯等' },
        { item: '新基準となる場合', value: '増改築・用途変更等' },
      ]}
      note="人命に直結する設備は遡って適用される"
    />
  )),

  // ===== 093〜100：感知器の設置基準 =====
  ...entry(['sb-kikaku-093'], () => (
    <CeilingHeightChart
      title="感知器の取付け面の高さと設置できる種別"
      types={[
        { name: '熱感知器(Spot型)', maxHeight: 8, color: '#1E5FBE' },
        { name: '差動式分布型/煙2種', maxHeight: 15, color: '#2E7D32' },
        { name: '煙1種・炎感知器', maxHeight: 24, color: '#E65100' },
      ]}
      targetHeight={20}
      maxScale={24}
      note="天井が高くなるほど設置できる種別は減る"
    />
  )),
  ...entry(['sb-kikaku-094'], () => (
    <SpecTable3
      title="感知器を設けないことができる場所"
      head={['場所', '理由', '']}
      rows={[
        { item: '耐火構造建物の天井裏', value: '延焼のおそれが小さい' },
        { item: '外部の気流が流通する場所', value: '熱煙が有効に到達しない', note: '上屋等' },
        { item: '便所・浴室等', value: '可燃物が著しく少ない' },
      ]}
      note="火災発生のおそれが著しく少ない場所が対象"
    />
  )),
  ...entry(['sb-kikaku-095'], () => (
    <BeamClearanceDiagram
      title="はりによる感知区域の区分"
      heatThreshold={0.4}
      smokeThreshold={0.6}
    />
  )),
  ...entry(['sb-kikaku-096'], () => (
    <SpecTable3
      title="差動式分布型感知器(空気管式)の基準"
      head={['項目', '基準値', '備考']}
      rows={[
        { item: '露出部分', value: '20m以上', note: '感知区域ごと' },
        { item: '検出部に接続する管長', value: '100m以下' },
        { item: '検出部の傾斜', value: '5度以上傾けない', note: '点検容易な位置' },
      ]}
      note="20mと100mと5度が数値の柱"
    />
  )),
  ...entry(['sb-kikaku-097'], () => (
    <SpecTable3
      title="設置環境に応じた感知器の選定(試験)"
      head={['場所の状況', '適応する感知器', '理由']}
      rows={[
        { item: '水蒸気が多量に滞留', value: '定温式(防水型)', note: '煙式は誤報しやすい' },
        { item: '腐食性ガスが発生', value: '耐酸/耐アルカリ型' },
        { item: 'じんあいが多量に滞留', value: '定温式/差動式分布型', note: '煙感知器は不適' },
      ]}
    />
  )),
  ...entry(['sb-kikaku-098'], () => (
    <ZoneRingFloors title="地区音響装置の区分鳴動方式" />
  )),
  ...entry(['sb-kikaku-099'], () => (
    <SpecTable3
      title="地区音響装置の設置基準"
      head={['項目', '基準値', '備考']}
      rows={[
        { item: '配置', value: '水平距離25m以下', note: '各階ごとに判定' },
        { item: '音圧(ベル等)', value: '90dB以上' },
        { item: '音圧(音声)', value: '92dB以上' },
      ]}
      note="25mと90dBが基本の数値"
    />
  )),
  ...entry(['sb-kikaku-100'], () => (
    <SpecTable3
      title="感知器の設置位置に関する数値"
      head={['項目', '基準', '対象']}
      rows={[
        { item: '吹出口からの距離', value: '1.5m以上', note: '炎感知器を除く' },
        { item: '廊下・通路(煙)', value: '歩行距離30m(3種20m)に1個' },
        { item: '階段・傾斜路(煙)', value: '垂直距離15m(3種10m)に1個' },
      ]}
      note="気流の影響を避けることが設置位置の要点"
    />
  )),

  // ===== 101〜115：消火設備・避難設備・消火活動上必要な施設 =====
  ...entry(['sb-kikaku-101'], () => (
    <ComparePanel
      title="パッケージ型消火設備 I型とII型"
      left={{ head: 'I型', items: ['地階除く階数6以上でも可', '屋内消火栓設備の代替'] }}
      right={{ head: 'II型', items: ['より小規模な防火対象物', '屋内消火栓設備の代替'] }}
      note="いずれも人が操作して放射する"
    />
  )),
  ...entry(['sb-kikaku-102'], () => (
    <ComparePanel
      title="2つのパッケージ型設備"
      left={{ head: 'パッケージ型消火設備', items: ['人が操作して放射', '屋内消火栓設備の代替'] }}
      right={{ head: 'パッケージ型自動消火設備', items: ['感知部が自動検知・自動放射', 'スプリンクラー設備の代替'] }}
      note="自動かどうかで代替できる設備が変わる"
    />
  )),
  ...entry(['sb-kikaku-103'], () => (
    <ComparePanel
      title="不活性ガス消火剤の種類"
      left={{ head: '二酸化炭素', items: ['窒息作用＋冷却作用', '退避のための遅延装置が必要'] }}
      right={{ head: '窒素・アルゴン混合ガス', items: ['酸素濃度の低下', '人体への危険性が低い'] }}
      note="いずれも電気室・サーバー室等に用いる"
    />
  )),
  ...entry(['sb-kikaku-104'], () => (
    <SpecTable
      title="ハロゲン化物消火剤の特徴"
      rows={[
        { k: '主な消火作用', v: '負触媒作用(抑制作用)' },
        { k: '代表的な薬剤', v: 'ハロン(オゾン層破壊物質)' },
        { k: '現状', v: '新規製造は全廃、既存を回収・再配分' },
      ]}
      note="負触媒作用は燃焼の連鎖反応そのものを止める"
    />
  )),
  ...entry(['sb-kikaku-105'], () => (
    <SpecTable3
      title="粉末消火剤の種類と適応火災"
      head={['主成分', '着色', '適応する火災']}
      rows={[
        { item: 'りん酸塩類(ABC粉末)', value: '淡紅色', note: '普通・油・電気' },
        { item: '炭酸水素ナトリウム', value: '白色', note: '油・電気' },
        { item: '炭酸水素カリウム', value: '紫色', note: '油・電気' },
      ]}
      note="ABC粉末はりん酸塩類を主成分とする"
    />
  )),
  ...entry(['sb-kikaku-106'], () => (
    <SpecTable3
      title="泡消火設備のヘッド"
      head={['種類', '配置基準', '特徴']}
      rows={[
        { item: 'フォームヘッド', value: '表面積9㎡に1個以上', note: '泡を放出' },
        { item: 'フォームウォーターSP', value: '床面積8㎡に1個以上', note: '放水と発泡を兼ねる' },
        { item: '高発泡用泡放出口', value: '区画容積に応じる' },
      ]}
      note="防護対象物の性質に応じて使い分ける"
    />
  )),
  ...entry(['sb-kikaku-107'], () => (
    <SpecTable
      title="水噴霧消火設備の特徴"
      rows={[
        { k: '消火作用', v: '窒息作用＋冷却作用(霧状の水)' },
        { k: '適応する火災', v: '油火災・電気火災' },
        { k: '付帯設備', v: '排水設備(駐車場等)' },
      ]}
      note="霧状にすることで油火災にも用いることができる"
    />
  )),
  ...entry(['sb-kikaku-108'], () => (
    <SpecTable3
      title="屋外消火栓設備の基準"
      head={['項目', '基準値', '備考']}
      rows={[
        { item: '水平距離', value: '40m以下', note: '建築物の各部分から' },
        { item: '放水圧力/放水量', value: '0.25MPa以上/350L/分以上' },
        { item: '水源水量', value: '個数(最大2)×7㎥以上' },
      ]}
      note="建築物の1階と2階の火災に対応する設備"
    />
  )),
  ...entry(['sb-kikaku-109'], () => (
    <SpecTable3
      title="連結送水管の要点"
      head={['項目', '基準', '備考']}
      rows={[
        { item: '放水口の設置階', value: '3階以上の各階' },
        { item: '水平距離', value: '50m以下', note: '地下街等は25m以下' },
        { item: '加圧送水装置', value: '高さ70m超で必要' },
      ]}
      note="在館者ではなく消防隊が使用する設備"
    />
  )),
  ...entry(['sb-kikaku-110'], () => (
    <SpecTable3
      title="連結散水設備の要点"
      head={['項目', '基準', '備考']}
      rows={[
        { item: '設置対象', value: '地階床面積合計700㎡以上' },
        { item: '散水ヘッド', value: '開放型・閉鎖型' },
        { item: '1送水区域', value: '開放型10個以下' },
      ]}
      note="地階へ送水して天井から散水する設備"
    />
  )),
  ...entry(['sb-kikaku-111'], () => (
    <SpecTable3
      title="非常コンセント設備の基準"
      head={['項目', '基準', '備考']}
      rows={[
        { item: '設置対象', value: '11階以上の階/地下街1000㎡以上' },
        { item: '電源', value: '単相100V・15A以上', note: '保護箱に収める' },
        { item: '配置', value: '水平距離50m以下' },
      ]}
      note="消防隊の資機材用の電源を確保する設備"
    />
  )),
  ...entry(['sb-kikaku-112'], () => (
    <SpecTable3
      title="無線通信補助設備の要点"
      head={['項目', '内容', '備考']}
      rows={[
        { item: '設置対象', value: '延べ面積1000㎡以上の地下街' },
        { item: '構成', value: '漏えい同軸ケーブル/アンテナ/接続端子', note: '耐熱性を有すること' },
        { item: '接続端子', value: '地上の消防隊が使える位置' },
      ]}
      note="消防隊相互の無線連絡を可能にする設備"
    />
  )),
  ...entry(['sb-kikaku-113'], () => (
    <SpecTable3
      title="排煙設備の主な基準"
      head={['項目', '基準', '備考']}
      rows={[
        { item: '排煙口までの水平距離', value: '30m以下', note: '防煙区画ごと' },
        { item: '排煙口の位置', value: '天井/壁の上部', note: '天井から80cm以内' },
        { item: '手動起動装置の高さ', value: '0.8〜1.5m', note: '非常電源を附置' },
      ]}
      note="煙は上部にたまるため排煙口も上部に設ける"
    />
  )),
  ...entry(['sb-kikaku-114'], () => (
    <CardGrid
      title="泡消火薬剤の混合方式"
      cards={[
        { label: 'プレッシャープロポーショナー', desc: '吐出側の圧力水を薬剤タンクへ', color: '#1E5FBE' },
        { label: 'ポンプ・プロポーショナー', desc: '吸込側で混合(バイパス)', color: '#2E7D32' },
        { label: 'ラインプロポーショナー', desc: '管路のベンチュリ効果で吸引', color: '#E65100' },
        { label: 'プレッシャーサイドプロポーショナー', desc: '専用ポンプで薬剤を圧入', color: '#6A1B9A' },
      ]}
      note="所定の希釈容量濃度(3%型・6%型等)で混合することが目的"
    />
  )),
  ...entry(['sb-kikaku-115'], () => (
    <SpecTable
      title="消防用ホースの性能"
      rows={[
        { k: '耐圧性能', v: '耐圧試験圧力に耐える(漏水・破損なし)' },
        { k: '区分', v: '平ホース・保形ホース等' },
        { k: '制度上の位置づけ', v: '自主表示対象機械器具等' },
      ]}
      note="検定ではなく自主表示の対象である"
    />
  )),

  // ===== 116〜120：配線・受信機性能・空気管・消防同意・設置届 =====
  ...entry(['sb-kikaku-116'], () => (
    <SpecTable3
      title="配線の絶縁抵抗値の基準"
      head={['使用電圧の区分', '絶縁抵抗値', '根拠']}
      rows={[
        { item: '対地電圧150V以下', value: '0.1MΩ以上', note: '電気設備の技術基準' },
        { item: '300V以下のその他', value: '0.2MΩ以上' },
        { item: '300Vを超えるもの', value: '0.4MΩ以上' },
      ]}
      note="感知器本体に求められる50MΩ以上とは別の基準"
    />
  )),
  ...entry(['sb-kikaku-117'], () => (
    <RangeScale
      title="受信機の電源電圧の変動と機能"
      min={80} max={120} unit="%"
      segments={[{ from: 90, to: 110, label: '機能に異常なし', color: '#2E7D32' }]}
      ticks={[80, 90, 100, 110, 120]}
      note="定格電圧の90〜110%の範囲で機能を維持する"
    />
  )),
  ...entry(['sb-kikaku-118'], () => (
    <AirDuctLayout
      title="空気管相互の間隔"
      nonFireproof={6}
      fireproof={9}
      edgeDistance={1.5}
    />
  )),
  ...entry(['sb-kikaku-119'], () => (
    <FlowSteps
      title="消防同意制度の流れ"
      steps={[
        { label: '建築確認申請', sub: '建築主事等' },
        { label: '消防同意', sub: '消防長/消防署長' },
        { label: '確認・着工', sub: '3日or7日以内' },
      ]}
      note="建築主事等が消防長等に同意を求める"
    />
  )),
};
