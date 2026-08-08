import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { supabaseAdmin } from "@/lib/supabase";

// Call this AFTER you (the DJ) approve a booking and set a deposit amount.
// It's meant to be triggered from your admin flow, not directly by the public.
export async function POST(req: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe isn't configured yet — add STRIPE_SECRET_KEY to enable deposit checkout." },
      { status: 501 }
    );
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  const { bookingId, depositAmount, description } = await req.json();

  if (!bookingId || !depositAmount) {
    return NextResponse.json({ error: "Missing bookingId or depositAmount" }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: description || "DJ Booking Deposit",
          },
          unit_amount: Math.round(depositAmount * 100), // cents
        },
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/booking/confirmed?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/booking`,
    metadata: { bookingId },
  });

  const supabase = supabaseAdmin();
  await supabase
    .from("bookings")
    .update({ stripe_checkout_session_id: session.id, deposit_amount: depositAmount })
    .eq("id", bookingId);

  return NextResponse.json({ url: session.url });
}
