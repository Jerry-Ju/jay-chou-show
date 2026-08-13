import type { Album, PatternKind } from "../data/albums";

function Pattern({ kind }: { kind: PatternKind }) {
  switch (kind) {
    case "stripes":
      return (
        <g stroke="currentColor" strokeWidth="0.8">
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={10 + i * 10} y1="0" x2={10 + i * 10} y2="100" />
          ))}
        </g>
      );
    case "dots":
      return (
        <g fill="currentColor">
          {Array.from({ length: 36 }, (_, i) => (
            <circle key={i} cx={9 + (i % 6) * 16.4} cy={9 + Math.floor(i / 6) * 16.4} r="1.3" />
          ))}
        </g>
      );
    case "grid":
      return (
        <g stroke="currentColor" strokeWidth="0.6">
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`v${i}`} x1={16 + i * 17} y1="0" x2={16 + i * 17} y2="100" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={16 + i * 17} x2="100" y2={16 + i * 17} />
          ))}
        </g>
      );
    case "rings":
      return (
        <g stroke="currentColor" strokeWidth="0.8" fill="none">
          {[14, 28, 42].map((r) => (
            <circle key={r} cx="50" cy="50" r={r} />
          ))}
        </g>
      );
    case "slash":
      return (
        <g stroke="currentColor" strokeWidth="0.7">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1={-30 + i * 18} y1="100" x2={20 + i * 18} y2="0" />
          ))}
        </g>
      );
    case "cross":
      return (
        <g stroke="currentColor" strokeWidth="0.9">
          {Array.from({ length: 9 }, (_, i) => {
            const x = 14 + (i % 3) * 36;
            const y = 14 + Math.floor(i / 3) * 36;
            return <path key={i} d={`M ${x - 4} ${y} H ${x + 4} M ${x} ${y - 4} V ${y + 4}`} />;
          })}
        </g>
      );
    case "rays":
      return (
        <g stroke="currentColor" strokeWidth="0.9">
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i * Math.PI) / 8;
            return (
              <line
                key={i}
                x1={50 + Math.cos(a) * 13}
                y1={50 + Math.sin(a) * 13}
                x2={50 + Math.cos(a) * 74}
                y2={50 + Math.sin(a) * 74}
              />
            );
          })}
        </g>
      );
  }
}

export default function AlbumCover({
  album,
  size = "lg",
}: {
  album: Album;
  size?: "sm" | "lg";
}) {
  const isLg = size === "lg";
  return (
    <div
      className="relative aspect-square w-full overflow-hidden border border-ivory/15"
      style={{
        background: `radial-gradient(130% 90% at 18% 8%, ${album.accent}38 0%, transparent 55%), linear-gradient(160deg, #272019 0%, #15100a 100%)`,
        boxShadow: "0 24px 60px -24px rgba(0,0,0,0.85)",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.15]"
        style={{ color: album.accent }}
        aria-hidden="true"
      >
        <Pattern kind={album.pattern} />
      </svg>

      {isLg && (
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: album.accent }} />
          <span className="text-[10px] font-medium tracking-[0.35em] text-ivory-dim">JAY CHOU</span>
        </div>
      )}

      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`font-brush leading-none transition-transform duration-500 ${
            isLg ? "text-[7rem] md:text-[8.5rem]" : "text-3xl"
          }`}
          style={{ color: album.accent, textShadow: `0 0 42px ${album.accent}66` }}
        >
          {album.char}
        </span>
      </div>

      {isLg && (
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
          <span className="font-serif-sc text-sm font-semibold text-ivory/90">《{album.title}》</span>
          <span className="text-xs tabular-nums tracking-wider text-ivory-dim">{album.date}</span>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: `inset 0 0 0 1px ${album.accent}22` }}
      />
    </div>
  );
}
