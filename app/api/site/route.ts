import { NextResponse } from "next/server";
import { navLinks, routes, site } from "@/data/site";

// Public, read-only site structure for future realtime clients and AI agents.
// No private data. Replace the source with the school backend later;
// the response shape stays the same.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    { site, navigation: navLinks, routes, updatedAt: new Date().toISOString() },
    { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=300" } },
  );
}
