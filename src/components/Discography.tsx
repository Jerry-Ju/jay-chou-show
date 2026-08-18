import { useMemo, useState, type CSSProperties } from "react";
import { albums, decades, type DecadeKey } from "../data/albums";
import AlbumCover from "./AlbumCover";
import Reveal from "./Reveal";
import SongExplorer from "./SongExplorer";

function inDecade(year: number, key: DecadeKey) {
  if (key === "all") return true;
  if (key === "2000") return year >= 2000 && year < 2010;
  if (key === "2010") return year >= 2010 && year < 2020;
  return year >= 2020;
}

export default function Discography() {
  const [decade, setDecade] = useState<DecadeKey>("all");
  const [selectedId, setSelectedId] = useState(2);

  const filtered = useMemo(() => albums.filter((a) => inDecade(a.year, decade)), [decade]);
  const album = albums.find((a) => a.id === selectedId) ?? albums[0];
  const idx = albums.findIndex((a) => a.id === album.id);

  const pickDecade = (key: DecadeKey) => {
    setDecade(key);
    if (!inDecade(album.year, key)) {
      const first = albums.find((a) => inDecade(a.year, key));
      if (first) setSelectedId(first.id);
    }
  };

  return (
    <section id="discography" className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 lg:px-10">
      {/* header */}
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-[11px] tracking-[0.4em] text-gold">STUDIO ALBUMS</span>
            </div>
            <h2 className="mt-4 font-brush text-5xl leading-tight text-ivory md:text-7xl">专辑图鉴</h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-ivory-dim">
              十六张专辑按发行顺序排列。点开任何一张,左边会换上它的封面、曲目与故事。
            </p>
          </div>
          {/* decade filter */}
          <div className="flex flex-wrap gap-2">
            {decades.map((d) => (
              <button
                key={d.key}
                onClick={() => pickDecade(d.key)}
                aria-pressed={decade === d.key}
                className={`border px-4 py-2 text-xs tracking-widest transition-all duration-300 ${
                  decade === d.key
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-ivory/15 text-ivory-dim hover:border-ivory/40 hover:text-ivory"
                }`}
              >
                {d.label}
                <span className="ml-2 hidden text-[10px] opacity-60 sm:inline">{d.range}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* sticky detail panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div key={album.id} className="animate-detail">
            <div className="group relative max-w-md transition-transform duration-500 hover:-translate-y-1 lg:max-w-none">
              <AlbumCover album={album} size="lg" />
            </div>

            <div className="mt-7 flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-[0.3em] text-gold">
                  第 {String(album.id).padStart(2, "0")} 张 · {album.year}
                </div>
                <h3 className="mt-2 font-serif-sc text-3xl font-bold text-ivory">《{album.title}》</h3>
                <div className="mt-1 text-[11px] tracking-[0.25em] text-ivory-dim">{album.en}</div>
              </div>
              <div className="shrink-0 border border-ivory/15 px-3 py-2 text-center">
                <div className="font-serif-sc text-xl font-bold tabular-nums" style={{ color: album.accent }}>
                  {album.count}
                </div>
                <div className="text-[10px] tracking-widest text-ivory-dim">曲目</div>
              </div>
            </div>

            {album.award && (
              <div className="mt-4 inline-flex items-center gap-2.5 border border-gold/40 bg-gold/5 px-4 py-2.5">
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <rect x="3" y="3" width="6" height="6" transform="rotate(45 6 6)" fill="#c9a25e" />
                </svg>
                <span className="text-xs tracking-wider text-gold">{album.award}</span>
              </div>
            )}

            <p className="mt-5 text-sm leading-8 text-ivory-dim">{album.desc}</p>

            <div className="mt-7">
              <div className="flex items-center gap-3">
                <span className="text-[11px] tracking-[0.3em] text-gold">主打与名曲</span>
                <span className="h-px flex-1 bg-ivory/10" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {album.tracks.map((t) => (
                  <span
                    key={t}
                    className="chip cursor-default border border-ivory/15 px-3.5 py-1.5 text-[13px] text-ivory-dim transition-all duration-300"
                    style={{ "--acc": album.accent } as CSSProperties}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-ivory-dim">
              <button
                onClick={() => setSelectedId(albums[Math.max(0, idx - 1)].id)}
                disabled={idx === 0}
                className="border border-ivory/15 px-4 py-2 tracking-widest transition-all duration-300 hover:border-gold/60 hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ivory/15 disabled:hover:text-ivory-dim"
              >
                ← 上一张
              </button>
              <span className="tabular-nums tracking-widest">
                {String(idx + 1).padStart(2, "0")} / {String(albums.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => setSelectedId(albums[Math.min(albums.length - 1, idx + 1)].id)}
                disabled={idx === albums.length - 1}
                className="border border-ivory/15 px-4 py-2 tracking-widest transition-all duration-300 hover:border-gold/60 hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ivory/15 disabled:hover:text-ivory-dim"
              >
                下一张 →
              </button>
            </div>
          </div>
        </div>

        {/* album index list */}
        <div>
          <div className="mb-4 flex items-center justify-between text-[11px] tracking-[0.25em] text-ivory-dim">
            <span>INDEX · 发行顺序</span>
            <span className="tabular-nums">
              当前年代 {filtered.length} 张
            </span>
          </div>
          <ul className="divide-y divide-ivory/[0.07] border-y border-ivory/10">
            {filtered.map((a, i) => {
              const active = a.id === selectedId;
              return (
                <li key={a.id}>
                  <Reveal delay={Math.min(i * 40, 320)}>
                    <button
                      onClick={() => setSelectedId(a.id)}
                      aria-pressed={active}
                      className={`group grid w-full grid-cols-[2.4rem_3.2rem_1fr_auto] items-center gap-3 border-l-2 py-3.5 pl-3 pr-2 text-left transition-all duration-300 sm:grid-cols-[3rem_3.6rem_1fr_auto_auto] sm:gap-4 sm:py-4 ${
                        active
                          ? "bg-ink-2"
                          : "border-transparent hover:bg-ink-2/60 hover:pl-5"
                      }`}
                      style={active ? { borderLeftColor: a.accent } : undefined}
                    >
                      <span
                        className={`font-serif-sc text-sm tabular-nums transition-colors ${
                          active ? "text-gold" : "text-ivory-dim/60 group-hover:text-gold/80"
                        }`}
                      >
                        {String(a.id).padStart(2, "0")}
                      </span>
                      <span className="w-12 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:w-14">
                        <AlbumCover album={a} size="sm" />
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block truncate font-serif-sc text-base font-semibold transition-colors sm:text-lg ${
                            active ? "text-ivory" : "text-ivory/85 group-hover:text-ivory"
                          }`}
                        >
                          《{a.title}》
                        </span>
                        <span className="mt-0.5 hidden truncate text-[10px] tracking-[0.2em] text-ivory-dim sm:block">
                          {a.en}
                        </span>
                      </span>
                      <span className="hidden text-xs tabular-nums tracking-widest text-ivory-dim sm:block">
                        {a.date}
                      </span>
                      <span
                        className="text-ivory-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold"
                        aria-hidden="true"
                      >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-[11px] leading-5 text-ivory-dim/70">
            ※ 以上为十六张「录音室专辑」。精选辑、电影原声带与单曲(如《千山万水》《天地一斗》)未列入本志。
          </p>
        </div>
      </div>

      {/* 逐曲细读 · 与当前选中专辑联动 */}
      <SongExplorer album={album} />
    </section>
  );
}
