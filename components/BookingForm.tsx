"use client";

import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { format } from "date-fns";
import { supabaseBrowser } from "@/lib/supabase";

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

const inputClass =
  "w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/25 transition";
const labelClass = "text-sm font-medium text-neutral-300 mb-1.5 block";

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400 mb-4">
      {children}
    </h2>
  );
}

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
  const [blockedDates, setBlockedDates] = useState<Date[]>([]);

  useEffect(() => {
    supabaseBrowser
      .from("blocked_dates")
      .select("date")
      .then(({ data }) => {
        if (!data) return;
        setBlockedDates(data.map((d) => new Date(`${d.date}T00:00:00`)));
      });
  }, []);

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

  function handleDateSelect(date: Date | undefined) {
    update("eventDate", date ? format(date, "yyyy-MM-dd") : "");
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
      <div className="bg-white/5 border border-white/10 backdrop-blur rounded-2xl p-8 text-center">
        <h2 className="font-semibold text-white text-lg mb-2">Request sent</h2>
        <p className="text-sm text-neutral-400">
          You&apos;ll hear back once the date and quote are confirmed —
          usually within a day or two. A deposit link goes out after that.
        </p>
      </div>
    );
  }

  const selectedDate = form.eventDate ? new Date(`${form.eventDate}T00:00:00`) : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/5 border border-white/10 backdrop-blur rounded-2xl p-6 sm:p-10 space-y-10"
    >
      <div>
        <SectionHeading>You</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Name</label>
            <input
              required
              className={inputClass}
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              required
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>
        </div>
        <div className="mt-4 sm:w-1/2 sm:pr-2">
          <label className={labelClass}>Phone</label>
          <input
            type="tel"
            className={inputClass}
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
      </div>

      <div className="border-t border-white/10 pt-8">
        <SectionHeading>When</SectionHeading>
        <div className="dj-calendar inline-block rounded-xl border border-white/10 bg-black/30 p-3">
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            disabled={blockedDates}
            defaultMonth={selectedDate}
            classNames={{
              month_caption: "rdp-month_caption flex items-center justify-center h-9 mb-1",
              caption_label: "rdp-caption_label text-sm font-semibold",
              nav: "rdp-nav flex items-center justify-between absolute inset-x-2 top-3",
              button_previous:
                "rdp-button_previous h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/10 transition",
              button_next:
                "rdp-button_next h-8 w-8 flex items-center justify-center rounded-full hover:bg-white/10 transition",
              weekday: "rdp-weekday text-[11px] font-medium uppercase",
              day_button: "rdp-day_button rounded-full transition",
            }}
          />
        </div>
        {!form.eventDate && (
          <p className="text-xs text-neutral-500 mt-2">Pick your event date on the calendar.</p>
        )}
      </div>

      <div className="border-t border-white/10 pt-8">
        <SectionHeading>Where</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>City</label>
            <input
              required
              className={inputClass}
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>State</label>
            <select
              className={inputClass}
              value={form.state}
              onChange={(e) => handleStateChange(e.target.value)}
            >
              {US_STATES.map((s) => (
                <option key={s} value={s} className="bg-neutral-900">
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8">
        <SectionHeading>About the event</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Event type</label>
            <input
              placeholder="e.g. formal, club night, party"
              className={inputClass}
              value={form.eventType}
              onChange={(e) => update("eventType", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Estimated guest count</label>
            <input
              type="number"
              className={inputClass}
              value={form.guestCount}
              onChange={(e) => update("guestCount", e.target.value)}
            />
          </div>
        </div>
        <div className="mt-4">
          <label className={labelClass}>Notes</label>
          <textarea
            className={inputClass}
            rows={3}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </div>
      </div>

      <div className="bg-black/30 border border-red-900/40 rounded-xl p-4">
        {loadingQuote && <p className="text-sm text-neutral-400">Calculating estimate…</p>}
        {!loadingQuote && quote && (
          <>
            <p className="text-sm font-medium text-white">
              Estimated total: ${quote.low.toLocaleString()}–${quote.high.toLocaleString()}
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              Zone: {quote.zone}. Covers performance fee + typical
              flight/ground + one hotel night. Final quote confirmed after
              you submit.
            </p>
          </>
        )}
      </div>

      {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white rounded-full py-3 font-semibold shadow-[0_0_30px_rgba(220,38,38,0.4)] hover:shadow-[0_0_45px_rgba(249,115,22,0.5)] hover:scale-[1.01] transition disabled:opacity-50 disabled:hover:scale-100"
      >
        {submitting ? "Sending…" : "Request this date"}
      </button>
    </form>
  );
}
