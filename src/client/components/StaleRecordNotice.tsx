import { type FC } from "react";

interface StaleRecordNoticeProps {
  /** 何のデータか（例: 「この市場ステータス」） */
  subject: string;
  /** 基準日（YYYY-MM-DD） */
  asOf: string;
  /** 基準日からの経過日数 */
  ageDays: number;
  /** 現況を確かめる方法の案内 */
  guidance: string;
}

/** 更新が止まったデータを「過去の記録」と明示する注記 */
export const StaleRecordNotice: FC<StaleRecordNoticeProps> = ({ subject, asOf, ageDays, guidance }) => (
  <div role="note" className="text-[11px] leading-relaxed text-text-muted bg-bg border border-border rounded px-2.5 py-1.5">
    <span className="font-bold text-text">
      {subject}は {asOf} 時点の記録です（{ageDays}日前から更新されていません）。
    </span>
    現在の状況を表すものではありません。{guidance}
  </div>
);
