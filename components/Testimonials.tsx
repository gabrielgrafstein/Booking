import { supabaseAdmin } from "@/lib/supabase";

export default async function Testimonials() {
  const supabase = supabaseAdmin();
  const { data: testimonials } = await supabase
    .from("testimonials")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false });

  if (!testimonials || testimonials.length === 0) {
    return (
      <p className="text-neutral-500 text-sm">
        Testimonials will show up here once a few come in.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {testimonials.map((t) => (
        <div key={t.id} className="border border-neutral-200 rounded-xl p-4">
          <p className="text-sm mb-2">&ldquo;{t.quote}&rdquo;</p>
          <p className="text-xs text-neutral-500">
            {t.author_name}
            {t.event_context ? ` — ${t.event_context}` : ""}
          </p>
        </div>
      ))}
    </div>
  );
}
