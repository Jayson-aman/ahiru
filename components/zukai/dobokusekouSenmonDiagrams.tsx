import React from 'react';
import { View } from 'react-native';
import { Steps } from './ZukaiSvg';
import { ComparePanel, ThreeWayCompare, FlowSteps, SpecTable } from './GasSvg';
import {
  InfoTable, KeyPoints, RiverStructureSection, TunnelSupportSection, PavementLayerDiagram,
  SlopeCrossSection, DamZoneSection,
} from './KikaisekouDobokuSvg';
import { PortStructureSection, BridgeErectionDiagram, ShieldTunnelSection, RailwayTrackSection } from './DobokusekouSenmonSvg';

/** 同じ図解を複数の問題IDに割り当てる場合に使うヘルパー。 */
function entry(ids: string[], render: () => React.ReactNode): Record<string, () => React.ReactNode> {
  return Object.fromEntries(ids.map(id => [id, render]));
}
void entry;

/**
 * 1級土木施工管理技士「専門土木」(ds-senmon-78〜178, 101問) のクイズ画面用SVG図解。
 * diagramRegistry.tsx 側で dobokusekouSenmonDiagrams をスプレッドして REGISTRY に統合する。
 */
export const dobokusekouSenmonDiagrams: Record<string, () => React.ReactNode> = {

  // 78 河川堤防の構造（余裕高・天端幅・法勾配）
  'ds-senmon-78': () => (
    <KeyPoints
      title="河川堤防の高さ・断面"
      points={[
        { icon: 'formula', text: '堤防高＝計画高水位＋余裕高（フリーボード）' },
        { icon: 'note', text: '天端幅・法勾配は計画高水流量や規模に応じて設定' },
        { icon: 'ng', text: '一律の幅・1割勾配とするのは誤り' },
        { icon: 'ok', text: '浸透（パイピング）・すべり破壊への安定性も検討' },
      ]}
    />
  ),

  // 79 河川堤防の施工（築堤）
  'ds-senmon-79': () => (
    <KeyPoints
      title="築堤の施工上の留意点"
      points={[
        { icon: 'ok', text: '築堤材料は透水性が低くせん断強度が高い材料' },
        { icon: 'ok', text: '堤体は均一な材料で十分かつ均一に締固める' },
        { icon: 'ng', text: '複数の異なる土質を意図的に混在させるのは誤り' },
        { icon: 'ok', text: '旧堤防拡幅時は段切りで新旧堤体を一体化' },
      ]}
    />
  ),

  // 80 河川護岸工（法覆工・基礎工・根固工）
  'ds-senmon-80': () => (
    <ThreeWayCompare
      title="護岸の構成（役割の違い）"
      panels={[
        { head: '法覆工', items: ['のり面を被覆', '侵食から保護'], color: '#1E5FBE' },
        { head: '基礎工', items: ['法覆工の下端を支持', '洗掘時の沈下防止'], color: '#2E7D32' },
        { head: '根固工', items: ['河床の洗掘を防止', '基礎工の安定確保'], color: '#E65100' },
      ]}
      note="× 河床の洗掘防止は『根固工』の役割（法覆工ではない）"
    />
  ),

  // 81 河川の水制工
  'ds-senmon-81': () => (
    <KeyPoints
      title="水制工のはたらき"
      points={[
        { icon: 'ok', text: '河岸から突き出し流水を制御、侵食を防止' },
        { icon: 'note', text: '透過性水制（杭出し）と不透過性水制がある' },
        { icon: 'ok', text: '周辺で土砂堆積・洗掘等の河床変化が発生' },
        { icon: 'ng', text: '「流速を増大させる」ことが目的は誤り（流速を減じる）' },
      ]}
    />
  ),

  // 82 河川の樋門・樋管
  'ds-senmon-82': () => (
    <RiverStructureSection
      title="樋門・樋管の構造"
      parts={[
        { label: '堤防', x: 40, y: 40, w: 60, h: 110, color: '#8D6E63', role: '堤内地と河川を仕切る' },
        { label: '樋門（函体）', x: 100, y: 110, w: 140, h: 24, color: '#1E5FBE', role: '可とう継手で不同沈下に追従' },
        { label: 'ゲート', x: 236, y: 90, w: 10, h: 44, color: '#D32F2F', role: '洪水時の逆流を防止' },
      ]}
      note="堤防とは絶縁せず、遮水・可とう継手で接続（浸透・パイピング注意）"
    />
  ),

  // 83 河川の低水路・高水敷
  'ds-senmon-83': () => (
    <ComparePanel
      title="低水路と高水敷"
      left={{ head: '低水路', items: ['平常時の流水が流れる', '蛇行すると侵食の課題'] }}
      right={{ head: '高水敷', items: ['洪水時のみ冠水', '公園等にも利用', '洪水時は河積を確保'] }}
      note="× 高水敷は『単なる緑地』ではなく治水機能（河積確保）を持つ"
    />
  ),

  // 84 河道掘削（河川改修工事）
  'ds-senmon-84': () => (
    <KeyPoints
      title="河道掘削の目的と留意点"
      points={[
        { icon: 'ok', text: '目的は河積拡大による洪水時の流下能力向上' },
        { icon: 'note', text: '掘削土砂は品質が適せば堤防材料等に有効利用' },
        { icon: 'ok', text: '多自然川づくり＝生態系・河川環境への配慮も重要' },
        { icon: 'ng', text: '濁水が下流に無関係というのは誤り（濁水対策が必要）' },
      ]}
    />
  ),

  // 85 河川堤防の漏水対策（ドレーン工）
  'ds-senmon-85': () => (
    <RiverStructureSection
      title="ドレーン工の設置位置"
      parts={[
        { label: '堤防', x: 30, y: 40, w: 150, h: 110, color: '#8D6E63' },
        { label: 'ドレーン工', x: 190, y: 120, w: 50, h: 14, color: '#1E5FBE', role: '裏のり尻付近に設置' },
        { label: 'フィルター材', x: 190, y: 138, w: 50, h: 10, color: '#607D8B', role: '目詰まり防止' },
      ]}
      note="浸潤面を低下させパイピング・すべりを防止。表のり面ではなく裏のり尻側"
    />
  ),

  // 86 砂防堰堤の構造（水通し・水叩き・副堰堤）
  'ds-senmon-86': () => (
    <ThreeWayCompare
      title="砂防堰堤の構成部材"
      panels={[
        { head: '水通し', items: ['本堤の越流部に設置', '流水を安全に流下'], color: '#1E5FBE' },
        { head: '水叩き', items: ['直下流の河床を保護', '落下水・土砂の洗掘を防止'], color: '#2E7D32' },
        { head: '副堰堤', items: ['本堤の下流側に設置', '落下水のエネルギーを減勢'], color: '#E65100' },
      ]}
      note="× 水通しは非越流部ではなく越流部、副堰堤は上流側ではなく下流側"
    />
  ),

  // 87 砂防堰堤の施工
  'ds-senmon-87': () => (
    <KeyPoints
      title="砂防堰堤の施工上の留意点"
      points={[
        { icon: 'ok', text: '下流側の副堰堤・水叩き等を先行施工することが多い' },
        { icon: 'ok', text: '基礎は堅固な岩盤等の良好な支持層に定着' },
        { icon: 'ok', text: '出水期を避けた施工計画（被災リスク回避）' },
        { icon: 'ng', text: 'コンクリートの品質管理（強度・スランプ等）は他構造物と同様に必要' },
      ]}
    />
  ),

  // 88 地すべり対策工（抑制工・抑止工）
  'ds-senmon-88': () => (
    <ComparePanel
      title="抑制工と抑止工"
      left={{ head: '抑制工', items: ['地下水排除工・排土工等', '発生要因を軽減', '先行して実施'] }}
      right={{ head: '抑止工', items: ['杭工・シャフト工・アンカー工', '構造物で力学的に抵抗', '鎮静化しない場合に追加'] }}
      note="× 地下水排除を主体とするのは抑制工（抑止工ではない）"
    />
  ),

  // 89 急傾斜地崩壊対策工
  'ds-senmon-89': () => (
    <KeyPoints
      title="急傾斜地崩壊対策工の要点"
      points={[
        { icon: 'ok', text: '擁壁工・法枠工・排水工など多様な工種' },
        { icon: 'ok', text: '目的は崩壊災害からの国民の生命保護' },
        { icon: 'ok', text: '排水工で地表水浸透・地下水集中を抑制' },
        { icon: 'ng', text: '斜面安定性・周辺影響を無視し迅速性のみ優先は誤り' },
      ]}
    />
  ),

  // 90 アスファルト舗装の構成（路床・路盤）
  'ds-senmon-90': () => (
    <PavementLayerDiagram
      title="アスファルト舗装の層構成"
      layers={[
        { label: '表層・基層', sub: '荷重を直接受ける', color: '#1E5FBE', emphasis: true },
        { label: '上層路盤', sub: '高品質（粒度調整砕石等）', color: '#2E7D32', emphasis: true },
        { label: '下層路盤', sub: 'クラッシャラン等（経済的）', color: '#607D8B' },
        { label: '路床', sub: '舗装を支持する地盤（CBRで評価）', color: '#8D6E63' },
      ]}
      note="路盤厚は路床の支持力（設計CBR）に応じて設計する"
    />
  ),

  // 91 プライムコート・タックコート
  'ds-senmon-91': () => (
    <ComparePanel
      title="プライムコートとタックコート"
      left={{ head: 'プライムコート', items: ['路盤面に散布', '路盤を固結・安定', '浸透性の高い乳剤'] }}
      right={{ head: 'タックコート', items: ['混合物層の間に散布', '層間の接着性を向上', '接着性の高い乳剤'] }}
      note="× 両者は目的が異なり、同一の材料・散布量ではない"
    />
  ),

  // 92 アスファルト舗装の敷均し・転圧
  'ds-senmon-92': () => (
    <FlowSteps
      title="転圧の標準的な手順"
      steps={[
        { label: '継目転圧\n初転圧', sub: 'マカダム/振動' },
        { label: '二次転圧', sub: 'タイヤローラ' },
        { label: '仕上げ転圧', sub: 'タンデムローラ' },
      ]}
      note="転圧温度が低すぎるとわだち掘れ・ひび割れの原因になる"
    />
  ),

  // 93 アスファルト舗装の破損（ひび割れ）
  'ds-senmon-93': () => (
    <ComparePanel
      title="線状ひび割れと亀甲状ひび割れ"
      left={{ head: '線状ひび割れ', items: ['施工目地等が原因', '縦断・横断方向に規則的'] }}
      right={{ head: '亀甲状ひび割れ', items: ['路床・路盤の支持力不足', '網目状、構造的な劣化'] }}
      note="× 亀甲状ひび割れは表層補修だけでは再発。打換え等が必要"
    />
  ),

  // 94 アスファルト舗装の破損（わだち掘れ）
  'ds-senmon-94': () => (
    <KeyPoints
      title="わだち掘れの発生要因と対策"
      points={[
        { icon: 'ng', text: '乾燥収縮のみで交通荷重と無関係というのは誤り' },
        { icon: 'ok', text: 'タイヤ通過位置への繰返し荷重で発生' },
        { icon: 'ok', text: '対策＝耐流動性の高い改質アスファルト等' },
        { icon: 'note', text: '進行すると水がたまりハイドロプレーニングの危険' },
      ]}
    />
  ),

  // 95 舗装の維持修繕工法（オーバーレイ工法）
  'ds-senmon-95': () => (
    <KeyPoints
      title="オーバーレイ工法のポイント"
      points={[
        { icon: 'ok', text: '既設舗装の上に新たな混合物層を重ねる工法' },
        { icon: 'ok', text: '切削オーバーレイは舗装厚の過大な増加を抑制' },
        { icon: 'ng', text: '路床・路盤由来の構造的破損には恒久対策とならない' },
        { icon: 'next', text: '構造的破損→打換え工法等の検討が必要' },
      ]}
    />
  ),

  // 96 舗装の維持修繕工法（打換え・パッチング）
  'ds-senmon-96': () => (
    <ComparePanel
      title="打換え工法とパッチング工法"
      left={{ head: '打換え工法', items: ['路盤以下を含め撤去・再構築', '構造的破損の恒久対策', '大規模・交通規制に影響大'] }}
      right={{ head: 'パッチング工法', items: ['ポットホール等の局部補修', '応急的・部分的な対応'] }}
    />
  ),

  // 97 コンクリート舗装
  'ds-senmon-97': () => (
    <KeyPoints
      title="コンクリート舗装の特徴"
      points={[
        { icon: 'ok', text: 'コンクリート版の曲げ抵抗で荷重を支持' },
        { icon: 'ok', text: '耐久性・耐流動性に優れる（わだち掘れしにくい）' },
        { icon: 'ok', text: '温度変化対応で横目地・縦目地を設置' },
        { icon: 'ng', text: '養生期間不要・即時交通開放というのは誤り（数日〜1週間要す）' },
      ]}
    />
  ),

  // 98 排水性舗装
  'ds-senmon-98': () => (
    <PavementLayerDiagram
      title="排水性舗装の構造"
      layers={[
        { label: '表層（ポーラスアスファルト）', sub: '空隙率が高く雨水を内部へ浸透', color: '#1E5FBE', emphasis: true },
        { label: '不透水層', sub: '基層に設置し下層への浸透を遮断', color: '#E65100', emphasis: true },
        { label: '路盤・路床', sub: '通常の構成', color: '#8D6E63' },
      ]}
      note="× 不透水層がないと下層路盤が水で弱化するため必須の構造"
    />
  ),

  // 99 加熱アスファルト混合物の温度管理
  'ds-senmon-99': () => (
    <SpecTable
      title="加熱アスファルト混合物の温度管理"
      head={['工程', '温度の目安・留意点']}
      rows={[
        { k: '敷均し', v: '110℃を下回らないよう管理', color: '#1E5FBE' },
        { k: '運搬中', v: 'シート掛け等で保温', color: '#2E7D32' },
        { k: '初転圧〜仕上げ転圧', v: '各段階で温度範囲があり継続管理が必要', color: '#E65100' },
      ]}
      note="× 初転圧開始時のみの温度管理では不十分（締固め完了まで管理）"
    />
  ),

  // 100 路床の安定処理（路床改良）
  'ds-senmon-100': () => (
    <KeyPoints
      title="路床の安定処理（路床改良）"
      points={[
        { icon: 'ok', text: 'セメント系・石灰系安定材を路床土に混合' },
        { icon: 'ok', text: '路床土の性状に応じ適した安定材を選定' },
        { icon: 'next', text: '支持力向上→必要な舗装厚（路盤厚）を低減可能' },
        { icon: 'note', text: '施工後の品質管理（効果確認）も必要' },
      ]}
    />
  ),

  // 101 半たわみ性舗装
  'ds-senmon-101': () => (
    <KeyPoints
      title="半たわみ性舗装の特徴"
      points={[
        { icon: 'ok', text: '開粒度アスファルトにセメントミルク等を浸透' },
        { icon: 'ok', text: '耐流動性に優れ、交差点・バス発着所等に適用' },
        { icon: 'ng', text: '交通開放が通常より早いというのは誤り' },
        { icon: 'next', text: '浸透用モルタルの養生が必要→開放は遅くなる傾向' },
      ]}
    />
  ),

  // 102 道路の路盤材料
  'ds-senmon-102': () => (
    <ComparePanel
      title="上層路盤材料と下層路盤材料"
      left={{ head: '上層路盤', items: ['交通荷重を直接受ける', '粒度調整砕石等', '高品質が要求される'] }}
      right={{ head: '下層路盤', items: ['現地発生材・再生材料', 'クラッシャラン等', '経済性を重視'] }}
      note="品質管理は修正CBR試験・締固め度管理。材料分離防止にも配慮"
    />
  ),

  // 103 橋梁近接部の道路と河川（橋台・護岸との取合い）
  'ds-senmon-103': () => (
    <KeyPoints
      title="橋台背面・河川占用の留意点"
      points={[
        { icon: 'ok', text: '橋台背面は入念な締固め＋踏掛版で段差を防止' },
        { icon: 'ok', text: '橋台・橋脚基礎の洗掘対策に護岸工・根固工' },
        { icon: 'ng', text: '河川区域内の工作物設置を道路管理者のみで判断は誤り' },
        { icon: 'next', text: '河川法第26条に基づく河川管理者の許可が必要' },
      ]}
    />
  ),

  // 104 河川の低水護岸
  'ds-senmon-104': () => (
    <ComparePanel
      title="低水護岸と高水護岸"
      left={{ head: '低水護岸', items: ['高水敷・低水路岸を保護', '天端保護工を設置', '多孔質ブロック等の環境配慮'] }}
      right={{ head: '高水護岸', items: ['堤防のり面を保護', '設置位置・目的が異なる'] }}
    />
  ),

  // 105 多自然川づくり
  'ds-senmon-105': () => (
    <KeyPoints
      title="多自然川づくりの考え方"
      points={[
        { icon: 'ok', text: '治水・利水機能と生態系・景観の保全を両立' },
        { icon: 'ok', text: 'すべての川づくりの基本となる考え方' },
        { icon: 'ok', text: '瀬・淵など多様な河床形態の保全・創出を重視' },
        { icon: 'ng', text: '一律のコンクリート三面張りを推進は誤り' },
      ]}
    />
  ),

  // 106 床止め工（床止工）
  'ds-senmon-106': () => (
    <ComparePanel
      title="床止め工の分類"
      left={{ head: '落差工', items: ['落差を伴う', '下流側の洗掘対策が必要'] }}
      right={{ head: '帯工', items: ['落差を伴わない', '河床勾配の安定に寄与'] }}
      note="床止め工は河道を横断し、河床の縦侵食（洗掘）を防止する"
    />
  ),

  // 107 渓流保全工（渓流保護工）
  'ds-senmon-107': () => (
    <KeyPoints
      title="渓流保全工のポイント"
      points={[
        { icon: 'ok', text: '床固工・帯工・護岸工等を砂防堰堤と組合せ' },
        { icon: 'ok', text: '縦侵食・側岸侵食を防止し渓流を安定化' },
        { icon: 'ng', text: '生態系・自然環境への配慮が不要というのは誤り' },
        { icon: 'note', text: '出水被災を避ける時期・仮設計画への配慮が必要' },
      ]}
    />
  ),

  // 108 土石流対策（土石流・流木対策施設）
  'ds-senmon-108': () => (
    <KeyPoints
      title="土石流・流木対策"
      points={[
        { icon: 'ok', text: '砂防堰堤で土石流エネルギーを減勢・石礫を捕捉' },
        { icon: 'ng', text: '流木対策が不要というのは誤り' },
        { icon: 'next', text: 'スリット式砂防堰堤等で流木捕捉工を実施' },
        { icon: 'note', text: 'ハード対策＋警戒避難等のソフト対策の総合的取組み' },
      ]}
    />
  ),

  // 109 河川構造物（水門）
  'ds-senmon-109': () => (
    <KeyPoints
      title="水門の役割と施工上の留意点"
      points={[
        { icon: 'ok', text: '逆流防止・洪水調節・取水排水制御等が目的' },
        { icon: 'ok', text: '操作規則等に基づき適切にゲート操作' },
        { icon: 'ok', text: '基礎は支持力確保・不同沈下対策・洗掘対策が重要' },
        { icon: 'next', text: '堤防取付部は浸透・パイピング対策が重要' },
      ]}
    />
  ),

  // 110 道路の路床・路盤の締固め管理（プルーフローリング）
  'ds-senmon-110': () => (
    <KeyPoints
      title="プルーフローリングとは"
      points={[
        { icon: 'ok', text: 'タイヤローラ等を試験走行させたわみを観察' },
        { icon: 'ok', text: '締固め不足・軟弱箇所を発見する確認方法' },
        { icon: 'ng', text: '密度・含水比を直接測定する試験ではない' },
        { icon: 'next', text: '不良箇所には置換え・再転圧等の追加対策' },
      ]}
    />
  ),

  // 111 橋梁の基礎に近接する河川部の洗掘対策
  'ds-senmon-111': () => (
    <KeyPoints
      title="橋脚周辺の局所洗掘対策"
      points={[
        { icon: 'ok', text: '馬蹄形渦・後流渦により橋脚周辺で洗掘が発生' },
        { icon: 'ok', text: '対策＝根固めブロック設置・河床被覆' },
        { icon: 'ng', text: '定期的な点検（深浅測量等）が不要というのは誤り' },
        { icon: 'note', text: '進行が著しい場合は増し杭等の緊急対策' },
      ]}
    />
  ),

  // 112 ダムサイト付近の河川維持流量
  'ds-senmon-112': () => (
    <KeyPoints
      title="河川維持流量とは"
      points={[
        { icon: 'formula', text: '動植物保護・漁業・景観・水質保持等に必要な流量' },
        { icon: 'ok', text: 'ダム等の計画では利水上の必要量と併せて確保' },
        { icon: 'ng', text: '年間一定の値に限るというのは誤り' },
        { icon: 'note', text: '河川特性・季節等を踏まえて設定' },
      ]}
    />
  ),

  // 113 道路のコンクリート舗装の目地
  'ds-senmon-113': () => (
    <SpecTable
      title="コンクリート舗装の目地の種類"
      head={['目地の種類', '役割']}
      rows={[
        { k: '横目地', v: '収縮・膨張・施工の各目地で伸縮に対応', color: '#1E5FBE' },
        { k: '縦目地', v: '版の幅方向のひび割れを制御', color: '#2E7D32' },
        { k: 'ダウエルバー等', v: '目地で荷重伝達機能を持たせる', color: '#E65100' },
      ]}
      note="× 目地なしの連続打設は不規則なひび割れの原因になり不適"
    />
  ),

  // 114 道路のアスファルト混合物の運搬
  'ds-senmon-114': () => (
    <KeyPoints
      title="アスファルト混合物の運搬の留意点"
      points={[
        { icon: 'ok', text: '荷台付着防止の剥離剤を薄く塗布' },
        { icon: 'ok', text: 'シート掛け等で保温し温度低下を防止' },
        { icon: 'note', text: '運搬時間の管理が重要（温度低下防止）' },
        { icon: 'ok', text: '運搬・荷卸し時の材料分離防止に配慮' },
      ]}
    />
  ),

  // 115 河川の量水標・観測施設
  'ds-senmon-115': () => (
    <KeyPoints
      title="量水標・観測施設の役割"
      points={[
        { icon: 'ok', text: '洪水時の水位監視・治水計画の基礎資料' },
        { icon: 'ok', text: '水防活動・避難情報発令の判断材料' },
        { icon: 'ng', text: '設置位置・観測方法を一律に定めるのは誤り' },
        { icon: 'next', text: '近年はテレメータでリアルタイム観測' },
      ]}
    />
  ),

  // 116 砂防えん堤（透過型砂防堰堤）
  'ds-senmon-116': () => (
    <ComparePanel
      title="透過型砂防堰堤と不透過型砂防堰堤"
      left={{ head: '透過型', items: ['スリット等で平常時は土砂を透過', '土石流時に石礫・流木を捕捉', '河床の連続性を確保しやすい'] }}
      right={{ head: '不透過型', items: ['常時すべてを堰き止める', '河床の連続性は確保しにくい'] }}
      note="× 連続性の確保しやすさは透過型のほうが優れる（設問は逆転）"
    />
  ),

  // 117 道路のり面・切土のり面の保護（道路土工）
  'ds-senmon-117': () => (
    <KeyPoints
      title="切土のり面保護の留意点"
      points={[
        { icon: 'ok', text: '目的は雨水浸食防止・のり面安定確保' },
        { icon: 'ng', text: 'のり面排水と路面排水を独立に考えるのは誤り' },
        { icon: 'next', text: '一体的な排水系統として計画・管理する' },
        { icon: 'note', text: '定期点検による変状の早期発見が重要' },
      ]}
    />
  ),

  // 118 河川堤防の点検・維持管理
  'ds-senmon-118': () => (
    <KeyPoints
      title="堤防の維持管理での点検項目"
      points={[
        { icon: 'ok', text: '亀裂・陥没・動物の巣穴・樹木の繁茂を点検' },
        { icon: 'note', text: '動物の巣穴は水みち形成→漏水・パイピングの原因' },
        { icon: 'note', text: '樹木の繁茂は根の枯死による空洞化リスク' },
        { icon: 'ok', text: '出水後の緊急点検の実施が重要' },
      ]}
    />
  ),

  // 119 道路の舗装調査（路面性状調査）
  'ds-senmon-119': () => (
    <SpecTable
      title="路面性状調査の指標"
      head={['指標', '内容']}
      rows={[
        { k: 'ひび割れ率', v: '表面のひび割れの発生割合', color: '#1E5FBE' },
        { k: 'わだち掘れ量', v: '縦断方向の凹みの深さ', color: '#2E7D32' },
        { k: '平坦性（IRI等）', v: '路面の凹凸の程度', color: '#E65100' },
        { k: '維持管理指数（MCI）', v: '上記から算定し優先順位付け', color: '#6A1B9A' },
      ]}
      note="× 供用後のみに限らず、新設・打換え直後も基礎データとして調査する"
    />
  ),

  // 120 河川の高潮対策・海岸堤防
  'ds-senmon-120': () => (
    <KeyPoints
      title="高潮対策の海岸堤防"
      points={[
        { icon: 'formula', text: '堤防高＝計画高潮位＋波浪打上げ高を考慮した余裕高' },
        { icon: 'ok', text: '河口部は洪水（河川側）と高潮・波浪（海側）を複合検討' },
        { icon: 'ok', text: '定期的な点検・機能確認が重要' },
      ]}
    />
  ),

  // 121 道路の交差点部の舗装（重交通対応）
  'ds-senmon-121': () => (
    <KeyPoints
      title="交差点部舗装の特徴"
      points={[
        { icon: 'ok', text: '発進・停止・旋回のせん断力で損傷しやすい' },
        { icon: 'ok', text: '改質アスファルト・半たわみ性舗装等を採用' },
        { icon: 'ng', text: '直線区間と必ず同一設計にするのは誤り' },
        { icon: 'next', text: '点検頻度を高める等の対応が有効' },
      ]}
    />
  ),

  // 122 砂防堰堤の除石（堆砂除去）
  'ds-senmon-122': () => (
    <KeyPoints
      title="砂防堰堤の除石"
      points={[
        { icon: 'ok', text: '満砂に近づいた堰堤の堆積土砂を除去' },
        { icon: 'next', text: '新たな土砂・土石流の捕捉機能を回復' },
        { icon: 'note', text: '満砂状態でも一定の減勢・捕捉効果は残る' },
        { icon: 'ok', text: '除石土砂の処分・作業時期は環境・出水リスクに配慮' },
      ]}
    />
  ),

  // 123 道路のガードレール等の防護柵
  'ds-senmon-123': () => (
    <ComparePanel
      title="たわみ性防護柵と剛性防護柵"
      left={{ head: 'たわみ性防護柵', items: ['ガードレール等', '衝突エネルギーを吸収'] }}
      right={{ head: '剛性防護柵', items: ['コンクリート製等', '変形が小さい'] }}
      note="× 設計速度・線形・危険度等に応じて選定。一律の仕様は誤り"
    />
  ),

  // 124 再生加熱アスファルト混合物（再生舗装）
  'ds-senmon-124': () => (
    <FlowSteps
      title="再生加熱アスファルト混合物の製造"
      steps={[
        { label: 'アスファルト塊', sub: '既設舗装発生材' },
        { label: '破砕・加熱', sub: '' },
        { label: '再生用添加剤', sub: '劣化を考慮した配合' },
        { label: '新規材料配合', sub: '品質を確保' },
      ]}
      note="建設リサイクルの観点から積極的に使用が推進されている"
    />
  ),

  // 125 河川の砂防指定地・地すべり防止区域
  'ds-senmon-125': () => (
    <ThreeWayCompare
      title="指定区域と根拠法"
      panels={[
        { head: '砂防指定地', items: ['砂防法', '掘削等に知事等の許可'], color: '#1E5FBE' },
        { head: '地すべり防止区域', items: ['地すべり等防止法', '一定行為に許可が必要'], color: '#2E7D32' },
        { head: '急傾斜地崩壊危険区域', items: ['急傾斜地法', '一定行為に許可が必要'], color: '#E65100' },
      ]}
      note="× 区域指定にかかわらず手続きが常に不要というのは誤り"
    />
  ),

  // 126 道路の視距・線形（平面線形・縦断線形）
  'ds-senmon-126': () => (
    <KeyPoints
      title="停止視距と線形"
      points={[
        { icon: 'formula', text: '停止視距＝前方障害物を発見し安全停止できる距離' },
        { icon: 'ok', text: '設計速度が高いほど必要な停止視距は長くなる' },
        { icon: 'note', text: '平面曲線部では側方余裕を考慮した視距確保が必要' },
        { icon: 'ok', text: '凸形縦断曲線でも視距確保は重要な設計要件' },
      ]}
    />
  ),

  // 127 道路の排水施設（側溝・集水桝）
  'ds-senmon-127': () => (
    <KeyPoints
      title="道路排水施設の役割と管理"
      points={[
        { icon: 'ok', text: '路面水・流入水を速やかに排除し路床強度低下を防止' },
        { icon: 'ok', text: '集水面積・計画降雨強度に基づき断面設計' },
        { icon: 'ng', text: '供用後の点検・清掃が不要というのは誤り' },
        { icon: 'next', text: '機能不全は舗装の早期損傷につながる' },
      ]}
    />
  ),

  // 128 鋼橋の架設工法（ベント工法）
  'ds-senmon-128': () => (
    <BridgeErectionDiagram
      mode="bent"
      title="ベント工法"
      note="桁下に障害物がなくベント設置可能な場合に適用（経済的）"
    />
  ),

  // 129 鋼橋の架設工法（片持ち架設工法）
  'ds-senmon-129': () => (
    <BridgeErectionDiagram
      mode="cantilever"
      title="片持ち架設工法（カンチレバー工法）"
      note="× 架設段階ごとの応力照査（架設時解析）が必要。不要というのは誤り"
    />
  ),

  // 130 鋼橋の架設工法（送出し工法）
  'ds-senmon-130': () => (
    <BridgeErectionDiagram
      mode="launching"
      title="送出し工法"
      note="ベント設置を最小限にでき、交通量の多い道路・河川の上空に適する"
    />
  ),

  // 131 コンクリート橋の架設工法（張出し架設工法）
  'ds-senmon-131': () => (
    <BridgeErectionDiagram
      mode="balanced-cantilever"
      title="張出し架設工法"
      note="× クリープ・収縮を見込んだキャンバー管理は不要ではなく重要"
    />
  ),

  // 132 橋梁の支承
  'ds-senmon-132': () => (
    <ComparePanel
      title="可動支承と固定支承"
      left={{ head: '可動支承', items: ['水平移動を許容', '回転変位も許容'] }}
      right={{ head: '固定支承', items: ['水平移動を拘束', '荷重を下部構造に伝達'] }}
      note="免震支承は地震エネルギーを吸収し地震力を低減する"
    />
  ),

  // 133 橋梁の耐震設計（レベル1・レベル2地震動）
  'ds-senmon-133': () => (
    <ComparePanel
      title="レベル1地震動とレベル2地震動"
      left={{ head: 'レベル1地震動', items: ['発生確率が高い地震動', '健全性の維持が目標'] }}
      right={{ head: 'レベル2地震動', items: ['発生確率は低いが強度大', '人命保護等が目標'] }}
      note="× 橋の重要度区分は構造形式のみでなく、機能・交通量等で設定"
    />
  ),

  // 134 橋梁の伸縮装置（ジョイント）
  'ds-senmon-134': () => (
    <KeyPoints
      title="伸縮装置（ジョイント）の役割"
      points={[
        { icon: 'ok', text: '桁の伸縮・変位を吸収し円滑な走行を確保' },
        { icon: 'note', text: '変位量・交通条件に応じ鋼製／ゴム製等を選定' },
        { icon: 'ng', text: '劣化が橋梁本体に悪影響しないというのは誤り' },
        { icon: 'next', text: '雨水浸入→鋼材腐食・コンクリート劣化の原因' },
      ]}
    />
  ),

  // 135 山岳トンネル工法（NATM）
  'ds-senmon-135': () => (
    <TunnelSupportSection
      title="NATM（新オーストリアトンネル工法）"
      note="支保パターンは地山条件に応じて設定。常に一定とするのは誤り"
    />
  ),

  // 136 山岳トンネルの掘削工法（発破掘削・機械掘削）
  'ds-senmon-136': () => (
    <ComparePanel
      title="発破掘削と機械掘削"
      left={{ head: '発破掘削', items: ['硬岩地山等に適用', '火薬類取締法で管理'] }}
      right={{ head: '機械掘削', items: ['自由断面掘削機・TBM等', '騒音・振動が小さい', '市街地近接部にも適用'] }}
      note="選定は地質条件・諸元・周辺環境・経済性を総合的に検討"
    />
  ),

  // 137 山岳トンネルの補助工法
  'ds-senmon-137': () => (
    <KeyPoints
      title="補助工法（薬液注入・鏡ボルト等）"
      points={[
        { icon: 'ok', text: '未固結地山・破砕帯・多量湧水等で切羽安定に使用' },
        { icon: 'ng', text: '地山条件が良いほど必要性が高まるというのは誤り' },
        { icon: 'next', text: '地山条件が悪化するほど必要性が高まる（逆）' },
      ]}
    />
  ),

  // 138 シールド工法（全般）
  'ds-senmon-138': () => (
    <KeyPoints
      title="シールド工法の特徴"
      points={[
        { icon: 'ok', text: 'シールドマシンで掘削しセグメントを組み立てる' },
        { icon: 'ok', text: '都市部の軟弱地盤・高地下水位での非開削施工に適する' },
        { icon: 'ng', text: '山岳硬岩専用の工法というのは誤り' },
        { icon: 'note', text: '切羽安定方式で泥水式・土圧式に大別される' },
      ]}
    />
  ),

  // 139 シールド工法（泥水式・土圧式）
  'ds-senmon-139': () => (
    <View>
      <ShieldTunnelSection mode="slurry" title="泥水式シールド" note="砂礫層等の透水性の高い地盤に適する" />
      <ShieldTunnelSection mode="earth-pressure" title="土圧式（泥土圧式）シールド" note="粘性土等に適する。地質条件で使い分ける" />
    </View>
  ),

  // 140 開削工法
  'ds-senmon-140': () => (
    <KeyPoints
      title="開削工法の特徴"
      points={[
        { icon: 'ok', text: '地表から掘削し構築後に埋め戻す工法' },
        { icon: 'note', text: '親杭横矢板・鋼矢板・連続地中壁等の土留め工' },
        { icon: 'ng', text: 'シールド工法より常に影響が小さいとは限らない' },
        { icon: 'next', text: '交通規制・騒音振動等の周辺影響が大きい傾向' },
      ]}
    />
  ),

  // 141 トンネルの覆工コンクリート
  'ds-senmon-141': () => (
    <ComparePanel
      title="一次覆工と二次覆工"
      left={{ head: '一次覆工', items: ['吹付けコンクリート等', '地山を早期に安定させる'] }}
      right={{ head: '二次覆工', items: ['覆工コンクリート（セントル使用）', '防水性・美装性・耐久性確保'] }}
      note="× 両者の役割を取り違えると誤り。間に防水シートを設置"
    />
  ),

  // 142 トンネルの換気・警報設備
  'ds-senmon-142': () => (
    <KeyPoints
      title="トンネルの換気・作業環境管理"
      points={[
        { icon: 'ok', text: '粉じん・可燃性ガス・酸欠のおそれに対応' },
        { icon: 'ok', text: '切羽付近まで新鮮な空気を供給する換気設備' },
        { icon: 'ok', text: '酸素・粉じん・可燃性ガス濃度の定期測定' },
        { icon: 'note', text: '供用中道路トンネルでもジェットファン等が必要な場合' },
      ]}
    />
  ),

  // 143 上水道の配水管の布設
  'ds-senmon-143': () => (
    <KeyPoints
      title="配水管布設の留意点"
      points={[
        { icon: 'ok', text: '他の地下埋設物との離隔確保・事前調整' },
        { icon: 'ok', text: '耐震性・耐久性に優れたダクタイル鋳鉄管等を使用' },
        { icon: 'ok', text: '布設後は管内洗浄・消毒を行い通水' },
        { icon: 'ng', text: '埋設深さを一律とするのは誤り（交通荷重・凍結深度等で設定）' },
      ]}
    />
  ),

  // 144 下水道管渠の布設（推進工法）
  'ds-senmon-144': () => (
    <FlowSteps
      title="推進工法の施工手順"
      steps={[
        { label: '発進立坑', sub: '掘削' },
        { label: '掘進機で掘削', sub: '管を押込み' },
        { label: '中間ジャッキ', sub: '長距離時の中押し' },
        { label: '到達立坑', sub: '' },
      ]}
      note="発進・到達立坑のみの掘削で済み、市街地での布設に適する"
    />
  ),

  // 145 下水道管渠の基礎工
  'ds-senmon-145': () => (
    <KeyPoints
      title="下水道管渠の基礎工"
      points={[
        { icon: 'ok', text: '荷重を地盤に伝達し不同沈下を防止' },
        { icon: 'ok', text: '軟弱地盤でははしご状基礎等の対策' },
        { icon: 'note', text: '剛性管・可とう性管で変形性状が異なる' },
        { icon: 'ng', text: '常に同一の基礎形式とするのは誤り' },
      ]}
    />
  ),

  // 146 上水道・下水道管の耐震化（継手構造）
  'ds-senmon-146': () => (
    <KeyPoints
      title="耐震継手のはたらき"
      points={[
        { icon: 'ok', text: '地盤変位・液状化に伴う抜出しを防止' },
        { icon: 'ok', text: '伸縮・屈曲により変位に追従する構造' },
        { icon: 'note', text: '液状化のおそれがある地盤はマンホール浮上防止対策も必要' },
        { icon: 'next', text: '非耐震継手管路は計画的な耐震化が必要' },
      ]}
    />
  ),

  // 147 下水道管渠の更生工法（老朽管の非開削更新）
  'ds-senmon-147': () => (
    <KeyPoints
      title="管更生工法のポイント"
      points={[
        { icon: 'ok', text: '既設管を撤去せず内側に新たな管を構築' },
        { icon: 'ok', text: '開削工法に比べ交通・周辺影響を抑制' },
        { icon: 'ng', text: '更生後の内径が必ず大きくなるのは誤り' },
        { icon: 'next', text: 'ライニングにより内径はわずかに縮小することが多い' },
      ]}
    />
  ),

  // 148 鉄道の営業線近接工事
  'ds-senmon-148': () => (
    <KeyPoints
      title="営業線近接工事の保安体制"
      points={[
        { icon: 'formula', text: '列車運行の安全確保が最優先' },
        { icon: 'ok', text: '建築限界の侵犯防止、列車見張員の配置' },
        { icon: 'ok', text: '建築限界を侵犯しうる機械使用は事前届出・承認' },
        { icon: 'note', text: '線路閉鎖工事等、保安体制を踏まえた施工計画' },
      ]}
    />
  ),

  // 149 鉄道の軌道構造（バラスト軌道）
  'ds-senmon-149': () => (
    <RailwayTrackSection
      mode="ballast"
      title="バラスト軌道の構造"
      note="× 保守頻度はスラブ軌道より高い（設問の大小関係は逆）"
    />
  ),

  // 150 港湾工事におけるケーソン式防波堤・岸壁
  'ds-senmon-150': () => (
    <PortStructureSection
      title="ケーソン式構造物の断面"
      waterLabel="海面"
      bedLabel="基礎（捨石マウンド）"
      parts={[
        { label: 'ケーソン（本体）', x: 110, y: 60, w: 80, h: 80, color: '#1E5FBE', role: '陸上製作→進水→曳航→据付' },
        { label: '中詰め材', x: 118, y: 76, w: 64, h: 50, color: '#8D6E63', role: '砂等を投入して安定' },
      ]}
      note="据付けは穏やかな海象条件で実施。据付け後に目地部を止水処理"
    />
  ),

  // 151 港湾工事における浚渫工事
  'ds-senmon-151': () => (
    <KeyPoints
      title="浚渫工事の留意点"
      points={[
        { icon: 'ok', text: '航路・泊地の水深確保のため海底土砂を除去' },
        { icon: 'note', text: 'ポンプ船・グラブ船・ドラグサクション船を使い分け' },
        { icon: 'ok', text: '汚濁防止膜等による濁り対策' },
        { icon: 'ng', text: '浚渫土を常に海洋投棄すると限るのは誤り' },
      ]}
    />
  ),

  // 152 港湾構造物の異形コンクリートブロック
  'ds-senmon-152': () => (
    <KeyPoints
      title="異形コンクリートブロック（消波ブロック）"
      points={[
        { icon: 'ok', text: '複雑な形状でかみ合わせ・空隙を形成' },
        { icon: 'ok', text: '波浪エネルギーを減衰させる目的' },
        { icon: 'ng', text: '目地モルタルで完全固定するのは誤り' },
        { icon: 'note', text: '製作時も他のコンクリート構造物同様の品質管理が必要' },
      ]}
    />
  ),

  // 153 港湾工事における係船岸（矢板式係船岸）
  'ds-senmon-153': () => (
    <PortStructureSection
      title="矢板式係船岸の構造"
      waterLabel="海面"
      parts={[
        { label: '鋼矢板', x: 130, y: 50, w: 14, h: 100, color: '#607D8B', role: '土圧に抵抗' },
        { label: 'タイロッド', x: 144, y: 70, w: 70, h: 8, color: '#D32F2F', role: '防食対策が重要' },
        { label: '控え工', x: 214, y: 50, w: 20, h: 100, color: '#2E7D32', role: '背後で引張力を受ける' },
      ]}
      note="× タイロッドの防食対策（塗装・電気防食等）は不要ではない"
    />
  ),

  // 154 ダムの施工（RCD工法）
  'ds-senmon-154': () => (
    <FlowSteps
      title="RCD工法の施工手順"
      steps={[
        { label: '超硬練り\nコンクリート', sub: 'VC値で管理' },
        { label: 'ブルドーザで\n敷均し', sub: '' },
        { label: '振動ローラで\n締固め', sub: '' },
        { label: '横継目を計画的に設置', sub: '' },
      ]}
      note="単位セメント量を抑え水和熱による温度ひび割れを低減"
    />
  ),

  // 155 フィルダム（ロックフィルダム）
  'ds-senmon-155': () => (
    <DamZoneSection
      mode="fill-zone"
      title="ロックフィルダムの帯状ゾーン"
      note="× 洪水吐きを別途設け越流を防止（越流に弱いため重要な配慮）"
    />
  ),

  // 156 ダムの基礎処理（グラウチング）
  'ds-senmon-156': () => (
    <DamZoneSection
      mode="grouting"
      title="ダムのグラウチング"
      note="× カーテングラウチングの主目的は遮水性向上（これを否定するのは誤り）"
    />
  ),

  // 157 トンネルの地表面沈下対策
  'ds-senmon-157': () => (
    <KeyPoints
      title="都市部トンネルの地表面沈下対策"
      points={[
        { icon: 'ok', text: '薬液注入・鏡ボルト等の補助工法で地山補強' },
        { icon: 'ok', text: '緩みの発生を抑制し近接構造物への影響を軽減' },
        { icon: 'ng', text: '地表面沈下の計測管理が不要というのは誤り' },
        { icon: 'note', text: '地質・土被り・近接構造物を総合的に考慮' },
      ]}
    />
  ),

  // 158 橋梁の下部構造（橋脚）の施工
  'ds-senmon-158': () => (
    <FlowSteps
      title="橋脚の施工手順（河川内）"
      steps={[
        { label: '仮締切り工', sub: 'ドライな環境を確保' },
        { label: '基礎工', sub: '' },
        { label: 'フーチング', sub: '' },
        { label: '橋脚躯体', sub: '温度ひび割れ対策も検討' },
      ]}
      note="河川区域内の設置には河川法に基づく河川管理者の許可が必要"
    />
  ),

  // 159 道路のトンネル坑口部の施工
  'ds-senmon-159': () => (
    <KeyPoints
      title="トンネル坑口部の施工"
      points={[
        { icon: 'ok', text: '土被りが小さく地山が不安定になりやすい' },
        { icon: 'ok', text: 'フォアポーリング等の補助工法で地山補強' },
        { icon: 'ok', text: '坑門工による斜面の安定確保・保護' },
        { icon: 'ng', text: '本体部と同一の支保パターンでよいは誤り（補強が必要）' },
      ]}
    />
  ),

  // 160 鋼橋の防食（塗装・溶融亜鉛めっき）
  'ds-senmon-160': () => (
    <ComparePanel
      title="塗装と溶融亜鉛めっき"
      left={{ head: '塗装', items: ['防食＋景観性向上', '紫外線・風雨で経年劣化'] }}
      right={{ head: '溶融亜鉛めっき', items: ['皮膜の遮断効果', '犠牲防食作用'] }}
      note="× 恒久的に効果が持続するのは誤り。定期的な点検・塗替えが必要"
    />
  ),

  // 161 道路の交通安全施設（区画線・道路標識）
  'ds-senmon-161': () => (
    <KeyPoints
      title="区画線・道路標識の設置"
      points={[
        { icon: 'ok', text: '規制・指示・警戒・案内標識に区分' },
        { icon: 'ok', text: '摩耗・劣化による視認性低下は定期点検・補修で対応' },
        { icon: 'ng', text: '任意の判断のみで決定するのは誤り' },
        { icon: 'next', text: '公安委員会・道路管理者が関係法令・基準に基づき設置' },
      ]}
    />
  ),

  // 162 トンネルの計測管理（内空変位・天端沈下）
  'ds-senmon-162': () => (
    <KeyPoints
      title="トンネルの計測管理"
      points={[
        { icon: 'ok', text: '内空変位計測＝断面内の距離変化を測定' },
        { icon: 'ok', text: '天端沈下計測＝天端の沈下量を測定' },
        { icon: 'next', text: '管理基準値を超過すると支保パターン変更等' },
        { icon: 'note', text: '計測は変位が収束するまで継続するのが原則' },
      ]}
    />
  ),

  // 163 河川堤防の耐震対策（液状化対策）
  'ds-senmon-163': () => (
    <SlopeCrossSection
      mode="fill"
      title="堤防の液状化対策"
      note="× 全区間一律の対策実施は誤り。重要度・判定結果で優先順位付け"
      callouts={[
        { label: '締固め・固化処理', x: 150, y: 150, color: '#1E5FBE' },
      ]}
    />
  ),

  // 164 道路のロードヒーティング・凍結防止対策
  'ds-senmon-164': () => (
    <KeyPoints
      title="ロードヒーティング・凍結防止"
      points={[
        { icon: 'ok', text: '舗装下の発熱体（電熱線・温水配管等）で路面を加熱' },
        { icon: 'note', text: '凍結防止剤散布は塩害の影響に配慮' },
        { icon: 'ok', text: '寒冷地の道路設計では凍上対策（置換工法等）も重要' },
        { icon: 'ng', text: '積雪寒冷地のみの課題というのは誤り（橋梁上等でも生じる）' },
      ]}
    />
  ),

  // 165 橋梁の点検（近接目視点検）
  'ds-senmon-165': () => (
    <KeyPoints
      title="道路橋の定期点検"
      points={[
        { icon: 'ok', text: '近接目視を基本に原則5年に1回の頻度' },
        { icon: 'ok', text: '健全性の診断区分に分類し維持管理に活用' },
        { icon: 'ng', text: '著しい損傷でも次回点検を待てばよいは誤り' },
        { icon: 'next', text: '緊急点検・速やかな補修・通行規制等が必要' },
      ]}
    />
  ),

  // 166 河川構造物における魚道（魚類の遡上対策）
  'ds-senmon-166': () => (
    <KeyPoints
      title="魚道の設計・維持管理"
      points={[
        { icon: 'ok', text: '堰・ダムで分断された魚の移動経路を確保' },
        { icon: 'note', text: '階段式・スロット式等、落差・流量・魚種で選定' },
        { icon: 'ok', text: '対象魚種の生態的特性を考慮して設計' },
        { icon: 'ok', text: '土砂堆積等による機能低下を防ぐ維持管理が必要' },
      ]}
    />
  ),

  // 167 トンネル工事における坑内の防災設備
  'ds-senmon-167': () => (
    <KeyPoints
      title="トンネルの坑内防災設備"
      points={[
        { icon: 'ok', text: '消火・通報・避難誘導設備等を設置' },
        { icon: 'ok', text: '施工中も発破・電気設備使用の防火対策が重要' },
        { icon: 'ng', text: '一律の仕様を標準とするのは誤り' },
        { icon: 'next', text: '延長・交通量・リスク評価等に応じて設計' },
      ]}
    />
  ),

  // 168 道路橋の床版（RC床版・鋼床版）
  'ds-senmon-168': () => (
    <ComparePanel
      title="RC床版と鋼床版"
      left={{ head: 'RC床版', items: ['輪荷重の繰返しで疲労損傷', '防水層の設置が劣化防止に重要'] }}
      right={{ head: '鋼床版', items: ['RC床版より軽量', '長大橋に適用', '溶接部に疲労き裂が生じうる'] }}
    />
  ),

  // 169 河川の樋門・水門周辺の遮水対策
  'ds-senmon-169': () => (
    <KeyPoints
      title="樋門・水門周辺の遮水対策"
      points={[
        { icon: 'ok', text: '函体周囲への矢板設置、裏込め材の充填・締固め' },
        { icon: 'ok', text: '継手部に可とう性止水材を使用' },
        { icon: 'ng', text: '供用後の点検・維持管理が不要というのは誤り' },
        { icon: 'next', text: '堤体の構造的弱点であり浸透・パイピングリスクが継続' },
      ]}
    />
  ),

  // 170 道路の舗装における骨材の摩耗抵抗性・すべり抵抗性
  'ds-senmon-170': () => (
    <KeyPoints
      title="骨材の摩耗抵抗性・すべり抵抗性"
      points={[
        { icon: 'formula', text: 'すり減り減量試験（ロサンゼルス試験等）で評価' },
        { icon: 'note', text: '値が小さいほど良質な骨材' },
        { icon: 'ok', text: 'すべり抵抗性は雨天時の走行安全性に直結' },
        { icon: 'next', text: '低下時は切削オーバーレイ等の対策を検討' },
      ]}
    />
  ),

  // 171 河川堤防の拡幅・嵩上げ工事
  'ds-senmon-171': () => (
    <KeyPoints
      title="堤防の拡幅・嵩上げ工事"
      points={[
        { icon: 'ok', text: '新旧堤体の一体化（段切り・締固め）' },
        { icon: 'ok', text: '基礎地盤の沈下・安定性への影響を検討' },
        { icon: 'ok', text: '非出水期での施工を基本とした工程管理' },
        { icon: 'ng', text: '堤防を完全に撤去してよいというのは誤り（治水機能を維持）' },
      ]}
    />
  ),

  // 172 道路の跨線橋・跨道橋の施工
  'ds-senmon-172': () => (
    <KeyPoints
      title="跨線橋・跨道橋の架設"
      points={[
        { icon: 'ok', text: '鉄道・道路の運行・交通への影響を最小限に' },
        { icon: 'note', text: '夜間工事・一括架設工法等を計画' },
        { icon: 'ok', text: '鉄道事業者・道路管理者との事前協議・調整' },
        { icon: 'ok', text: '落下物対策（防護工の設置）が重要' },
      ]}
    />
  ),

  // 173 砂防設備の維持管理（点検）
  'ds-senmon-173': () => (
    <KeyPoints
      title="砂防設備の維持管理"
      points={[
        { icon: 'ok', text: '堤体の変状・堆砂状況・下流洗掘状況を定期点検' },
        { icon: 'ok', text: '出水後の緊急点検も重要' },
        { icon: 'ng', text: '施工後の点検・維持管理が不要というのは誤り' },
        { icon: 'next', text: '堆砂進行に応じた除石検討が継続的に必要' },
      ]}
    />
  ),

  // 174 道路のコンクリート橋における床版防水工
  'ds-senmon-174': () => (
    <KeyPoints
      title="床版防水工の役割"
      points={[
        { icon: 'ok', text: '舗装を通じた雨水が床版に接触するのを防止' },
        { icon: 'ok', text: '塩害・凍害・疲労損傷等の複合劣化を抑制' },
        { icon: 'note', text: '新設だけでなく既設橋梁の維持修繕でも施工' },
        { icon: 'ok', text: '下地処理等の施工品質管理が耐久性確保に重要' },
      ]}
    />
  ),

  // 175 道路の切土・盛土境界部の施工上の留意事項
  'ds-senmon-175': () => (
    <KeyPoints
      title="切土・盛土境界部（切盛境）の留意点"
      points={[
        { icon: 'ok', text: '地盤条件が急変し不同沈下による段差が生じやすい' },
        { icon: 'ok', text: '基礎地盤改良・漸変処理・良質材料の選定で対策' },
        { icon: 'ng', text: '施工段階のみで完結するというのは誤り' },
        { icon: 'next', text: '供用後も継続的な監視・補修が必要' },
      ]}
    />
  ),

  // 176 海岸保全施設（海岸堤防・突堤・離岸堤）
  'ds-senmon-176': () => (
    <ComparePanel
      title="突堤と離岸堤"
      left={{ head: '突堤', items: ['海岸線から直角に突出', '沿岸漂砂を制御', '侵食防止・砂浜維持'] }}
      right={{ head: '離岸堤', items: ['海岸線と平行に沖合設置', '波浪を減衰', '背後へ砂を堆積'] }}
      note="設置後は周辺漂砂環境へのモニタリングが重要"
    />
  ),

  // 177 道路の歩道のバリアフリー化
  'ds-senmon-177': () => (
    <KeyPoints
      title="歩道のバリアフリー化"
      points={[
        { icon: 'ok', text: '段差解消・視覚障害者誘導用ブロックの設置' },
        { icon: 'note', text: '移動等円滑化基準等で適用範囲・整備水準を規定' },
        { icon: 'ng', text: '道路種別等にかかわらず一律に同じ内容は誤り' },
        { icon: 'next', text: '設置後の点検・補修等の維持管理も重要' },
      ]}
    />
  ),

  // 178 河川工事における仮設備（仮締切り工）
  'ds-senmon-178': () => (
    <KeyPoints
      title="仮締切り工の留意点"
      points={[
        { icon: 'ok', text: '鋼矢板等で河川水を遮断し工事箇所をドライ化' },
        { icon: 'ok', text: '河積減少による上下流水位・流況への影響を検討' },
        { icon: 'ok', text: '排水ポンプによる湧水・浸透水対策' },
        { icon: 'ng', text: '計画高水流量・水位変動の検討が不要というのは誤り' },
      ]}
    />
  ),
};
