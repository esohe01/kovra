import { mockTransactions } from "@/mock/transactions";

export async function GET() {
  return Response.json({ data: mockTransactions });
}
