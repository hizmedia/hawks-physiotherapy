const WORDS = ["Assess", "Treat", "Strengthen", "Prevent", "Evidence-based", "Hands-on"];

function Row() {
  return (
    <div className="flex flex-shrink-0 items-center">
      {WORDS.map((word) => (
        <span key={word} className="flex items-center">
          <span className="font-display text-3xl font-bold uppercase italic tracking-tight text-on-dark sm:text-4xl">
            {word}
          </span>
          <span className="mx-6 inline-block h-2.5 w-2.5 flex-shrink-0 rounded-full bg-energy sm:mx-8" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border bg-primary py-5">
      <div className="marquee-track gap-0">
        <Row />
        <Row />
      </div>
    </div>
  );
}
