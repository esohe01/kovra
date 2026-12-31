import { and, eq, gte, sql } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { accounts, ledgerEntries, transfers } from "../db/schema";
import type * as schema from "../db/schema";

type DrizzlePostgres = PgDatabase<PgQueryResultHKT, typeof schema>;
type Db = DrizzlePostgres;
const newId = () => crypto.randomUUID();
const asMinor = (value: bigint | number | string) => BigInt(value);

export async function createAccount(db: Db, input: { id?: string; userId?: string | null; currency: string; kind?: "customer" | "system" }) {
  if (!/^[A-Z]{3}$/.test(input.currency)) throw new Error("Currency must be a three-letter uppercase code.");
  const [account] = await db.insert(accounts).values({ id: input.id ?? newId(), userId: input.userId ?? null, currency: input.currency, kind: input.kind ?? "customer" }).returning();
  return account;
}

export async function getBalance(db: Db, accountId: string): Promise<bigint> {
  const [row] = await db.select({ balance: sql<string>`coalesce(sum(${ledgerEntries.amountMinor}), 0)::text` }).from(ledgerEntries).where(eq(ledgerEntries.accountId, accountId));
  if (!row) throw new Error("Account not found.");
  return BigInt(row.balance);
}

export async function postTransfer(db: DrizzlePostgres, fromAccountId: string, toAccountId: string, amountMinor: bigint | number, idempotencyKey: string, options: { description?: string; beforeCredit?: () => void } = {}) {
  const amount = typeof amountMinor === "number" ? BigInt(Number.isSafeInteger(amountMinor) ? amountMinor : (() => { throw new RangeError("Amount must be a safe integer."); })()) : amountMinor;
  if (amount <= 0n) throw new Error("Transfer amount must be positive.");
  if (fromAccountId === toAccountId) throw new Error("Transfer accounts must be different.");
  if (!idempotencyKey.trim()) throw new Error("Idempotency key is required.");

  return db.transaction(async (tx) => {
    const existing = await tx.select().from(transfers).where(eq(transfers.idempotencyKey, idempotencyKey)).limit(1);
    if (existing[0]) return existing[0];
    const ids = [fromAccountId, toAccountId].sort();
    const locked = await tx.select().from(accounts).where(sql`${accounts.id} in (${ids[0]}, ${ids[1]})`).orderBy(accounts.id).for("update");
    const from = locked.find((account) => account.id === fromAccountId);
    const to = locked.find((account) => account.id === toAccountId);
    if (!from || !to) throw new Error("Account not found.");
    if (from.currency !== to.currency) throw new Error("Account currencies must match.");
    const balance = await getBalance(tx, fromAccountId);
    if (balance < amount) throw new Error("Insufficient funds.");

    const transferId = newId();
    const [transfer] = await tx.insert(transfers).values({ id: transferId, fromAccountId, toAccountId, amountMinor: amount, currency: from.currency, idempotencyKey }).returning();
    await tx.insert(ledgerEntries).values({ id: newId(), transferId, accountId: fromAccountId, currency: from.currency, amountMinor: -amount, entryType: "transfer_debit", description: options.description ?? "Test-money transfer" });
    options.beforeCredit?.();
    await tx.insert(ledgerEntries).values({ id: newId(), transferId, accountId: toAccountId, currency: to.currency, amountMinor: amount, entryType: "transfer_credit", description: options.description ?? "Test-money transfer" });
    return transfer;
  });
}

export async function listEntries(db: Db, accountId: string, limit = 100) {
  const safeLimit = Math.max(1, Math.min(500, Math.trunc(limit)));
  return db.select().from(ledgerEntries).where(eq(ledgerEntries.accountId, accountId)).orderBy(sql`${ledgerEntries.createdAt} desc`).limit(safeLimit);
}

export async function addTestFunds(db: DrizzlePostgres, accountId: string, amountMinor: bigint | number, idempotencyKey: string, dailyCapMinor: bigint = 500_000n) {
  const amount = typeof amountMinor === "number" ? BigInt(amountMinor) : amountMinor;
  if (amount <= 0n) throw new Error("Test-fund amount must be positive.");
  const account = (await db.select().from(accounts).where(eq(accounts.id, accountId)).limit(1))[0];
  if (!account || account.kind === "system") throw new Error("Customer account not found.");
  return db.transaction(async (tx) => {
    const [existing] = await tx.select().from(transfers).where(eq(transfers.idempotencyKey, idempotencyKey)).limit(1);
    if (existing) return existing;
    const systemId = `system-funding-${account.currency}`;
    await tx.insert(accounts).values({ id: systemId, currency: account.currency, kind: "system" }).onConflictDoNothing();
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);
    const rows = await tx.select({ amount: ledgerEntries.amountMinor }).from(ledgerEntries).where(and(eq(ledgerEntries.accountId, accountId), eq(ledgerEntries.entryType, "test_funding"), gte(ledgerEntries.createdAt, startOfDay)));
    const funded = rows.reduce((sum, row) => sum + (asMinor(row.amount) > 0n ? asMinor(row.amount) : 0n), 0n);
    if (funded + amount > dailyCapMinor) throw new Error("Daily test-funds cap exceeded.");
    const [transfer] = await tx.insert(transfers).values({ id: newId(), fromAccountId: systemId, toAccountId: accountId, amountMinor: amount, currency: account.currency, idempotencyKey, status: "test_funds" }).returning();
    await tx.insert(ledgerEntries).values([
      { id: newId(), transferId: transfer.id, accountId: systemId, currency: account.currency, amountMinor: -amount, entryType: "test_funding", description: "System test funds" },
      { id: newId(), transferId: transfer.id, accountId, currency: account.currency, amountMinor: amount, entryType: "test_funding", description: "Added test funds" },
    ]);
    return transfer;
  });
}
