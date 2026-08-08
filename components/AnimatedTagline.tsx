const TAGLINE = "Book me for your wedding, get 50% off the divorce booking.";

export default function AnimatedTagline() {
  const words = TAGLINE.split(" ");

  return (
    <p className="text-lg md:text-xl text-neutral-600 mb-8" aria-label={TAGLINE}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block opacity-0 animate-fadeInUp mr-[0.3em]"
          style={{ animationDelay: `${i * 90}ms` }}
        >
          {word}
        </span>
      ))}
    </p>
  );
}
