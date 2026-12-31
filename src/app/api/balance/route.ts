import { mockBalance } from "@/mock/accounts";

export async function GET() {
  return Response.json({ data: mockBalance });
}
