/** Soft gold accent wash for charcoal page banners (matches logo, no box grid). */
export function PageBannerPattern({ opacity = 0.7 }: { opacity?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden style={{ opacity }}>
      <div className="absolute -left-16 top-[-20%] h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
      <div className="absolute -right-10 bottom-[-30%] h-56 w-56 rounded-full bg-brand/12 blur-3xl" />
      <div
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
        style={{
          background:
            "linear-gradient(90deg, transparent 10%, rgba(255,193,7,0.35) 50%, transparent 90%)",
        }}
      />
    </div>
  );
}
