import { getDatabase } from "./client";
import { accounts, auditLog, cards, savingsGoals, users } from "./schema";
import { addTestFunds, postTransfer } from "../ledger/service";

const db = getDatabase();
const [user] = await db.insert(users).values({ id: "demo-user", name: "Demo User", email: "demo@example.test" }).onConflictDoNothing().returning();
const currentUserId = user?.id ?? "demo-user";
const [account] = await db.insert(accounts).values({ id: "demo-account", userId: currentUserId, currency: "USD" }).onConflictDoNothing().returning();
const accountId = account?.id ?? "demo-account";
await db.insert(cards).values([{ id: "demo-card-01", accountId, label: "Everyday card", lastFour: "4821", status: "active" }, { id: "demo-card-02", accountId, label: "Online card", lastFour: "1907", status: "frozen" }]).onConflictDoNothing();
await db.insert(savingsGoals).values([{ id: "goal-weekend", accountId, name: "Weekend getaway", targetMinor: 120000n, currency: "USD" }, { id: "goal-laptop", accountId, name: "New laptop", targetMinor: 240000n, currency: "USD" }]).onConflictDoNothing();
await addTestFunds(db, accountId, 1_000_000n, "seed-funding-demo-2026-v1", 2_000_000n);
const demoTxns = [
  ["salary", 485_000, "Monthly salary"], ["rent", -145_000, "Rent payment"], ["groceries", -8_425, "Grocery market"], ["cafe", -1_850, "Corner cafe"], ["streaming", -1_299, "Streaming subscription"],
  ["internet", -6_500, "Internet bill"], ["electric", -9_275, "Electric bill"], ["transfer-in-01", 12_500, "Transfer from Alex"], ["rides", -2_410, "Rideshare"], ["books", -3_499, "City books"],
  ["phone", -4_500, "Mobile service"], ["cloud", -999, "Cloud subscription"], ["cashout", -10_000, "Cash-out"], ["fee", -250, "Account fee"], ["transfer-out-01", -25_000, "Transfer to savings"],
  ["market", -5_780, "Weekend market"], ["dining", -4_320, "Dinner out"], ["salary-prev", 485_000, "Monthly salary"], ["insurance", -7_500, "Insurance premium"], ["transit", -1_250, "Transit pass"],
  ["transfer-in-02", 8_000, "Transfer from Jordan"], ["hardware", -22_900, "Electronics shop"], ["music", -1_099, "Music subscription"], ["water", -2_750, "Water bill"], ["pharmacy", -1_840, "Pharmacy"],
  ["parking", -1_200, "Parking"], ["gift", -3_500, "Gift shop"], ["takeout", -2_690, "Takeout"], ["transfer-out-02", -12_000, "Transfer to shared account"], ["cashout-02", -5_000, "Cash-out"],
] as const;
for (const [key, signedMinor, description] of demoTxns) {
  if (signedMinor > 0) {
    const sourceId = `seed-source-${key}`;
    await db.insert(accounts).values({ id: sourceId, currency: "USD", kind: "system" }).onConflictDoNothing();
    await postTransfer(db, sourceId, accountId, BigInt(signedMinor), `seed-${key}`, { description });
  } else {
    const targetId = `seed-target-${key}`;
    await db.insert(accounts).values({ id: targetId, currency: "USD", kind: "system" }).onConflictDoNothing();
    await postTransfer(db, accountId, targetId, BigInt(-signedMinor), `seed-${key}`, { description });
  }
}
await db.insert(auditLog).values({ id: "seed-audit-demo", userId: currentUserId, action: "seeded_demo", entityType: "account", entityId: accountId }).onConflictDoNothing();
