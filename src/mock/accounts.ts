export type MockAccount = {
  id: string;
  ownerName: "Demo User";
  currency: string;
  accountNumber: string;
  availableBalanceMinor: number;
  updatedAt: string;
};

export const mockAccount: MockAccount = {
  id: "acct_demo_001",
  ownerName: "Demo User",
  currency: "USD",
  accountNumber: "0412 6840 913",
  availableBalanceMinor: 2450320,
  updatedAt: "2026-12-28T15:20:00.000Z",
};

export const mockBalance = {
  accountId: mockAccount.id,
  currency: mockAccount.currency,
  availableMinor: mockAccount.availableBalanceMinor,
  pendingMinor: 12500,
  updatedAt: mockAccount.updatedAt,
};
