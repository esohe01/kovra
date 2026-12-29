import { mockSavingsGoals } from "@/mock/savings-goals";

export async function GET() {
  return Response.json({ data: mockSavingsGoals });
}
