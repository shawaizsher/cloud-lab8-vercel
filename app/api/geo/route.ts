export const runtime = "edge";

import { geolocation } from "@vercel/functions";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const geo = geolocation(req);
  return NextResponse.json({
    country: geo.country || "Only available on production",
    city: geo.city ? decodeURIComponent(geo.city) : "Test on your deployed URL",
    region: geo.countryRegion || null,
    runtime: "edge",
  });
}
