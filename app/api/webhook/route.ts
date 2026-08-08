import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Stripe isn't configured yet" }, { status: 501 });
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookingId = session.metadata?.bookingId;

    if (bookingId) {
      const supabase = supabaseAdmin();

      const { data: booking } = await supabase
        .from("bookings")
        .update({ status: "deposit_paid" })
        .eq("id", bookingId)
        .select()
        .single();

      if (booking) {
        // Lock the date once the deposit clears
        await supabase.from("blocked_dates").insert({
          date: booking.event_date,
          reason: `Booked: ${booking.name}`,
        });
      }
    }
  }

  return NextResponse.json({ received: true });
}
