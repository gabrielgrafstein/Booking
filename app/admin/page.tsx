import { supabaseAdmin } from "@/lib/supabase";
import AdminBookingsTable from "@/components/admin/AdminBookingsTable";
import LogoutButton from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = supabaseAdmin();
  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Booking requests</h1>
        <LogoutButton />
      </div>

      {error && (
        <p className="text-red-400 text-sm mb-4">Failed to load bookings: {error.message}</p>
      )}

      <AdminBookingsTable initialBookings={bookings ?? []} />
    </main>
  );
}
