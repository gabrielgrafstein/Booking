import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, eventDate, eventType, city, state, guestCount, notes, quotedAmount } = body;

  if (!name || !email || !eventDate || !city) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const supabase = supabaseAdmin();

  // Prevent double-booking the same date
  const { data: existing } = await supabase
    .from("blocked_dates")
    .select("date")
    .eq("date", eventDate)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ error: "That date is no longer available" }, { status: 409 });
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      name,
      email,
      phone,
      event_date: eventDate,
      event_type: eventType,
      city,
      state,
      guest_count: guestCount,
      notes,
      quoted_amount: quotedAmount,
      status: "pending",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // TODO once this works end-to-end: wire up an email notification here
  // (e.g. Resend or Supabase Edge Function) so you get pinged the moment
  // a request comes in, instead of having to check the dashboard.

  return NextResponse.json({ booking: data });
}
