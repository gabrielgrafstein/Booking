import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { pickZone, buildQuote } from "@/lib/quote";

export async function POST(req: NextRequest) {
  const { state, nights } = await req.json();

  const supabase = supabaseAdmin();
  const { data: zones, error } = await supabase.from("rate_zones").select("*");

  if (error || !zones) {
    return NextResponse.json({ error: "Could not load rate zones" }, { status: 500 });
  }

  const zone = pickZone(zones, state);
  if (!zone) {
    return NextResponse.json({ error: "No matching zone" }, { status: 404 });
  }

  const quote = buildQuote(zone, nights ?? 1);
  return NextResponse.json(quote);
}
