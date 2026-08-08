"use client";

import { useState } from "react";

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY",
];

type Quote = {
  zone: string;
  low: number;
  high: number;
};

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    eventType: "",
    city: "",
    state: "CA",
    guestCount: "",
    notes: "",
  });
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function fetchQuote(state: string) {
    setLoadingQuote(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state, nights: 1 }),
      });
      const data = await res.json();
      if (res.ok) setQuote(data);
    } finally {
      setLoadingQuote(false);
    }
  }

  async function handleStateChange(state: string) {
    update("state", state);
    fetchQuote(state);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          guestCount: form.guestCount ? Number(form.guestCount) : null,
          quotedAmount: quote ? (quote.low + quote.high) / 2 : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong");
        return;
      }
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-neutral-200 rounded-xl p-6 text-center">
        <h2 className="font-semibold mb-2">Request sent</h2>
        <p className="text-sm text-neutral-600">
          You&apos;ll hear back once the date and quote are confirmed —
          usually within a day or two. A deposit link goes out after that.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            required
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            required
            type="email"
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Event date</label>
          <input
            required
            type="date"
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
            value={form.eventDate}
            onChange={(e) => update("eventDate", e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium">Event type</label>
          <input
            placeholder="e.g. formal, club night, party"
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
            value={form.eventType}
            onChange={(e) => update("eventType", e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">City</label>
          <input
            required
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
            value={form.city}
            onChange={(e) => update("city", e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium">State</label>
          <select
            className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
            value={form.state}
            onChange={(e) => handleStateChange(e.target.value)}
          >
            {US_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Estimated guest count</label>
        <input
          type="number"
          className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
          value={form.guestCount}
          onChange={(e) => update("guestCount", e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm font-medium">Notes</label>
        <textarea
          className="w-full border border-neutral-300 rounded-lg px-3 py-2 mt-1"
          rows={3}
          value={form.notes}
          onChange={(e) => update("notes", e.target.value)}
        />
      </div>

      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-4">
        {loadingQuote && <p className="text-sm text-neutral-500">Calculating estimate…</p>}
        {!loadingQuote && quote && (
          <>
            <p className="text-sm font-medium">
              Estimated total: ${quote.low.toLocaleString()}–${quote.high.toLocaleString()}
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Zone: {quote.zone}. Covers performance fee + typical
              flight/ground + one hotel night. Final quote confirmed after
              you submit.
            </p>
          </>
        )}
      </div>

      {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-ink text-paper rounded-full py-3 font-medium hover:opacity-90 transition disabled:opacity-50"
      >
        {submitting ? "Sending…" : "Request this date"}
      </button>
    </form>
  );
}
