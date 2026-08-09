const TAGLINE = "Book me for your wedding, get 50% off the divorce booking.";

export default function AnimatedTagline() {
  const words = TAGLINE.split(" ");

  return (
    <div className="relative flex items-center justify-center px-4">
      <div className="absolute h-40 w-full max-w-2xl rounded-full bg-red-600/30 blur-3xl animate-glowPulse" />
      <p
        className="relative text-3xl sm:text-5xl md:text-6xl font-extrabold text-center leading-tight tracking-tight max-w-4xl"
        aria-label={TAGLINE}
      >
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block opacity-0 animate-wordPop mr-[0.28em]"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <span className="inline-block bg-gradient-to-r from-red-500 via-orange-400 to-white bg-300% bg-clip-text text-transparent animate-gradientPan">
              {word}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}
