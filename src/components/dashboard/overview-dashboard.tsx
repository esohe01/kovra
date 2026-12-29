"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/money";
import { filterTransactionsByRange, getMoneyFlowTotals, type MockTransaction, type TransactionRange } from "@/mock/transactions";
import type { MockAccount } from "@/mock/accounts";
import type { MockCard } from "@/mock/cards";
import type { MockSavingsGoal } from "@/mock/savings-goals";

type OverviewData = { account: MockAccount; transactions: MockTransaction[]; cards: MockCard[]; goals: MockSavingsGoal[] };
const RANGE_OPTIONS: { value: TransactionRange; label: string }[] = [
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "90d", label: "90D" },
];

async function readData(): Promise<OverviewData> {
  const [accountResponse, balanceResponse, transactionsResponse, cardsResponse, goalsResponse] = await Promise.all([
    fetch("/api/account", { cache: "no-store" }),
    fetch("/api/balance", { cache: "no-store" }),
    fetch("/api/transactions", { cache: "no-store" }),
    fetch("/api/cards", { cache: "no-store" }),
    fetch("/api/savings-goals", { cache: "no-store" }),
  ]);
  if (![accountResponse, balanceResponse, transactionsResponse, cardsResponse, goalsResponse].every((response) => response.ok)) {
    throw new Error("We couldn’t load your sample account.");
  }
  const [account, balance, transactions, cards, goals] = await Promise.all([
    accountResponse.json(), balanceResponse.json(), transactionsResponse.json(), cardsResponse.json(), goalsResponse.json(),
  ]);
  const accountData = account.data as MockAccount;
  const balanceData = balance.data as { accountId: string; availableMinor: number };
  return {
    account: { ...accountData, availableBalanceMinor: balanceData.availableMinor },
    transactions: transactions.data as MockTransaction[],
    cards: cards.data as MockCard[],
    goals: goals.data as MockSavingsGoal[],
  };
}

function shownMoney(amount: number, visible: boolean, currency = "USD") {
  return visible ? formatMoney(amount, currency) : "••••••";
}

function FlowChart({ transactions, range, visible, nowMs, onRangeChange }: { transactions: MockTransaction[]; range: TransactionRange; visible: boolean; nowMs: number; onRangeChange: (range: TransactionRange) => void }) {
  const totals = getMoneyFlowTotals(transactions);
  const successful = transactions.filter((transaction) => transaction.status !== "failed");
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const buckets = Array.from({ length: 7 }, (_, index) => ({ inMinor: 0, outMinor: 0, label: `${index + 1}` }));
  for (const transaction of successful) {
    const ageDays = Math.floor((nowMs - new Date(transaction.occurredAt).getTime()) / 86_400_000);
    const bucket = Math.min(6, Math.max(0, 6 - Math.floor((ageDays / days) * 7)));
    if (transaction.direction === "in") buckets[bucket].inMinor += transaction.amountMinor;
    else buckets[bucket].outMinor += transaction.amountMinor;
  }
  const max = Math.max(1, ...buckets.flatMap((item) => [item.inMinor, item.outMinor]));
  const pathFor = (key: "inMinor" | "outMinor") => buckets.map((item, index) => {
    const x = 16 + index * 48;
    const y = 130 - (item[key] / max) * 100;
    return `${index ? "L" : "M"}${x} ${y}`;
  }).join(" ");

  return (
    <section className="dash-card dash-flow" aria-labelledby="flow-title">
      <div className="dash-section-heading">
        <div><p className="dash-eyebrow">Cash flow</p><h2 id="flow-title">Money in &amp; out</h2></div>
        <div className="dash-range" role="group" aria-label="Chart date range">
          {RANGE_OPTIONS.map((option) => <button key={option.value} type="button" aria-pressed={range === option.value} onClick={() => onRangeChange(option.value)}>{option.label}</button>)}
        </div>
      </div>
      <div className="dash-flow-totals">
        <p><span><i className="dash-dot dash-dot-in" />Money in</span><strong className="money">{shownMoney(totals.inMinor, visible)}</strong></p>
        <p><span><i className="dash-dot dash-dot-out" />Money out</span><strong className="money">{shownMoney(totals.outMinor, visible)}</strong></p>
      </div>
      <svg className="dash-chart" viewBox="0 0 304 148" role="img" aria-labelledby="chart-title chart-description">
        <title id="chart-title">Money in and money out over the selected period</title>
        <desc id="chart-description">A comparison of incoming and outgoing sample account transactions. Values are also listed in the summary above.</desc>
        {[30, 65, 100, 135].map((y) => <line key={y} x1="12" x2="292" y1={y} y2={y} className="dash-chart-grid" />)}
        {visible && <path d={pathFor("inMinor")} className="dash-chart-line dash-chart-line-in" />}
        {visible && <path d={pathFor("outMinor")} className="dash-chart-line dash-chart-line-out" />}
      </svg>
      <div className="dash-chart-labels" aria-hidden="true"><span>Earlier</span><span>Recent</span></div>
      <p className="dash-sr-only">Text summary: money in {shownMoney(totals.inMinor, visible)}; money out {shownMoney(totals.outMinor, visible)}. Failed transactions are excluded.</p>
    </section>
  );
}

function getCategoryTotals(transactions: MockTransaction[]) {
  const totals = new Map<string, number>();
  for (const item of transactions) {
    if (item.direction === "out" && item.status !== "failed") totals.set(item.category, (totals.get(item.category) ?? 0) + item.amountMinor);
  }
  return [...totals].sort((a, b) => b[1] - a[1]).slice(0, 4);
}

export function OverviewDashboard({ today, nowMs }: { today: string; nowMs: number }) {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [range, setRange] = useState<TransactionRange>("30d");
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [animatedBalance, setAnimatedBalance] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [sheetTitle, setSheetTitle] = useState("Coming soon");
  const [copied, setCopied] = useState(false);
  const [tipVisible, setTipVisible] = useState(true);

  async function load() {
    setLoading(true); setError(null);
    try { setData(await readData()); } catch { setError("Your sample data didn’t load. Check your connection and try again."); }
    finally { setLoading(false); }
  }
  useEffect(() => {
    const timer = window.setTimeout(() => { void load(); }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!data) return;
    const target = data.account.availableBalanceMinor;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const frame = window.requestAnimationFrame(() => setAnimatedBalance(target));
      return () => window.cancelAnimationFrame(frame);
    }
    let frame = 0;
    let start: number | undefined;
    const tick = (time: number) => {
      start ??= time;
      const progress = Math.min(1, (time - start) / 600);
      setAnimatedBalance(Math.round(target * progress));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [data]);

  const filtered = useMemo(() => data ? filterTransactionsByRange(data.transactions, range, new Date()) : [], [data, range]);
  const displayedTransactions = useMemo(() => data?.transactions.filter((item) => item.status !== "failed").slice(0, 5) ?? [], [data]);
  const categoryTotals = useMemo(() => getCategoryTotals(filtered), [filtered]);

  async function copyAccountNumber() {
    if (!data) return;
    try { await navigator.clipboard.writeText(data.account.accountNumber.replaceAll(" ", "")); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  }
  function openSheet(title: string) { setSheetTitle(title); setSheet(true); }

  if (loading) return <div className="dash-loading" aria-label="Loading sample account"><div className="dash-skeleton dash-skeleton-heading" /><div className="dash-skeleton dash-skeleton-balance" /><div className="dash-skeleton dash-skeleton-grid" /><div className="dash-skeleton dash-skeleton-grid" /></div>;
  if (error) return <section className="dash-error" role="alert"><h1>Something went wrong</h1><p>{error}</p><Button onClick={() => void load()}>Try again</Button></section>;
  if (!data || data.transactions.length === 0) return <section className="dash-empty"><h1>Welcome, Demo User</h1><p>Your sample account is ready. Transactions will appear here when available.</p></section>;

  return (
    <div className="dash-overview">
      <header className="dash-welcome"><div><p className="dash-eyebrow">Your overview · Sample data</p><h1>Good afternoon, Demo User</h1></div><p className="dash-today">{today}</p></header>
      <section className="dash-balance-card" aria-labelledby="balance-title">
        <div className="dash-balance-top"><div><p id="balance-title">Total balance</p><p className="dash-account-caption">Everyday account · {data.account.currency}</p></div><button className="dash-eye-button" type="button" aria-label={balanceVisible ? "Hide balance" : "Show balance"} aria-pressed={!balanceVisible} onClick={() => setBalanceVisible((visible) => !visible)}>{balanceVisible ? "Hide" : "Show"}</button></div>
        <p className="dash-balance-amount money" aria-live="polite">{shownMoney(animatedBalance, balanceVisible, data.account.currency)}</p>
        <div className="dash-balance-bottom"><span>Account · {data.account.accountNumber}</span><button type="button" onClick={() => void copyAccountNumber()}>{copied ? "Copied" : "Copy number"}</button><span className="dash-updated">Updated {new Date(data.account.updatedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })} UTC</span></div>
      </section>

      <section className="dash-quick-actions" aria-label="Quick actions">
        {["Send", "Receive", "Pay bills", "Add money", "Save", "More"].map((action) => <button key={action} type="button" onClick={() => openSheet(action)}><span aria-hidden="true">{action === "Send" ? "↗" : action === "Receive" ? "↙" : action === "Pay bills" ? "▤" : action === "Add money" ? "+" : action === "Save" ? "◇" : "···"}</span>{action}</button>)}
      </section>

      <div className="dash-main-grid">
        <FlowChart transactions={filtered} range={range} visible={balanceVisible} nowMs={nowMs} onRangeChange={setRange} />
        <section className="dash-card dash-spending" aria-labelledby="spending-title"><div className="dash-section-heading"><div><p className="dash-eyebrow">Where it goes</p><h2 id="spending-title">Spending by category</h2></div></div>
          {categoryTotals.length ? <ul className="dash-category-list">{categoryTotals.map(([category, amount], index) => <li key={category}><span className={`dash-category-mark dash-category-${index}`} aria-hidden="true" /><span>{category}</span><strong className="money">{shownMoney(amount, balanceVisible)}</strong></li>)}</ul> : <p className="dash-muted">No spending in this period.</p>}
        </section>
      </div>

      <div className="dash-lower-grid">
        <section className="dash-card dash-transactions" aria-labelledby="transactions-title"><div className="dash-section-heading"><div><p className="dash-eyebrow">Latest activity</p><h2 id="transactions-title">Recent transactions</h2></div><Link href="/transactions" className="dash-text-link">View all</Link></div>
          <ul className="dash-transaction-list">{displayedTransactions.map((transaction, index) => <li key={transaction.id} style={{ "--row-index": index } as CSSProperties}><span className="dash-transaction-icon" aria-hidden="true">{transaction.direction === "in" ? "↓" : "↗"}</span><span className="dash-transaction-title"><strong>{transaction.title}</strong><small>{transaction.category} · {new Date(transaction.occurredAt).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}</small></span><span className={`dash-transaction-amount money ${transaction.direction === "in" ? "is-in" : ""}`}>{transaction.direction === "in" ? "+" : "−"}{shownMoney(transaction.amountMinor, balanceVisible)}</span></li>)}</ul>
        </section>

        <section className="dash-card dash-side-stack" aria-labelledby="cards-title"><div className="dash-section-heading"><div><p className="dash-eyebrow">Ready when you are</p><h2 id="cards-title">Your cards</h2></div><Link href="/cards" className="dash-text-link">See cards</Link></div>
          <div className="dash-card-strip">{data.cards.map((card) => <article key={card.id} className="dash-mini-card"><div><span className="dash-mini-card-brand">{card.label}</span><Badge variant={card.status === "active" ? "success" : "warning"}>{card.status === "active" ? "Active" : "Frozen"}</Badge></div><p>•••• {card.lastFour}</p><small>{card.currency} · Sample card</small></article>)}</div>
          <div className="dash-goals-heading"><div><p className="dash-eyebrow">Building good habits</p><h2>Savings goals</h2></div><button type="button" className="dash-text-link" onClick={() => openSheet("Savings goals")}>Add goal</button></div>
          <ul className="dash-goal-list">{data.goals.map((goal) => <li key={goal.id}><div className="dash-goal-label"><strong>{goal.name}</strong><span className="money">{shownMoney(goal.savedMinor, balanceVisible, goal.currency)} / {shownMoney(goal.targetMinor, balanceVisible, goal.currency)}</span></div><progress max={goal.targetMinor} value={goal.savedMinor} aria-label={`${goal.name} progress`} /><small>{Math.round((goal.savedMinor / goal.targetMinor) * 100)}% of goal</small></li>)}</ul>
        </section>
      </div>

      {tipVisible && <aside className="dash-security-tip"><span className="dash-tip-icon" aria-hidden="true">i</span><div><strong>Keep your account secure</strong><p>We’ll never ask you to share your passcode or one-time code.</p></div><button type="button" aria-label="Dismiss security tip" onClick={() => setTipVisible(false)}>×</button></aside>}
      <Modal open={sheet} onClose={() => setSheet(false)} title={sheetTitle} sheet><div className="dash-coming-sheet"><p>This demo action is a preview. No money moves and no payment is sent.</p><Button variant="secondary" onClick={() => setSheet(false)}>Got it</Button></div></Modal>
    </div>
  );
}
