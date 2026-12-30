import { type FC } from "react";
import { Link } from "react-router-dom";

const LINK_CLASS = "text-accent underline underline-offset-2";

/** サイトの公開終了告知。全ページの最上部に常時表示する（閉じるボタンは設けない） */
export const ShutdownNotice: FC = () => (
  <aside
    aria-label="公開終了のお知らせ"
    className="max-w-7xl mx-auto px-4 pt-4"
  >
    <div className="bg-panel border border-border rounded px-4 py-3 text-xs leading-relaxed text-text-muted">
      <p className="font-bold text-sm text-text">このサイトは2027年3月20日に公開を終了します</p>
      <p className="mt-1">
        タンカー・実イベントなど手作業のデータは、2027年1月31日で更新を止めます。備えや供給の最新情報は、
        <a href="https://www.bousai.go.jp/" target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>内閣府 防災情報</a>
        と
        <a href="https://www.enecho.meti.go.jp/" target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>資源エネルギー庁</a>
        で確認してください。
      </p>
      <p className="mt-1">
        意思決定ログを残したい場合は、
        <Link to="/journal" className={LINK_CLASS}>Journal</Link>
        から書き出せます。計算モデルとデータは、終了後も
        <a href="https://github.com/surviveasonejp/surviveasone-dashboard" target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>GitHub</a>
        に残ります。
      </p>
    </div>
  </aside>
);
