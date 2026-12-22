/**
 * データの経過日数と「過去の記録」判定
 *
 * 人手で更新するデータ（市場ステータス・タンカー個船・実イベント）は、更新が止まっても
 * 画面上は現況に見えてしまう。基準日からの経過日数で自動的に「過去の記録」扱いへ切り替え、
 * 止まったデータを止まったと表示するための共通定義。client と worker の両方から使う。
 */

/** 市場ステータス（STATUS_BY_SCENARIO）の基準日。client と worker で共有する唯一の定義 */
export const RESOURCE_STATUS_UPDATED_AT = "2026-04-18";

/** 人手で更新するデータを「過去の記録」とみなす経過日数 */
export const MANUAL_DATA_STALE_DAYS = 30;

/** YYYY-MM-DD または ISO 8601 文字列からの経過日数（切り捨て）。日付が不正なら null */
export function daysSince(dateStr: string, now: Date = new Date()): number | null {
  const t = new Date(dateStr).getTime();
  if (Number.isNaN(t)) return null;
  return Math.max(0, Math.floor((now.getTime() - t) / 86_400_000));
}

/** 経過日数が MANUAL_DATA_STALE_DAYS を超えていれば true（日付が不正・空なら false） */
export function isStaleRecord(dateStr: string, now: Date = new Date()): boolean {
  const days = daysSince(dateStr, now);
  return days !== null && days > MANUAL_DATA_STALE_DAYS;
}
