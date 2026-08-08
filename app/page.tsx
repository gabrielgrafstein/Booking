import Link from "next/link";
import Testimonials from "@/components/Testimonials";
import AnimatedTagline from "@/components/AnimatedTagline";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <section className="text-center mb-16">
        <h1 className="text-7xl md:text-8xl font-bold tracking-tight mb-3">
          Graf
        </h1>
        <p className="text-lg text-neutral-600 mb-2">
          LA-based DJ. Drop your reel/clips here.
        </p>
        <AnimatedTagline />
        <Link
          href="/booking"
          className="inline-block bg-ink text-paper px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition"
        >
          Check dates & get a quote
        </Link>
      </section>

      <section className="text-center mb-16 bg-neutral-50 border border-neutral-200 rounded-2xl py-10 px-6">
        <h2 className="text-2xl font-semibold mb-2">Ready to book Graf?</h2>
        <p className="text-neutral-600 mb-6">
          Check open dates and lock in your event on the booking calendar.
        </p>
        <Link
          href="/booking"
          className="inline-block bg-ink text-paper px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition"
        >
          View booking calendar
        </Link>
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-4">What people are saying</h2>
        <Testimonials />
      </section>
    </main>
  );
}
