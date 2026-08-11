/** Charcoal + gold hero backdrop matching the DHgate Tracking logo — no box grid. */
export default function HoneycombBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 hero-gradient" />

      {/* Soft gold wash — logo accent */}
      <div className="absolute -left-24 top-[-10%] h-[28rem] w-[28rem] rounded-full bg-brand/25 blur-3xl" />
      <div className="absolute -right-16 bottom-[-15%] h-[26rem] w-[26rem] rounded-full bg-brand/15 blur-3xl" />
      <div className="absolute left-1/2 top-[40%] h-72 w-72 -translate-x-1/2 rounded-full bg-white/[0.04] blur-3xl" />

      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  );
}
