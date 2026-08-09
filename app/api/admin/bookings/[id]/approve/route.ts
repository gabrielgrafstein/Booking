import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { requireAdminSession } from "@/lib/adminSession";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await requireAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = supabaseAdmin();

  const { data: booking, error: fetchError } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", params.id)
    .single();

  if (fetchError || !booking) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }

  const { data: updated, error: updateError } = await supabase
    .from("bookings")
    .update({ status: "confirmed", updated_at: new Date().toISOString() })
    .eq("id", params.id)
    .select()
    .single();

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 });
  }

  // Block the date so it disappears from the public calendar. If it's
  // already blocked (unique constraint on `date`), that's fine — no-op.
  const { error: blockError } = await supabase
    .from("blocked_dates")
    .insert({ date: booking.event_date, reason: `Booked: ${booking.name}` });

  if (blockError && blockError.code !== "23505") {
    console.error("Failed to insert blocked_dates row:", blockError);
  }

  return NextResponse.json({ booking: updated });
}
