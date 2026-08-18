import { useEffect, useState } from "react";
import type { Album } from "../data/albums";
import { songDB } from "../data/songs";
import Reveal from "./Reveal";

export default function SongExplorer({ album }: { album: Album }) {
  const songs = songDB[album.id] ?? [];
  const [idx, setIdx] = useState(0);

  // 切换专辑时回到第一首
  useEffect(() => {
    setIdx(0);
  }, [album.id]);

  // ← / → 手动换歌
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") setIdx((v) => Math.min(songs.length - 1, v + 1));
      if (e.key === "ArrowLeft") setIdx((v) => Math.max(0, v - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [songs.length]);

  const song = songs[Math.min(idx, songs.length - 1)];
  if (!song) return null;

  return (
    <Reveal>
      <div className="mt-24 border-t border-ivory/10 pt-16">
        {/* header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold/70" />
              <span className="text-[11px] tracking-[0.4em] text-gold">TRACK BY TRACK · 逐曲细读</span>
            </div>
            <h3 className="mt-3 font-brush text-4xl text-ivory md:text-5xl">
              《{album.title}》<span className="text-2xl text-ivory-dim md:text-3xl">每首歌的故事</span>
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 text-[11px] tracking-widest text-ivory-dim sm:flex">
              <kbd className="border border-ivory/20 px-1.5 py-0.5">←</kbd>
              <kbd className="border border-ivory/20 px-1.5 py-0.5">→</kbd>
              <span>键位换歌</span>
            </span>
            <span className="font-serif-sc text-sm tabular-nums text-ivory-dim">
              第 <span style={{ color: album.accent }}>{String(idx + 1).padStart(2, "0")}</span> / {String(songs.length).padStart(2, "0")} 首
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          {/* tracklist */}
          <div>
            <ul className="rail-scroll max-h-[380px] divide-y divide-ivory/[0.06] overflow-y-auto border border-ivory/10 lg:max-h-[460px]">
              {songs.map((s, i) => {
                const active = i === idx;
                return (
                  <li key={s.t}>
                    <button
                      onClick={() => setIdx(i)}
                      aria-pressed={active}
                      className={`group flex w-full items-center gap-3 px-4 py-2.5 text-left transition-all duration-300 ${
                        active ? "bg-ink-2" : "hover:bg-ink-2/60 hover:pl-6"
                      }`}
                      style={active ? { boxShadow: `inset 2px 0 0 ${album.accent}` } : undefined}
                    >
                      <span
                        className={`w-6 shrink-0 text-xs tabular-nums transition-colors ${
                          active ? "font-bold" : "text-ivory-dim/60"
                        }`}
                        style={active ? { color: album.accent } : undefined}
                      >
                        {String(s.n).padStart(2, "0")}
                      </span>
                      <span
                        className={`min-w-0 flex-1 truncate text-sm transition-colors ${
                          active ? "font-medium text-ivory" : "text-ivory-dim group-hover:text-ivory"
                        }`}
                      >
                        {s.t}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rotate-45 transition-all duration-300 ${
                          active ? "scale-125" : "opacity-0 group-hover:opacity-60"
                        }`}
                        style={{ background: album.accent }}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-[11px] leading-5 text-ivory-dim/70">
              点击曲目或按 ← → 键切换;摘引歌词均为单句节选,完整歌词请以正版音源为准。
            </p>
          </div>

          {/* detail card */}
          <div key={album.id + "-" + song.n} className="animate-detail">
            <article
              className="relative overflow-hidden border border-ivory/10 bg-ink-2/80 p-7 md:p-10"
              style={{ boxShadow: `inset 0 1px 0 ${album.accent}33` }}
            >
              <span
                className="pointer-events-none absolute -right-6 -top-10 select-none font-brush text-[11rem] leading-none opacity-[0.07]"
                style={{ color: album.accent }}
                aria-hidden="true"
              >
                {String(song.n).padStart(2, "0")}
              </span>

              <div className="relative">
                {/* title row */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif-sc text-sm tabular-nums" style={{ color: album.accent }}>
                        No.{String(song.n).padStart(2, "0")}
                      </span>
                      <span className="h-px w-8" style={{ background: `${album.accent}66` }} />
                      <span className="text-[10px] tracking-[0.3em] text-ivory-dim">《{album.title}》 · {album.year}</span>
                    </div>
                    <h4 className="mt-3 font-serif-sc text-3xl font-black text-ivory md:text-4xl">
                      {song.t}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {song.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border px-3 py-1 text-[11px] tracking-widest"
                        style={{ borderColor: `${album.accent}55`, color: album.accent, background: `${album.accent}0f` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* bg */}
                <div className="mt-8">
                  <div className="flex items-center gap-3">
                    <span className="font-brush text-lg text-gold">背景</span>
                    <span className="h-px flex-1 bg-ivory/10" />
                  </div>
                  <p className="mt-4 max-w-2xl text-[15px] leading-8 text-ivory/85">{song.bg}</p>
                </div>

                {/* lyric quote */}
                {song.line && (
                  <div className="mt-8">
                    <div className="flex items-center gap-3">
                      <span className="font-brush text-lg text-gold">词摘</span>
                      <span className="h-px flex-1 bg-ivory/10" />
                      <span className="text-[10px] tracking-widest text-ivory-dim">歌词节选</span>
                    </div>
                    <blockquote className="mt-4 border-l-2 pl-5" style={{ borderColor: album.accent }}>
                      <p className="font-brush text-2xl leading-relaxed md:text-[1.7rem]" style={{ color: album.accent }}>
                        「{song.line}」
                      </p>
                    </blockquote>
                  </div>
                )}

                {/* controls */}
                <div className="mt-10 flex items-center justify-between border-t border-ivory/10 pt-6">
                  <button
                    onClick={() => setIdx(Math.max(0, idx - 1))}
                    disabled={idx === 0}
                    className="group flex items-center gap-2 border border-ivory/15 px-5 py-2.5 text-xs tracking-widest text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ivory/15 disabled:hover:text-ivory-dim"
                  >
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform duration-300 group-hover:-translate-x-0.5">
                      <path d="M8.5 2 4 6.5l4.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    上一首
                  </button>

                  {/* progress dots */}
                  <div className="hidden items-center gap-1.5 sm:flex">
                    {songs.map((s, i) => (
                      <button
                        key={s.t}
                        onClick={() => setIdx(i)}
                        aria-label={`跳到第 ${i + 1} 首《${s.t}》`}
                        className="h-4 w-4 group flex items-center justify-center"
                      >
                        <span
                          className={`block h-1.5 w-1.5 rotate-45 transition-all duration-300 ${
                            i === idx ? "scale-150" : "bg-ivory/20 group-hover:bg-ivory/50"
                          }`}
                          style={i === idx ? { background: album.accent } : undefined}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setIdx(Math.min(songs.length - 1, idx + 1))}
                    disabled={idx === songs.length - 1}
                    className="group flex items-center gap-2 border border-ivory/15 px-5 py-2.5 text-xs tracking-widest text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ivory/15 disabled:hover:text-ivory-dim"
                  >
                    下一首
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="transition-transform duration-300 group-hover:translate-x-0.5">
                      <path d="m4.5 2 4.5 4.5L4.5 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
