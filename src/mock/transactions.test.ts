import { describe, expect, it } from "vitest";
import { filterTransactionsByRange, getMoneyFlowTotals, type MockTransaction } from "./transactions";

const now = new Date("2026-12-28T12:00:00.000Z");
const rows: MockTransaction[] = [
  { id: "in", title: "Salary", category: "Income", direction: "in", amountMinor: 250000, status: "posted", occurredAt: "2026-12-26T12:00:00.000Z" },
  { id: "out", title: "Bill", category: "Bills", direction: "out", amountMinor: 9000, status: "posted", occurredAt: "2026-12-25T12:00:00.000Z" },
  { id: "failed", title: "Failed bill", category: "Bills", direction: "out", amountMinor: 99999, status: "failed", occurredAt: "2026-12-27T12:00:00.000Z" },
  { id: "older", title: "Old purchase", category: "Shopping", direction: "out", amountMinor: 5000, status: "posted", occurredAt: "2026-11-01T12:00:00.000Z" },
];

describe("dashboard transaction calculations", () => {
  it("counts income and successful outgoing transactions, excluding failures", () => {
    expect(getMoneyFlowTotals(rows)).toEqual({ inMinor: 250000, outMinor: 14000 });
  });

  it("filters transactions by 7, 30 and 90 day ranges", () => {
    expect(filterTransactionsByRange(rows, "7d", now).map((item) => item.id).sort()).toEqual(["failed", "in", "out"]);
    expect(filterTransactionsByRange(rows, "30d", now).map((item) => item.id).sort()).toEqual(["failed", "in", "out"]);
    expect(filterTransactionsByRange(rows, "90d", now).map((item) => item.id).sort()).toEqual(["failed", "in", "older", "out"]);
  });
});
