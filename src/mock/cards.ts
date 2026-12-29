export type MockCard = {
  id: string;
  label: string;
  lastFour: string;
  status: "active" | "frozen";
  currency: string;
};

export const mockCards: MockCard[] = [
  { id: "card_01", label: "Everyday card", lastFour: "4821", status: "active", currency: "USD" },
  { id: "card_02", label: "Online card", lastFour: "1907", status: "frozen", currency: "USD" },
];
