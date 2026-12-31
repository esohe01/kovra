import { beforeEach, describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { readFile } from "node:fs/promises";
import * as schema from "../db/schema";
import { createAccount, getBalance, postTransfer } from "./service";

const migration = await readFile(new URL("../../../drizzle/0000_initial.sql", import.meta.url), "utf8");
const client = new PGlite();
const db = drizzle(client, { schema });

beforeEach(async () => {
  await client.exec("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  await client.exec(migration);
}, 60_000);

async function fundedPair(amount = 1000n) {
  const a = await createAccount(db, { id: "from-account", currency: "USD" });
  const b = await createAccount(db, { id: "to-account", currency: "USD" });
  const bank = await createAccount(db, { id: "funding-account", currency: "USD", kind: "system" });
  const fundingId = `fund-${crypto.randomUUID()}`;
  await db.insert(schema.transfers).values({ id: fundingId, fromAccountId: bank.id, toAccountId: a.id, amountMinor: amount, currency: "USD", idempotencyKey: fundingId, status: "test_funds" });
  await db.insert(schema.ledgerEntries).values([
    { id: crypto.randomUUID(), transferId: fundingId, accountId: bank.id, currency: "USD", amountMinor: -amount, entryType: "test_funding", description: "Test funding source" },
    { id: crypto.randomUUID(), transferId: fundingId, accountId: a.id, currency: "USD", amountMinor: amount, entryType: "test_funding", description: "Seed test funds" },
  ]);
  return { a, b, bank };
}

describe("PGlite double-entry ledger", () => {
  it("keeps all ledger entries balanced per currency", async () => {
    const { a, b, bank } = await fundedPair();
    await postTransfer(db, a.id, b.id, 300n, "balanced-transfer");
    const result = await client.query<{ currency: string; total: string }>("select currency, sum(amount_minor)::text as total from ledger_entries group by currency");
    expect(result.rows.every((row) => BigInt(row.total) === 0n)).toBe(true);
  });

  it("makes repeated idempotency keys move funds once", async () => {
    const { a, b } = await fundedPair();
    await postTransfer(db, a.id, b.id, 250n, "same-key");
    const retry = await postTransfer(db, a.id, b.id, 250n, "same-key");
    expect(await getBalance(db, a.id)).toBe(750n);
    expect(await getBalance(db, b.id)).toBe(250n);
    expect((await db.select().from(schema.transfers)).filter((row) => row.idempotencyKey === "same-key")).toHaveLength(1);
    expect(retry.idempotencyKey).toBe("same-key");
  });

  it("rolls back both entries if posting fails before the credit", async () => {
    const { a, b } = await fundedPair();
    await expect(postTransfer(db, a.id, b.id, 250n, "rollback-key", { beforeCredit: () => { throw new Error("injected failure"); } })).rejects.toThrow("injected failure");
    expect(await getBalance(db, a.id)).toBe(1000n);
    expect(await getBalance(db, b.id)).toBe(0n);
    expect(await db.select().from(schema.transfers)).toHaveLength(1);
  });

  it("rejects insufficient funds", async () => {
    const { a, b } = await fundedPair(100n);
    await expect(postTransfer(db, a.id, b.id, 101n, "too-much")).rejects.toThrow("Insufficient funds");
    expect(await getBalance(db, a.id)).toBe(100n);
  });

  it("serializes concurrent transfers so an account cannot overdraw", async () => {
    const { a, b } = await fundedPair(100n);
    const results = await Promise.allSettled([
      postTransfer(db, a.id, b.id, 80n, "concurrent-1"),
      postTransfer(db, a.id, b.id, 80n, "concurrent-2"),
    ]);
    expect(results.filter((result) => result.status === "fulfilled")).toHaveLength(1);
    expect(await getBalance(db, a.id)).toBe(20n);
    expect(await getBalance(db, a.id)).toBeGreaterThanOrEqual(0n);
  });
});
