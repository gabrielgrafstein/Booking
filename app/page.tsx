import Link from "next/link";
import Testimonials from "@/components/Testimonials";
import AnimatedTagline from "@/components/AnimatedTagline";
import BackgroundFX from "@/components/BackgroundFX";

export default function Home() {
  return (
    <>
      <BackgroundFX />
      <main className="relative max-w-5xl mx-auto px-6">
        <header className="pt-16 pb-8 text-center">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white drop-shadow-[0_0_25px_rgba(220,38,38,0.4)]">
            DJ GRAF
          </h1>
          <div className="mt-8 h-px w-40 mx-auto bg-gradient-to-r from-transparent via-red-500/70 to-transparent" />
        </header>

        <section className="min-h-[70vh] flex flex-col items-center justify-center text-center">
          <AnimatedTagline />
          <Link
            href="/booking"
            className="mt-12 inline-block bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_45px_rgba(249,115,22,0.6)] hover:scale-105 transition"
          >
            Check dates & get a quote
          </Link>
        </section>

        <section className="text-center mb-16 bg-white/5 border border-white/10 backdrop-blur rounded-2xl py-10 px-6 shadow-[0_0_40px_rgba(190,18,60,0.2)]">
          <h2 className="text-2xl font-semibold mb-2 text-white">
            Ready to book Graf?
          </h2>
          <p className="text-neutral-400 mb-6">
            Check open dates and lock in your event on the booking calendar.
          </p>
          <Link
            href="/booking"
            className="inline-block bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_45px_rgba(249,115,22,0.6)] hover:scale-105 transition"
          >
            View booking calendar
          </Link>
        </section>

        <div className="text-center mb-8">
          <a
            href="https://venmo.com/u/Graf_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-red-500/50 text-red-400 px-6 py-2.5 rounded-full text-sm font-medium hover:bg-red-500/10 hover:border-red-400 hover:text-red-300 transition"
          >
            Don&apos;t have an event but want to support?
          </a>
        </div>

        <section className="mb-16">
          <h2 className="text-xl font-semibold mb-4 text-white">
            What people are saying
          </h2>
          <Testimonials />
        </section>
      </main>
    </>
  );
}
