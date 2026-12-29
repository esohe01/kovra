export type TransactionStatus = "posted" | "pending" | "failed";
export type TransactionDirection = "in" | "out";

export type MockTransaction = {
  id: string;
  title: string;
  category: string;
  direction: TransactionDirection;
  amountMinor: number;
  status: TransactionStatus;
  occurredAt: string;
};

export const mockTransactions: MockTransaction[] = [
  { id: "txn_01", title: "Monthly salary", category: "Income", direction: "in", amountMinor: 485000, status: "posted", occurredAt: "2026-12-27T14:15:00.000Z" },
  { id: "txn_02", title: "Transfer from Alex", category: "Transfers", direction: "in", amountMinor: 12500, status: "posted", occurredAt: "2026-12-26T09:10:00.000Z" },
  { id: "txn_03", title: "Northstar subscriptions", category: "Subscriptions", direction: "out", amountMinor: 1899, status: "posted", occurredAt: "2026-12-25T19:40:00.000Z" },
  { id: "txn_04", title: "Card payment · Market Street", category: "Shopping", direction: "out", amountMinor: 7465, status: "posted", occurredAt: "2026-12-24T16:22:00.000Z" },
  { id: "txn_05", title: "Electric bill", category: "Bills", direction: "out", amountMinor: 11240, status: "posted", occurredAt: "2026-12-23T11:30:00.000Z" },
  { id: "txn_06", title: "Cash-out", category: "Cash-out", direction: "out", amountMinor: 8000, status: "posted", occurredAt: "2026-12-22T12:05:00.000Z" },
  { id: "txn_07", title: "Monthly account fee", category: "Fees", direction: "out", amountMinor: 500, status: "posted", occurredAt: "2026-12-21T08:00:00.000Z" },
  { id: "txn_08", title: "Transfer to savings", category: "Transfers", direction: "out", amountMinor: 25000, status: "posted", occurredAt: "2026-12-19T15:45:00.000Z" },
  { id: "txn_09", title: "Streaming subscription", category: "Subscriptions", direction: "out", amountMinor: 1299, status: "posted", occurredAt: "2026-12-17T20:30:00.000Z" },
  { id: "txn_10", title: "Card payment · Corner Cafe", category: "Food", direction: "out", amountMinor: 2450, status: "posted", occurredAt: "2026-12-15T13:25:00.000Z" },
  { id: "txn_11", title: "Internet bill", category: "Bills", direction: "out", amountMinor: 6800, status: "posted", occurredAt: "2026-12-10T10:00:00.000Z" },
  { id: "txn_12", title: "Transfer from Jordan", category: "Transfers", direction: "in", amountMinor: 55000, status: "posted", occurredAt: "2026-11-30T18:35:00.000Z" },
  { id: "txn_13", title: "Card payment · City Books", category: "Shopping", direction: "out", amountMinor: 3420, status: "posted", occurredAt: "2026-11-22T14:12:00.000Z" },
  { id: "txn_14", title: "Cash-out", category: "Cash-out", direction: "out", amountMinor: 6000, status: "posted", occurredAt: "2026-11-08T09:48:00.000Z" },
  { id: "txn_15", title: "Payment retry", category: "Bills", direction: "out", amountMinor: 8750, status: "failed", occurredAt: "2026-12-27T08:55:00.000Z" },
];

export type TransactionRange = "7d" | "30d" | "90d";
export function filterTransactionsByRange(
  transactions: MockTransaction[],
  range: TransactionRange,
  now: Date,
): MockTransaction[] {
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const start = now.getTime() - days * 24 * 60 * 60 * 1000;
  return transactions.filter((transaction) => {
    const time = new Date(transaction.occurredAt).getTime();
    return Number.isFinite(time) && time >= start && time <= now.getTime();
  });
}

export function getMoneyFlowTotals(transactions: MockTransaction[]) {
  return transactions.reduce(
    (totals, transaction) => {
      if (transaction.status === "failed") return totals;
      if (transaction.direction === "in") totals.inMinor += transaction.amountMinor;
      else totals.outMinor += transaction.amountMinor;
      return totals;
    },
    { inMinor: 0, outMinor: 0 },
  );
}
