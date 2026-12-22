#!/usr/bin/env node
/**
 * 自動更新経路のウォッチドッグ
 *
 * 公開 API と GitHub Actions の実行結果だけを外から見て、自動で回っているはずの経路が
 * 止まっていないかを判定し、状態が変わったとき（新たに止まった・復旧した）だけ Discord に通知する。
 * GitHub Actions（watchdog.yml）から日次で実行する。
 *
 * ## なぜ必要か
 *
 * 失敗しても誰にも届かない経路が多く、止まったまま数週間〜数ヶ月気付かれなかった
 * （備蓄日数の自動更新が PAT 失効で3週間停止、タンカー routine が egress 遮断で2ヶ月空振り、
 * 月曜 cron が半年未発火）。cron の fulfilled は「例外なし」であって「更新あり」ではない。
 *
 * ## 監視しないもの
 *
 * 手で更新するデータ（市場ステータス・実イベント・タンカー個船）は対象外。止まっていることは
 * 画面が自ら「過去の記録」と表示する（src/shared/dataAge.ts）。ここで鳴らすと毎日の雑音になる。
 *
 * ## 状態の保持
 *
 * 前回の判定結果を STATE_FILE（actions/cache で引き継ぐ）に保存し、変化があった項目だけ通知する。
 * 壊れている間は毎日は鳴らさない。DISCORD_WEBHOOK_URL が未設定の間は状態を保存しない
 * （登録後の最初の実行で、その時点の異常がきちんと届くように）。
 *
 * Usage:
 *   node scripts/watchdog.mjs            # 判定→必要なら通知→状態を保存
 *   node scripts/watchdog.mjs --dry-run  # 判定結果を表示するだけ（通知も保存もしない）
 */

import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const API_BASE = "https://surviveasonejp.net";
const OPS_HEALTH_URL = "https://surviveasone-ops.tarspp.workers.dev/health";
const USER_AGENT = "Mozilla/5.0 (compatible; surviveasonejp-DataBot/1.0; +https://surviveasonejp.org)";
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

const DRY_RUN = process.argv.includes("--dry-run");
const STATE_FILE = process.env.STATE_FILE ?? ".watchdog/state.json";
const WEBHOOK = process.env.DISCORD_WEBHOOK_URL ?? "";
const REPO = process.env.GITHUB_REPOSITORY ?? "surviveasonejp/surviveasone-dashboard";
const GH_TOKEN = process.env.GITHUB_TOKEN ?? "";

async function getJson(url, headers = {}) {
  const sep = url.includes("?") ? "&" : "?";
  const res = await fetch(`${url}${sep}cb=${Date.now()}`, { headers: { "User-Agent": USER_AGENT, ...headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function ageText(ms) {
  return ms >= DAY ? `${Math.floor(ms / DAY)}日` : `${Math.floor(ms / HOUR)}時間`;
}

/** 日付・時刻が maxAgeMs 以内か */
function freshness(label, iso, maxAgeMs) {
  if (!iso) return { ok: false, detail: `${label}: 記録なし` };
  const age = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(age)) return { ok: false, detail: `${label}: 日付を解釈できない（${iso}）` };
  const ok = age <= maxAgeMs;
  return { ok, detail: `${label}: ${iso.slice(0, 16)}（${ageText(age)}前${ok ? "" : `・許容 ${ageText(maxAgeMs)}`}）` };
}

// ─── 個別チェック ───────────────────────────────────────

/** 石油備蓄日数（update-reserves.yml の日次更新）。年末年始は公表が止まるため14日まで許容 */
async function checkReserves() {
  const json = await getJson(`${API_BASE}/api/reserves`);
  return freshness("石油備蓄の基準日", json?.data?.date, 14 * DAY);
}

/** GitHub Actions の最新の完了実行が成功しているか */
async function checkWorkflow(file) {
  if (!GH_TOKEN) return { ok: true, detail: "GITHUB_TOKEN なし（確認を省略）" };
  const json = await getJson(
    `https://api.github.com/repos/${REPO}/actions/workflows/${file}/runs?branch=main&status=completed&per_page=1`,
    { Authorization: `Bearer ${GH_TOKEN}`, Accept: "application/vnd.github+json" },
  );
  const run = json?.workflow_runs?.[0];
  if (!run) return { ok: false, detail: `${file}: 完了した実行が見つからない` };
  const ok = run.conclusion === "success";
  return { ok, detail: `${file}: ${run.conclusion}（${run.created_at.slice(0, 16)}）${ok ? "" : ` ${run.html_url}`}` };
}

/**
 * Worker の cron スロット。daily-06 は毎月18〜20日に月次スロットへ上書きされ3日間更新されないため4日まで許容。
 * ビーコンが started のまま残っていれば打ち切られている。
 */
const CRON_SLOTS = {
  "daily-06": 4 * DAY,
  "daily-18": 36 * HOUR,
  "weekly-monday": 8 * DAY,
  "monthly-18": 35 * DAY,
  "monthly-19": 35 * DAY,
  "monthly-20": 35 * DAY,
};

async function checkCronSlots() {
  const json = await getJson(`${API_BASE}/api/cron-status`);
  const bySlot = new Map((json?.data ?? []).map((s) => [s.slot, s.beacon]));
  const results = {};
  for (const [slot, maxAge] of Object.entries(CRON_SLOTS)) {
    const beacon = bySlot.get(slot);
    if (!beacon) {
      results[`cron-${slot}`] = { ok: false, detail: `cron ${slot}: ビーコンなし（未発火）` };
      continue;
    }
    if (beacon.phase !== "finished") {
      results[`cron-${slot}`] = { ok: false, detail: `cron ${slot}: ${beacon.phase} のまま（${beacon.startedAt?.slice(0, 16)}開始・打ち切りの疑い）` };
      continue;
    }
    const fresh = freshness(`cron ${slot}`, beacon.finishedAt, maxAge);
    const rejected = (beacon.results ?? []).filter((r) => r.status !== "fulfilled").map((r) => r.name);
    results[`cron-${slot}`] = rejected.length > 0
      ? { ok: false, detail: `${fresh.detail}・失敗タスク: ${rejected.join(", ")}` }
      : fresh;
  }
  return results;
}

/** AIS: 直近の取得でフレームを受信し、未解釈が無いこと（frames=0 はキー・購読の問題、unparsed>0 は形式変更） */
async function checkAis() {
  const json = await getJson(`${API_BASE}/api/ais`);
  const last = json?.lastFetch;
  const fresh = freshness("AIS 最終取得", last?.fetchedAt, 36 * HOUR);
  if (!fresh.ok) return fresh;
  if (!(last.frames > 0)) return { ok: false, detail: `${fresh.detail}・フレーム0（キー・購読の問題）` };
  if (last.unparsed > 0) return { ok: false, detail: `${fresh.detail}・未解釈 ${last.unparsed}件（形式変更の疑い）` };
  return { ok: true, detail: `${fresh.detail}・frames ${last.frames}・received ${last.received}` };
}

/**
 * シミュレーションの不変条件: 石油在庫が初期在庫の5倍を超えない。
 * 2026-12 まで到着計上の誤りで約50倍（初期総備蓄の約23倍）に跳ねていた（PR#88）。
 */
async function checkSimulation() {
  const bad = [];
  for (const scenario of ["optimistic", "realistic", "pessimistic"]) {
    const json = await getJson(`${API_BASE}/api/simulation?scenario=${scenario}`);
    const timeline = json?.data?.timeline ?? [];
    const day0 = timeline[0]?.oilStock_kL;
    if (!day0) {
      bad.push(`${scenario}: timeline なし`);
      continue;
    }
    const ratio = Math.max(...timeline.map((t) => t.oilStock_kL)) / day0;
    if (ratio > 5) bad.push(`${scenario}: 石油在庫が初期の${ratio.toFixed(1)}倍`);
  }
  return bad.length > 0
    ? { ok: false, detail: `シミュレーション異常: ${bad.join(" / ")}` }
    : { ok: true, detail: "シミュレーション: 石油在庫は初期の5倍以内" };
}

/** ops Worker の日次 cron（/health の lastCheck は毎日 09:00 UTC に更新される） */
async function checkOps() {
  const json = await getJson(OPS_HEALTH_URL);
  return freshness("ops 日次 cron", json?.lastCheck, 36 * HOUR);
}

/** タンカー日次 routine（クラウド）。実変化がある日だけコミットするため14日まで許容 */
async function checkTankerRoutine() {
  const json = await getJson(`${API_BASE}/api/tankers`);
  return freshness("タンカー ETA 基準日", json?.meta?.updatedAt, 14 * DAY);
}

// ─── 実行 ──────────────────────────────────────────────

async function runChecks() {
  const checks = {};
  const run = async (id, fn) => {
    try {
      checks[id] = await fn();
    } catch (err) {
      checks[id] = { ok: false, detail: `${id}: 取得失敗（${err instanceof Error ? err.message : String(err)}）` };
    }
  };
  await run("reserves", checkReserves);
  await run("workflow-update-reserves", () => checkWorkflow("update-reserves.yml"));
  await run("workflow-deploy", () => checkWorkflow("deploy.yml"));
  try {
    Object.assign(checks, await checkCronSlots());
  } catch (err) {
    checks["cron"] = { ok: false, detail: `cron-status: 取得失敗（${err instanceof Error ? err.message : String(err)}）` };
  }
  await run("ais", checkAis);
  await run("simulation", checkSimulation);
  await run("ops", checkOps);
  await run("tanker-routine", checkTankerRoutine);
  return checks;
}

function loadState() {
  if (!existsSync(STATE_FILE)) return { checks: {} };
  try {
    return JSON.parse(readFileSync(STATE_FILE, "utf8"));
  } catch {
    return { checks: {} };
  }
}

function writeSummary(checks, newlyFailing, recovered) {
  const file = process.env.GITHUB_STEP_SUMMARY;
  const lines = [
    "## Watchdog",
    "",
    `新たに止まった: ${newlyFailing.length}件 / 復旧: ${recovered.length}件`,
    "",
    "| 項目 | 状態 | 詳細 |",
    "|---|---|---|",
    ...Object.entries(checks).map(([id, c]) => `| ${id} | ${c.ok ? "✅" : "🚨"} | ${c.detail.replaceAll("|", "\\|")} |`),
  ];
  if (file) appendFileSync(file, lines.join("\n") + "\n");
  console.log(lines.join("\n"));
}

async function notify(newlyFailing, recovered, checks) {
  const failingNow = Object.values(checks).filter((c) => !c.ok).length;
  const embeds = [];
  if (newlyFailing.length > 0) {
    embeds.push({
      title: `🚨 自動更新の停止を検知 — ${newlyFailing.length}件`,
      description: newlyFailing.map((id) => `• ${checks[id].detail}`).join("\n").slice(0, 3800),
      color: 0xdc2626,
    });
  }
  if (recovered.length > 0) {
    embeds.push({
      title: `✅ 復旧 — ${recovered.length}件`,
      description: recovered.map((id) => `• ${checks[id].detail}`).join("\n").slice(0, 1500),
      color: 0x16a34a,
    });
  }
  embeds[embeds.length - 1].footer = {
    text: `surviveasonejp watchdog | 停止中 ${failingNow}件 | 状態が変わったときだけ通知します`,
  };
  const res = await fetch(WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds }),
  });
  if (!res.ok) throw new Error(`Discord webhook failed: ${res.status} ${await res.text()}`);
}

async function main() {
  const checks = await runChecks();
  const prev = loadState().checks ?? {};
  // 前回の記録が無い項目は「正常だった」とみなす（初回は現在の異常を1回だけ通知する）
  const newlyFailing = Object.keys(checks).filter((id) => !checks[id].ok && prev[id]?.ok !== false);
  const recovered = Object.keys(checks).filter((id) => checks[id].ok && prev[id]?.ok === false);
  writeSummary(checks, newlyFailing, recovered);

  if (DRY_RUN) return;
  if (!WEBHOOK) {
    console.log("DISCORD_WEBHOOK_URL が未設定のため通知せず、状態も保存しない");
    return;
  }
  if (newlyFailing.length > 0 || recovered.length > 0) {
    await notify(newlyFailing, recovered, checks);
  }
  mkdirSync(dirname(STATE_FILE), { recursive: true });
  writeFileSync(STATE_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), checks }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
