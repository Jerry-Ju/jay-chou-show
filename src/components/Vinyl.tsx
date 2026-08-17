export default function Vinyl({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square rounded-full ${className}`}>
      <div className="vinyl-disc animate-vinyl absolute inset-0 rounded-full">
        <div className="vinyl-sheen absolute inset-0 rounded-full" />
        <div
          className="absolute left-1/2 top-1/2 flex h-[35%] w-[35%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-gold/40"
          style={{ background: "radial-gradient(circle at 35% 30%, #e06a3f, #a03a20 72%)" }}
        >
          <span className="font-brush text-2xl leading-none text-[#f7eddc] md:text-4xl">杰</span>
          <span className="mt-1 text-[7px] tracking-[0.3em] text-[#f7eddc]/85 md:text-[9px]">JAY RECORDS</span>
          <span className="text-[6px] tracking-[0.2em] text-[#f7eddc]/60 md:text-[8px]">33⅓ RPM · EST. 2000</span>
        </div>
        <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)] ring-1 ring-ivory/25" />
      </div>
    </div>
  );
}
