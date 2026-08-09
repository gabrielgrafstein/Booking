const beams = [
  {
    top: "-10%",
    left: "-20vw",
    width: "170vw",
    height: "3.5rem",
    angle: -22,
    blur: "55px",
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(220,38,38,0.55) 35%, rgba(248,113,113,0.75) 50%, rgba(220,38,38,0.55) 65%, transparent 100%)",
    animation: "animate-beamSweepA",
    duration: "10s",
    delay: "0s",
  },
  {
    top: "18%",
    left: "-30vw",
    width: "180vw",
    height: "2.75rem",
    angle: 16,
    blur: "50px",
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(225,29,72,0.5) 35%, rgba(251,113,133,0.7) 50%, rgba(225,29,72,0.5) 65%, transparent 100%)",
    animation: "animate-beamSweepB",
    duration: "13s",
    delay: "-4s",
  },
  {
    top: "48%",
    left: "-25vw",
    width: "175vw",
    height: "4rem",
    angle: -8,
    blur: "60px",
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(127,29,29,0.6) 35%, rgba(185,28,28,0.75) 50%, rgba(127,29,29,0.6) 65%, transparent 100%)",
    animation: "animate-beamSweepA",
    duration: "15s",
    delay: "-9s",
  },
  {
    top: "68%",
    left: "-30vw",
    width: "180vw",
    height: "2.25rem",
    angle: 26,
    blur: "45px",
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(249,115,22,0.45) 35%, rgba(251,146,60,0.65) 50%, rgba(249,115,22,0.45) 65%, transparent 100%)",
    animation: "animate-beamSweepB",
    duration: "8s",
    delay: "-2s",
  },
  {
    top: "84%",
    left: "-20vw",
    width: "170vw",
    height: "3rem",
    angle: -14,
    blur: "58px",
    gradient:
      "linear-gradient(90deg, transparent 0%, rgba(69,10,10,0.7) 35%, rgba(127,29,29,0.8) 50%, rgba(69,10,10,0.7) 65%, transparent 100%)",
    animation: "animate-beamSweepA",
    duration: "17s",
    delay: "-12s",
  },
];

export default function BackgroundFX() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-night">
      <div
        className="absolute inset-0 animate-washPulse"
        style={{
          backgroundImage:
            "radial-gradient(circle at 22% 25%, rgba(225,29,72,0.22), transparent 55%), radial-gradient(circle at 78% 20%, rgba(190,18,60,0.18), transparent 55%), radial-gradient(circle at 50% 88%, rgba(127,29,29,0.24), transparent 60%)",
        }}
      />
      {beams.map((beam, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: beam.top,
            left: beam.left,
            width: beam.width,
            height: beam.height,
            transform: `rotate(${beam.angle}deg)`,
          }}
        >
          <div
            className={`h-full w-full rounded-full ${beam.animation}`}
            style={{
              backgroundImage: beam.gradient,
              filter: `blur(${beam.blur})`,
              animationDuration: beam.duration,
              animationDelay: beam.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}
