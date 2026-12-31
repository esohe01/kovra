import { mockCards } from "@/mock/cards";

export async function GET() {
  return Response.json({ data: mockCards });
}
