/**
 * データ鮮度インジケータ
 *
 * 各データソースの最終更新日と経過日数を表示。
 * 鮮度の基準はデータ源の更新頻度ごとに持つ（日次の備蓄に30日基準を当てると、
 * 自動更新が3週間止まっても「最新」と出ていた）。
 */

import { type FC } from "react";
import staticReserves from "../../worker/data/reserves.json";
import staticConsumption from "../../worker/data/consumption.json";

interface FreshnessEntry {
  label: string;
  baselineDate: string;
  updatedAt: string;
  /** この日数以内なら「最新」 */
  freshDays: number;
  /** この日数以内なら「要更新」、超えたら「古い」 */
  staleDays: number;
}

function getDaysSince(dateStr: string): number {
  const d = new Date(dateStr);
  const now = new Date();
  return Math.floor((now.getTime() - d.getTime()) / 86400000);
}

function getFreshnessColor(days: number, entry: FreshnessEntry): string {
  if (days <= entry.freshDays) return "#22c55e";
  if (days <= entry.staleDays) return "#f59e0b";
  return "#ef4444";
}

function getFreshnessLabel(days: number, entry: FreshnessEntry): string {
  if (days <= entry.freshDays) return "最新";
  if (days <= entry.staleDays) return "要更新";
  return "古い";
}

const ENTRIES: FreshnessEntry[] = [
  {
    label: "石油備蓄",
    baselineDate: staticReserves.meta.baselineDate,
    updatedAt: staticReserves.meta.updatedAt,
    // 資源エネルギー庁の速報は平日ごとに公表され、基準日から公表まで数日遅れる
    freshDays: 7,
    staleDays: 14,
  },
  {
    label: "消費量",
    baselineDate: staticConsumption.meta.updatedAt,
    updatedAt: staticConsumption.meta.updatedAt,
    freshDays: 30,
    staleDays: 60,
  },
];

export const DataFreshness: FC = () => {
  return (
    <div className="flex flex-wrap gap-2 text-xs font-mono">
      {ENTRIES.map((entry) => {
        const days = getDaysSince(entry.baselineDate);
        const color = getFreshnessColor(days, entry);
        const label = getFreshnessLabel(days, entry);
        return (
          <div
            key={entry.label}
            className="flex items-center gap-1.5 px-2 py-1 rounded border"
            style={{ borderColor: `${color}40`, color }}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-neutral-400">{entry.label}</span>
            <span>{entry.baselineDate}</span>
            <span className="text-neutral-600">({days}日前・{label})</span>
          </div>
        );
      })}
    </div>
  );
};
