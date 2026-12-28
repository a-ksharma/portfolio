import { NextResponse } from "next/server";
import { getCachedDsaStats } from "@/lib/dsa-stats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await getCachedDsaStats();

  return NextResponse.json(stats, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
