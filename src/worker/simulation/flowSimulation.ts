/**
 * フロー型シミュレーションエンジン（サーバーサイド）
 *
 * dStock/dt = Inflow(t) - Consumption(t) + SPR_Release(t)
 * supply(t) = min(stock(t), processingCapacity)
 *
 * Phase 5 拡張:
 * - #3 SPR放出メカニズム（リードタイム + 日次上限 + 民間制約）
 * - #4 封鎖解除曲線（blockadeRate を時間関数化）
 * - #5 需要破壊モデリング（在庫%に連動した動的需要削減）
 * - #10 歴史データ対比マーカー
 */

import type {
  FlowState,
  ThresholdType,
  ThresholdEvent,
  FlowSimulationResult,
  PolicyEffects,
  PhaseInfo,
  ScenarioPhase,
} from "../../shared/types";
import { type ScenarioId, SCENARIOS } from "../../shared/scenarios";
import staticReserves from "../data/reserves.json";
import staticConsumption from "../data/consumption.json";
import staticTankerData from "../data/tankers.json";

// ─── 閾値定義 ─────────────────────────────────────────

const THRESHOLDS: Array<{ percent: number; type: ThresholdType; label: string }> = [
  { percent: 50, type: "price_spike", label: "価格暴騰（買い占め・パニック買い発生）" },
  { percent: 30, type: "rationing", label: "供給制限（給油制限・奇数偶数制の導入）" },
  { percent: 10, type: "distribution", label: "配給制（政府管理下の燃料・食料分配）" },
  { percent: 0, type: "stop", label: "完全停止（備蓄ゼロ・自力生存へ）" },
  { percent: 30, type: "logistics_limit", label: "物流制限（トラック配車50%制限・長距離輸送停止）" },
  { percent: 5, type: "logistics_stop", label: "物流停止（トラック燃料枯渇・配送完全停止）" },
];

// ─── 遅延パラメータ ──────────────────────────────────

const REFINING_DELAY_DAYS = 5;
const LNG_REGAS_DELAY_DAYS = 2;

// ─── #3 SPR放出パラメータ ────────────────────────────
// 出典: 石油備蓄法(昭和50年法律第96号) + IEA Emergency Response Mechanism
// リードタイム根拠: IEA協調行動要請(数日)→閣議了解(1-2日)→JOGMEC放出指示→
//   基地からの出荷開始(タンク搬出・ポンプ稼働に3-5日)→精製工場到着(2-3日) = 計約14日
// 参考: 2022年IEA協調放出時は閣議了解から実出荷まで約10日(JOGMEC報告)

const SPR_NATIONAL_LEAD_TIME_DAYS = 14;
// 出典: JOGMEC 石油備蓄基地一覧の全10基地出荷能力合算(推定)。
// 各基地のポンプ・パイプライン能力は非公開だが、全量放出に約5ヶ月(≈日量30万kL)が目安
const SPR_NATIONAL_DAILY_MAX_KL = 300000;
// 民間備蓄の実効利用可能率。
// 公式推定(石油連盟2019年): 利用可能率70%（操業用ワーキングストック30%控除）。
// 実効値補正: 製油所底部残液・タンカーバラスト・精製所停止時の運転継続在庫等を
// 追加考慮すると実質利用可能率は30〜50%程度。中央値として40%を採用。
// 根拠: 資源エネルギー庁「石油備蓄実効値評価」分析 + IEA協調放出(2022年)時の
// 日本分実出荷量(JOGMEC報告)と整合。
const SPR_PRIVATE_USABLE_RATIO = 0.40;

// 産油国共同備蓄の実効利用可能率（シナリオ別）
// 契約ベースで確実性が低く、産油国の政治的立場・外交交渉遅延で利用不可になり得る。
// 楽観: 全量(100%) / 現実: 50%(契約交渉遅延・輸送手配) / 悲観: 0%(産油国が封鎖側を支持)
const JOINT_STOCK_USABLE_RATIO: Record<string, number> = {
  optimistic: 1.0,
  realistic: 0.5,
  pessimistic: 0.0,
  ceasefire: 0.5,  // 標準対応と同等（停戦後も産油国との交渉継続）
  // 断続制約: 逼迫と緩和窓が交互に訪れるため、産油国共同備蓄の利用可能性は
  // 標準対応と同等の中間値。緩和窓での契約進展と再燃での交渉停滞が相殺する。
  intermittent: 0.5,
};

// 国家備蓄（原油タンク）の精製変換係数
// 国家備蓄の大半は原油備蓄(タンク)であり、ガソリン等の製品として流通させるには
// 精製工程が必要。精製稼働率×製品歩留り×搬送ロス = 約82%が実際の製品供給に転換可能。
// 出典: IEA "Oil Supply Security" (2014) Table 1.2 conversion factor ≈ 0.82
const REFINERY_CONVERSION_RATIO = 0.82;

// ─── #4 封鎖解除曲線 ────────────────────────────────

/** 多段階解除用セグメント */
interface BlockadeSegment {
  startDay: number;
  endDay: number;
  startRate: number;
  endRate: number;
}

interface BlockadeProfile {
  /** 初期遮断率（day 0、buildArrivalScheduleで使用） */
  initialRate: number;
  /** 解除開始日（segments未指定時のフォールバック） */
  reliefStartDay: number;
  /** 完全解除日（segments未指定時のフォールバック） */
  reliefEndDay: number;
  /** 最終遮断率（segments未指定時のフォールバック） */
  finalRate: number;
  /** 多段階解除セグメント（指定時はreliefStartDay/reliefEndDay/finalRateより優先） */
  segments?: readonly BlockadeSegment[];
}

/** 停戦シナリオの停戦宣言想定日（封鎖開始からの日数） */
const CEASEFIRE_DAY = 45;

const BLOCKADE_PROFILES: Record<ScenarioId, BlockadeProfile> = {
  optimistic: {
    initialRate: 0.50,
    reliefStartDay: 7,   // 1週間で米軍介入開始
    reliefEndDay: 30,     // 1ヶ月で大幅解除
    finalRate: 0.10,      // 10%残留リスク
  },
  realistic: {
    initialRate: 0.94,
    reliefStartDay: 30,   // 1ヶ月は全面封鎖
    reliefEndDay: 120,    // 4ヶ月で段階的解除
    finalRate: 0.30,      // 30%残留（機雷等）
  },
  pessimistic: {
    initialRate: 1.0,
    reliefStartDay: 90,   // 3ヶ月間は全面封鎖
    reliefEndDay: 365,    // 1年かけて段階的解除
    finalRate: 0.60,      // 60%残留
  },
  ceasefire: {
    // 停戦シナリオ: 45日目に停戦宣言、段階的に封鎖解除
    // 保険会社「危険区域解除」→港湾再開→契約再締結→構造的残存 の4フェーズ
    initialRate: 0.94,
    reliefStartDay: CEASEFIRE_DAY,
    reliefEndDay: 180,
    finalRate: 0.08,
    segments: [
      { startDay: 0,             endDay: CEASEFIRE_DAY, startRate: 0.94, endRate: 0.94 }, // 封鎖継続
      { startDay: CEASEFIRE_DAY, endDay: 60,            startRate: 0.94, endRate: 0.80 }, // 保険会社危険区域解除審査（最短14日）
      { startDay: 60,            endDay: 90,            startRate: 0.80, endRate: 0.45 }, // 港湾部分再開・待機タンカー流入
      { startDay: 90,            endDay: 120,           startRate: 0.45, endRate: 0.15 }, // 契約再締結・フォースマジュール解除
      { startDay: 120,           endDay: 180,           startRate: 0.15, endRate: 0.08 }, // 構造的残存（制裁・施設修復ラグ）
    ],
  },
  intermittent: {
    // 断続制約シナリオ（Phase 26）: 停戦と再燃が交互に訪れるオンオフ型（振動レジーム）。
    // Day0〜130 は実測アンカーに整合（各セグメント末尾に「実測」と明記）、
    // Day130 以降は周期60〜90日で逼迫（0.85）⇔緩和窓（0.55〜0.60）を振動させる仮定。
    //
    // 実測アンカー3点:
    //   (1) 封鎖期の通航は平時比で約90%減（遮断率0.94） — 2026-02-28開戦〜04-07停戦の全面阻害期
    //   (2) MoU部分緩和下でも回復上限は通航39%＝54隻/138隻（遮断率0.61） — 2026-06中旬のMoU署名
    //   (3) サイクル実績は 封鎖38日 - 停戦・小競り合い68日 - MoU緩和24日 の 38-68-24日
    // Day130（2026-07-08）に停戦崩壊・再燃。以降は振幅が徐々に減衰し長期平均0.60へ収束すると仮定。
    initialRate: 0.94,
    reliefStartDay: 106,  // フォールバック用（MoU部分緩和の起点。segments指定時は未使用）
    reliefEndDay: 540,
    finalRate: 0.60,      // 長期平均遮断率（segments最終値と一致）
    segments: [
      { startDay: 0,   endDay: 38,  startRate: 0.94, endRate: 0.94 }, // 実測: 全面阻害期（2/28開戦〜4/7停戦）
      { startDay: 38,  endDay: 106, startRate: 0.94, endRate: 0.85 }, // 実測: 停戦・小競り合い期（保険解除は限定的）
      { startDay: 106, endDay: 124, startRate: 0.85, endRate: 0.61 }, // 実測: MoU部分緩和（通航39%=遮断61%）
      { startDay: 124, endDay: 130, startRate: 0.61, endRate: 0.61 }, // 実測: 緩和窓
      { startDay: 130, endDay: 160, startRate: 0.61, endRate: 0.85 }, // 実測+直近: 停戦崩壊・再逼迫
      { startDay: 160, endDay: 200, startRate: 0.85, endRate: 0.55 }, // 仮定: 交渉再開・緩和窓（下限は実測0.61を微下回る程度まで）
      { startDay: 200, endDay: 250, startRate: 0.55, endRate: 0.85 }, // 仮定: 再逼迫
      { startDay: 250, endDay: 290, startRate: 0.85, endRate: 0.55 }, // 仮定: 緩和窓
      { startDay: 290, endDay: 340, startRate: 0.55, endRate: 0.85 }, // 仮定: 再逼迫
      { startDay: 340, endDay: 430, startRate: 0.85, endRate: 0.60 }, // 仮定: 適応進展・振幅減衰
      { startDay: 430, endDay: 540, startRate: 0.60, endRate: 0.60 }, // 仮定: 長期平均へ収束
    ],
  },
};

function getBlockadeRate(day: number, profile: BlockadeProfile): number {
  if (profile.segments !== undefined) {
    for (const seg of profile.segments) {
      if (day < seg.endDay) {
        const t = (day - seg.startDay) / (seg.endDay - seg.startDay);
        return seg.startRate + (seg.endRate - seg.startRate) * t;
      }
    }
    // 全セグメント経過後は最終セグメントの終了レートを維持
    const lastSeg = profile.segments.at(-1);
    return lastSeg !== undefined ? lastSeg.endRate : profile.finalRate;
  }
  if (day < profile.reliefStartDay) return profile.initialRate;
  if (day >= profile.reliefEndDay) return profile.finalRate;
  // 線形補間で段階的に解除
  const t = (day - profile.reliefStartDay) / (profile.reliefEndDay - profile.reliefStartDay);
  return profile.initialRate + (profile.finalRate - profile.initialRate) * t;
}

// ─── #5 需要破壊モデリング ───────────────────────────

/**
 * 在庫残量(%)から石油価格倍率を算出（フィードバックループ用）
 *
 * EconomicCascade.tsx の getOilPriceMultiplier() と同一ロジック。
 * 需要破壊を「在庫% → 価格 → 需要」の経路で計算するために参照。
 *
 * 出典: IEA World Energy Outlook 2024 + 1973年石油ショック実績
 */
function getOilPriceMultiplierForDemand(stockPercent: number): number {
  if (stockPercent > 80) return 1.0;
  if (stockPercent > 50) return 1.0 + (80 - stockPercent) * 0.05;  // 80→50%: 1.0→2.5倍
  if (stockPercent > 30) return 2.5 + (50 - stockPercent) * 0.1;   // 50→30%: 2.5→4.5倍
  if (stockPercent > 10) return 4.5 + (30 - stockPercent) * 0.2;   // 30→10%: 4.5→8.5倍
  return 8.5 + (10 - stockPercent) * 0.5;                           // 10→0%: 8.5→13.5倍
}

/**
 * 在庫残量(%)に応じた需要削減率を返す（価格媒介型・フィードバックループ統合版）
 *
 * 供給ショック → 価格高騰 → 需要崩壊 の連鎖を価格を媒介して計算。
 * 旧実装（在庫%からの段階関数）を価格弾力性モデルに置き換え。
 * キー閾値での需要破壊量は旧実装と同値を維持し、区間を線形補間して連続化。
 *
 * 価格倍率 → 需要削減マッピング（IEA "Saving Oil in a Hurry" + 1973年危機実績）:
 *   1.0倍（在庫80%以上）: 削減なし         → factor 1.0
 *   2.5倍（在庫50%相当）: 産業用15%削減    → factor 0.85
 *   4.5倍（在庫30%相当）: 産業+商業35%削減 → factor 0.65
 *   8.5倍（在庫10%相当）: 生活必需のみ     → factor 0.45
 *
 * 出典:
 * - Hamilton, J.D. (2003) "What is an Oil Shock?" Journal of Econometrics, 113(2), 363-398
 * - 1973年第一次石油危機: 消費量前年比7.3%減(60日時点)→最大15%減(90日時点)
 *   (経産省「石油危機の教訓」2018年エネルギー白書)
 * - IEA "Energy Supply Security 2014" - 価格弾力性による需要破壊の段階モデル
 * - 閾値の50%/30%/10%は石油備蓄法の放出段階(注意→警戒→緊急)に概ね対応
 */
function getDemandDestructionFactor(stockPercent: number): number {
  const p = getOilPriceMultiplierForDemand(stockPercent);
  // 価格倍率 → 需要削減: キー閾値間を線形補間
  if (p <= 1.0) return 1.0;
  if (p <= 2.5) return 1.0  - (p - 1.0) * (0.15 / 1.5); // 1.0→2.5倍: factor 1.0→0.85
  if (p <= 4.5) return 0.85 - (p - 2.5) * (0.20 / 2.0); // 2.5→4.5倍: factor 0.85→0.65
  if (p <= 8.5) return 0.65 - (p - 4.5) * (0.20 / 4.0); // 4.5→8.5倍: factor 0.65→0.45
  return 0.45;                                             // 生活必需のみ。55%削減
}

// ─── #7 代替供給ルートモデル ─────────────────────────
//
// ホルムズ封鎖後に確保される代替供給を日次でシミュレート。
// 根拠:
// - フジャイラ(UAE): ホルムズ外の貯蔵拠点(7000万バレル)。即座に出荷可能だが容量制限あり
// - ヤンブー(サウジ西岸): 東西パイプライン経由。日量400万バレル(VLCC2隻分/日)に拡大(Bloomberg 2026-03)
// - 非中東調達: インド・アフリカ・豪州等。リードタイム長いが到着確率高い
// - 国際競争: 中国・韓国・欧州がアジア市場で取り合い → 調達成功率が時間とともに低下
//
// ⚠️ 代替調達の前提リスク（2026-04-08 追加注記）:
// 欧州調査会社ケプラーの調査(2025-12〜2026-04)により、マレーシア沖の海上在庫の
// 約8割が中国向け・その供給元の約8割がイラン（ハールク島）と確認された。
// 「非中東」として流通する原油の相当部分が制裁回避を経たイラン産である可能性があり、
// ホルムズ封鎖とイラン制裁強化が同時進行した場合、マレーシア経由の迂回ルートも
// 遮断されるリスクがある。このため nonMiddleEastDailyKL・initialSuccessRate は
// 楽観シナリオでも過大推計になり得る点に留意が必要。
// 出典: 日経ビジネス 2026-04-08 / Kpler

interface AlternativeSupplyProfile {
  /** 代替供給開始日（調達契約→出荷→到着のリードタイム） */
  startDay: number;
  /** フジャイラ日量 (kL)。アラビアン・ライト系→精製互換性問題なし */
  fujairahDailyKL: number;
  /** ヤンブー日量 (kL)。サウジ西岸積み→アラビアン・ライト系で互換性問題なし */
  yanbuDailyKL: number;
  /** 非中東日量 (kL)。豪州・インドネシア・アフリカ等 */
  nonMiddleEastDailyKL: number;
  /**
   * 非中東原油の精製互換性係数 (0-1)
   *
   * 日本の製油所はアラビアン・ライト系（API比重27〜34°、硫黄分0.8〜2.5%）に最適化。
   * 非中東原油（豪州軽質・アフリカ・WTI）は成分が異なり即座に全量処理できない。
   * この係数は「到着した非中東原油のうち既存設備で即処理できる割合」を表す。
   * 残りは設備改造（6〜18ヶ月）が完了するまで製品化できない。
   *
   * 米国産シェールオイル（WTI: API比重40〜50°超）は超軽質であり日本製油所との
   * ミスマッチが大きい。また米国NGL（エタン・プロパン等）は石油精製原料ではなく
   * 石化フィードや燃料ガスであるため、このモデルの代替供給量には含まない。
   * 米国製油所自体も70%が重質油向け設計（AFPM 2025）のため代替増産に上限がある。
   *
   * 出典: 石油連盟「製油所設備能力調査」+ 資源エネルギー庁「原油調達多様化報告」
   *       + EIA Natural Gas Plant Liquids Report / AFPM Refining Capacity Report 2025
   */
  nonMideastCompatibilityFactor: number;
  /** 初期調達成功率 (0-1) */
  initialSuccessRate: number;
  /** 成功率の低下速度（日次、国際競争による） */
  successRateDecayPerDay: number;
  /** 成功率の下限 */
  minSuccessRate: number;
}

const ALT_SUPPLY_PROFILES: Record<ScenarioId, AlternativeSupplyProfile> = {
  optimistic: {
    startDay: 14,                  // 2週間で代替調達開始
    fujairahDailyKL: 80000,        // フジャイラ8万kL/日（VLCC 0.5隻分相当）
    yanbuDailyKL: 60000,                // ヤンブー6万kL/日
    nonMiddleEastDailyKL: 40000,        // 非中東4万kL/日
    nonMideastCompatibilityFactor: 0.6, // 非中東原油の60%を即処理可能（設備余裕あり）
    initialSuccessRate: 0.7,            // 初期成功率70%
    successRateDecayPerDay: 0.001,      // 緩やかに低下
    minSuccessRate: 0.4,                // 最低40%
  },
  realistic: {
    startDay: 28,                       // 1ヶ月で代替調達開始（経産相発表と整合）
    fujairahDailyKL: 50000,             // フジャイラ5万kL/日
    yanbuDailyKL: 40000,                // ヤンブー4万kL/日
    nonMiddleEastDailyKL: 20000,        // 非中東2万kL/日
    nonMideastCompatibilityFactor: 0.4, // 非中東原油の40%のみ即処理可能
    initialSuccessRate: 0.4,            // 初期成功率40%（アジア競争激化）
    successRateDecayPerDay: 0.002,      // 日々低下
    minSuccessRate: 0.15,               // 最低15%
  },
  pessimistic: {
    startDay: 60,                       // 2ヶ月まで代替確保不能
    fujairahDailyKL: 20000,             // フジャイラ限定的
    yanbuDailyKL: 15000,                // ヤンブーもバベルマンデブ封鎖で制限
    nonMiddleEastDailyKL: 10000,        // 非中東も国際取り合い
    nonMideastCompatibilityFactor: 0.2, // 非中東原油の20%のみ即処理可能（設備改造未実施）
    initialSuccessRate: 0.2,            // 初期成功率20%
    successRateDecayPerDay: 0.003,      // 急速に低下
    minSuccessRate: 0.05,               // ほぼ調達不能
  },
  ceasefire: {
    // 停戦シナリオ: 封鎖期間中は標準対応と同等の代替調達を継続
    // 停戦後は主要ルート回復に伴い代替調達の需要が自然に低下
    startDay: 28,
    fujairahDailyKL: 50000,
    yanbuDailyKL: 40000,
    nonMiddleEastDailyKL: 20000,
    nonMideastCompatibilityFactor: 0.4,
    initialSuccessRate: 0.4,
    successRateDecayPerDay: 0.001,      // 回復局面のため低下が緩やか
    minSuccessRate: 0.2,
  },
  intermittent: {
    // 断続制約シナリオ（Phase 26）: realistic をベースにする。
    // 緩和窓で調達環境が周期的に回復するため、成功率の低下は realistic(0.002) と
    // ceasefire(0.001) の中間値 0.0015 とし、下限も 0.2 に引き上げる（振動により
    // 調達の完全停止には至りにくい）。他パラメータは realistic と同値。
    startDay: 28,
    fujairahDailyKL: 50000,
    yanbuDailyKL: 40000,
    nonMiddleEastDailyKL: 20000,
    nonMideastCompatibilityFactor: 0.4,
    initialSuccessRate: 0.4,
    successRateDecayPerDay: 0.0015,     // realistic と ceasefire の中間（緩和窓で周期的回復）
    minSuccessRate: 0.2,                // 振動により調達の完全停止には至りにくい
  },
};

/** 指定日の代替供給量 (kL) を返す */
function getAlternativeSupply(day: number, profile: AlternativeSupplyProfile): number {
  if (day < profile.startDay) return 0;

  const daysSinceStart = day - profile.startDay;
  const successRate = Math.max(
    profile.minSuccessRate,
    profile.initialSuccessRate - daysSinceStart * profile.successRateDecayPerDay,
  );

  // フジャイラ・ヤンブーはアラビアン・ライト系 → 精製互換性問題なし
  // 非中東原油は互換性係数を適用（設備改造が完了するまで全量処理不可）
  // Phase 20-A: Day 180〜540 で製油所改造による互換性向上を加算（最大 +0.35）
  const matureCompatibility = Math.min(
    1.0,
    profile.nonMideastCompatibilityFactor + getRefineryRetrofitGain(day),
  );
  const totalDailyCapacity =
    profile.fujairahDailyKL +
    profile.yanbuDailyKL +
    profile.nonMiddleEastDailyKL * matureCompatibility;

  return totalDailyCapacity * successRate;
}

// ─── Phase 20-A: 長期化フェーズモデル ─────────────────
//
// ホルムズ封鎖が停戦失敗等で長期化した場合の構造的均衡を表現するためのパラメータ群。
//
// 1. シナリオ別のシミュレーション期間
//    pessimistic は 730日（2年）まで延長し、構造的適応期の到達を観測可能にする。
//
// 2. 製油所改造の段階的成熟
//    日本の製油所は中東重質油向けに最適化されている。封鎖長期化時は非中東軽質油への
//    切替が必要だが、改造には6〜18ヶ月を要する。本モデルでは Day 180〜540 で
//    nonMideastCompatibilityFactor を線形に増加させ、最大 +0.35 までの底上げを与える。
//    出典: 石油連盟「製油所設備能力調査」+ 資源エネルギー庁「原油調達多様化報告」
//
// 3. 構造的需要削減
//    1973年第一次石油危機後、日本のエネルギー消費は省エネ法・産業構造転換により
//    年率 -2.1%（産業部門, 1973-1985年平均）で減少した。短期的には行動変容
//    （在宅勤務定着・公共交通シフト・節電器具普及）でさらに高い削減率が観測される。
//    本モデルでは Day 90 以降に発現し、365日かけて最大10%まで線形に拡大する控えめな
//    設定を採用。これは政府介入なしでもベース需要が永続的に減少することを表す。
//    出典: 資源エネルギー庁「総合エネルギー統計」+ IEA "Energy Efficiency 2024"

const PHASE_INITIAL_MAX_DAY = 30;
const PHASE_RATIONING_MAX_DAY = 180;

const REFINERY_RETROFIT_START_DAY = 180;
const REFINERY_RETROFIT_END_DAY = 540;
const REFINERY_RETROFIT_MAX_GAIN = 0.35;

const STRUCTURAL_DEMAND_START_DAY = 90;
const STRUCTURAL_DEMAND_RAMP_DAYS = 365;
const STRUCTURAL_DEMAND_MAX_REDUCTION = 0.10;

/** シナリオ別のデフォルトシミュレーション期間 */
const SCENARIO_MAX_DAYS: Record<ScenarioId, number> = {
  optimistic: 365,
  realistic: 365,
  pessimistic: 730,
  ceasefire: 365,
  // 断続制約: 振動プロファイルが長期平均へ収束する Day540 まで観測する
  intermittent: 540,
};

/** 製油所改造による非中東原油の互換性係数の上昇分（0〜MAX_GAIN） */
function getRefineryRetrofitGain(day: number): number {
  if (day < REFINERY_RETROFIT_START_DAY) return 0;
  if (day >= REFINERY_RETROFIT_END_DAY) return REFINERY_RETROFIT_MAX_GAIN;
  const t = (day - REFINERY_RETROFIT_START_DAY) / (REFINERY_RETROFIT_END_DAY - REFINERY_RETROFIT_START_DAY);
  return REFINERY_RETROFIT_MAX_GAIN * t;
}

/** 行動変容・産業構造変化による永続的な需要削減率（0〜MAX_REDUCTION） */
function getStructuralDemandReduction(day: number): number {
  if (day < STRUCTURAL_DEMAND_START_DAY) return 0;
  const t = Math.min(1, (day - STRUCTURAL_DEMAND_START_DAY) / STRUCTURAL_DEMAND_RAMP_DAYS);
  return STRUCTURAL_DEMAND_MAX_REDUCTION * t;
}

/** フェーズ区分タイムラインを構築（在庫閾値イベントから境界を決定） */
function buildPhaseTimeline(
  scenarioId: ScenarioId,
  maxDays: number,
  thresholds: ThresholdEvent[],
): PhaseInfo[] {
  const phases: PhaseInfo[] = [];

  if (scenarioId === "ceasefire") {
    phases.push({
      phase: "initial",
      startDay: 0,
      endDay: PHASE_INITIAL_MAX_DAY,
      label: "初期ショック期",
      description: "価格スパイクと買い占め圧力。代替調達の準備と備蓄放出が始動",
    });
    phases.push({
      phase: "rationing",
      startDay: PHASE_INITIAL_MAX_DAY,
      endDay: CEASEFIRE_DAY,
      label: "制限期",
      description: "供給制限の調整。停戦合意までの待機期間",
    });
    phases.push({
      phase: "recovery",
      startDay: CEASEFIRE_DAY,
      endDay: maxDays,
      label: "回復期",
      description: "段階的な封鎖解除と契約再締結。構造的残存リスクを伴う",
    });
    return phases;
  }

  if (scenarioId === "intermittent") {
    // 断続制約シナリオ（Phase 26）: 振動レジームを3フェーズで要約。
    // ScenarioPhase union は拡張せず、既存フェーズ名を意味に合わせて割り当てる。
    phases.push({
      phase: "initial",
      startDay: 0,
      endDay: PHASE_INITIAL_MAX_DAY,
      label: "初期ショック期",
      description: "全面阻害による価格スパイクと買い占め圧力。備蓄放出と代替調達が始動",
    });
    phases.push({
      phase: "rationing",
      startDay: PHASE_INITIAL_MAX_DAY,
      endDay: 340,
      label: "断続制約期",
      description: "逼迫と緩和窓が交互に訪れる。停戦⇔再燃の振動で供給率が周期的に上下する",
    });
    phases.push({
      phase: "structural",
      startDay: 340,
      endDay: maxDays,
      label: "適応定着期",
      description: "振幅が減衰し長期平均へ収束。行動変容と調達多様化が構造的に定着した新均衡",
    });
    return phases;
  }

  // 非ceasefireシナリオ: 在庫閾値イベントから境界を決定
  const oilRationing = thresholds.find((t) => t.type === "rationing" && t.resource === "oil");
  const oilDistribution = thresholds.find((t) => t.type === "distribution" && t.resource === "oil");

  const initialEnd = Math.min(PHASE_INITIAL_MAX_DAY, oilRationing?.day ?? PHASE_INITIAL_MAX_DAY);
  phases.push({
    phase: "initial",
    startDay: 0,
    endDay: initialEnd,
    label: "初期ショック期",
    description: "価格スパイクとパニック買い。国家備蓄放出と代替調達の準備",
  });

  // 制限期は構造的適応期に移行するか、シミュレーション終端まで継続
  const structuralCandidateDay = oilDistribution?.day ?? PHASE_RATIONING_MAX_DAY;
  const reachesStructural = scenarioId === "pessimistic" && structuralCandidateDay < maxDays;
  const rationingEnd = reachesStructural ? structuralCandidateDay : maxDays;

  phases.push({
    phase: "rationing",
    startDay: initialEnd,
    endDay: rationingEnd,
    label: "制限期",
    description: "給油制限・産業優先配分。代替供給ルート確立と需要破壊が進行",
  });

  if (reachesStructural) {
    phases.push({
      phase: "structural",
      startDay: rationingEnd,
      endDay: maxDays,
      label: "構造的適応期",
      description: "製油所改造完了・代替供給確立・需要構造変化が定着した新均衡",
    });
  }

  return phases;
}

/** 指定日に対応するフェーズを返す（外部呼び出し用ユーティリティ） */
export function getCurrentPhase(day: number, phases: PhaseInfo[]): ScenarioPhase {
  for (const p of phases) {
    if (day >= p.startDay && (p.endDay === null || day < p.endDay)) {
      return p.phase;
    }
  }
  const last = phases.at(-1);
  return last?.phase ?? "initial";
}

// ─── #10 歴史データ対比マーカー ──────────────────────

const HISTORICAL_MARKERS: Array<{ day: number; label: string }> = [
  { day: 14, label: "1973年石油危機: トイレットペーパー騒動発生" },
  { day: 60, label: "1973年石油危機: 消費量前年比7.3%減少に到達" },
  { day: 90, label: "2011年福島: 全原発停止完了" },
];

// ─── シミュレーション ────────────────────────────────

export function runFlowSimulation(
  scenarioId: ScenarioId = "realistic",
  maxDaysParam?: number,
): FlowSimulationResult {
  // Phase 20-A: シナリオ別デフォルト期間（pessimistic は 730日まで観測）
  const maxDays = maxDaysParam ?? SCENARIO_MAX_DAYS[scenarioId];
  const s = SCENARIOS[scenarioId];
  const blockadeProfile = BLOCKADE_PROFILES[scenarioId];
  const altSupplyProfile = ALT_SUPPLY_PROFILES[scenarioId];

  // #3 SPR: 備蓄を種別ごとに分離管理
  let oilNationalStock = staticReserves.oil.nationalReserve_kL;
  let oilPrivateStock = staticReserves.oil.privateReserve_kL * SPR_PRIVATE_USABLE_RATIO;
  let oilJointStock = staticReserves.oil.jointReserve_kL * (JOINT_STOCK_USABLE_RATIO[scenarioId] ?? 0);
  let oilCommercialStock = staticReserves.oil.privateReserve_kL * (1 - SPR_PRIVATE_USABLE_RATIO); // 操業用在庫

  let oilStock = oilPrivateStock + oilJointStock + oilCommercialStock; // 即時利用可能分
  let lngStock = staticReserves.lng.inventory_t;

  const totalOilReserve = staticReserves.oil.totalReserve_kL;
  const initialOil = totalOilReserve;
  const initialLng = lngStock;

  const baseDailyOil = staticConsumption.oil.dailyConsumption_kL * (1 - s.demandReductionRate);
  const baseDailyLng = staticConsumption.lng.dailyConsumption_t * (1 - s.demandReductionRate);

  // LNG: 非ホルムズ供給（封鎖されても継続する輸入分）
  const lngNonHormuzSupply = staticConsumption.lng.dailyConsumption_t * (1 - staticReserves.lng.hormuzDependencyRate);

  const oilArrivals = buildArrivalSchedule("VLCC", blockadeProfile.initialRate);
  const lngArrivals = buildArrivalSchedule("LNG", blockadeProfile.initialRate);

  const timeline: FlowState[] = [];
  const thresholds: ThresholdEvent[] = [];
  let oilDepletionDay = maxDays;
  let lngDepletionDay = maxDays;
  let powerCollapseDay = maxDays;

  const oilThresholdHit = new Set<number>();
  const lngThresholdHit = new Set<number>();

  let oilRationFactor = 1.0;
  let lngRationFactor = 1.0;
  let nationalReleaseStarted = false;
  let altSupplyStarted = false;

  for (let day = 0; day < maxDays; day++) {
    // #4 封鎖解除曲線: 日ごとの遮断率
    const currentBlockadeRate = getBlockadeRate(day, blockadeProfile);

    // タンカー到着（遅延込み）
    const oilArrival = oilArrivals.get(day - REFINING_DELAY_DAYS) ?? 0;
    const lngArrival = lngArrivals.get(day - LNG_REGAS_DELAY_DAYS) ?? 0;
    oilStock += oilArrival;
    lngStock += lngArrival;

    // #7 代替供給ルート（封鎖後の新規調達）
    const altSupply = getAlternativeSupply(day, altSupplyProfile);
    if (altSupply > 0) {
      oilStock += altSupply;
      if (!altSupplyStarted) {
        altSupplyStarted = true;
        thresholds.push({
          day,
          type: "price_spike",
          resource: "oil",
          stockPercent: Math.round((oilStock / initialOil) * 1000) / 10,
          label: `代替供給 開始（${Math.round(altSupply).toLocaleString()} kL/日）`,
        });
      }
    }

    // #3 SPR: 国家備蓄放出（リードタイム後）
    if (day >= SPR_NATIONAL_LEAD_TIME_DAYS && oilNationalStock > 0) {
      if (!nationalReleaseStarted) {
        nationalReleaseStarted = true;
        thresholds.push({
          day,
          type: "price_spike",
          resource: "oil",
          stockPercent: Math.round((oilStock / initialOil) * 1000) / 10,
          label: "国家備蓄 放出開始",
        });
      }
      const release = Math.min(SPR_NATIONAL_DAILY_MAX_KL, oilNationalStock);
      oilNationalStock -= release;
      // 原油→製品変換ロスを考慮: 精製変換係数(0.82)分のみが実際の製品として流通
      oilStock += release * REFINERY_CONVERSION_RATIO;
    }

    // #5 需要破壊: 在庫残量に応じた動的需要削減
    const oilPercent = (oilStock / initialOil) * 100;
    const lngPercent = (lngStock / initialLng) * 100;
    const oilDemandDestruction = getDemandDestructionFactor(oilPercent);
    const lngDemandDestruction = getDemandDestructionFactor(lngPercent);

    // Phase 20-A: 構造的需要削減（行動変容・産業構造変化による永続減）
    const structuralFactor = 1 - getStructuralDemandReduction(day);

    // 石油: 封鎖で輸入が止まり在庫から消費（従来モデル）
    const dailyOil = baseDailyOil * structuralFactor * currentBlockadeRate * oilRationFactor * oilDemandDestruction;
    oilStock = Math.max(0, oilStock - dailyOil);

    // LNG: 消費は需要ベース（封鎖率は消費に影響しない）
    // 非ホルムズ供給（93.7%）は継続、ホルムズ分（6.3%）のみ途絶
    // → 在庫減少 = 消費量 - 非ホルムズ供給 × 封鎖解除曲線補正
    const lngConsumption = baseDailyLng * structuralFactor * lngRationFactor * lngDemandDestruction;
    const lngContinuingSupply = lngNonHormuzSupply * (1 - s.demandReductionRate);
    // 封鎖解除に伴いホルムズ経由LNGも段階的に復帰
    const lngHormuzRecovery = staticConsumption.lng.dailyConsumption_t
      * staticReserves.lng.hormuzDependencyRate * (1 - currentBlockadeRate) * (1 - s.demandReductionRate);
    const lngNetDraw = Math.max(0, lngConsumption - lngContinuingSupply - lngHormuzRecovery);
    lngStock = Math.max(0, lngStock - lngNetDraw);

    const oilSupply = Math.min(dailyOil, oilStock);
    const lngSupply = Math.min(lngConsumption, lngStock + lngContinuingSupply + lngHormuzRecovery);

    // 物流稼働率: 石油在庫%に連動
    const oilPctForLogistics = (oilStock / initialOil) * 100;
    const logisticsCapacity_pct = oilPctForLogistics > 50 ? 100
      : oilPctForLogistics > 30 ? 70
      : oilPctForLogistics > 10 ? 30
      : oilPctForLogistics > 0 ? 10
      : 0;

    timeline.push({
      day,
      oilStock_kL: Math.round(oilStock),
      lngStock_t: Math.round(lngStock),
      oilSupply_kL: Math.round(oilSupply),
      lngSupply_t: Math.round(lngSupply),
      logisticsCapacity_pct,
    });

    // 閾値判定
    const oilPercentNow = (oilStock / initialOil) * 100;
    const lngPercentNow = (lngStock / initialLng) * 100;

    for (const th of THRESHOLDS) {
      if (oilPercentNow <= th.percent && !oilThresholdHit.has(th.percent)) {
        oilThresholdHit.add(th.percent);
        const isLogistics = th.type === "logistics_limit" || th.type === "logistics_stop";
        thresholds.push({
          day,
          type: th.type,
          resource: isLogistics ? "logistics" : "oil",
          stockPercent: Math.round(oilPercentNow * 10) / 10,
          label: isLogistics ? th.label : `石油 ${th.label}`,
        });
        if (th.type === "rationing") oilRationFactor = 0.7;
        if (th.type === "distribution") oilRationFactor = 0.4;
      }
      if (lngPercentNow <= th.percent && !lngThresholdHit.has(th.percent)) {
        lngThresholdHit.add(th.percent);
        thresholds.push({
          day,
          type: th.type,
          resource: "lng",
          stockPercent: Math.round(lngPercentNow * 10) / 10,
          label: `LNG ${th.label}`,
        });
        if (th.type === "rationing") lngRationFactor = 0.7;
        if (th.type === "distribution") lngRationFactor = 0.4;
      }
    }

    if (oilStock <= 0 && oilDepletionDay === maxDays) {
      oilDepletionDay = day;
    }
    if (lngStock <= 0 && lngDepletionDay === maxDays) {
      lngDepletionDay = day;
    }
  }

  powerCollapseDay = Math.round(lngDepletionDay * staticReserves.electricity.thermalShareRate);

  if (powerCollapseDay < maxDays) {
    thresholds.push({
      day: powerCollapseDay,
      type: "stop",
      resource: "power",
      stockPercent: 0,
      label: "電力 完全停止",
    });

    // 水道崩壊カスケード
    thresholds.push({
      day: powerCollapseDay,
      type: "water_pressure",
      resource: "water",
      stockPercent: 50,
      label: "水道 水圧低下（高層階断水）",
    });
    thresholds.push({
      day: Math.min(powerCollapseDay + 1, maxDays),
      type: "water_cutoff",
      resource: "water",
      stockPercent: 10,
      label: "水道 広域断水（配水池枯渇）",
    });
    thresholds.push({
      day: Math.min(powerCollapseDay + 3, maxDays),
      type: "water_sanitation",
      resource: "water",
      stockPercent: 0,
      label: "下水処理停止（衛生崩壊）",
    });

    // 廃棄物カスケード: 焼却炉は電力停止で即時停止
    thresholds.push({
      day: powerCollapseDay,
      type: "waste_incineration",
      resource: "power",
      stockPercent: 0,
      label: "ごみ焼却炉停止（電力喪失）",
    });
  }

  // 廃棄物カスケード: ゴミ収集は石油供給制限で停止（収集車燃料2-3日分）
  const oilRationingEvent = thresholds.find((e) => e.type === "rationing" && e.resource === "oil");
  if (oilRationingEvent) {
    thresholds.push({
      day: Math.min(oilRationingEvent.day + 3, maxDays),
      type: "waste_collection",
      resource: "oil",
      stockPercent: oilRationingEvent.stockPercent,
      label: "ゴミ収集停止（収集車燃料枯渇）",
    });
  }

  // #10 歴史データ対比マーカー
  for (const marker of HISTORICAL_MARKERS) {
    if (marker.day < maxDays) {
      thresholds.push({
        day: marker.day,
        type: "price_spike",
        resource: "oil",
        stockPercent: -1, // マーカー識別用
        label: `【歴史】${marker.label}`,
      });
    }
  }

  thresholds.sort((a, b) => a.day - b.day);

  const policyEffects = calcPolicyEffects(scenarioId, maxDays, { oilDepletionDay, lngDepletionDay, powerCollapseDay });
  // Phase 20-A: 長期化フェーズタイムラインを構築
  const phaseTimeline = buildPhaseTimeline(scenarioId, maxDays, thresholds);
  return { timeline, oilDepletionDay, lngDepletionDay, powerCollapseDay, thresholds, policyEffects, phaseTimeline };
}

// ─── 政策効果計算（枯渇日数のみ、タイムライン不要） ────

interface PolicySimOptions {
  withSpr: boolean;
  withAltSupply: boolean;
  oilDemandMultiplier: number;
  lngDemandMultiplier: number;
  extraLngStock_t: number;
}

function calcDepletionDaysOnly(
  scenarioId: ScenarioId,
  maxDays: number,
  opts: PolicySimOptions,
): { oilDepletionDay: number; lngDepletionDay: number; powerCollapseDay: number } {
  const s = SCENARIOS[scenarioId];
  const blockadeProfile = BLOCKADE_PROFILES[scenarioId];
  const altSupplyProfile = ALT_SUPPLY_PROFILES[scenarioId];

  let oilNationalStock = opts.withSpr ? staticReserves.oil.nationalReserve_kL : 0;
  const oilPrivateStock = staticReserves.oil.privateReserve_kL * SPR_PRIVATE_USABLE_RATIO;
  const oilJointStock = opts.withSpr
    ? staticReserves.oil.jointReserve_kL * (JOINT_STOCK_USABLE_RATIO[scenarioId] ?? 0)
    : 0;
  const oilCommercialStock = staticReserves.oil.privateReserve_kL * (1 - SPR_PRIVATE_USABLE_RATIO);

  let oilStock = oilPrivateStock + oilJointStock + oilCommercialStock;
  let lngStock = staticReserves.lng.inventory_t + opts.extraLngStock_t;

  const initialOil = staticReserves.oil.totalReserve_kL;
  const initialLng = staticReserves.lng.inventory_t + opts.extraLngStock_t;

  const baseDailyOil = staticConsumption.oil.dailyConsumption_kL * (1 - s.demandReductionRate) * opts.oilDemandMultiplier;
  const baseDailyLng = staticConsumption.lng.dailyConsumption_t * (1 - s.demandReductionRate) * opts.lngDemandMultiplier;
  const lngNonHormuzSupply = staticConsumption.lng.dailyConsumption_t * opts.lngDemandMultiplier * (1 - staticReserves.lng.hormuzDependencyRate);

  const oilArrivals = buildArrivalSchedule("VLCC", blockadeProfile.initialRate);
  const lngArrivals = buildArrivalSchedule("LNG", blockadeProfile.initialRate);

  let oilDepletionDay = maxDays;
  let lngDepletionDay = maxDays;
  let oilRationFactor = 1.0;
  let lngRationFactor = 1.0;
  const oilThresholdHit = new Set<number>();
  const lngThresholdHit = new Set<number>();

  for (let day = 0; day < maxDays; day++) {
    const currentBlockadeRate = getBlockadeRate(day, blockadeProfile);

    oilStock += oilArrivals.get(day - REFINING_DELAY_DAYS) ?? 0;
    lngStock += lngArrivals.get(day - LNG_REGAS_DELAY_DAYS) ?? 0;

    if (opts.withAltSupply) {
      oilStock += getAlternativeSupply(day, altSupplyProfile);
    }

    if (opts.withSpr && day >= SPR_NATIONAL_LEAD_TIME_DAYS && oilNationalStock > 0) {
      const release = Math.min(SPR_NATIONAL_DAILY_MAX_KL, oilNationalStock);
      oilNationalStock -= release;
      oilStock += release * REFINERY_CONVERSION_RATIO;
    }

    const oilPercent = (oilStock / initialOil) * 100;
    const lngPercent = (lngStock / initialLng) * 100;
    const oilDemandDestruction = getDemandDestructionFactor(oilPercent);
    const lngDemandDestruction = getDemandDestructionFactor(lngPercent);

    // Phase 20-A: 構造的需要削減（runFlowSimulation と同じモデル）
    const structuralFactor = 1 - getStructuralDemandReduction(day);

    const dailyOil = baseDailyOil * structuralFactor * currentBlockadeRate * oilRationFactor * oilDemandDestruction;
    oilStock = Math.max(0, oilStock - dailyOil);

    const lngConsumption = baseDailyLng * structuralFactor * lngRationFactor * lngDemandDestruction;
    const lngContinuingSupply = lngNonHormuzSupply * (1 - s.demandReductionRate);
    const lngHormuzRecovery = staticConsumption.lng.dailyConsumption_t
      * opts.lngDemandMultiplier
      * staticReserves.lng.hormuzDependencyRate * (1 - currentBlockadeRate) * (1 - s.demandReductionRate);
    const lngNetDraw = Math.max(0, lngConsumption - lngContinuingSupply - lngHormuzRecovery);
    lngStock = Math.max(0, lngStock - lngNetDraw);

    const oilPercentNow = (oilStock / initialOil) * 100;
    const lngPercentNow = (lngStock / initialLng) * 100;
    for (const th of THRESHOLDS) {
      if (oilPercentNow <= th.percent && !oilThresholdHit.has(th.percent)) {
        oilThresholdHit.add(th.percent);
        if (th.type === "rationing") oilRationFactor = 0.7;
        if (th.type === "distribution") oilRationFactor = 0.4;
      }
      if (lngPercentNow <= th.percent && !lngThresholdHit.has(th.percent)) {
        lngThresholdHit.add(th.percent);
        if (th.type === "rationing") lngRationFactor = 0.7;
        if (th.type === "distribution") lngRationFactor = 0.4;
      }
    }

    if (oilStock <= 0 && oilDepletionDay === maxDays) oilDepletionDay = day;
    if (lngStock <= 0 && lngDepletionDay === maxDays) lngDepletionDay = day;
  }

  const powerCollapseDay = Math.round(lngDepletionDay * staticReserves.electricity.thermalShareRate);
  return { oilDepletionDay, lngDepletionDay, powerCollapseDay };
}

function calcPolicyEffects(
  scenarioId: ScenarioId,
  maxDays: number,
  current: { oilDepletionDay: number; lngDepletionDay: number; powerCollapseDay: number },
): PolicyEffects {
  const clamp = (v: number) => Math.max(0, Math.min(v, maxDays));

  // ベースライン: SPR無し・代替供給無し
  const baseline = calcDepletionDaysOnly(scenarioId, maxDays, {
    withSpr: false, withAltSupply: false,
    oilDemandMultiplier: 1.0, lngDemandMultiplier: 1.0, extraLngStock_t: 0,
  });

  // 燃料消費制限-10%（現行シミュレーションに追加）
  const demandCut = calcDepletionDaysOnly(scenarioId, maxDays, {
    withSpr: true, withAltSupply: true,
    oilDemandMultiplier: 0.90, lngDemandMultiplier: 1.0, extraLngStock_t: 0,
  });

  // 緊急節電-15%（LNG消費を15%削減）
  const emergencyPower = calcDepletionDaysOnly(scenarioId, maxDays, {
    withSpr: true, withAltSupply: true,
    oilDemandMultiplier: 1.0, lngDemandMultiplier: 0.85, extraLngStock_t: 0,
  });

  // LNGスポット調達: 7日分相当の追加在庫
  const lngSpotAddition = Math.round(staticConsumption.lng.dailyConsumption_t * 7);
  const lngSpot = calcDepletionDaysOnly(scenarioId, maxDays, {
    withSpr: true, withAltSupply: true,
    oilDemandMultiplier: 1.0, lngDemandMultiplier: 1.0, extraLngStock_t: lngSpotAddition,
  });

  return {
    baseline: { oilDay: baseline.oilDepletionDay, lngDay: baseline.lngDepletionDay, powerDay: baseline.powerCollapseDay },
    sprRelease: {
      oilDaysGain: clamp(current.oilDepletionDay - baseline.oilDepletionDay),
      lngDaysGain: clamp(current.lngDepletionDay - baseline.lngDepletionDay),
      powerDaysGain: clamp(current.powerCollapseDay - baseline.powerCollapseDay),
    },
    demandCut10pct: {
      oilDaysGain: clamp(demandCut.oilDepletionDay - current.oilDepletionDay),
      lngDaysGain: clamp(demandCut.lngDepletionDay - current.lngDepletionDay),
      powerDaysGain: clamp(demandCut.powerCollapseDay - current.powerCollapseDay),
    },
    emergencyPower15pct: {
      oilDaysGain: clamp(emergencyPower.oilDepletionDay - current.oilDepletionDay),
      lngDaysGain: clamp(emergencyPower.lngDepletionDay - current.lngDepletionDay),
      powerDaysGain: clamp(emergencyPower.powerCollapseDay - current.powerCollapseDay),
    },
    lngSpot: {
      oilDaysGain: 0,
      lngDaysGain: clamp(lngSpot.lngDepletionDay - current.lngDepletionDay),
      powerDaysGain: clamp(lngSpot.powerCollapseDay - current.powerCollapseDay),
    },
  };
}

// ─── タンカー到着スケジュール ─────────────────────────

// 原油の比重（t/kL）。中東産・米国産の主要油種（API 30〜40°）はおおむね 0.83〜0.88。
// tankers.json の cargo_t はトン数なので、kL へは比重で割って換算する
const CRUDE_DENSITY_T_PER_KL = 0.86;

function buildArrivalSchedule(
  type: "VLCC" | "LNG",
  blockadeRate: number,
): Map<number, number> {
  const schedule = new Map<number, number>();

  // シミュレーションの day 0 は今日で、入港済みの貨物は初期在庫（reserves.json）に含まれている。
  // tankers.json の eta_days は meta.updatedAt 時点の値なので、calcTankerArrivals と同じく
  // 経過日数を引いた実効 ETA で数え、これから日本に着く便だけを計上する。
  // （2026-12 までは入港済を含む台帳の全船を計上しており、石油在庫が5日目に初期総備蓄の約23倍へ跳ねていた）
  const updatedAt = new Date(staticTankerData.meta.updatedAt + "T00:00:00Z");
  const elapsedDays = (Date.now() - updatedAt.getTime()) / 86_400_000;

  for (const vessel of staticTankerData.vessels) {
    if (vessel.type !== type) continue;
    if (vessel.status === "入港済") continue;
    if (vessel.arrivalProbability.combined <= 0) continue; // 日本向けでない便・引き返し便

    const effectiveEta = vessel.eta_days - elapsedDays;
    if (effectiveEta <= 0) continue; // ETA を過ぎた便は入港済（推定）扱い（calcTankerArrivals と同じ）

    const arrivalDay = Math.ceil(effectiveEta);
    const isHormuzRoute =
      vessel.departurePort === "Ras Tanura" ||
      vessel.departurePort === "Jubail" ||
      vessel.departurePort === "Kharg Island" ||
      vessel.departurePort === "Ras Laffan" ||
      vessel.departurePort === "Mina Al Ahmadi" ||
      vessel.departurePort === "Basrah";

    const arrivalProbability = isHormuzRoute ? Math.max(0, 1 - blockadeRate) : 0.95;

    // 旧式 cargo_t * 0.159 * 1000 は 1t を 159kL と扱っており約137倍の過大だった
    const cargo = type === "VLCC"
      ? vessel.cargo_t / CRUDE_DENSITY_T_PER_KL
      : vessel.cargo_t;

    const existing = schedule.get(arrivalDay) ?? 0;
    schedule.set(arrivalDay, existing + cargo * arrivalProbability);
  }

  return schedule;
}
