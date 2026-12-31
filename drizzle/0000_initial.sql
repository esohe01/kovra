CREATE TABLE "users" (
  "id" text PRIMARY KEY NOT NULL,
  "name" text NOT NULL,
  "email" text,
  "phone_e164" text,
  "passcode_hash" text,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL
);
CREATE UNIQUE INDEX "users_email_unique" ON "users" ("email");
CREATE UNIQUE INDEX "users_phone_unique" ON "users" ("phone_e164");

CREATE TABLE "sessions" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE cascade,
  "token_hash" text NOT NULL UNIQUE,
  "expires_at" timestamptz NOT NULL,
  "revoked_at" timestamptz,
  "created_at" timestamptz DEFAULT now() NOT NULL
);
CREATE INDEX "sessions_user_active_idx" ON "sessions" ("user_id", "expires_at");

CREATE TABLE "accounts" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text REFERENCES "users"("id") ON DELETE restrict,
  "currency" text NOT NULL CHECK ("currency" ~ '^[A-Z]{3}$'),
  "kind" text NOT NULL DEFAULT 'customer',
  "status" text NOT NULL DEFAULT 'active',
  "created_at" timestamptz DEFAULT now() NOT NULL
);
CREATE INDEX "accounts_user_idx" ON "accounts" ("user_id");

CREATE TABLE "transfers" (
  "id" text PRIMARY KEY NOT NULL,
  "from_account_id" text NOT NULL REFERENCES "accounts"("id") ON DELETE restrict,
  "to_account_id" text NOT NULL REFERENCES "accounts"("id") ON DELETE restrict,
  "amount_minor" bigint NOT NULL CHECK ("amount_minor" > 0),
  "currency" text NOT NULL,
  "idempotency_key" text NOT NULL UNIQUE,
  "status" text NOT NULL DEFAULT 'posted',
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CHECK ("from_account_id" <> "to_account_id")
);
CREATE INDEX "transfers_from_created_idx" ON "transfers" ("from_account_id", "created_at");
CREATE INDEX "transfers_to_created_idx" ON "transfers" ("to_account_id", "created_at");

CREATE TABLE "ledger_entries" (
  "id" text PRIMARY KEY NOT NULL,
  "transfer_id" text REFERENCES "transfers"("id") ON DELETE restrict,
  "account_id" text NOT NULL REFERENCES "accounts"("id") ON DELETE restrict,
  "currency" text NOT NULL,
  "amount_minor" bigint NOT NULL,
  "entry_type" text NOT NULL,
  "description" text NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL
);
CREATE INDEX "ledger_entries_account_created_idx" ON "ledger_entries" ("account_id", "created_at");
CREATE INDEX "ledger_entries_transfer_idx" ON "ledger_entries" ("transfer_id");
CREATE INDEX "ledger_entries_currency_idx" ON "ledger_entries" ("currency");

CREATE TABLE "cards" (
  "id" text PRIMARY KEY NOT NULL,
  "account_id" text NOT NULL REFERENCES "accounts"("id") ON DELETE restrict,
  "label" text NOT NULL,
  "last_four" text NOT NULL,
  "status" text NOT NULL DEFAULT 'active',
  "created_at" timestamptz DEFAULT now() NOT NULL
);
CREATE INDEX "cards_account_idx" ON "cards" ("account_id");

CREATE TABLE "savings_goals" (
  "id" text PRIMARY KEY NOT NULL,
  "account_id" text NOT NULL REFERENCES "accounts"("id") ON DELETE restrict,
  "name" text NOT NULL,
  "target_minor" bigint NOT NULL CHECK ("target_minor" > 0),
  "currency" text NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL
);
CREATE INDEX "savings_goals_account_idx" ON "savings_goals" ("account_id");

CREATE TABLE "audit_log" (
  "id" text PRIMARY KEY NOT NULL,
  "user_id" text REFERENCES "users"("id") ON DELETE set null,
  "action" text NOT NULL,
  "entity_type" text NOT NULL,
  "entity_id" text,
  "metadata" text,
  "created_at" timestamptz DEFAULT now() NOT NULL
);
CREATE INDEX "audit_log_user_created_idx" ON "audit_log" ("user_id", "created_at");
