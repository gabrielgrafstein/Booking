import BookingForm from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-2 text-white">Request a booking</h1>
      <p className="text-neutral-400 mb-8 text-sm">
        Pick your event date and enter your city — you&apos;ll get an instant
        estimate. This isn&apos;t a live flight price, it&apos;s a real
        ballpark based on typical travel + hotel costs for your area, so you
        know what to expect before we lock anything in.
      </p>
      <BookingForm />
    </main>
  );
}
