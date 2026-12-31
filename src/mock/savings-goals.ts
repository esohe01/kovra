export type MockSavingsGoal = {
  id: string;
  name: string;
  savedMinor: number;
  targetMinor: number;
  currency: string;
};

export const mockSavingsGoals: MockSavingsGoal[] = [
  { id: "goal_01", name: "Weekend getaway", savedMinor: 72000, targetMinor: 120000, currency: "USD" },
  { id: "goal_02", name: "New laptop", savedMinor: 164000, targetMinor: 240000, currency: "USD" },
];
