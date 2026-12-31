import { pgTable, text, integer, bigint, timestamp, boolean, uniqueIndex, index, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

const id = () => text("id").primaryKey();
const createdAt = () => timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow();

export const users = pgTable("users", {
  id: id(), name: text("name").notNull(), email: text("email"), phoneE164: text("phone_e164"), passcodeHash: text("passcode_hash"), createdAt: createdAt(), updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (table) => [uniqueIndex("users_email_unique").on(table.email), uniqueIndex("users_phone_unique").on(table.phoneE164)]);

export const sessions = pgTable("sessions", {
  id: id(), userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }), tokenHash: text("token_hash").notNull().unique(), expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(), revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }), createdAt: createdAt(),
}, (table) => [index("sessions_user_active_idx").on(table.userId, table.expiresAt)]);

export const accounts = pgTable("accounts", {
  id: id(), userId: text("user_id").references(() => users.id, { onDelete: "restrict" }), currency: text("currency").notNull(), kind: text("kind").notNull().default("customer"), status: text("status").notNull().default("active"), createdAt: createdAt(),
}, (table) => [index("accounts_user_idx").on(table.userId), check("accounts_currency_format", sql`${table.currency} ~ '^[A-Z]{3}$'`)]);

export const transfers = pgTable("transfers", {
  id: id(), fromAccountId: text("from_account_id").notNull().references(() => accounts.id, { onDelete: "restrict" }), toAccountId: text("to_account_id").notNull().references(() => accounts.id, { onDelete: "restrict" }), amountMinor: bigint("amount_minor", { mode: "bigint" }).notNull(), currency: text("currency").notNull(), idempotencyKey: text("idempotency_key").notNull().unique(), status: text("status").notNull().default("posted"), createdAt: createdAt(),
}, (table) => [index("transfers_from_created_idx").on(table.fromAccountId, table.createdAt), index("transfers_to_created_idx").on(table.toAccountId, table.createdAt), check("transfers_positive_amount", sql`${table.amountMinor} > 0`), check("transfers_different_accounts", sql`${table.fromAccountId} <> ${table.toAccountId}`)]);

export const ledgerEntries = pgTable("ledger_entries", {
  id: id(), transferId: text("transfer_id").references(() => transfers.id, { onDelete: "restrict" }), accountId: text("account_id").notNull().references(() => accounts.id, { onDelete: "restrict" }), currency: text("currency").notNull(), amountMinor: bigint("amount_minor", { mode: "bigint" }).notNull(), entryType: text("entry_type").notNull(), description: text("description").notNull(), createdAt: createdAt(),
}, (table) => [index("ledger_entries_account_created_idx").on(table.accountId, table.createdAt), index("ledger_entries_transfer_idx").on(table.transferId), index("ledger_entries_currency_idx").on(table.currency)]);

export const cards = pgTable("cards", {
  id: id(), accountId: text("account_id").notNull().references(() => accounts.id, { onDelete: "restrict" }), label: text("label").notNull(), lastFour: text("last_four").notNull(), status: text("status").notNull().default("active"), createdAt: createdAt(),
}, (table) => [index("cards_account_idx").on(table.accountId)]);

export const savingsGoals = pgTable("savings_goals", {
  id: id(), accountId: text("account_id").notNull().references(() => accounts.id, { onDelete: "restrict" }), name: text("name").notNull(), targetMinor: bigint("target_minor", { mode: "bigint" }).notNull(), currency: text("currency").notNull(), createdAt: createdAt(),
}, (table) => [index("savings_goals_account_idx").on(table.accountId), check("savings_goals_positive_target", sql`${table.targetMinor} > 0`)]);

export const auditLog = pgTable("audit_log", {
  id: id(), userId: text("user_id").references(() => users.id, { onDelete: "set null" }), action: text("action").notNull(), entityType: text("entity_type").notNull(), entityId: text("entity_id"), metadata: text("metadata"), createdAt: createdAt(),
}, (table) => [index("audit_log_user_created_idx").on(table.userId, table.createdAt)]);
