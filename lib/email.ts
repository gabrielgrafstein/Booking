import { Resend } from "resend";

type BookingNotification = {
  name: string;
  email: string;
  phone?: string | null;
  eventDate: string;
  eventType?: string | null;
  city: string;
  state?: string | null;
  guestCount?: number | null;
  notes?: string | null;
  quotedAmount?: number | null;
};

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:6px 12px 6px 0;color:#a3a3a3;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td>
      <td style="padding:6px 0;color:#111827;font-size:14px;">${value}</td>
    </tr>`;
}

function buildEmailHtml(booking: BookingNotification) {
  const quoted =
    booking.quotedAmount != null ? `$${Number(booking.quotedAmount).toLocaleString()}` : "—";

  return `
  <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:520px;margin:0 auto;">
    <h2 style="margin:0 0 16px;">New booking request</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${row("Name", escapeHtml(booking.name))}
      ${row("Email", escapeHtml(booking.email))}
      ${row("Phone", escapeHtml(booking.phone || "—"))}
      ${row("Event date", escapeHtml(booking.eventDate))}
      ${row("Event type", escapeHtml(booking.eventType || "—"))}
      ${row("City/State", escapeHtml(`${booking.city}${booking.state ? ", " + booking.state : ""}`))}
      ${row("Guest count", booking.guestCount != null ? String(booking.guestCount) : "—")}
      ${row("Quoted estimate", quoted)}
      ${row("Notes", escapeHtml(booking.notes || "—"))}
    </table>
  </div>`;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendBookingNotification(booking: BookingNotification) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_NOTIFY_EMAIL;

  if (!apiKey || !to) {
    throw new Error("RESEND_API_KEY or BOOKING_NOTIFY_EMAIL is not configured");
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to,
    subject: `New booking request — ${booking.eventDate}`,
    html: buildEmailHtml(booking),
  });

  if (error) {
    throw new Error(error.message);
  }
}
