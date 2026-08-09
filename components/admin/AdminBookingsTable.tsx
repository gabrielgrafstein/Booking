"use client";

import { useState } from "react";

type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  event_date: string;
  event_type: string | null;
  city: string;
  state: string | null;
  guest_count: number | null;
  notes: string | null;
  quoted_amount: number | null;
  status: string;
  created_at: string;
};

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  approved: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  deposit_paid: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  completed: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  declined: "bg-neutral-500/15 text-neutral-400 border-neutral-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
};

function StatusBadge({ status }: { status: string }) {
  const style = STATUS_STYLES[status] ?? "bg-neutral-500/15 text-neutral-400 border-neutral-500/30";
  return (
    <span
      className={`inline-block shrink-0 text-xs font-medium uppercase tracking-wide px-2.5 py-1 rounded-full border ${style}`}
    >
      {status.replace("_", " ")}
    </span>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-neutral-500 text-xs uppercase tracking-wide">{label}</p>
      <p className="text-neutral-200">{value}</p>
    </div>
  );
}

export default function AdminBookingsTable({ initialBookings }: { initialBookings: Booking[] }) {
  const [bookings, setBookings] = useState(initialBookings);
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [actionError, setActionError] = useState<Record<string, string>>({});

  async function handleAction(id: string, action: "approve" | "deny") {
    const key = `${id}:${action}`;
    setPendingAction(key);
    setActionError((prev) => ({ ...prev, [id]: "" }));
    try {
      const res = await fetch(`/api/admin/bookings/${id}/${action}`, { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setActionError((prev) => ({ ...prev, [id]: data.error || "Action failed" }));
        return;
      }
      const nextStatus = data.booking?.status ?? (action === "approve" ? "confirmed" : "declined");
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: nextStatus } : b)));
    } finally {
      setPendingAction(null);
    }
  }

  if (bookings.length === 0) {
    return <p className="text-neutral-500 text-sm">No booking requests yet.</p>;
  }

  return (
    <div className="space-y-4">
      {bookings.map((b) => (
        <div key={b.id} className="bg-white/5 border border-white/10 rounded-xl p-5">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-white font-semibold">{b.name}</p>
              <p className="text-neutral-500 text-xs">
                Requested {new Date(b.created_at).toLocaleString()}
              </p>
            </div>
            <StatusBadge status={b.status} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm mb-3">
            <Field label="Email" value={b.email} />
            <Field label="Phone" value={b.phone || "—"} />
            <Field label="Event date" value={b.event_date} />
            <Field label="Event type" value={b.event_type || "—"} />
            <Field label="City/State" value={`${b.city}${b.state ? ", " + b.state : ""}`} />
            <Field label="Guests" value={b.guest_count != null ? String(b.guest_count) : "—"} />
            <Field
              label="Quoted estimate"
              value={b.quoted_amount != null ? `$${Number(b.quoted_amount).toLocaleString()}` : "—"}
            />
          </div>

          {b.notes && (
            <p className="text-sm text-neutral-400 mb-3">
              <span className="text-neutral-500">Notes: </span>
              {b.notes}
            </p>
          )}

          {actionError[b.id] && <p className="text-sm text-red-400 mb-2">{actionError[b.id]}</p>}

          {b.status === "pending" && (
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => handleAction(b.id, "approve")}
                disabled={pendingAction === `${b.id}:approve`}
                className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
              >
                {pendingAction === `${b.id}:approve` ? "Approving…" : "Approve"}
              </button>
              <button
                onClick={() => handleAction(b.id, "deny")}
                disabled={pendingAction === `${b.id}:deny`}
                className="border border-white/20 text-neutral-300 px-5 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition disabled:opacity-50"
              >
                {pendingAction === `${b.id}:deny` ? "Denying…" : "Deny"}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
