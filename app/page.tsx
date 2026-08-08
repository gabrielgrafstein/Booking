import Link from "next/link";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-3">Your DJ Name</h1>
        <p className="text-lg text-neutral-600 mb-8">
          LA-based DJ. Drop your reel/clips here.
        </p>
        <Link
          href="/booking"
          className="inline-block bg-ink text-paper px-6 py-3 rounded-full font-medium hover:opacity-90 transition"
        >
          Check dates & get a quote
        </Link>
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-4">What people are saying</h2>
        {/* @ts-expect-error Server Component fetch */}
        <Testimonials />
      </section>
    </main>
  );
}
