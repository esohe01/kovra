import { mockAccount } from "@/mock/accounts";

export async function GET() {
  return Response.json({ data: mockAccount });
}
